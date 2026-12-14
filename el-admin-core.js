/* HBAYEF Unified Election Control Core — Full Date/Time Scheduling, Edit Election, Copy Links, Toggle, Award Poll & Voters */
let EA_AUTH = { mode: 'master', memberCode: null, password: null, prefRole: null };
let EA_ROLE = null, EA_SET = {}, EA_ELS = [], EA_CUR = null, EA_SYMS = [], EA_NOMS = [], EA_VOTERS = [], EA_AWARDS = [], EA_NOTICES = [], EA_HIST = [];
let EA_TURNOUT = { eligible: 0, voted: 0, not_voted: 0, turnout_pct: 0 }, EA_PREVIEW = [];
let EA_TAB = 'elections', EA_CAND_FILTER = 'all';

const EA_ORGS = ['HBAYEF', 'TALENTOVA', 'GENIUS X', 'NB EXCELSTAR PLATFORM'];
const EA_ROLE_META = {
  super_admin: { label: 'SUPER ADMIN — 100% GLOBAL ELECTION CONTROL', title: 'HBAYEF Election Hub (Control Center)' },
  ec: { label: 'EC — নির্বাচন কমিশন ডেস্ক', title: 'EC Desk — প্রার্থী যাচাই, প্রতীক বরাদ্দ ও স্লিপ' },
  cec: { label: 'CEC — প্রধান নির্বাচন কমিশনার ডেস্ক', title: 'CEC Desk — ফলাফল ঘোষণা, নোটিশ ও উইনার ডকুমেন্ট' }
};

function eaRpcCreds() {
  return EA_AUTH.mode === 'member'
    ? { p_member_code: EA_AUTH.memberCode, p_password: EA_AUTH.password, p_pref_role: EA_AUTH.prefRole }
    : { p_member_code: null, p_password: null, p_pref_role: null };
}

function toLocalDT(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d)) return '';
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function fmtDT(iso) { return iso ? new Date(iso).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : 'সেট করা হয়নি'; }
function eaBaseUrl() { return `${location.origin}${location.pathname.replace(/[^/]+$/, '')}election.html`; }

function copyLink(url, label) {
  navigator.clipboard.writeText(url).then(() => hbToast(`${label} কপি হয়েছে!`, 'success')).catch(() => prompt('লিংকটি কপি করুন:', url));
}

async function mountElectionDesk(containerId, authOpts) {
  EA_AUTH = Object.assign({ mode: 'master', memberCode: null, password: null, prefRole: null }, authOpts || {});
  const host = $(containerId); if (!host) return;
  host.innerHTML = '<div class="card-3d bn" style="text-align:center;color:#A6F456">নির্বাচন কন্ট্রোল সেন্টার লোড হচ্ছে...</div>';

  const { data, error } = await sb.rpc('el_panel_bootstrap', eaRpcCreds());
  if (error || !data?.success) {
    host.innerHTML = `<div class="card-3d bn" style="text-align:center;color:#FCA5A5">${esc(error?.message || data?.error || 'অনুমতি নেই।')}</div>`;
    return;
  }

  EA_ROLE = data.role; EA_SET = data.settings || {}; EA_ELS = data.elections || [];
  EA_SYMS = data.symbols || []; EA_NOTICES = data.notices || [];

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
    <div id="tab-symbols" class="stack hidden"></div>
    <div id="tab-notices" class="stack hidden"></div>
    <div id="tab-winners" class="stack hidden"></div>
    <div id="tab-settings" class="stack hidden"></div>`;

  eaBuildRoleTabs();
  await eaSyncAfterBootstrap();
}

function eaBuildRoleTabs() {
  const tabs = [];
  if (EA_ROLE === 'super_admin') tabs.push(['elections', '📅 Elections']);
  if (EA_ROLE === 'super_admin' || EA_ROLE === 'ec') tabs.push(['ec', '👥 Candidates & EC']);
  if (EA_ROLE === 'cec') tabs.push(['ec', '👥 Approved Candidates']);
  tabs.push(['voters', '🗳️ Voters & Turnout']);
  if (EA_ROLE === 'super_admin' || EA_ROLE === 'cec') tabs.push(['results', '📊 Live Results & Publish']);
  if (EA_ROLE === 'super_admin') tabs.push(['symbols', '🏅 65 Symbols']);
  tabs.push(['notices', '📢 Notices']);
  tabs.push(['winners', '🏆 Winners & Archive']);
  if (EA_ROLE === 'super_admin') tabs.push(['settings', '👑 Leadership & Branding']);

  EA_TAB = tabs[0][0];
  $('ea-tabs').innerHTML = tabs.map(([id, lbl]) =>
    `<button id="eat-${id}" onclick="eaSwitchTab('${id}')" class="btn bn ${id === EA_TAB ? 'el-gold' : 'btn-royal'}">${lbl}</button>`
  ).join('');
  eaSwitchTab(EA_TAB);
}

function eaSwitchTab(tab) {
  EA_TAB = tab;
  ['elections', 'ec', 'voters', 'results', 'symbols', 'notices', 'winners', 'settings'].forEach(t => {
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
  if (EA_ROLE === 'super_admin') {
    renderElectionsTab();
    if (typeof renderSymbolsTab === 'function') renderSymbolsTab();
    renderSettingsTab();
  }
}

async function onSelectElection() { EA_CUR = EA_ELS.find(x => x.id === $('ea-el-sel').value) || null; await loadElectionDetails(); }

async function loadElectionDetails() {
  if (!EA_CUR) {
    ['tab-ec', 'tab-voters', 'tab-results', 'tab-winners'].forEach(id => {
      if ($(id)) $(id).innerHTML = '<div class="card-3d bn" style="text-align:center;color:#A7F3D0">প্রথমে Elections ট্যাব থেকে নতুন নির্বাচন তৈরি করুন।</div>';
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

/* SUPER ADMIN: Full Create + Edit Election Form (Dates, Times, Org, Copy Links, Toggle, Award Poll) */
function renderElectionsTab() {
  const yrs = Array.from({ length: 15 }, (_, i) => 2026 + i);
  const terms = Array.from({ length: 10 }, (_, i) => `Term ${String(i + 1).padStart(2, '0')}`);

  const awardBlock = EA_CUR?.election_type === 'award_poll' ? `
    <div class="card-3d stack" style="border-top-color:#E10600">
      <h3 class="bn" style="color:#F5DC7B;font-size:16px;font-weight:800">🌟 অ্যাওয়ার্ড পোল নমিনি (Super Admin Exclusive — EC/CEC থেকে ১০০% লুকানো)</h3>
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
      <h2 class="bn" style="font-size:18px;font-weight:800;color:#F5DC7B">➕ Create New Election (সম্পূর্ণ ডেট, টাইম ও কন্ট্রোলসহ)</h2>
      <form id="create-el-form" class="stack">
        <div class="grid-2">
          <div><label style="font-size:11px;color:#A6F456">ELECTION TITLE (ঐচ্ছিক — ফাঁকা রাখলে অটো তৈরি হবে)</label><input id="ce-title" placeholder="e.g. HBAYEF Central Leadership Election 2027 (Term 01)" class="inp" /></div>
          <div><label style="font-size:11px;color:#A6F456">ORGANIZATION *</label><select id="ce-org" class="inp">${EA_ORGS.map(o => `<option>${o}</option>`).join('')}</select></div>
        </div>
        <div class="grid-3">
          <div><label style="font-size:11px;color:#A6F456">TYPE (৩টি অফিশিয়াল ধরন) *</label><select id="ce-type" onchange="toggleTermField()" class="inp">
            <option value="central_leadership">HBAYEF Central Leadership Election (4-Month Term)</option>
            <option value="central_election">HBAYEF Central Election</option>
            <option value="award_poll">Board Members' Choice Award (Super Admin Only)</option>
          </select></div>
          <div><label style="font-size:11px;color:#A6F456">YEAR *</label><select id="ce-year" class="inp">${yrs.map(y => `<option value="${y}" ${y === 2027 ? 'selected' : ''}>${y}</option>`).join('')}</select></div>
          <div id="ce-term-wrap"><label style="font-size:11px;color:#A6F456">TERM *</label><select id="ce-term" class="inp">${terms.map(t => `<option value="${t}">${t}</option>`).join('')}</select></div>
        </div>
        <div class="grid-3">
          <div><label style="font-size:11px;color:#A6F456">ELECTION DATE</label><input id="ce-date" type="date" class="inp" /></div>
          <div><label style="font-size:11px;color:#A6F456">NOMINATION START</label><input id="ce-ns" type="datetime-local" class="inp" /></div>
          <div><label style="font-size:11px;color:#A6F456">NOMINATION DEADLINE (AUTO-CLOSE)</label><input id="ce-ne" type="datetime-local" class="inp" /></div>
        </div>
        <div class="grid-3">
          <div><label style="font-size:11px;color:#A6F456">VOTING START</label><input id="ce-vs" type="datetime-local" class="inp" /></div>
          <div><label style="font-size:11px;color:#A6F456">VOTING END</label><input id="ce-ve" type="datetime-local" class="inp" /></div>
          <div><label style="font-size:11px;color:#A6F456">TOTAL ELIGIBLE VOTERS</label><input id="ce-ev" type="number" min="0" value="0" class="inp" /></div>
        </div>
        <button id="ce-btn" type="submit" class="btn btn-green bn" style="padding:12px;font-size:14px">✅ Create &amp; Set Active</button>
      </form>
    </div>
    ${awardBlock}
    <div class="stack">${EA_ELS.map(e => {
      const nomLink = `${eaBaseUrl()}?nom=${e.id}`, voteLink = `${eaBaseUrl()}?vote=${e.id}`;
      const isNomOpen = e.status === 'nomination_open';
      return `<div class="card-3d stack">
        <div class="row-between">
          <div>
            <span class="badge badge-blue">${esc(e.organization || 'HBAYEF')}</span>
            <span class="badge ${e.status === 'published' ? 'badge-green' : 'badge-gold'}">${esc(e.status).toUpperCase()}</span>
            <h3 style="font-size:17px;font-weight:800;margin-top:6px">${esc(e.title)}</h3>
            <div style="font-size:12px;color:#CBD5E1;margin-top:4px;line-height:1.7">
              <div>📅 <b>Election Date:</b> ${esc(e.election_date || '—')} | <b>Eligible Voters:</b> ${e.total_eligible_voters || 0}</div>
              <div>📝 <b>Nominations:</b> ${fmtDT(e.nomination_start)} → ${fmtDT(e.nomination_end)}</div>
              <div>🗳️ <b>Voting Window:</b> ${fmtDT(e.voting_start)} → ${fmtDT(e.voting_end)}</div>
            </div>
          </div>
          <select onchange="updateElStatus('${e.id}',this.value)" class="inp" style="width:180px;padding:7px">
            ${['upcoming','nomination_open','voting_open','voting_ended','published'].map(st => `<option value="${st}" ${e.status === st ? 'selected' : ''}>${st}</option>`).join('')}
          </select>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,.12)">
          ${e.election_type !== 'award_poll' ? `<button onclick="updateElStatus('${e.id}','${isNomOpen ? 'voting_open' : 'nomination_open'}')" class="btn ${isNomOpen ? 'btn-green' : 'btn-ghost'} bn" style="padding:7px 12px">${isNomOpen ? '🟢 Nominations Open' : '⚪ Open Nominations'}</button>` : ''}
          ${e.election_type !== 'award_poll' ? `<button onclick="copyLink('${nomLink}','Nomination Link')" class="btn btn-ghost" style="padding:7px 12px">🔗 Copy Nomination Link</button>` : ''}
          <button onclick="copyLink('${voteLink}','Voting Link')" class="btn btn-ghost" style="padding:7px 12px">🔗 Copy Voting Link</button>
          <button onclick="openEditElectionModal('${e.id}')" class="btn btn-royal" style="padding:7px 12px">✏️ Edit Dates &amp; Info</button>
          <button onclick="EA_CUR=EA_ELS.find(x=>x.id==='${e.id}');eaSwitchTab('results');loadElectionDetails()" class="btn el-gold" style="padding:7px 12px">🏆 Results / Publish</button>
          <button onclick="delElection('${e.id}')" class="btn btn-danger" style="padding:7px 12px">🗑️ Delete</button>
        </div>
      </div>`;
    }).join('') || '<div class="card-3d bn" style="text-align:center;color:#94A3B8">কোনো নির্বাচন তৈরি হয়নি।</div>'}</div>`;

  $('create-el-form').onsubmit = async e => {
    e.preventDefault();
    const type = $('ce-type').value, yr = parseInt($('ce-year').value, 10), term = type === 'central_leadership' ? $('ce-term').value : null;
    const customTitle = $('ce-title').value.trim();
    const title = customTitle || (type === 'central_leadership' ? `HBAYEF Central Leadership Election – ${yr} (${term})`
      : (type === 'central_election' ? `HBAYEF Central Election – ${yr}` : `Board Members' Choice Supreme Authority Leadership Award – ${yr}`));
    const payload = {
      title, organization: $('ce-org').value, election_type: type, election_year: yr, term_label: term,
      election_date: $('ce-date').value || null,
      nomination_start: $('ce-ns').value ? new Date($('ce-ns').value).toISOString() : null,
      nomination_end: $('ce-ne').value ? new Date($('ce-ne').value).toISOString() : null,
      voting_start: $('ce-vs').value ? new Date($('ce-vs').value).toISOString() : null,
      voting_end: $('ce-ve').value ? new Date($('ce-ve').value).toISOString() : null,
      total_eligible_voters: parseInt($('ce-ev').value || '0', 10),
      status: type === 'award_poll' ? 'voting_open' : 'nomination_open'
    };
    const { error } = await sb.from('elections').insert(payload);
    if (error) return hbToast(error.message, 'error');
    hbToast('নির্বাচন তৈরি ও সক্রিয় হয়েছে!', 'success'); await eaReloadAll();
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

function toggleTermField() { $('ce-term-wrap')?.classList.toggle('hidden', $('ce-type').value !== 'central_leadership'); }
async function updateElStatus(id, st) { const { error } = await sb.from('elections').update({ status: st }).eq('id', id); if (error) return hbToast(error.message, 'error'); hbToast('স্ট্যাটাস আপডেট হয়েছে!', 'success'); await eaReloadAll(); }
async function delElection(id) { if (!confirm('নির্বাচনটি স্থায়ীভাবে ডিলিট করতে চান?')) return; await sb.from('elections').delete().eq('id', id); hbToast('ডিলিট হয়েছে।'); await eaReloadAll(); }
async function delAwardNom(id) { await sb.from('election_award_nominees').delete().eq('id', id); hbToast('নমিনি অপসারিত।'); await loadElectionDetails(); }
