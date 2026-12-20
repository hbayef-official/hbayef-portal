/* HBAYEF Foundation OS — HR Leave, CEO Inbox & Team Showcase with Guaranteed Photo Save (admin-hr-team.js) */
window._HR = window._HR || { tab: 'leave', flt: 'all', q: '', leaves: [], inbox: [], team: [], pg: 'all', eid: '', uploading: false };
const _HRP = [
  ['home_leadership', 'হোম • কেন্দ্রীয় নেতৃত্ব'], ['home_advisors', 'হোম • উপদেষ্টা পরিষদ'],
  ['election_commission', 'ইলেকশন • নির্বাচন কমিশন'], ['talentova', 'TALENTOVA নেতৃত্ব'],
  ['genius_x', 'GENIUS X নেতৃত্ব'], ['nb_excelstar', 'NB EXCELSTAR নেতৃত্ব']
];
const _HRST = {
  pending_hr: ['HR পেন্ডিং', '#D97706'], hr_approved: ['CEO বাকি', '#00388C'],
  hr_rejected: ['HR বাতিল', '#E10600'], ceo_approved: ['অনুমোদিত', '#4FA300'], ceo_rejected: ['CEO বাতিল', '#E10600']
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

window.hrCleanup = async function (show) {
  try {
    const { data, error } = await sb.rpc('cleanup_expired_hr_records');
    if (error) throw error;
    if (show) { hbToast(`ক্লিনআপ: ${data?.deleted_leaves || 0}টি ছুটি ও ${data?.deleted_inbox || 0}টি বার্তা মুছেছে`, 'success'); hrLoad(); }
  } catch (e) { if (show) hbToast('ক্লিনআপ ব্যর্থ: ' + e.message, 'error'); }
};

window.mountHrTeamHub = async function () {
  const host = $('ap-hr'); if (!host) return;
  hrCleanup(false);
  if (!Array.isArray(window.A_MEMS) || !window.A_MEMS.length) {
    try { const { data } = await sb.from('members').select('*').order('created_at', { ascending: false }); if (data) window.A_MEMS = data; } catch (_) {}
  }
  host.innerHTML = `<div class="stack">
    <div class="card-3d row-between">
      <div><span class="badge badge-green">HR &amp; Governance</span><h2 class="bn" style="font-size:18px;font-weight:800;color:#6DD400;margin-top:4px">📅 ছুটি, CEO ইনবক্স ও টিম শোকেস</h2></div>
      <div style="display:flex;gap:6px"><button onclick="hrCleanup(true)" class="btn btn-royal bn">🧹 ক্লিনআপ</button><button onclick="hrLoad()" class="btn btn-ghost bn">↻</button></div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:7px">
      <button onclick="hrTab('leave')" class="btn ${_HR.tab === 'leave' ? 'btn-green' : 'btn-royal'} bn">📅 ছুটি <span id="hr-cl" class="badge badge-red hidden"></span></button>
      <button onclick="hrTab('inbox')" class="btn ${_HR.tab === 'inbox' ? 'btn-green' : 'btn-royal'} bn">🔒 CEO ইনবক্স <span id="hr-ci" class="badge badge-red hidden"></span></button>
      <button onclick="hrTab('team')" class="btn ${_HR.tab === 'team' ? 'btn-green' : 'btn-royal'} bn">👥 টিম শোকেস</button>
    </div>
    <div id="hr-body"><div class="card-3d bn" style="text-align:center;color:#A6F456">লোড হচ্ছে...</div></div>
  </div>`;
  await hrLoad();
};
window.hrTab = t => { _HR.tab = t; mountHrTeamHub(); };

window.hrLoad = async function () {
  const b = $('hr-body'); if (!b) return;
  if (_HR.tab === 'leave') {
    const { data, error } = await sb.from('member_leave_requests').select('*').order('created_at', { ascending: false }).limit(150);
    if (error) hbToast(error.message, 'error');
    _HR.leaves = data || [];
    const n = _HR.leaves.filter(r => r.status === 'pending_hr' || r.status === 'hr_approved').length;
    const c = $('hr-cl'); if (c) { c.textContent = n; c.classList.toggle('hidden', !n); }
    hrDrawLeaves();
  } else if (_HR.tab === 'inbox') {
    if (!_hrCeo()) { b.innerHTML = '<div class="card-3d bn" style="color:#FCA5A5">শুধুমাত্র CEO দেখতে পারবেন।</div>'; return; }
    const { data, error } = await sb.from('ceo_confidential_inbox').select('*').order('created_at', { ascending: false }).limit(150);
    if (error) hbToast(error.message, 'error');
    _HR.inbox = data || [];
    const n = _HR.inbox.filter(r => !r.is_read).length;
    const c = $('hr-ci'); if (c) { c.textContent = n; c.classList.toggle('hidden', !n); }
    hrDrawInbox();
  } else {
    const { data, error } = await sb.from('portal_team_showcase').select('*').order('page_key').order('sort_order');
    if (error) hbToast(error.message, 'error');
    _HR.team = data || [];
    hrDrawTeam();
  }
};

window.hrDrawLeaves = function () {
  const b = $('hr-body'), q = _HR.q.toLowerCase(), ceo = _hrCeo();
  const list = _HR.leaves.filter(r => (_HR.flt === 'all' || r.status === _HR.flt) && (!q || `${_hrM(r.member_id).name} ${_hrM(r.member_id).code} ${r.leave_type} ${r.reason}`.toLowerCase().includes(q)));
  b.innerHTML = `<div class="stack">
    <div class="card-3d" style="display:flex;flex-wrap:wrap;gap:7px">
      <select class="inp" style="width:170px" onchange="_HR.flt=this.value;hrDrawLeaves()"><option value="all">সব (${_HR.leaves.length})</option><option value="pending_hr">HR পেন্ডিং</option><option value="hr_approved">CEO বাকি</option><option value="ceo_approved">অনুমোদিত</option><option value="hr_rejected">HR বাতিল</option><option value="ceo_rejected">CEO বাতিল</option></select>
      <input class="inp" style="flex:1;min-width:150px" placeholder="খুঁজুন..." value="${esc(_HR.q)}" oninput="_HR.q=this.value;hrDrawLeaves()" />
    </div>
    ${list.map(r => {
      const m = _hrM(r.member_id), [lbl, bg] = _HRST[r.status] || [r.status, '#64748B'];
      return `<div class="card-3d" style="border-left:4px solid ${bg}">
        <div class="row-between"><div><b>${esc(m.name)}</b> <small style="color:#6DD400">${esc(m.code)}</small><div style="font-size:11px;color:#94A3B8">${esc(r.leave_type)} • ${esc(r.start_date)} → ${esc(r.end_date)} (${_hrDays(r.start_date, r.end_date)} দিন)</div></div>
        <div style="display:flex;gap:5px;align-items:center"><span style="background:${bg};color:#fff;padding:2px 8px;border-radius:99px;font-size:10.5px;font-weight:800">${lbl}</span><button onclick="hrDelLeave('${r.id}')" class="btn btn-danger" style="padding:3px 8px;font-size:11px">🗑️</button></div></div>
        <div class="bn" style="margin-top:6px;padding:8px;border-radius:8px;background:rgba(3,12,28,.7);font-size:12.5px">${esc(r.reason)}</div>
        ${r.hr_note ? `<div class="bn" style="font-size:11.5px;color:#93C5FD;margin-top:4px"><b>HR:</b> ${esc(r.hr_note)}</div>` : ''}${r.ceo_note ? `<div class="bn" style="font-size:11.5px;color:#6DD400;margin-top:2px"><b>CEO:</b> ${esc(r.ceo_note)}</div>` : ''}
        ${r.status === 'pending_hr' ? `<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:8px"><input id="hn-${r.id}" class="inp" style="flex:1;min-width:130px" placeholder="HR নোট" /><button onclick="hrActLeave('${r.id}','hr_approved')" class="btn btn-royal bn">HR অনুমোদন</button><button onclick="hrActLeave('${r.id}','hr_rejected')" class="btn btn-danger bn">বাতিল</button></div>` : ''}
        ${ceo && (r.status === 'hr_approved' || r.status === 'pending_hr') ? `<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px"><input id="cn-${r.id}" class="inp" style="flex:1;min-width:130px" placeholder="CEO নোট" /><button onclick="hrActLeave('${r.id}','ceo_approved')" class="btn btn-green bn">CEO অনুমোদন</button><button onclick="hrActLeave('${r.id}','ceo_rejected')" class="btn btn-danger bn">বাতিল</button></div>` : ''}
      </div>`;
    }).join('') || '<div class="card-3d bn" style="text-align:center;color:#94A3B8">কোনো ছুটির আবেদন নেই।</div>'}
  </div>`;
};
window.hrActLeave = async (id, st) => {
  const now = new Date().toISOString(), p = { status: st };
  if (st.startsWith('hr_')) Object.assign(p, { hr_note: ($('hn-' + id)?.value || '').trim(), hr_actor_name: window.EA_ACTOR_NAME || 'HR', hr_reviewed_at: now });
  else Object.assign(p, { ceo_note: ($('cn-' + id)?.value || '').trim(), ceo_reviewed_at: now });
  const { error } = await sb.from('member_leave_requests').update(p).eq('id', id);
  if (error) return hbToast(error.message, 'error'); hbToast('আপডেট হয়েছে!', 'success'); hrLoad();
};
window.hrDelLeave = async id => { if (!confirm('ছুটির আবেদন মুছবেন?')) return; await sb.from('member_leave_requests').delete().eq('id', id); hrLoad(); };
window.hrDrawInbox = function () {
  const b = $('hr-body');
  b.innerHTML = `<div class="stack">
    <div class="card-3d bn" style="font-size:12px;color:#94A3B8">অভিযোগ ও বার্তা ৭ দিন পর অটো ডিলিট হয়; চাইলে যেকোনো সময় মুছতে পারবেন।</div>
    ${_HR.inbox.map(r => {
      const m = _hrM(r.member_id), left = Math.max(0, 7 - Math.floor((Date.now() - new Date(r.created_at).getTime()) / 864e5));
      return `<div class="card-3d" style="border-left:4px solid ${r.is_read ? '#00388C' : '#E10600'}">
        <div class="row-between"><div><span class="badge badge-blue">${esc(r.category || 'Inbox')}</span> <b class="bn">${esc(r.subject)}</b></div>
        <div style="display:flex;gap:5px;align-items:center"><small style="color:#F5DC7B">${left} দিন বাকি</small><button onclick="hrDelInbox('${r.id}')" class="btn btn-danger" style="padding:3px 8px;font-size:11px">🗑️</button></div></div>
        <div style="font-size:11.5px;color:#A6F456;margin-top:4px">${esc(m.name)} (${esc(m.code)})</div>
        <div class="bn" style="margin-top:6px;padding:8px;border-radius:8px;background:rgba(3,12,28,.75);font-size:12.5px;white-space:pre-line">${esc(r.message)}</div>
        ${r.ceo_reply ? `<div class="bn" style="margin-top:6px;padding:7px;border-radius:8px;background:rgba(79,163,0,.2);border:1px solid #6DD400;font-size:12px"><b>উত্তর:</b> ${esc(r.ceo_reply)}</div>` : ''}
        <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:8px"><input id="rp-${r.id}" class="inp" style="flex:1;min-width:150px" placeholder="CEO উত্তর..." value="${esc(r.ceo_reply || '')}" /><button onclick="hrRepInbox('${r.id}')" class="btn btn-green bn">উত্তর পাঠান</button>${!r.is_read ? `<button onclick="hrReadInbox('${r.id}')" class="btn btn-ghost bn">পঠিত</button>` : ''}</div>
      </div>`;
    }).join('') || '<div class="card-3d bn" style="text-align:center;color:#94A3B8">ইনবক্স খালি।</div>'}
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
      <h3 class="bn" style="font-size:15.5px;font-weight:800;color:#6DD400">${ed ? '✏️ কার্ড এডিট করুন' : '➕ নতুন টিম কার্ড (হোম পেজে দেখাবে)'}</h3>
      <select id="tm-pg" class="inp">${_HRP.map(([k, l]) => `<option value="${k}" ${(ed?.page_key || 'home_leadership') === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
      <select id="tm-m" class="inp" onchange="hrFillTeam(this.value)"><option value="">-- মেম্বার থেকে অটো-ফিল (ছবিসহ) --</option>${mems.map(m => `<option value="${m.id}" ${String(ed?.member_id) === String(m.id) ? 'selected' : ''}>${esc(m.full_name_en)} (${esc(m.member_code || '')})</option>`).join('')}</select>
      <div class="grid-2"><input id="tm-n" class="inp" placeholder="Name (EN) *" value="${esc(ed?.display_name || '')}" /><input id="tm-b" class="inp bn" placeholder="নাম (বাংলা)" value="${esc(ed?.display_name_bn || '')}" /></div>
      <input id="tm-d" class="inp" placeholder="Designation *" value="${esc(ed?.designation || '')}" />
      <div style="display:flex;align-items:center;gap:10px;padding:8px;border-radius:10px;background:rgba(3,12,28,.75);border:1px solid rgba(109,212,0,.3)">
        <img id="tm-prev" src="${esc(ed?.photo_url || '')}" style="width:54px;height:66px;border-radius:8px;object-fit:cover;object-position:top center;background:#071A3E;border:1.5px solid #6DD400;display:${ed?.photo_url ? 'block' : 'none'}">
        <div style="flex:1;min-width:0">
          <div class="bn" style="font-size:11.5px;color:#A6F456;font-weight:700;margin-bottom:4px">ছবি আপলোড করুন (অটো-ফিট 4:5)</div>
          <input type="file" accept="image/*" class="inp" onchange="hrUpTeam(this)" />
          <div id="tm-up-st" class="bn" style="font-size:11px;color:#CBD5E1;margin-top:3px">${ed?.photo_url ? '✅ ছবি যুক্ত আছে' : 'ছবি সিলেক্ট করুন অথবা মেম্বার অটো-ফিল দিন'}</div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 76px;gap:6px">
        <input id="tm-u" class="inp" placeholder="Photo URL (অটো বসে যাবে)" value="${esc(ed?.photo_url || '')}" oninput="hrSyncPrev(this.value)" />
        <input id="tm-o" type="number" class="inp" title="সিরিয়াল নম্বর" value="${ed?.sort_order ?? (_HR.team.length + 1)}" />
      </div>
      <div style="display:flex;gap:6px"><button id="tm-save-btn" onclick="hrSaveTeam()" class="btn btn-green bn" style="flex:1">💾 সেভ করুন</button>${ed ? `<button onclick="_HR.eid='';hrDrawTeam()" class="btn btn-ghost bn">বাতিল</button>` : ''}</div>
    </div>
    <div class="card-3d stack">
      <select class="inp" onchange="_HR.pg=this.value;hrDrawTeam()"><option value="all">সব পেজ (${_HR.team.length})</option>${_HRP.map(([k, l]) => `<option value="${k}" ${_HR.pg === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
      ${list.map(r => `<div class="row-between" style="padding:9px;border-radius:10px;background:rgba(3,12,28,.75);border:1px solid ${r.is_active !== false ? 'rgba(109,212,0,.28)' : 'rgba(255,255,255,.1)'}">
        <div style="display:flex;align-items:center;gap:9px;min-width:0">
          <b style="color:#6DD400">#${r.sort_order ?? 0}</b>
          ${r.photo_url ? `<img src="${esc(r.photo_url)}" style="width:38px;height:46px;border-radius:6px;object-fit:cover;object-position:top center;border:1px solid #6DD400">` : `<div style="width:38px;height:46px;border-radius:6px;background:#00388C;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px">${esc((r.display_name || 'H')[0])}</div>`}
          <div style="min-width:0"><div style="font-weight:800;font-size:13px">${esc(r.display_name)}</div><div style="font-size:10.5px;color:#94A3B8">${esc(r.designation)}</div></div>
        </div>
        <div style="display:flex;gap:4px"><button onclick="_HR.eid='${r.id}';hrDrawTeam()" class="btn btn-royal" style="padding:4px 8px;font-size:11px">এডিট</button><button onclick="hrTogTeam('${r.id}',${r.is_active === false})" class="btn btn-ghost" style="padding:4px 8px;font-size:11px">${r.is_active !== false ? 'লুকান' : 'দেখান'}</button><button onclick="hrDelTeam('${r.id}')" class="btn btn-danger" style="padding:4px 8px;font-size:11px">✕</button></div>
      </div>`).join('') || '<div class="bn" style="text-align:center;color:#94A3B8">কোনো কার্ড নেই।</div>'}
    </div>
  </div>`;
};

window.hrSyncPrev = url => {
  const img = $('tm-prev');
  if (!img) return;
  if (url && url.trim()) { img.src = url.trim(); img.style.display = 'block'; } else img.style.display = 'none';
};
window.hrFillTeam = id => {
  if (!id) return;
  const m = _hrM(id);
  $('tm-n').value = m.name; $('tm-b').value = m.bn; $('tm-d').value = m.des; $('tm-u').value = m.photo;
  hrSyncPrev(m.photo);
  if ($('tm-up-st')) $('tm-up-st').textContent = m.photo ? '✅ মেম্বারের ছবি অটো যুক্ত হয়েছে' : 'ছবি নেই — নিচ থেকে আপলোড করুন';
};

function _hrCompressImage(file) {
  return new Promise((resolve, reject) => {
    const rd = new FileReader();
    rd.onerror = () => reject(new Error('ফাইল পড়া যায়নি'));
    rd.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('ছবি সঠিক নয়'));
      img.onload = () => {
        const maxW = 400, maxH = 500;
        const sc = Math.min(1, maxW / img.width, maxH / img.height);
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * sc); c.height = Math.round(img.height * sc);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        const dataUrl = c.toDataURL('image/jpeg', 0.84);
        c.toBlob(blob => resolve({ dataUrl, blob }), 'image/jpeg', 0.84);
      };
      img.src = rd.result;
    };
    rd.readAsDataURL(file);
  });
}

window.hrUpTeam = async function (inp) {
  const f = inp.files?.[0]; if (!f) return;
  const btn = $('tm-save-btn'), st = $('tm-up-st');
  _HR.uploading = true;
  if (btn) { btn.disabled = true; btn.textContent = '⏳ ছবি আপলোড হচ্ছে...'; }
  if (st) st.textContent = '⏳ ছবি প্রস্তুত ও আপলোড হচ্ছে...';
  try {
    const { dataUrl, blob } = await _hrCompressImage(f);
    hrSyncPrev(dataUrl);
    let finalUrl = '';
    if (blob && typeof hbUpload === 'function') {
      const jf = new File([blob], `team_${Date.now()}.jpg`, { type: 'image/jpeg' });
      try { finalUrl = await hbUpload('member-photos', jf, 'team'); } catch (_) {}
      if (!finalUrl) { try { finalUrl = await hbUpload('org-logos', jf, 'team'); } catch (_) {} }
    }
    if (!finalUrl) finalUrl = dataUrl;
    $('tm-u').value = finalUrl;
    hrSyncPrev(finalUrl);
    if (st) st.textContent = '✅ ছবি আপলোড সম্পন্ন! এবার সেভ করুন।';
    hbToast('ছবি যুক্ত হয়েছে — এবার সেভ বাটনে চাপ দিন!', 'success');
  } catch (e) {
    if (st) st.textContent = '❌ ছবি পড়া যায়নি: ' + e.message;
    hbToast('ছবি ব্যর্থ: ' + e.message, 'error');
  } finally {
    _HR.uploading = false;
    if (btn) { btn.disabled = false; btn.textContent = '💾 সেভ করুন'; }
  }
};

window.hrSaveTeam = async function () {
  if (_HR.uploading) return hbToast('ছবি আপলোড শেষ হওয়া পর্যন্ত ২ সেকেন্ড অপেক্ষা করুন।', 'error');
  const p = {
    page_key: $('tm-pg').value, member_id: $('tm-m').value || null,
    display_name: $('tm-n').value.trim(), display_name_bn: $('tm-b').value.trim() || null,
    designation: $('tm-d').value.trim(), photo_url: $('tm-u').value.trim() || null,
    sort_order: Number($('tm-o').value || 0), is_active: true
  };
  if (!p.display_name || !p.designation) return hbToast('নাম ও পদবী লিখুন।', 'error');
  const { error } = _HR.eid ? await sb.from('portal_team_showcase').update(p).eq('id', _HR.eid) : await sb.from('portal_team_showcase').insert(p);
  if (error) return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  _HR.eid = ''; hbToast('ছবিসহ টিম কার্ড সেভ হয়েছে — হোম পেজে দেখা যাবে!', 'success'); hrLoad();
};
window.hrTogTeam = async (id, on) => { await sb.from('portal_team_showcase').update({ is_active: on }).eq('id', id); hrLoad(); };
window.hrDelTeam = async id => { if (!confirm('কার্ডটি মুছবেন?')) return; await sb.from('portal_team_showcase').delete().eq('id', id); hrLoad(); };
