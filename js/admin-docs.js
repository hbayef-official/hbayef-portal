/* HBAYEF Foundation OS — Official Document Generator & Registry (js/admin-docs.js) */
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
  reasonBody: 'For outstanding dedication, leadership, and active contribution to organizational excellence.',
  issueDate: new Date().toISOString().slice(0, 10),
  sigKeys: ['CERT_SIG_1', 'CERT_SIG_2', 'CERT_SIG_3'],
  eventName: 'Annual Organizational Assessment 2027',
  marksObtained: 92,
  marksTotal: 100,
  rows: [],
  regSearch: '',
  regFilter: 'all'
};

const _DOC_ORGS = [
  { key: 'HBAYEF', label: 'HBAYEF (মূল ফাউন্ডেশন)', sub: 'Hridoy Barua Akash Youth & Education Foundation' },
  { key: 'TALENTOVA', label: 'TALENTOVA', sub: 'An Official Wing of HBAYEF' },
  { key: 'GENIUS X', label: 'GENIUS X', sub: 'An Official Wing of HBAYEF' },
  { key: 'NB EXCELSTAR PLATFORM', label: 'NB EXCELSTAR PLATFORM', sub: 'An Official Wing of HBAYEF' },
  { key: 'HBAYEF_EC', label: 'HBAYEF Election Commission', sub: 'Central Election Commission · HBAYEF' }
];

const _DOC_SUBTYPES = {
  certificate: [
    'Certificate of Appreciation',
    'Certificate of Participation',
    'Election Winner Certificate',
    'Experience Certificate',
    'Course Completion Certificate'
  ],
  letter: [
    'Appointment Letter',
    'Promotion / Transfer Letter',
    'Official Notice / Directive',
    'NOC / Release Letter',
    'Show Cause / Warning Letter',
    'Termination Letter'
  ],
  marksheet: [
    'Online Exam Marksheet',
    'National Merit Exam Marksheet',
    'Annual Performance Transcript'
  ],
  award: [
    'Best Board Member Award',
    'Best Coordinator Award',
    'Top Campus Ambassador Award',
    'Champion / Winner Award'
  ]
};

const _DOC_ALL_SIGS = [
  { key: 'CERT_SIG_1', label: 'Cert Sig 1' },
  { key: 'CERT_SIG_2', label: 'Cert Sig 2' },
  { key: 'CERT_SIG_3', label: 'Cert Sig 3' },
  { key: 'EL_CEO_SIG', label: 'EC · CEO' },
  { key: 'EL_CEC_SIG', label: 'EC · CEC' },
  { key: 'EL_EC_SIG', label: 'EC · Commissioner' }
];

function _docEsc(s) {
  if (typeof window.esc === 'function') return window.esc(s);
  return String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

function _docToast(msg, type = 'ok') {
  if (typeof window.hbToast === 'function') return window.hbToast(msg, type);
  alert(msg);
}

function _docGenSerial(cat) {
  const pref = { certificate: 'CERT', letter: 'LTR', marksheet: 'MRK', award: 'AWD' }[cat] || 'DOC';
  const yr = new Date().getFullYear();
  const rnd = Math.random().toString(36).substring(2, 6).toUpperCase();
  const num = String(Date.now()).slice(-4);
  return `HB-${pref}-${yr}-${num}${rnd}`;
}

function _docOrgMeta(orgKey) {
  const base = _DOC_ORGS.find(o => o.key === orgKey) || _DOC_ORGS[0];
  const map = window.HB_ORG_MAP || {};
  const entry = map[orgKey] || map[orgKey.replace(/\s+/g, '_')] || null;
  const logoUrl = typeof entry === 'string'
    ? entry
    : (entry?.logo_url || entry?.logo || entry?.icon_url || '');
  return {
    key: base.key,
    name: entry?.display_name || entry?.name || base.key,
    sub: entry?.tagline || base.sub,
    logoUrl
  };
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

function _docGetSig(slotKey) {
  const v = window.A_VAULT_SIGS;
  if (!v) return null;
  if (Array.isArray(v)) return v.find(s => (s.sig_key || s.slot_key || s.key || s.code) === slotKey) || null;
  return v[slotKey] || null;
}

function _docVerifyUrl(serial) {
  const base = location.origin && location.origin !== 'null'
    ? location.href.replace(/[^/]*$/, '')
    : 'https://hbayef-official.github.io/hbayef-portal/';
  return `${base}verify.html?code=${encodeURIComponent(serial || '')}`;
}

function _docSigsHtml(sigKeys) {
  const list = (sigKeys || []).map(k => _docGetSig(k)).filter(s => s && (s.image_url || s.signature_url || s.sig_url || s.signer_name || s.name));
  if (!list.length) return '';
  return `<div style="display:flex;justify-content:space-around;align-items:flex-end;gap:14px;width:100%;margin-top:auto;padding-top:12px;">
    ${list.map(s => {
      const img = s.image_url || s.signature_url || s.sig_url || '';
      const nm = s.signer_name || s.name || '';
      const tl = s.signer_title || s.designation || s.title || '';
      return `<div style="text-align:center;min-width:125px;">
        ${img ? `<img src="${_docEsc(img)}" crossorigin="anonymous" style="height:34px;max-width:120px;object-fit:contain;display:block;margin:0 auto 3px;">` : '<div style="height:28px;"></div>'}
        <div style="border-top:1.5px solid #00388C;padding-top:3px;font-size:10.5px;font-weight:800;color:#00388C;">${_docEsc(nm)}</div>
        <div style="font-size:9px;color:#475569;">${_docEsc(tl)}</div>
      </div>`;
    }).join('')}
  </div>`;
}

window.mountDocGenerator = async function() {
  const host = document.getElementById('ap-doc');
  if (!host) return;

  if (!document.getElementById('doc-os-css')) {
    const st = document.createElement('style');
    st.id = 'doc-os-css';
    st.textContent = `
      .doc-wrap{font-family:inherit;color:#111827}
      .doc-head{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center;padding:14px 16px;background:#00388C;color:#FFF;border-radius:10px;margin-bottom:14px}
      .doc-tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
      .doc-tab{padding:8px 14px;border:1px solid #CBD5E1;border-radius:8px;background:#FFF;color:#00388C;font-weight:700;font-size:13px;cursor:pointer}
      .doc-tab.active{background:#00388C;color:#FFF;border-color:#00388C}
      .doc-grid{display:grid;grid-template-columns:minmax(290px,375px) 1fr;gap:16px;align-items:start}
      @media(max-width:960px){.doc-grid{grid-template-columns:1fr}}
      .doc-card{background:#FFF;border:1px solid #E2E8F0;border-radius:10px;padding:14px}
      .doc-fld{margin-bottom:10px}
      .doc-fld label{display:block;font-size:11.5px;font-weight:700;color:#334155;margin-bottom:4px}
      .doc-inp,.doc-sel,.doc-ta{width:100%;box-sizing:border-box;padding:7px 10px;border:1px solid #CBD5E1;border-radius:6px;font-size:13px;background:#FFF}
      .doc-btn{padding:8px 13px;border:none;border-radius:7px;font-size:12.5px;font-weight:700;cursor:pointer;color:#FFF;background:#00388C}
      .doc-btn.green{background:#4FA300}.doc-btn.red{background:#E10600}.doc-btn.lite{background:#FFF;color:#00388C;border:1px solid #CBD5E1}
      .doc-stage-wrap{overflow-x:auto;padding:14px;background:#F1F5F9;border:1px solid #CBD5E1;border-radius:10px;display:flex;justify-content:center}
      .doc-sig-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
      .doc-sig-chip{display:flex;align-items:center;gap:4px;font-size:11px;padding:5px 7px;border:1px solid #CBD5E1;border-radius:6px;background:#F8FAFC;cursor:pointer}
      .doc-tbl{width:100%;border-collapse:collapse;font-size:12.5px}
      .doc-tbl th{background:#F1F5F9;color:#00388C;text-align:left;padding:9px;border-bottom:2px solid #CBD5E1;white-space:nowrap}
      .doc-tbl td{padding:9px;border-bottom:1px solid #F1F5F9;vertical-align:middle}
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
  if (!window.A_VAULT_SIGS || (Array.isArray(window.A_VAULT_SIGS) && !window.A_VAULT_SIGS.length)) {
    const { data } = await sb.from('portal_signatures').select('*');
    if (Array.isArray(data)) {
      const m = {};
      data.forEach(r => { m[r.sig_key || r.slot_key || r.key || r.id] = r; });
      window.A_VAULT_SIGS = m;
    }
  }
  if (!_DOC.serialNo) _DOC.serialNo = _docGenSerial(_DOC.category);

  host.innerHTML = `
    <div class="doc-wrap">
      <div class="doc-head">
        <div>
          <div style="font-size:16px;font-weight:800;">HBAYEF অফিশিয়াল ডকুমেন্ট ও ভেরিফিকেশন ইঞ্জিন</div>
          <div style="font-size:12px;opacity:.9;">সার্টিফিকেট, লেটার, ৫.০০ GPA মার্কশিট ও অ্যাওয়ার্ড — চিরস্থায়ী QR ভেরিফিকেশনসহ</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="doc-btn green" onclick="docIssueAndSave()">সেভ ও ইস্যু</button>
          <button class="doc-btn lite" onclick="docDownloadPNG()">HD PNG</button>
          <button class="doc-btn red" onclick="docPrintPDF()">এক-পেজ PDF</button>
        </div>
      </div>
      <div class="doc-tabs">
        <button class="doc-tab ${_DOC.subTab==='create'?'active':''}" onclick="docSwitchTab('create')">ডকুমেন্ট তৈরি করুন</button>
        <button class="doc-tab ${_DOC.subTab==='registry'?'active':''}" onclick="docSwitchTab('registry')">চিরস্থায়ী রেজিস্ট্রি (Archive)</button>
      </div>
      <div id="doc-main"></div>
    </div>`;

  if (_DOC.subTab === 'create') {
    document.getElementById('doc-main').innerHTML = `
      <div class="doc-grid">
        <div class="doc-card" id="doc-form"></div>
        <div class="doc-stage-wrap"><div id="doc-stage"></div></div>
      </div>`;
    docRenderForm();
    docRenderPreview();
  } else {
    await docLoadRegistry();
  }
};

window.docSwitchTab = async function(tab) {
  _DOC.subTab = tab;
  await mountDocGenerator();
};
window.docSetCategory = function(cat) {
  _DOC.category = cat;
  _DOC.subtype = (_DOC_SUBTYPES[cat] || ['Official Document'])[0];
  _DOC.serialNo = _docGenSerial(cat);
  if (cat === 'certificate') {
    _DOC.title = 'CERTIFICATE OF APPRECIATION';
    _DOC.reasonBody = 'For outstanding dedication, leadership, and active contribution to organizational excellence.';
  } else if (cat === 'letter') {
    _DOC.title = 'OFFICIAL APPOINTMENT LETTER';
    _DOC.reasonBody = 'We are pleased to officially appoint you to the designated role under the 2027 leadership structure of HBAYEF. You are expected to uphold organizational discipline, transparency, and excellence.';
  } else if (cat === 'marksheet') {
    _DOC.title = 'OFFICIAL EXAMINATION MARKSHEET';
    _DOC.reasonBody = 'Evaluated under the official HBAYEF 5.00 GPA grading policy (50%–100%).';
  } else {
    _DOC.title = 'BEST BOARD MEMBER AWARD';
    _DOC.reasonBody = 'Awarded in recognition of top annual organizational points (85%) and board voting excellence (15%).';
  }
  docRenderForm();
  docRenderPreview();
};

window.docPickMember = function(memId) {
  _DOC.memberId = memId;
  const m = (window.A_MEMS || []).find(x => String(x.id) === String(memId));
  if (m) {
    _DOC.nameEn = m.full_name || m.name || '';
    _DOC.nameBn = m.full_name_bn || m.name_bn || '';
    _DOC.code = m.member_code || m.code || '';
    const ds = (window.A_DES || []).filter(d => String(d.member_id) === String(m.id) && d.is_active !== false);
    _DOC.designation = ds.slice(0, 2).map(d => d.title || d.designation_title || d.role_title || '').filter(Boolean).join(' | ') || 'Board Member';
  }
  docRenderForm();
  docRenderPreview();
};

window.docToggleSig = function(key, checked) {
  const set = new Set(_DOC.sigKeys || []);
  if (checked) set.add(key); else set.delete(key);
  _DOC.sigKeys = Array.from(set);
  docRenderPreview();
};

window.docRenderForm = function() {
  const box = document.getElementById('doc-form');
  if (!box) return;
  const subOpts = (_DOC_SUBTYPES[_DOC.category] || []).map(s => `<option value="${_docEsc(s)}" ${_DOC.subtype===s?'selected':''}>${_docEsc(s)}</option>`).join('');
  const orgOpts = _DOC_ORGS.map(o => `<option value="${o.key}" ${_DOC.org===o.key?'selected':''}>${o.label}</option>`).join('');
  const coOpts = `<option value="">কোনো সহযোগী সংস্থা নেই</option>` + _DOC_ORGS.map(o => `<option value="${o.key}" ${_DOC.coOrg===o.key?'selected':''}>${o.label}</option>`).join('');
  const memOpts = `<option value="">-- মেম্বার থেকে অটো-ফিল (বা নিচে নিজে লিখুন) --</option>` +
    (window.A_MEMS || []).map(m => `<option value="${m.id}" ${String(_DOC.memberId)===String(m.id)?'selected':''}>${_docEsc(m.full_name||m.name)} (${_docEsc(m.member_code||m.code||'')})</option>`).join('');

  const marksBox = _DOC.category === 'marksheet' ? `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px;">
      <div><label style="font-size:11.5px;font-weight:700;">প্রাপ্ত নম্বর</label><input type="number" class="doc-inp" value="${_DOC.marksObtained}" oninput="_DOC.marksObtained=+this.value;docRenderPreview()"></div>
      <div><label style="font-size:11.5px;font-weight:700;">মোট নম্বর</label><input type="number" class="doc-inp" value="${_DOC.marksTotal}" oninput="_DOC.marksTotal=+this.value;docRenderPreview()"></div>
    </div>
    <div class="doc-fld"><label>পরীক্ষা / ইভেন্টের নাম</label><input class="doc-inp" value="${_docEsc(_DOC.eventName)}" oninput="_DOC.eventName=this.value;docRenderPreview()"></div>` : '';

  box.innerHTML = `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;" class="doc-fld">
      <div><label>ক্যাটাগরি</label>
        <select class="doc-sel" onchange="docSetCategory(this.value)">
          <option value="certificate" ${_DOC.category==='certificate'?'selected':''}>Certificate</option>
          <option value="letter" ${_DOC.category==='letter'?'selected':''}>Official Letter</option>
          <option value="marksheet" ${_DOC.category==='marksheet'?'selected':''}>Marksheet (5.00 GPA)</option>
          <option value="award" ${_DOC.category==='award'?'selected':''}>Award</option>
        </select>
      </div>
      <div><label>সাব-টাইপ</label>
        <select class="doc-sel" onchange="_DOC.subtype=this.value;_DOC.title=this.value.toUpperCase();docRenderPreview()">${subOpts}</select>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;" class="doc-fld">
      <div><label>মূল অর্গানাইজেশন</label><select class="doc-sel" onchange="_DOC.org=this.value;docRenderPreview()">${orgOpts}</select></div>
      <div><label>দ্বিতীয় লোগো (ঐচ্ছিক)</label><select class="doc-sel" onchange="_DOC.coOrg=this.value;docRenderPreview()">${coOpts}</select></div>
    </div>
    <div style="display:grid;grid-template-columns:1fr auto;gap:6px;align-items:end;" class="doc-fld">
      <div><label>সিরিয়াল নম্বর (চিরস্থায়ী ভেরিফাই কোড)</label><input class="doc-inp" style="font-weight:700;color:#00388C;" value="${_docEsc(_DOC.serialNo)}" oninput="_DOC.serialNo=this.value.trim();docRenderPreview()"></div>
      <button class="doc-btn lite" onclick="_DOC.serialNo=_docGenSerial(_DOC.category);docRenderForm();docRenderPreview()">নতুন</button>
    </div>
    <div class="doc-fld"><label>মেম্বার সিলেক্ট করুন</label><select class="doc-sel" onchange="docPickMember(this.value)">${memOpts}</select></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;" class="doc-fld">
      <div><label>প্রাপকের নাম (English)</label><input class="doc-inp" value="${_docEsc(_DOC.nameEn)}" oninput="_DOC.nameEn=this.value;docRenderPreview()"></div>
      <div><label>নাম (বাংলা — ঐচ্ছিক)</label><input class="doc-inp" value="${_docEsc(_DOC.nameBn)}" oninput="_DOC.nameBn=this.value;docRenderPreview()"></div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;" class="doc-fld">
      <div><label>মেম্বার কোড / রোল</label><input class="doc-inp" value="${_docEsc(_DOC.code)}" oninput="_DOC.code=this.value;docRenderPreview()"></div>
      <div><label>ইস্যু তারিখ</label><input type="date" class="doc-inp" value="${_docEsc(_DOC.issueDate)}" oninput="_DOC.issueDate=this.value;docRenderPreview()"></div>
    </div>
    <div class="doc-fld"><label>পদবী / পরিচিতি</label><input class="doc-inp" value="${_docEsc(_DOC.designation)}" oninput="_DOC.designation=this.value;docRenderPreview()"></div>
    <div class="doc-fld"><label>ডকুমেন্ট শিরোনাম (Title)</label><input class="doc-inp" value="${_docEsc(_DOC.title)}" oninput="_DOC.title=this.value;docRenderPreview()"></div>
    ${marksBox}
    <div class="doc-fld"><label>বিস্তারিত বিবরণ (Body / Reason)</label><textarea rows="3" class="doc-ta" oninput="_DOC.reasonBody=this.value;docRenderPreview()">${_docEsc(_DOC.reasonBody)}</textarea></div>
    <div class="doc-fld"><label>স্বাক্ষর ভল্ট (১–৬টি নির্বাচন করুন)</label>
      <div class="doc-sig-grid">
        ${_DOC_ALL_SIGS.map(s => `<label class="doc-sig-chip"><input type="checkbox" ${(_DOC.sigKeys||[]).includes(s.key)?'checked':''} onchange="docToggleSig('${s.key}',this.checked)"> ${s.label}</label>`).join('')}
      </div>
    </div>`;
};

window.docRenderPreview = function() {
  const st = document.getElementById('doc-stage');
  if (!st) return;
  const isLand = (_DOC.category === 'certificate' || _DOC.category === 'award');
  const org1 = _docOrgMeta(_DOC.org);
  const org2 = _DOC.coOrg && _DOC.coOrg !== _DOC.org ? _docOrgMeta(_DOC.coOrg) : null;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=96x96&margin=2&data=${encodeURIComponent(_docVerifyUrl(_DOC.serialNo))}`;
  const nameDisp = _DOC.nameEn || 'Recipient Full Name';
  const accent = _DOC.category === 'award' ? '#E10600' : '#4FA300';

  const logoBlock = (o) => o.logoUrl
    ? `<img src="${_docEsc(o.logoUrl)}" crossorigin="anonymous" style="width:52px;height:52px;object-fit:contain;background:#FFF;border-radius:8px;padding:3px;border:1px solid #E2E8F0;">`
    : `<div style="width:48px;height:48px;border-radius:8px;background:#00388C;color:#FFF;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:18px;">H</div>`;

  if (isLand) {
    st.innerHTML = `
      <div id="doc-sheet" style="width:780px;height:552px;min-width:780px;background:#FFF;border:10px solid #00388C;outline:3px solid #4FA300;outline-offset:-15px;padding:24px 34px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;position:relative;">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #00388C;padding-bottom:10px;">
          <div style="display:flex;align-items:center;gap:12px;">
            ${logoBlock(org1)}
            <div>
              <div style="font-size:17px;font-weight:900;color:#00388C;letter-spacing:.4px;">${_docEsc(org1.name)}</div>
              <div style="font-size:10.5px;color:#475569;">${_docEsc(org1.sub)}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            ${org2 ? logoBlock(org2) : ''}
            <div style="text-align:right;font-size:10px;color:#334155;">
              <div><strong>Serial:</strong> <span style="color:#00388C;font-weight:800;">${_docEsc(_DOC.serialNo)}</span></div>
              <div><strong>Date:</strong> ${_docEsc(_DOC.issueDate)}</div>
            </div>
          </div>
        </div>

        <div style="text-align:center;padding:8px 20px;">
          <span style="display:inline-block;background:${accent};color:#FFF;font-size:10px;font-weight:800;padding:4px 14px;border-radius:999px;letter-spacing:1px;">${_docEsc(_DOC.subtype.toUpperCase())}</span>
          <div style="font-size:28px;font-weight:900;color:#00388C;margin:8px 0 4px;letter-spacing:.6px;">${_docEsc(_DOC.title)}</div>
          <div style="font-size:11.5px;color:#64748B;">THIS OFFICIAL CREDENTIAL IS PROUDLY PRESENTED TO</div>
          <div style="font-size:26px;font-weight:900;color:#00388C;margin:6px 0 2px;border-bottom:2px solid #4FA300;display:inline-block;padding:0 24px 3px;">${_docEsc(nameDisp)}</div>
          ${_DOC.nameBn ? `<div style="font-size:13px;font-weight:700;color:#334155;margin-top:2px;">${_docEsc(_DOC.nameBn)}</div>` : ''}
          <div style="font-size:12px;font-weight:700;color:#4FA300;margin-top:4px;">${_docEsc(_DOC.designation)}${_DOC.code ? ' · ID: ' + _docEsc(_DOC.code) : ''}</div>
          <p style="font-size:12.5px;color:#1E293B;line-height:1.55;max-width:610px;margin:10px auto 0;">${_docEsc(_DOC.reasonBody)}</p>
        </div>

        <div style="display:flex;align-items:flex-end;gap:14px;">
          <div style="flex:1;">${_docSigsHtml(_DOC.sigKeys)}</div>
          <div style="text-align:center;border:1px solid #CBD5E1;padding:4px;border-radius:6px;background:#FFF;">
            <img src="${qrUrl}" crossorigin="anonymous" style="width:68px;height:68px;display:block;">
            <div style="font-size:8px;font-weight:800;color:#00388C;margin-top:2px;">SCAN TO VERIFY</div>
          </div>
        </div>
      </div>`;
  } else {
    const g = _docCalcGPA(_DOC.marksObtained, _DOC.marksTotal);
    const marksHtml = _DOC.category === 'marksheet' ? `
      <div style="margin:14px 0;border:1.5px solid #00388C;border-radius:8px;overflow:hidden;">
        <div style="background:#00388C;color:#FFF;padding:7px 12px;font-size:12px;font-weight:800;">${_docEsc(_DOC.eventName)} — 5.00 GPA Transcript</div>
        <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
          <tr style="background:#F8FAFC;"><th style="padding:8px;text-align:left;border-bottom:1px solid #CBD5E1;">Obtained / Total</th><th style="padding:8px;text-align:center;border-bottom:1px solid #CBD5E1;">Percentage</th><th style="padding:8px;text-align:center;border-bottom:1px solid #CBD5E1;">GPA (5.00)</th><th style="padding:8px;text-align:center;border-bottom:1px solid #CBD5E1;">Grade</th><th style="padding:8px;text-align:center;border-bottom:1px solid #CBD5E1;">Result</th></tr>
          <tr><td style="padding:10px;font-weight:800;color:#00388C;">${_DOC.marksObtained} / ${_DOC.marksTotal}</td><td style="padding:10px;text-align:center;font-weight:700;">${g.pct}%</td><td style="padding:10px;text-align:center;font-weight:900;color:#4FA300;font-size:15px;">${g.gpa}</td><td style="padding:10px;text-align:center;font-weight:900;color:#00388C;">${g.grade}</td><td style="padding:10px;text-align:center;font-weight:800;color:${g.status==='PASSED'?'#4FA300':'#E10600'};">${g.status}</td></tr>
        </table>
      </div>` : '';

    st.innerHTML = `
      <div id="doc-sheet" style="width:595px;min-height:842px;min-width:595px;background:#FFF;border-top:10px solid #00388C;border-bottom:8px solid #4FA300;padding:26px 34px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #00388C;padding-bottom:12px;">
            <div style="display:flex;align-items:center;gap:12px;">
              ${logoBlock(org1)}
              <div>
                <div style="font-size:17px;font-weight:900;color:#00388C;">${_docEsc(org1.name)}</div>
                <div style="font-size:10.5px;color:#475569;">${_docEsc(org1.sub)}</div>
              </div>
            </div>
            ${org2 ? logoBlock(org2) : ''}
          </div>
          <div style="display:flex;justify-content:space-between;font-size:11px;color:#334155;margin:12px 0 16px;">
            <div><strong>Ref / Serial:</strong> <span style="color:#00388C;font-weight:800;">${_docEsc(_DOC.serialNo)}</span></div>
            <div><strong>Date:</strong> ${_docEsc(_DOC.issueDate)}</div>
          </div>
          <div style="text-align:center;background:#F8FAFC;border-left:5px solid #00388C;border-right:5px solid #E10600;padding:8px 12px;margin-bottom:16px;">
            <div style="font-size:16px;font-weight:900;color:#00388C;">${_docEsc(_DOC.title)}</div>
            <div style="font-size:10.5px;color:#4FA300;font-weight:700;">${_docEsc(_DOC.subtype)}</div>
          </div>
          <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;padding:11px 14px;font-size:12.5px;line-height:1.6;margin-bottom:14px;">
            <div><strong>Recipient:</strong> <span style="color:#00388C;font-weight:800;">${_docEsc(nameDisp)}</span> ${_DOC.nameBn ? '(' + _docEsc(_DOC.nameBn) + ')' : ''}</div>
            <div><strong>Designation / Role:</strong> ${_docEsc(_DOC.designation || 'Member')}</div>
            ${_DOC.code ? `<div><strong>Official Code / ID:</strong> ${_docEsc(_DOC.code)}</div>` : ''}
          </div>
          ${marksHtml}
          <div style="font-size:13px;color:#1E293B;line-height:1.75;white-space:pre-line;text-align:justify;">${_docEsc(_DOC.reasonBody)}</div>
        </div>

        <div style="margin-top:26px;">
          ${_docSigsHtml(_DOC.sigKeys)}
          <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid #CBD5E1;margin-top:14px;padding-top:10px;">
            <div style="font-size:10px;color:#475569;line-height:1.5;">
              <strong style="color:#00388C;">Permanent Digital Verification</strong><br>
              Verify online at <strong>verify.html</strong> using Serial: <strong>${_docEsc(_DOC.serialNo)}</strong>
            </div>
            <img src="${qrUrl}" crossorigin="anonymous" style="width:66px;height:66px;border:1px solid #CBD5E1;padding:2px;border-radius:4px;">
          </div>
        </div>
      </div>`;
  }
};
window.docIssueAndSave = async function() {
  if (!_DOC.serialNo) _DOC.serialNo = _docGenSerial(_DOC.category);
  if (!_DOC.nameEn.trim()) return _docToast('প্রাপকের নাম (English) লিখুন।', 'err');

  const logoKeys = [_DOC.org];
  if (_DOC.coOrg && _DOC.coOrg !== _DOC.org) logoKeys.push(_DOC.coOrg);

  const meta = {
    event_name: _DOC.eventName || '',
    marks_obtained: _DOC.category === 'marksheet' ? _DOC.marksObtained : null,
    marks_total: _DOC.category === 'marksheet' ? _DOC.marksTotal : null,
    gpa_info: _DOC.category === 'marksheet' ? _docCalcGPA(_DOC.marksObtained, _DOC.marksTotal) : null
  };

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
    meta_json: meta,
    logo_keys: logoKeys,
    signature_ids: _DOC.sigKeys || [],
    issue_date: _DOC.issueDate,
    is_archived_deleted: false
  };

  const { error } = await sb.from('official_documents').upsert(payload, { onConflict: 'serial_no' });
  if (error) return _docToast('ডকুমেন্ট সেভ ব্যর্থ: ' + error.message, 'err');
  if (typeof window.hbLogActivity === 'function') {
    window.hbLogActivity('ISSUE_DOC', `${payload.serial_no} (${payload.recipient_name})`);
  }
  _docToast(`ডকুমেন্ট চিরস্থায়ীভাবে ইস্যু হয়েছে! সিরিয়াল: ${payload.serial_no}`);
};

window.docLoadRegistry = async function() {
  const host = document.getElementById('doc-main');
  if (host) host.innerHTML = '<div style="padding:20px;text-align:center;">রেজিস্ট্রি লোড হচ্ছে...</div>';
  const { data, error } = await sb
    .from('official_documents')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(200);
  if (error) return _docToast('রেজিস্ট্রি লোড ব্যর্থ: ' + error.message, 'err');
  _DOC.rows = data || [];
  docRenderRegistry();
};

window.docRenderRegistry = function() {
  const host = document.getElementById('doc-main');
  if (!host) return;
  const q = (_DOC.regSearch || '').toLowerCase();
  const list = (_DOC.rows || []).filter(r => {
    if (_DOC.regFilter !== 'all' && r.doc_category !== _DOC.regFilter) return false;
    if (!q) return true;
    return `${r.serial_no||''} ${r.recipient_name||''} ${r.recipient_code||''} ${r.organization||''} ${r.title||''}`.toLowerCase().includes(q);
  });

  const trs = list.map(r => {
    const arch = !!r.is_archived_deleted;
    const badge = arch
      ? `<span style="background:#E10600;color:#FFF;padding:2px 7px;border-radius:999px;font-size:10.5px;font-weight:700;">Archived</span>`
      : `<span style="background:#4FA300;color:#FFF;padding:2px 7px;border-radius:999px;font-size:10.5px;font-weight:700;">Active</span>`;
    return `<tr>
      <td><strong style="color:#00388C;">${_docEsc(r.serial_no)}</strong><div style="font-size:11px;color:#64748B;">${_docEsc(r.issue_date||'')} · ${_docEsc(r.organization||'')}</div></td>
      <td><strong>${_docEsc(r.recipient_name)}</strong><div style="font-size:11px;color:#64748B;">${_docEsc(r.recipient_code||'')} · ${_docEsc(r.recipient_designation||'')}</div></td>
      <td>${_docEsc(r.doc_subtype || r.doc_category)}<div style="margin-top:3px;">${badge}</div></td>
      <td style="white-space:nowrap;">
        <button class="doc-btn lite" onclick="docLoadIntoPreview('${r.id}')">প্রিভিউ</button>
        <button class="doc-btn" onclick="docCopyVerifyLink('${_docEsc(r.serial_no)}')">লিংক</button>
        <button class="doc-btn ${arch?'green':'red'}" onclick="docToggleArchive('${r.id}',${!arch})">${arch?'রিস্টোর':'আর্কাইভ'}</button>
      </td>
    </tr>`;
  }).join('');

  host.innerHTML = `
    <div class="doc-card">
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <input class="doc-inp" style="flex:1;min-width:190px;" placeholder="সিরিয়াল, নাম বা কোড দিয়ে খুঁজুন..." value="${_docEsc(_DOC.regSearch)}" oninput="_DOC.regSearch=this.value;docRenderRegistry()">
        <select class="doc-sel" style="width:165px;" onchange="_DOC.regFilter=this.value;docRenderRegistry()">
          <option value="all" ${_DOC.regFilter==='all'?'selected':''}>সব ক্যাটাগরি</option>
          <option value="certificate" ${_DOC.regFilter==='certificate'?'selected':''}>Certificate</option>
          <option value="letter" ${_DOC.regFilter==='letter'?'selected':''}>Letter</option>
          <option value="marksheet" ${_DOC.regFilter==='marksheet'?'selected':''}>Marksheet</option>
          <option value="award" ${_DOC.regFilter==='award'?'selected':''}>Award</option>
        </select>
        <button class="doc-btn" onclick="docLoadRegistry()">রিফ্রেশ</button>
      </div>
      <div style="overflow-x:auto;">
        <table class="doc-tbl">
          <thead><tr><th>সিরিয়াল ও সংস্থা</th><th>প্রাপক</th><th>ধরন ও স্ট্যাটাস</th><th>অ্যাকশন</th></tr></thead>
          <tbody>${trs || '<tr><td colspan="4" style="text-align:center;padding:18px;">কোনো ডকুমেন্ট পাওয়া যায়নি</td></tr>'}</tbody>
        </table>
      </div>
    </div>`;
};

window.docLoadIntoPreview = async function(id) {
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
  if (error) return _docToast('আপডেট ব্যর্থ: ' + error.message, 'err');
  _docToast(nextState ? 'ডকুমেন্ট আর্কাইভ করা হয়েছে (ভেরিফিকেশনে রেকর্ড থাকবে)।' : 'ডকুমেন্ট পুনরায় সক্রিয় করা হয়েছে।');
  await docLoadRegistry();
};

window.docCopyVerifyLink = function(serial) {
  const url = _docVerifyUrl(serial);
  if (navigator.clipboard) navigator.clipboard.writeText(url).then(() => _docToast('ভেরিফাই লিংক কপি হয়েছে!'));
  else prompt('Verify Link:', url);
};

async function _docEnsureH2C() {
  if (typeof window.html2canvas === 'function') return true;
  return new Promise(resolve => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js';
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.head.appendChild(s);
  });
}

window.docDownloadPNG = async function() {
  const sheet = document.getElementById('doc-sheet');
  if (!sheet) return _docToast('আগে ডকুমেন্ট প্রিভিউ ট্যাবে যান।', 'err');
  _docToast('HD ডকুমেন্ট PNG তৈরি হচ্ছে...');
  if (!(await _docEnsureH2C())) return _docToast('html2canvas লোড হয়নি।', 'err');
  try {
    const canvas = await window.html2canvas(sheet, { scale: 2, useCORS: true, backgroundColor: '#FFFFFF' });
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `${_DOC.serialNo || 'HBAYEF_Doc'}.png`;
    a.click();
    _docToast('HD PNG ডাউনলোড সম্পন্ন!');
  } catch (e) {
    _docToast('PNG এক্সপোর্টে CORS সমস্যা হলে "এক-পেজ PDF" বাটন ব্যবহার করুন।', 'err');
  }
};

window.docPrintPDF = function() {
  const sheet = document.getElementById('doc-sheet');
  if (!sheet) return _docToast('আগে ডকুমেন্ট প্রিভিউ ট্যাবে যান।', 'err');
  const isLand = (_DOC.category === 'certificate' || _DOC.category === 'award');
  const w = window.open('', '_blank', 'width=960,height=720');
  if (!w) return _docToast('পপ-আপ ব্লক করা আছে, অনুগ্রহ করে Allow করুন।', 'err');
  w.document.write(`<!DOCTYPE html><html><head><title>${_docEsc(_DOC.serialNo)}</title>
    <style>@page{size:${isLand?'A4 landscape':'A4 portrait'};margin:6mm;}body{margin:0;display:flex;justify-content:center;align-items:center;background:#FFF;font-family:system-ui,-apple-system,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact;}</style>
    </head><body>${sheet.outerHTML}<script>setTimeout(()=>{window.print();},500);<\/script></body></html>`);
  w.document.close();
};
