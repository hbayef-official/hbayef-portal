/* HBAYEF Foundation OS — HR Leave, CEO Inbox (Auto + Manual Delete) & Team Showcase (admin-hr-team.js) */
window._HR = window._HR || {
  subTab: 'leave', leaveFilter: 'all', leaveSearch: '', leaves: [],
  inboxFilter: 'all', inbox: [], teamPage: 'all', team: [], editTeamId: ''
};

const _HR_PAGES = [
  { key: 'home_leadership', label: 'হোম পেজ • কেন্দ্রীয় নেতৃত্ব (Leadership)' },
  { key: 'home_advisors', label: 'হোম পেজ • উপদেষ্টা পরিষদ (Advisors)' },
  { key: 'election_commission', label: 'ইলেকশন পেজ • নির্বাচন কমিশন (EC)' },
  { key: 'talentova', label: 'TALENTOVA নেতৃত্ব' },
  { key: 'genius_x', label: 'GENIUS X নেতৃত্ব' },
  { key: 'nb_excelstar', label: 'NB EXCELSTAR PLATFORM নেতৃত্ব' }
];

const _HR_LV_ST = {
  pending_hr:   { label: 'HR পেন্ডিং', bg: '#D97706' },
  hr_approved:  { label: 'HR অনুমোদিত (CEO বাকি)', bg: '#00388C' },
  hr_rejected:  { label: 'HR বাতিল', bg: '#E10600' },
  ceo_approved: { label: 'CEO চূড়ান্ত অনুমোদিত', bg: '#4FA300' },
  ceo_rejected: { label: 'CEO বাতিল', bg: '#E10600' }
};

function _hrIsCEO() {
  const r = String(window.EA_ROLE || 'super_admin').toLowerCase();
  return !r || r.includes('super') || r.includes('ceo') || r.includes('founder') || r.includes('chairman') || r === 'admin';
}

function _hrMemInfo(mid) {
  const m = (window.A_MEMS || []).find(x => String(x.id) === String(mid));
  if (!m) return { name: 'Unknown Member', nameBn: '', code: '', photo: '', desig: 'Board Member' };
  const raw = Array.isArray(window.A_DES)
    ? window.A_DES.filter(d => String(d.member_id) === String(m.id))
    : ((window.A_DES && window.A_DES[m.id]) || []);
  const prim = raw.find(d => d.is_primary) || raw[0];
  return {
    name: m.full_name_en || m.full_name || 'Member',
    nameBn: m.full_name_bn || '',
    code: m.member_code || '',
    photo: m.photo_url || '',
    desig: prim ? `${prim.title_full \vert{}\vert{} prim.title \vert{}\vert{} 'Board Member'} •${prim.organization || 'HBAYEF'}` : 'Executive Board Member • HBAYEF'
  };
}

function _hrDays(s, e) {
  if (!s || !e) return 1;
  const d = Math.round((new Date(e) - new Date(s)) / 86400000) + 1;
  return Number.isFinite(d) && d > 0 ? d : 1;
}

window.hrRunAutoCleanup = async function (showToast = false) {
  try {
    const { data, error } = await sb.rpc('cleanup_expired_hr_records');
    if (error) throw error;
    const dl = Number(data?.deleted_leaves || 0), di = Number(data?.deleted_inbox || 0);
    if (showToast) {
      hbToast(`ক্লিনআপ সম্পন্ন: ${dl}টি মেয়াদোত্তীর্ণ ছুটি ও ${di}টি ৭ দিন পুরোনো বার্তা মুছে ফেলা হয়েছে।`, 'success');
      await hrReloadActive();
    }
  } catch (e) {
    if (showToast) hbToast('ক্লিনআপ ত্রুটি: ' + e.message, 'error');
  }
};

window.mountHrTeamHub = async function () {
  const host = $('ap-hr');
  if (!host) return;
  await hrRunAutoCleanup(false);

  host.innerHTML = `
    <div class="stack">
      <div class="card-3d row-between">
        <div>
          <span class="badge badge-green">HR &amp; Governance Desk</span>
          <h2 class="bn" style="font-size:19px;font-weight:800;color:#6DD400;margin-top:5px">📅 HR ছুটি, CEO গোপন ইনবক্স ও টিম শোকেস</h2>
          <div class="bn" style="font-size:12px;color:#CBD5E1">ছুটি শেষ হলে অটো ডিলিট • অভিযোগ ৭ দিনে অটো ডিলিট • ম্যানুয়াল ডিলিট সাপোর্ট</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          <button onclick="hrRunAutoCleanup(true)" class="btn btn-royal bn">🧹 ক্লিনআপ</button>
          <button onclick="hrReloadActive()" class="btn btn-ghost bn">↻ রিফ্রেশ</button>
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px">
        <button onclick="hrSwitchTab('leave')" class="btn ${_HR.subTab === 'leave' ? 'btn-green' : 'btn-royal'} bn">📅 ছুটির আবেদন <span id="hr-cnt-lv" class="badge badge-red hidden" style="margin-left:4px">0</span></button>
        <button onclick="hrSwitchTab('inbox')" class="btn ${_HR.subTab === 'inbox' ? 'btn-green' : 'btn-royal'} bn">🔒 CEO গোপন ইনবক্স <span id="hr-cnt-ib" class="badge badge-red hidden" style="margin-left:4px">0</span></button>
        <button onclick="hrSwitchTab('team')" class="btn ${_HR.subTab === 'team' ? 'btn-green' : 'btn-royal'} bn">👥 টিম শোকেস ম্যানেজার</button>
      </div>
      <div id="hr-body"><div class="card-3d bn" style="text-align:center;color:#A6F456">ডাটা লোড হচ্ছে...</div></div>
    </div>`;

  await hrReloadActive();
};

window.hrSwitchTab = async function (tab) { _HR.subTab = tab; await mountHrTeamHub(); };

window.hrReloadActive = async function () {
  const body = $('hr-body');
  if (body) body.innerHTML = '<div class="card-3d bn" style="text-align:center;color:#A6F456">ডাটা লোড হচ্ছে...</div>';

  if (_HR.subTab === 'leave') {
    const { data, error } = await sb.from('member_leave_requests').select('*').order('created_at', { ascending: false }).limit(200);
    if (error) hbToast('লোড ব্যর্থ: ' + error.message, 'error');
    _HR.leaves = data || [];
    const pend = _HR.leaves.filter(r => r.status === 'pending_hr' || r.status === 'hr_approved').length;
    const b = $('hr-cnt-lv'); if (b) { b.textContent = pend; b.classList.toggle('hidden', !pend); }
    hrRenderLeaves();
  } else if (_HR.subTab === 'inbox') {
    if (!_hrIsCEO()) {
      body.innerHTML = '<div class="card-3d bn" style="border-left:4px solid #E10600;color:#FCA5A5"><b>সংরক্ষিত:</b> শুধুমাত্র Founder Chairman &amp; CEO ইনবক্স দেখতে পারবেন।</div>';
      return;
    }
    const { data, error } = await sb.from('ceo_confidential_inbox').select('*').order('created_at', { ascending: false }).limit(200);
    if (error) hbToast('লোড ব্যর্থ: ' + error.message, 'error');
    _HR.inbox = data || [];
    const unread = _HR.inbox.filter(r => !r.is_read).length;
    const b = $('hr-cnt-ib'); if (b) { b.textContent = unread; b.classList.toggle('hidden', !unread); }
    hrRenderInbox();
  } else {
    const { data, error } = await sb.from('portal_team_showcase').select('*').order('page_key', { ascending: true }).order('sort_order', { ascending: true });
    if (error) hbToast('লোড ব্যর্থ: ' + error.message, 'error');
    _HR.team = data || [];
    hrRenderTeam();
  }
};
/* ============== 1. LEAVE MANAGEMENT (APPROVAL + DELETE) ============== */
window.hrRenderLeaves = function () {
  const body = $('hr-body'); if (!body) return;
  const q = (_HR.leaveSearch || '').toLowerCase(), isCeo = _hrIsCEO();
  const list = (_HR.leaves || []).filter(r => {
    if (_HR.leaveFilter !== 'all' && r.status !== _HR.leaveFilter) return false;
    if (!q) return true;
    const m = _hrMemInfo(r.member_id);
    return `${m.name} ${m.nameBn} ${m.code} ${r.leave_type || ''} ${r.reason || ''}`.toLowerCase().includes(q);
  });

  const cards = list.map(r => {
    const m = _hrMemInfo(r.member_id), st = _HR_LV_ST[r.status] || { label: r.status || 'pending', bg: '#64748B' };
    const hrBox = r.status === 'pending_hr' ? `<div style="margin-top:10px;padding-top:10px;border-top:1px dashed rgba(255,255,255,.16);display:flex;flex-wrap:wrap;gap:6px">
      <input id="hr-note-${r.id}" class="inp" style="flex:1;min-width:160px" placeholder="HR মন্তব্য" value="${esc(r.hr_note || '')}" />
      <button onclick="hrReviewLeave('${r.id}','hr_approved')" class="btn btn-royal bn">HR অনুমোদন</button>
      <button onclick="hrReviewLeave('${r.id}','hr_rejected')" class="btn btn-danger bn">HR বাতিল</button>
    </div>` : '';

    const ceoBox = isCeo && (r.status === 'hr_approved' || r.status === 'pending_hr') ? `<div style="margin-top:8px;padding-top:8px;border-top:1px dashed rgba(109,212,0,.28);display:flex;flex-wrap:wrap;gap:6px">
      <input id="ceo-note-${r.id}" class="inp" style="flex:1;min-width:160px" placeholder="CEO চূড়ান্ত নির্দেশনা" value="${esc(r.ceo_note || '')}" />
      <button onclick="hrReviewLeave('${r.id}','ceo_approved')" class="btn btn-green bn">CEO চূড়ান্ত অনুমোদন</button>
      <button onclick="hrReviewLeave('${r.id}','ceo_rejected')" class="btn btn-danger bn">CEO বাতিল</button>
    </div>` : '';

    return `<div class="card-3d" style="border-left:4px solid ${st.bg}">
      <div class="row-between">
        <div><b style="color:#FFF;font-size:14.5px">${esc(m.name)}</b> <span style="font-size:11.5px;color:#A6F456;font-family:monospace">(${esc(m.code || 'Member')})</span><div style="font-size:11.5px;color:#94A3B8">${esc(m.desig)}</div></div>
        <div style="display:flex;align-items:center;gap:6px">
          <span style="background:${st.bg};color:#FFF;padding:3px 10px;border-radius:99px;font-size:11px;font-weight:800">${st.label}</span>
          <button onclick="hrDeleteLeave('${r.id}')" class="btn btn-danger bn" style="padding:4px 9px;font-size:11px">🗑️ মুছুন</button>
        </div>
      </div>
      <div class="bn" style="margin-top:8px;font-size:12.5px;color:#CBD5E1;display:flex;flex-wrap:wrap;gap:12px">
        <span><b>ধরন:</b> ${esc(r.leave_type || 'Leave')}</span>
        <span><b>মেয়াদ:</b> ${esc(r.start_date)} → ${esc(r.end_date)} (<b style="color:#6DD400">${_hrDays(r.start_date, r.end_date)} দিন</b>)</span>
      </div>
      <div class="bn" style="margin-top:7px;padding:9px 11px;border-radius:9px;background:rgba(3,12,28,.72);font-size:12.5px;color:#F1F5F9">${esc(r.reason || '—')}</div>
      ${r.hr_note ? `<div class="bn" style="margin-top:5px;font-size:12px;color:#93C5FD"><b>HR:</b> ${esc(r.hr_note)}</div>` : ''}
      ${r.ceo_note ? `<div class="bn" style="margin-top:4px;font-size:12px;color:#6DD400"><b>CEO:</b> ${esc(r.ceo_note)}</div>` : ''}
      ${hrBox}${ceoBox}
    </div>`;
  }).join('');

  body.innerHTML = `<div class="stack">
    <div class="card-3d" style="display:flex;flex-wrap:wrap;gap:8px">
      <select class="inp" style="width:205px" onchange="_HR.leaveFilter=this.value;hrRenderLeaves()">
        <option value="all" ${_HR.leaveFilter === 'all' ? 'selected' : ''}>সব আবেদন (${_HR.leaves.length})</option>
        <option value="pending_hr" ${_HR.leaveFilter === 'pending_hr' ? 'selected' : ''}>HR পেন্ডিং</option>
        <option value="hr_approved" ${_HR.leaveFilter === 'hr_approved' ? 'selected' : ''}>HR অনুমোদিত (CEO বাকি)</option>
        <option value="ceo_approved" ${_HR.leaveFilter === 'ceo_approved' ? 'selected' : ''}>CEO অনুমোদিত</option>
        <option value="hr_rejected" ${_HR.leaveFilter === 'hr_rejected' ? 'selected' : ''}>HR বাতিল</option>
        <option value="ceo_rejected" ${_HR.leaveFilter === 'ceo_rejected' ? 'selected' : ''}>CEO বাতিল</option>
      </select>
      <input class="inp" style="flex:1;min-width:170px" placeholder="নাম, কোড বা কারণ খুঁজুন..." value="${esc(_HR.leaveSearch)}" oninput="_HR.leaveSearch=this.value;hrRenderLeaves()" />
    </div>
    ${cards || '<div class="card-3d bn" style="text-align:center;color:#94A3B8">কোনো ছুটির আবেদন নেই।</div>'}
  </div>`;
};

window.hrReviewLeave = async function (id, nextStatus) {
  const now = new Date().toISOString(), patch = { status: nextStatus };
  if (nextStatus === 'hr_approved' || nextStatus === 'hr_rejected') {
    patch.hr_note = ($('hr-note-' + id)?.value || '').trim();
    patch.hr_actor_name = window.EA_ACTOR_NAME || 'HR Admin';
    patch.hr_reviewed_at = now;
  } else {
    patch.ceo_note = ($('ceo-note-' + id)?.value || '').trim();
    patch.ceo_reviewed_at = now;
  }
  const { error } = await sb.from('member_leave_requests').update(patch).eq('id', id);
  if (error) return hbToast('ব্যর্থ: ' + error.message, 'error');
  hbToast('ছুটির স্ট্যাটাস আপডেট হয়েছে!', 'success');
  await hrReloadActive();
};

window.hrDeleteLeave = async function (id) {
  if (!confirm('এই ছুটির আবেদনটি স্থায়ীভাবে মুছে ফেলবেন?')) return;
  const { error } = await sb.from('member_leave_requests').delete().eq('id', id);
  if (error) return hbToast('মুছতে ব্যর্থ: ' + error.message, 'error');
  hbToast('ছুটির আবেদন মুছে ফেলা হয়েছে।', 'success');
  await hrReloadActive();
};

/* ============== 2. CEO CONFIDENTIAL INBOX (REPLY + DELETE + 7D AUTO-DELETE) ============== */
window.hrRenderInbox = function () {
  const body = $('hr-body'); if (!body) return;
  const list = (_HR.inbox || []).filter(r => {
    if (_HR.inboxFilter === 'unread') return !r.is_read;
    if (_HR.inboxFilter === 'unreplied') return !r.ceo_reply;
    return true;
  });

  const cards = list.map(r => {
    const m = _hrMemInfo(r.member_id), dt = String(r.created_at || '').replace('T', ' ').slice(0, 16);
    const daysLeft = Math.max(0, 7 - Math.floor((Date.now() - new Date(r.created_at || Date.now()).getTime()) / 86400000));
    return `<div class="card-3d" style="border-left:4px solid ${r.is_read ? '#00388C' : '#E10600'}">
      <div class="row-between">
        <div><span class="badge badge-blue">${esc(r.category || 'Confidential')}</span> <b class="bn" style="margin-left:5px;color:#FFF;font-size:14.5px">${esc(r.subject || 'No Subject')}</b></div>
        <div style="display:flex;align-items:center;gap:6px">
          <span class="bn" style="font-size:10.5px;color:#F5DC7B">অটো-ডিলিট: ${daysLeft} দিন</span>
          <button onclick="hrDeleteInbox('${r.id}')" class="btn btn-danger bn" style="padding:4px 9px;font-size:11px">🗑️ মুছুন</button>
        </div>
      </div>
      <div style="font-size:12px;color:#A6F456;margin-top:5px">প্রেরক: <b>${esc(m.name)}</b> (${esc(m.code || 'Member')}) • ${esc(dt)}</div>
      <div class="bn" style="margin-top:8px;padding:10px 12px;border-radius:9px;background:rgba(3,12,28,.75);font-size:13px;color:#F1F5F9;white-space:pre-line">${esc(r.message || '')}</div>
      ${r.ceo_reply ? `<div class="bn" style="margin-top:8px;padding:9px 11px;border-radius:9px;background:rgba(79,163,0,.2);border:1px solid #6DD400;font-size:12.5px;color:#ECFCCB"><b>আপনার উত্তর:</b> ${esc(r.ceo_reply)}</div>` : ''}
      <div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:6px">
        <input id="ceo-rep-${r.id}" class="inp" style="flex:1;min-width:180px" placeholder="গোপন উত্তর লিখুন..." value="${esc(r.ceo_reply || '')}" />
        <button onclick="hrSendCeoReply('${r.id}')" class="btn btn-green bn">উত্তর পাঠান</button>
        ${!r.is_read ? `<button onclick="hrMarkInboxRead('${r.id}')" class="btn btn-ghost bn">পঠিত</button>` : ''}
      </div>
    </div>`;
  }).join('');

  body.innerHTML = `<div class="stack">
    <div class="card-3d row-between">
      <select class="inp" style="width:205px" onchange="_HR.inboxFilter=this.value;hrRenderInbox()">
        <option value="all" ${_HR.inboxFilter === 'all' ? 'selected' : ''}>সব বার্তা (${_HR.inbox.length})</option>
        <option value="unread" ${_HR.inboxFilter === 'unread' ? 'selected' : ''}>অপঠিত</option>
        <option value="unreplied" ${_HR.inboxFilter === 'unreplied' ? 'selected' : ''}>উত্তর বাকি</option>
      </select>
      <span class="bn" style="font-size:12px;color:#94A3B8">বার্তাগুলো ৭ দিন পর অটো ডিলিট হয় অথবা যেকোনো সময় মুছতে পারবেন।</span>
    </div>
    ${cards || '<div class="card-3d bn" style="text-align:center;color:#94A3B8">ইনবক্সে কোনো বার্তা নেই।</div>'}
  </div>`;
};

window.hrMarkInboxRead = async function (id) {
  const { error } = await sb.from('ceo_confidential_inbox').update({ is_read: true }).eq('id', id);
  if (error) return hbToast('ব্যর্থ: ' + error.message, 'error');
  await hrReloadActive();
};

window.hrSendCeoReply = async function (id) {
  const reply = ($('ceo-rep-' + id)?.value || '').trim();
  if (!reply) return hbToast('উত্তর লিখুন।', 'error');
  const { error } = await sb.from('ceo_confidential_inbox').update({ ceo_reply: reply, is_read: true, replied_at: new Date().toISOString() }).eq('id', id);
  if (error) return hbToast('ব্যর্থ: ' + error.message, 'error');
  hbToast('CEO উত্তর পাঠানো হয়েছে!', 'success');
  await hrReloadActive();
};

window.hrDeleteInbox = async function (id) {
  if (!confirm('এই অভিযোগ/বার্তাটি স্থায়ীভাবে মুছে ফেলবেন?')) return;
  const { error } = await sb.from('ceo_confidential_inbox').delete().eq('id', id);
  if (error) return hbToast('মুছতে ব্যর্থ: ' + error.message, 'error');
  hbToast('বার্তাটি মুছে ফেলা হয়েছে।', 'success');
  await hrReloadActive();
};
/* ============== 3. PORTAL TEAM SHOWCASE MANAGER ============== */
window.hrRenderTeam = function () {
  const body = $('hr-body'); if (!body) return;
  const ed = _HR.editTeamId ? (_HR.team || []).find(x => String(x.id) === String(_HR.editTeamId)) : null;
  const activeMems = (window.A_MEMS || []).filter(m => m.status !== 'Former');

  const pgOpts = _HR_PAGES.map(p => `<option value="${p.key}" ${(ed?.page_key || 'home_leadership') === p.key ? 'selected' : ''}>${p.label}</option>`).join('');
  const fltOpts = `<option value="all" ${_HR.teamPage === 'all' ? 'selected' : ''}>সব পেজ (${_HR.team.length})</option>` + _HR_PAGES.map(p => `<option value="${p.key}" ${_HR.teamPage === p.key ? 'selected' : ''}>${p.label}</option>`).join('');
  const memOpts = `<option value="">-- মেম্বার থেকে অটো-ফিল --</option>` + activeMems.map(m => `<option value="${m.id}" ${String(ed?.member_id || '') === String(m.id) ? 'selected' : ''}>${esc(m.full_name_en || m.full_name)} (${esc(m.member_code || '')})</option>`).join('');

  const list = (_HR.team || []).filter(r => _HR.teamPage === 'all' || r.page_key === _HR.teamPage);
  const cards = list.map(r => {
    const pgTxt = (_HR_PAGES.find(p => p.key === r.page_key)?.label || r.page_key).split('•')[0];
    const on = r.is_active !== false;
    return `<div style="padding:11px 12px;border-radius:12px;background:rgba(3,12,28,.75);border:1px solid ${on ? 'rgba(109,212,0,.3)' : 'rgba(255,255,255,.12)'};margin-bottom:8px" class="row-between">
      <div style="display:flex;align-items:center;gap:10px;min-width:0">
        <span style="font-weight:800;color:#6DD400;font-family:monospace">#${r.sort_order ?? 0}</span>
        ${r.photo_url ? `<img src="${esc(r.photo_url)}" style="width:40px;height:40px;border-radius:50%;object-fit:cover;border:2px solid #6DD400;flex-shrink:0">` : `<div style="width:40px;height:40px;border-radius:50%;background:#00388C;color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:800">${esc((r.display_name || 'T').charAt(0))}</div>`}
        <div style="min-width:0">
          <div style="font-weight:800;color:#FFF;font-size:13.5px">${esc(r.display_name)}</div>
          <div style="font-size:11px;color:#CBD5E1">${esc(r.designation || '')} • <span style="color:#93C5FD">${esc(pgTxt)}</span></div>
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:5px">
        <button onclick="hrEditTeam('${r.id}')" class="btn btn-royal bn">এডিট</button>
        <button onclick="hrToggleTeam('${r.id}',${!on})" class="btn btn-ghost bn">${on ? 'লুকান' : 'দেখান'}</button>
        <button onclick="hrDeleteTeam('${r.id}')" class="btn btn-danger bn">মুছুন</button>
      </div>
    </div>`;
  }).join('');

  body.innerHTML = `<div class="grid-2" style="align-items:start">
    <div class="card-3d stack">
      <h3 class="bn" style="font-size:16px;font-weight:800;color:#6DD400;margin:0">${ed ? '✏️ টিম কার্ড এডিট' : '➕ নতুন টিম কার্ড'}</h3>
      <select id="tm-page" class="inp">${pgOpts}</select>
      <select id="tm-mem" class="inp" onchange="hrTeamFill(this.value)">${memOpts}</select>
      <div class="grid-2">
        <input id="tm-name" class="inp" value="${esc(ed?.display_name || '')}" placeholder="নাম (English) *" />
        <input id="tm-bn" class="inp bn" value="${esc(ed?.display_name_bn || '')}" placeholder="নাম (বাংলা)" />
      </div>
      <input id="tm-desig" class="inp" value="${esc(ed?.designation || '')}" placeholder="পদবী (Designation) *" />
      <div style="display:grid;grid-template-columns:1fr 80px;gap:8px">
        <input id="tm-photo" class="inp" value="${esc(ed?.photo_url || '')}" placeholder="ছবির URL" />
        <input id="tm-ord" type="number" class="inp" value="${ed?.sort_order ?? (_HR.team.length + 1)}" />
      </div>
      <input type="file" accept="image/*" class="inp" onchange="hrUploadPhoto(this)" />
      <div style="display:flex;gap:8px">
        <button onclick="hrSaveTeam()" class="btn btn-green bn" style="flex:1">${ed ? 'আপডেট সেভ' : 'যুক্ত করুন'}</button>
        ${ed ? `<button onclick="_HR.editTeamId='';hrRenderTeam()" class="btn btn-ghost bn">বাতিল</button>` : ''}
      </div>
    </div>
    <div class="card-3d stack">
      <select class="inp" onchange="_HR.teamPage=this.value;hrRenderTeam()">${fltOpts}</select>
      <div>${cards || '<div class="bn" style="text-align:center;color:#94A3B8;padding:18px">কোনো টিম কার্ড নেই।</div>'}</div>
    </div>
  </div>`;
};

window.hrTeamFill = function (mid) {
  if (!mid) return;
  const m = _hrMemInfo(mid);
  if ($('tm-name')) $('tm-name').value = m.name;
  if ($('tm-bn')) $('tm-bn').value = m.nameBn;
  if ($('tm-desig')) $('tm-desig').value = m.desig;
  if ($('tm-photo')) $('tm-photo').value = m.photo;
};

window.hrUploadPhoto = async function (inp) {
  const f = inp.files && inp.files[0]; if (!f) return;
  if (typeof hbUpload === 'function') {
    hbToast('ছবি আপলোড হচ্ছে...');
    try { const url = await hbUpload(f, 'team-showcase'); if (url && $('tm-photo')) { $('tm-photo').value = url; hbToast('আপলোড হয়েছে!', 'success'); } }
    catch (e) { hbToast('ব্যর্থ: ' + e.message, 'error'); }
  }
};

window.hrEditTeam = function (id) { _HR.editTeamId = id; hrRenderTeam(); };

window.hrSaveTeam = async function () {
  const payload = {
    page_key: $('tm-page')?.value || 'home_leadership',
    member_id: $('tm-mem')?.value || null,
    display_name: ($('tm-name')?.value || '').trim(),
    display_name_bn: ($('tm-bn')?.value || '').trim() || null,
    designation: ($('tm-desig')?.value || '').trim(),
    photo_url: ($('tm-photo')?.value || '').trim() || null,
    sort_order: Number($('tm-ord')?.value || 0),
    is_active: true
  };
  if (!payload.display_name || !payload.designation) return hbToast('নাম ও পদবী লিখুন।', 'error');
  const res = _HR.editTeamId ? await sb.from('portal_team_showcase').update(payload).eq('id', _HR.editTeamId) : await sb.from('portal_team_showcase').insert(payload);
  if (res.error) return hbToast('সেভ ব্যর্থ: ' + res.error.message, 'error');
  _HR.editTeamId = ''; hbToast('টিম শোকেস সেভ হয়েছে!', 'success'); await hrReloadActive();
};

window.hrToggleTeam = async function (id, nextState) {
  const { error } = await sb.from('portal_team_showcase').update({ is_active: nextState }).eq('id', id);
  if (error) return hbToast('ব্যর্থ: ' + error.message, 'error');
  await hrReloadActive();
};

window.hrDeleteTeam = async function (id) {
  if (!confirm('এই টিম কার্ডটি মুছে ফেলবেন?')) return;
  const { error } = await sb.from('portal_team_showcase').delete().eq('id', id);
  if (error) return hbToast('ব্যর্থ: ' + error.message, 'error');
  hbToast('মুছে ফেলা হয়েছে।', 'success'); await hrReloadActive();
};
