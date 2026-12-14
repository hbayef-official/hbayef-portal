/* HBAYEF Unified Election Desk Core — Works Inside Master Admin (admin.html) & Member Profile (member.html) */
let EA_AUTH = { mode: 'master', memberCode: null, password: null, prefRole: null };
let EA_ROLE = null, EA_SET = {}, EA_ELS = [], EA_CUR = null, EA_SYMS = [], EA_NOMS = [], EA_VOTERS = [], EA_AWARDS = [], EA_NOTICES = [], EA_HIST = [];
let EA_TURNOUT = { eligible: 0, voted: 0, not_voted: 0, turnout_pct: 0 }, EA_PREVIEW = [];
let EA_TAB = 'ec';

const EA_ROLE_META = {
  super_admin: { label: 'SUPER ADMIN — 100% GLOBAL ELECTION CONTROL', title: 'HBAYEF Election Hub (Master Control)' },
  ec: { label: 'EC — নির্বাচন কমিশন ডেস্ক', title: 'EC Desk — প্রার্থী যাচাই, প্রতীক বরাদ্দ ও স্লিপ' },
  cec: { label: 'CEC — প্রধান নির্বাচন কমিশনার ডেস্ক', title: 'CEC Desk — ফলাফল ঘোষণা, নোটিশ ও উইনার ডকুমেন্ট' }
};

function eaRpcCreds() {
  return EA_AUTH.mode === 'member'
    ? { p_member_code: EA_AUTH.memberCode, p_password: EA_AUTH.password, p_pref_role: EA_AUTH.prefRole }
    : { p_member_code: null, p_password: null, p_pref_role: null };
}

async function mountElectionDesk(containerId, authOpts) {
  EA_AUTH = Object.assign({ mode: 'master', memberCode: null, password: null, prefRole: null }, authOpts || {});
  const host = $(containerId);
  if (!host) return;
  host.innerHTML = '<div class="card-3d bn" style="text-align:center;color:#A6F456">নির্বাচন ডেস্ক লোড হচ্ছে...</div>';

  const { data, error } = await sb.rpc('el_panel_bootstrap', eaRpcCreds());
  if (error || !data?.success) {
    host.innerHTML = `<div class="card-3d bn" style="text-align:center;color:#FCA5A5">${esc(error?.message || data?.error || 'এই প্যানেলে প্রবেশের অনুমতি নেই।')}</div>`;
    return;
  }

  EA_ROLE = data.role;
  EA_SET = data.settings || {};
  EA_ELS = data.elections || [];
  EA_SYMS = data.symbols || [];
  EA_NOTICES = data.notices || [];

  host.innerHTML = `
    <div class="card-3d stack" style="padding:18px 20px;border-top-color:#D4AF37">
      <div class="row-between">
        <div>
          <span class="badge badge-gold">${esc(EA_ROLE_META[EA_ROLE].label)}</span>
          <h2 class="bn" style="font-size:20px;font-weight:800;color:#fff;margin-top:5px">${esc(EA_ROLE_META[EA_ROLE].title)}</h2>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
          <select id="ea-el-sel" onchange="onSelectElection()" class="inp" style="min-width:220px;max-width:320px"></select>
          <button onclick="eaReloadAll()" class="btn btn-royal">↻ Refresh</button>
        </div>
      </div>
      <div id="ea-tabs" style="display:flex;flex-wrap:wrap;gap:7px;padding-top:8px;border-top:1px solid rgba(255,255,255,.12)"></div>
    </div>
    <div id="tab-elections" class="stack hidden"></div>
    <div id="tab-ec" class="stack hidden"></div>
    <div id="tab-voters" class="stack hidden"></div>
    <div id="tab-results" class="stack hidden"></div>
    <div id="tab-notices" class="stack hidden"></div>
    <div id="tab-winners" class="stack hidden"></div>
    <div id="tab-settings" class="stack hidden"></div>`;

  eaBuildRoleTabs();
  await eaSyncAfterBootstrap();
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
  if (EA_ROLE === 'super_admin') tabs.push(['settings', '🏛️ নির্বাচন সেটিংস']);

  EA_TAB = tabs[0][0];
  $('ea-tabs').innerHTML = tabs.map(([id, lbl]) =>
    `<button id="eat-${id}" onclick="eaSwitchTab('${id}')" class="btn bn ${id === EA_TAB ? 'el-gold' : 'btn-royal'}">${lbl}</button>`
  ).join('');
  eaSwitchTab(EA_TAB);
}

function eaSwitchTab(tab) {
  EA_TAB = tab;
  ['elections', 'ec', 'voters', 'results', 'notices', 'winners', 'settings'].forEach(t => {
    if ($('tab-' + t)) $('tab-' + t).classList.toggle('hidden', t !== tab);
    if ($('eat-' + t)) $('eat-' + t).className = 'btn bn ' + (t === tab ? 'el-gold' : 'btn-royal');
  });
}

async function eaReloadAll() {
  const { data, error } = await sb.rpc('el_panel_bootstrap', eaRpcCreds());
  if (error || !data?.success) return hbToast(error?.message || data?.error || 'রিফ্রেশ ব্যর্থ', 'error');
  EA_ROLE = data.role; EA_SET = data.settings || {}; EA_ELS = data.elections || [];
  EA_SYMS = data.symbols || []; EA_NOTICES = data.notices || [];
  await eaSyncAfterBootstrap();
}

async function eaSyncAfterBootstrap() {
  if (EA_ROLE === 'super_admin') {
    const hR = await sb.from('election_leadership_history').select('*').order('election_year', { ascending: false }).order('rank_order');
    EA_HIST = hR.data || [];
  }
  const prevId = EA_CUR?.id;
  EA_CUR = EA_ELS.find(x => x.id === prevId) || EA_ELS[0] || null;
  if ($('ea-el-sel')) {
    $('ea-el-sel').innerHTML = EA_ELS.length
      ? EA_ELS.map(e => `<option value="${e.id}" ${e.id === EA_CUR?.id ? 'selected' : ''}>${esc(e.title)} [${e.status}]</option>`).join('')
      : '<option value="">কোনো নির্বাচন নেই</option>';
  }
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
      if ($(id)) $(id).innerHTML = '<div class="card-3d bn" style="text-align:center;color:#A7F3D0">কোনো নির্বাচন পাওয়া যায়নি।</div>';
    });
    renderNoticesTab();
    return;
  }

  const c = eaRpcCreds();
  const { data, error } = await sb.rpc('el_panel_election_data', {
    p_election_id: EA_CUR.id, p_member_code: c.p_member_code, p_password: c.p_password, p_pref_role: c.p_pref_role
  });
  if (error || !data?.success) return hbToast(error?.message || data?.error || 'ডেটা লোড ব্যর্থ', 'error');

  EA_VOTERS = data.voters || [];
  EA_TURNOUT = data.turnout || { eligible: 0, voted: 0, not_voted: 0, turnout_pct: 0 };
  EA_PREVIEW = data.preview || [];
  if (EA_CUR.election_type === 'award_poll') { EA_AWARDS = data.candidates || []; EA_NOMS = []; }
  else { EA_NOMS = data.candidates || []; EA_AWARDS = []; }

  renderECDesk();
  renderVotersTab();
  if (EA_ROLE === 'super_admin' || EA_ROLE === 'cec') renderCECResultsTab();
  renderNoticesTab();
  renderWinnersTab();
  if (EA_ROLE === 'super_admin') renderElectionsTab();
}

/* SUPER ADMIN: Election Creation (ONLY 3 Types) + Status Lifecycle + Exclusive Award Poll */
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
      <div class="grid-3">${EA_AWARDS.map(a => `<div class="row-between" style="padding:10px;border-radius:12px;background:rgba(3,12,28,.78);border:1px solid rgba(212,175,55,.35)">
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
      <div class="stack">${EA_ELS.map(e => `<div class="row-between" style="padding:12px;border-radius:12px;background:rgba(3,12,28,.75);border:1px solid rgba(212,175,55,.25)">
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

/* BULK VOTER LIST & REAL-TIME PARTICIPATION TRACKER */
function renderVotersTab() {
  const voted = EA_VOTERS.filter(v => v.has_voted), notVoted = EA_VOTERS.filter(v => !v.has_voted);
  const canEdit = EA_ROLE === 'super_admin' && EA_CUR.status !== 'published';

  $('tab-voters').innerHTML = `
    <div class="grid-4">
      <div class="stat-card"><div class="stat-num">${EA_TURNOUT.eligible}</div><div class="bn" style="font-size:12px;color:#CBD5E1">মোট ভোটার</div></div>
      <div class="stat-card"><div class="stat-num" style="color:#6DD400">${EA_TURNOUT.voted}</div><div class="bn" style="font-size:12px;color:#CBD5E1">ভোট দিয়েছেন</div></div>
      <div class="stat-card"><div class="stat-num" style="color:#FCA5A5">${EA_TURNOUT.not_voted}</div><div class="bn" style="font-size:12px;color:#CBD5E1">ভোট দেননি</div></div>
      <div class="stat-card"><div class="stat-num">${EA_TURNOUT.turnout_pct}%</div><div class="bn" style="font-size:12px;color:#CBD5E1">উপস্থিতির হার</div></div>
    </div>
    ${canEdit ? `<div class="card-3d stack">
      <h3 class="bn" style="font-size:16px;font-weight:800;color:#F5DC7B">📥 বাল্ক ভোটার লিস্ট যোগ করুন (প্রতি লাইনে ১ জন: Name, Code অথবা Code - Name)</h3>
      <textarea id="bulk-voters" rows="4" class="inp" placeholder="Hridoy Barua Akash, HB-001&#10;Ashikur Rahman, HB-002"></textarea>
      <div><button onclick="saveBulkVoters()" class="btn el-gold bn">এক ক্লিকে ভোটার লিস্ট সেভ করুন</button></div>
    </div>` : ''}
    <div class="grid-2">
      <div class="card-3d stack">
        <b class="bn" style="color:#6DD400">✅ ভোট দিয়েছেন (${voted.length})</b>
        <div class="stack" style="max-height:340px;overflow-y:auto;gap:6px">${voted.map(v => `<div class="row-between" style="padding:8px 10px;border-radius:10px;background:rgba(3,12,28,.75);font-size:12px"><div><b>${esc(v.voter_name)}</b> <span style="color:#F5DC7B;font-family:monospace">(${esc(v.member_code)})</span></div><span style="font-size:10.5px;color:#A7F3D0">${v.voted_at ? new Date(v.voted_at).toLocaleTimeString('bn-BD') : ''}</span></div>`).join('') || '<div class="bn" style="font-size:12px;color:#94A3B8">এখনো কেউ ভোট দেয়নি।</div>'}</div>
      </div>
      <div class="card-3d stack">
        <b class="bn" style="color:#FCA5A5">⏳ এখনো ভোট দেননি (${notVoted.length})</b>
        <div class="stack" style="max-height:340px;overflow-y:auto;gap:6px">${notVoted.map(v => `<div class="row-between" style="padding:8px 10px;border-radius:10px;background:rgba(3,12,28,.75);font-size:12px"><div><b>${esc(v.voter_name)}</b> <span style="color:#F5DC7B;font-family:monospace">(${esc(v.member_code)})</span></div>${canEdit ? `<button onclick="delVoter('${v.id}')" class="btn btn-danger" style="padding:2px 8px;font-size:10.5px">✕</button>` : ''}</div>`).join('') || '<div class="bn" style="font-size:12px;color:#6DD400">সবাই ভোট দিয়েছেন!</div>'}</div>
      </div>
    </div>`;
}

async function saveBulkVoters() {
  const raw = ($('bulk-voters').value || '').trim(); if (!raw) return hbToast('ভোটারের নাম ও কোড লিখুন।', 'error');
  const rows = [];
  raw.split(/\r?\n/).forEach(line => {
    const ln = line.trim(); if (!ln) return;
    let name = '', code = '';
    if (ln.includes(',')) [name, code] = ln.split(',').map(x => x.trim());
    else if (ln.includes(' - ')) [code, name] = ln.split(' - ').map(x => x.trim());
    if (name && code) rows.push({ election_id: EA_CUR.id, voter_name: name, member_code: code.toUpperCase() });
  });
  if (!rows.length) return hbToast('সঠিক ফরম্যাটে (Name, Code) লিখুন।', 'error');
  const { error } = await sb.from('election_voters').upsert(rows, { onConflict: 'election_id,member_code' });
  if (error) return hbToast(error.message, 'error');
  $('bulk-voters').value = ''; hbToast(`${rows.length} জন ভোটার সেভ হয়েছে!`, 'success'); await loadElectionDetails();
}
async function delVoter(id) { await sb.from('election_voters').delete().eq('id', id); await loadElectionDetails(); }
