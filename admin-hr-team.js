/* HBAYEF Portal Operations v78 — HR Leave, CEO Inbox, 7-Committee Team, Countdowns & Gallery (Block 1 of 3) */
window._HR = window._HR || {
  tab: 'leave', flt: 'all', q: '', leaves: [], inbox: [], team: [], cds: [], gals: [],
  pg: 'all', eid: '', galFlt: 'all', uploading: false
};

const _HRP = [
  ['roster_board',        '📋 তালিকা • বোর্ড মেম্বার তালিকা (হোম)'],
  ['roster_committee',    '📋 তালিকা • কমিটি তালিকা (হোম)'],
  ['home_leadership',     'হোম • সুপ্রিম অথরিটি ও শীর্ষ নেতৃত্ব'],
  ['home_advisors',       'হোম • উপদেষ্টা পরিষদ'],
  ['election_commission', 'ইলেকশন • নির্বাচন কমিশন'],
  ['talentova',           'অঙ্গসংগঠন • TALENTOVA'],
  ['genius_x',            'অঙ্গসংগঠন • GENIUS X'],
  ['nb_excelstar',        'অঙ্গসংগঠন • NB EXCELSTAR PLATFORM'],
  ['comm_edu',            'কমিটি ১ • শিক্ষা, সংস্কৃতি ও প্রতিযোগিতা বিষয়ক কমিটি'],
  ['comm_blood',          'কমিটি ২ • স্বেচ্ছায় রক্তদান ও মানবিক সহায়তা কমিটি'],
  ['comm_env',            'কমিটি ৩ • পরিবেশ সুরক্ষা, উন্নয়ন ও বৃক্ষরোপণ কমিটি'],
  ['comm_winter',         'কমিটি ৪ • পথশিশু সহায়তা ও শীতবস্ত্র বিতরণ কমিটি'],
  ['comm_health',         'কমিটি ৫ • স্বাস্থ্যসেবা ও সচেতনতা কমিটি'],
  ['comm_youth',          'কমিটি ৬ • যুব উন্নয়ন ও দক্ষতা বিকাশ কমিটি'],
  ['comm_debate',         'কমিটি ৭ • যুব নেতৃত্ব, বিতর্ক ও ক্রীড়া উন্নয়ন কমিটি']
];

const _HR_ORGS = [
  ['HBAYEF', 'HBAYEF (মূল ফাউন্ডেশন)'],
  ['TALENTOVA', 'TALENTOVA'],
  ['GENIUS X', 'GENIUS X'],
  ['NB EXCELSTAR PLATFORM', 'NB EXCELSTAR PLATFORM'],
  ['comm_edu', 'শিক্ষা, সংস্কৃতি ও প্রতিযোগিতা বিষয়ক কমিটি'],
  ['comm_blood', 'স্বেচ্ছায় রক্তদান ও মানবিক সহায়তা কমিটি'],
  ['comm_env', 'পরিবেশ সুরক্ষা ও বৃক্ষরোপণ কমিটি'],
  ['comm_winter', 'পথশিশু সহায়তা ও শীতবস্ত্র বিতরণ কমিটি'],
  ['comm_health', 'স্বাস্থ্যসেবা ও সচেতনতা কমিটি'],
  ['comm_youth', 'যুব উন্নয়ন ও দক্ষতা বিকাশ কমিটি'],
  ['comm_debate', 'যুব নেতৃত্ব, বিতর্ক ও ক্রীড়া উন্নয়ন কমিটি']
];

const _HRST = {
  pending_hr: ['HR পেন্ডিং', '#D97706'], hr_approved: ['CEO বাকি', '#00388C'],
  hr_rejected: ['HR বাতিল', '#E10600'], ceo_approved: ['অনুমোদিত', '#006A4E'], ceo_rejected: ['CEO বাতিল', '#E10600']
};
const _hrCeo = () => { const r = String(window.EA_ROLE || 'super_admin').toLowerCase(); return !r || /super|ceo|founder|chairman|^admin$/.test(r); };
const _hrDays = (s, e) => { const d = Math.round((new Date(e) - new Date(s)) / 864e5) + 1; return d > 0 ? d : 1; };

function _hrM(id) {
  const m = (window.A_MEMS || []).find(x => String(x.id) === String(id));
  if (!m) return { name: 'Member', bn: '', code: '', photo: '', des: 'Board Member' };
  const raw = Array.isArray(window.A_DES) ? A_DES.filter(d => String(d.member_id) === String(m.id)) : ((window.A_DES && A_DES[m.id]) || []);
  const p = raw.find(d => d.is_primary) || raw[0];
  return { name: m.full_name_en || 'Member', bn: m.full_name_bn || '', code: m.member_code || '', photo: m.photo_url || '', des: p ? `${p.title_full || p.title} • ${p.organization}` : 'HBAYEF Board' };
}

function _hrCompress(file, maxW = 680, maxH = 680) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onerror = () => reject(new Error('ছবি সঠিক নয়'));
    img.onload = () => {
      const sc = Math.min(1, maxW / (img.width || maxW), maxH / (img.height || maxH));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(blob => resolve(blob), 'image/jpeg', 0.8);
    };
    img.src = URL.createObjectURL(file);
  });
}

async function _hrSafeUpload(file, prefix, maxW = 480, maxH = 580) {
  const blob = await _hrCompress(file, maxW, maxH);
  if (!blob) throw new Error('ছবি প্রস্তুত করা যায়নি');
  const jf = new File([blob], `${prefix}_${Date.now()}.jpg`, { type: 'image/jpeg' });
  try { const u = await hbUpload('member-photos', jf, prefix); if (u) return u; } catch (_) {}
  const u2 = await hbUpload('org-logos', jf, prefix);
  if (u2) return u2;
  throw new Error('স্টোরেজ আপলোড ব্যর্থ হয়েছে');
}

window.hrCleanup = async function (show) {
  try {
    const { data, error } = await sb.rpc('cleanup_expired_hr_records');
    if (error) throw error;
    if (show) { hbToast(`ক্লিনআপ: ${data?.deleted_leaves || 0}টি ছুটি ও ${data?.deleted_inbox || 0}টি বার্তা মুছেছে`, 'success'); hrLoad(); }
  } catch (e) { if (show) hbToast(e.message, 'error'); }
};

window.mountHrTeamHub = async function () {
  const host = $('ap-hr'); if (!host) return;
  hrCleanup(false);
  if (!Array.isArray(window.A_MEMS) || !window.A_MEMS.length) {
    try { const { data } = await sb.from('members').select('*').order('created_at', { ascending: false }); if (data) window.A_MEMS = data; } catch (_) {}
  }
  host.innerHTML = `<div class="stack">
    <div class="card-3d row-between">
      <div><span class="badge badge-green">Portal Operations Center</span><h2 class="bn" style="font-size:18px;font-weight:800;color:#061838;margin-top:4px">📅 ছুটি, ইনবক্স, ৭-কমিটি টিম, কাউন্টডাউন ও গ্যালারি</h2></div>
      <div style="display:flex;gap:6px"><button onclick="hrCleanup(true)" class="btn btn-royal bn">🧹 ক্লিনআপ</button><button onclick="hrLoad()" class="btn btn-ghost bn">↻</button></div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:6px">
      <button onclick="hrTab('leave')" class="btn ${_HR.tab === 'leave' ? 'btn-green' : 'btn-royal'} bn">📅 ছুটি <span id="hr-cl" class="badge badge-red hidden"></span></button>
      <button onclick="hrTab('inbox')" class="btn ${_HR.tab === 'inbox' ? 'btn-green' : 'btn-royal'} bn">🔒 ইনবক্স <span id="hr-ci" class="badge badge-red hidden"></span></button>
      <button onclick="hrTab('team')" class="btn ${_HR.tab === 'team' ? 'btn-green' : 'btn-royal'} bn">👥 টিম (৭ কমিটিসহ)</button>
      <button onclick="hrTab('cd')" class="btn ${_HR.tab === 'cd' ? 'btn-green' : 'btn-royal'} bn">⏳ কাউন্টডাউন</button>
      <button onclick="hrTab('gal')" class="btn ${_HR.tab === 'gal' ? 'btn-green' : 'btn-royal'} bn">🖼️ গ্যালারি ও বিজয়ী</button>
    </div>
    <div id="hr-body"><div class="card-3d bn" style="text-align:center;color:#006A4E">লোড হচ্ছে...</div></div>
  </div>`;
  await hrLoad();
};
window.hrTab = t => { _HR.tab = t; mountHrTeamHub(); };

window.hrLoad = async function () {
  const b = $('hr-body'); if (!b) return;
  if (_HR.tab === 'leave') {
    const { data } = await sb.from('member_leave_requests').select('*').order('created_at', { ascending: false }).limit(100);
    _HR.leaves = data || [];
    const n = _HR.leaves.filter(r => r.status === 'pending_hr' || r.status === 'hr_approved').length;
    const c = $('hr-cl'); if (c) { c.textContent = n; c.classList.toggle('hidden', !n); }
    hrDrawLeaves();
  } else if (_HR.tab === 'inbox') {
    if (!_hrCeo()) { b.innerHTML = '<div class="card-3d bn">শুধুমাত্র CEO দেখতে পারবেন।</div>'; return; }
    const { data } = await sb.from('ceo_confidential_inbox').select('*').order('created_at', { ascending: false }).limit(100);
    _HR.inbox = data || [];
    const n = _HR.inbox.filter(r => !r.is_read).length;
    const c = $('hr-ci'); if (c) { c.textContent = n; c.classList.toggle('hidden', !n); }
    hrDrawInbox();
  } else if (_HR.tab === 'team') {
    const { data } = await sb.from('portal_team_showcase').select('*').order('page_key').order('sort_order');
    _HR.team = data || []; hrDrawTeam();
  } else if (_HR.tab === 'cd') {
    const { data } = await sb.from('portal_countdowns').select('*').order('sort_order');
    _HR.cds = data || []; hrDrawCountdowns();
  } else {
    const { data } = await sb.from('portal_gallery').select('*').order('event_date', { ascending: false }).limit(100);
    _HR.gals = data || []; hrDrawGallery();
  }
};
/* HBAYEF Portal Operations v78 — Leave, CEO Inbox & 7-Committee Team Showcase (Block 2 of 3) */
window.hrDrawLeaves = function () {
  const b = $('hr-body'), q = _HR.q.toLowerCase(), ceo = _hrCeo();
  const list = _HR.leaves.filter(r => (_HR.flt === 'all' || r.status === _HR.flt) && (!q || `${_hrM(r.member_id).name} ${_hrM(r.member_id).code} ${r.leave_type} ${r.reason}`.toLowerCase().includes(q)));
  b.innerHTML = `<div class="stack">
    <div class="card-3d" style="display:flex;flex-wrap:wrap;gap:7px">
      <select class="inp" style="width:165px" onchange="_HR.flt=this.value;hrDrawLeaves()"><option value="all">সব (${_HR.leaves.length})</option><option value="pending_hr">HR পেন্ডিং</option><option value="hr_approved">CEO বাকি</option><option value="ceo_approved">অনুমোদিত</option><option value="hr_rejected">HR বাতিল</option><option value="ceo_rejected">CEO বাতিল</option></select>
      <input class="inp" style="flex:1;min-width:150px" placeholder="খুঁজুন..." value="${esc(_HR.q)}" oninput="_HR.q=this.value;hrDrawLeaves()" />
    </div>
    ${list.map(r => {
      const m = _hrM(r.member_id), [lbl, bg] = _HRST[r.status] || [r.status, '#64748B'];
      return `<div class="card-3d" style="border-left:4px solid ${bg}">
        <div class="row-between"><div><b style="color:#061838">${esc(m.name)}</b> <small>(${esc(m.code)})</small><div style="font-size:11.5px;color:#475569">${esc(r.leave_type)} • ${esc(r.start_date)} → ${esc(r.end_date)} (${_hrDays(r.start_date, r.end_date)} দিন)</div></div>
        <div style="display:flex;gap:5px;align-items:center"><span class="mp-pill" style="background:${bg};color:#FFF">${lbl}</span><button onclick="hrDelLeave('${r.id}')" class="btn btn-danger" style="padding:3px 8px;font-size:11px">🗑️</button></div></div>
        <div class="bn" style="margin-top:6px;padding:8px;border-radius:8px;background:#F8FAFC;border:1px solid #CBD5E1;font-size:12.5px;color:#0F172A">${esc(r.reason)}</div>
        ${r.hr_note ? `<div class="bn" style="font-size:11.5px;margin-top:4px"><b>HR:</b> ${esc(r.hr_note)}</div>` : ''}${r.ceo_note ? `<div class="bn" style="font-size:11.5px;margin-top:2px"><b>CEO:</b> ${esc(r.ceo_note)}</div>` : ''}
        ${r.status === 'pending_hr' ? `<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:8px"><input id="hn-${r.id}" class="inp" style="flex:1;min-width:130px" placeholder="HR নোট" /><button onclick="hrActLeave('${r.id}','hr_approved')" class="btn btn-royal bn">HR অনুমোদন</button><button onclick="hrActLeave('${r.id}','hr_rejected')" class="btn btn-danger bn">বাতিল</button></div>` : ''}
        ${ceo && (r.status === 'hr_approved' || r.status === 'pending_hr') ? `<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px"><input id="cn-${r.id}" class="inp" style="flex:1;min-width:130px" placeholder="CEO নোট" /><button onclick="hrActLeave('${r.id}','ceo_approved')" class="btn btn-green bn">CEO অনুমোদন</button><button onclick="hrActLeave('${r.id}','ceo_rejected')" class="btn btn-danger bn">বাতিল</button></div>` : ''}
      </div>`;
    }).join('') || '<div class="card-3d bn" style="text-align:center;color:#64748B">কোনো ছুটির আবেদন নেই।</div>'}
  </div>`;
};
window.hrActLeave = async (id, st) => { const now = new Date().toISOString(), p = { status: st }; if (st.startsWith('hr_')) Object.assign(p, { hr_note: ($('hn-' + id)?.value || '').trim(), hr_actor_name: window.EA_ACTOR_NAME || 'HR', hr_reviewed_at: now }); else Object.assign(p, { ceo_note: ($('cn-' + id)?.value || '').trim(), ceo_reviewed_at: now }); await sb.from('member_leave_requests').update(p).eq('id', id); hbToast('আপডেট হয়েছে!', 'success'); hrLoad(); };
window.hrDelLeave = async id => { if (!confirm('ছুটির আবেদন মুছবেন?')) return; await sb.from('member_leave_requests').delete().eq('id', id); hrLoad(); };

window.hrDrawInbox = function () {
  $('hr-body').innerHTML = `<div class="stack">
    <div class="card-3d bn" style="font-size:12px;color:#475569">অভিযোগ/বার্তা ৭ দিন পর অটো ডিলিট হয়; চাইলে যেকোনো সময় মুছতে পারবেন।</div>
    ${_HR.inbox.map(r => {
      const m = _hrM(r.member_id), left = Math.max(0, 7 - Math.floor((Date.now() - new Date(r.created_at).getTime()) / 864e5));
      return `<div class="card-3d" style="border-left:4px solid ${r.is_read ? '#00388C' : '#E10600'}">
        <div class="row-between"><div><span class="badge badge-blue">${esc(r.category || 'Inbox')}</span> <b class="bn" style="color:#061838">${esc(r.subject)}</b></div>
        <div style="display:flex;gap:5px;align-items:center"><small style="color:#64748B">${left} দিন বাকি</small><button onclick="hrDelInbox('${r.id}')" class="btn btn-danger" style="padding:3px 8px;font-size:11px">🗑️</button></div></div>
        <div style="font-size:11.5px;margin-top:4px;color:#475569"><b>${esc(m.name)}</b> (${esc(m.code)})</div>
        <div class="bn" style="margin-top:6px;padding:8px;border-radius:8px;background:#F8FAFC;border:1px solid #CBD5E1;font-size:12.5px;white-space:pre-line;color:#0F172A">${esc(r.message)}</div>
        ${r.ceo_reply ? `<div class="bn" style="margin-top:6px;padding:7px;border-radius:8px;background:#DCFCE7;border:1px solid #86EFAC;font-size:12px;color:#064E3B"><b>উত্তর:</b> ${esc(r.ceo_reply)}</div>` : ''}
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:8px"><input id="rp-${r.id}" class="inp" style="flex:1;min-width:150px" placeholder="CEO উত্তর..." value="${esc(r.ceo_reply || '')}" /><button onclick="hrRepInbox('${r.id}')" class="btn btn-green bn">উত্তর পাঠান</button>${!r.is_read ? `<button onclick="hrReadInbox('${r.id}')" class="btn btn-ghost bn">পঠিত</button>` : ''}</div>
      </div>`;
    }).join('') || '<div class="card-3d bn" style="text-align:center;color:#64748B">ইনবক্স খালি।</div>'}
  </div>`;
};
window.hrRepInbox = async id => { const reply = ($('rp-' + id)?.value || '').trim(); if (!reply) return hbToast('উত্তর লিখুন।', 'error'); await sb.from('ceo_confidential_inbox').update({ ceo_reply: reply, is_read: true, replied_at: new Date().toISOString() }).eq('id', id); hbToast('উত্তর পাঠানো হয়েছে!', 'success'); hrLoad(); };
window.hrReadInbox = async id => { await sb.from('ceo_confidential_inbox').update({ is_read: true }).eq('id', id); hrLoad(); };
window.hrDelInbox = async id => { if (!confirm('বার্তা মুছবেন?')) return; await sb.from('ceo_confidential_inbox').delete().eq('id', id); hrLoad(); };

window.hrDrawTeam = function () {
  const ed = _HR.eid ? _HR.team.find(x => String(x.id) === String(_HR.eid)) : null;
  const mems = (window.A_MEMS || []).filter(m => m.status !== 'Former');
  const list = _HR.team.filter(r => _HR.pg === 'all' || r.page_key === _HR.pg);
  $('hr-body').innerHTML = `<div class="grid-2" style="align-items:start">
    <div class="card-3d stack">
      <h3 class="bn" style="font-size:15.5px;font-weight:800;color:#061838">${ed ? '✏️ নেতৃত্ব কার্ড এডিট' : '➕ নতুন নেতৃত্ব কার্ড (মূল, ৩ সংস্থা ও ৭ কমিটি)'}</h3>
      <select id="tm-pg" class="inp">${_HRP.map(([k, l]) => `<option value="${k}" ${(ed?.page_key || 'home_leadership') === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
      <select id="tm-m" class="inp" onchange="hrFillTeam(this.value)"><option value="">-- মেম্বার অটো-ফিল (ছবিসহ) --</option>${mems.map(m => `<option value="${m.id}" ${String(ed?.member_id) === String(m.id) ? 'selected' : ''}>${esc(m.full_name_en)} (${esc(m.member_code || '')})</option>`).join('')}</select>
      <div class="grid-2"><input id="tm-n" class="inp" placeholder="Name (EN) *" value="${esc(ed?.display_name || '')}" /><input id="tm-b" class="inp bn" placeholder="নাম (বাংলা)" value="${esc(ed?.display_name_bn || '')}" /></div>
      <input id="tm-d" class="inp" placeholder="Designation *" value="${esc(ed?.designation || '')}" />
      <div style="display:flex;align-items:center;gap:10px;padding:8px;border-radius:10px;background:#F8FAFC;border:1px solid #CBD5E1">
        <img id="tm-prev" src="${esc(ed?.photo_url || '')}" style="width:52px;height:64px;border-radius:8px;object-fit:cover;object-position:top center;border:1.5px solid #006A4E;display:${ed?.photo_url ? 'block' : 'none'}">
        <div style="flex:1;min-width:0"><input type="file" accept="image/*" class="inp" onchange="hrUpTeam(this)" /><div id="tm-up-st" class="bn" style="font-size:11px;margin-top:3px;color:#475569">${ed?.photo_url ? '✅ ছবি যুক্ত আছে' : 'ছবি আপলোড করুন'}</div></div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 74px;gap:6px"><input id="tm-u" class="inp" placeholder="Photo URL" value="${esc(ed?.photo_url || '')}" oninput="hrSyncPrev(this.value)" /><input id="tm-o" type="number" class="inp" title="সিরিয়াল" value="${ed?.sort_order ?? (_HR.team.length + 1)}" /></div>
      <div style="display:flex;gap:6px"><button id="tm-save-btn" onclick="hrSaveTeam()" class="btn btn-green bn" style="flex:1">💾 সেভ করুন</button>${ed ? `<button onclick="_HR.eid='';hrDrawTeam()" class="btn btn-ghost bn">বাতিল</button>` : ''}</div>
    </div>
    <div class="card-3d stack">
      <select class="inp" onchange="_HR.pg=this.value;hrDrawTeam()"><option value="all">সব শাখা (${_HR.team.length})</option>${_HRP.map(([k, l]) => `<option value="${k}" ${_HR.pg === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
      ${list.map(r => `<div class="row-between" style="padding:8px;border-radius:10px;background:#F8FAFC;border:1px solid #CBD5E1">
        <div style="display:flex;align-items:center;gap:8px;min-width:0"><b style="color:#00388C">#${r.sort_order ?? 0}</b>${r.photo_url ? `<img src="${esc(r.photo_url)}" loading="lazy" style="width:36px;height:44px;border-radius:6px;object-fit:cover;object-position:top center">` : ''}<div style="min-width:0"><div style="font-weight:800;font-size:12.5px;color:#061838">${esc(r.display_name)}</div><div style="font-size:10.5px;color:#475569">${esc(r.designation)}</div></div></div>
        <div style="display:flex;gap:4px"><button onclick="_HR.eid='${r.id}';hrDrawTeam()" class="btn btn-royal" style="padding:4px 8px;font-size:11px">এডিট</button><button onclick="hrTogTeam('${r.id}',${r.is_active === false})" class="btn btn-ghost" style="padding:4px 8px;font-size:11px">${r.is_active !== false ? 'লুকান' : 'দেখান'}</button><button onclick="hrDelTeam('${r.id}')" class="btn btn-danger" style="padding:4px 8px;font-size:11px">✕</button></div>
      </div>`).join('') || '<div class="bn" style="text-align:center;color:#64748B">কোনো কার্ড নেই।</div>'}
    </div>
  </div>`;
};
window.hrSyncPrev = u => { const i = $('tm-prev'); if (i) { if (u?.trim()) { i.src = u.trim(); i.style.display = 'block'; } else i.style.display = 'none'; } };
window.hrFillTeam = id => { if (!id) return; const m = _hrM(id); $('tm-n').value = m.name; $('tm-b').value = m.bn; $('tm-d').value = m.des; $('tm-u').value = m.photo; hrSyncPrev(m.photo); };
window.hrUpTeam = async inp => { const f = inp.files?.[0]; if (!f) return; _HR.uploading = true; $('tm-save-btn').disabled = true; $('tm-up-st').textContent = '⏳ আপলোড হচ্ছে...'; try { const u = await _hrSafeUpload(f, 'team', 420, 520); $('tm-u').value = u; hrSyncPrev(u); $('tm-up-st').textContent = '✅ ছবি প্রস্তুত!'; hbToast('ছবি যুক্ত হয়েছে!', 'success'); } catch (e) { hbToast(e.message, 'error'); } finally { _HR.uploading = false; $('tm-save-btn').disabled = false; } };
window.hrSaveTeam = async () => { if (_HR.uploading) return hbToast('আপলোড শেষ হতে দিন।', 'error'); const p = { page_key: $('tm-pg').value, member_id: $('tm-m').value || null, display_name: $('tm-n').value.trim(), display_name_bn: $('tm-b').value.trim() || null, designation: $('tm-d').value.trim(), photo_url: $('tm-u').value.trim() || null, sort_order: Number($('tm-o').value || 0), is_active: true }; if (!p.display_name || !p.designation) return hbToast('নাম ও পদবী লিখুন।', 'error'); const { error } = _HR.eid ? await sb.from('portal_team_showcase').update(p).eq('id', _HR.eid) : await sb.from('portal_team_showcase').insert(p); if (error) return hbToast(error.message, 'error'); _HR.eid = ''; hbToast('টিম কার্ড সেভ হয়েছে!', 'success'); hrLoad(); };
window.hrTogTeam = async (id, on) => { await sb.from('portal_team_showcase').update({ is_active: on }).eq('id', id); hrLoad(); };
window.hrDelTeam = async id => { if (!confirm('মুছবেন?')) return; await sb.from('portal_team_showcase').delete().eq('id', id); hrLoad(); };
/* HBAYEF Portal Operations v78 — Countdowns & 7-Committee Gallery Manager (Block 3 of 3) */
window.hrDrawCountdowns = function () {
  const orgOpts = _HR_ORGS.map(([k, l]) => `<option value="${k}">${l}</option>`).join('');
  const orgLbl = k => (_HR_ORGS.find(x => x[0] === k)?.[1]) || k;
  $('hr-body').innerHTML = `<div class="grid-2" style="align-items:start">
    <div class="card-3d stack">
      <h3 class="bn" style="font-size:15.5px;font-weight:800;color:#061838">⏳ নতুন ইভেন্ট কাউন্টডাউন যোগ করুন</h3>
      <select id="cd-org" class="inp">${orgOpts}</select>
      <input id="cd-title" class="inp bn" placeholder="ইভেন্টের নাম (যেমন: HBAYEF ১ম বর্ষপূর্তি – ২০২৭) *" />
      <input id="cd-sub" class="inp bn" placeholder="ছোট বিবরণ (ঐচ্ছিক)" />
      <div><label class="bn" style="font-size:11.5px;font-weight:700;color:#061838">লক্ষ্য তারিখ ও সময় *</label><input id="cd-at" type="datetime-local" class="inp" /></div>
      <div class="grid-2"><input id="cd-albl" class="inp bn" placeholder="বাটন লেখা (ঐচ্ছিক)" /><input id="cd-aurl" class="inp" placeholder="লিংক URL (ঐচ্ছিক)" /></div>
      <button onclick="hrSaveCountdown()" class="btn btn-green bn">💾 কাউন্টডাউন চালু করুন</button>
    </div>
    <div class="card-3d stack">
      <h3 class="bn" style="font-size:15px;font-weight:800;color:#061838">চলমান কাউন্টডাউন তালিকা (${_HR.cds.length})</h3>
      ${_HR.cds.map(c => `<div class="row-between" style="padding:9px;border-radius:10px;background:#F8FAFC;border:1px solid #CBD5E1">
        <div><span class="badge badge-blue">${esc(orgLbl(c.organization_key))}</span><div class="bn" style="font-weight:800;font-size:13.5px;color:#061838;margin-top:3px">${esc(c.title)}</div><div style="font-size:11px;color:#475569">${esc(String(c.target_at || '').replace('T', ' ').slice(0, 16))}</div></div>
        <div style="display:flex;gap:5px"><button onclick="hrTogCD('${c.id}',${c.is_active === false})" class="btn btn-ghost" style="padding:4px 8px;font-size:11px">${c.is_active !== false ? 'লুকান' : 'দেখান'}</button><button onclick="hrDelCD('${c.id}')" class="btn btn-danger" style="padding:4px 8px;font-size:11px">🗑️</button></div>
      </div>`).join('') || '<div class="bn" style="text-align:center;color:#64748B">কোনো কাউন্টডাউন যুক্ত করা হয়নি।</div>'}
    </div>
  </div>`;
};
window.hrSaveCountdown = async function () {
  const title = $('cd-title').value.trim(), at = $('cd-at').value;
  if (!title || !at) return hbToast('ইভেন্টের নাম ও তারিখ দিন।', 'error');
  const { error } = await sb.from('portal_countdowns').insert({
    organization_key: $('cd-org').value, title, subtitle: $('cd-sub').value.trim() || null,
    target_at: new Date(at).toISOString(), action_label: $('cd-albl').value.trim() || null,
    action_url: $('cd-aurl').value.trim() || null, sort_order: _HR.cds.length + 1, is_active: true
  });
  if (error) return hbToast(error.message, 'error');
  hbToast('কাউন্টডাউন যুক্ত হয়েছে!', 'success'); hrLoad();
};
window.hrTogCD = async (id, on) => { await sb.from('portal_countdowns').update({ is_active: on }).eq('id', id); hrLoad(); };
window.hrDelCD = async id => { if (!confirm('কাউন্টডাউন মুছবেন?')) return; await sb.from('portal_countdowns').delete().eq('id', id); hrLoad(); };

window.hrDrawGallery = function () {
  const orgOpts = _HR_ORGS.filter(x => x[0] !== 'HBAYEF').map(([k, l]) => `<option value="${k}">${l}</option>`).join('');
  const orgLbl = k => (_HR_ORGS.find(x => x[0] === k)?.[1]) || k;
  const list = _HR.gals.filter(g => _HR.galFlt === 'all' || g.organization_key === _HR.galFlt);
  $('hr-body').innerHTML = `<div class="grid-2" style="align-items:start">
    <div class="card-3d stack">
      <h3 class="bn" style="font-size:15.5px;font-weight:800;color:#061838">🖼️ নতুন গ্যালারি / বিজয়ী / কার্যক্রম ছবি (৭ কমিটিসহ)</h3>
      <div class="grid-2">
        <select id="gl-org" class="inp">${orgOpts}</select>
        <select id="gl-cat" class="inp bn">
          <option value="কার্যক্রম">🌱 কার্যক্রম</option>
          <option value="বিজয়ী">🏆 বিজয়ী ও অর্জন</option>
          <option value="পথশিশু সহায়তা">👶 পথশিশু সহায়তা (কমিটি ৪)</option>
          <option value="শীতবস্ত্র বিতরণ">🧥 শীতবস্ত্র বিতরণ (কমিটি ৪)</option>
        </select>
      </div>
      <input id="gl-title" class="inp bn" placeholder="ইভেন্ট বা কার্যক্রমের শিরোনাম *" />
      <div class="grid-2"><input id="gl-person" class="inp bn" placeholder="বিজয়ী / শিল্পীর নাম (ঐচ্ছিক)" /><input id="gl-date" type="date" class="inp" value="${new Date().toISOString().slice(0, 10)}" /></div>
      <textarea id="gl-cap" rows="2" class="inp bn" placeholder="ছোট বিবরণ (ঐচ্ছিক)..."></textarea>
      <div style="display:flex;align-items:center;gap:10px;padding:8px;border-radius:10px;background:#F8FAFC;border:1px solid #CBD5E1">
        <img id="gl-prev" style="width:64px;height:52px;border-radius:7px;object-fit:cover;display:none;border:1.5px solid #006A4E">
        <div style="flex:1;min-width:0"><input type="file" accept="image/*" class="inp" onchange="hrUpGal(this)" /><div id="gl-up-st" class="bn" style="font-size:11px;margin-top:3px;color:#475569">ছবি সিলেক্ট করুন *</div></div>
      </div>
      <input id="gl-url" class="inp" placeholder="Image URL (অটো বসে যাবে)" />
      <button id="gl-save-btn" onclick="hrSaveGallery()" class="btn btn-green bn">💾 গ্যালারিতে যুক্ত করুন</button>
    </div>
    <div class="card-3d stack">
      <select class="inp" onchange="_HR.galFlt=this.value;hrDrawGallery()"><option value="all">সব সংস্থা ও ৭ কমিটি (${_HR.gals.length})</option>${orgOpts}</select>
      ${list.map(g => `<div class="row-between" style="padding:8px;border-radius:10px;background:#F8FAFC;border:1px solid #CBD5E1">
        <div style="display:flex;align-items:center;gap:9px;min-width:0"><img src="${esc(g.image_url)}" loading="lazy" style="width:52px;height:42px;border-radius:6px;object-fit:cover"><div style="min-width:0"><div class="bn" style="font-weight:800;font-size:12.5px;color:#061838">${esc(g.title)}</div><div style="font-size:10.5px;color:#475569">${esc(orgLbl(g.organization_key))} • ${esc(g.event_date || '')}${g.person_name ? ' • 🏆 ' + esc(g.person_name) : ''}</div></div></div>
        <button onclick="hrDelGal('${g.id}')" class="btn btn-danger" style="padding:4px 8px;font-size:11px">🗑️</button>
      </div>`).join('') || '<div class="bn" style="text-align:center;color:#64748B">গ্যালারিতে এখনো কোনো ছবি নেই।</div>'}
    </div>
  </div>`;
};
window.hrUpGal = async inp => { const f = inp.files?.[0]; if (!f) return; _HR.uploading = true; $('gl-save-btn').disabled = true; $('gl-up-st').textContent = '⏳ ছবি আপলোড হচ্ছে...'; try { const u = await _hrSafeUpload(f, 'gallery', 820, 680); $('gl-url').value = u; const p = $('gl-prev'); if (p) { p.src = u; p.style.display = 'block'; } $('gl-up-st').textContent = '✅ ছবি প্রস্তুত! এবার যুক্ত করুন।'; hbToast('ছবি প্রস্তুত!', 'success'); } catch (e) { hbToast(e.message, 'error'); } finally { _HR.uploading = false; $('gl-save-btn').disabled = false; } };
window.hrSaveGallery = async () => { if (_HR.uploading) return hbToast('আপলোড শেষ হতে দিন।', 'error'); const title = $('gl-title').value.trim(), image_url = $('gl-url').value.trim(); if (!title || !image_url) return hbToast('শিরোনাম ও ছবি দিন।', 'error'); const { error } = await sb.from('portal_gallery').insert({ organization_key: $('gl-org').value, category: $('gl-cat').value, title, person_name: $('gl-person').value.trim() || null, caption: $('gl-cap').value.trim() || null, image_url, event_date: $('gl-date').value || new Date().toISOString().slice(0, 10), is_active: true }); if (error) return hbToast(error.message, 'error'); hbToast('গ্যালারিতে ছবি যুক্ত হয়েছে!', 'success'); hrLoad(); };
window.hrDelGal = async id => { if (!confirm('ছবিটি মুছবেন?')) return; await sb.from('portal_gallery').delete().eq('id', id); hrLoad(); };
/* HBAYEF Official Roster Pages Manager (Multi-Page HD Upload — Board & Committee Lists) */
(function () {
  const _origMount = window.mountHrTeamHub;
  const _origLoad = window.hrLoad;
  _HR.rosters = _HR.rosters || [];
  _HR.rosterType = _HR.rosterType || 'roster_board';

  function _rosShrinkHD(file) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onerror = () => reject(new Error('ছবি সঠিক নয়'));
      img.onload = () => {
        const sc = Math.min(1, 1280 / (img.width || 1280), 1850 / (img.height || 1850));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * sc);
        c.height = Math.round(img.height * sc);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        c.toBlob(b => resolve(b), 'image/jpeg', 0.88);
      };
      img.src = URL.createObjectURL(file);
    });
  }

  window.mountHrTeamHub = async function () {
    await _origMount();
    const bar = $('ap-hr')?.querySelector('button[onclick="hrTab(\'gal\')"]')?.parentNode;
    if (bar && !$('hr-tab-roster-btn')) {
      const btn = document.createElement('button');
      btn.id = 'hr-tab-roster-btn';
      btn.className = `btn ${_HR.tab === 'roster' ? 'btn-green' : 'btn-royal'} bn`;
      btn.textContent = '📋 তালিকা (বোর্ড ও কমিটি)';
      btn.onclick = () => hrTab('roster');
      bar.appendChild(btn);
    }
  };

  window.hrLoad = async function () {
    if (_HR.tab === 'roster') {
      const b = $('hr-body');
      if (b) b.innerHTML = '<div class="card-3d bn" style="text-align:center;color:#006A4E">তালিকার পৃষ্ঠাগুলো লোড হচ্ছে...</div>';
      const { data } = await sb.from('portal_gallery').select('*')
        .in('organization_key', ['roster_board', 'roster_committee'])
        .order('created_at', { ascending: true }).limit(60);
      _HR.rosters = (data || []).sort((a, b) => String(a.title || '').localeCompare(String(b.title || ''), undefined, { numeric: true }));
      hrDrawRoster();
      return;
    }
    return _origLoad();
  };

  window.hrDrawRoster = function () {
    const b = $('hr-body'); if (!b) return;
    const isB = _HR.rosterType === 'roster_board';
    const list = _HR.rosters.filter(r => r.organization_key === _HR.rosterType);
    const bCnt = _HR.rosters.filter(r => r.organization_key === 'roster_board').length;
    const cCnt = _HR.rosters.filter(r => r.organization_key === 'roster_committee').length;

    b.innerHTML = `<div class="grid-2" style="align-items:start">
      <div class="card-3d stack">
        <h3 class="bn" style="font-size:15.5px;font-weight:800;color:#061838">📋 অফিশিয়াল তালিকার পৃষ্ঠা আপলোড (একসাথে সব পেজ)</h3>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
          <button type="button" onclick="_HR.rosterType='roster_board';hrDrawRoster()" class="btn ${isB ? 'btn-green' : 'btn-royal'} bn" style="font-size:12px">🏛️ বোর্ড তালিকা (${bCnt})</button>
          <button type="button" onclick="_HR.rosterType='roster_committee';hrDrawRoster()" class="btn ${!isB ? 'btn-green' : 'btn-royal'} bn" style="font-size:12px">🌿 কমিটি তালিকা (${cCnt})</button>
        </div>
        <div class="grid-2">
          <input id="ros-title" class="inp bn" value="${isB ? 'অফিসিয়াল পদবী ও আইডি তালিকা — ২০২৭' : '৭টি বিশেষায়িত কমিটির তালিকা — ২০২৭'}" placeholder="তালিকার শিরোনাম" />
          <input id="ros-start" type="number" min="1" class="inp" value="${list.length + 1}" title="শুরুর পৃষ্ঠা নং" />
        </div>
        <div>
          <label class="bn" style="font-size:11.5px;font-weight:700;color:#475569">তালিকার ছবি সিলেক্ট করুন (একসাথে ১–১০টি পৃষ্ঠা সিলেক্ট করা যাবে) *</label>
          <input id="ros-files" type="file" accept="image/*" multiple class="inp" style="margin-top:4px" />
        </div>
        <div id="ros-st" class="bn" style="font-size:12px;color:#006A4E;font-weight:700"></div>
        <button id="ros-btn" type="button" onclick="hrUploadRosters()" class="btn btn-green bn">⬆️ তালিকার পৃষ্ঠাগুলো সেভ করুন</button>
      </div>

      <div class="card-3d stack">
        <div class="row-between">
          <h3 class="bn" style="font-size:15px;font-weight:800;color:#061838">${isB ? '🏛️ বোর্ড মেম্বার তালিকা' : '🌿 কমিটি তালিকা'} (${list.length} পৃষ্ঠা)</h3>
          ${list.length ? `<button type="button" onclick="hrClearRosterType()" class="btn btn-danger bn" style="padding:4px 9px;font-size:11px">সব মুছুন</button>` : ''}
        </div>
        ${list.map((r, i) => `<div class="row-between" style="padding:8px;border-radius:10px;background:#F8FAFC;border:1px solid #CBD5E1">
          <div style="display:flex;align-items:center;gap:9px;min-width:0">
            <b style="color:#00388C">#${i + 1}</b>
            <a href="${esc(r.image_url)}" target="_blank"><img src="${esc(r.image_url)}" loading="lazy" style="width:44px;height:60px;border-radius:5px;object-fit:cover;border:1px solid #94A3B8"></a>
            <div style="min-width:0"><div class="bn" style="font-weight:800;font-size:12.5px;color:#061838">${esc(r.title)}</div><div style="font-size:10.5px;color:#475569">${esc(r.event_date || '')}</div></div>
          </div>
          <button type="button" onclick="hrDelRoster('${r.id}')" class="btn btn-danger" style="padding:4px 8px;font-size:11px">🗑️</button>
        </div>`).join('') || '<div class="bn" style="text-align:center;color:#64748B;padding:12px">এই তালিকায় এখনো কোনো পৃষ্ঠা আপলোড হয়নি।</div>'}
      </div>
    </div>`;
  };

  window.hrUploadRosters = async function () {
    const files = Array.from($('ros-files')?.files || []);
    if (!files.length) return hbToast('কমপক্ষে ১টি তালিকার ছবি সিলেক্ট করুন।', 'error');
    const prefix = ($('ros-title')?.value || 'অফিসিয়াল তালিকা').trim();
    let pNo = Math.max(1, Number($('ros-start')?.value || 1));
    const btn = $('ros-btn'), st = $('ros-st');
    if (btn) btn.disabled = true;

    try {
      let ok = 0;
      for (let i = 0; i < files.length; i++) {
        if (st) st.textContent = `⏳ আপলোড হচ্ছে: ${i + 1} / ${files.length} পৃষ্ঠা...`;
        const blob = await _rosShrinkHD(files[i]);
        const jf = new File([blob], `roster_${Date.now()}_${pNo}.jpg`, { type: 'image/jpeg' });
        let url = '';
        try { url = await hbUpload('org-logos', jf, 'roster'); } catch (_) { url = await hbUpload('member-photos', jf, 'roster'); }
        const { error } = await sb.from('portal_gallery').insert({
          organization_key: _HR.rosterType,
          category: 'roster_page',
          title: `${prefix} — পৃষ্ঠা ${String(pNo).padStart(2, '0')}`,
          image_url: url,
          event_date: new Date().toISOString().slice(0, 10),
          is_active: true
        });
        if (error) throw error;
        ok++; pNo++;
      }
      if (st) st.textContent = '';
      hbToast(`${ok}টি পৃষ্ঠা সফলভাবে সেভ হয়েছে!`, 'success');
      hrLoad();
    } catch (e) {
      hbToast('আপলোড ব্যর্থ: ' + (e?.message || e), 'error');
    } finally {
      if (btn) btn.disabled = false;
    }
  };

  window.hrDelRoster = async function (id) {
    if (!confirm('এই পৃষ্ঠাটি মুছে ফেলবেন?')) return;
    await sb.from('portal_gallery').delete().eq('id', id);
    hrLoad();
  };

  window.hrClearRosterType = async function () {
    if (!confirm('এই তালিকার সব পৃষ্ঠা একসাথে মুছে ফেলবেন?')) return;
    await sb.from('portal_gallery').delete().eq('organization_key', _HR.rosterType);
    hbToast('সব পৃষ্ঠা মুছে ফেলা হয়েছে।', 'success');
    hrLoad();
  };
})();
