/* HBAYEF Executive Document Engine v76 — 4-Org Certs, 2-Page Appointment, BLDP Marksheet (Block 1 of 4) */
window._DOC = window._DOC || {
  subTab: 'create', // 'create' | 'notice' | 'registry'
  category: 'certificate',
  subtype: 'Certificate of Appreciation',
  org: 'HBAYEF',
  coOrg: '',
  serialNo: '',
  memberId: '',
  nameEn: '',
  nameBn: '',
  code: '',
  designation: '',
  title: 'CERTIFICATE OF APPRECIATION',
  reasonBody: 'In formal recognition of exemplary leadership, unwavering dedication, and valuable contribution toward advancing the mission of the organization.',
  responsibilities: '1. Uphold institutional discipline, ethics, and organizational values.\n2. Execute assigned committee/board duties transparently and on schedule.\n3. Actively participate in official meetings, youth programs, and evaluations.',
  termsBody: 'This appointment remains effective under the official 2027 HBAYEF governance charter. Performance is reviewed periodically based on organizational contribution and discipline.',
  issueDate: new Date().toISOString().slice(0, 10),
  sigKeys: [],
  sigSearch: '',
  sigs: [],
  showAddSig: false,
  eventName: 'BLDP Monthly Leadership Assessment 2027',
  bldpP1: 18, bldpP2: 36, bldpP3: 54, bldpP4: 74,
  rows: [],
  regSearch: '',
  regFilter: 'all'
};

const _DOC_ORGS = [
  { key: 'HBAYEF', name: 'HBAYEF', full: 'Hridoy Barua Akash Youth & Education Foundation', sub: 'Chattogram, Bangladesh • Est. 2025', primary: '#061838', accent: '#D4AF37', badge: '#006A4E' },
  { key: 'TALENTOVA', name: 'TALENTOVA', full: 'TALENTOVA', sub: 'An Official Wing of HBAYEF • A New Horizon of Talent', primary: '#0F2C59', accent: '#006A4E', badge: '#0D9488' },
  { key: 'GENIUS X', name: 'GENIUS X', full: 'GENIUS X', sub: 'An Official Wing of HBAYEF • Redefining Brilliance', primary: '#061838', accent: '#1D4ED8', badge: '#00388C' },
  { key: 'NB EXCELSTAR PLATFORM', name: 'NB EXCELSTAR PLATFORM', full: 'NB EXCELSTAR PLATFORM', sub: 'An Official Wing of HBAYEF • The New Home of Excellence', primary: '#1E293B', accent: '#B45309', badge: '#92400E' },
  { key: 'HBAYEF_EC', name: 'HBAYEF Election Commission', full: 'HBAYEF Central Election Commission', sub: 'Independent Election Authority • HBAYEF', primary: '#061838', accent: '#006A4E', badge: '#00388C' },
  { key: 'BLDP', name: 'BLDP', full: 'Basic Leadership Development Program (BLDP)', sub: 'Official Assessment Wing • HBAYEF', primary: '#061838', accent: '#006A4E', badge: '#00388C' }
];

const _DOC_SUBS = {
  certificate: ['Certificate of Appreciation', 'Certificate of Participation', 'Election Winner Certificate', 'Experience Certificate', 'Course Completion Certificate'],
  letter: ['Appointment Letter (2 Pages)', 'Promotion / Transfer Letter', 'NOC / Release Letter', 'Warning / Show Cause Letter'],
  marksheet: ['BLDP Examination Marksheet', 'National Merit Exam Transcript'],
  award: ['Best Board Member Award', 'Best Coordinator Award', 'Top Campus Ambassador Award', 'Champion Recognition Award']
};

window._docGenSerial = function (cat) {
  const pref = { certificate: 'CERT', letter: 'LTR', marksheet: 'BLDP', award: 'AWD' }[cat] || 'DOC';
  const yr = new Date().getFullYear();
  const rnd = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `HB-${pref}-${yr}-${String(Date.now()).slice(-4)}${rnd}`;
};

window._docOrgInfo = function (key) {
  const base = _DOC_ORGS.find(o => o.key === key) || _DOC_ORGS[0];
  const list = Array.isArray(window.A_ORGLIST) ? window.A_ORGLIST : [];
  const found = list.find(o => o.org_key === key) || window.HB_ORG_MAP?.[key] || {};
  return { ...base, name: found.org_name || base.full, logoUrl: found.logo_url || '' };
};

window._docDesText = function (mid) {
  const raw = Array.isArray(window.A_DES) ? A_DES.filter(d => String(d.member_id) === String(mid)) : ((window.A_DES && A_DES[mid]) || []);
  const prim = raw.find(d => d.is_primary) || raw[0];
  return prim ? `${prim.title_full || prim.title || 'Board Member'} • ${prim.organization || 'HBAYEF'}` : 'Executive Board Member • HBAYEF';
};

window._docCalcBLDP = function () {
  const p1 = Math.min(20, Math.max(0, Number(_DOC.bldpP1 || 0)));
  const p2 = Math.min(40, Math.max(0, Number(_DOC.bldpP2 || 0)));
  const p3 = Math.min(60, Math.max(0, Number(_DOC.bldpP3 || 0)));
  const p4 = Math.min(80, Math.max(0, Number(_DOC.bldpP4 || 0)));
  const obt = p1 + p2 + p3 + p4, tot = 200;
  const pct = Math.min(100, Math.round((obt / tot) * 1000) / 10);
  let gpa = '1.00', grade = 'D';
  if (pct >= 90) { gpa = '5.00'; grade = 'A+'; }
  else if (pct >= 85) { gpa = '4.50'; grade = 'A'; }
  else if (pct >= 80) { gpa = '4.00'; grade = 'A-'; }
  else if (pct >= 75) { gpa = '3.50'; grade = 'B+'; }
  else if (pct >= 70) { gpa = '3.00'; grade = 'B'; }
  else if (pct >= 65) { gpa = '2.50'; grade = 'B-'; }
  else if (pct >= 60) { gpa = '2.00'; grade = 'C+'; }
  else if (pct >= 55) { gpa = '1.50'; grade = 'C'; }
  else if (pct >= 50) { gpa = '1.00'; grade = 'D'; }
  else { gpa = '0.50'; grade = 'D-'; }
  return { p1, p2, p3, p4, obt, tot, pct: pct.toFixed(1), gpa, grade };
};

window._docVerifyUrl = function (serial) {
  const base = location.origin && location.origin !== 'null'
    ? location.href.replace(/[^/]*$/, '')
    : 'https://hbayef-official.github.io/hbayef-portal/';
  return `${base}verify.html?code=${encodeURIComponent(serial || '')}`;
};

window.docLoadSignatures = async function () {
  let list = [];
  try {
    const { data } = await sb.from('portal_signatures').select('*').order('id');
    if (Array.isArray(data)) list = data;
  } catch (_) {}
  if (!list.length && Array.isArray(window.A_VAULT_SIGS)) list = window.A_VAULT_SIGS;
  _DOC.sigs = list.filter(s => s.signer_name || s.signature_url);
  if (!_DOC.sigKeys.length && _DOC.sigs.length) {
    _DOC.sigKeys = _DOC.sigs.slice(0, 2).map(s => s.id);
  }
  return _DOC.sigs;
};

window._docRenderSigsFooter = function (selectedIds, compact = false) {
  const items = (selectedIds || []).map(id => (_DOC.sigs || []).find(s => String(s.id) === String(id))).filter(Boolean);
  if (!items.length) return '';
  const cols = items.length <= 3 ? items.length : 3;
  return `<div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:${compact ? '10px 14px' : '14px 18px'};align-items:end;width:100%">
    ${items.map(s => `<div style="text-align:center">
      <div style="height:${compact ? '30px' : '38px'};display:flex;align-items:flex-end;justify-content:center">
        ${s.signature_url ? `<img src="${esc(s.signature_url)}" crossorigin="anonymous" style="max-height:${compact ? '28px' : '36px'};max-width:120px;object-fit:contain;mix-blend-mode:multiply;display:block">` : ''}
      </div>
      <div style="border-top:1.2px solid #061838;padding-top:3px;font-size:${compact ? '9.5px' : '10.5px'};font-weight:800;color:#061838;line-height:1.2">${esc(s.signer_name || 'Authorized Signatory')}</div>
      <div class="bn" style="font-size:${compact ? '8px' : '8.8px'};color:#475569;line-height:1.25">${esc(s.signer_title || '')}</div>
    </div>`).join('')}
  </div>`;
};

window._docEnsureScript = function (src, checkFn) {
  return new Promise(resolve => {
    if (checkFn()) return resolve(true);
    const s = document.createElement('script'); s.src = src;
    s.onload = () => resolve(true); s.onerror = () => resolve(false);
    document.head.appendChild(s);
  });
};

window.mountDocGenerator = async function () {
  const host = $('ap-doc'); if (!host) return;
  if (!_DOC.serialNo) _DOC.serialNo = _docGenSerial(_DOC.category);
  await docLoadSignatures();

  host.innerHTML = `
    <div class="stack">
      <div class="card-3d row-between">
        <div>
          <span class="badge badge-green">Executive Document &amp; Notice Studio</span>
          <h2 class="bn" style="font-size:18px;font-weight:800;color:#061838;margin-top:4px">📜 ডকুমেন্ট জেনারেটর ও ক্লাসিক নোটিশ স্টুডিও</h2>
          <div class="bn" style="font-size:12px;color:#475569">৪ সংস্থার সার্টিফিকেট • ২-পৃষ্ঠার নিয়োগপত্র • BLDP মার্কশিট • ৫/৬ স্বাক্ষর • ভেক্টর PDF</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          <button onclick="docSwitchTab('create')" class="btn ${_DOC.subTab === 'create' ? 'btn-green' : 'btn-royal'} bn">✍️ ডকুমেন্ট</button>
          <button onclick="docSwitchTab('notice')" class="btn ${_DOC.subTab === 'notice' ? 'btn-green' : 'btn-royal'} bn">📢 নোটিশ স্টুডিও</button>
          <button onclick="docSwitchTab('registry')" class="btn ${_DOC.subTab === 'registry' ? 'btn-green' : 'btn-royal'} bn">🗂️ রেজিস্ট্রি</button>
        </div>
      </div>
      <div id="doc-main"></div>
    </div>`;

  if (_DOC.subTab === 'create') {
    $('doc-main').innerHTML = `
      <div class="grid-2" style="align-items:start">
        <div class="card-3d stack" id="doc-form"></div>
        <div class="card-3d stack">
          <div class="row-between">
            <span style="font-size:12px;font-weight:800;color:#006A4E">OFFICIAL DOCUMENT PREVIEW</span>
            <div style="display:flex;flex-wrap:wrap;gap:6px">
              <button onclick="docIssueAndSave()" class="btn btn-green bn">💾 সেভ ও ইস্যু</button>
              <button onclick="docPrintSheet('doc-sheet', _DOC.serialNo, _DOC.category==='certificate'||_DOC.category==='award')" class="btn btn-royal bn">📄 PDF / প্রিন্ট</button>
              <button onclick="docDownloadPNG('doc-sheet', _DOC.serialNo)" class="btn btn-ghost bn">⬇️ PNG</button>
            </div>
          </div>
          <div id="doc-stage" style="width:100%;overflow-x:auto;display:flex;justify-content:center;padding:10px 6px;background:#E2E8F0;border-radius:10px"></div>
        </div>
      </div>`;
    docRenderForm();
    docRenderPreview();
  } else if (_DOC.subTab === 'notice') {
    $('doc-main').innerHTML = '<div class="card-3d bn" style="text-align:center;color:#006A4E">নোটিশ স্টুডিও লোড হচ্ছে...</div>';
    await _docEnsureScript('admin-notice-studio.js?v=76', () => typeof window.ntcMountStudio === 'function');
    if (typeof window.ntcMountStudio === 'function') window.ntcMountStudio('doc-main');
    else $('doc-main').innerHTML = '<div class="card-3d bn" style="color:#DC2626">admin-notice-studio.js লোড করা যায়নি।</div>';
  } else {
    await docLoadRegistry();
  }
};

window.docSwitchTab = async function (t) { _DOC.subTab = t; await mountDocGenerator(); };
/* HBAYEF Executive Document Engine v76 — Signature Picker & Clean Form UI (Block 2 of 4) */
window.docBuildSigSelectorHtml = function (selectedIds, toggleFnName, refreshFnName) {
  const q = (_DOC.sigSearch || '').toLowerCase();
  const selSet = new Set((selectedIds || []).map(String));
  const filtered = (_DOC.sigs || []).filter(s => !q || `${s.signer_name || ''} ${s.signer_title || ''} ${s.slot_label || ''}`.toLowerCase().includes(q));

  return `
    <div style="padding:10px;border-radius:10px;background:#F8FAFC;border:1.5px solid #CBD5E1" class="stack">
      <div class="row-between">
        <span class="bn" style="font-size:12px;font-weight:800;color:#061838">✍️ স্বাক্ষর বাছাই (${selSet.size}টি নির্বাচিত • ৬টি পর্যন্ত)</span>
        <button type="button" onclick="_DOC.showAddSig=!_DOC.showAddSig;${refreshFnName}()" class="btn btn-royal bn" style="padding:3px 9px;font-size:11px">${_DOC.showAddSig ? 'বন্ধ' : '+ নতুন স্বাক্ষর'}</button>
      </div>

      ${_DOC.showAddSig ? `
        <div style="padding:9px;border-radius:9px;background:#EFF6FF;border:1px solid #93C5FD" class="stack">
          <div class="grid-2">
            <input id="nsig-name" class="inp" placeholder="স্বাক্ষরকারীর নাম *" />
            <input id="nsig-title" class="inp bn" placeholder="পদবী *" />
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center">
            <input id="nsig-file" type="file" accept="image/*" class="inp" style="flex:1;min-width:150px" />
            <button type="button" onclick="docSaveNewSig('${refreshFnName}')" class="btn btn-green bn">💾 সেভ</button>
          </div>
        </div>` : ''}

      <input class="inp bn" placeholder="🔍 স্বাক্ষর খুঁজুন..." value="${esc(_DOC.sigSearch)}" oninput="_DOC.sigSearch=this.value;${refreshFnName}()" />

      <div style="max-height:150px;overflow-y:auto;display:grid;grid-template-columns:1fr;gap:5px">
        ${filtered.map(s => {
          const on = selSet.has(String(s.id));
          const canDel = String(s.id || '').startsWith('SIG_');
          return `<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 8px;border-radius:8px;background:${on ? '#ECFDF5' : '#FFFFFF'};border:1.5px solid ${on ? '#006A4E' : '#CBD5E1'}">
            <label style="display:flex;align-items:center;gap:7px;flex:1;cursor:pointer;font-size:11.5px;min-width:0">
              <input type="checkbox" ${on ? 'checked' : ''} style="accent-color:#006A4E" onchange="${toggleFnName}('${esc(s.id)}',this.checked)" />
              <div style="min-width:0"><b style="color:#061838">${esc(s.signer_name || s.slot_label || s.id)}</b><div class="bn" style="font-size:10.5px;color:#475569;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(s.signer_title || '')}</div></div>
            </label>
            ${canDel ? `<button type="button" onclick="docDeleteSig('${esc(s.id)}','${refreshFnName}')" class="btn btn-danger" style="padding:2px 7px;font-size:10px">✕</button>` : ''}
          </div>`;
        }).join('') || '<div class="bn" style="font-size:11.5px;color:#64748B;text-align:center;padding:8px">কোনো স্বাক্ষর নেই। সেটিংস ও ভল্ট বা "+ নতুন স্বাক্ষর" থেকে যুক্ত করুন।</div>'}
      </div>
    </div>`;
};

window.docSaveNewSig = async function (refreshFnName) {
  const name = ($('nsig-name')?.value || '').trim();
  const title = ($('nsig-title')?.value || '').trim();
  const f = $('nsig-file')?.files?.[0];
  if (!name || !title) return hbToast('নাম ও পদবী লিখুন।', 'error');
  let url = null;
  if (f) {
    try {
      hbToast('স্বাক্ষর আপলোড হচ্ছে...');
      const clean = typeof asShrinkImageFile === 'function' ? await asShrinkImageFile(f, 360, true) : f;
      url = await hbUpload('signatures', clean, 'sig');
    } catch (e) { return hbToast('আপলোড ব্যর্থ: ' + e.message, 'error'); }
  }
  const id = 'SIG_' + Date.now();
  const { error } = await sb.from('portal_signatures').insert({
    id, category: 'certificate', slot_label: name, signer_name: name, signer_title: title, signature_url: url, updated_at: new Date().toISOString()
  });
  if (error) return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  _DOC.showAddSig = false;
  await docLoadSignatures();
  hbToast(`স্বাক্ষর "${name}" যুক্ত হয়েছে!`, 'success');
  if (typeof window[refreshFnName] === 'function') window[refreshFnName]();
};

window.docDeleteSig = async function (id, refreshFnName) {
  if (!confirm('এই স্বাক্ষরটি মুছে ফেলবেন?')) return;
  await sb.from('portal_signatures').delete().eq('id', id);
  _DOC.sigKeys = (_DOC.sigKeys || []).filter(k => String(k) !== String(id));
  await docLoadSignatures();
  hbToast('স্বাক্ষর মুছে ফেলা হয়েছে।', 'success');
  if (typeof window[refreshFnName] === 'function') window[refreshFnName]();
};

window.docSetCategory = function (cat) {
  _DOC.category = cat;
  _DOC.subtype = (_DOC_SUBS[cat] || ['Official Document'])[0];
  _DOC.serialNo = _docGenSerial(cat);
  if (cat === 'certificate') { _DOC.title = 'CERTIFICATE OF APPRECIATION'; _DOC.coOrg = ''; _DOC.reasonBody = 'In formal recognition of exemplary leadership, unwavering dedication, and valuable contribution toward advancing the mission of the organization.'; }
  else if (cat === 'letter') { _DOC.title = 'OFFICIAL APPOINTMENT LETTER'; _DOC.coOrg = ''; _DOC.reasonBody = 'We are pleased to formally appoint you under the official 2027 leadership framework of Hridoy Barua Akash Youth & Education Foundation (HBAYEF). You are entrusted with upholding institutional excellence, accountability, and teamwork.'; }
  else if (cat === 'marksheet') { _DOC.title = 'OFFICIAL BLDP EXAMINATION MARKSHEET'; _DOC.org = 'HBAYEF'; _DOC.coOrg = 'BLDP'; _DOC.reasonBody = 'Certified evaluation issued under the official HBAYEF Basic Leadership Development Program (BLDP) standard.'; }
  else { _DOC.title = 'BEST BOARD MEMBER AWARD'; _DOC.coOrg = ''; _DOC.reasonBody = 'Presented in prestigious recognition of outstanding organizational performance (85% annual points benchmark & 15% board evaluation).'; }
  docRenderForm(); docRenderPreview();
};

window.docPickMember = function (mid) {
  _DOC.memberId = mid;
  const m = (window.A_MEMS || []).find(x => String(x.id) === String(mid));
  if (m) { _DOC.nameEn = m.full_name_en || ''; _DOC.nameBn = m.full_name_bn || ''; _DOC.code = m.member_code || ''; _DOC.designation = _docDesText(m.id); }
  docRenderForm(); docRenderPreview();
};

window.docToggleSig = function (k, on) {
  const s = new Set((_DOC.sigKeys || []).map(String));
  if (on) s.add(String(k)); else s.delete(String(k));
  _DOC.sigKeys = Array.from(s);
  docRenderForm(); docRenderPreview();
};

window.docRenderForm = function () {
  const box = $('doc-form'); if (!box) return;
  const activeMems = (window.A_MEMS || []).filter(m => m.status !== 'Former');
  const subOpts = (_DOC_SUBS[_DOC.category] || []).map(s => `<option value="${esc(s)}" ${_DOC.subtype === s ? 'selected' : ''}>${esc(s)}</option>`).join('');
  const orgOpts = _DOC_ORGS.map(o => `<option value="${o.key}" ${_DOC.org === o.key ? 'selected' : ''}>${o.name}</option>`).join('');
  const coOpts = `<option value="">দ্বিতীয় লোগো নেই</option>` + _DOC_ORGS.map(o => `<option value="${o.key}" ${_DOC.coOrg === o.key ? 'selected' : ''}>${o.name}</option>`).join('');
  const memOpts = `<option value="">-- মেম্বার থেকে অটো-ফিল --</option>` + activeMems.map(m => `<option value="${m.id}" ${String(_DOC.memberId) === String(m.id) ? 'selected' : ''}>${esc(m.full_name_en)} (${esc(m.member_code || '')})</option>`).join('');
  const isAppt = _DOC.category === 'letter' && _DOC.subtype.includes('Appointment');

  box.innerHTML = `
    <div style="padding:8px 10px;border-radius:9px;background:#ECFDF5;border:1px solid #006A4E;font-size:11.5px;color:#061838" class="row-between bn">
      <span>📊 পয়েন্ট মার্কশিট (মাসিক/বার্ষিক %) আলাদা ট্যাবে আছে।</span>
      <button type="button" onclick="swAdmTab('pts')" class="btn btn-green bn" style="padding:3px 9px;font-size:11px">পয়েন্ট মার্কশিট →</button>
    </div>
    <div class="grid-2">
      <select class="inp" onchange="docSetCategory(this.value)">
        <option value="certificate" ${_DOC.category === 'certificate' ? 'selected' : ''}>Certificate (৪ সংস্থার থিম)</option>
        <option value="letter" ${_DOC.category === 'letter' ? 'selected' : ''}>Official / 2-Page Appointment Letter</option>
        <option value="marksheet" ${_DOC.category === 'marksheet' ? 'selected' : ''}>BLDP Exam Marksheet</option>
        <option value="award" ${_DOC.category === 'award' ? 'selected' : ''}>Award Certificate</option>
      </select>
      <select class="inp" onchange="_DOC.subtype=this.value;_DOC.title=this.value.replace(' (2 Pages)','').toUpperCase();docRenderForm();docRenderPreview()">${subOpts}</select>
    </div>
    <div class="grid-2">
      <select class="inp" onchange="_DOC.org=this.value;docRenderPreview()">${orgOpts}</select>
      <select class="inp" onchange="_DOC.coOrg=this.value;docRenderPreview()">${coOpts}</select>
    </div>
    <div style="display:grid;grid-template-columns:1fr auto;gap:6px">
      <input class="inp" style="font-family:monospace;font-weight:800;color:#00388C" value="${esc(_DOC.serialNo)}" oninput="_DOC.serialNo=this.value.trim();docRenderPreview()" />
      <button class="btn btn-royal bn" onclick="_DOC.serialNo=_docGenSerial(_DOC.category);docRenderForm();docRenderPreview()">নতুন কোড</button>
    </div>
    <select class="inp" onchange="docPickMember(this.value)">${memOpts}</select>
    <div class="grid-2">
      <input class="inp" placeholder="নাম (English) *" value="${esc(_DOC.nameEn)}" oninput="_DOC.nameEn=this.value;docRenderPreview()" />
      <input class="inp bn" placeholder="নাম (বাংলা)" value="${esc(_DOC.nameBn)}" oninput="_DOC.nameBn=this.value;docRenderPreview()" />
    </div>
    <div class="grid-2">
      <input class="inp" placeholder="মেম্বার কোড / রোল" value="${esc(_DOC.code)}" oninput="_DOC.code=this.value;docRenderPreview()" />
      <input type="date" class="inp" value="${esc(_DOC.issueDate)}" oninput="_DOC.issueDate=this.value;docRenderPreview()" />
    </div>
    <input class="inp" placeholder="পদবী / পরিচিতি" value="${esc(_DOC.designation)}" oninput="_DOC.designation=this.value;docRenderPreview()" />
    <input class="inp" placeholder="শিরোনাম" value="${esc(_DOC.title)}" oninput="_DOC.title=this.value;docRenderPreview()" />
    ${_DOC.category === 'marksheet' ? `
      <input class="inp" value="${esc(_DOC.eventName)}" placeholder="পরীক্ষার নাম (যেমন: BLDP Monthly Assessment)" oninput="_DOC.eventName=this.value;docRenderPreview()" />
      <div class="grid-2">
        <div><label style="font-size:10.5px;font-weight:700;color:#475569">Part 1 (Max 20)</label><input type="number" min="0" max="20" class="inp" value="${_DOC.bldpP1}" oninput="_DOC.bldpP1=+this.value;docRenderPreview()" /></div>
        <div><label style="font-size:10.5px;font-weight:700;color:#475569">Part 2 (Max 40)</label><input type="number" min="0" max="40" class="inp" value="${_DOC.bldpP2}" oninput="_DOC.bldpP2=+this.value;docRenderPreview()" /></div>
        <div><label style="font-size:10.5px;font-weight:700;color:#475569">Part 3 (Max 60)</label><input type="number" min="0" max="60" class="inp" value="${_DOC.bldpP3}" oninput="_DOC.bldpP3=+this.value;docRenderPreview()" /></div>
        <div><label style="font-size:10.5px;font-weight:700;color:#475569">Part 4 (Max 80)</label><input type="number" min="0" max="80" class="inp" value="${_DOC.bldpP4}" oninput="_DOC.bldpP4=+this.value;docRenderPreview()" /></div>
      </div>` : ''}
    <textarea rows="3" class="inp bn" placeholder="মূল বিবরণ..." oninput="_DOC.reasonBody=this.value;docRenderPreview()">${esc(_DOC.reasonBody)}</textarea>
    ${isAppt ? `
      <textarea rows="3" class="inp bn" placeholder="পৃষ্ঠা ১ — মূল দায়িত্বসমূহ..." oninput="_DOC.responsibilities=this.value;docRenderPreview()">${esc(_DOC.responsibilities)}</textarea>
      <textarea rows="2" class="inp bn" placeholder="পৃষ্ঠা ২ — শর্তাবলি ও মেয়াদ..." oninput="_DOC.termsBody=this.value;docRenderPreview()">${esc(_DOC.termsBody)}</textarea>` : ''}
    ${docBuildSigSelectorHtml(_DOC.sigKeys, 'docToggleSig', 'docRenderForm')}`;
};
/* HBAYEF Executive Document Engine v76 — Multi-Org Cert, 2-Page Appointment & BLDP Marksheet Render (Block 3 of 4) */
window.docRenderPreview = function () {
  const st = $('doc-stage'); if (!st) return;
  const org1 = _docOrgInfo(_DOC.org);
  const org2 = _DOC.coOrg && _DOC.coOrg !== _DOC.org ? _docOrgInfo(_DOC.coOrg) : null;
  const qr = `https://api.qrserver.com/v1/create-qr-code/?size=110x110&margin=2&color=061838&data=${encodeURIComponent(_docVerifyUrl(_DOC.serialNo))}`;
  const lg = o => o?.logoUrl ? `<img src="${esc(o.logoUrl)}" crossorigin="anonymous" style="width:48px;height:48px;object-fit:contain;background:#FFF;border-radius:8px;padding:3px;border:1px solid #CBD5E1">` : '';

  /* 1. LANDSCAPE 4-ORG THEMED CERTIFICATE / AWARD */
  if (_DOC.category === 'certificate' || _DOC.category === 'award') {
    const pCol = org1.primary, aCol = _DOC.category === 'award' ? '#D4AF37' : org1.accent;
    st.innerHTML = `<div id="doc-sheet" style="width:780px;height:552px;min-width:780px;background:#FFFFFF;color:#061838;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;border:10px solid ${pCol};outline:2.5px solid ${aCol};outline-offset:-15px;padding:24px 36px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid ${aCol};padding-bottom:10px">
        <div style="display:flex;align-items:center;gap:12px">${lg(org1)}<div><div style="font-size:15.5px;font-weight:900;color:${pCol}">${esc(org1.name)}</div><div style="font-size:10px;color:#475569;font-weight:600">${esc(org1.sub)}</div></div></div>
        <div style="display:flex;align-items:center;gap:10px">${org2 ? lg(org2) : ''}<div style="text-align:right;font-size:9.5px;color:#475569;line-height:1.5"><div>Serial: <b style="color:${pCol};font-family:monospace">${esc(_DOC.serialNo)}</b></div><div>Date: <b>${esc(_DOC.issueDate)}</b></div></div></div>
      </div>
      <div style="text-align:center;padding:4px 16px">
        <div style="display:inline-block;font-size:9.5px;font-weight:800;letter-spacing:1.6px;color:${org1.badge};border-bottom:2px solid ${aCol};padding-bottom:3px;text-transform:uppercase">${esc(_DOC.subtype)}</div>
        <div style="font-size:26px;font-weight:900;color:${pCol};margin:7px 0 3px;letter-spacing:.5px">${esc(_DOC.title)}</div>
        <div style="font-size:10px;letter-spacing:1.3px;color:#64748B;text-transform:uppercase">Proudly Presented To</div>
        <div style="font-size:27px;font-weight:900;color:${pCol};margin:5px 0 2px">${esc(_DOC.nameEn || 'Recipient Full Name')}</div>
        ${_DOC.nameBn ? `<div class="bn" style="font-size:14px;font-weight:700;color:${org1.badge}">${esc(_DOC.nameBn)}</div>` : ''}
        <div style="display:inline-block;margin-top:5px;padding:4px 14px;background:#F8FAFC;border-left:3.5px solid ${pCol};border-right:3.5px solid ${aCol};border-radius:4px;font-size:11px;font-weight:800;color:#061838">${esc(_DOC.designation || 'Board Member')}${_DOC.code ? ' • ID: ' + esc(_DOC.code) : ''}</div>
        <p class="bn" style="font-size:11.8px;color:#334155;line-height:1.55;max-width:600px;margin:9px auto 0">${esc(_DOC.reasonBody)}</p>
      </div>
      <div style="display:flex;align-items:flex-end;gap:14px;border-top:1px solid #CBD5E1;padding-top:9px">
        <div style="flex:1">${_docRenderSigsFooter(_DOC.sigKeys, true)}</div>
        <div style="text-align:center;padding:4px;border:1px solid #CBD5E1;border-radius:6px;background:#FFF"><img src="${qr}" crossorigin="anonymous" style="width:58px;height:58px;display:block"><div style="font-size:7.5px;font-weight:800;color:#061838;margin-top:2px">VERIFY</div></div>
      </div>
    </div>`;
    return;
  }

  /* 2. EDUCATION BOARD STYLE BLDP MARKSHEET */
  if (_DOC.category === 'marksheet') {
    const b = _docCalcBLDP();
    const bldpOrg = org2 || _docOrgInfo('BLDP');
    st.innerHTML = `<div id="doc-sheet" style="width:595px;min-height:842px;min-width:595px;background:#FFFFFF;color:#061838;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;border:5px double #061838;outline:2px solid #D4AF37;outline-offset:-11px;padding:24px 30px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2.5px solid #00388C;padding-bottom:10px">
          <div style="width:54px">${lg(org1)}</div>
          <div style="text-align:center;flex:1;padding:0 8px">
            <div style="font-size:13.5px;font-weight:900;color:#061838;letter-spacing:.3px">HRIDOY BARUA AKASH YOUTH &amp; EDUCATION FOUNDATION</div>
            <div style="font-size:11px;font-weight:800;color:#006A4E;margin-top:2px">BASIC LEADERSHIP DEVELOPMENT PROGRAM (BLDP)</div>
            <div style="display:inline-block;margin-top:5px;padding:2px 14px;border-radius:99px;background:#061838;color:#FEF08A;font-size:10px;font-weight:800;letter-spacing:1px">${esc(_DOC.title)}</div>
          </div>
          <div style="width:54px;text-align:right">${lg(bldpOrg)}</div>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:10.5px;color:#475569;margin:10px 0"><div>Serial No: <b style="color:#00388C;font-family:monospace">${esc(_DOC.serialNo)}</b></div><div>Date of Issue: <b>${esc(_DOC.issueDate)}</b></div></div>
        <table style="width:100%;border-collapse:collapse;font-size:11.5px;margin-bottom:12px">
          <tr><td style="border:1px solid #94A3B8;padding:6px 8px;background:#F8FAFC;font-weight:700;width:28%">Examinee Name</td><td style="border:1px solid #94A3B8;padding:6px 8px;font-weight:900">${esc(_DOC.nameEn || 'Examinee Full Name')} ${_DOC.nameBn ? '(' + esc(_DOC.nameBn) + ')' : ''}</td></tr>
          <tr><td style="border:1px solid #94A3B8;padding:6px 8px;background:#F8FAFC;font-weight:700">Member ID / Roll</td><td style="border:1px solid #94A3B8;padding:6px 8px;font-family:monospace;font-weight:800;color:#00388C">${esc(_DOC.code || '—')}</td></tr>
          <tr><td style="border:1px solid #94A3B8;padding:6px 8px;background:#F8FAFC;font-weight:700">Designation</td><td style="border:1px solid #94A3B8;padding:6px 8px">${esc(_DOC.designation || 'Board Member')}</td></tr>
          <tr><td style="border:1px solid #94A3B8;padding:6px 8px;background:#F8FAFC;font-weight:700">Assessment Title</td><td style="border:1px solid #94A3B8;padding:6px 8px;font-weight:700">${esc(_DOC.eventName)}</td></tr>
        </table>
        <table style="width:100%;border-collapse:collapse;font-size:11.5px;text-align:center">
          <thead><tr style="background:#061838;color:#FFFFFF"><th style="border:1px solid #061838;padding:7px">Stage</th><th style="border:1px solid #061838;padding:7px;text-align:left">Evaluation Module</th><th style="border:1px solid #061838;padding:7px">Full Marks</th><th style="border:1px solid #061838;padding:7px">Obtained</th></tr></thead>
          <tbody>
            <tr><td style="border:1px solid #94A3B8;padding:6px;font-weight:700">01</td><td style="border:1px solid #94A3B8;padding:6px;text-align:left">Part 1 — Foundation Core</td><td style="border:1px solid #94A3B8;padding:6px">20</td><td style="border:1px solid #94A3B8;padding:6px;font-weight:800">${b.p1}</td></tr>
            <tr><td style="border:1px solid #94A3B8;padding:6px;font-weight:700">02</td><td style="border:1px solid #94A3B8;padding:6px;text-align:left">Part 2 — Leadership &amp; Governance</td><td style="border:1px solid #94A3B8;padding:6px">40</td><td style="border:1px solid #94A3B8;padding:6px;font-weight:800">${b.p2}</td></tr>
            <tr><td style="border:1px solid #94A3B8;padding:6px;font-weight:700">03</td><td style="border:1px solid #94A3B8;padding:6px;text-align:left">Part 3 — Communication &amp; Management</td><td style="border:1px solid #94A3B8;padding:6px">60</td><td style="border:1px solid #94A3B8;padding:6px;font-weight:800">${b.p3}</td></tr>
            <tr><td style="border:1px solid #94A3B8;padding:6px;font-weight:700">04</td><td style="border:1px solid #94A3B8;padding:6px;text-align:left">Part 4 — Practical &amp; Analytical Assessment</td><td style="border:1px solid #94A3B8;padding:6px">80</td><td style="border:1px solid #94A3B8;padding:6px;font-weight:800">${b.p4}</td></tr>
          </tbody>
          <tfoot><tr style="background:#ECFDF5;font-weight:900"><td colspan="2" style="border:1px solid #94A3B8;padding:7px;text-align:right">GRAND TOTAL</td><td style="border:1px solid #94A3B8;padding:7px">${b.tot}</td><td style="border:1px solid #94A3B8;padding:7px;color:#006A4E">${b.obt}</td></tr></tfoot>
        </table>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px;text-align:center">
          <div style="border:1.5px solid #00388C;border-radius:8px;padding:8px;background:#F8FAFC"><div style="font-size:9.5px;color:#475569;font-weight:700">PERCENTAGE</div><div style="font-size:17px;font-weight:900;color:#00388C">${b.pct}%</div></div>
          <div style="border:1.5px solid #006A4E;border-radius:8px;padding:8px;background:#ECFDF5"><div style="font-size:9.5px;color:#006A4E;font-weight:700">LETTER GRADE</div><div style="font-size:17px;font-weight:900;color:#006A4E">${b.grade}</div></div>
          <div style="border:1.5px solid #D4AF37;border-radius:8px;padding:8px;background:#FFFBEB"><div style="font-size:9.5px;color:#92400E;font-weight:700">GPA (5.00 SCALE)</div><div style="font-size:17px;font-weight:900;color:#B45309">${b.gpa}</div></div>
        </div>
        <div class="bn" style="font-size:11px;color:#475569;margin-top:10px;text-align:center">${esc(_DOC.reasonBody)}</div>
      </div>
      <div style="margin-top:18px">
        ${_docRenderSigsFooter(_DOC.sigKeys, true)}
        <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid #CBD5E1;margin-top:12px;padding-top:8px"><div style="font-size:9px;color:#475569"><b style="color:#061838">HBAYEF Permanent Digital Registry</b> • Verify at <b>verify.html</b> • Serial: <b style="font-family:monospace">${esc(_DOC.serialNo)}</b></div><img src="${qr}" crossorigin="anonymous" style="width:52px;height:52px;border:1px solid #CBD5E1;padding:2px;border-radius:4px"></div>
      </div>
    </div>`;
    return;
  }

  /* 3. MODERN 2-PAGE APPOINTMENT LETTER / OFFICIAL LETTER */
  const isAppt = _DOC.subtype.includes('Appointment');
  const headerHtml = `<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2.5px solid #00388C;padding-bottom:10px">
    <div style="display:flex;align-items:center;gap:12px">${lg(org1)}<div><div style="font-size:15.5px;font-weight:900;color:#061838">${esc(org1.name)}</div><div style="font-size:10px;color:#475569">${esc(org1.sub)}</div></div></div>
    ${org2 ? lg(org2) : ''}
  </div>`;

  const page2Html = isAppt ? `
    <div class="doc-page-break" style="width:595px;min-height:842px;min-width:595px;background:#FFFFFF;color:#061838;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;border-top:8px solid #061838;border-bottom:6px solid #006A4E;padding:28px 36px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;margin-top:14px">
      <div>
        ${headerHtml}
        <div style="display:flex;justify-content:space-between;font-size:10px;color:#475569;margin:10px 0 14px"><div>Ref: <b style="font-family:monospace;color:#00388C">${esc(_DOC.serialNo)}</b></div><div>Page 2 of 2</div></div>
        <div style="border-left:4px solid #006A4E;padding:5px 11px;background:#F8FAFC;font-size:13.5px;font-weight:800;color:#061838;margin-bottom:10px">TERMS, GOVERNANCE &amp; ACCEPTANCE</div>
        <div class="bn" style="font-size:12px;color:#1E293B;line-height:1.75;white-space:pre-line;text-align:justify;margin-bottom:18px">${esc(_DOC.termsBody)}</div>
        <div style="padding:13px 15px;border:1.5px solid #00388C;border-radius:8px;background:#F8FAFC;margin-bottom:22px">
          <div style="font-size:11.5px;font-weight:800;color:#061838;margin-bottom:5px">APPOINTEE DECLARATION &amp; ACCEPTANCE</div>
          <div style="font-size:11px;color:#334155;line-height:1.6">I, <b>${esc(_DOC.nameEn || '____________________')}</b> (ID: <b>${esc(_DOC.code || '________')}</b>), hereby accept the appointment as <b>${esc(_DOC.designation || 'Board Member')}</b> and pledge to serve HBAYEF with integrity, discipline, and dedication.</div>
          <div style="display:flex;justify-content:space-between;margin-top:26px;font-size:10.5px;color:#475569">
            <div style="border-top:1px solid #061838;width:190px;padding-top:4px;text-align:center"><b>Appointee Signature</b></div>
            <div style="border-top:1px solid #061838;width:140px;padding-top:4px;text-align:center"><b>Date</b></div>
          </div>
        </div>
        <div style="font-size:11.5px;font-weight:800;color:#061838;margin-bottom:12px;text-align:center;letter-spacing:.6px">OFFICIAL AUTHORIZATION</div>
        ${_docRenderSigsFooter(_DOC.sigKeys, false)}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid #CBD5E1;margin-top:18px;padding-top:10px"><div style="font-size:9.5px;color:#475569"><b style="color:#061838">HBAYEF Permanent Digital Registry</b><br>Verify at <b>verify.html</b> • Serial: <b style="font-family:monospace">${esc(_DOC.serialNo)}</b></div><img src="${qr}" crossorigin="anonymous" style="width:58px;height:58px;border:1px solid #CBD5E1;padding:2px;border-radius:4px"></div>
    </div>` : '';

  st.innerHTML = `<div id="doc-sheet" style="display:flex;flex-direction:column;align-items:center">
    <div style="width:595px;min-height:842px;min-width:595px;background:#FFFFFF;color:#061838;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;border-top:8px solid #061838;border-bottom:6px solid #006A4E;padding:28px 36px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between">
      <div>
        ${headerHtml}
        <div style="display:flex;justify-content:space-between;font-size:10.5px;color:#475569;margin:12px 0 14px"><div>Ref: <b style="color:#00388C;font-family:monospace">${esc(_DOC.serialNo)}</b></div><div>Date: <b>${esc(_DOC.issueDate)}</b>${isAppt ? ' • Page 1 of 2' : ''}</div></div>
        <div style="border-left:4px solid #00388C;padding:6px 12px;background:#F8FAFC;margin-bottom:14px"><div style="font-size:16px;font-weight:900;color:#061838">${esc(_DOC.title)}</div><div style="font-size:10px;font-weight:800;color:#006A4E;text-transform:uppercase">${esc(_DOC.subtype)}</div></div>
        <div style="border:1px solid #CBD5E1;border-radius:7px;padding:11px 14px;font-size:12px;line-height:1.65;margin-bottom:14px;background:#FFF">
          <div><span style="color:#64748B">Recipient:</span> <b style="color:#061838">${esc(_DOC.nameEn || 'Recipient Full Name')}</b> ${_DOC.nameBn ? '(' + esc(_DOC.nameBn) + ')' : ''}</div>
          <div><span style="color:#64748B">Designation:</span> <b>${esc(_DOC.designation || 'Board Member')}</b></div>
          ${_DOC.code ? `<div><span style="color:#64748B">Member ID:</span> <b style="font-family:monospace;color:#00388C">${esc(_DOC.code)}</b></div>` : ''}
        </div>
        <div class="bn" style="font-size:12.5px;color:#1E293B;line-height:1.75;white-space:pre-line;text-align:justify">${esc(_DOC.reasonBody)}</div>
        ${isAppt ? `<div style="margin-top:16px;padding:12px 14px;border-radius:8px;background:#F8FAFC;border-left:4px solid #006A4E"><div style="font-size:12px;font-weight:800;color:#061838;margin-bottom:6px">KEY RESPONSIBILITIES &amp; MANDATE</div><div class="bn" style="font-size:12px;color:#1E293B;line-height:1.7;white-space:pre-line">${esc(_DOC.responsibilities)}</div></div>` : ''}
      </div>
      ${isAppt
        ? `<div style="border-top:1px dashed #CBD5E1;padding-top:8px;font-size:9.5px;color:#64748B;display:flex;justify-content:space-between"><span>Continued on Page 2 (Terms, Authorization &amp; Acceptance)</span><span>Ref: ${esc(_DOC.serialNo)}</span></div>`
        : `<div style="margin-top:22px">${_docRenderSigsFooter(_DOC.sigKeys, false)}<div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid #CBD5E1;margin-top:14px;padding-top:10px"><div style="font-size:9.5px;color:#475569"><b style="color:#061838">HBAYEF Permanent Digital Registry</b><br>Verify at <b>verify.html</b> • Serial: <b style="font-family:monospace">${esc(_DOC.serialNo)}</b></div><img src="${qr}" crossorigin="anonymous" style="width:58px;height:58px;border:1px solid #CBD5E1;padding:2px;border-radius:4px"></div></div>`}
    </div>
    ${page2Html}
  </div>`;
};
/* HBAYEF Executive Document Engine v76 — Issue, Crisp Vector PDF Print, PNG & Registry (Block 4 of 4) */
window.docIssueAndSave = async function () {
  if (!_DOC.serialNo) _DOC.serialNo = _docGenSerial(_DOC.category);
  if (!_DOC.nameEn.trim()) return hbToast('প্রাপকের নাম লিখুন।', 'error');
  const bldp = _DOC.category === 'marksheet' ? _docCalcBLDP() : null;
  const payload = {
    serial_no: _DOC.serialNo.trim(), doc_category: _DOC.category, doc_subtype: _DOC.subtype,
    recipient_member_id: _DOC.memberId || null, recipient_name: _DOC.nameEn.trim(),
    recipient_name_bn: _DOC.nameBn.trim() || null, recipient_code: _DOC.code.trim() || null,
    recipient_designation: _DOC.designation.trim() || null, organization: _DOC.org,
    title: _DOC.title.trim(), reason_body: _DOC.reasonBody.trim(),
    meta_json: { event_name: _DOC.eventName || '', bldp, responsibilities: _DOC.responsibilities, terms: _DOC.termsBody },
    logo_keys: [_DOC.org, _DOC.coOrg].filter(Boolean), signature_ids: _DOC.sigKeys || [],
    issue_date: _DOC.issueDate, is_archived_deleted: false
  };
  const { error } = await sb.from('official_documents').upsert(payload, { onConflict: 'serial_no' });
  if (error) return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  hbToast(`ডকুমেন্ট ইস্যু হয়েছে! (${payload.serial_no})`, 'success');
};

window.docPrintSheet = function (elId = 'doc-sheet', fileName = 'HBAYEF_Document', isLand = false) {
  const el = $(elId); if (!el) return hbToast('প্রিভিউ পাওয়া যায়নি।', 'error');
  const w = window.open('', '_blank');
  if (!w) return hbToast('পপ-আপ ব্লক হয়েছে—অনুমতি দিন।', 'error');
  w.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${esc(fileName)}</title>
    <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
    <style>
      *{box-sizing:border-box}
      body{margin:0;padding:12px;background:#F1F5F9;display:flex;flex-direction:column;align-items:center;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif}
      .doc-page-break{page-break-before:always;break-before:page}
      @page{size:A4 ${isLand ? 'landscape' : 'portrait'};margin:6mm}
      @media print{body{background:#FFF;padding:0}.noprint{display:none!important}.doc-page-break{margin-top:0!important}}
    </style></head><body>
    <div class="noprint" style="margin-bottom:10px;display:flex;gap:8px">
      <button onclick="window.print()" style="background:#006A4E;color:#FFF;border:none;padding:9px 18px;border-radius:8px;font-weight:800;cursor:pointer">🖨️ PDF সেভ / প্রিন্ট করুন</button>
      <button onclick="window.close()" style="background:#DC2626;color:#FFF;border:none;padding:9px 14px;border-radius:8px;font-weight:800;cursor:pointer">বন্ধ</button>
    </div>
    ${el.outerHTML}
    </body></html>`);
  w.document.close();
};

window.docDownloadPNG = async function (elId = 'doc-sheet', fileName = 'HBAYEF_Document') {
  const src = $(elId); if (!src) return hbToast('প্রিভিউ পাওয়া যায়নি।', 'error');
  hbToast('HD PNG তৈরি হচ্ছে...');
  await _docEnsureScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js', () => typeof html2canvas === 'function');
  if (typeof html2canvas !== 'function') return docPrintSheet(elId, fileName, _DOC.category === 'certificate' || _DOC.category === 'award');
  try {
    const c = await html2canvas(src, { scale: 2.5, useCORS: true, allowTaint: true, backgroundColor: '#FFFFFF', logging: false });
    const a = document.createElement('a');
    a.download = `${String(fileName || 'HBAYEF').replace(/\s+/g, '_')}.png`;
    a.href = c.toDataURL('image/png', 1.0); a.click();
    hbToast('HD PNG ডাউনলোড হয়েছে!', 'success');
  } catch (e) { hbToast('PNG ব্যর্থ: ' + e.message, 'error'); }
};

window.docLoadRegistry = async function () {
  const host = $('doc-main');
  if (host) host.innerHTML = '<div class="card-3d bn" style="text-align:center;color:#006A4E">রেজিস্ট্রি লোড হচ্ছে...</div>';
  const { data, error } = await sb.from('official_documents').select('*').order('created_at', { ascending: false }).limit(120);
  if (error) return hbToast('লোড ব্যর্থ: ' + error.message, 'error');
  _DOC.rows = data || [];
  const q = (_DOC.regSearch || '').toLowerCase();
  const list = _DOC.rows.filter(r => (_DOC.regFilter === 'all' || r.doc_category === _DOC.regFilter) && (!q || `${r.serial_no} ${r.recipient_name} ${r.recipient_code} ${r.title}`.toLowerCase().includes(q)));
  host.innerHTML = `<div class="card-3d stack">
    <div style="display:flex;flex-wrap:wrap;gap:8px">
      <input class="inp" style="flex:1;min-width:170px" placeholder="খুঁজুন (নাম, সিরিয়াল, কোড)..." value="${esc(_DOC.regSearch)}" oninput="_DOC.regSearch=this.value;docLoadRegistry()" />
      <button onclick="docLoadRegistry()" class="btn btn-royal bn">↻ রিফ্রেশ</button>
    </div>
    ${list.map(r => `<div style="padding:11px;border-radius:11px;background:#F8FAFC;border:1.5px solid ${r.is_archived_deleted ? '#DC2626' : '#CBD5E1'}" class="row-between">
      <div style="min-width:0"><b style="color:#00388C;font-family:monospace">${esc(r.serial_no)}</b> • <b style="color:#061838">${esc(r.recipient_name)}</b><div style="font-size:11px;color:#475569">${esc(r.organization)} • ${esc(r.doc_subtype)} • ${esc(r.issue_date)}</div></div>
      <div style="display:flex;gap:5px;flex-shrink:0">
        <button onclick="docOpenReg('${r.id}')" class="btn btn-royal bn" style="padding:5px 10px;font-size:11.5px">এডিট</button>
        <button onclick="docArchReg('${r.id}',${!r.is_archived_deleted})" class="btn ${r.is_archived_deleted ? 'btn-green' : 'btn-danger'} bn" style="padding:5px 10px;font-size:11.5px">${r.is_archived_deleted ? 'রিস্টোর' : 'আর্কাইভ'}</button>
      </div>
    </div>`).join('') || '<div class="bn" style="text-align:center;color:#64748B">কোনো রেকর্ড নেই।</div>'}
  </div>`;
};

window.docOpenReg = async function (id) {
  const r = (_DOC.rows || []).find(x => String(x.id) === String(id)); if (!r) return;
  const meta = r.meta_json || {};
  Object.assign(_DOC, {
    subTab: 'create', category: r.doc_category || 'certificate', subtype: r.doc_subtype || '',
    org: r.organization || 'HBAYEF', coOrg: (r.logo_keys || [])[1] || '',
    serialNo: r.serial_no || '', memberId: r.recipient_member_id || '',
    nameEn: r.recipient_name || '', nameBn: r.recipient_name_bn || '', code: r.recipient_code || '',
    designation: r.recipient_designation || '', title: r.title || '', reasonBody: r.reason_body || '',
    responsibilities: meta.responsibilities || _DOC.responsibilities, termsBody: meta.terms || _DOC.termsBody,
    issueDate: r.issue_date || '', sigKeys: Array.isArray(r.signature_ids) ? r.signature_ids : []
  });
  await mountDocGenerator();
};

window.docArchReg = async function (id, next) {
  const { error } = await sb.from('official_documents').update({ is_archived_deleted: next }).eq('id', id);
  if (error) return hbToast('ব্যর্থ: ' + error.message, 'error');
  await docLoadRegistry();
};
