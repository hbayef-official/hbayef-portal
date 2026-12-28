/* HBAYEF Lightweight Classic Official Notice Studio v77 (Block 1 of 2) */
window._NTC = window._NTC || {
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
  const now = new Date(), y = now.getFullYear();
  const md = String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0');
  const tag = _NTC.org === 'HBAYEF_EC' ? 'EC' : (_NTC.org === 'HBAYEF' ? 'ADM' : _NTC.org.slice(0, 3).toUpperCase());
  return `HBAYEF/${tag}/${y}/${md}/01`;
}

function _ntcSmartBodyHtml(raw) {
  const lines = String(raw || '').split('\n');
  let html = '', i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i++; continue; }

    if (line.includes('|')) {
      const tbl = [];
      while (i < lines.length && lines[i].trim().includes('|')) {
        tbl.push(lines[i].trim().split('|').map(c => c.trim()));
        i++;
      }
      const cols = Math.max(...tbl.map(r => r.length));
      const isHd = tbl.length > 1 && /তারিখ|বিষয়|ধাপ|ক্রম|নম্বর|date|title|item|পদবী/i.test(tbl[0].join(' '));
      const head = isHd ? tbl.shift() : Array.from({ length: cols }, (_, k) => k === 0 ? 'তারিখ / বিষয়' : 'বিবরণ');
      html += `<table style="width:100%;border-collapse:collapse;margin:10px 0 12px;font-size:12px">
        <thead><tr style="background:#0B2142;color:#FFFFFF">${head.map(h => `<th style="padding:7px 10px;text-align:left;border:1px solid #0B2142;font-weight:700">${esc(h)}</th>`).join('')}</tr></thead>
        <tbody>${tbl.map((r, ri) => `<tr style="background:${ri % 2 ? '#FFFFFF' : '#F6F8FC'}">${head.map((_, ci) => `<td style="padding:7px 10px;border:1px solid #CBD5E1;color:#1E293B;${ci === 0 ? 'font-weight:700;color:#0B2142;width:34%' : ''}">${esc(r[ci] || '')}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>`;
      continue;
    }

    if (/^(বিঃদ্রঃ|বিশেষ নির্দেশনা|সূত্র|নোট|note)/i.test(line)) {
      html += `<div style="margin:10px 0;padding:9px 13px;background:#F1F6FE;border-left:4px solid #0B2142;border-radius:6px;font-size:12px;color:#0B2142;line-height:1.6"><b>${esc(line)}</b></div>`;
      i++; continue;
    }

    if (line.endsWith(':') && line.length <= 65 && !/^[০-৯0-9]+[\.\)]/.test(line)) {
      html += `<div style="margin:12px 0 5px;font-size:13.5px;font-weight:800;color:#0B2142;border-bottom:1.5px solid #E2E8F0;padding-bottom:3px">${esc(line.slice(0, -1))}</div>`;
      i++; continue;
    }

    if (/^([০-৯0-9]+[\.\)]|[-•*])\s*/.test(line)) {
      const ci = line.indexOf(':');
      html += (ci > 0 && ci < 36)
        ? `<div style="margin:5px 0;padding-left:6px;font-size:12.5px;line-height:1.65;color:#1E293B"><b style="color:#0B2142">${esc(line.slice(0, ci + 1))}</b> ${esc(line.slice(ci + 1).trim())}</div>`
        : `<div style="margin:5px 0;padding-left:6px;font-size:12.5px;line-height:1.65;color:#1E293B">${esc(line)}</div>`;
      i++; continue;
    }

    html += `<p style="margin:7px 0;font-size:12.8px;line-height:1.72;color:#1E293B;text-align:justify">${esc(line)}</p>`;
    i++;
  }
  return html || '<p style="color:#64748B;text-align:center">বডি লিখলেই এখানে অটো সাজানো নোটিশ দেখা যাবে।</p>';
}

window.ntcToggleSig = function (k, on) {
  const s = new Set((_NTC.sigKeys || []).map(String));
  if (on) s.add(String(k)); else s.delete(String(k));
  _NTC.sigKeys = Array.from(s);
  ntcRenderForm();
  ntcRenderPreview();
};

window.ntcMountStudio = function (hostId) {
  const host = $(hostId || 'doc-main'); if (!host) return;
  if (!_NTC.sigKeys.length && (_DOC.sigs || []).length) _NTC.sigKeys = _DOC.sigs.slice(0, 2).map(s => s.id);

  host.innerHTML = `
    <div class="grid-2" style="align-items:start">
      <div class="card-3d stack" id="ntc-form"></div>
      <div class="card-3d stack">
        <div class="row-between">
          <span style="font-size:12px;font-weight:800;color:#006A4E">CLASSIC OFFICIAL NOTICE PREVIEW</span>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            <button id="ntc-pub-btn" onclick="ntcPublishLive()" class="btn btn-green bn">📢 পাবলিশ</button>
            <button onclick="docPrintSheet('ntc-sheet', _NTC.subject || 'HBAYEF_Notice', false)" class="btn btn-royal bn">📄 PDF / প্রিন্ট</button>
            <button onclick="ntcExportPNG()" class="btn btn-ghost bn">⬇️ HD ছবি</button>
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
  const orgOpts = ['HBAYEF', 'HBAYEF_EC', 'TALENTOVA', 'GENIUS X', 'NB EXCELSTAR PLATFORM', 'BLDP']
    .map(k => `<option value="${k}" ${_NTC.org === k ? 'selected' : ''}>${k}</option>`).join('');

  box.innerHTML = `
    <div class="grid-2">
      <div>
        <label class="bn" style="font-size:11.5px;color:#061838;font-weight:800">সংস্থা (লোগো অটো)</label>
        <select class="inp" onchange="_NTC.org=this.value;ntcRenderForm();ntcRenderPreview()">${orgOpts}</select>
      </div>
      <div>
        <label class="bn" style="font-size:11.5px;color:#061838;font-weight:800">অটো স্মারক নং</label>
        <div class="inp" style="font-size:11.5px;color:#00388C;font-family:monospace;font-weight:800;padding:10px;background:#F8FAFC">${esc(_ntcAutoSerial())}</div>
      </div>
    </div>
    <div>
      <label class="bn" style="font-size:12px;color:#061838;font-weight:800">১. বিষয় (Subject) *</label>
      <input class="inp bn" placeholder="নোটিশের বিষয় লিখুন..." value="${esc(_NTC.subject)}" oninput="_NTC.subject=this.value;ntcRenderPreview()" />
    </div>
    <div>
      <label class="bn" style="font-size:12px;color:#061838;font-weight:800">২. মূল বিবরণ (Body) *</label>
      <textarea rows="9" class="inp bn" placeholder="নোটিশের বিস্তারিত লিখুন..." oninput="_NTC.body=this.value;ntcRenderPreview()">${esc(_NTC.body)}</textarea>
      <div class="bn" style="font-size:10.5px;color:#475569;margin-top:4px">টিপস: লাইনে <b>|</b> দিলে অটো টেবিল, <b>১.</b> দিলে পয়েন্ট লিস্ট এবং <b>বিঃদ্রঃ</b> লিখলে হাইলাইট বক্স হবে।</div>
    </div>
    ${docBuildSigSelectorHtml(_NTC.sigKeys, 'ntcToggleSig', 'ntcRenderForm')}`;
};
/* HBAYEF Lightweight Classic Official Notice Studio v77 — Preview, PNG & Live Publish (Block 2 of 2) */
window.ntcRenderPreview = function () {
  const st = $('ntc-stage'); if (!st) return;
  const org1 = _docOrgInfo(_NTC.org);
  const dateBn = _ntcAutoDateBn(), serial = _ntcAutoSerial();
  const sigBlock = _docRenderSigsFooter(_NTC.sigKeys, false);
  const orgTitle = org1.key === 'HBAYEF_EC'
    ? 'নির্বাচন কমিশনার কার্যালয় • HBAYEF'
    : (org1.key === 'HBAYEF' ? 'হৃদয় বড়ুয়া আকাশ ইয়ুথ অ্যান্ড এডুকেশন ফাউন্ডেশন' : `${org1.name} • HBAYEF`);

  const inner = `<div id="ntc-sheet" class="bn" style="width:620px;min-width:620px;min-height:870px;background:#FFFEFA;color:#0B2142;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif;padding:18px;box-sizing:border-box">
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
          <div>${_ntcSmartBodyHtml(_NTC.body)}</div>
        </div>
        <div style="margin-top:20px">
          ${sigBlock ? `<div style="margin-bottom:12px">${sigBlock}</div>` : ''}
          <div style="border-top:1px solid #D5C7A3;padding-top:6px;text-align:center;font-size:9.5px;color:#64748B">Chittagong, Bangladesh • Email: hridoybaruaakashyoutheducation@gmail.com</div>
        </div>
      </div>
    </div>
  </div>`;

  const avail = Math.max(260, st.clientWidth - 16);
  const sc = Math.min(1, avail / 620);
  st.innerHTML = `<div style="width:${Math.round(620 * sc)}px;height:${Math.round(870 * sc)}px;overflow:hidden;position:relative"><div style="transform:scale(${sc});transform-origin:top left;width:620px">${inner}</div></div>`;
};

async function _ntcCaptureSafe(scale = 2.2) {
  const src = $('ntc-sheet'); if (!src) throw new Error('নোটিশ প্রিভিউ প্রস্তুত নয়।');
  await _docEnsureScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js', () => typeof html2canvas === 'function');
  const hold = document.createElement('div');
  hold.style.cssText = 'position:fixed;left:-9999px;top:0;background:#FFFFFF;width:620px';
  const clone = src.cloneNode(true); clone.style.transform = 'none';
  hold.appendChild(clone); document.body.appendChild(hold);
  try {
    return await html2canvas(clone, { scale, useCORS: true, allowTaint: true, backgroundColor: '#FFFFFF', logging: false });
  } finally { hold.remove(); }
}

window.ntcExportPNG = async function () {
  try {
    hbToast('HD ছবি তৈরি হচ্ছে...');
    const c = await _ntcCaptureSafe(2.5);
    const a = document.createElement('a');
    a.download = `HBAYEF_Notice_${Date.now()}.png`;
    a.href = c.toDataURL('image/png', 1.0); a.click();
    hbToast('HD ছবি ডাউনলোড হয়েছে!', 'success');
  } catch (e) { hbToast('ডাউনলোড ব্যর্থ: ' + e.message, 'error'); }
};

window.ntcPublishLive = async function () {
  const title = (_NTC.subject || '').trim(), content = (_NTC.body || '').trim();
  if (!title || !content) return hbToast('বিষয় এবং মূল বিবরণ লিখুন।', 'error');
  if (!confirm('এই নোটিশটি সরাসরি পোর্টালের নোটিশ বোর্ডে পাবলিশ করবেন?')) return;

  const btn = $('ntc-pub-btn');
  if (btn) { btn.disabled = true; btn.textContent = 'পাবলিশ হচ্ছে...'; }
  try {
    let imageUrl = null;
    try {
      const c = await _ntcCaptureSafe(1.8);
      const blob = await new Promise(res => c.toBlob(res, 'image/jpeg', 0.85));
      if (blob && typeof hbUpload === 'function') {
        imageUrl = await hbUpload('org-logos', new File([blob], `notice_${Date.now()}.jpg`, { type: 'image/jpeg' }), 'notice');
      }
    } catch (_) { imageUrl = null; }

    let res = await sb.from('notices').insert({ title, content, image_url: imageUrl, category: 'classic', organization: _NTC.org });
    if (res.error) res = await sb.from('notices').insert({ title, content });
    if (res.error) throw res.error;

    if (typeof loadAllAdminData === 'function') { try { await loadAllAdminData(); } catch (_) {} }
    hbToast(imageUrl ? 'ছবি-সহ নোটিশ পাবলিশ হয়েছে!' : 'নোটিশ পাবলিশ হয়েছে!', 'success');
  } catch (e) {
    hbToast('পাবলিশ ব্যর্থ: ' + (e?.message || e), 'error');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = '📢 পাবলিশ'; }
  }
};
