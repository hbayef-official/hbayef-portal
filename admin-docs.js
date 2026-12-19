/* HBAYEF Foundation OS — Executive Documents, 5+ Dynamic Signature Vault & Pure-White PDF Engine (admin-docs.js) */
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
  issueDate: new Date().toISOString().slice(0, 10),
  sigKeys: [],
  sigSearch: '',
  sigs: [],
  showAddSig: false,
  eventName: 'Annual Organizational Merit Assessment 2027',
  marksObtained: 94,
  marksTotal: 100,
  rows: [],
  regSearch: '',
  regFilter: 'all'
};

const _DOC_ORGS = [
  { key: 'HBAYEF', name: 'HBAYEF', sub: 'Hridoy Barua Akash Youth & Education Foundation' },
  { key: 'TALENTOVA', name: 'TALENTOVA', sub: 'An Official Wing of HBAYEF' },
  { key: 'GENIUS X', name: 'GENIUS X', sub: 'An Official Wing of HBAYEF' },
  { key: 'NB EXCELSTAR PLATFORM', name: 'NB EXCELSTAR PLATFORM', sub: 'An Official Wing of HBAYEF' },
  { key: 'HBAYEF_EC', name: 'HBAYEF Election Commission', sub: 'Central Election Commission • HBAYEF' }
];

const _DOC_SUBS = {
  certificate: ['Certificate of Appreciation', 'Certificate of Participation', 'Election Winner Certificate', 'Experience Certificate', 'Course Completion Certificate'],
  letter: ['Appointment Letter', 'Promotion / Transfer Letter', 'Official Notice / Directive', 'NOC / Release Letter', 'Warning / Show Cause Letter'],
  marksheet: ['Online Exam Marksheet', 'National Merit Exam Transcript', 'Annual Performance Transcript'],
  award: ['Best Board Member Award', 'Best Coordinator Award', 'Top Campus Ambassador Award', 'Champion Recognition Award']
};

window._docGenSerial = function (cat) {
  const pref = { certificate: 'CERT', letter: 'LTR', marksheet: 'MRK', award: 'AWD', notice: 'NTC' }[cat] || 'DOC';
  const yr = new Date().getFullYear();
  const rnd = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `HB-${pref}-${yr}-${String(Date.now()).slice(-4)}${rnd}`;
};

window._docOrgInfo = function (key) {
  const base = _DOC_ORGS.find(o => o.key === key) || _DOC_ORGS[0];
  const list = Array.isArray(window.A_ORGLIST) ? window.A_ORGLIST : [];
  const found = list.find(o => o.org_key === key) || {};
  return { key: base.key, name: found.org_name || base.name, sub: base.sub, logoUrl: found.logo_url || '' };
};

window._docDesText = function (mid) {
  const raw = Array.isArray(window.A_DES) ? A_DES.filter(d => String(d.member_id) === String(mid)) : ((window.A_DES && A_DES[mid]) || []);
  const prim = raw.find(d => d.is_primary) || raw[0];
  return prim ? `${prim.title_full || prim.title || 'Board Member'} • ${prim.organization || 'HBAYEF'}` : 'Executive Board Member • HBAYEF';
};

window._docCalcGPA = function (obt, tot) {
  const pct = tot > 0 ? Math.min(100, Math.max(0, (Number(obt || 0) / Number(tot || 100)) * 100)) : 0;
  if (pct >= 90) return { pct: pct.toFixed(1), gpa: '5.00', grade: 'A+', status: 'PASSED' };
  if (pct >= 85) return { pct: pct.toFixed(1), gpa: '4.50', grade: 'A', status: 'PASSED' };
  if (pct >= 80) return { pct: pct.toFixed(1), gpa: '4.00', grade: 'A-', status: 'PASSED' };
  if (pct >= 75) return { pct: pct.toFixed(1), gpa: '3.50', grade: 'B+', status: 'PASSED' };
  if (pct >= 70) return { pct: pct.toFixed(1), gpa: '3.00', grade: 'B', status: 'PASSED' };
  if (pct >= 65) return { pct: pct.toFixed(1), gpa: '2.50', grade: 'B-', status: 'PASSED' };
  if (pct >= 60) return { pct: pct.toFixed(1), gpa: '2.00', grade: 'C+', status: 'PASSED' };
  if (pct >= 55) return { pct: pct.toFixed(1), gpa: '1.50', grade: 'C', status: 'PASSED' };
  if (pct >= 50) return { pct: pct.toFixed(1), gpa: '0.50', grade: 'D', status: 'PASSED' };
  return { pct: pct.toFixed(1), gpa: '0.00', grade: 'F', status: 'FAILED' };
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
    const { data } = await sb.from('portal_signatures').select('*').order('updated_at', { ascending: true });
    if (Array.isArray(data)) list = data;
  } catch (_) {}
  if (!list.length && Array.isArray(window.A_VAULT_SIGS)) list = window.A_VAULT_SIGS;
  _DOC.sigs = list;
  window.A_VAULT_SIGS = list;
  if (!_DOC.sigKeys.length && list.length) {
    _DOC.sigKeys = list.slice(0, 2).map(s => s.id);
  }
  return list;
};

window._docRenderSigsFooter = function (selectedIds, compact = false) {
  const ids = Array.isArray(selectedIds) ? selectedIds : [];
  const items = ids.map(id => (_DOC.sigs || []).find(s => String(s.id) === String(id))).filter(Boolean);
  if (!items.length) return '';
  const many = items.length >= 4;
  return `<div style="display:flex;flex-wrap:${many ? 'wrap' : 'nowrap'};justify-content:${items.length === 1 ? 'flex-end' : 'space-around'};align-items:flex-end;gap:${many ? '10px 14px' : '12px'};width:100%">
    ${items.map(s => `<div style="text-align:center;min-width:${many ? '115px' : '130px'};max-width:${many ? '145px' : '185px'}">
      <div style="height:${compact ? '28px' : '34px'};display:flex;align-items:flex-end;justify-content:center">
        ${s.signature_url ? `<img src="${esc(s.signature_url)}" crossorigin="anonymous" style="max-height:${compact ? '26px' : '32px'};max-width:118px;object-fit:contain;display:block">` : ''}
      </div>
      <div style="border-top:1.2px solid #061838;padding-top:3px;font-size:${many ? '9.5px' : '10.5px'};font-weight:800;color:#061838;line-height:1.2">${esc(s.signer_name || 'Authorized Signatory')}</div>
      <div class="bn" style="font-size:${many ? '8px' : '8.8px'};color:#475569;line-height:1.25">${esc(s.signer_title || '')}</div>
    </div>`).join('')}
  </div>`;
};

window._docEnsureScript = function (src, checkFn) {
  return new Promise(resolve => {
    if (checkFn()) return resolve(true);
    const s = document.createElement('script');
    s.src = src;
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.head.appendChild(s);
  });
};

window.mountDocGenerator = async function () {
  const host = $('ap-doc');
  if (!host) return;
  if (!_DOC.serialNo) _DOC.serialNo = _docGenSerial(_DOC.category);
  await docLoadSignatures();

  host.innerHTML = `
    <div class="stack">
      <div class="card-3d row-between">
        <div>
          <span class="badge badge-green">Executive Document &amp; Notice Studio</span>
          <h2 class="bn" style="font-size:19px;font-weight:800;color:#6DD400;margin-top:5px">📜 ডকুমেন্ট জেনারেটর, ৫+ স্বাক্ষর ভল্ট ও ছবি-নোটিশ স্টুডিও</h2>
          <div class="bn" style="font-size:12px;color:#CBD5E1">সার্টিফিকেট • অফিশিয়াল লেটার • মার্কশিট • ৩টি আসল ছবি-নোটিশ টেমপ্লেট • পিওর হোয়াইট PDF</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:7px">
          <button onclick="docSwitchTab('create')" class="btn ${_DOC.subTab === 'create' ? 'btn-green' : 'btn-royal'} bn">✍️ ডকুমেন্ট</button>
          <button onclick="docSwitchTab('notice')" class="btn ${_DOC.subTab === 'notice' ? 'btn-green' : 'btn-royal'} bn">📢 ছবি-নোটিশ স্টুডিও</button>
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
            <span style="font-size:12px;font-weight:800;color:#6DD400">PURE-WHITE EXECUTIVE PREVIEW</span>
            <div style="display:flex;flex-wrap:wrap;gap:6px">
              <button onclick="docIssueAndSave()" class="btn btn-green bn">💾 সেভ ও ইস্যু</button>
              <button onclick="docDownloadPNG('doc-sheet', _DOC.serialNo)" class="btn btn-royal bn">⬇️ PNG</button>
              <button onclick="docDownloadPDF('doc-sheet', _DOC.serialNo, _DOC.category==='certificate'||_DOC.category==='award')" class="btn btn-green bn">📄 PDF</button>
              <button onclick="docPrintSheet('doc-sheet', _DOC.serialNo, _DOC.category==='certificate'||_DOC.category==='award')" class="btn btn-ghost bn">🖨️ প্রিন্ট</button>
            </div>
          </div>
          <div id="doc-stage" style="width:100%;overflow-x:auto;display:flex;justify-content:center;padding:8px 0;background:#E2E8F0;border-radius:10px"></div>
        </div>
      </div>`;
    docRenderForm();
    docRenderPreview();
  } else if (_DOC.subTab === 'notice') {
    $('doc-main').innerHTML = '<div class="card-3d bn" style="text-align:center;color:#A6F456">ছবি-নোটিশ স্টুডিও লোড হচ্ছে...</div>';
    await _docEnsureScript('admin-notice-studio.js?v=1', () => typeof window.ntcMountStudio === 'function');
    if (typeof window.ntcMountStudio === 'function') window.ntcMountStudio('doc-main');
    else $('doc-main').innerHTML = '<div class="card-3d bn" style="color:#FCA5A5">admin-notice-studio.js ফাইলটি এখনো তৈরি করা হয়নি।</div>';
  } else {
    await docLoadRegistry();
  }
};

window.docSwitchTab = async function (t) { _DOC.subTab = t; await mountDocGenerator(); };
/* ============== SEARCHABLE 5+ DYNAMIC SIGNATURE PICKER & CREATOR ============== */
window.docBuildSigSelectorHtml = function (selectedIds, toggleFnName, refreshFnName) {
  const q = (_DOC.sigSearch || '').toLowerCase();
  const selSet = new Set((selectedIds || []).map(String));
  const filtered = (_DOC.sigs || []).filter(s => !q || `${s.signer_name || ''} ${s.signer_title || ''} ${s.slot_label || ''} ${s.category || ''}`.toLowerCase().includes(q));

  return `
    <div style="padding:10px;border-radius:10px;background:rgba(3,12,28,.75);border:1px solid rgba(109,212,0,.3)" class="stack">
      <div class="row-between">
        <span class="bn" style="font-size:12px;font-weight:800;color:#6DD400">✍️ স্বাক্ষর বাছাই (${selSet.size}টি নির্বাচিত • ৫+ সাপোর্ট)</span>
        <button type="button" onclick="_DOC.showAddSig=!_DOC.showAddSig;${refreshFnName}()" class="btn btn-royal bn" style="padding:3px 9px;font-size:11px">${_DOC.showAddSig ? 'বন্ধ' : '+ নতুন স্বাক্ষর যোগ'}</button>
      </div>

      ${_DOC.showAddSig ? `
        <div style="padding:9px;border-radius:9px;background:rgba(0,56,140,.28);border:1px solid rgba(255,255,255,.18)" class="stack">
          <div class="grid-2">
            <input id="nsig-name" class="inp" placeholder="স্বাক্ষরকারীর নাম *" />
            <input id="nsig-title" class="inp bn" placeholder="পদবী (যেমন: প্রধান নির্বাচন কমিশনার) *" />
          </div>
          <div class="grid-2">
            <input id="nsig-url" class="inp" placeholder="স্বাক্ষরের ছবির URL (বা নিচে আপলোড)" />
            <select id="nsig-cat" class="inp"><option value="general">সাধারণ / সব ডকুমেন্ট</option><option value="certificate">সার্টিফিকেট</option><option value="election">নির্বাচন কমিশন</option><option value="notice">অফিশিয়াল নোটিশ</option></select>
          </div>
          <div style="display:flex;gap:6px;align-items:center">
            <input type="file" accept="image/*" class="inp" style="flex:1" onchange="docUploadNewSig(this)" />
            <button type="button" onclick="docSaveNewSig('${refreshFnName}')" class="btn btn-green bn">💾 সেভ</button>
          </div>
        </div>` : ''}

      <input class="inp bn" placeholder="🔍 স্বাক্ষর খুঁজুন (নাম বা পদবী লিখুন)..." value="${esc(_DOC.sigSearch)}" oninput="_DOC.sigSearch=this.value;${refreshFnName}()" />

      <div style="max-height:155px;overflow-y:auto;display:grid;grid-template-columns:1fr;gap:5px">
        ${filtered.map(s => {
          const on = selSet.has(String(s.id));
          const canDel = String(s.id || '').startsWith('SIG_');
          return `<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 8px;border-radius:8px;background:${on ? 'rgba(79,163,0,.22)' : 'rgba(255,255,255,.04)'};border:1px solid ${on ? '#6DD400' : 'rgba(255,255,255,.1)'}">
            <label style="display:flex;align-items:center;gap:7px;flex:1;cursor:pointer;font-size:11.5px;min-width:0">
              <input type="checkbox" ${on ? 'checked' : ''} onchange="${toggleFnName}('${esc(s.id)}',this.checked)" />
              <div style="min-width:0"><b style="color:#FFF">${esc(s.signer_name || s.slot_label || s.id)}</b><div class="bn" style="font-size:10.5px;color:#94A3B8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(s.signer_title || '')}</div></div>
            </label>
            ${canDel ? `<button type="button" onclick="docDeleteSig('${esc(s.id)}','${refreshFnName}')" class="btn btn-danger" style="padding:2px 7px;font-size:10px">✕</button>` : ''}
          </div>`;
        }).join('') || '<div class="bn" style="font-size:11.5px;color:#94A3B8;text-align:center;padding:8px">কোনো স্বাক্ষর পাওয়া যায়নি। ওপরে "+ নতুন স্বাক্ষর যোগ" দিয়ে যুক্ত করুন।</div>'}
      </div>
    </div>`;
};

window.docUploadNewSig = async function (inp) {
  const f = inp.files && inp.files[0]; if (!f) return;
  if (typeof hbUpload === 'function') {
    hbToast('স্বাক্ষর আপলোড হচ্ছে...');
    try { const url = await hbUpload(f, 'signatures'); if (url && $('nsig-url')) { $('nsig-url').value = url; hbToast('আপলোড হয়েছে!', 'success'); return; } } catch (_) {}
  }
  const rd = new FileReader();
  rd.onload = () => { if ($('nsig-url')) $('nsig-url').value = rd.result; hbToast('স্বাক্ষর প্রস্তুত।', 'success'); };
  rd.readAsDataURL(f);
};

window.docSaveNewSig = async function (refreshFnName) {
  const name = ($('nsig-name')?.value || '').trim();
  const title = ($('nsig-title')?.value || '').trim();
  const url = ($('nsig-url')?.value || '').trim();
  const cat = $('nsig-cat')?.value || 'general';
  if (!name || !title) return hbToast('স্বাক্ষরকারীর নাম ও পদবী লিখুন।', 'error');
  const id = 'SIG_' + Date.now();
  const payload = { id, category: cat, slot_label: name, signer_name: name, signer_title: title, signature_url: url || null, updated_at: new Date().toISOString() };
  const { error } = await sb.from('portal_signatures').upsert(payload, { onConflict: 'id' });
  if (error) return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  _DOC.showAddSig = false;
  await docLoadSignatures();
  hbToast(`স্বাক্ষর "${name}" চিরস্থায়ীভাবে যুক্ত হয়েছে!`, 'success');
  if (typeof window[refreshFnName] === 'function') window[refreshFnName]();
};

window.docDeleteSig = async function (id, refreshFnName) {
  if (!confirm('এই স্বাক্ষরটি ভল্ট থেকে মুছে ফেলবেন?')) return;
  const { error } = await sb.from('portal_signatures').delete().eq('id', id);
  if (error) return hbToast('ব্যর্থ: ' + error.message, 'error');
  _DOC.sigKeys = (_DOC.sigKeys || []).filter(k => String(k) !== String(id));
  await docLoadSignatures();
  hbToast('স্বাক্ষর মুছে ফেলা হয়েছে।', 'success');
  if (typeof window[refreshFnName] === 'function') window[refreshFnName]();
};

window.docSetCategory = function (cat) {
  _DOC.category = cat;
  _DOC.subtype = (_DOC_SUBS[cat] || ['Official Document'])[0];
  _DOC.serialNo = _docGenSerial(cat);
  if (cat === 'certificate') { _DOC.title = 'CERTIFICATE OF APPRECIATION'; _DOC.reasonBody = 'In formal recognition of exemplary leadership, unwavering dedication, and valuable contribution toward advancing the mission of the organization.'; }
  else if (cat === 'letter') { _DOC.title = 'OFFICIAL APPOINTMENT LETTER'; _DOC.reasonBody = 'We are pleased to formally appoint you under the official 2027 leadership framework of HBAYEF. You are entrusted with upholding institutional discipline, transparency, and excellence.'; }
  else if (cat === 'marksheet') { _DOC.title = 'OFFICIAL EXAMINATION TRANSCRIPT'; _DOC.reasonBody = 'Certified academic evaluation issued under the official HBAYEF 5.00 GPA grading standard (50%–100%).'; }
  else { _DOC.title = 'BEST BOARD MEMBER AWARD'; _DOC.reasonBody = 'Presented in prestigious recognition of outstanding organizational performance (85% annual points benchmark & 15% board evaluation).'; }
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

  box.innerHTML = `
    <div class="grid-2">
      <select class="inp" onchange="docSetCategory(this.value)">
        <option value="certificate" ${_DOC.category === 'certificate' ? 'selected' : ''}>Certificate</option>
        <option value="letter" ${_DOC.category === 'letter' ? 'selected' : ''}>Official Letter</option>
        <option value="marksheet" ${_DOC.category === 'marksheet' ? 'selected' : ''}>Marksheet (5.00 GPA)</option>
        <option value="award" ${_DOC.category === 'award' ? 'selected' : ''}>Award Certificate</option>
      </select>
      <select class="inp" onchange="_DOC.subtype=this.value;_DOC.title=this.value.toUpperCase();docRenderPreview()">${subOpts}</select>
    </div>
    <div class="grid-2">
      <select class="inp" onchange="_DOC.org=this.value;docRenderPreview()">${orgOpts}</select>
      <select class="inp" onchange="_DOC.coOrg=this.value;docRenderPreview()">${coOpts}</select>
    </div>
    <div style="display:grid;grid-template-columns:1fr auto;gap:6px">
      <input class="inp" style="font-family:monospace;font-weight:800;color:#6DD400" value="${esc(_DOC.serialNo)}" oninput="_DOC.serialNo=this.value.trim();docRenderPreview()" />
      <button class="btn btn-royal bn" onclick="_DOC.serialNo=_docGenSerial(_DOC.category);docRenderForm();docRenderPreview()">নতুন</button>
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
    ${_DOC.category === 'marksheet' ? `<div class="grid-2"><input type="number" class="inp" value="${_DOC.marksObtained}" placeholder="প্রাপ্ত" oninput="_DOC.marksObtained=+this.value;docRenderPreview()" /><input type="number" class="inp" value="${_DOC.marksTotal}" placeholder="মোট" oninput="_DOC.marksTotal=+this.value;docRenderPreview()" /></div><input class="inp" value="${esc(_DOC.eventName)}" placeholder="পরীক্ষার নাম" oninput="_DOC.eventName=this.value;docRenderPreview()" />` : ''}
    <textarea rows="3" class="inp bn" placeholder="বিবরণ..." oninput="_DOC.reasonBody=this.value;docRenderPreview()">${esc(_DOC.reasonBody)}</textarea>
    ${docBuildSigSelectorHtml(_DOC.sigKeys, 'docToggleSig', 'docRenderForm')}`;
};
window.docRenderPreview = function () {
  const st = $('doc-stage'); if (!st) return;
  const isLand = _DOC.category === 'certificate' || _DOC.category === 'award';
  const org1 = _docOrgInfo(_DOC.org), org2 = _DOC.coOrg && _DOC.coOrg !== _DOC.org ? _docOrgInfo(_DOC.coOrg) : null;
  const qr = `https://api.qrserver.com/v1/create-qr-code/?size=110x110&margin=2&color=061838&data=${encodeURIComponent(_docVerifyUrl(_DOC.serialNo))}`;
  const lg = o => o.logoUrl ? `<img src="${esc(o.logoUrl)}" crossorigin="anonymous" style="width:46px;height:46px;object-fit:contain;background:#FFF;border-radius:8px;padding:3px;border:1px solid #CBD5E1">` : '';

  if (isLand) {
    const accent = _DOC.category === 'award' ? '#C8A24A' : '#4FA300';
    st.innerHTML = `<div id="doc-sheet" style="width:780px;height:552px;min-width:780px;background:#FFFFFF;color:#061838;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;border:10px solid #061838;outline:2px solid #C8A24A;outline-offset:-14px;padding:24px 36px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;position:relative">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid #E2E8F0;padding-bottom:11px">
        <div style="display:flex;align-items:center;gap:12px">${lg(org1)}<div><div style="font-size:15.5px;font-weight:800;color:#061838">${esc(org1.name)}</div><div style="font-size:10px;color:#475569">${esc(org1.sub)}</div></div></div>
        <div style="display:flex;align-items:center;gap:10px">${org2 ? lg(org2) : ''}<div style="text-align:right;font-size:9.5px;color:#475569;line-height:1.5"><div>Serial: <b style="color:#00388C;font-family:monospace">${esc(_DOC.serialNo)}</b></div><div>Date: <b>${esc(_DOC.issueDate)}</b></div></div></div>
      </div>
      <div style="text-align:center;padding:4px 16px">
        <div style="display:inline-block;font-size:9.5px;font-weight:800;letter-spacing:1.5px;color:#00388C;border-bottom:2px solid ${accent};padding-bottom:3px;text-transform:uppercase">${esc(_DOC.subtype)}</div>
        <div style="font-size:26px;font-weight:800;color:#061838;margin:7px 0 3px">${esc(_DOC.title)}</div>
        <div style="font-size:10px;letter-spacing:1.2px;color:#64748B;text-transform:uppercase">Proudly Presented To</div>
        <div style="font-size:27px;font-weight:800;color:#00388C;margin:6px 0 2px">${esc(_DOC.nameEn || 'Recipient Full Name')}</div>
        ${_DOC.nameBn ? `<div class="bn" style="font-size:14px;font-weight:700;color:#4FA300">${esc(_DOC.nameBn)}</div>` : ''}
        <div style="display:inline-block;margin-top:5px;padding:4px 14px;background:#F1F5FB;border-left:3px solid #4FA300;border-right:3px solid #C8A24A;border-radius:4px;font-size:11px;font-weight:800;color:#061838">${esc(_DOC.designation || 'Board Member')}${_DOC.code ? ' • ID: ' + esc(_DOC.code) : ''}</div>
        <p class="bn" style="font-size:11.8px;color:#334155;line-height:1.55;max-width:600px;margin:9px auto 0">${esc(_DOC.reasonBody)}</p>
      </div>
      <div style="display:flex;align-items:flex-end;gap:14px;border-top:1px solid #E2E8F0;padding-top:9px">
        <div style="flex:1">${_docRenderSigsFooter(_DOC.sigKeys, true)}</div>
        <div style="text-align:center;padding:4px;border:1px solid #CBD5E1;border-radius:6px;background:#FFFFFF"><img src="${qr}" crossorigin="anonymous" style="width:62px;height:62px;display:block"><div style="font-size:7.5px;font-weight:800;color:#061838;margin-top:2px">VERIFY</div></div>
      </div>
    </div>`;
  } else {
    const g = _docCalcGPA(_DOC.marksObtained, _DOC.marksTotal);
    const mt = _DOC.category === 'marksheet' ? `<div style="margin:14px 0;border:1px solid #CBD5E1;border-top:3px solid #00388C;border-radius:6px;overflow:hidden"><div style="background:#F1F5FB;color:#061838;padding:7px 12px;font-size:11.5px;font-weight:800">${esc(_DOC.eventName)} — 5.00 GPA</div><table style="width:100%;border-collapse:collapse;font-size:12px"><tr style="background:#F8FAFC;color:#475569"><th style="padding:7px;text-align:left">Marks</th><th style="padding:7px">%</th><th style="padding:7px">GPA</th><th style="padding:7px">Grade</th><th style="padding:7px">Status</th></tr><tr style="border-top:1px solid #E2E8F0"><td style="padding:9px;font-weight:800;color:#061838">${_DOC.marksObtained}/${_DOC.marksTotal}</td><td style="padding:9px;text-align:center">${g.pct}%</td><td style="padding:9px;text-align:center;font-weight:800;color:#4FA300">${g.gpa}</td><td style="padding:9px;text-align:center;font-weight:800;color:#00388C">${g.grade}</td><td style="padding:9px;text-align:center;font-weight:800;color:${g.status === 'PASSED' ? '#4FA300' : '#E10600'}">${g.status}</td></tr></table></div>` : '';
    st.innerHTML = `<div id="doc-sheet" style="width:595px;min-height:842px;min-width:595px;background:#FFFFFF;color:#061838;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;border-top:8px solid #061838;border-bottom:6px solid #4FA300;padding:28px 36px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #00388C;padding-bottom:12px"><div style="display:flex;align-items:center;gap:12px">${lg(org1)}<div><div style="font-size:16px;font-weight:800;color:#061838">${esc(org1.name)}</div><div style="font-size:10px;color:#475569">${esc(org1.sub)}</div></div></div>${org2 ? lg(org2) : ''}</div>
        <div style="display:flex;justify-content:space-between;font-size:10.5px;color:#475569;margin:12px 0 16px"><div>Ref: <b style="color:#00388C;font-family:monospace">${esc(_DOC.serialNo)}</b></div><div>Date: <b>${esc(_DOC.issueDate)}</b></div></div>
        <div style="border-left:4px solid #00388C;padding:6px 12px;background:#F8FAFC;margin-bottom:14px"><div style="font-size:16px;font-weight:800;color:#061838">${esc(_DOC.title)}</div><div style="font-size:10px;font-weight:700;color:#4FA300;text-transform:uppercase">${esc(_DOC.subtype)}</div></div>
        <div style="border:1px solid #E2E8F0;border-radius:6px;padding:11px 14px;font-size:12px;line-height:1.65;margin-bottom:14px;background:#FFFFFF"><div><span style="color:#64748B">Recipient:</span> <b style="color:#061838">${esc(_DOC.nameEn || 'Recipient Full Name')}</b> ${_DOC.nameBn ? '(' + esc(_DOC.nameBn) + ')' : ''}</div><div><span style="color:#64748B">Designation:</span> <b>${esc(_DOC.designation || 'Board Member')}</b></div>${_DOC.code ? `<div><span style="color:#64748B">ID:</span> <b style="font-family:monospace;color:#00388C">${esc(_DOC.code)}</b></div>` : ''}</div>
        ${mt}
        <div class="bn" style="font-size:12.5px;color:#1E293B;line-height:1.75;white-space:pre-line;text-align:justify">${esc(_DOC.reasonBody)}</div>
      </div>
      <div style="margin-top:24px">
        ${_docRenderSigsFooter(_DOC.sigKeys, false)}
        <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid #CBD5E1;margin-top:14px;padding-top:10px"><div style="font-size:9.5px;color:#475569"><b style="color:#061838">HBAYEF Permanent Digital Registry</b><br>Verify at <b>verify.html</b> • Serial: <b style="font-family:monospace">${esc(_DOC.serialNo)}</b></div><img src="${qr}" crossorigin="anonymous" style="width:60px;height:60px;border:1px solid #CBD5E1;padding:2px;border-radius:4px"></div>
      </div>
    </div>`;
  }
};

window.docIssueAndSave = async function () {
  if (!_DOC.serialNo) _DOC.serialNo = _docGenSerial(_DOC.category);
  if (!_DOC.nameEn.trim()) return hbToast('প্রাপকের নাম লিখুন।', 'error');
  const payload = {
    serial_no: _DOC.serialNo.trim(), doc_category: _DOC.category, doc_subtype: _DOC.subtype,
    recipient_member_id: _DOC.memberId || null, recipient_name: _DOC.nameEn.trim(),
    recipient_name_bn: _DOC.nameBn.trim() || null, recipient_code: _DOC.code.trim() || null,
    recipient_designation: _DOC.designation.trim() || null, organization: _DOC.org,
    title: _DOC.title.trim(), reason_body: _DOC.reasonBody.trim(),
    meta_json: { event_name: _DOC.eventName || '', marks_obtained: _DOC.category === 'marksheet' ? _DOC.marksObtained : null, marks_total: _DOC.category === 'marksheet' ? _DOC.marksTotal : null, gpa_info: _DOC.category === 'marksheet' ? _docCalcGPA(_DOC.marksObtained, _DOC.marksTotal) : null },
    logo_keys: [_DOC.org, _DOC.coOrg].filter(Boolean), signature_ids: _DOC.sigKeys || [],
    issue_date: _DOC.issueDate, is_archived_deleted: false
  };
  const { error } = await sb.from('official_documents').upsert(payload, { onConflict: 'serial_no' });
  if (error) return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  hbToast(`ডকুমেন্ট ইস্যু হয়েছে! (${payload.serial_no})`, 'success');
};

window.docCapturePureWhite = async function (elId, scale = 3) {
  const src = $(elId); if (!src) throw new Error('প্রিভিউ পাওয়া যায়নি।');
  const hold = document.createElement('div');
  hold.style.cssText = 'position:fixed;left:-9999px;top:0;background:#FFFFFF;padding:0;margin:0;color:#061838';
  const clone = src.cloneNode(true);
  clone.style.backgroundColor = clone.style.backgroundColor || '#FFFFFF';
  hold.appendChild(clone);
  document.body.appendChild(hold);
  try {
    return await html2canvas(clone, { scale, useCORS: true, allowTaint: true, backgroundColor: '#FFFFFF', logging: false });
  } finally { hold.remove(); }
};

window.docDownloadPNG = async function (elId = 'doc-sheet', fileName = 'HBAYEF_Document') {
  try {
    hbToast('HD PNG তৈরি হচ্ছে...');
    const c = await docCapturePureWhite(elId, 3);
    const a = document.createElement('a');
    a.download = `${String(fileName || 'HBAYEF').replace(/\s+/g, '_')}.png`;
    a.href = c.toDataURL('image/png', 1.0);
    a.click();
    hbToast('HD PNG ডাউনলোড সম্পন্ন!', 'success');
  } catch (e) { hbToast('PNG ব্যর্থ: ' + e.message, 'error'); }
};

window.docDownloadPDF = async function (elId = 'doc-sheet', fileName = 'HBAYEF_Document', isLand = false) {
  try {
    hbToast('ক্রিস্প সাদা PDF তৈরি হচ্ছে...');
    await _docEnsureScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', () => !!window.jspdf?.jsPDF);
    if (!window.jspdf?.jsPDF) return docPrintSheet(elId, fileName, isLand);
    const c = await docCapturePureWhite(elId, 2.5);
    const pdf = new window.jspdf.jsPDF({ orientation: isLand ? 'landscape' : 'portrait', unit: 'mm', format: 'a4' });
    const pw = pdf.internal.pageSize.getWidth(), ph = pdf.internal.pageSize.getHeight();
    const ratio = Math.min((pw - 10) / c.width, (ph - 10) / c.height);
    const w = c.width * ratio, h = c.height * ratio;
    pdf.setFillColor(255, 255, 255);
    pdf.rect(0, 0, pw, ph, 'F');
    pdf.addImage(c.toDataURL('image/png', 1.0), 'PNG', (pw - w) / 2, (ph - h) / 2, w, h, undefined, 'FAST');
    pdf.save(`${String(fileName || 'HBAYEF').replace(/\s+/g, '_')}.pdf`);
    hbToast('পিওর হোয়াইট PDF ডাউনলোড হয়েছে!', 'success');
  } catch (e) { docPrintSheet(elId, fileName, isLand); }
};

window.docPrintSheet = function (elId = 'doc-sheet', title = 'HBAYEF', isLand = false) {
  const el = $(elId); if (!el) return hbToast('প্রিভিউ প্রস্তুত নয়।', 'error');
  const w = window.open('', '_blank', 'width=960,height=740');
  if (!w) return hbToast('পপ-আপ Allow করুন।', 'error');
  w.document.write(`<!DOCTYPE html><html><head><title>${esc(title)}</title>
  <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
  <style>@page{size:${isLand ? 'A4 landscape' : 'A4 portrait'};margin:4mm}html,body{margin:0;padding:0;background:#FFFFFF!important;color:#061838!important;-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important;display:flex;justify-content:center;align-items:flex-start}</style></head>
  <body>${el.outerHTML}<script>setTimeout(()=>window.print(),500);<\/script></body></html>`);
  w.document.close();
};

window.docLoadRegistry = async function () {
  const host = $('doc-main');
  if (host) host.innerHTML = '<div class="card-3d bn" style="text-align:center;color:#A6F456">রেজিস্ট্রি লোড হচ্ছে...</div>';
  const { data, error } = await sb.from('official_documents').select('*').order('created_at', { ascending: false }).limit(200);
  if (error) return hbToast('লোড ব্যর্থ: ' + error.message, 'error');
  _DOC.rows = data || [];
  const q = (_DOC.regSearch || '').toLowerCase();
  const list = _DOC.rows.filter(r => (_DOC.regFilter === 'all' || r.doc_category === _DOC.regFilter) && (!q || `${r.serial_no} ${r.recipient_name} ${r.recipient_code} ${r.title}`.toLowerCase().includes(q)));
  host.innerHTML = `<div class="card-3d stack"><div style="display:flex;flex-wrap:wrap;gap:8px"><input class="inp" style="flex:1;min-width:170px" placeholder="খুঁজুন..." value="${esc(_DOC.regSearch)}" oninput="_DOC.regSearch=this.value;docLoadRegistry()" /><button onclick="docLoadRegistry()" class="btn btn-royal bn">রিফ্রেশ</button></div>${list.map(r => `<div style="padding:11px;border-radius:11px;background:rgba(3,12,28,.75);border:1px solid ${r.is_archived_deleted ? '#E10600' : 'rgba(109,212,0,.28)'}" class="row-between"><div><b style="color:#6DD400;font-family:monospace">${esc(r.serial_no)}</b> • <b style="color:#FFF">${esc(r.recipient_name)}</b><div style="font-size:11px;color:#94A3B8">${esc(r.organization)} • ${esc(r.doc_subtype)} • ${esc(r.issue_date)}</div></div><div style="display:flex;gap:5px"><button onclick="docOpenReg('${r.id}')" class="btn btn-royal bn">এডিট</button><button onclick="docArchReg('${r.id}',${!r.is_archived_deleted})" class="btn ${r.is_archived_deleted ? 'btn-green' : 'btn-danger'} bn">${r.is_archived_deleted ? 'রিস্টোর' : 'আর্কাইভ'}</button></div></div>`).join('') || '<div class="bn" style="text-align:center;color:#94A3B8">কোনো রেকর্ড নেই।</div>'}</div>`;
};

window.docOpenReg = async function (id) {
  const r = (_DOC.rows || []).find(x => String(x.id) === String(id)); if (!r) return;
  Object.assign(_DOC, { subTab: 'create', category: r.doc_category || 'certificate', subtype: r.doc_subtype || '', org: r.organization || 'HBAYEF', serialNo: r.serial_no || '', memberId: r.recipient_member_id || '', nameEn: r.recipient_name || '', nameBn: r.recipient_name_bn || '', code: r.recipient_code || '', designation: r.recipient_designation || '', title: r.title || '', reasonBody: r.reason_body || '', issueDate: r.issue_date || '', sigKeys: Array.isArray(r.signature_ids) ? r.signature_ids : [] });
  await mountDocGenerator();
};

window.docArchReg = async function (id, next) {
  const { error } = await sb.from('official_documents').update({ is_archived_deleted: next }).eq('id', id);
  if (error) return hbToast('ব্যর্থ: ' + error.message, 'error');
  await docLoadRegistry();
};
