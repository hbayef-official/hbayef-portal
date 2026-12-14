/* HBAYEF Premium Logo-Matched 3D Portrait ID Card Builder & PNG/PDF Exporter */
function hbResolveOrgs(des, orgs) {
  const mp = {};
  (orgs || []).forEach(o => { mp[o.org_key] = o; });
  const main = mp.HBAYEF || { org_key: 'HBAYEF', org_name: 'Hridoy Barua Akash Youth & Education Foundation', logo_url: null };
  const wk = [...new Set((des || []).map(d => d.organization).filter(k => k && k !== 'HBAYEF'))];
  return { main, wings: wk.map(k => mp[k] || { org_key: k, org_name: k, logo_url: null }) };
}

function hbBuildIDCard(data, qp) {
  const m = data.member, ds = data.designations || [], sig = data.signature || {};
  const { main, wings } = hbResolveOrgs(ds, data.organizations);

  const primaries = [...new Set(ds.filter(x => x.is_primary).map(x => x.title_full).filter(Boolean))];
  if (!primaries.length && ds.length) primaries.push(ds[0].title_full);
  const pSet = new Set(primaries);
  const secondary = [...new Set(ds.filter(x => !x.is_primary).map(x => x.short_code || x.title_full).filter(v => v && !pSet.has(v)))];

  const wingRow = wings.length ? `<div style="margin-top:6px;padding-top:5px;border-top:1px solid rgba(255,255,255,0.22);display:flex;justify-content:center;gap:4px;flex-wrap:wrap">${wings.map(w => `<span style="display:inline-flex;align-items:center;gap:3px;background:rgba(255,255,255,0.14);padding:2px 7px;border-radius:99px;border:1px solid rgba(109,212,0,0.6);font-size:8px;font-weight:700;color:#ECFCCB">${w.logo_url ? `<img src="${esc(w.logo_url)}" crossorigin="anonymous" style="width:13px;height:13px;border-radius:50%;object-fit:contain;background:#fff;padding:1px">` : ''}${esc(w.org_name)}</span>`).join('')}</div>` : '';

  const joinTxt = m.joining_date ? esc(m.joining_date) : '—';

  const front = `<div class="id-card-shell">
    <div style="height:5px;background:linear-gradient(90deg,#00388C 40%,#4FA300 40%,#4FA300 82%,#E10600 82%)"></div>
    <div style="background:linear-gradient(135deg,#00388C 0%,#071B3E 100%);padding:10px 12px;text-align:center;color:#fff;border-bottom:2.5px solid #4FA300">
      <div style="display:flex;align-items:center;justify-content:center;gap:8px">
        ${main.logo_url ? `<img src="${esc(main.logo_url)}" crossorigin="anonymous" style="width:38px;height:38px;border-radius:10px;object-fit:contain;background:#fff;padding:2px;border:1.5px solid #6DD400">` : ''}
        <div style="text-align:left;line-height:1.18">
          <div style="font-size:11px;font-weight:800;color:#fff;letter-spacing:0.3px">HRIDOY BARUA AKASH</div>
          <div style="font-size:9.5px;font-weight:700"><span style="color:#6DD400">Youth</span> <span style="color:#FF5252">&amp;</span> <span style="color:#6DD400">Education</span> Foundation</div>
        </div>
      </div>${wingRow}
    </div>
    <div style="flex:1;padding:12px 15px 10px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;text-align:center">
      <div style="width:100%">
        <div style="width:112px;height:126px;margin:0 auto;border-radius:14px;border:3px solid #00388C;box-shadow:0 0 0 2px #4FA300,0 8px 18px rgba(0,56,140,0.2);background:#F1F5F9;overflow:hidden;display:flex;align-items:center;justify-content:center">
          <img src="${esc(m.photo_url)}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:contain" alt="Photo">
        </div>
        <div style="margin-top:9px;font-size:15.5px;font-weight:800;color:#00388C;line-height:1.18">${esc(m.full_name_en)}</div>
        <div class="bn" style="font-size:13px;font-weight:700;color:#2E6B00;margin-top:1px">${esc(m.full_name_bn)}</div>
        <div style="display:inline-block;margin-top:5px;padding:2.5px 12px;border-radius:99px;background:#00388C;color:#fff;font-size:10px;font-family:monospace;font-weight:700;letter-spacing:0.6px">ID: ${esc(m.member_code)}</div>
        <div style="margin-top:7px;padding:7px 9px;border-radius:10px;background:#F8FAFC;border:1px solid #CBD5E1;border-left:3.5px solid #4FA300">
          <div style="font-size:11px;font-weight:800;color:#041026;line-height:1.25">${primaries.length ? primaries.map(esc).join(' • ') : 'Board Member'}</div>
          ${secondary.length ? `<div style="font-size:9.5px;font-weight:700;color:#00388C;margin-top:2px;line-height:1.2">${secondary.map(esc).join(' • ')}</div>` : ''}
        </div>
        <div style="margin-top:6px;display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:9.3px;background:#EFF6FF;border:1px solid #BFDBFE;border-radius:8px;padding:4px 8px;color:#041026">
          <span><b>Blood:</b> <b style="color:#E10600">${esc(m.blood_group)}</b></span>
          <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:192px"><b>Email:</b> ${esc(m.email)}</span>
        </div>
      </div>
      <div style="width:100%;padding-top:7px;border-top:1px solid #E2E8F0;display:flex;justify-content:space-between;align-items:flex-end;text-align:left">
        <div><div style="font-size:7.8px;color:#64748B;text-transform:uppercase;font-weight:700">Joining Date</div><div style="font-size:10px;font-weight:800;color:#00388C">${joinTxt}</div></div>
        <div style="text-align:center">${sig.signature_url ? `<img src="${esc(sig.signature_url)}" crossorigin="anonymous" style="height:28px;object-fit:contain;display:block;margin:0 auto;mix-blend-mode:multiply">` : '<div style="height:20px"></div>'}<div style="border-top:1px solid #475569;padding:2px 4px 0;font-size:8px;font-weight:700;color:#041026">${esc(sig.signer_title || 'Founder Chairman & CEO')}</div></div>
      </div>
    </div>
    <div style="background:#00388C;color:#fff;text-align:center;padding:6px;font-size:8.5px;letter-spacing:1.1px;font-weight:700;text-transform:uppercase">HBAYEF Official Board Identity Card</div>
  </div>`;

  const back = `<div class="id-card-shell">
    <div style="height:5px;background:linear-gradient(90deg,#00388C 40%,#4FA300 40%,#4FA300 82%,#E10600 82%)"></div>
    <div style="background:linear-gradient(135deg,#00388C 0%,#071B3E 100%);padding:11px 14px;text-align:center;color:#fff;border-bottom:2.5px solid #4FA300">
      <div style="font-size:11px;font-weight:800;letter-spacing:0.9px;color:#A6F456">OFFICIAL CARD INFORMATION</div>
      <div style="font-size:9px;color:#E2E8F0;margin-top:1px">Hridoy Barua Akash Youth &amp; Education Foundation</div>
    </div>
    <div style="flex:1;padding:13px 16px;display:flex;flex-direction:column;justify-content:space-between;align-items:center">
      <div style="width:100%;font-size:11px">
        <div style="display:flex;justify-content:space-between;border-bottom:1px solid #E2E8F0;padding:5.5px 0"><span style="color:#64748B;font-weight:600">Blood Group:</span><b style="color:#E10600;font-size:12px">${esc(m.blood_group)}</b></div>
        <div style="display:flex;justify-content:space-between;border-bottom:1px solid #E2E8F0;padding:5.5px 0"><span style="color:#64748B;font-weight:600">Date of Birth:</span><b>${esc(m.dob)}</b></div>
        <div style="display:flex;justify-content:space-between;border-bottom:1px solid #E2E8F0;padding:5.5px 0"><span style="color:#64748B;font-weight:600">Location:</span><b style="text-align:right">${esc(m.district)}, ${esc(m.division)}</b></div>
        <div style="display:flex;justify-content:space-between;border-bottom:1px solid #E2E8F0;padding:5.5px 0;gap:8px"><span style="color:#64748B;font-weight:600;flex-shrink:0">Email:</span><b style="font-size:9.8px;word-break:break-all;text-align:right">${esc(m.email)}</b></div>
      </div>
      <div style="text-align:center;margin:6px 0">
        <div style="padding:7px;background:#fff;border-radius:14px;border:2px solid #00388C;box-shadow:0 4px 14px rgba(0,56,140,0.14);display:inline-block"><div id="${qp}-qr"></div></div>
        <div style="font-size:9.5px;font-weight:800;color:#00388C;margin-top:5px">Scan QR Code for Member Card Info</div>
      </div>
      <div style="font-size:8.8px;color:#475569;text-align:center;background:#F8FAFC;padding:8px;border-radius:10px;border:1px solid #E2E8F0;line-height:1.35">
        Official property of <b>HBAYEF</b>. Unauthorized alteration renders this identity card invalid.
      </div>
    </div>
    <div style="background:#00388C;color:#fff;text-align:center;padding:6px;font-size:8.5px;letter-spacing:1.1px;font-weight:700;text-transform:uppercase">Status: ${esc(m.status)} • HBAYEF</div>
  </div>`;
  return { front, back };
}

async function hbDownloadID(memberCode, fmt) {
  hbToast(fmt.toUpperCase() + ' তৈরি হচ্ছে...');
  const f = await html2canvas(document.querySelector('#exp-front .id-card-shell'), { scale: 3, useCORS: true });
  const b = await html2canvas(document.querySelector('#exp-back .id-card-shell'), { scale: 3, useCORS: true });
  if (fmt === 'png') {
    [[f, 'FRONT'], [b, 'BACK']].forEach(([cv, s]) => {
      const a = document.createElement('a');
      a.href = cv.toDataURL('image/png');
      a.download = `HBAYEF_ID_${memberCode}_${s}.png`;
      a.click();
    });
  } else {
    const pdf = new window.jspdf.jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    pdf.setFontSize(13);
    pdf.text(`HBAYEF Digital Identity Card — ${memberCode}`, 105, 18, { align: 'center' });
    pdf.addImage(f.toDataURL('image/png'), 'PNG', 22, 30, 74, 120);
    pdf.addImage(b.toDataURL('image/png'), 'PNG', 114, 30, 74, 120);
    pdf.save(`HBAYEF_ID_${memberCode}.pdf`);
  }
  hbToast('ডাউনলোড সম্পন্ন হয়েছে!', 'success');
}
