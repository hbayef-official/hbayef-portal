/* HBAYEF Foundation OS — Smart Auto-Layout Official Notice Studio (admin-notice-studio.js) */
window._NTC = window._NTC || {
  style: 'classic', // 'classic' | 'corporate' | 'circular'
  org: 'HBAYEF',
  subject: 'সাংগঠনিক কার্যক্রম ও জরুরি নির্দেশনা প্রসঙ্গে',
  body: 'হৃদয় বড়ুয়া আকাশ ইয়ুথ অ্যান্ড এডুকেশন ফাউন্ডেশন (HBAYEF)-এর সকল কেন্দ্রীয় ও বিভাগীয় সদস্যদের অবগতির জন্য জানানো যাচ্ছে যে, আগামী কার্যক্রম নির্ধারিত সময়সূচি অনুযায়ী পরিচালিত হবে।\n\nকার্যক্রম ও সময়সূচি:\nতারিখ | কর্মসূচি\n২২ ডিসেম্বর ২০২৬ | কেন্দ্রীয় সমন্বয় সভা (রাত ৯:০০টা)\n২৫ ডিসেম্বর ২০২৬ | শপথগ্রহণ ও দায়িত্ব হস্তান্তর\n০১ জানুয়ারি ২০২৭ | নতুন সেশনের আনুষ্ঠানিক উদ্বোধন\n\nগুরুত্বপূর্ণ নির্দেশনা:\n১. উপস্থিতি: সকল দায়িত্বশীল সদস্যকে নির্ধারিত সময়ে উপস্থিত থাকতে হবে।\n২. শৃঙ্খলা: সংগঠনের নীতিমালা ও নির্দেশনা যথাযথভাবে অনুসরণ করতে হবে।\n\nবিঃদ্রঃ যেকোনো জরুরি প্রয়োজনে কেন্দ্রীয় প্রশাসনের সাথে যোগাযোগ করার অনুরোধ রইল।',
  sigKeys: []
};

function _ntcBnDigits(str) {
  const d = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
  return String(str ?? '').replace(/\d/g, x => d[Number(x)]);
}

function _ntcAutoDateBn() {
  const m = ['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
  const now = new Date();
  return `${_ntcBnDigits(String(now.getDate()).padStart(2, '0'))} ${m[now.getMonth()]} ${_ntcBnDigits(now.getFullYear())}`;
}

function _ntcAutoSerial() {
  const now = new Date();
  const y = now.getFullYear();
  const md = String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0');
  const tag = _NTC.org === 'HBAYEF_EC' ? 'EC' : (_NTC.org === 'HBAYEF' ? 'ADM' : _NTC.org.slice(0, 3).toUpperCase());
  return `HBAYEF/${tag}/${y}/${md}/01`;
}

// Smart Auto-Parser: বডির লেখা বুঝে নিজেই টেবিল, পয়েন্ট লিস্ট, সাব-হেডিং ও নির্দেশনা বক্স বানাবে
function _ntcSmartBodyHtml(raw, accentColor) {
  const lines = String(raw || '').split('\n');
  let html = '', i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i++; continue; }

    // 1. Auto Table: যদি লাইনে "|" থাকে তবে অটোমেটিক টেবিল হবে
    if (line.includes('|')) {
      const tblLines = [];
      while (i < lines.length && lines[i].trim().includes('|')) {
        tblLines.push(lines[i].trim().split('|').map(c => c.trim()));
        i++;
      }
      const cols = Math.max(...tblLines.map(r => r.length));
      const firstLooksHeader = tblLines.length > 1 && /তারিখ|বিষয়|ধাপ|ক্রম|নম্বর|date|title|item|পদবী/i.test(tblLines[0].join(' '));
      const head = firstLooksHeader ? tblLines.shift() : Array.from({ length: cols }, (_, k) => k === 0 ? 'তারিখ / বিষয়' : 'বিবরণ');
      html += `<table style="width:100%;border-collapse:collapse;margin:10px 0 12px;font-size:12px">
        <thead><tr style="background:#0B2142;color:#FFFFFF">${head.map(h => `<th style="padding:7px 10px;text-align:left;border:1px solid #0B2142;font-weight:700">${esc(h)}</th>`).join('')}</tr></thead>
        <tbody>${tblLines.map((r, ri) => `<tr style="background:${ri % 2 ? '#FFFFFF' : '#F6F8FC'}">${head.map((_, ci) => `<td style="padding:7px 10px;border:1px solid #CBD5E1;color:#1E293B;${ci === 0 ? 'font-weight:700;color:#0B2142;width:34%' : ''}">${esc(r[ci] || '')}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>`;
      continue;
    }

    // 2. Auto Callout Box: বিঃদ্রঃ / বিশেষ নির্দেশনা / সূত্র / চূড়ান্ত হিসাব
    if (/^(বিঃদ্রঃ|বিশেষ নির্দেশনা|সূত্র|নোট|চূড়ান্ত হিসাব|note)/i.test(line)) {
      html += `<div style="margin:10px 0;padding:9px 13px;background:#F1F6FE;border-left:4px solid ${accentColor};border-radius:6px;font-size:12px;color:#0B2142;line-height:1.6"><b>${esc(line)}</b></div>`;
      i++; continue;
    }

    // 3. Auto Subheading: ছোট লাইন যার শেষে ":" আছে
    if (line.endsWith(':') && line.length <= 65 && !/^[০-৯0-9]+[\.\)]/.test(line)) {
      html += `<div style="margin:12px 0 5px;font-size:13.5px;font-weight:800;color:#0B2142;border-bottom:1.5px solid #E2E8F0;padding-bottom:3px">${esc(line.slice(0, -1))}</div>`;
      i++; continue;
    }

    // 4. Auto Numbered / Bullet Point
    if (/^([০-৯0-9]+[\.\)]|[-•*])\s*/.test(line)) {
      const colonIdx = line.indexOf(':');
      if (colonIdx > 0 && colonIdx < 36) {
        html += `<div style="margin:5px 0;padding-left:6px;font-size:12.5px;line-height:1.65;color:#1E293B"><b style="color:${accentColor}">${esc(line.slice(0, colonIdx + 1))}</b> ${esc(line.slice(colonIdx + 1).trim())}</div>`;
      } else {
        html += `<div style="margin:5px 0;padding-left:6px;font-size:12.5px;line-height:1.65;color:#1E293B">${esc(line)}</div>`;
      }
      i++; continue;
    }

    // 5. Normal Paragraph
    html += `<p style="margin:7px 0;font-size:12.8px;line-height:1.72;color:#1E293B;text-align:justify">${esc(line)}</p>`;
    i++;
  }
  return html || '<p style="color:#94A3B8;text-align:center">বডি লিখলেই এখানে অটোমেটিক সাজানো নোটিশ দেখা যাবে।</p>';
}

window.ntcToggleSig = function (k, on) {
  const s = new Set((_NTC.sigKeys || []).map(String));
  if (on) s.add(String(k)); else s.delete(String(k));
  _NTC.sigKeys = Array.from(s);
  ntcRenderForm();
  ntcRenderPreview();
};

window.ntcMountStudio = function (hostId) {
  const host = $(hostId || 'doc-main');
  if (!host) return;
  if (!_NTC.sigKeys.length && (_DOC.sigs || []).length) _NTC.sigKeys = _DOC.sigs.slice(0, 2).map(s => s.id);

  host.innerHTML = `
    <div class="grid-2" style="align-items:start">
      <div class="card-3d stack" id="ntc-form"></div>
      <div class="card-3d stack">
        <div class="row-between">
          <span style="font-size:12px;font-weight:800;color:#6DD400">AUTO-DESIGNED NOTICE PREVIEW</span>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            <button id="ntc-pub-btn" onclick="ntcPublishLive()" class="btn btn-green bn">📢 পোর্টালে পাবলিশ</button>
            <button onclick="ntcExport('png')" class="btn btn-royal bn">⬇️ HD ছবি</button>
            <button onclick="ntcExport('pdf')" class="btn btn-green bn">📄 PDF</button>
            <button onclick="docPrintSheet('ntc-sheet', _NTC.subject, false)" class="btn btn-ghost bn">🖨️ প্রিন্ট</button>
          </div>
        </div>
        <div id="ntc-stage" style="width:100%;overflow:hidden;display:flex;justify-content:center;padding:8px;background:#E2E8F0;border-radius:10px"></div>
      </div>
    </div>`;
  ntcRenderForm();
  ntcRenderPreview();
};
window.ntcRenderForm = function () {
  const box = $('ntc-form'); if (!box) return;
  const orgOpts = ['HBAYEF', 'HBAYEF_EC', 'TALENTOVA', 'GENIUS X', 'NB EXCELSTAR PLATFORM']
    .map(k => `<option value="${k}" ${_NTC.org === k ? 'selected' : ''}>${k}</option>`).join('');

  box.innerHTML = `
    <div>
      <label class="bn" style="font-size:11.5px;color:#A6F456;font-weight:700;display:block;margin-bottom:5px">১. ডিজাইন স্টাইল (সবকিছু অটো সাজবে)</label>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">
        <button type="button" onclick="_NTC.style='classic';ntcRenderForm();ntcRenderPreview()" class="btn ${_NTC.style === 'classic' ? 'btn-green' : 'btn-royal'} bn" style="font-size:11.5px">🏛️ ক্লাসিক</button>
        <button type="button" onclick="_NTC.style='corporate';ntcRenderForm();ntcRenderPreview()" class="btn ${_NTC.style === 'corporate' ? 'btn-green' : 'btn-royal'} bn" style="font-size:11.5px">💼 কর্পোরেট</button>
        <button type="button" onclick="_NTC.style='circular';ntcRenderForm();ntcRenderPreview()" class="btn ${_NTC.style === 'circular' ? 'btn-green' : 'btn-royal'} bn" style="font-size:11.5px">📋 সার্কুলার</button>
      </div>
    </div>

    <div class="grid-2">
      <div>
        <label class="bn" style="font-size:11px;color:#CBD5E1;font-weight:700">সংস্থা (লোগো অটো)</label>
        <select class="inp" onchange="_NTC.org=this.value;ntcRenderPreview()">${orgOpts}</select>
      </div>
      <div>
        <label class="bn" style="font-size:11px;color:#CBD5E1;font-weight:700">অটো স্মারক ও তারিখ</label>
        <div class="inp" style="font-size:11px;color:#6DD400;font-family:monospace;padding:10px;opacity:.9">${esc(_ntcAutoSerial())}</div>
      </div>
    </div>

    <div>
      <label class="bn" style="font-size:12px;color:#6DD400;font-weight:800">২. বিষয় (Subject) *</label>
      <input class="inp bn" placeholder="এখানে শুধু নোটিশের বিষয় লিখুন..." value="${esc(_NTC.subject)}" oninput="_NTC.subject=this.value;ntcRenderPreview()" />
    </div>

    <div>
      <label class="bn" style="font-size:12px;color:#6DD400;font-weight:800">৩. মূল বিবরণ (Body) *</label>
      <textarea rows="9" class="inp bn" placeholder="সাধারণভাবে পুরো নোটিশ লিখুন...\n• টেবিল চাইলে লিখুন: তারিখ | কার্যক্রম\n• পয়েন্ট চাইলে লিখুন: ১. শিরোনাম: বিবরণ" oninput="_NTC.body=this.value;ntcRenderPreview()">${esc(_NTC.body)}</textarea>
      <div class="bn" style="font-size:10.5px;color:#94A3B8;margin-top:4px">টিপস: লাইনে <b>|</b> দিলে অটো টেবিল, <b>১.</b> দিলে পয়েন্ট লিস্ট এবং <b>বিঃদ্রঃ</b> লিখলে হাইলাইট বক্স হবে!</div>
    </div>

    ${docBuildSigSelectorHtml(_NTC.sigKeys, 'ntcToggleSig', 'ntcRenderForm')}`;
};

window.ntcRenderPreview = function () {
  const st = $('ntc-stage'); if (!st) return;
  const org1 = _docOrgInfo(_NTC.org), orgMain = _docOrgInfo('HBAYEF');
  const dateBn = _ntcAutoDateBn(), serial = _ntcAutoSerial();
  const sigBlock = _docRenderSigsFooter(_NTC.sigKeys, false);
  const orgTitle = org1.key === 'HBAYEF_EC' ? 'নির্বাচন কমিশনার কার্যালয় • HBAYEF' : (org1.key === 'HBAYEF' ? 'হৃদয় বড়ুয়া আকাশ ইয়ুথ অ্যান্ড এডুকেশন ফাউন্ডেশন' : `${org1.name} • HBAYEF`);
  let inner = '';

  if (_NTC.style === 'classic') {
    const bodyHtml = _ntcSmartBodyHtml(_NTC.body, '#0B2142');
    inner = `<div id="ntc-sheet" class="bn" style="width:620px;min-width:620px;min-height:870px;background:#FFFEFA;color:#0B2142;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif;padding:18px;box-sizing:border-box">
      <div style="border:2.5px solid #0B2142;padding:5px;min-height:834px;box-sizing:border-box">
        <div style="border:1.2px solid #B5945B;padding:20px 26px;min-height:820px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between">
          <div>
            <div style="text-align:center">
              ${org1.logoUrl ? `<img src="${esc(org1.logoUrl)}" crossorigin="anonymous" style="width:64px;height:64px;object-fit:contain;margin-bottom:4px">` : ''}
              <div style="font-size:15.5px;font-weight:800;letter-spacing:.5px;color:#0B2142;font-family:'Plus Jakarta Sans',sans-serif">HRIDOY BARUA AKASH YOUTH &amp; EDUCATION FOUNDATION</div>
              <div style="font-size:11.5px;font-weight:700;color:#2E7D32">${esc(orgTitle)}</div>
              <div style="background:#0B2142;color:#FFFFFF;padding:8px 14px;margin:9px 0 8px;border-radius:3px;border-bottom:3px solid #B5945B">
                <div style="font-size:10px;letter-spacing:1.6px;color:#E2C686;font-weight:800">OFFICIAL NOTICE</div>
                <div style="font-size:18px;font-weight:800;margin-top:1px">${esc(_NTC.subject || 'অফিশিয়াল বিজ্ঞপ্তি')}</div>
              </div>
              <div style="display:flex;justify-content:space-between;font-size:10.5px;color:#475569;border-bottom:1px solid #D5C7A3;padding-bottom:6px;margin-bottom:10px">
                <span>স্মারক নং: <b style="color:#0B2142;font-family:monospace">${esc(serial)}</b></span>
                <span>তারিখ: <b style="color:#0B2142">${esc(dateBn)}</b></span>
              </div>
            </div>
            <div>${bodyHtml}</div>
          </div>
          <div style="margin-top:20px">
            ${sigBlock ? `<div style="margin-bottom:12px">${sigBlock}</div>` : ''}
            <div style="border-top:1px solid #D5C7A3;padding-top:6px;text-align:center;font-size:9.5px;color:#64748B">Chittagong, Bangladesh • Email: hridoybaruaakashyoutheducation@gmail.com</div>
          </div>
        </div>
      </div>
    </div>`;
  } else if (_NTC.style === 'corporate') {
    const bodyHtml = _ntcSmartBodyHtml(_NTC.body, '#0E4D92');
    inner = `<div id="ntc-sheet" class="bn" style="width:620px;min-width:620px;min-height:870px;background:#FFFFFF;color:#0B2142;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif;border-top:8px solid #0B2A5B;border-bottom:6px solid #4FA300;padding:22px 30px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;border-bottom:2px solid #0B2A5B;padding-bottom:12px">
          <div style="display:flex;align-items:center;gap:12px">
            ${orgMain.logoUrl ? `<img src="${esc(orgMain.logoUrl)}" crossorigin="anonymous" style="width:58px;height:58px;object-fit:contain">` : ''}
            <div>
              <div style="font-size:17px;font-weight:900;color:#0B2A5B;font-family:'Plus Jakarta Sans',sans-serif;line-height:1.15">HRIDOY BARUA AKASH</div>
              <div style="font-size:11px;font-weight:800;color:#2E7D32;font-family:'Plus Jakarta Sans',sans-serif">YOUTH &amp; EDUCATION FOUNDATION (HBAYEF)</div>
              <div style="font-size:9.5px;color:#64748B">Chittagong, Bangladesh | hridoybaruaakashyoutheducation@gmail.com</div>
            </div>
          </div>
          ${org1.logoUrl && org1.key !== 'HBAYEF' ? `<img src="${esc(org1.logoUrl)}" crossorigin="anonymous" style="width:54px;height:54px;object-fit:contain">` : ''}
        </div>
        <div style="display:flex;justify-content:space-between;font-size:10.5px;color:#475569;margin:10px 0 12px">
          <span>Ref: <b style="color:#00388C;font-family:monospace">${esc(serial)}</b></span>
          <span>তারিখ: <b style="color:#0B2142">${esc(dateBn)}</b></span>
        </div>
        <div style="background:linear-gradient(115deg,#081D42,#0E3A7A);color:#FFFFFF;padding:11px 16px;border-radius:7px;border-left:5px solid #4FA300;margin-bottom:14px">
          <div style="font-size:10px;color:#A6F456;font-weight:800;letter-spacing:1px">অফিশিয়াল বিজ্ঞপ্তি • ${esc(org1.name)}</div>
          <div style="font-size:17.5px;font-weight:800;margin-top:2px">${esc(_NTC.subject || 'অফিশিয়াল বিজ্ঞপ্তি')}</div>
        </div>
        <div>${bodyHtml}</div>
      </div>
      <div style="margin-top:22px">
        ${sigBlock ? `<div style="margin-bottom:12px">${sigBlock}</div>` : ''}
        <div style="border-top:1.5px solid #E2E8F0;padding-top:7px;text-align:center;font-size:10px;color:#475569"><b>কেন্দ্রীয় প্রশাসন</b> • Hridoy Barua Akash Youth &amp; Education Foundation (HBAYEF)</div>
      </div>
    </div>`;
  } else {
    const bodyHtml = _ntcSmartBodyHtml(_NTC.body, '#2E7D32');
    inner = `<div id="ntc-sheet" class="bn" style="width:620px;min-width:620px;min-height:870px;background:#FFFFFF;color:#0B2142;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden">
      <div style="height:18px;background:linear-gradient(115deg,#0B2A5B 0%,#0B2A5B 52%,#4FA300 52%,#4FA300 100%)"></div>
      <div style="padding:18px 34px;flex:1;display:flex;flex-direction:column;justify-content:space-between">
        <div>
          <div style="text-align:center">
            ${org1.logoUrl ? `<img src="${esc(org1.logoUrl)}" crossorigin="anonymous" style="width:76px;height:76px;object-fit:contain;margin-bottom:5px">` : ''}
            <div style="font-size:16.5px;font-weight:900;color:#0B2A5B;font-family:'Plus Jakarta Sans',sans-serif">HRIDOY BARUA AKASH YOUTH &amp; EDUCATION FOUNDATION</div>
            <div style="display:inline-block;margin:5px 0;background:#4FA300;color:#FFF;padding:2px 14px;border-radius:99px;font-size:11px;font-weight:800">${esc(orgTitle)}</div>
            <div style="border-top:2px solid #0B2A5B;border-bottom:2px solid #4FA300;height:3px;margin:8px 0 10px"></div>
            <div style="display:flex;justify-content:space-between;font-size:10.5px;color:#475569;margin-bottom:10px">
              <span>স্মারক: <b style="font-family:monospace;color:#0B2A5B">${esc(serial)}</b></span>
              <span>তারিখ: <b>${esc(dateBn)}</b></span>
            </div>
            <div style="display:inline-block;background:#0B2A5B;color:#FFF;padding:6px 20px;border-radius:8px;font-size:16px;font-weight:800;margin-bottom:12px">${esc(_NTC.subject || 'অফিশিয়াল নির্দেশনা')}</div>
          </div>
          <div>${bodyHtml}</div>
        </div>
        <div style="margin-top:22px">${sigBlock}</div>
      </div>
      <div style="height:18px;background:linear-gradient(115deg,#0B2A5B 0%,#0B2A5B 36%,#4FA300 36%,#4FA300 100%)"></div>
    </div>`;
  }

  // Mobile-fit responsive wrapper (পুরো নোটিশ এক নজরে দেখাবে, ডানপাশে কাটবে না)
  const avail = Math.max(260, st.clientWidth - 16);
  const sc = Math.min(1, avail / 620);
  st.innerHTML = `<div style="width:${Math.round(620 * sc)}px;height:${Math.round(870 * sc)}px;overflow:hidden;position:relative"><div style="transform:scale(${sc});transform-origin:top left;width:620px">${inner}</div></div>`;
};

async function _ntcCaptureSafe(scale = 2.5) {
  const src = $('ntc-sheet');
  if (!src) throw new Error('নোটিশ প্রিভিউ প্রস্তুত নয়।');
  const hold = document.createElement('div');
  hold.style.cssText = 'position:fixed;left:-9999px;top:0;background:#FFFFFF;width:620px';
  const clone = src.cloneNode(true);
  clone.style.transform = 'none';
  hold.appendChild(clone);
  document.body.appendChild(hold);
  try {
    return await html2canvas(clone, { scale, useCORS: true, allowTaint: false, backgroundColor: '#FFFFFF', logging: false });
  } finally { hold.remove(); }
}

window.ntcExport = async function (fmt) {
  try {
    hbToast(fmt === 'pdf' ? 'ক্রিস্প সাদা PDF তৈরি হচ্ছে...' : 'HD ছবি তৈরি হচ্ছে...');
    const c = await _ntcCaptureSafe(fmt === 'pdf' ? 2.2 : 2.8);
    const fname = `HBAYEF_Notice_${Date.now()}`;
    if (fmt === 'pdf') {
      await _docEnsureScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', () => !!window.jspdf?.jsPDF);
      const pdf = new window.jspdf.jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pw = pdf.internal.pageSize.getWidth(), ph = pdf.internal.pageSize.getHeight();
      const ratio = Math.min((pw - 8) / c.width, (ph - 8) / c.height);
      const w = c.width * ratio, h = c.height * ratio;
      pdf.setFillColor(255, 255, 255); pdf.rect(0, 0, pw, ph, 'F');
      pdf.addImage(c.toDataURL('image/png', 1.0), 'PNG', (pw - w) / 2, (ph - h) / 2, w, h, undefined, 'FAST');
      pdf.save(fname + '.pdf');
      hbToast('PDF ডাউনলোড সম্পন্ন!', 'success');
    } else {
      const a = document.createElement('a');
      a.download = fname + '.png';
      a.href = c.toDataURL('image/png', 1.0);
      a.click();
      hbToast('HD ছবি ডাউনলোড সম্পন্ন!', 'success');
    }
  } catch (e) {
    hbToast('এক্সপোর্ট ব্যর্থ: ' + e.message, 'error');
  }
};

window.ntcPublishLive = async function () {
  const title = (_NTC.subject || '').trim();
  const content = (_NTC.body || '').trim();
  if (!title || !content) return hbToast('বিষয় এবং মূল বিবরণ লিখুন।', 'error');
  if (!confirm('এই নোটিশটি সরাসরি পোর্টালের নোটিশ বোর্ডে পাবলিশ করবেন?')) return;

  const btn = $('ntc-pub-btn');
  if (btn) { btn.disabled = true; btn.textContent = 'পাবলিশ হচ্ছে...'; }

  try {
    let imageUrl = null;
    try {
      const c = await _ntcCaptureSafe(2);
      const blob = await new Promise(res => c.toBlob(res, 'image/jpeg', 0.88));
      if (blob && typeof hbUpload === 'function') {
        const file = new File([blob], `notice_${Date.now()}.jpg`, { type: 'image/jpeg' });
        // Correct core.js signature: hbUpload(bucket, file, prefix)
        imageUrl = await hbUpload('org-logos', file, 'notice');
      }
    } catch (_) { imageUrl = null; }

    const fullRow = { title, content, image_url: imageUrl, category: _NTC.style, organization: _NTC.org };
    let res = await sb.from('notices').insert(fullRow);
    if (res.error) res = await sb.from('notices').insert({ title, content });
    if (res.error) throw res.error;

    if (typeof loadAllAdminData === 'function') { try { await loadAllAdminData(); } catch (_) {} }
    hbToast(imageUrl ? 'ছবি-সহ নোটিশ সফলভাবে পাবলিশ হয়েছে!' : 'নোটিশ সফলভাবে পাবলিশ হয়েছে!', 'success');
  } catch (e) {
    hbToast('পাবলিশ ব্যর্থ: ' + (e?.message || e), 'error');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = '📢 পোর্টালে পাবলিশ'; }
  }
};
