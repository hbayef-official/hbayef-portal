/* HBAYEF EC Operational Desk — Filter Tabs (All/Pending/Approved/Rejected), Edit Candidate, Reassign Symbol & A4 Gov Copy */
const EC_SEC_C_LABELS = [
  '১. নেতৃত্বের মূল দৃষ্টিভঙ্গি (Leadership Vision)',
  '২. সংকট ও মতবিরোধ সমাধান কৌশল',
  '৩. টিমওয়ার্ক ও সমন্বয় পরিকল্পনা',
  '৪. স্বচ্ছতা ও জবাবদিহিতা নিশ্চিতকরণ',
  '৫. ফাউন্ডেশন ও উইং যোগাযোগ উন্নয়ন'
];

function setCandFilter(f) { EA_CAND_FILTER = f; renderECDesk(); }

function renderECDesk() {
  if (EA_CUR.election_type === 'award_poll') {
    $('tab-ec').innerHTML = '<div class="card-3d bn" style="text-align:center;color:#F5DC7B">অ্যাওয়ার্ড পোলে পাবলিক নমিনেশন নেই। "Elections" ট্যাব থেকে নমিনি ম্যানেজ করুন।</div>';
    return;
  }
  const isCEC = EA_ROLE === 'cec';
  const availSyms = EA_SYMS.filter(s => s.is_available);
  const cnt = {
    all: EA_NOMS.length,
    pending: EA_NOMS.filter(x => x.status === 'pending').length,
    approved: EA_NOMS.filter(x => x.status === 'approved').length,
    rejected: EA_NOMS.filter(x => x.status === 'rejected').length
  };
  const filtered = EA_CAND_FILTER === 'all' ? EA_NOMS : EA_NOMS.filter(x => x.status === EA_CAND_FILTER);

  $('tab-ec').innerHTML = `
    <div class="card-3d stack" style="padding:14px 18px">
      <div class="row-between">
        <div class="bn" style="font-size:13.5px"><b style="color:#F5DC7B">${esc(EA_CUR.title)}</b> ${!isCEC ? `• অ্যাভেইলেবল প্রতীক: <b style="color:#6DD400">${availSyms.length} / 65</b>` : '• <span class="badge badge-blue">CEC Read-Only View</span>'}</div>
        ${!isCEC ? `<div style="display:flex;flex-wrap:wrap;gap:6px">
          ${[['all','All'],['pending','Pending'],['approved','Approved'],['rejected','Rejected']].map(([k, lb]) =>
            `<button onclick="setCandFilter('${k}')" class="btn ${EA_CAND_FILTER === k ? 'el-gold' : 'btn-ghost'}" style="padding:5px 12px;font-size:11.5px">${lb} (${cnt[k]})</button>`
          ).join('')}
        </div>` : ''}
      </div>
    </div>

    <div class="stack">${filtered.length ? filtered.map(n => {
      const idx = EA_NOMS.findIndex(x => x.id === n.id);
      const stCls = n.status === 'approved' ? 'badge-green' : (n.status === 'rejected' ? 'badge-red' : 'badge-gold');
      const symControls = (!isCEC && n.status === 'approved') ? `
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,.1)">
          <select id="sym-sel-${n.id}" class="inp" style="width:175px;padding:6px;font-size:12px">
            <option value="">${n.symbol_name ? 'Reassign Symbol...' : 'প্রতীক বাছাই করুন'} (${availSyms.length})</option>
            ${availSyms.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}
          </select>
          <button onclick="assignSymbolManual('${n.id}')" class="btn btn-green bn" style="padding:6px 11px;font-size:11.5px">${n.symbol_name ? '🔄 Reassign' : 'প্রতীক দিন'}</button>
          <button onclick="assignSymbolLottery('${n.id}')" class="btn el-gold bn" style="padding:6px 11px;font-size:11.5px">🎲 লটারি বাছাই</button>
        </div>` : '';

      const actionBtns = !isCEC ? `
        <button onclick="openEditCandModal(${idx})" class="btn btn-ghost" style="padding:6px 11px;font-size:11.5px">✏️ Edit</button>
        ${n.status !== 'approved' ? `<button onclick="approveCandidate('${n.id}')" class="btn btn-green bn" style="padding:6px 12px;font-size:11.5px">✔ অনুমোদন</button>` : ''}
        ${n.status !== 'rejected' ? `<button onclick="openRejectModal('${n.id}','${esc(n.full_name)}')" class="btn btn-danger bn" style="padding:6px 12px;font-size:11.5px">✕ Reject</button>` : ''}
        ${n.status === 'approved' && !n.symbol_name ? `<button onclick="elShowPreSymbolSlip(EA_NOMS[${idx}],EA_CUR,EA_SET)" class="btn btn-royal bn" style="padding:6px 12px;font-size:11.5px">📄 Approval Slip</button>` : ''}
        ${n.status === 'approved' && n.symbol_name ? `<button onclick="elShowFinalPromoSlip(EA_NOMS[${idx}],EA_CUR,EA_SET)" class="btn el-gold bn" style="padding:6px 12px;font-size:11.5px">⬇️ Download Slip (A4)</button>` : ''}` : '';

      return `<div class="card-3d" style="display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start">
        <div style="width:76px;height:90px;border-radius:12px;border:2px solid #D4AF37;background:#fff;overflow:hidden;flex-shrink:0">${n.photo_url ? `<img src="${esc(n.photo_url)}" style="width:100%;height:100%;object-fit:contain">` : ''}</div>
        <div style="flex:1;min-width:220px">
          <div class="row-between">
            <div style="font-size:16px;font-weight:800">#${esc(n.candidate_number || '—')} ${esc(n.full_name)} <span style="color:#F5DC7B;font-family:monospace;font-size:12px">(${esc(n.member_code)})</span></div>
            <span class="badge ${stCls}">${esc(n.status).toUpperCase()}</span>
          </div>
          <div style="font-size:12px;color:#A7F3D0;margin-top:4px">
            সংগঠন: <b>${esc(n.affiliated_org || 'HBAYEF')}</b> • প্রতীক: <b style="color:#FEF08A">${n.symbol_name ? esc(n.symbol_name) : 'প্রতীক বরাদ্দের অপেক্ষায়'}</b>
          </div>
          ${n.status === 'rejected' && !isCEC ? `<div class="bn" style="margin-top:6px;padding:7px 10px;border-radius:8px;background:rgba(127,29,29,.45);border:1px solid #EF4444;font-size:12px;color:#FEE2E2"><b>বাতিলের কারণ:</b> ${esc(n.rejection_reason || '')}</div>` : ''}
          <div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:9px">
            <button onclick="openGovNomCopy(${idx})" class="btn btn-ghost bn" style="padding:6px 12px;font-size:11.5px">📑 ${isCEC ? 'বেসিক কপি' : 'ফর্ম কপি (A4)'}</button>
            ${actionBtns}
          </div>
          ${symControls}
        </div>
      </div>`;
    }).join('') : '<div class="card-3d bn" style="text-align:center;color:#94A3B8">এই ফিল্টারে কোনো প্রার্থী নেই।</div>'}</div>`;
}

function openEditCandModal(idx) {
  const n = EA_NOMS[idx]; if (!n) return;
  const cm = Array.isArray(n.commitments) ? n.commitments : ['', '', ''];
  const mod = $('rej-modal');
  mod.innerHTML = `<div class="card-3d stack" style="max-width:560px;width:100%;background:#071B3E">
    <div class="row-between"><h3 style="color:#6DD400;font-size:18px;font-weight:800">✏️ Edit Candidate Info</h3><button onclick="$('rej-modal').classList.add('hidden')" class="btn btn-ghost" style="padding:4px 10px">✕</button></div>
    <form id="ed-cand-form" class="stack">
      <div class="grid-2"><input id="ec-nm" required value="${esc(n.full_name)}" placeholder="Full Name" class="inp" /><input id="ec-cd" required value="${esc(n.member_code)}" placeholder="Member Code" class="inp" /></div>
      <div class="grid-2"><input id="ec-pos" value="${esc(n.current_position || '')}" placeholder="Current Position" class="inp" /><input id="ec-org" value="${esc(n.affiliated_org || 'HBAYEF')}" placeholder="Organization" class="inp" /></div>
      <input id="ec-c1" value="${esc(cm[0] || '')}" placeholder="অঙ্গীকার ১" class="inp bn" />
      <input id="ec-c2" value="${esc(cm[1] || '')}" placeholder="অঙ্গীকার ২" class="inp bn" />
      <input id="ec-c3" value="${esc(cm[2] || '')}" placeholder="অঙ্গীকার ৩" class="inp bn" />
      <div style="display:flex;justify-content:flex-end;gap:8px"><button type="button" onclick="$('rej-modal').classList.add('hidden')" class="btn btn-ghost">Cancel</button><button type="submit" class="btn btn-green">💾 Save</button></div>
    </form>
  </div>`;
  $('ed-cand-form').onsubmit = async ev => {
    ev.preventDefault();
    const c = eaRpcCreds();
    const { data, error } = await sb.rpc('el_ec_update_candidate', {
      p_nomination_id: n.id, p_full_name: $('ec-nm').value, p_member_code_val: $('ec-cd').value,
      p_affiliated_org: $('ec-org').value, p_current_position: $('ec-pos').value,
      p_commitments: [$('ec-c1').value.trim(), $('ec-c2').value.trim(), $('ec-c3').value.trim()].filter(Boolean),
      p_member_code: c.p_member_code, p_password: c.p_password
    });
    if (error || !data?.success) return hbToast(error?.message || data?.error || 'ব্যর্থ', 'error');
    $('rej-modal').classList.add('hidden'); hbToast('প্রার্থীর তথ্য আপডেট হয়েছে!', 'success'); await loadElectionDetails();
  };
  mod.classList.remove('hidden');
}

async function approveCandidate(nomId) {
  const c = eaRpcCreds();
  const { data, error } = await sb.rpc('el_ec_set_status', { p_nomination_id: nomId, p_status: 'approved', p_reason: null, p_member_code: c.p_member_code, p_password: c.p_password });
  if (error || !data?.success) return hbToast(error?.message || data?.error || 'ব্যর্থ', 'error');
  hbToast('প্রার্থী অনুমোদিত হয়েছে!', 'success'); await loadElectionDetails();
}

function openRejectModal(nomId, candName) {
  const mod = $('rej-modal');
  mod.innerHTML = `<div class="card-3d stack" style="max-width:520px;width:100%;background:#071B3E">
    <div class="row-between"><h3 class="bn" style="color:#FCA5A5;font-size:18px;font-weight:800">মনোনয়ন বাতিল করুন</h3><button onclick="$('rej-modal').classList.add('hidden')" class="btn btn-ghost" style="padding:4px 10px">✕</button></div>
    <p class="bn" style="font-size:13px;color:#E2E8F0">প্রার্থী: <b>${candName}</b> — বাতিলের কারণ লেখা বাধ্যতামূলক।</p>
    <textarea id="rej-reason-txt" rows="5" class="inp bn" placeholder="বাতিলের কারণ বিস্তারিত লিখুন..."></textarea>
    <div style="display:flex;justify-content:flex-end;gap:8px"><button onclick="$('rej-modal').classList.add('hidden')" class="btn btn-ghost bn">ফিরে যান</button><button onclick="confirmReject('${nomId}')" class="btn btn-danger bn">বাতিল নিশ্চিত করুন</button></div>
  </div>`;
  mod.classList.remove('hidden');
}

async function confirmReject(nomId) {
  const reason = ($('rej-reason-txt').value || '').trim();
  if (!reason) return hbToast('বাতিলের কারণ লেখা বাধ্যতামূলক!', 'error');
  const c = eaRpcCreds();
  const { data, error } = await sb.rpc('el_ec_set_status', { p_nomination_id: nomId, p_status: 'rejected', p_reason: reason, p_member_code: c.p_member_code, p_password: c.p_password });
  if (error || !data?.success) return hbToast(error?.message || data?.error || 'ব্যর্থ', 'error');
  $('rej-modal').classList.add('hidden'); hbToast('মনোনয়ন বাতিল হয়েছে।'); await loadElectionDetails();
}

async function assignSymbolManual(nomId) {
  const symId = parseInt($('sym-sel-' + nomId)?.value || '0', 10);
  if (!symId) return hbToast('একটি প্রতীক বাছাই করুন।', 'error');
  const c = eaRpcCreds();
  const { data, error } = await sb.rpc('el_ec_allocate_symbol', { p_nomination_id: nomId, p_symbol_id: symId, p_member_code: c.p_member_code, p_password: c.p_password });
  if (error || !data?.success) return hbToast(error?.message || data?.error || 'ব্যর্থ', 'error');
  hbToast(`প্রতীক "${data.symbol_name}" বরাদ্দ হয়েছে!`, 'success'); await eaReloadAll();
}

async function assignSymbolLottery(nomId) {
  if (!confirm('লটারিতে প্রতীক বরাদ্দ করতে চান?')) return;
  const c = eaRpcCreds();
  const { data, error } = await sb.rpc('el_ec_allocate_symbol', { p_nomination_id: nomId, p_symbol_id: null, p_member_code: c.p_member_code, p_password: c.p_password });
  if (error || !data?.success) return hbToast(error?.message || data?.error || 'ব্যর্থ', 'error');
  hbToast(`🎲 লটারিতে "${data.symbol_name}" বরাদ্দ হয়েছে!`, 'success'); await eaReloadAll();
}

function openGovNomCopy(idx) {
  const n = EA_NOMS[idx]; if (!n) return;
  const isCEC = EA_ROLE === 'cec', logo = EA_SET.logo_url || HB_ORG_MAP['HBAYEF']?.logo_url || '';
  const stColor = n.status === 'approved' ? '#065F46' : (n.status === 'rejected' ? '#991B1B' : '#92400E');
  const stBg = n.status === 'approved' ? '#D1FAE5' : (n.status === 'rejected' ? '#FEE2E2' : '#FEF3C7');
  const secC = n.sec_c || {}, commits = Array.isArray(n.commitments) ? n.commitments : [], agrees = Array.isArray(n.agreements) ? n.agreements : [];
  const rejBanner = (!isCEC && n.status === 'rejected' && n.rejection_reason) ? `<div style="margin:12px 0;padding:10px 14px;border:2px solid #DC2626;border-radius:8px;background:#FEF2F2;color:#991B1B;font-size:12.5px"><b>বাতিলের কারণ:</b> ${esc(n.rejection_reason)}</div>` : '';
  const secARows = isCEC
    ? `<tr><td style="font-weight:700;width:36%">Full Name</td><td>: ${esc(n.full_name)}</td></tr><tr><td style="font-weight:700">Candidate No.</td><td>: #${esc(n.candidate_number || '—')}</td></tr><tr><td style="font-weight:700">Member Code</td><td>: ${esc(n.member_code)}</td></tr><tr><td style="font-weight:700">Election / Post</td><td>: ${esc(EA_CUR.title)} (${esc(elPostLabel(EA_CUR.election_type))})</td></tr><tr><td style="font-weight:700">Organization</td><td>: ${esc(n.affiliated_org || 'HBAYEF')}</td></tr><tr><td style="font-weight:700">Assigned Symbol</td><td>: <b>${esc(n.symbol_name || 'Pending Symbol Allocation')}</b></td></tr>`
    : `<tr><td style="font-weight:700;width:36%">Full Name</td><td>: ${esc(n.full_name)}</td></tr><tr><td style="font-weight:700">Candidate No.</td><td>: #${esc(n.candidate_number || '—')}</td></tr><tr><td style="font-weight:700">Member Code</td><td>: ${esc(n.member_code)}</td></tr><tr><td style="font-weight:700">Current Position</td><td>: ${esc(n.current_position)}</td></tr><tr><td style="font-weight:700">Organization / Panel</td><td>: ${esc(n.affiliated_org)}</td></tr><tr><td style="font-weight:700">Email</td><td>: ${esc(n.email)}</td></tr><tr><td style="font-weight:700">Phone</td><td>: ${esc(n.phone)}</td></tr><tr><td style="font-weight:700">Assigned Symbol</td><td>: <b>${esc(n.symbol_name || 'Pending Symbol Allocation')}</b></td></tr>`;
  const priv = isCEC ? '' : `
    <div style="margin-top:12px;border:1.5px solid #065F46;border-radius:10px;overflow:hidden"><div style="background:#065F46;color:#FEF08A;padding:6px 12px;font-weight:800;font-size:12.5px">Section B: Education &amp; Occupation</div><table style="width:100%;font-size:12px;border-collapse:collapse"><tr><td style="padding:4px 10px;font-weight:700;width:36%">Education</td><td style="padding:4px 10px">: ${esc(n.education)}</td></tr><tr><td style="padding:4px 10px;font-weight:700">Occupation</td><td style="padding:4px 10px">: ${esc(n.occupation)}</td></tr></table></div>
    <div style="margin-top:12px;border:1.5px solid #065F46;border-radius:10px;overflow:hidden"><div style="background:#065F46;color:#FEF08A;padding:6px 12px;font-weight:800;font-size:12.5px">Section C: Leadership Assessment</div><table style="width:100%;font-size:11.8px;border-collapse:collapse">${EC_SEC_C_LABELS.map((lb, i) => `<tr style="border-bottom:1px solid #E2E8F0"><td style="padding:6px 10px;font-weight:700;width:36%;vertical-align:top">${lb}</td><td style="padding:6px 10px">${esc(secC['q' + (i + 1)] || '—')}</td></tr>`).join('')}</table></div>
    <div style="margin-top:12px;border:1.5px solid #065F46;border-radius:10px;overflow:hidden"><div style="background:#065F46;color:#FEF08A;padding:6px 12px;font-weight:800;font-size:12.5px">Section D: Time &amp; Top 3 Commitments</div><div style="padding:8px 12px;font-size:12px"><div><b>Daily Hours:</b> ${esc(n.daily_hours)} | <b>Meeting:</b> ${esc(n.time_choice_1)} | <b>Term:</b> ${esc(n.time_choice_2)}</div><ol style="padding-left:18px;margin-top:4px">${commits.map(c => `<li>${esc(c)}</li>`).join('')}</ol></div></div>
    <div style="margin-top:12px;border:1.5px solid #065F46;border-radius:10px;overflow:hidden"><div style="background:#065F46;color:#FEF08A;padding:6px 12px;font-weight:800;font-size:12.5px">Section E: Declaration</div><div style="padding:8px 12px;font-size:11.5px">${agrees.map(a => `<div>☑ ${esc(a)}</div>`).join('')}<div style="margin-top:8px;padding-top:6px;border-top:1px dashed #94A3B8;font-weight:800;color:#065F46">Auto Signature: ${esc(n.full_name)} (${esc(n.member_code)})</div></div></div>`;
  const html = `<div style="padding:20px 24px;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif;color:#0F172A;background:#fff">
    <div style="background:linear-gradient(135deg,#064E3B,#047857);color:#fff;padding:12px 18px;border-bottom:3px solid #D4AF37;border-radius:8px;display:flex;align-items:center;justify-content:space-between;gap:12px"><div style="display:flex;align-items:center;gap:12px">${logo ? `<img src="${esc(logo)}" crossorigin="anonymous" style="width:52px;height:52px;object-fit:contain;background:#fff;border-radius:50%;padding:2px">` : ''}<div><div style="font-size:16px;font-weight:800;color:#FEF08A">HBAYEF — CENTRAL ELECTION COMMISSION</div><div style="font-size:11px">Hridoy Barua Akash Youth &amp; Education Foundation</div></div></div><div style="font-size:11px;font-family:monospace;font-weight:700;background:rgba(0,0,0,.25);padding:4px 9px;border-radius:6px">HBAYEF-CSB-NF-001</div></div>
    <div style="text-align:center;margin:12px 0"><span style="display:inline-block;padding:4px 16px;border:2px solid ${stColor};background:${stBg};color:${stColor};border-radius:6px;font-weight:800;font-size:12.5px">NOMINATION COPY [${esc(n.status).toUpperCase()}]</span></div>${rejBanner}
    <div style="border:1.5px solid #065F46;border-radius:10px;overflow:hidden"><div style="background:#065F46;color:#FEF08A;padding:6px 12px;font-weight:800;font-size:12.5px">${isCEC ? 'Approved Candidate Summary (CEC View)' : 'Section A: Basic Information'}</div><div style="padding:10px 12px;display:flex;justify-content:space-between;gap:14px;align-items:flex-start"><table style="flex:1;font-size:12px;line-height:1.75;border-collapse:collapse">${secARows}</table><div style="width:98px;height:116px;border:2px solid #065F46;border-radius:8px;overflow:hidden;flex-shrink:0;background:#F8FAFC">${n.photo_url ? `<img src="${esc(n.photo_url)}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:contain">` : ''}</div></div></div>${priv}
    <div style="margin-top:14px;background:#064E3B;color:#ECFDF5;padding:6px 12px;border-radius:6px;font-size:10.5px;display:flex;justify-content:space-between"><span>Generated: ${new Date().toLocaleString()}</span><span>HBAYEF Election Hub</span></div>
  </div>`;
  elOpenPrintModal(`Nomination_Copy_${n.member_code}`, html, true);
}
