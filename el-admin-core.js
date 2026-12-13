/* HBAYEF Election Hub Admin — 3-Role RBAC Boot, Election Creation (3 Types), Award Poll & Bulk Voter Turnout */
let EA_ROLE = null; // 'super_admin' | 'ec' | 'cec'
let EA_SET = {}, EA_ELS = [], EA_CUR = null, EA_SYMS = [], EA_NOMS = [], EA_VOTERS = [], EA_AWARDS = [], EA_NOTICES = [], EA_ROLES = [], EA_HIST = [];
let EA_TAB = 'ec';

const ROLE_META = {
  super_admin: { label: 'SUPER ADMIN (100% GLOBAL ACCESS)', title: 'Super Admin — HBAYEF Election Control Hub' },
  ec: { label: 'EC — নির্বাচন কমিশন ডেস্ক', title: 'EC Desk — প্রার্থী যাচাই, প্রতীক বরাদ্দ ও স্লিপ' },
  cec: { label: 'CEC — প্রধান নির্বাচন কমিশনার ডেস্ক', title: 'CEC Desk — ফলাফল ঘোষণা, নোটিশ ও উইনার ডকুমেন্ট' }
};

function eaShowScreen(id) {
  ['ea-load', 'ea-login', 'ea-dash'].forEach(x => $(x).classList.toggle('hidden', x !== id));
  $('ea-logout-btn').classList.toggle('hidden', id !== 'ea-dash');
}

async function eaCheckAuth() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session?.user) { eaShowScreen('ea-login'); return; }
  const { data: role, error } = await sb.rpc('get_my_election_role');
  if (error || !role) {
    await sb.auth.signOut();
    hbToast('এই ইমেইলের কোনো নির্বাচন কমিশন রোল (Super Admin / EC / CEC) নেই।', 'error');
    eaShowScreen('ea-login');
    return;
  }
  EA_ROLE = role;
  $('ea-role-badge').textContent = ROLE_META[role].label;
  $('ea-desk-title').textContent = ROLE_META[role].title;
  $('ea-master-lk').classList.toggle('hidden', role !== 'super_admin');
  eaBuildRoleTabs();
  eaShowScreen('ea-dash');
  await eaReloadAll();
}

function eaBuildRoleTabs() {
  const tabs = [];
  if (EA_ROLE === 'super_admin') tabs.push(['elections', '⚙️ নির্বাচন ও অ্যাওয়ার্ড পোল']);
  if (EA_ROLE === 'super_admin' || EA_ROLE === 'ec') tabs.push(['ec', '📋 প্রার্থী ও প্রতীক (EC)']);
  if (EA_ROLE === 'cec') tabs.push(['ec', '👥 অনুমোদিত প্রার্থী (Read-Only)']);
  tabs.push(['voters', '🗳️ ভোটার ও উপস্থিতি']);
  if (EA_ROLE === 'super_admin' || EA_ROLE === 'cec') tabs.push(['results', '📊 ফলাফল ঘোষণা (CEC)']);
  tabs.push(['notices', '📢 অফিশিয়াল নোটিশ']);
  tabs.push(['winners', '🏆 উইনার ডকুমেন্ট']);
  if (EA_ROLE === 'super_admin') tabs.push(['settings', '🏛️ সেটিংস ও রোল']);

  EA_TAB = tabs[0][0];
  $('ea-tabs').innerHTML = tabs.map(([id, lbl]) =>
    `<button id="eat-${id}" onclick="eaSwitchTab('${id}')" class="btn bn ${id === EA_TAB ? 'el-gold' : 'btn-royal'}">${lbl}</button>`
  ).join('');
  eaSwitchTab(EA_TAB);
}

function eaSwitchTab(tab) {
  EA_TAB = tab;
  ['elections', 'ec', 'voters', 'results', 'notices', 'winners', 'settings'].forEach(t => {
    $('tab-' + t).classList.toggle('hidden', t !== tab);
    if ($('eat-' + t)) $('eat-' + t).className = 'btn bn ' + (t === tab ? 'el-gold' : 'btn-royal');
  });
}

$('ea-login-form').onsubmit = async e => {
  e.preventDefault();
  const btn = $('ea-lbtn'); btn.disabled = true; btn.textContent = 'যাচাই হচ্ছে...';
  try {
    const { error } = await sb.auth.signInWithPassword({ email: $('ea-email').value.trim(), password: $('ea-pass').value });
    if (error) throw error;
    $('ea-email').value = ''; $('ea-pass').value = '';
    await eaCheckAuth();
  } catch (err) { hbToast('লগইন ব্যর্থ: ' + err.message, 'error'); }
  finally { btn.disabled = false; btn.textContent = 'ডেস্কে প্রবেশ করুন →'; }
};

async function eaLogout() { await sb.auth.signOut(); EA_ROLE = null; eaShowScreen('ea-login'); hbToast('লগআউট সম্পন্ন।'); }

async function eaReloadAll() {
  const reqs = [
    sb.from('election_settings').select('*').eq('id', 1).single(),
    sb.from('elections').select('*').order('created_at', { ascending: false }),
    sb.from('election_symbols').select('*').order('id'),
    sb.from('election_notices').select('*').order('created_at', { ascending: false }),
    sb.from('election_leadership_history').select('*').order('election_year', { ascending: false }).order('rank_order')
  ];
  if (EA_ROLE === 'super_admin') reqs.push(sb.from('election_roles').select('*').order('created_at'));

  const res = await Promise.all(reqs);
  EA_SET = res[0].data || {};
  EA_ELS = (res[1].data || []).filter(e => EA_ROLE === 'super_admin' || e.election_type !== 'award_poll');
  EA_SYMS = res[2].data || [];
  EA_NOTICES = res[3].data || [];
  EA_HIST = res[4].data || [];
  if (EA_ROLE === 'super_admin') EA_ROLES = res[5]?.data || [];

  const lg = EA_SET.logo_url || HB_ORG_MAP['HBAYEF']?.logo_url;
  if (lg && $('ea-logo')) { $('ea-logo').src = lg; $('ea-logo').classList.remove('hidden'); }

  const prevId = EA_CUR?.id;
  EA_CUR = EA_ELS.find(x => x.id === prevId) || EA_ELS[0] || null;
  $('ea-el-sel').innerHTML = EA_ELS.length
    ? EA_ELS.map(e => `<option value="${e.id}" ${e.id === EA_CUR?.id ? 'selected' : ''}>${esc(e.title)} [${e.status}]</option>`).join('')
    : '<option value="">কোনো নির্বাচন নেই</option>';

  await loadElectionDetails();
  if (EA_ROLE === 'super_admin') { renderElectionsTab(); renderSettingsTab(); }
}

async function onSelectElection() {
  EA_CUR = EA_ELS.find(x => x.id === $('ea-el-sel').value) || null;
  await loadElectionDetails();
}

async function loadElectionDetails() {
  if (!EA_CUR) {
    ['tab-ec', 'tab-voters', 'tab-results', 'tab-winners'].forEach(id => {
      if ($(id)) $(id).innerHTML = '<div class="card-3d bn" style="text-align:center;color:#A7F3D0">প্রথমে Super Admin প্যানেল থেকে একটি নির্বাচন তৈরি করুন।</div>';
    });
    renderNoticesTab();
    return;
  }

  const jobs = [sb.from('election_voters').select('*').eq('election_id', EA_CUR.id).order('voter_name')];
  if (EA_CUR.election_type === 'award_poll' && EA_ROLE === 'super_admin') {
    jobs.push(sb.from('election_award_nominees').select('*').eq('election_id', EA_CUR.id).order('created_at'));
  } else if (EA_ROLE === 'cec') {
    jobs.push(sb.rpc('get_public_or_cec_candidates', { p_election_id: EA_CUR.id }));
  } else {
    jobs.push(sb.from('election_nominations').select('*').eq('election_id', EA_CUR.id).order('candidate_number'));
  }

  const [vR, cR] = await Promise.all(jobs);
  EA_VOTERS = vR.data || [];
  if (EA_CUR.election_type === 'award_poll') { EA_AWARDS = cR.data || []; EA_NOMS = []; }
  else { EA_NOMS = cR.data || []; EA_AWARDS = []; }

  renderECDesk();
  renderVotersTab();
  if (EA_ROLE === 'super_admin' || EA_ROLE === 'cec') renderCECResultsTab();
  renderNoticesTab();
  renderWinnersTab();
  if (EA_ROLE === 'super_admin') renderElectionsTab();
}

/* SUPER ADMIN: Election Creation (ONLY 3 Types) + Status Lifecycle + Exclusive Award Poll Nominees */
function renderElectionsTab() {
  const yrs = Array.from({ length: 15 }, (_, i) => 2026 + i);
  const terms = Array.from({ length: 10 }, (_, i) => `Term ${String(i + 1).padStart(2, '0')}`);

  const awardBlock = EA_CUR?.election_type === 'award_poll' ? `
    <div class="card-3d stack" style="border-top-color:#E10600">
      <h3 class="bn" style="color:#F5DC7B;font-size:16px;font-weight:800">🌟 অ্যাওয়ার্ড পোল নমিনি ম্যানেজার (Super Admin Only — EC/CEC থেকে ১০০% লুকানো)</h3>
      <form id="aw-add-form" class="grid-3">
        <input id="aw-name" required placeholder="Nominee Full Name *" class="inp" />
        <input id="aw-photo" type="file" accept="image/*" required class="inp" />
        <button id="aw-btn" type="submit" class="btn el-gold bn">➕ নমিনি যোগ করুন</button>
      </form>
      <div class="grid-3">${EA_AWARDS.map(a => `<div class="row-between" style="padding:10px;border-radius:12px;background:rgba(2,18,14,.78);border:1px solid rgba(212,175,55,.35)">
        <div style="display:flex;gap:10px;align-items:center"><img src="${esc(a.photo_url)}" style="width:44px;height:52px;object-fit:contain;border-radius:8px;background:#fff"><div><b>${esc(a.name)}</b><div style="font-size:11px;color:#A6F456">Votes: ${a.votes_count}</div></div></div>
        <button onclick="delAwardNom('${a.id}')" class="btn btn-danger" style="padding:4px 9px;font-size:11px">✕</button>
      </div>`).join('') || '<div class="bn" style="font-size:12.5px;color:#94A3B8">কোনো নমিনি যুক্ত নেই।</div>'}</div>
    </div>` : '';

  $('tab-elections').innerHTML = `
    <div class="card-3d stack">
      <h2 class="bn" style="font-size:18px;font-weight:800;color:#F5DC7B">➕ নতুন নির্বাচন তৈরি করুন (শুধুমাত্র ৩টি অফিশিয়াল ধরন)</h2>
      <form id="create-el-form" class="grid-3">
        <select id="ce-type" onchange="toggleTermField()" class="inp">
          <option value="central_election">HBAYEF Central Election</option>
          <option value="central_leadership">HBAYEF Central Leadership Election (4-Month Term)</option>
          <option value="award_poll">Board Members' Choice Supreme Authority Leadership Award (Super Admin Only)</option>
        </select>
        <select id="ce-year" class="inp">${yrs.map(y => `<option value="${y}" ${y === 2027 ? 'selected' : ''}>${y}</option>`).join('')}</select>
        <select id="ce-term" class="inp hidden">${terms.map(t => `<option value="${t}">${t}</option>`).join('')}</select>
        <button id="ce-btn" type="submit" class="btn el-gold bn">নির্বাচন তৈরি করুন</button>
      </form>
    </div>
    ${awardBlock}
    <div class="card-3d stack">
      <h3 class="bn" style="font-size:16px;font-weight:800;color:#F5DC7B">📋 সকল নির্বাচন ও স্ট্যাটাস নিয়ন্ত্রণ</h3>
      <div class="stack">${EA_ELS.map(e => `<div class="row-between" style="padding:12px;border-radius:12px;background:rgba(2,18,14,.75);border:1px solid rgba(212,175,55,.25)">
        <div><b>${esc(e.title)}</b><div style="font-size:11.5px;color:#A7F3D0">${esc(EL_TYPE_LABEL[e.election_type])} ${e.election_type === 'award_poll' ? '🔒 (Super Admin Exclusive)' : ''}</div></div>
        <div style="display:flex;gap:8px;align-items:center">
          <select onchange="updateElStatus('${e.id}',this.value)" class="inp" style="width:175px;padding:6px">
            ${['upcoming','nomination_open','voting_open','voting_ended','published'].map(st => `<option value="${st}" ${e.status === st ? 'selected' : ''}>${st}</option>`).join('')}
          </select>
          <button onclick="delElection('${e.id}')" class="btn btn-danger" style="padding:6px 10px">✕</button>
        </div>
      </div>`).join('') || '<div class="bn" style="font-size:13px;color:#94A3B8">কোনো নির্বাচন তৈরি হয়নি।</div>'}</div>
    </div>`;

  $('create-el-form').onsubmit = async e => {
    e.preventDefault();
    const type = $('ce-type').value, yr = parseInt($('ce-year').value, 10), term = type === 'central_leadership' ? $('ce-term').value : null;
    const title = type === 'central_leadership' ? `HBAYEF Central Leadership Election – ${yr} (${term})`
      : (type === 'central_election' ? `HBAYEF Central Election – ${yr}` : `Board Members' Choice Supreme Authority Leadership Award – ${yr}`);
    const { error } = await sb.from('elections').insert({ title, election_type: type, election_year: yr, term_label: term, status: 'upcoming' });
    if (error) return hbToast(error.message, 'error');
    hbToast('নির্বাচন তৈরি হয়েছে!', 'success'); await eaReloadAll();
  };

  if ($('aw-add-form')) {
    $('aw-add-form').onsubmit = async e => {
      e.preventDefault();
      const btn = $('aw-btn'); btn.disabled = true; btn.textContent = 'Uploading...';
      try {
        const url = await hbUpload('election-assets', $('aw-photo').files[0], 'award');
        const { error } = await sb.from('election_award_nominees').insert({ election_id: EA_CUR.id, name: $('aw-name').value.trim(), photo_url: url });
        if (error) throw error;
        e.target.reset(); hbToast('নমিনি যুক্ত হয়েছে!', 'success'); await loadElectionDetails();
      } catch (err) { hbToast(err.message, 'error'); }
      finally { btn.disabled = false; btn.textContent = '➕ নমিনি যোগ করুন'; }
    };
  }
}

function toggleTermField() { $('ce-term').classList.toggle('hidden', $('ce-type').value !== 'central_leadership'); }
async function updateElStatus(id, st) { const { error } = await sb.from('elections').update({ status: st }).eq('id', id); if (error) return hbToast(error.message, 'error'); hbToast('স্ট্যাটাস আপডেট হয়েছে!', 'success'); await eaReloadAll(); }
async function delElection(id) { if (!confirm('নির্বাচনটি ডিলিট করতে চান?')) return; await sb.from('elections').delete().eq('id', id); hbToast('ডিলিট হয়েছে।'); await eaReloadAll(); }
async function delAwardNom(id) { await sb.from('election_award_nominees').delete().eq('id', id); hbToast('নমিনি অপসারিত।'); await loadElectionDetails(); }

/* BULK VOTER LIST & REAL-TIME PARTICIPATION TRACKER (Zero Ballot Link) */
function renderVotersTab() {
  const tot = EA_VOTERS.length, voted = EA_VOTERS.filter(v => v.has_voted), notVoted = EA_VOTERS.filter(v => !v.has_voted);
  const pct = tot ? ((voted.length / tot) * 100).toFixed(1) : '0.0';
  const canEditVoters = EA_ROLE === 'super_admin' && EA_CUR.status !== 'published';

  $('tab-voters').innerHTML = `
    <div class="grid-4">
      <div class="stat-card"><div class="stat-num">${tot}</div><div class="bn" style="font-size:12px;color:#A7F3D0">মোট ভোটার</div></div>
      <div class="stat-card"><div class="stat-num" style="color:#6DD400">${voted.length}</div><div class="bn" style="font-size:12px;color:#A7F3D0">ভোট দিয়েছেন</div></div>
      <div class="stat-card"><div class="stat-num" style="color:#FCA5A5">${notVoted.length}</div><div class="bn" style="font-size:12px;color:#A7F3D0">ভোট দেননি</div></div>
      <div class="stat-card"><div class="stat-num">${pct}%</div><div class="bn" style="font-size:12px;color:#A7F3D0">উপস্থিতির হার</div></div>
    </div>
    ${canEditVoters ? `<div class="card-3d stack">
      <h3 class="bn" style="font-size:16px;font-weight:800;color:#F5DC7B">📥 বাল্ক ভোটার লিস্ট যোগ করুন (প্রতি লাইনে ১ জন: Name, Code অথবা Code - Name)</h3>
      <textarea id="bulk-voters" rows="4" class="inp" placeholder="Hridoy Barua Akash, HB-001&#10;Ashikur Rahman, HB-002"></textarea>
      <div><button onclick="saveBulkVoters()" class="btn el-gold bn">এক ক্লিকে ভোটার লিস্ট সেভ করুন</button></div>
    </div>` : ''}
    <div class="grid-2">
      <div class="card-3d stack">
        <b class="bn" style="color:#6DD400">✅ ভোট দিয়েছেন (${voted.length})</b>
        <div class="stack" style="max-height:340px;overflow-y:auto;gap:6px">${voted.map(v => `<div class="row-between" style="padding:8px 10px;border-radius:10px;background:rgba(2,18,14,.75);font-size:12px"><div><b>${esc(v.voter_name)}</b> <span style="color:#F5DC7B;font-family:monospace">(${esc(v.member_code)})</span></div><span style="font-size:10.5px;color:#A7F3D0">${v.voted_at ? new Date(v.voted_at).toLocaleTimeString('bn-BD') : ''}</span></div>`).join('') || '<div class="bn" style="font-size:12px;color:#94A3B8">এখনো কেউ ভোট দেয়নি।</div>'}</div>
      </div>
      <div class="card-3d stack">
        <b class="bn" style="color:#FCA5A5">⏳ এখনো ভোট দেননি (${notVoted.length})</b>
        <div class="stack" style="max-height:340px;overflow-y:auto;gap:6px">${notVoted.map(v => `<div class="row-between" style="padding:8px 10px;border-radius:10px;background:rgba(2,18,14,.75);font-size:12px"><div><b>${esc(v.voter_name)}</b> <span style="color:#F5DC7B;font-family:monospace">(${esc(v.member_code)})</span></div>${canEditVoters ? `<button onclick="delVoter('${v.id}')" class="btn btn-danger" style="padding:2px 8px;font-size:10.5px">✕</button>` : ''}</div>`).join('') || '<div class="bn" style="font-size:12px;color:#6DD400">সবাই ভোট দিয়েছেন!</div>'}</div>
      </div>
    </div>`;
}

async function saveBulkVoters() {
  const raw = ($('bulk-voters').value || '').trim(); if (!raw) return hbToast('ভোটারের নাম ও কোড লিখুন।', 'error');
  const rows = [];
  raw.split(/\r?\n/).forEach(line => {
    const ln = line.trim(); if (!ln) return;
    let name = '', code = '';
    if (ln.includes(',')) { [name, code] = ln.split(',').map(x => x.trim()); }
    else if (ln.includes(' - ')) { [code, name] = ln.split(' - ').map(x => x.trim()); }
    if (name && code) rows.push({ election_id: EA_CUR.id, voter_name: name, member_code: code.toUpperCase() });
  });
  if (!rows.length) return hbToast('সঠিক ফরম্যাটে (Name, Code) লিখুন।', 'error');
  const { error } = await sb.from('election_voters').upsert(rows, { onConflict: 'election_id,member_code' });
  if (error) return hbToast(error.message, 'error');
  $('bulk-voters').value = ''; hbToast(`${rows.length} জন ভোটার সেভ হয়েছে!`, 'success'); await loadElectionDetails();
}
async function delVoter(id) { await sb.from('election_voters').delete().eq('id', id); await loadElectionDetails(); }

window.addEventListener('DOMContentLoaded', async () => { await hbBootCommon(); await eaCheckAuth(); });
