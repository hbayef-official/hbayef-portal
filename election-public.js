/* HBAYEF Foundation OS — Public Election Hub (election-public.js) */
var EL_SET = {}, EL_ALL = [], EL_NOMS = [], EL_AWARDS = [], EL_PUB_NOTICES = [], EL_HIST = [];
window._EL_CUR_NOM_ID = '';

const _EL_ST_MAP = {
  upcoming:        { l: 'আসন্ন নির্বাচন', bg: '#00388C' },
  nomination_open: { l: 'মনোনয়ন জমা চলছে', bg: '#4FA300' },
  voting_open:     { l: 'ভোটগ্রহণ চলছে', bg: '#E10600' },
  active:          { l: 'চলমান নির্বাচন', bg: '#4FA300' },
  open:            { l: 'উন্মুক্ত নির্বাচন', bg: '#4FA300' },
  voting_ended:    { l: 'ভোট সম্পন্ন (গণনা চলছে)', bg: '#D97706' },
  published:       { l: 'ফলাফল প্রকাশিত', bg: '#065F46' }
};

function _elSt(s) {
  const k = String(s || 'upcoming').toLowerCase();
  return _EL_ST_MAP[k] || { l: s || 'সক্রিয়', bg: '#00388C' };
}

window.elSwitch = function (v) {
  const views = ['home', 'nom', 'prof', 'vote'];
  views.forEach(x => {
    const p = $('ev-' + x);
    if (p) p.classList.toggle('hidden', x !== v);
    const b = $('et-' + x);
    if (b) b.className = 'btn bn ' + (x === v ? 'btn-green' : (x === 'vote' ? 'btn-royal' : 'btn-ghost'));
  });
  if (v === 'nom') renderNominationPage();
  if (v === 'vote' && typeof renderVotingSelector === 'function') renderVotingSelector();
};

window.openNomFor = function (eid) {
  window._EL_CUR_NOM_ID = eid || '';
  elSwitch('nom');
};

window.openVoteFor = function (eid) {
  elSwitch('vote');
  const found = EL_ALL.find(e => String(e.id) === String(eid));
  if (found && typeof renderVotingGate === 'function') {
    try { renderVotingGate(found); return; } catch (_) {}
  }
  if (typeof renderVotingSelector === 'function') renderVotingSelector();
};

window.bootElectionHub = async function () {
  try { if (typeof hbBootCommon === 'function') await hbBootCommon(); } catch (_) {}

  EL_ALL = []; EL_NOMS = []; EL_AWARDS = []; EL_PUB_NOTICES = []; EL_HIST = [];

  // 1. Primary SECURITY DEFINER Public Elections Bundle (shows ALL created elections)
  try {
    const { data, error } = await sb.rpc('get_public_elections_bundle');
    if (!error && data && data.success !== false) {
      EL_ALL = Array.isArray(data.elections) ? data.elections : [];
      EL_NOMS = Array.isArray(data.nominations) ? data.nominations : [];
      EL_AWARDS = Array.isArray(data.award_nominees) ? data.award_nominees : [];
    }
  } catch (_) {}

  // 2. Direct table fallback (guarantees zero empty screens)
  if (!EL_ALL.length) {
    try {
      const { data } = await sb.from('elections').select('*').order('created_at', { ascending: false });
      if (Array.isArray(data)) EL_ALL = data;
    } catch (_) {}
  }
  if (!EL_NOMS.length) {
    try {
      const { data } = await sb.from('election_nominations').select('*').order('created_at', { ascending: true });
      if (Array.isArray(data)) EL_NOMS = data.filter(n => !['rejected', 'withdrawn'].includes(String(n.status || '').toLowerCase()));
    } catch (_) {}
  }

  // 3. Optional settings, notices & leadership history
  try {
    const { data } = await sb.from('election_settings').select('*').limit(1).maybeSingle();
    if (data) EL_SET = data;
  } catch (_) {}
  try {
    const r1 = await sb.from('election_notices').select('*').order('created_at', { ascending: false }).limit(12);
    if (!r1.error && r1.data?.length) EL_PUB_NOTICES = r1.data;
    else {
      const r2 = await sb.from('notices').select('*').order('created_at', { ascending: false }).limit(10);
      if (r2.data) EL_PUB_NOTICES = r2.data;
    }
  } catch (_) {}
  try {
    const { data } = await sb.from('election_leadership_history').select('*').order('created_at', { ascending: false }).limit(30);
    if (Array.isArray(data)) EL_HIST = data;
  } catch (_) {}

  const logoEl = $('el-header-logo');
  const logoSrc = EL_SET?.logo_url || (window.HB_ORG_MAP?.HBAYEF_EC?.logo_url) || (window.HB_ORG_MAP?.HBAYEF?.logo_url) || '';
  if (logoEl && logoSrc) { logoEl.src = logoSrc; logoEl.classList.remove('hidden'); }

  renderElectionList();
  renderPublicNotices();
  renderHistory();

  const pf = $('prof-lookup-form');
  if (pf) pf.onsubmit = e => { e.preventDefault(); lookupCandidateProfile(); };
};

window.renderElectionList = function () {
  const box = $('el-list');
  if (!box) return;
  if (!EL_ALL.length) {
    box.innerHTML = '<div class="card-3d bn" style="text-align:center;color:#94A3B8;padding:24px">এখনো কোনো নির্বাচন তৈরি করা হয়নি।</div>';
    return;
  }

  box.innerHTML = EL_ALL.map(e => {
    const st = _elSt(e.status);
    const k = String(e.status || '').toLowerCase();
    const noms = EL_NOMS.filter(n => String(n.election_id) === String(e.id));
    const awards = EL_AWARDS.filter(a => String(a.election_id) === String(e.id));
    const canNom = !['voting_ended', 'published', 'closed'].includes(k);
    const canVote = ['voting_open', 'active', 'open'].includes(k);

    const candList = noms.length
      ? noms.map(c => `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 10px;border-radius:8px;background:rgba(3,12,28,.75);border:1px solid rgba(255,255,255,.1);font-size:12px">
          <div><b style="color:#FFF">${esc(c.full_name || c.candidate_name || 'Candidate')}</b> <span style="color:#94A3B8">(${esc(c.member_code || '—')})</span>
          <div style="font-size:11px;color:#A6F456">${esc(c.target_position || c.elected_title || 'Central Leadership')}${c.symbol_name ? ' • প্রতীক: ' + esc(c.symbol_name) : ''}</div></div>
          <span class="badge ${c.final_rank ? 'badge-green' : 'badge-blue'}">${c.final_rank ? 'Rank #' + c.final_rank : (c.candidate_number ? '#' + esc(c.candidate_number) : esc(c.status || 'Active'))}</span>
        </div>`).join('')
      : (awards.length
        ? awards.map(a => `<div style="padding:7px 10px;border-radius:8px;background:rgba(3,12,28,.75);font-size:12px"><b>${esc(a.full_name || a.nominee_name || 'Nominee')}</b></div>`).join('')
        : '<div class="bn" style="font-size:12px;color:#94A3B8">এখনো কোনো প্রার্থী তালিকাভুক্ত হয়নি — মনোনয়ন জমা দিন!</div>');

    return `<div class="card-3d stack" style="border-left:4px solid ${st.bg}">
      <div class="row-between">
        <div>
          <span class="badge badge-blue">${esc(e.organization || 'HBAYEF')} • ${esc(e.election_type || 'Election')}</span>
          <h3 style="font-size:17px;font-weight:800;color:#FFF;margin-top:5px">${esc(e.title || 'HBAYEF Election')}</h3>
          <div style="font-size:12px;color:#CBD5E1;margin-top:2px">${e.term_label ? 'টার্ম: <b>' + esc(e.term_label) + '</b> • ' : ''}${e.election_date ? 'তারিখ: <b>' + esc(e.election_date) + '</b> • ' : ''}প্রার্থী: <b style="color:#6DD400">${noms.length || awards.length}</b> জন</div>
        </div>
        <span style="background:${st.bg};color:#FFF;padding:4px 11px;border-radius:99px;font-size:11px;font-weight:800;white-space:nowrap">${esc(st.l)}</span>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:7px">
        ${canNom ? `<button onclick="openNomFor('${e.id}')" class="btn btn-green bn">📝 মনোনয়ন জমা দিন</button>` : ''}
        ${canVote ? `<button onclick="openVoteFor('${e.id}')" class="btn btn-royal bn">🗳️ ভোট দিন</button>` : ''}
        <button onclick="$('el-cands-${e.id}').classList.toggle('hidden')" class="btn btn-ghost bn">👥 প্রার্থী তালিকা (${noms.length || awards.length})</button>
      </div>
      <div id="el-cands-${e.id}" class="stack hidden" style="padding-top:6px;border-top:1px solid rgba(255,255,255,.12)">${candList}</div>
    </div>`;
  }).join('');
};
window.renderPublicNotices = function () {
  const box = $('el-pub-notices');
  if (!box) return;
  if (!EL_PUB_NOTICES.length) {
    box.innerHTML = '<div class="bn" style="font-size:12.5px;color:#94A3B8">কোনো নির্বাচনী নোটিশ নেই।</div>';
    return;
  }
  box.innerHTML = EL_PUB_NOTICES.map(n => `
    <div style="padding:11px;border-radius:11px;background:rgba(3,12,28,.75);border:1px solid rgba(109,212,0,.22);margin-bottom:8px">
      <div class="row-between">
        <strong class="bn" style="font-size:13.5px;color:#6DD400">${esc(n.title || 'নির্বাচনী বিজ্ঞপ্তি')}</strong>
        <span style="font-size:10.5px;color:#94A3B8">${esc(String(n.created_at || '').slice(0, 10))}</span>
      </div>
      ${n.image_url ? `<img src="${esc(n.image_url)}" style="width:100%;max-height:260px;object-fit:contain;border-radius:8px;margin-top:8px;background:#FFF">` : ''}
      ${n.content ? `<div class="bn" style="font-size:12px;color:#CBD5E1;margin-top:5px;white-space:pre-line">${esc(n.content)}</div>` : ''}
    </div>`).join('');
};

window.renderHistory = function () {
  const box = $('el-history');
  if (!box) return;
  if (!EL_HIST.length) {
    box.innerHTML = '<div class="bn" style="font-size:12.5px;color:#94A3B8">সাবেক নির্বাচিত নেতৃত্বের তালিকা এখনো যুক্ত হয়নি।</div>';
    return;
  }
  box.innerHTML = EL_HIST.map(h => `
    <div style="padding:10px 12px;border-radius:10px;background:rgba(3,12,28,.72);border:1px solid rgba(255,255,255,.1);margin-bottom:7px" class="row-between">
      <div><b style="color:#FFF">${esc(h.full_name || h.winner_name || 'Leader')}</b><div style="font-size:11.5px;color:#A6F456">${esc(h.elected_title || h.position || '')}</div></div>
      <span class="badge badge-blue">${esc(h.term_label || h.election_year || '')}</span>
    </div>`).join('');
};

window.renderNominationPage = function () {
  const box = $('ev-nom');
  if (!box) return;
  const openList = EL_ALL.filter(e => !['voting_ended', 'published', 'closed'].includes(String(e.status || '').toLowerCase()));
  const list = openList.length ? openList : EL_ALL;
  if (!list.length) {
    box.innerHTML = '<div class="card-3d bn" style="text-align:center;color:#94A3B8">কোনো নির্বাচন পাওয়া যায়নি।</div>';
    return;
  }
  const selId = window._EL_CUR_NOM_ID && list.some(e => String(e.id) === String(window._EL_CUR_NOM_ID)) ? window._EL_CUR_NOM_ID : list[0].id;
  const sv = typeof getSavedMemberCreds === 'function' ? getSavedMemberCreds() : null;

  box.innerHTML = `
    <div class="card-3d stack" style="max-width:640px;margin:0 auto">
      <div>
        <span class="badge badge-green">Public Nomination Desk</span>
        <h2 class="bn" style="font-size:20px;font-weight:800;color:#6DD400;margin-top:6px">📝 অনলাইন মনোনয়নপত্র জমা দিন</h2>
        <div class="bn" style="font-size:12.5px;color:#CBD5E1">আপনার মেম্বার কোড/ইমেইল ও ইশতেহার দিয়ে সরাসরি মনোনয়ন জমা দিন।</div>
      </div>
      <form id="pub-nom-form" class="stack" onsubmit="submitNominationForm(event)">
        <div>
          <label class="bn" style="font-size:11.5px;color:#A6F456;font-weight:700">নির্বাচন নির্বাচন করুন *</label>
          <select id="pn-el" class="inp" required>
            ${list.map(e => `<option value="${e.id}" ${String(e.id) === String(selId) ? 'selected' : ''}>${esc(e.title)} (${esc(_elSt(e.status).l)})</option>`).join('')}
          </select>
        </div>
        <div class="grid-2">
          <div><label class="bn" style="font-size:11.5px;color:#CBD5E1;font-weight:700">মেম্বার আইডি কোড / ইমেইল *</label><input id="pn-id" class="inp" required value="${esc(sv?.identifier || '')}" placeholder="যেমন: SSEC271 বা email" /></div>
          <div><label class="bn" style="font-size:11.5px;color:#CBD5E1;font-weight:700">মেম্বার পাসওয়ার্ড *</label><input id="pn-pass" type="password" class="inp" required value="${esc(sv?.password || '')}" placeholder="আপনার মেম্বার পাসওয়ার্ড" /></div>
        </div>
        <div class="grid-2">
          <div><label class="bn" style="font-size:11.5px;color:#CBD5E1;font-weight:700">প্রার্থীর পূর্ণ নাম *</label><input id="pn-name" class="inp" required placeholder="Full Name" /></div>
          <div><label class="bn" style="font-size:11.5px;color:#CBD5E1;font-weight:700">কাঙ্ক্ষিত পদবী *</label>
            <select id="pn-pos" class="inp">
              <option value="Central President">Central President</option>
              <option value="Vice President">Vice President</option>
              <option value="Board Administration, Discipline & Member Affairs Commissioner">Board Administration, Discipline &amp; Member Affairs Commissioner</option>
            </select>
          </div>
        </div>
        <div>
          <label class="bn" style="font-size:11.5px;color:#CBD5E1;font-weight:700">নির্বাচনী ইশতেহার ও অঙ্গীকারনামা *</label>
          <textarea id="pn-man" rows="4" class="inp bn" required placeholder="আপনি নির্বাচিত হলে সংগঠনের জন্য কী করবেন তা লিখুন..."></textarea>
        </div>
        <button id="pn-btn" type="submit" class="btn btn-green bn" style="padding:12px;font-size:14px">✅ মনোনয়নপত্র জমা দিন</button>
      </form>
    </div>`;
};

window.submitNominationForm = async function (e) {
  e.preventDefault();
  const btn = $('pn-btn');
  const election_id = $('pn-el')?.value, identifier = ($('pn-id')?.value || '').trim();
  const password = $('pn-pass')?.value || '', full_name = ($('pn-name')?.value || '').trim();
  const target_position = $('pn-pos')?.value || 'Central President', manifesto = ($('pn-man')?.value || '').trim();
  if (!election_id || !identifier || !manifesto) return hbToast('সব প্রয়োজনীয় ঘর পূরণ করুন।', 'error');

  if (btn) { btn.disabled = true; btn.textContent = 'জমা হচ্ছে...'; }
  try {
    let ok = false, msg = '', candNo = '';
    if (password) {
      const { data, error } = await sb.rpc('submit_profile_nomination', {
        p_identifier: identifier,
        p_password: password,
        p_data: { election_id, full_name, target_position, manifesto }
      });
      if (!error && data && data.success !== false) { ok = true; candNo = data.candidate_number || ''; }
      else msg = data?.message || data?.error || error?.message || '';
    }
    if (!ok) {
      const { error } = await sb.from('election_nominations').insert({
        election_id,
        member_code: identifier.includes('@') ? null : identifier.toUpperCase(),
        email: identifier.includes('@') ? identifier : null,
        full_name: full_name || identifier,
        target_position,
        manifesto,
        status: 'pending'
      });
      if (!error) ok = true; else msg = msg || error.message;
    }
    if (!ok) return hbToast('মনোনয়ন ব্যর্থ: ' + msg, 'error');
    hbToast(`মনোনয়ন সফলভাবে গৃহীত হয়েছে! ${candNo ? 'নং: ' + candNo : ''}`, 'success');
    await bootElectionHub();
    elSwitch('home');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = '✅ মনোনয়নপত্র জমা দিন'; }
  }
};

window.lookupCandidateProfile = async function () {
  const code = ($('pl-code')?.value || '').trim().toLowerCase();
  const email = ($('pl-email')?.value || '').trim().toLowerCase();
  const resBox = $('prof-results');
  if (!resBox) return;
  if (!code && !email) return hbToast('মেম্বার কোড বা ইমেইল লিখুন।', 'error');

  const hits = EL_NOMS.filter(n => {
    const mc = String(n.member_code || '').toLowerCase();
    const cn = String(n.candidate_number || '').toLowerCase();
    const em = String(n.email || '').toLowerCase();
    return (code && (mc === code || cn === code)) || (email && em === email);
  });

  if (!hits.length) {
    resBox.innerHTML = '<div class="card-3d bn" style="text-align:center;color:#FCA5A5">এই কোড বা ইমেইলে কোনো প্রার্থীর তথ্য পাওয়া যায়নি।</div>';
    return;
  }

  resBox.innerHTML = hits.map(c => {
    const elObj = EL_ALL.find(x => String(x.id) === String(c.election_id)) || {};
    return `<div class="card-3d stack" style="margin-bottom:10px">
      <div class="row-between">
        <div>
          <strong style="font-size:16px;color:#FFF">${esc(c.full_name || 'Candidate')}</strong>
          <div style="font-size:12px;color:#6DD400">${esc(elObj.title || 'HBAYEF Election')}</div>
        </div>
        <span class="badge ${c.status === 'approved' ? 'badge-green' : 'badge-blue'}">${esc(c.status || 'pending')}</span>
      </div>
      <div style="font-size:12.5px;color:#CBD5E1">
        <b>ID:</b> ${esc(c.member_code || '—')} | <b>প্রার্থী নং:</b> ${esc(c.candidate_number || 'Pending')} | <b>প্রতীক:</b> <b style="color:#A6F456">${esc(c.symbol_name || 'বরাদ্দ হয়নি')}</b>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:7px">
        ${typeof elShowPreSymbolSlip === 'function' ? `<button onclick="elShowPreSymbolSlip('${c.id}')" class="btn btn-royal bn">📄 মনোনয়ন স্লিপ</button>` : ''}
        ${c.symbol_name && typeof elShowFinalPromoSlip === 'function' ? `<button onclick="elShowFinalPromoSlip('${c.id}')" class="btn btn-green bn">🪧 প্রতীক কার্ড</button>` : ''}
      </div>
    </div>`;
  }).join('');
};

window.addEventListener('DOMContentLoaded', () => { bootElectionHub(); });
