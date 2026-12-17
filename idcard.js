/* HBAYEF Foundation OS — International Corporate Executive Landscape ID Card (idcard.js) */
function _idInjectExecutiveCSS() {
  if (document.getElementById('hb-exec-id-css')) return;
  const st = document.createElement('style');
  st.id = 'hb-exec-id-css';
  st.textContent = `
    .card-3d-stage{width:min(100%,600px)!important;max-width:600px!important;height:auto!important;aspect-ratio:640/404!important;margin:0 auto!important;perspective:1600px!important;cursor:pointer}
    .card-3d-flipper{width:100%!important;height:100%!important;position:relative;transform-style:preserve-3d;transition:transform .72s cubic-bezier(.22,.61,.36,1)}
    .card-3d-flipper.flipped{transform:rotateY(180deg)}
    .card-face{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:14px;overflow:hidden;box-shadow:0 18px 42px rgba(2,12,34,.48)}
    .card-face-back{transform:rotateY(180deg)}
    .hb-ex-card{width:100%;height:100%;background:#FFFFFF;color:#0B1C3A;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;display:flex;flex-direction:column;justify-content:space-between;border:1px solid #CBD5E1;border-radius:14px;overflow:hidden;box-sizing:border-box;text-align:left}
    .hb-ex-exp{width:640px!important;height:404px!important;min-width:640px!important;max-width:640px!important}
    .hb-ex-hdr{background:linear-gradient(108deg,#061838 0%,#00388C 78%,#0A47A6 100%);color:#FFF;padding:10px 18px;display:flex;align-items:center;justify-content:space-between;gap:10px;border-bottom:3px solid #4FA300;position:relative}
    .hb-ex-hdr::after{content:'';position:absolute;left:0;right:0;bottom:-3px;height:3px;background:linear-gradient(90deg,#4FA300 0%,#4FA300 68%,#C8A24A 68%,#C8A24A 100%)}
    .hb-ex-logo{width:38px;height:38px;border-radius:8px;background:#FFF;padding:3px;object-fit:contain;box-shadow:0 2px 6px rgba(0,0,0,.22);flex-shrink:0}
    .hb-ex-body{flex:1;display:flex;align-items:stretch;gap:16px;padding:14px 18px 10px;background:radial-gradient(circle at 96% 10%,rgba(0,56,140,.04),transparent 42%),#FFF}
    .hb-ex-left{width:132px;flex-shrink:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:7px}
    .hb-ex-photo{width:124px;height:148px;border-radius:10px;border:2px solid #00388C;outline:1px solid #C8A24A;outline-offset:2px;background:#071A3E;overflow:hidden;box-shadow:0 6px 16px rgba(6,24,56,.16)}
    .hb-ex-photo img{width:100%;height:100%;object-fit:cover;object-position:top center;display:block}
    .hb-ex-idpill{width:100%;text-align:center;background:#061838;color:#FFF;font-family:monospace;font-size:11px;font-weight:800;letter-spacing:.7px;padding:5px 6px;border-radius:6px;border-left:3px solid #4FA300;border-right:3px solid #C8A24A}
    .hb-ex-right{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:space-between}
    .hb-ex-desig{margin-top:6px;padding:5px 10px;background:#F1F5FB;border-left:3.5px solid #4FA300;border-radius:4px;font-size:12.5px;font-weight:800;color:#061838;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .hb-ex-meta{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;padding:7px 0;border-top:1px solid #E2E8F0;border-bottom:1px solid #E2E8F0}
    .hb-ex-kv small{display:block;font-size:8.5px;font-weight:700;letter-spacing:.6px;color:#64748B;text-transform:uppercase}
    .hb-ex-kv strong{font-size:12px;font-weight:800;color:#061838}
    .hb-ex-sigrow{display:flex;align-items:flex-end;justify-content:space-between;gap:8px;margin-top:6px}
    .hb-ex-sigbox{text-align:center;min-width:138px}
    .hb-ex-sigbox img{max-height:28px;max-width:128px;object-fit:contain;display:block;margin:0 auto 2px;mix-blend-mode:multiply}
    .hb-ex-sigline{border-top:1px solid #061838;padding-top:2px;font-size:9px;font-weight:800;color:#061838}
    .hb-ex-foot{background:#061838;color:#E2E8F0;padding:6px 18px;display:flex;align-items:center;justify-content:space-between;font-size:9px;font-weight:700;letter-spacing:.7px;border-top:1.5px solid #C8A24A}
    .hb-ex-backgrid{flex:1;display:grid;grid-template-columns:1.55fr 1fr;gap:16px;padding:14px 18px 8px;align-items:center}
    .hb-ex-row{display:flex;justify-content:space-between;align-items:baseline;gap:8px;padding:6px 0;border-bottom:1px solid #E2E8F0;font-size:11.5px}
    .hb-ex-row span{color:#64748B;font-weight:700;font-size:10px;text-transform:uppercase;letter-spacing:.4px;white-space:nowrap}
    .hb-ex-row strong{color:#061838;font-weight:800;text-align:right;word-break:break-word}
    .hb-ex-qrbox{background:#F8FAFC;border:1px solid #CBD5E1;border-top:3px solid #00388C;border-radius:10px;padding:10px 8px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center}
    .hb-ex-qrframe{width:96px;height:96px;background:#FFF;padding:5px;border:1px solid #CBD5E1;border-radius:8px;display:flex;align-items:center;justify-content:center}
    .hb-ex-qrframe img,.hb-ex-qrframe canvas{width:100%!important;height:100%!important;display:block}
    .hb-ex-notice{margin:0 18px 9px;padding:6px 10px;background:#F8FAFC;border:1px solid #E2E8F0;border-left:3px solid #00388C;border-radius:6px;font-size:9px;color:#475569;line-height:1.45}
    @media(max-width:560px){
      .card-3d-stage .hb-ex-hdr{padding:7px 11px}.card-3d-stage .hb-ex-logo{width:28px;height:28px}
      .card-3d-stage .hb-ex-body{gap:10px;padding:9px 11px 6px}.card-3d-stage .hb-ex-left{width:90px}
      .card-3d-stage .hb-ex-photo{width:84px;height:100px}.card-3d-stage .hb-ex-idpill{font-size:9px;padding:3px}
      .card-3d-stage .hb-ex-desig{font-size:10px;padding:3px 7px}.card-3d-stage .hb-ex-kv strong{font-size:10px}
      .card-3d-stage .hb-ex-sigbox{min-width:95px}.card-3d-stage .hb-ex-sigbox img{max-height:20px}
      .card-3d-stage .hb-ex-backgrid{gap:10px;padding:9px 11px 5px}.card-3d-stage .hb-ex-row{padding:4px 0;font-size:9.5px}
      .card-3d-stage .hb-ex-qrframe{width:68px;height:68px;padding:3px}.card-3d-stage .hb-ex-notice{margin:0 11px 6px;font-size:7.5px;padding:4px 7px}
      .card-3d-stage .hb-ex-foot{padding:4px 11px;font-size:7.5px}
    }`;
  document.head.appendChild(st);
}

function _idExtractSig(data) {
  const direct = data?.signature || data?.ceo_signature || data?.portal_signature;
  if (direct && (direct.signature_url || direct.image_url)) {
    return { url: direct.signature_url || direct.image_url, title: direct.signer_title || 'Founder Chairman & CEO' };
  }
  const pool = data?.vault_signatures || window.A_VAULT_SIGS || [];
  const arr = Array.isArray(pool) ? pool : Object.values(pool || {});
  const found = arr.find(s => ['CERT_SIG_1', 'CERT_CEO_SIG', 'EL_CEO_SIG'].includes(s?.id || s?.sig_key || s?.slot_key)) || arr[0];
  if (found && (found.signature_url || found.image_url)) {
    return { url: found.signature_url || found.image_url, title: found.signer_title || 'Founder Chairman & CEO' };
  }
  if (window.A_SIG?.signature_url) {
    return { url: window.A_SIG.signature_url, title: window.A_SIG.signer_title || 'Founder Chairman & CEO' };
  }
  return { url: '', title: 'Founder Chairman & CEO' };
}

function _idResolveLogo(data) {
  const orgs = data?.organizations || window.A_ORGLIST || [];
  const main = orgs.find(o => o.org_key === 'HBAYEF') || orgs[0] || {};
  if (main.logo_url) return main.logo_url;
  const domLogo = document.querySelector('.hb-dynamic-logo');
  return domLogo?.src || '';
}
window.hbBuildIDCard = function(data, qp = 'lv') {
  _idInjectExecutiveCSS();
  const m = data?.member || data || {};
  const ds = data?.designations || [];
  const prim = ds.find(d => d.is_primary) || ds[0];
  const desig = prim ? (prim.title_full || prim.title || 'Board Member') : 'Executive Board Member';
  const wings = [...new Set(ds.map(d => d.organization).filter(k => k && k !== 'HBAYEF'))].slice(0, 3);
  const logoUrl = _idResolveLogo(data);
  const sig = _idExtractSig(data);
  const isExp = qp === 'ex';
  const cls = `hb-ex-card${isExp ? ' hb-ex-exp' : ''}`;
  const statusTxt = String(m.status || 'ACTIVE').toUpperCase();
  const statusColor = statusTxt === 'ACTIVE' ? '#4FA300' : '#E10600';
  const loc = [m.district, m.division].filter(Boolean).join(', ') || 'Bangladesh';

  const front = `
    <div class="${cls}">
      <div class="hb-ex-hdr">
        <div style="display:flex;align-items:center;gap:10px;min-width:0">
          ${logoUrl ? `<img class="hb-ex-logo" src="${esc(logoUrl)}" crossorigin="anonymous" alt="HBAYEF" />` : ''}
          <div style="min-width:0">
            <div style="font-size:13px;font-weight:800;letter-spacing:.45px;line-height:1.15;color:#FFF">HRIDOY BARUA AKASH</div>
            <div style="font-size:10px;font-weight:700;color:#6DD400;letter-spacing:.25px">Youth &amp; Education Foundation</div>
          </div>
        </div>
        <div style="text-align:right;flex-shrink:0">
          <div style="font-size:8.5px;font-weight:800;letter-spacing:.9px;color:#F8FAFC;background:rgba(255,255,255,.12);border:1px solid rgba(200,162,74,.65);padding:3px 9px;border-radius:99px">BOARD EXECUTIVE ID</div>
        </div>
      </div>

      <div class="hb-ex-body">
        <div class="hb-ex-left">
          <div class="hb-ex-photo">
            <img src="${esc(m.photo_url || '')}" crossorigin="anonymous" alt="${esc(m.full_name_en || 'Member')}" />
          </div>
          <div class="hb-ex-idpill">ID: ${esc(m.member_code || 'HBAYEF')}</div>
        </div>

        <div class="hb-ex-right">
          <div>
            <div style="font-size:18.5px;font-weight:800;color:#061838;line-height:1.15;letter-spacing:-.2px">${esc(m.full_name_en || '')}</div>
            ${m.full_name_bn ? `<div class="bn" style="font-size:13.5px;font-weight:700;color:#4FA300;margin-top:2px">${esc(m.full_name_bn)}</div>` : ''}
            <div class="hb-ex-desig">${esc(desig)}</div>
            ${wings.length ? `<div style="margin-top:5px;font-size:8.5px;font-weight:700;color:#475569;letter-spacing:.35px">${wings.map(w => esc(w)).join(' &nbsp;•&nbsp; ')}</div>` : ''}
          </div>

          <div class="hb-ex-meta">
            <div class="hb-ex-kv">
              <small>Blood Group</small>
              <strong style="color:#C8102E">${esc(m.blood_group || 'N/A')}</strong>
            </div>
            <div class="hb-ex-kv">
              <small>Joining Date</small>
              <strong>${esc(m.joining_date || '—')}</strong>
            </div>
          </div>

          <div class="hb-ex-sigrow">
            <div style="font-size:8.5px;color:#64748B;line-height:1.35">
              <div style="font-weight:800;color:#00388C">VERIFIED CREDENTIAL</div>
              <div>HBAYEF Central Board</div>
            </div>
            <div class="hb-ex-sigbox">
              ${sig.url ? `<img src="${esc(sig.url)}" crossorigin="anonymous" alt="Signature" />` : '<div style="height:22px"></div>'}
              <div class="hb-ex-sigline">${esc(sig.title)}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="hb-ex-foot">
        <span>HBAYEF OFFICIAL BOARD IDENTITY CARD</span>
        <span style="color:#6DD400">HBAYEF.ORG</span>
      </div>
    </div>`;

  const back = `
    <div class="${cls}">
      <div class="hb-ex-hdr">
        <div>
          <div style="font-size:12px;font-weight:800;letter-spacing:.7px;color:#FFF">OFFICIAL CARD INFORMATION</div>
          <div style="font-size:9.5px;color:#CBD5E1">Hridoy Barua Akash Youth &amp; Education Foundation</div>
        </div>
        <span style="font-size:9px;font-weight:800;color:#FFF;background:${statusColor};padding:3px 9px;border-radius:99px;letter-spacing:.6px">● ${esc(statusTxt)}</span>
      </div>

      <div class="hb-ex-backgrid">
        <div>
          <div class="hb-ex-row"><span>Member ID</span><strong style="font-family:monospace;color:#00388C">${esc(m.member_code || '—')}</strong></div>
          <div class="hb-ex-row"><span>Blood Group</span><strong style="color:#C8102E">${esc(m.blood_group || '—')}</strong></div>
          <div class="hb-ex-row"><span>Date of Birth</span><strong>${esc(m.dob || '—')}</strong></div>
          <div class="hb-ex-row"><span>Location</span><strong>${esc(loc)}</strong></div>
          <div class="hb-ex-row" style="border-bottom:none"><span>Email</span><strong style="font-size:10.5px">${esc(m.email || '—')}</strong></div>
        </div>

        <div class="hb-ex-qrbox">
          <div id="${qp}-qr" class="hb-ex-qrframe"></div>
          <div style="font-size:9px;font-weight:800;color:#061838;margin-top:6px;letter-spacing:.5px">SCAN TO VERIFY</div>
          <div style="font-size:8px;color:#64748B">Official Digital Registry</div>
        </div>
      </div>

      <div class="hb-ex-notice">
        <strong>Official Property of HBAYEF.</strong> This identity card certifies active membership under Hridoy Barua Akash Youth &amp; Education Foundation. Unauthorized alteration or misuse renders this credential invalid.
      </div>

      <div class="hb-ex-foot">
        <span>STATUS: <b style="color:${statusColor === '#4FA300' ? '#6DD400' : '#FCA5A5'}">${esc(statusTxt)}</b> &nbsp;•&nbsp; HBAYEF</span>
        <span style="color:#C8A24A">PRINT-READY EXECUTIVE EDITION</span>
      </div>
    </div>`;

  return { front, back };
};

window.hbDownloadID = async function(memberCode, fmt = 'png') {
  const fEl = document.querySelector('#exp-front .hb-ex-card');
  const bEl = document.querySelector('#exp-back .hb-ex-card');
  if (!fEl || !bEl || typeof html2canvas !== 'function') {
    return typeof hbToast === 'function' ? hbToast('আইডি কার্ড রেন্ডার প্রস্তুত নয়।', 'error') : alert('ID engine not ready');
  }
  const safeCode = String(memberCode || 'HBAYEF').replace(/[^a-zA-Z0-9_-]/g, '');
  if (typeof hbToast === 'function') hbToast('4K প্রিন্ট-রেডি এক্সিকিউটিভ আইডি কার্ড তৈরি হচ্ছে...');

  try {
    const opts = { scale: 4, useCORS: true, allowTaint: true, backgroundColor: '#FFFFFF', width: 640, height: 404 };
    let cF, cB;
    try {
      [cF, cB] = await Promise.all([html2canvas(fEl, opts), html2canvas(bEl, opts)]);
    } catch (_) {
      const fb = { ...opts, scale: 2.5 };
      [cF, cB] = await Promise.all([html2canvas(fEl, fb), html2canvas(bEl, fb)]);
    }

    if (fmt === 'pdf') {
      const jsPDF = window.jspdf?.jsPDF;
      if (!jsPDF) return hbToast('PDF ইঞ্জিন লোড হয়নি।', 'error');
      const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: [85.6, 54] });
      pdf.addImage(cF.toDataURL('image/png', 1.0), 'PNG', 0, 0, 85.6, 54, undefined, 'FAST');
      pdf.addPage([85.6, 54], 'landscape');
      pdf.addImage(cB.toDataURL('image/png', 1.0), 'PNG', 0, 0, 85.6, 54, undefined, 'FAST');
      pdf.save(`HBAYEF_Executive_ID_${safeCode}.pdf`);
      if (typeof hbToast === 'function') hbToast('প্রিন্ট-রেডি ডাবল-সাইড PDF ডাউনলোড হয়েছে!', 'success');
    } else {
      const pad = 70, gap = 60;
      const out = document.createElement('canvas');
      out.width = cF.width + pad * 2;
      out.height = cF.height + cB.height + pad * 2 + gap;
      const ctx = out.getContext('2d');
      ctx.fillStyle = '#F1F5F9';
      ctx.fillRect(0, 0, out.width, out.height);
      ctx.drawImage(cF, pad, pad);
      ctx.drawImage(cB, pad, pad + cF.height + gap);
      const a = document.createElement('a');
      a.download = `HBAYEF_Executive_ID_${safeCode}.png`;
      a.href = out.toDataURL('image/png', 1.0);
      a.click();
      if (typeof hbToast === 'function') hbToast('4K প্রিন্ট-রেডি ফ্রন্ট+ব্যাক PNG ডাউনলোড হয়েছে!', 'success');
    }
  } catch (err) {
    if (typeof hbToast === 'function') hbToast('এক্সপোর্ট ব্যর্থ: ' + err.message, 'error');
  }
};
