/* HBAYEF Foundation OS — Executive Official Document Generator & Registry (admin-docs.js) */
window._DOC = window._DOC || {
  subTab: 'create',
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
  sigKeys: ['CERT_SIG_1', 'CERT_SIG_2'],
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

const _DOC_SIG_SLOTS = [
  { key: 'CERT_SIG_1', label: 'Cert Sig 1' },
  { key: 'CERT_SIG_2', label: 'Cert Sig 2' },
  { key: 'CERT_SIG_3', label: 'Cert Sig 3' },
  { key: 'EL_CEO_SIG', label: 'EC • CEO' },
  { key: 'EL_CEC_SIG', label: 'EC • CEC' },
  { key: 'EL_EC_SIG', label: 'EC • Comm.' }
];

function _docGenSerial(cat) {
  const pref = { certificate: 'CERT', letter: 'LTR', marksheet: 'MRK', award: 'AWD' }[cat] || 'DOC';
  const yr = new Date().getFullYear();
  const rnd = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `HB-${pref}-${yr}-${String(Date.now()).slice(-4)}${rnd}`;
}

function _docOrgInfo(key) {
  const base = _DOC_ORGS.find(o => o.key === key) || _DOC_ORGS[0];
  const list = typeof A_ORGLIST !== 'undefined' && Array.isArray(A_ORGLIST) ? A_ORGLIST : [];
  const found = list.find(o => o.org_key === key) || {};
  return { key: base.key, name: found.org_name || base.name, sub: base.sub, logoUrl: found.logo_url || '' };
}

function _docDesText(mid) {
  const raw = Array.isArray(A_DES) ? A_DES.filter(d => d.member_id === mid) : ((A_DES && A_DES[mid]) || []);
  const prim = raw.find(d => d.is_primary) || raw[0];
  return prim ? `${prim.title_full || prim.title || 'Board Member'} • ${prim.organization || 'HBAYEF'}` : 'Executive Board Member • HBAYEF';
}

function _docFindSig(slotKey) {
  const pool = typeof A_VAULT_SIGS !== 'undefined' ? A_VAULT_SIGS : [];
  const arr = Array.isArray(pool) ? pool : Object.values(pool || {});
  const hit = arr.find(s => [s?.id, s?.sig_key, s?.slot_key, s?.key].includes(slotKey));
  if (hit) return hit;
  if (slotKey === 'CERT_SIG_1' && typeof A_SIG !== 'undefined' && A_SIG?.signature_url) {
    return { signature_url: A_SIG.signature_url, signer_name: 'Hridoy Barua Akash', signer_title: A_SIG.signer_title || 'Founder Chairman & CEO' };
  }
  return null;
}

function _docCalcGPA(obt, tot) {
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
}

function _docVerifyUrl(serial) {
  const base = location.origin && location.origin !== 'null'
    ? location.href.replace(/[^/]*$/, '')
    : 'https://hbayef-official.github.io/hbayef-portal/';
  return `${base}verify.html?code=${encodeURIComponent(serial || '')}`;
}

window.mountDocGenerator = async function() {
  const host = $('ap-doc');
  if (!host) return;
  if (!_DOC.serialNo) _DOC.serialNo = _docGenSerial(_DOC.category);

  host.innerHTML = `
    <div class="stack">
      <div class="card-3d row-between">
        <div>
          <span class="badge badge-green">Executive Document Engine</span>
          <h2 class="bn" style="font-size:19px;font-weight:800;color:#6DD400;margin-top:5px">📜 অফিশিয়াল ডকুমেন্ট ও চিরস্থায়ী QR রেজিস্ট্রি</h2>
          <div class="bn" style="font-size:12px;color:#CBD5E1">সার্টিফিকেট • অফিশিয়াল লেটার • ৫.০০ GPA মার্কশিট • অ্যাওয়ার্ড (International Executive Print Layout)</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:7px">
          <button onclick="docSwitchTab('create')" class="btn ${_DOC.subTab === 'create' ? 'btn-green' : 'btn-royal'} bn">✍️ নতুন ডকুমেন্ট</button>
          <button onclick="docSwitchTab('registry')" class="btn ${_DOC.subTab === 'registry' ? 'btn-green' : 'btn-royal'} bn">🗂️ রেজিস্ট্রি আর্কাইভ</button>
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
            <span style="font-size:12px;font-weight:800;color:#6DD400">LIVE EXECUTIVE PREVIEW</span>
            <div style="display:flex;flex-wrap:wrap;gap:6px">
              <button onclick="docIssueAndSave()" class="btn btn-green bn">💾 সেভ ও ইস্যু</button>
              <button onclick="docDownloadPNG()" class="btn btn-royal bn">⬇️ HD PNG</button>
              <button onclick="docPrintPDF()" class="btn btn-ghost bn">🖨️ PDF প্রিন্ট</button>
            </div>
          </div>
          <div id="doc-stage" style="width:100%;overflow-x:auto;display:flex;justify-content:center;padding:8px 0"></div>
        </div>
      </div>`;
    docRenderForm();
    docRenderPreview();
  } else {
    await docLoadRegistry();
  }
};

window.docSwitchTab = async function(t) {
  _DOC.subTab = t;
  await mountDocGenerator();
};
window.docSetCategory = function(cat) {
  _DOC.category = cat;
  _DOC.subtype = (_DOC_SUBS[cat] || ['Official Document'])[0];
  _DOC.serialNo = _docGenSerial(cat);
  if (cat === 'certificate') {
    _DOC.title = 'CERTIFICATE OF APPRECIATION';
    _DOC.reasonBody = 'In formal recognition of exemplary leadership, unwavering dedication, and valuable contribution toward advancing the mission of the organization.';
  } else if (cat === 'letter') {
    _DOC.title = 'OFFICIAL APPOINTMENT LETTER';
    _DOC.reasonBody = 'We are pleased to formally appoint you under the official 2027 leadership framework of HBAYEF. You are entrusted with upholding institutional discipline, transparency, and excellence in all assigned responsibilities.';
  } else if (cat === 'marksheet') {
    _DOC.title = 'OFFICIAL EXAMINATION TRANSCRIPT';
    _DOC.reasonBody = 'Certified academic evaluation issued under the official HBAYEF 5.00 GPA grading standard (50%–100%).';
  } else {
    _DOC.title = 'BEST BOARD MEMBER AWARD';
    _DOC.reasonBody = 'Presented in prestigious recognition of outstanding organizational performance (85% annual points benchmark & 15% board evaluation).';
  }
  docRenderForm();
  docRenderPreview();
};

window.docPickMember = function(mid) {
  _DOC.memberId = mid;
  const m = (A_MEMS || []).find(x => x.id === mid);
  if (m) {
    _DOC.nameEn = m.full_name_en || '';
    _DOC.nameBn = m.full_name_bn || '';
    _DOC.code = m.member_code || '';
    _DOC.designation = _docDesText(m.id);
  }
  docRenderForm();
  docRenderPreview();
};

window.docToggleSig = function(k, on) {
  const s = new Set(_DOC.sigKeys || []);
  if (on) s.add(k); else s.delete(k);
  _DOC.sigKeys = Array.from(s);
  docRenderPreview();
};

window.docRenderForm = function() {
  const box = $('doc-form');
  if (!box) return;
  const activeMems = (A_MEMS || []).filter(m => m.status !== 'Former');
  const subOpts = (_DOC_SUBS[_DOC.category] || []).map(s => `<option value="${esc(s)}" ${_DOC.subtype === s ? 'selected' : ''}>${esc(s)}</option>`).join('');
  const orgOpts = _DOC_ORGS.map(o => `<option value="${o.key}" ${_DOC.org === o.key ? 'selected' : ''}>${o.name}</option>`).join('');
  const coOpts = `<option value="">দ্বিতীয় লোগো নেই</option>` + _DOC_ORGS.map(o => `<option value="${o.key}" ${_DOC.coOrg === o.key ? 'selected' : ''}>${o.name}</option>`).join('');
  const memOpts = `<option value="">-- মেম্বার থেকে অটো-ফিল (বা নিজে লিখুন) --</option>` +
    activeMems.map(m => `<option value="${m.id}" ${_DOC.memberId === m.id ? 'selected' : ''}>${esc(m.full_name_en)} (${esc(m.member_code || 'No ID')})</option>`).join('');

  const marksBlock = _DOC.category === 'marksheet' ? `
    <div class="grid-2">
      <div><label class="bn" style="font-size:11px;color:#A6F456;font-weight:700">প্রাপ্ত নম্বর</label><input type="number" class="inp" value="${_DOC.marksObtained}" oninput="_DOC.marksObtained=+this.value;docRenderPreview()" /></div>
      <div><label class="bn" style="font-size:11px;color:#A6F456;font-weight:700">মোট নম্বর</label><input type="number" class="inp" value="${_DOC.marksTotal}" oninput="_DOC.marksTotal=+this.value;docRenderPreview()" /></div>
    </div>
    <div><label class="bn" style="font-size:11px;color:#A6F456;font-weight:700">পরীক্ষা / ইভেন্টের নাম</label><input class="inp" value="${esc(_DOC.eventName)}" oninput="_DOC.eventName=this.value;docRenderPreview()" /></div>` : '';

  box.innerHTML = `
    <div class="grid-2">
      <div><label class="bn" style="font-size:11px;color:#A6F456;font-weight:700">ক্যাটাগরি</label>
        <select class="inp" onchange="docSetCategory(this.value)">
          <option value="certificate" ${_DOC.category === 'certificate' ? 'selected' : ''}>Certificate</option>
          <option value="letter" ${_DOC.category === 'letter' ? 'selected' : ''}>Official Letter</option>
          <option value="marksheet" ${_DOC.category === 'marksheet' ? 'selected' : ''}>Marksheet (5.00 GPA)</option>
          <option value="award" ${_DOC.category === 'award' ? 'selected' : ''}>Award Certificate</option>
        </select>
      </div>
      <div><label class="bn" style="font-size:11px;color:#A6F456;font-weight:700">সাব-টাইপ</label>
        <select class="inp" onchange="_DOC.subtype=this.value;_DOC.title=this.value.toUpperCase();docRenderPreview()">${subOpts}</select>
      </div>
    </div>
    <div class="grid-2">
      <div><label class="bn" style="font-size:11px;color:#A6F456;font-weight:700">মূল অর্গানাইজেশন</label><select class="inp" onchange="_DOC.org=this.value;docRenderPreview()">${orgOpts}</select></div>
      <div><label class="bn" style="font-size:11px;color:#A6F456;font-weight:700">সহযোগী লোগো</label><select class="inp" onchange="_DOC.coOrg=this.value;docRenderPreview()">${coOpts}</select></div>
    </div>
    <div style="display:grid;grid-template-columns:1fr auto;gap:6px;align-items:end">
      <div><label class="bn" style="font-size:11px;color:#A6F456;font-weight:700">চিরস্থায়ী সিরিয়াল কোড</label><input class="inp" style="font-family:monospace;font-weight:800;color:#6DD400" value="${esc(_DOC.serialNo)}" oninput="_DOC.serialNo=this.value.trim();docRenderPreview()" /></div>
      <button class="btn btn-royal bn" onclick="_DOC.serialNo=_docGenSerial(_DOC.category);docRenderForm();docRenderPreview()">নতুন</button>
    </div>
    <div><label class="bn" style="font-size:11px;color:#A6F456;font-weight:700">মেম্বার নির্বাচন</label><select class="inp" onchange="docPickMember(this.value)">${memOpts}</select></div>
    <div class="grid-2">
      <div><label class="bn" style="font-size:11px;color:#CBD5E1;font-weight:700">নাম (English) *</label><input class="inp" value="${esc(_DOC.nameEn)}" oninput="_DOC.nameEn=this.value;docRenderPreview()" /></div>
      <div><label class="bn" style="font-size:11px;color:#CBD5E1;font-weight:700">নাম (বাংলা)</label><input class="inp bn" value="${esc(_DOC.nameBn)}" oninput="_DOC.nameBn=this.value;docRenderPreview()" /></div>
    </div>
    <div class="grid-2">
      <div><label class="bn" style="font-size:11px;color:#CBD5E1;font-weight:700">মেম্বার আইডি / রোল</label><input class="inp" value="${esc(_DOC.code)}" oninput="_DOC.code=this.value;docRenderPreview()" /></div>
      <div><label class="bn" style="font-size:11px;color:#CBD5E1;font-weight:700">ইস্যু তারিখ</label><input type="date" class="inp" value="${esc(_DOC.issueDate)}" oninput="_DOC.issueDate=this.value;docRenderPreview()" /></div>
    </div>
    <div><label class="bn" style="font-size:11px;color:#CBD5E1;font-weight:700">পদবী / পরিচিতি</label><input class="inp" value="${esc(_DOC.designation)}" oninput="_DOC.designation=this.value;docRenderPreview()" /></div>
    <div><label class="bn" style="font-size:11px;color:#CBD5E1;font-weight:700">ডকুমেন্ট শিরোনাম</label><input class="inp" value="${esc(_DOC.title)}" oninput="_DOC.title=this.value;docRenderPreview()" /></div>
    ${marksBlock}
    <div><label class="bn" style="font-size:11px;color:#CBD5E1;font-weight:700">বিবরণ (Body)</label><textarea rows="3" class="inp bn" oninput="_DOC.reasonBody=this.value;docRenderPreview()">${esc(_DOC.reasonBody)}</textarea></div>
    <div>
      <label class="bn" style="font-size:11px;color:#A6F456;font-weight:700;display:block;margin-bottom:5px">স্বাক্ষর ভল্ট (১–৩টি নির্বাচন করুন)</label>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">
        ${_DOC_SIG_SLOTS.map(s => `<label style="display:flex;align-items:center;gap:5px;font-size:11px;padding:6px 8px;border-radius:8px;background:rgba(3,12,28,.7);border:1px solid rgba(255,255,255,.14);cursor:pointer"><input type="checkbox" ${(_DOC.sigKeys || []).includes(s.key) ? 'checked' : ''} onchange="docToggleSig('${s.key}',this.checked)" /> ${s.label}</label>`).join('')}
      </div>
    </div>`;
};

function _docSigsMarkup(keys) {
  const items = (keys || []).map(k => _docFindSig(k)).filter(s => s && (s.signature_url || s.signer_name));
  if (!items.length) return '';
  return `<div style="display:flex;justify-content:space-around;align-items:flex-end;gap:14px;width:100%">
    ${items.map(s => `<div style="text-align:center;min-width:125px">
      ${s.signature_url ? `<img src="${esc(s.signature_url)}" crossorigin="anonymous" style="max-height:32px;max-width:118px;object-fit:contain;display:block;margin:0 auto 3px;mix-blend-mode:multiply">` : '<div style="height:26px"></div>'}
      <div style="border-top:1px solid #061838;padding-top:3px;font-size:10px;font-weight:800;color:#061838">${esc(s.signer_name || 'Authorized Signatory')}</div>
      <div style="font-size:8.5px;color:#475569">${esc(s.signer_title || '')}</div>
    </div>`).join('')}
  </div>`;
}

window.docRenderPreview = function() {
  const st = $('doc-stage');
  if (!st) return;
  const isLand = _DOC.category === 'certificate' || _DOC.category === 'award';
  const org1 = _docOrgInfo(_DOC.org);
  const org2 = _DOC.coOrg && _DOC.coOrg !== _DOC.org ? _docOrgInfo(_DOC.coOrg) : null;
  const qr = `https://api.qrserver.com/v1/create-qr-code/?size=110x110&margin=2&color=061838&data=${encodeURIComponent(_docVerifyUrl(_DOC.serialNo))}`;
  const logoHtml = o => o.logoUrl ? `<img src="${esc(o.logoUrl)}" crossorigin="anonymous" style="width:46px;height:46px;object-fit:contain;background:#FFF;border-radius:8px;padding:3px;border:1px solid #CBD5E1">` : '';

  if (isLand) {
    const accent = _DOC.category === 'award' ? '#C8A24A' : '#4FA300';
    st.innerHTML = `
      <div id="doc-sheet" style="width:780px;height:552px;min-width:780px;background:#FFFFFF;color:#061838;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;border:10px solid #061838;box-shadow:inset 0 0 0 2px #C8A24A;padding:24px 36px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;position:relative">
        <div style="position:absolute;top:0;left:0;right:0;height:5px;background:linear-gradient(90deg,#00388C 0%,#00388C 65%,#4FA300 65%,#4FA300 88%,#C8A24A 88%)"></div>

        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1.5px solid #E2E8F0;padding-bottom:12px">
          <div style="display:flex;align-items:center;gap:12px">
            ${logoHtml(org1)}
            <div>
              <div style="font-size:15.5px;font-weight:800;color:#061838;letter-spacing:.4px">${esc(org1.name)}</div>
              <div style="font-size:10px;color:#475569">${esc(org1.sub)}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:10px">
            ${org2 ? logoHtml(org2) : ''}
            <div style="text-align:right;font-size:9.5px;color:#475569;line-height:1.5">
              <div>Serial: <strong style="color:#00388C;font-family:monospace">${esc(_DOC.serialNo)}</strong></div>
              <div>Issued: <strong>${esc(_DOC.issueDate)}</strong></div>
            </div>
          </div>
        </div>

        <div style="text-align:center;padding:4px 18px">
          <div style="display:inline-block;font-size:9.5px;font-weight:800;letter-spacing:1.6px;color:#00388C;border-bottom:2px solid ${accent};padding-bottom:3px;text-transform:uppercase">${esc(_DOC.subtype)}</div>
          <div style="font-size:27px;font-weight:800;color:#061838;margin:8px 0 4px;letter-spacing:.8px">${esc(_DOC.title)}</div>
          <div style="font-size:10.5px;letter-spacing:1.2px;color:#64748B;text-transform:uppercase">This Official Credential Is Proudly Conferred Upon</div>
          <div style="font-size:28px;font-weight:800;color:#00388C;margin:8px 0 2px;letter-spacing:-.2px">${esc(_DOC.nameEn || 'Recipient Full Name')}</div>
          ${_DOC.nameBn ? `<div class="bn" style="font-size:14px;font-weight:700;color:#4FA300">${esc(_DOC.nameBn)}</div>` : ''}
          <div style="display:inline-block;margin-top:6px;padding:4px 14px;background:#F1F5FB;border-left:3px solid #4FA300;border-right:3px solid #C8A24A;border-radius:4px;font-size:11px;font-weight:800;color:#061838">${esc(_DOC.designation || 'Board Member')}${_DOC.code ? ' &nbsp;•&nbsp; ID: ' + esc(_DOC.code) : ''}</div>
          <p class="bn" style="font-size:12px;color:#334155;line-height:1.6;max-width:600px;margin:10px auto 0">${esc(_DOC.reasonBody)}</p>
        </div>

        <div style="display:flex;align-items:flex-end;gap:16px;border-top:1px solid #E2E8F0;padding-top:10px">
          <div style="flex:1">${_docSigsMarkup(_DOC.sigKeys)}</div>
          <div style="text-align:center;padding:4px;border:1px solid #CBD5E1;border-radius:6px;background:#F8FAFC">
            <img src="${qr}" crossorigin="anonymous" style="width:64px;height:64px;display:block">
            <div style="font-size:7.5px;font-weight:800;color:#061838;margin-top:2px;letter-spacing:.4px">VERIFY ONLINE</div>
          </div>
        </div>
      </div>`;
  } else {
    const g = _docCalcGPA(_DOC.marksObtained, _DOC.marksTotal);
    const marksTable = _DOC.category === 'marksheet' ? `
      <div style="margin:14px 0;border:1px solid #CBD5E1;border-top:3px solid #00388C;border-radius:6px;overflow:hidden">
        <div style="background:#F1F5FB;color:#061838;padding:7px 12px;font-size:11.5px;font-weight:800;border-bottom:1px solid #CBD5E1">${esc(_DOC.eventName)} — 5.00 GPA Evaluation</div>
        <table style="width:100%;border-collapse:collapse;font-size:12px">
          <tr style="background:#F8FAFC;color:#475569"><th style="padding:7px;text-align:left">Marks</th><th style="padding:7px">Percentage</th><th style="padding:7px">GPA (5.00)</th><th style="padding:7px">Grade</th><th style="padding:7px">Status</th></tr>
          <tr style="border-top:1px solid #E2E8F0"><td style="padding:9px;font-weight:800;color:#061838">${_DOC.marksObtained} / ${_DOC.marksTotal}</td><td style="padding:9px;text-align:center;font-weight:700">${g.pct}%</td><td style="padding:9px;text-align:center;font-weight:800;color:#4FA300;font-size:14px">${g.gpa}</td><td style="padding:9px;text-align:center;font-weight:800;color:#00388C">${g.grade}</td><td style="padding:9px;text-align:center;font-weight:800;color:${g.status === 'PASSED' ? '#4FA300' : '#E10600'}">${g.status}</td></tr>
        </table>
      </div>` : '';

    st.innerHTML = `
      <div id="doc-sheet" style="width:595px;min-height:842px;min-width:595px;background:#FFFFFF;color:#061838;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;border-top:8px solid #061838;border-bottom:6px solid #4FA300;padding:28px 38px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #00388C;padding-bottom:12px">
            <div style="display:flex;align-items:center;gap:12px">
              ${logoHtml(org1)}
              <div>
                <div style="font-size:16px;font-weight:800;color:#061838">${esc(org1.name)}</div>
                <div style="font-size:10px;color:#475569">${esc(org1.sub)}</div>
              </div>
            </div>
            ${org2 ? logoHtml(org2) : ''}
          </div>
          <div style="display:flex;justify-content:space-between;font-size:10.5px;color:#475569;margin:12px 0 18px">
            <div>Ref No: <strong style="color:#00388C;font-family:monospace">${esc(_DOC.serialNo)}</strong></div>
            <div>Date: <strong>${esc(_DOC.issueDate)}</strong></div>
          </div>
          <div style="border-left:4px solid #00388C;padding:6px 12px;background:#F8FAFC;margin-bottom:16px">
            <div style="font-size:16px;font-weight:800;color:#061838;letter-spacing:.3px">${esc(_DOC.title)}</div>
            <div style="font-size:10px;font-weight:700;color:#4FA300;text-transform:uppercase;letter-spacing:.6px">${esc(_DOC.subtype)}</div>
          </div>
          <div style="border:1px solid #E2E8F0;border-radius:6px;padding:11px 14px;font-size:12px;line-height:1.65;margin-bottom:14px;background:#FFFFFF">
            <div><span style="color:#64748B">Recipient:</span> <strong style="color:#061838">${esc(_DOC.nameEn || 'Recipient Full Name')}</strong> ${_DOC.nameBn ? '(' + esc(_DOC.nameBn) + ')' : ''}</div>
            <div><span style="color:#64748B">Designation:</span> <strong>${esc(_DOC.designation || 'Board Member')}</strong></div>
            ${_DOC.code ? `<div><span style="color:#64748B">Member ID:</span> <strong style="font-family:monospace;color:#00388C">${esc(_DOC.code)}</strong></div>` : ''}
          </div>
          ${marksTable}
          <div class="bn" style="font-size:12.5px;color:#1E293B;line-height:1.75;white-space:pre-line;text-align:justify">${esc(_DOC.reasonBody)}</div>
        </div>
        <div style="margin-top:28px">
          ${_docSigsMarkup(_DOC.sigKeys)}
          <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid #CBD5E1;margin-top:14px;padding-top:10px">
            <div style="font-size:9.5px;color:#475569;line-height:1.5">
              <strong style="color:#061838">HBAYEF Permanent Digital Registry</strong><br>
              Verify authenticity at <strong>verify.html</strong> using Serial: <strong style="font-family:monospace">${esc(_DOC.serialNo)}</strong>
            </div>
            <img src="${qr}" crossorigin="anonymous" style="width:62px;height:62px;border:1px solid #CBD5E1;padding:2px;border-radius:4px">
          </div>
        </div>
      </div>`;
  }
};
window.docIssueAndSave = async function() {
  if (!_DOC.serialNo) _DOC.serialNo = _docGenSerial(_DOC.category);
  if (!_DOC.nameEn.trim()) return hbToast('প্রাপকের নাম (English) লিখুন।', 'error');

  const logoKeys = [_DOC.org];
  if (_DOC.coOrg && _DOC.coOrg !== _DOC.org) logoKeys.push(_DOC.coOrg);

  const payload = {
    serial_no: _DOC.serialNo.trim(),
    doc_category: _DOC.category,
    doc_subtype: _DOC.subtype,
    recipient_member_id: _DOC.memberId || null,
    recipient_name: _DOC.nameEn.trim(),
    recipient_name_bn: _DOC.nameBn.trim() || null,
    recipient_code: _DOC.code.trim() || null,
    recipient_designation: _DOC.designation.trim() || null,
    organization: _DOC.org,
    title: _DOC.title.trim(),
    reason_body: _DOC.reasonBody.trim(),
    meta_json: {
      event_name: _DOC.eventName || '',
      marks_obtained: _DOC.category === 'marksheet' ? _DOC.marksObtained : null,
      marks_total: _DOC.category === 'marksheet' ? _DOC.marksTotal : null,
      gpa_info: _DOC.category === 'marksheet' ? _docCalcGPA(_DOC.marksObtained, _DOC.marksTotal) : null
    },
    logo_keys: logoKeys,
    signature_ids: _DOC.sigKeys || [],
    issue_date: _DOC.issueDate,
    is_archived_deleted: false
  };

  const { error } = await sb.from('official_documents').upsert(payload, { onConflict: 'serial_no' });
  if (error) return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  if (typeof hbLogActivity === 'function') {
    try { await hbLogActivity('Master Admin', 'CEO', 'master_admin', 'DOCS', 'ISSUE_DOC', `${payload.serial_no} (${payload.recipient_name})`); } catch (_) {}
  }
  hbToast(`ডকুমেন্ট চিরস্থায়ীভাবে ইস্যু হয়েছে! (${payload.serial_no})`, 'success');
};

window.docLoadRegistry = async function() {
  const host = $('doc-main');
  if (host) host.innerHTML = '<div class="card-3d bn" style="text-align:center;color:#A6F456">রেজিস্ট্রি লোড হচ্ছে...</div>';
  const { data, error } = await sb.from('official_documents').select('*').order('created_at', { ascending: false }).limit(200);
  if (error) return hbToast('লোড ব্যর্থ: ' + error.message, 'error');
  _DOC.rows = data || [];
  docRenderRegistry();
};

window.docRenderRegistry = function() {
  const host = $('doc-main');
  if (!host) return;
  const q = (_DOC.regSearch || '').toLowerCase();
  const list = (_DOC.rows || []).filter(r => {
    if (_DOC.regFilter !== 'all' && r.doc_category !== _DOC.regFilter) return false;
    if (!q) return true;
    return `${r.serial_no || ''} ${r.recipient_name || ''} ${r.recipient_code || ''} ${r.organization || ''} ${r.title || ''}`.toLowerCase().includes(q);
  });

  const rows = list.map(r => {
    const arch = !!r.is_archived_deleted;
    return `<div style="padding:12px;border-radius:12px;background:rgba(3,12,28,.75);border:1px solid ${arch ? 'rgba(225,6,0,.45)' : 'rgba(109,212,0,.28)'};margin-bottom:8px" class="row-between">
      <div>
        <div style="font-size:12px;font-family:monospace;font-weight:800;color:#6DD400">${esc(r.serial_no)} <span class="badge ${arch ? 'badge-red' : 'badge-green'}" style="margin-left:5px">${arch ? 'Archived' : 'Active'}</span></div>
        <div style="font-size:14.5px;font-weight:800;color:#FFF;margin-top:2px">${esc(r.recipient_name)} <span style="font-size:11.5px;color:#94A3B8">(${esc(r.recipient_code || 'N/A')})</span></div>
        <div style="font-size:11.5px;color:#CBD5E1">${esc(r.organization || '')} • ${esc(r.doc_subtype || r.doc_category || '')} • ${esc(r.issue_date || '')}</div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        <button onclick="docOpenInPreview('${r.id}')" class="btn btn-royal bn">প্রিভিউ</button>
        <button onclick="docCopyLink('${esc(r.serial_no)}')" class="btn btn-ghost bn">লিংক</button>
        <button onclick="docToggleArchive('${r.id}',${!arch})" class="btn ${arch ? 'btn-green' : 'btn-danger'} bn">${arch ? 'রিস্টোর' : 'আর্কাইভ'}</button>
      </div>
    </div>`;
  }).join('');

  host.innerHTML = `<div class="card-3d stack">
    <div style="display:flex;flex-wrap:wrap;gap:8px">
      <input class="inp" style="flex:1;min-width:190px" placeholder="সিরিয়াল, নাম বা কোড খুঁজুন..." value="${esc(_DOC.regSearch)}" oninput="_DOC.regSearch=this.value;docRenderRegistry()" />
      <select class="inp" style="width:165px" onchange="_DOC.regFilter=this.value;docRenderRegistry()">
        <option value="all" ${_DOC.regFilter === 'all' ? 'selected' : ''}>সব ক্যাটাগরি</option>
        <option value="certificate" ${_DOC.regFilter === 'certificate' ? 'selected' : ''}>Certificate</option>
        <option value="letter" ${_DOC.regFilter === 'letter' ? 'selected' : ''}>Letter</option>
        <option value="marksheet" ${_DOC.regFilter === 'marksheet' ? 'selected' : ''}>Marksheet</option>
        <option value="award" ${_DOC.regFilter === 'award' ? 'selected' : ''}>Award</option>
      </select>
      <button onclick="docLoadRegistry()" class="btn btn-royal bn">রিফ্রেশ</button>
    </div>
    <div>${rows || '<div class="bn" style="text-align:center;color:#94A3B8;padding:18px">কোনো ডকুমেন্ট পাওয়া যায়নি।</div>'}</div>
  </div>`;
};

window.docOpenInPreview = async function(id) {
  const r = (_DOC.rows || []).find(x => String(x.id) === String(id));
  if (!r) return;
  _DOC.subTab = 'create';
  _DOC.category = r.doc_category || 'certificate';
  _DOC.subtype = r.doc_subtype || 'Official Document';
  _DOC.org = r.organization || 'HBAYEF';
  _DOC.coOrg = Array.isArray(r.logo_keys) && r.logo_keys.length > 1 ? r.logo_keys[1] : '';
  _DOC.serialNo = r.serial_no || '';
  _DOC.memberId = r.recipient_member_id || '';
  _DOC.nameEn = r.recipient_name || '';
  _DOC.nameBn = r.recipient_name_bn || '';
  _DOC.code = r.recipient_code || '';
  _DOC.designation = r.recipient_designation || '';
  _DOC.title = r.title || '';
  _DOC.reasonBody = r.reason_body || '';
  _DOC.issueDate = r.issue_date || new Date().toISOString().slice(0, 10);
  _DOC.sigKeys = Array.isArray(r.signature_ids) ? r.signature_ids : ['CERT_SIG_1'];
  if (r.meta_json) {
    _DOC.eventName = r.meta_json.event_name || _DOC.eventName;
    if (r.meta_json.marks_obtained != null) _DOC.marksObtained = r.meta_json.marks_obtained;
    if (r.meta_json.marks_total != null) _DOC.marksTotal = r.meta_json.marks_total;
  }
  await mountDocGenerator();
};

window.docToggleArchive = async function(id, nextState) {
  const { error } = await sb.from('official_documents').update({ is_archived_deleted: nextState }).eq('id', id);
  if (error) return hbToast('আপডেট ব্যর্থ: ' + error.message, 'error');
  hbToast(nextState ? 'আর্কাইভ করা হয়েছে (ভেরিফিকেশনে রেকর্ড থাকবে)।' : 'পুনরায় সক্রিয় করা হয়েছে।', 'success');
  await docLoadRegistry();
};

window.docCopyLink = function(serial) {
  const url = _docVerifyUrl(serial);
  if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => hbToast('ভেরিফাই লিংক কপি হয়েছে!', 'success'));
  else prompt('Verify Link:', url);
};

window.docDownloadPNG = async function() {
  const el = $('doc-sheet');
  if (!el || typeof html2canvas !== 'function') return hbToast('ডকুমেন্ট প্রিভিউ প্রস্তুত নয়।', 'error');
  try {
    hbToast('4K প্রিন্ট-রেডি ডকুমেন্ট তৈরি হচ্ছে...');
    const c = await html2canvas(el, { scale: 3, useCORS: true, allowTaint: true, backgroundColor: '#FFFFFF' });
    const a = document.createElement('a');
    a.download = `${_DOC.serialNo || 'HBAYEF_Document'}.png`;
    a.href = c.toDataURL('image/png', 1.0);
    a.click();
    hbToast('HD PNG ডাউনলোড সম্পন্ন!', 'success');
  } catch (e) {
    hbToast('PNG ব্যর্থ হলে PDF প্রিন্ট ব্যবহার করুন।', 'error');
  }
};

window.docPrintPDF = function() {
  const el = $('doc-sheet');
  if (!el) return hbToast('ডকুমেন্ট প্রিভিউ প্রস্তুত নয়।', 'error');
  const isLand = _DOC.category === 'certificate' || _DOC.category === 'award';
  const w = window.open('', '_blank', 'width=960,height=720');
  if (!w) return hbToast('পপ-আপ Allow করুন।', 'error');
  w.document.write(`<!DOCTYPE html><html><head><title>${esc(_DOC.serialNo)}</title><style>@page{size:${isLand ? 'A4 landscape' : 'A4 portrait'};margin:5mm}body{margin:0;display:flex;justify-content:center;align-items:center;background:#FFF;-webkit-print-color-adjust:exact;print-color-adjust:exact}</style></head><body>${el.outerHTML}<script>setTimeout(()=>window.print(),450);<\/script></body></html>`);
  w.document.close();
};
