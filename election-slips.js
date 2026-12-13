/* HBAYEF Election Hub — Reusable Official Slips, Printable A4 Documents & Helpers */
const EL_TYPE_LABEL = {
  central_election: 'HBAYEF Central Election',
  central_leadership: 'HBAYEF Central Leadership Election (4-Month Term)',
  award_poll: "Board Members' Choice Supreme Authority Leadership Award"
};

const EL_STATUS_BN = {
  upcoming: 'আসন্ন (Upcoming)',
  nomination_open: 'মনোনয়ন চলছে (Nomination Open)',
  voting_open: 'ভোটগ্রহণ চলছে (Voting Open)',
  voting_ended: 'ভোটগ্রহণ সমাপ্ত (Voting Ended)',
  published: 'ফলাফল প্রকাশিত (Published)'
};

function elPostLabel(electionType) {
  return electionType === 'central_leadership'
    ? 'Central Leadership Candidate'
    : 'Central Supreme Board';
}

function elOpenPrintModal(title, innerHTML, isA4 = false) {
  let mod = $('el-doc-modal');
  if (!mod) {
    mod = document.createElement('div');
    mod.id = 'el-doc-modal';
    mod.className = 'modal-backdrop hidden no-print-bg';
    document.body.appendChild(mod);
  }
  mod.innerHTML = `<div class="el-modal-shell" style="max-width:${isA4 ? '840px' : '740px'};width:100%;margin:auto;background:#071B20;border:1px solid #D4AF37;border-radius:18px;padding:16px;box-shadow:0 24px 60px rgba(0,0,0,.75)">
    <div class="row-between no-print" style="margin-bottom:12px">
      <b class="bn" style="color:#F5DC7B;font-size:15px">${esc(title)}</b>
      <div style="display:flex;gap:8px">
        <button onclick="elDownloadDocPNG('${esc(title).replace(/[^a-zA-Z0-9_-]/g, '_')}')" class="btn btn-royal" style="padding:6px 12px;font-size:12px">⬇️ PNG</button>
        <button onclick="window.print()" class="btn btn-green" style="padding:6px 12px;font-size:12px">🖨️ Print / Save PDF</button>
        <button onclick="$('el-doc-modal').classList.add('hidden')" class="btn btn-danger" style="padding:6px 10px;font-size:12px">✕</button>
      </div>
    </div>
    <div id="el-print-area" style="background:#fff;color:#0F172A;border-radius:10px;overflow:hidden">${innerHTML}</div>
  </div>`;
  mod.classList.remove('hidden');
}

async function elDownloadDocPNG(filePrefix) {
  const el = $('el-print-area');
  if (!el) return;
  hbToast('উচ্চমানের PNG তৈরি হচ্ছে...');
  const canvas = await html2canvas(el, { scale: 2.5, useCORS: true, backgroundColor: '#ffffff' });
  const a = document.createElement('a');
  a.href = canvas.toDataURL('image/png');
  a.download = `${filePrefix || 'HBAYEF_Document'}.png`;
  a.click();
  hbToast('PNG ডাউনলোড হয়েছে!', 'success');
}

/* 1. EC Pre-Symbol Approval Slip (প্রতীক ছাড়া অ্যাপ্রুভাল স্লিপ) */
function elShowPreSymbolSlip(nom, election, settings) {
  const logo = settings?.logo_url || HB_ORG_MAP['HBAYEF']?.logo_url || '';
  const ecSig = settings?.ec_sig_url || '';
  const html = `
    <div style="padding:28px;border:3px solid #065F46;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif;color:#0F172A;background:#fff">
      <div style="background:linear-gradient(135deg,#064E3B,#065F46);color:#fff;padding:16px 20px;border-bottom:4px solid #D4AF37;display:flex;align-items:center;gap:14px;border-radius:8px 8px 0 0">
        ${logo ? `<img src="${esc(logo)}" crossorigin="anonymous" style="width:62px;height:62px;object-fit:contain;background:#fff;border-radius:50%;padding:3px">` : ''}
        <div>
          <div style="font-size:18px;font-weight:800;color:#F5DC7B">HBAYEF নির্বাচন কমিশন</div>
          <div style="font-size:13px;font-weight:700">মনোনয়ন অনুমোদন স্লিপ (Pre-Symbol Approval Slip)</div>
          <div style="font-size:10.5px;color:#D1FAE5">স্বচ্ছতা • নিরপেক্ষতা • জবাবদিহিতা • EST. 2026</div>
        </div>
      </div>
      <div style="margin-top:18px;display:flex;flex-wrap:wrap;gap:18px;align-items:flex-start;justify-content:space-between;padding:16px;border:1.5px solid #065F46;border-radius:10px;background:#F8FAFC">
        <div style="flex:1;min-width:220px;font-size:13.5px;line-height:1.9">
          <div><b>নির্বাচন:</b> ${esc(election?.title || '')}</div>
          <div><b>প্রার্থীর নাম:</b> <span style="color:#065F46;font-weight:800">${esc(nom.full_name)}</span></div>
          <div><b>সদস্য কোড:</b> <span style="font-family:monospace;font-weight:700">${esc(nom.member_code)}</span></div>
          <div><b>প্রার্থী নং:</b> #${esc(nom.candidate_number || '—')}</div>
          <div><b>পদ / ক্যাটাগরি:</b> ${esc(elPostLabel(election?.election_type))}</div>
          <div><b>স্ট্যাটাস:</b> <span style="background:#D1FAE5;color:#065F46;padding:2px 10px;border-radius:99px;font-weight:800;font-size:12px">✔ অনুমোদিত (APPROVED)</span></div>
        </div>
        <div style="width:110px;height:130px;border:2.5px solid #065F46;border-radius:10px;overflow:hidden;background:#fff;display:flex;align-items:center;justify-content:center">
          ${nom.photo_url ? `<img src="${esc(nom.photo_url)}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:contain">` : '<span style="font-size:11px;color:#94A3B8">Photo</span>'}
        </div>
      </div>
      <div style="margin-top:16px;padding:14px;border:2px dashed #D4AF37;border-radius:10px;background:#FFFBEB;text-align:center">
        <div style="font-size:12px;color:#92400E;font-weight:700">নির্বাচনী প্রতীক (Election Symbol)</div>
        <div style="font-size:16px;font-weight:800;color:#B45309;margin-top:4px">প্রতীক বরাদ্দের অপেক্ষায় (Pending Symbol Allocation)</div>
      </div>
      <div style="margin-top:26px;display:flex;justify-content:space-between;align-items:flex-end">
        <div style="font-size:11.5px;color:#475569">ইস্যুর তারিখ: ${new Date().toLocaleDateString('bn-BD')}</div>
        <div style="text-align:center">
          ${ecSig ? `<img src="${esc(ecSig)}" crossorigin="anonymous" style="height:44px;object-fit:contain;mix-blend-mode:multiply;display:block;margin:0 auto">` : '<div style="height:36px"></div>'}
          <div style="border-top:1.5px solid #0F172A;padding-top:4px;font-size:12px;font-weight:800;min-width:170px">ইসির স্বাক্ষর (Election Commissioner)</div>
        </div>
      </div>
    </div>`;
  elOpenPrintModal(`Approval_Slip_${nom.member_code}`, html, false);
}

/* 2. Final A4 Candidate Promo Slip (প্রার্থী পরিচিতি স্লিপ — A4 210mm x 297mm) */
function elShowFinalPromoSlip(nom, election, settings) {
  const logo = settings?.logo_url || HB_ORG_MAP['HBAYEF']?.logo_url || '';
  const ceoSig = settings?.ceo_sig_url || '';
  const cecSig = settings?.cec_sig_url || '';
  const commits = Array.isArray(nom.commitments) ? nom.commitments.filter(Boolean) : [];
  const postLabel = elPostLabel(election?.election_type);
  const qrId = 'promo-qr-' + Date.now();

  const html = `
    <div class="a4-sheet" style="width:100%;max-width:794px;min-height:980px;margin:0 auto;padding:28px 32px;background:#fff;color:#0F172A;border:4px solid #064E3B;box-shadow:inset 0 0 0 3px #D4AF37;display:flex;flex-direction:column;justify-content:space-between;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif">
      <div>
        <div style="background:linear-gradient(135deg,#064E3B 0%,#047857 100%);color:#fff;padding:18px 22px;border-bottom:4px solid #D4AF37;border-radius:10px;display:flex;align-items:center;justify-content:space-between;gap:14px">
          <div style="display:flex;align-items:center;gap:14px">
            ${logo ? `<img src="${esc(logo)}" crossorigin="anonymous" style="width:68px;height:68px;object-fit:contain;background:#fff;border-radius:50%;padding:3px;border:2px solid #D4AF37">` : ''}
            <div>
              <div style="font-size:21px;font-weight:800;color:#F5DC7B;line-height:1.2">HBAYEF নির্বাচন কমিশন</div>
              <div style="font-size:12px;color:#ECFDF5">Hridoy Barua Akash Youth &amp; Education Foundation</div>
              <div style="font-size:10.5px;color:#A7F3D0;margin-top:2px">স্বচ্ছতা • নিরপেক্ষতা • জবাবদিহিতা</div>
            </div>
          </div>
          <div style="text-align:right">
            <div style="background:#D4AF37;color:#064E3B;font-weight:800;font-size:13px;padding:5px 14px;border-radius:99px;display:inline-block">প্রার্থী পরিচিতি স্লিপ</div>
            <div style="font-size:11px;color:#FEF08A;margin-top:5px">${esc(election?.title || '')}</div>
          </div>
        </div>

        <div style="margin-top:22px;display:flex;flex-wrap:wrap;gap:22px;align-items:center;padding:20px;border:2px solid #065F46;border-radius:14px;background:linear-gradient(180deg,#F0FDF4,#FFFFFF)">
          <div style="width:155px;height:185px;border:3.5px solid #064E3B;box-shadow:0 0 0 2px #D4AF37;border-radius:14px;overflow:hidden;background:#fff;display:flex;align-items:center;justify-content:center;flex-shrink:0">
            ${nom.photo_url ? `<img src="${esc(nom.photo_url)}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:contain">` : 'Photo'}
          </div>
          <div style="flex:1;min-width:240px;line-height:1.8">
            <div style="font-size:24px;font-weight:800;color:#064E3B;line-height:1.2">${esc(nom.full_name)}</div>
            <div style="margin-top:6px;font-size:14px"><b>প্রার্থী নং:</b> <span style="background:#064E3B;color:#F5DC7B;padding:2px 10px;border-radius:6px;font-weight:800">#${esc(nom.candidate_number || '—')}</span> &nbsp;|&nbsp; <b>সদস্য কোড:</b> <span style="font-family:monospace;font-weight:800">${esc(nom.member_code)}</span></div>
            <div style="font-size:14px;margin-top:4px"><b>পদবি / ক্যাটাগরি:</b> <span style="color:#047857;font-weight:800">${esc(postLabel)}</span></div>
            <div style="font-size:13.5px;margin-top:2px"><b>সংগঠন:</b> ${esc(nom.affiliated_org || 'HBAYEF')}</div>
            <div style="margin-top:12px;padding:10px 16px;border-radius:12px;background:#FFFBEB;border:2px solid #D4AF37;display:inline-flex;align-items:center;gap:12px">
              ${nom.symbol_image_url ? `<img src="${esc(nom.symbol_image_url)}" crossorigin="anonymous" style="width:42px;height:42px;object-fit:contain;mix-blend-mode:multiply">` : '<span style="font-size:26px">🏅</span>'}
              <div>
                <div style="font-size:10.5px;color:#92400E;font-weight:700">বরাদ্দকৃত প্রতীক (Election Symbol)</div>
                <div style="font-size:20px;font-weight:800;color:#064E3B;line-height:1.1">${esc(nom.symbol_name || 'নির্ধারিত')}</div>
              </div>
            </div>
          </div>
        </div>

        <div style="margin-top:20px;border:1.5px solid #065F46;border-radius:12px;overflow:hidden">
          <div style="background:#065F46;color:#F5DC7B;padding:8px 16px;font-weight:800;font-size:15px">📌 অঙ্গীকারসমূহ (Candidate Commitments)</div>
          <div style="padding:14px 18px;background:#fff">
            <ol style="padding-left:20px;font-size:14px;line-height:1.9;color:#1E293B">
              ${commits.length ? commits.map(c => `<li style="margin-bottom:6px">${esc(c)}</li>`).join('') : '<li>সংগঠনের স্বচ্ছতা, শৃঙ্খলা ও উন্নয়নে নিষ্ঠার সাথে দায়িত্ব পালন।</li>'}
            </ol>
          </div>
        </div>
      </div>

      <div style="margin-top:24px;padding-top:16px;border-top:2px solid #D4AF37;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:14px">
        <div style="text-align:center">
          <div style="padding:5px;border:2px solid #064E3B;border-radius:8px;display:inline-block;background:#fff"><div id="${qrId}"></div></div>
          <div style="font-size:9.5px;font-weight:700;color:#065F46;margin-top:3px">Scan to Verify</div>
        </div>
        <div style="text-align:center;min-width:170px">
          ${ceoSig ? `<img src="${esc(ceoSig)}" crossorigin="anonymous" style="height:44px;object-fit:contain;mix-blend-mode:multiply;display:block;margin:0 auto">` : '<div style="height:36px"></div>'}
          <div style="border-top:1.5px solid #0F172A;padding-top:4px;font-size:11.5px;font-weight:800">Founder Chairman &amp; CEO</div>
          <div style="font-size:10px;color:#475569">HBAYEF Foundation</div>
        </div>
        <div style="text-align:center;min-width:170px">
          ${cecSig ? `<img src="${esc(cecSig)}" crossorigin="anonymous" style="height:44px;object-fit:contain;mix-blend-mode:multiply;display:block;margin:0 auto">` : '<div style="height:36px"></div>'}
          <div style="border-top:1.5px solid #0F172A;padding-top:4px;font-size:11.5px;font-weight:800">Chief Election Commissioner</div>
          <div style="font-size:10px;color:#475569">HBAYEF Election Commission</div>
        </div>
      </div>
    </div>`;

  elOpenPrintModal(`Promo_Slip_A4_${nom.member_code}`, html, true);
  setTimeout(() => {
    const box = $(qrId);
    if (box) {
      box.innerHTML = '';
      const url = `${location.origin}${location.pathname.replace(/[^/]+$/, '')}election.html?profile=${encodeURIComponent(nom.member_code)}`;
      new QRCode(box, { text: url, width: 78, height: 78, colorDark: '#064E3B', colorLight: '#FFFFFF' });
    }
  }, 60);
}

/* 3. Official Notice Print/PNG View (Reusable for Public & Internal Notices) */
function elShowOfficialNotice(n, settings) {
  const logo = settings?.logo_url || HB_ORG_MAP['HBAYEF']?.logo_url || '';
  const sig = n.author_role === 'cec' ? settings?.cec_sig_url : (n.author_role === 'ec' ? settings?.ec_sig_url : settings?.ceo_sig_url);
  const roleTitle = n.author_role === 'cec' ? 'Chief Election Commissioner (CEC)' : (n.author_role === 'ec' ? 'Election Commissioner (EC)' : 'Founder Chairman & CEO');
  const html = `<div style="padding:28px;border:3px solid #064E3B;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif;background:#fff;color:#0F172A">
    <div style="display:flex;align-items:center;gap:14px;border-bottom:3px solid #D4AF37;padding-bottom:12px">
      ${logo ? `<img src="${esc(logo)}" crossorigin="anonymous" style="width:62px;height:62px;object-fit:contain;mix-blend-mode:multiply">` : ''}
      <div><div style="font-size:19px;font-weight:800;color:#064E3B">HBAYEF নির্বাচন কমিশন</div><div style="font-size:12px;color:#047857">স্বচ্ছতা • নিরপেক্ষতা • জবাবদিহিতা</div></div>
    </div>
    <div style="display:flex;justify-content:space-between;font-size:12px;margin:12px 0;color:#334155"><b>স্মারক নং: ${esc(n.memo_no)}</b><span>তারিখ: ${new Date(n.created_at).toLocaleDateString('bn-BD')}</span></div>
    <h2 style="text-align:center;font-size:18px;font-weight:800;color:#064E3B;margin:14px 0;text-decoration:underline">${esc(n.title)}</h2>
    <div style="font-size:14px;line-height:1.9;white-space:pre-line;min-height:120px">${esc(n.content)}</div>
    <div style="margin-top:30px;text-align:right">
      <div style="display:inline-block;text-align:center">
        ${sig ? `<img src="${esc(sig)}" crossorigin="anonymous" style="height:44px;object-fit:contain;mix-blend-mode:multiply;display:block;margin:0 auto">` : '<div style="height:32px"></div>'}
        <div style="border-top:1.5px solid #0F172A;padding-top:4px;font-size:12px;font-weight:800">${roleTitle}</div>
      </div>
    </div>
  </div>`;
  elOpenPrintModal(`Notice_${n.memo_no}`, html, false);
}
