/* HBAYEF Foundation OS — HR Leave, CEO Confidential Inbox & Team Showcase (js/admin-hr-team.js) */
window._HR = window._HR || {
  subTab: 'leave',
  leaveFilter: 'all',
  leaveSearch: '',
  leaves: [],
  inboxFilter: 'all',
  inbox: [],
  teamPage: 'all',
  team: [],
  editTeamId: ''
};

const _HR_PAGE_KEYS = [
  { key: 'home_leadership', label: 'হোম পেজ · কেন্দ্রীয় নেতৃত্ব (Leadership)' },
  { key: 'home_advisors', label: 'হোম পেজ · উপদেষ্টা পরিষদ (Advisors)' },
  { key: 'election_commission', label: 'ইলেকশন পেজ · নির্বাচন কমিশন (EC)' },
  { key: 'talentova', label: 'TALENTOVA নেতৃত্ব' },
  { key: 'genius_x', label: 'GENIUS X নেতৃত্ব' },
  { key: 'nb_excelstar', label: 'NB EXCELSTAR PLATFORM নেতৃত্ব' }
];

const _HR_STATUS_META = {
  pending_hr:   { label: 'HR পেন্ডিং', bg: '#D97706' },
  hr_approved:  { label: 'HR অনুমোদিত (CEO বাকি)', bg: '#00388C' },
  hr_rejected:  { label: 'HR বাতিল', bg: '#E10600' },
  ceo_approved: { label: 'CEO চূড়ান্ত অনুমোদিত', bg: '#4FA300' },
  ceo_rejected: { label: 'CEO বাতিল', bg: '#E10600' }
};

function _hrEsc(s) {
  if (typeof window.esc === 'function') return window.esc(s);
  return String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

function _hrToast(msg, type = 'ok') {
  if (typeof window.hbToast === 'function') return window.hbToast(msg, type);
  alert(msg);
}

function _hrRole() {
  return String(window.EA_ROLE || 'super_admin').toLowerCase();
}

function _hrIsCEO() {
  const r = _hrRole();
  return !r || r.includes('super') || r.includes('ceo') || r.includes('founder') || r.includes('chairman') || r === 'admin';
}

function _hrMemInfo(memberId) {
  const m = (window.A_MEMS || []).find(x => String(x.id) === String(memberId));
  if (!m) return { name: 'Unknown Member', nameBn: '', code: '', photo: '', desig: 'Board Member' };
  const ds = (window.A_DES || []).filter(d => String(d.member_id) === String(m.id) && d.is_active !== false);
  const desig = ds.slice(0, 2).map(d => d.title || d.designation_title || d.role_title || '').filter(Boolean).join(' | ') || 'Board Member';
  return {
    name: m.full_name || m.full_name_en || m.name || 'Member',
    nameBn: m.full_name_bn || m.name_bn || '',
    code: m.member_code || m.code || '',
    photo: m.photo_url || m.avatar_url || '',
    desig
  };
}

function _hrCalcDays(s, e) {
  if (!s || !e) return 1;
  const d1 = new Date(s), d2 = new Date(e);
  const diff = Math.round((d2 - d1) / 86400000) + 1;
  return Number.isFinite(diff) && diff > 0 ? diff : 1;
}

window.mountHrTeamHub = async function() {
  const host = document.getElementById('ap-hr');
  if (!host) return;

  if (!document.getElementById('hr-os-css')) {
    const st = document.createElement('style');
    st.id = 'hr-os-css';
    st.textContent = `
      .hr-wrap{font-family:inherit;color:#0F172A}
      .hr-head{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center;padding:14px 16px;background:#00388C;color:#FFF;border-radius:10px;margin-bottom:14px}
      .hr-tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
      .hr-tab{padding:8px 14px;border:1px solid #CBD5E1;border-radius:8px;background:#FFF;color:#00388C;font-weight:700;font-size:13px;cursor:pointer;display:flex;align-items:center;gap:6px}
      .hr-tab.active{background:#00388C;color:#FFF;border-color:#00388C}
      .hr-badge{display:inline-block;padding:1px 7px;border-radius:999px;font-size:11px;font-weight:800;color:#FFF;background:#E10600}
      .hr-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#F8FAFC;border:1px solid #E2E8F0;padding:10px 12px;border-radius:8px;margin-bottom:12px}
      .hr-card{background:#FFF;border:1px solid #E2E8F0;border-radius:10px;padding:14px;margin-bottom:12px}
      .hr-inp,.hr-sel,.hr-ta{padding:7px 10px;border:1px solid #CBD5E1;border-radius:6px;font-size:13px;background:#FFF;box-sizing:border-box}
      .hr-btn{padding:7px 12px;border:none;border-radius:6px;font-size:12.5px;font-weight:700;cursor:pointer;color:#FFF;background:#00388C}
      .hr-btn.green{background:#4FA300}.hr-btn.red{background:#E10600}.hr-btn.lite{background:#FFF;color:#00388C;border:1px solid #CBD5E1}
      .hr-grid-2{display:grid;grid-template-columns:minmax(280px,360px) 1fr;gap:14px;align-items:start}
      @media(max-width:900px){.hr-grid-2{grid-template-columns:1fr}}
      .hr-tbl{width:100%;border-collapse:collapse;font-size:12.5px}
      .hr-tbl th{background:#F1F5F9;color:#00388C;text-align:left;padding:9px;border-bottom:2px solid #CBD5E1;white-space:nowrap}
      .hr-tbl td{padding:9px;border-bottom:1px solid #F1F5F9;vertical-align:middle}
    `;
    document.head.appendChild(st);
  }

  if (!Array.isArray(window.A_MEMS) || !window.A_MEMS.length) {
    const { data } = await sb.from('members').select('*').order('full_name', { ascending: true });
    window.A_MEMS = data || [];
  }
  if (!Array.isArray(window.A_DES) || !window.A_DES.length) {
    const { data } = await sb.from('member_designations').select('*');
    window.A_DES = data || [];
  }

  host.innerHTML = `
    <div class="hr-wrap">
      <div class="hr-head">
        <div>
          <div style="font-size:16px;font-weight:800;">HR ছুটি, CEO গোপন ইনবক্স ও টিম শোকেস</div>
          <div style="font-size:12px;opacity:.9;">২-ধাপ ছুটি অনুমোদন (HR ও CEO) · গোপনীয় বার্তা · ওয়েবসাইট টিম প্রদর্শনী</div>
        </div>
        <button class="hr-btn lite" onclick="hrReloadActive()">রিফ্রেশ ডাটা</button>
      </div>
      <div class="hr-tabs">
        <button class="hr-tab ${_HR.subTab==='leave'?'active':''}" onclick="hrSwitchTab('leave')">ছুটির আবেদন <span id="hr-cnt-leave" class="hr-badge" style="display:none;">0</span></button>
        <button class="hr-tab ${_HR.subTab==='inbox'?'active':''}" onclick="hrSwitchTab('inbox')">CEO গোপন ইনবক্স <span id="hr-cnt-inbox" class="hr-badge" style="display:none;">0</span></button>
        <button class="hr-tab ${_HR.subTab==='team'?'active':''}" onclick="hrSwitchTab('team')">টিম শোকেস ম্যানেজার</button>
      </div>
      <div id="hr-body"><div style="padding:20px;text-align:center;">ডাটা লোড হচ্ছে...</div></div>
    </div>`;

  await hrReloadActive();
};

window.hrSwitchTab = async function(tab) {
  _HR.subTab = tab;
  await mountHrTeamHub();
};

window.hrReloadActive = async function() {
  const body = document.getElementById('hr-body');
  if (body) body.innerHTML = '<div style="padding:20px;text-align:center;">ডাটা লোড হচ্ছে...</div>';

  if (_HR.subTab === 'leave') {
    const { data, error } = await sb.from('member_leave_requests').select('*').order('created_at', { ascending: false }).limit(200);
    if (error) _hrToast('ছুটির তালিকা লোড ব্যর্থ: ' + error.message, 'err');
    _HR.leaves = data || [];
    const pend = _HR.leaves.filter(r => r.status === 'pending_hr' || r.status === 'hr_approved').length;
    const b = document.getElementById('hr-cnt-leave');
    if (b) { b.textContent = pend; b.style.display = pend ? 'inline-block' : 'none'; }
    hrRenderLeaves();
  } else if (_HR.subTab === 'inbox') {
    if (!_hrIsCEO()) {
      body.innerHTML = `<div class="hr-card" style="border-left:5px solid #E10600;color:#991B1B;background:#FEF2F2;">
        <strong>প্রবেশাধিকার সংরক্ষিত (CEO / Super Admin Only)</strong><br>
        CEO গোপন ইনবক্স শুধুমাত্র ফাউন্ডার চেয়ারম্যান ও সিইও অ্যাক্সেস করতে পারবেন।
      </div>`;
      return;
    }
    const { data, error } = await sb.from('ceo_confidential_inbox').select('*').order('created_at', { ascending: false }).limit(200);
    if (error) _hrToast('ইনবক্স লোড ব্যর্থ: ' + error.message, 'err');
    _HR.inbox = data || [];
    const unread = _HR.inbox.filter(r => !r.is_read).length;
    const b = document.getElementById('hr-cnt-inbox');
    if (b) { b.textContent = unread; b.style.display = unread ? 'inline-block' : 'none'; }
    hrRenderInbox();
  } else {
    const { data, error } = await sb.from('portal_team_showcase').select('*').order('page_key', { ascending: true }).order('sort_order', { ascending: true });
    if (error) _hrToast('টিম শোকেস লোড ব্যর্থ: ' + error.message, 'err');
    _HR.team = data || [];
    hrRenderTeam();
  }
};
/* ============== 1. HR -> CEO TWO-STEP LEAVE MANAGEMENT ============== */
window.hrRenderLeaves = function() {
  const body = document.getElementById('hr-body');
  if (!body) return;
  const q = (_HR.leaveSearch || '').toLowerCase();
  const isCeo = _hrIsCEO();

  const list = (_HR.leaves || []).filter(r => {
    if (_HR.leaveFilter !== 'all' && r.status !== _HR.leaveFilter) return false;
    if (!q) return true;
    const m = _hrMemInfo(r.member_id);
    return `${m.name} ${m.code} ${r.leave_type||''} ${r.reason||''}`.toLowerCase().includes(q);
  });

  const cards = list.map(r => {
    const m = _hrMemInfo(r.member_id);
    const st = _HR_STATUS_META[r.status] || { label: r.status || 'pending', bg: '#64748B' };
    const days = _hrCalcDays(r.start_date, r.end_date);

    const hrStep = r.status === 'pending_hr' ? `
      <div style="margin-top:10px;padding-top:10px;border-top:1px dashed #CBD5E1;display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
        <input id="hr-note-${r.id}" class="hr-inp" style="flex:1;min-width:180px;" placeholder="HR মন্তব্য লিখুন (ঐচ্ছিক)" value="${_hrEsc(r.hr_note||'')}">
        <button class="hr-btn" onclick="hrReviewLeave('${r.id}','hr_approved')">HR অনুমোদন (CEO-তে পাঠান)</button>
        <button class="hr-btn red" onclick="hrReviewLeave('${r.id}','hr_rejected')">HR বাতিল</button>
      </div>` : '';

    const ceoStep = (isCeo && (r.status === 'hr_approved' || r.status === 'pending_hr')) ? `
      <div style="margin-top:8px;padding-top:8px;border-top:1px dashed #CBD5E1;display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
        <input id="ceo-note-${r.id}" class="hr-inp" style="flex:1;min-width:180px;" placeholder="CEO চূড়ান্ত নির্দেশনা লিখুন" value="${_hrEsc(r.ceo_note||'')}">
        <button class="hr-btn green" onclick="hrReviewLeave('${r.id}','ceo_approved')">CEO চূড়ান্ত অনুমোদন</button>
        <button class="hr-btn red" onclick="hrReviewLeave('${r.id}','ceo_rejected')">CEO বাতিল</button>
      </div>` : '';

    return `<div class="hr-card" style="border-left:5px solid ${st.bg};">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center;">
        <div>
          <strong style="color:#00388C;font-size:14.5px;">${_hrEsc(m.name)}</strong>
          <span style="font-size:12px;color:#64748B;"> (${_hrEsc(m.code || 'Member')}) · ${_hrEsc(m.desig)}</span>
        </div>
        <span style="background:${st.bg};color:#FFF;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:800;">${st.label}</span>
      </div>
      <div style="margin-top:8px;font-size:13px;display:flex;flex-wrap:wrap;gap:12px;color:#334155;">
        <span><strong>ধরন:</strong> ${_hrEsc(r.leave_type || 'General Leave')}</span>
        <span><strong>তারিখ:</strong> ${_hrEsc(r.start_date)} থেকে ${_hrEsc(r.end_date)} (<strong>${days} দিন</strong>)</span>
      </div>
      <div style="margin-top:6px;background:#F8FAFC;padding:8px 10px;border-radius:6px;font-size:13px;color:#1E293B;">
        <strong>কারণ:</strong> ${_hrEsc(r.reason || '-')}
      </div>
      ${r.hr_note ? `<div style="margin-top:6px;font-size:12px;color:#00388C;"><strong>HR নোট (${_hrEsc(r.hr_actor_name || 'HR')}):</strong> ${_hrEsc(r.hr_note)}</div>` : ''}
      ${r.ceo_note ? `<div style="margin-top:4px;font-size:12px;color:#4FA300;"><strong>CEO নোট:</strong> ${_hrEsc(r.ceo_note)}</div>` : ''}
      ${hrStep}
      ${ceoStep}
    </div>`;
  }).join('');

  body.innerHTML = `
    <div class="hr-bar">
      <select class="hr-sel" onchange="_HR.leaveFilter=this.value;hrRenderLeaves()">
        <option value="all" ${_HR.leaveFilter==='all'?'selected':''}>সব আবেদন (${_HR.leaves.length})</option>
        <option value="pending_hr" ${_HR.leaveFilter==='pending_hr'?'selected':''}>HR পেন্ডিং</option>
        <option value="hr_approved" ${_HR.leaveFilter==='hr_approved'?'selected':''}>HR অনুমোদিত (CEO বাকি)</option>
        <option value="ceo_approved" ${_HR.leaveFilter==='ceo_approved'?'selected':''}>CEO চূড়ান্ত অনুমোদিত</option>
        <option value="hr_rejected" ${_HR.leaveFilter==='hr_rejected'?'selected':''}>HR বাতিল</option>
        <option value="ceo_rejected" ${_HR.leaveFilter==='ceo_rejected'?'selected':''}>CEO বাতিল</option>
      </select>
      <input class="hr-inp" style="flex:1;min-width:190px;" placeholder="নাম, কোড বা কারণ দিয়ে খুঁজুন..." value="${_hrEsc(_HR.leaveSearch)}" oninput="_HR.leaveSearch=this.value;hrRenderLeaves()">
    </div>
    ${cards || '<div class="hr-card" style="text-align:center;color:#64748B;">কোনো ছুটির আবেদন পাওয়া যায়নি।</div>'}`;
};

window.hrReviewLeave = async function(id, nextStatus) {
  const now = new Date().toISOString();
  const patch = { status: nextStatus };

  if (nextStatus === 'hr_approved' || nextStatus === 'hr_rejected') {
    patch.hr_note = (document.getElementById('hr-note-' + id)?.value || '').trim();
    patch.hr_actor_name = window.EA_ACTOR_NAME || window.EA_ROLE || 'HR Admin';
    patch.hr_reviewed_at = now;
  } else {
    patch.ceo_note = (document.getElementById('ceo-note-' + id)?.value || '').trim();
    patch.ceo_reviewed_at = now;
  }

  const { error } = await sb.from('member_leave_requests').update(patch).eq('id', id);
  if (error) return _hrToast('আপডেট ব্যর্থ: ' + error.message, 'err');
  if (typeof window.hbLogActivity === 'function') window.hbLogActivity('LEAVE_REVIEW', `${id} -> ${nextStatus}`);
  _hrToast('ছুটির স্ট্যাটাস আপডেট হয়েছে!');
  await hrReloadActive();
};

/* ============== 2. CEO CONFIDENTIAL INBOX ============== */
window.hrRenderInbox = function() {
  const body = document.getElementById('hr-body');
  if (!body) return;
  const list = (_HR.inbox || []).filter(r => {
    if (_HR.inboxFilter === 'unread') return !r.is_read;
    if (_HR.inboxFilter === 'unreplied') return !r.ceo_reply;
    return true;
  });

  const cards = list.map(r => {
    const m = _hrMemInfo(r.member_id);
    const dt = String(r.created_at || '').replace('T', ' ').slice(0, 16);
    return `<div class="hr-card" style="border-left:5px solid ${r.is_read ? '#00388C' : '#E10600'};background:${r.is_read ? '#FFF' : '#FEF2F2'};">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center;">
        <div>
          <span style="background:#00388C;color:#FFF;padding:2px 8px;border-radius:6px;font-size:11px;font-weight:700;">${_hrEsc(r.category || 'Confidential')}</span>
          <strong style="margin-left:6px;color:#0F172A;font-size:14.5px;">${_hrEsc(r.subject || 'No Subject')}</strong>
        </div>
        <div style="font-size:11.5px;color:#64748B;">${_hrEsc(dt)}</div>
      </div>
      <div style="font-size:12px;color:#475569;margin-top:5px;">
        প্রেরক: <strong style="color:#00388C;">${_hrEsc(m.name)}</strong> (${_hrEsc(m.code || 'Member')}) · ${_hrEsc(m.desig)}
      </div>
      <div style="margin-top:8px;background:#FFF;border:1px solid #E2E8F0;padding:10px 12px;border-radius:8px;font-size:13px;line-height:1.6;white-space:pre-line;">${_hrEsc(r.message || '')}</div>
      ${r.ceo_reply ? `<div style="margin-top:8px;background:#F0FDF4;border:1px solid #BBF7D0;padding:9px 12px;border-radius:8px;font-size:12.5px;color:#166534;"><strong>আপনার উত্তর (${_hrEsc(String(r.replied_at||'').slice(0,10))}):</strong> ${_hrEsc(r.ceo_reply)}</div>` : ''}
      <div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
        <input id="ceo-rep-${r.id}" class="hr-inp" style="flex:1;min-width:200px;" placeholder="সরাসরি গোপন উত্তর লিখুন..." value="${_hrEsc(r.ceo_reply || '')}">
        <button class="hr-btn green" onclick="hrSendCeoReply('${r.id}')">উত্তর পাঠান</button>
        ${!r.is_read ? `<button class="hr-btn lite" onclick="hrMarkInboxRead('${r.id}')">পঠিত চিহ্নিত করুন</button>` : ''}
      </div>
    </div>`;
  }).join('');

  body.innerHTML = `
    <div class="hr-bar">
      <select class="hr-sel" onchange="_HR.inboxFilter=this.value;hrRenderInbox()">
        <option value="all" ${_HR.inboxFilter==='all'?'selected':''}>সব বার্তা (${_HR.inbox.length})</option>
        <option value="unread" ${_HR.inboxFilter==='unread'?'selected':''}>অপঠিত (Unread)</option>
        <option value="unreplied" ${_HR.inboxFilter==='unreplied'?'selected':''}>উত্তর দেওয়া হয়নি</option>
      </select>
      <span style="font-size:12px;color:#64748B;">শুধুমাত্র CEO ও সংশ্লিষ্ট মেম্বার এই বার্তা দেখতে পান।</span>
    </div>
    ${cards || '<div class="hr-card" style="text-align:center;color:#64748B;">ইনবক্সে কোনো গোপন বার্তা নেই।</div>'}`;
};

window.hrMarkInboxRead = async function(id) {
  const { error } = await sb.from('ceo_confidential_inbox').update({ is_read: true }).eq('id', id);
  if (error) return _hrToast('আপডেট ব্যর্থ: ' + error.message, 'err');
  await hrReloadActive();
};

window.hrSendCeoReply = async function(id) {
  const reply = (document.getElementById('ceo-rep-' + id)?.value || '').trim();
  if (!reply) return _hrToast('উত্তর লিখুন।', 'err');
  const { error } = await sb.from('ceo_confidential_inbox').update({
    ceo_reply: reply,
    is_read: true,
    replied_at: new Date().toISOString()
  }).eq('id', id);
  if (error) return _hrToast('উত্তর পাঠানো ব্যর্থ: ' + error.message, 'err');
  _hrToast('CEO উত্তর পাঠানো হয়েছে!');
  await hrReloadActive();
};
/* ============== 3. PORTAL TEAM SHOWCASE MANAGER ============== */
window.hrRenderTeam = function() {
  const body = document.getElementById('hr-body');
  if (!body) return;
  const editing = _HR.editTeamId ? (_HR.team || []).find(x => String(x.id) === String(_HR.editTeamId)) : null;

  const pageOpts = _HR_PAGE_KEYS.map(p => `<option value="${p.key}" ${(editing?.page_key || 'home_leadership')===p.key?'selected':''}>${p.label}</option>`).join('');
  const filterOpts = `<option value="all" ${_HR.teamPage==='all'?'selected':''}>সব পেজ (${_HR.team.length})</option>` +
    _HR_PAGE_KEYS.map(p => `<option value="${p.key}" ${_HR.teamPage===p.key?'selected':''}>${p.label}</option>`).join('');
  const memOpts = `<option value="">-- মেম্বার থেকে অটো-ফিল (ঐচ্ছিক) --</option>` +
    (window.A_MEMS || []).map(m => `<option value="${m.id}" ${String(editing?.member_id||'')===String(m.id)?'selected':''}>${_hrEsc(m.full_name||m.name)} (${_hrEsc(m.member_code||m.code||'')})</option>`).join('');

  const list = (_HR.team || []).filter(r => _HR.teamPage === 'all' || r.page_key === _HR.teamPage);
  const trs = list.map(r => {
    const pgLabel = (_HR_PAGE_KEYS.find(p => p.key === r.page_key)?.label || r.page_key).split('·')[0];
    return `<tr>
      <td style="font-weight:800;color:#00388C;">#${r.sort_order ?? 0}</td>
      <td>
        <div style="display:flex;align-items:center;gap:8px;">
          ${r.photo_url
            ? `<img src="${_hrEsc(r.photo_url)}" style="width:36px;height:36px;border-radius:50%;object-fit:cover;border:2px solid #00388C;">`
            : `<div style="width:36px;height:36px;border-radius:50%;background:#00388C;color:#FFF;display:flex;align-items:center;justify-content:center;font-weight:800;">${_hrEsc((r.display_name||'T').charAt(0))}</div>`}
          <div>
            <div style="font-weight:800;color:#00388C;">${_hrEsc(r.display_name)}</div>
            ${r.display_name_bn ? `<div style="font-size:11px;color:#475569;">${_hrEsc(r.display_name_bn)}</div>` : ''}
            <div style="font-size:11px;color:#4FA300;font-weight:700;">${_hrEsc(r.designation || '')}</div>
          </div>
        </div>
      </td>
      <td><span style="font-size:11px;background:#EFF6FF;color:#00388C;padding:3px 8px;border-radius:6px;font-weight:700;">${_hrEsc(pgLabel)}</span></td>
      <td>
        <span style="padding:2px 8px;border-radius:999px;font-size:11px;font-weight:800;color:#FFF;background:${r.is_active!==false?'#4FA300':'#64748B'};">${r.is_active!==false?'সক্রিয়':'লুকানো'}</span>
      </td>
      <td style="white-space:nowrap;">
        <button class="hr-btn lite" onclick="hrEditTeam('${r.id}')">এডিট</button>
        <button class="hr-btn" onclick="hrToggleTeamActive('${r.id}',${r.is_active===false})">${r.is_active!==false?'লুকান':'দেখান'}</button>
        <button class="hr-btn red" onclick="hrDeleteTeam('${r.id}')">মুছুন</button>
      </td>
    </tr>`;
  }).join('');

  body.innerHTML = `
    <div class="hr-grid-2">
      <div class="hr-card">
        <div style="font-size:14px;font-weight:800;color:#00388C;margin-bottom:10px;">${editing ? 'টিম কার্ড আপডেট করুন' : 'নতুন টিম কার্ড যোগ করুন'}</div>
        <div style="margin-bottom:8px;"><label style="font-size:11.5px;font-weight:700;display:block;margin-bottom:3px;">কোন পেজে দেখাবে (page_key)</label>
          <select id="tm-page" class="hr-sel" style="width:100%;">${pageOpts}</select>
        </div>
        <div style="margin-bottom:8px;"><label style="font-size:11.5px;font-weight:700;display:block;margin-bottom:3px;">মেম্বার থেকে অটো-ফিল</label>
          <select id="tm-mem" class="hr-sel" style="width:100%;" onchange="hrTeamAutoFill(this.value)">${memOpts}</select>
        </div>
        <div style="margin-bottom:8px;"><label style="font-size:11.5px;font-weight:700;display:block;margin-bottom:3px;">নাম (English) *</label>
          <input id="tm-name" class="hr-inp" style="width:100%;" value="${_hrEsc(editing?.display_name || '')}" placeholder="Hridoy Barua Akash">
        </div>
        <div style="margin-bottom:8px;"><label style="font-size:11.5px;font-weight:700;display:block;margin-bottom:3px;">নাম (বাংলা)</label>
          <input id="tm-name-bn" class="hr-inp" style="width:100%;" value="${_hrEsc(editing?.display_name_bn || '')}" placeholder="হৃদয় বড়ুয়া আকাশ">
        </div>
        <div style="margin-bottom:8px;"><label style="font-size:11.5px;font-weight:700;display:block;margin-bottom:3px;">পদবী (Designation) *</label>
          <input id="tm-desig" class="hr-inp" style="width:100%;" value="${_hrEsc(editing?.designation || '')}" placeholder="Founder Chairman & CEO">
        </div>
        <div style="display:grid;grid-template-columns:1fr 90px;gap:8px;margin-bottom:8px;">
          <div><label style="font-size:11.5px;font-weight:700;display:block;margin-bottom:3px;">ছবির URL</label>
            <input id="tm-photo" class="hr-inp" style="width:100%;" value="${_hrEsc(editing?.photo_url || '')}" placeholder="https://...">
          </div>
          <div><label style="font-size:11.5px;font-weight:700;display:block;margin-bottom:3px;">ক্রম (Order)</label>
            <input id="tm-order" type="number" class="hr-inp" style="width:100%;" value="${editing?.sort_order ?? (_HR.team.length + 1)}">
          </div>
        </div>
        <div style="margin-bottom:10px;"><label style="font-size:11.5px;font-weight:700;display:block;margin-bottom:3px;">অথবা ছবি আপলোড করুন</label>
          <input type="file" accept="image/*" class="hr-inp" style="width:100%;" onchange="hrUploadTeamPhoto(this)">
        </div>
        <div style="display:flex;gap:8px;">
          <button class="hr-btn green" style="flex:1;" onclick="hrSaveTeam()">${editing ? 'আপডেট সেভ করুন' : 'টিমে যুক্ত করুন'}</button>
          ${editing ? `<button class="hr-btn lite" onclick="_HR.editTeamId='';hrRenderTeam()">বাতিল</button>` : ''}
        </div>
      </div>

      <div class="hr-card">
        <div class="hr-bar" style="margin-bottom:10px;">
          <select class="hr-sel" style="flex:1;" onchange="_HR.teamPage=this.value;hrRenderTeam()">${filterOpts}</select>
        </div>
        <div style="overflow-x:auto;">
          <table class="hr-tbl">
            <thead><tr><th>ক্রম</th><th>সদস্য ও পদবী</th><th>সেকশন</th><th>স্ট্যাটাস</th><th>অ্যাকশন</th></tr></thead>
            <tbody>${trs || '<tr><td colspan="5" style="text-align:center;padding:18px;color:#64748B;">কোনো টিম কার্ড যুক্ত করা হয়নি</td></tr>'}</tbody>
          </table>
        </div>
      </div>
    </div>`;
};

window.hrTeamAutoFill = function(memId) {
  if (!memId) return;
  const m = _hrMemInfo(memId);
  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ''; };
  setVal('tm-name', m.name);
  setVal('tm-name-bn', m.nameBn);
  setVal('tm-desig', m.desig);
  setVal('tm-photo', m.photo);
};

window.hrUploadTeamPhoto = async function(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  if (typeof window.hbUpload === 'function') {
    _hrToast('ছবি আপলোড হচ্ছে...');
    try {
      const url = await window.hbUpload(file, 'team-showcase');
      if (url) {
        const el = document.getElementById('tm-photo');
        if (el) el.value = url;
        _hrToast('ছবি আপলোড সম্পন্ন!');
      }
    } catch (e) {
      _hrToast('আপলোড ব্যর্থ: ' + (e.message || ''), 'err');
    }
  } else {
    const rd = new FileReader();
    rd.onload = () => {
      const el = document.getElementById('tm-photo');
      if (el) el.value = rd.result;
      _hrToast('ছবি প্রিভিউ যুক্ত হয়েছে।');
    };
    rd.readAsDataURL(file);
  }
};

window.hrEditTeam = function(id) {
  _HR.editTeamId = id;
  hrRenderTeam();
};

window.hrSaveTeam = async function() {
  const payload = {
    page_key: document.getElementById('tm-page')?.value || 'home_leadership',
    member_id: document.getElementById('tm-mem')?.value || null,
    display_name: (document.getElementById('tm-name')?.value || '').trim(),
    display_name_bn: (document.getElementById('tm-name-bn')?.value || '').trim() || null,
    designation: (document.getElementById('tm-desig')?.value || '').trim(),
    photo_url: (document.getElementById('tm-photo')?.value || '').trim() || null,
    sort_order: Number(document.getElementById('tm-order')?.value || 0),
    is_active: true
  };
  if (!payload.display_name || !payload.designation) {
    return _hrToast('নাম (English) এবং পদবী অবশ্যই লিখুন।', 'err');
  }

  let res;
  if (_HR.editTeamId) {
    res = await sb.from('portal_team_showcase').update(payload).eq('id', _HR.editTeamId);
  } else {
    res = await sb.from('portal_team_showcase').insert(payload);
  }
  if (res.error) return _hrToast('সেভ ব্যর্থ: ' + res.error.message, 'err');
  _HR.editTeamId = '';
  _hrToast('টিম শোকেস সেভ হয়েছে!');
  await hrReloadActive();
};

window.hrToggleTeamActive = async function(id, nextState) {
  const { error } = await sb.from('portal_team_showcase').update({ is_active: nextState }).eq('id', id);
  if (error) return _hrToast('আপডেট ব্যর্থ: ' + error.message, 'err');
  await hrReloadActive();
};

window.hrDeleteTeam = async function(id) {
  if (!confirm('এই টিম কার্ডটি মুছে ফেলবেন?')) return;
  const { error } = await sb.from('portal_team_showcase').delete().eq('id', id);
  if (error) return _hrToast('মুছতে ব্যর্থ: ' + error.message, 'err');
  _hrToast('টিম কার্ড মুছে ফেলা হয়েছে।');
  await hrReloadActive();
};
