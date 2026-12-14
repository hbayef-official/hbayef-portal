/* HBAYEF 65-Symbol Photo Grid, Election Archive, Private Winner Posters/Letters & Branding (Upload + Remove) */
function renderSymbolsTab() {
  const availCnt = EA_SYMS.filter(s => s.is_available).length;
  $('tab-symbols').innerHTML = `
    <div class="card-3d row-between" style="padding:14px 18px">
      <div class="bn"><b style="color:#F5DC7B;font-size:16px">🏅 ৬৫টি প্রতীক ম্যানেজার (${availCnt} / 65 Available)</b><div style="font-size:12px;color:#CBD5E1">যেকোনো প্রতীকের কাস্টম ছবি আপলোড করুন অথবা সাইক্লিক পুল রিসেট করুন।</div></div>
      <button onclick="resetAll65Symbols()" class="btn el-gold bn">🔄 সব ৬৫টি আনলক</button>
    </div>
    <div class="grid-4">${EA_SYMS.map(s => `<div class="card-3d stack" style="padding:14px;text-align:center;gap:8px;opacity:${s.is_available ? '1' : '0.62'}">
      <div style="width:84px;height:84px;margin:0 auto;border-radius:14px;background:#fff;border:2px solid ${s.is_available ? '#4FA300' : '#E10600'};display:flex;align-items:center;justify-content:center;overflow:hidden;padding:6px">
        ${s.image_url ? `<img src="${esc(s.image_url)}" style="max-width:100%;max-height:100%;object-fit:contain">` : `<span style="font-size:28px">🏅</span>`}
      </div>
      <div class="bn" style="font-size:14.5px;font-weight:800;color:#fff">${esc(s.name)}</div>
      <span class="badge ${s.is_available ? 'badge-green' : 'badge-red'}" style="font-size:10px;align-self:center">${s.is_available ? 'Available' : 'Allocated / Locked'}</span>
      <label class="btn btn-ghost" style="padding:6px 10px;font-size:11px;cursor:pointer">📷 Upload photo<input type="file" accept="image/*" style="display:none" onchange="uploadSymbolPhoto(${s.id},this.files[0])"></label>
    </div>`).join('')}</div>`;
}

async function uploadSymbolPhoto(symId, file) {
  if (!file) return;
  try {
    hbToast('প্রতীকের ছবি আপলোড হচ্ছে...');
    const url = await hbUpload('election-assets', file, 'sym_' + symId);
    const { error } = await sb.from('election_symbols').update({ image_url: url }).eq('id', symId);
    if (error) throw error;
    hbToast('প্রতীকের ছবি আপডেট হয়েছে!', 'success'); await eaReloadAll();
  } catch (err) { hbToast(err.message, 'error'); }
}

function renderWinnersTab() {
  const archived = EA_ELS.filter(e => e.status === 'published');
  const archiveHtml = `<div class="card-3d stack">
    <div><h2 class="bn" style="color:#F5DC7B;font-size:18px;font-weight:800">🗄️ Election Archive (সমাপ্ত নির্বাচনের স্থায়ী রেকর্ড)</h2><p style="font-size:12px;color:#CBD5E1">Permanent historical records of all published elections.</p></div>
    ${archived.length ? archived.map(a => `<div class="row-between" style="padding:12px;border-radius:12px;background:rgba(3,12,28,.75);border:1px solid rgba(212,175,55,.3)">
      <div><b>${esc(a.title)}</b><div style="font-size:11.5px;color:#A7F3D0">${esc(a.organization || 'HBAYEF')} • Published: ${a.published_at ? new Date(a.published_at).toLocaleDateString('en-GB') : '—'}</div></div>
      <button onclick="EA_CUR=EA_ELS.find(x=>x.id==='${a.id}');$('ea-el-sel').value='${a.id}';loadElectionDetails()" class="btn btn-royal" style="padding:6px 12px;font-size:11.5px">View Winners</button>
    </div>`).join('') : '<div class="bn" style="font-size:13px;color:#94A3B8;text-align:center;padding:16px">No completed elections archived yet. Publish results for an election to record it here.</div>'}
  </div>`;

  if (!EA_CUR || EA_CUR.election_type !== 'central_leadership' || EA_CUR.status !== 'published') {
    $('tab-winners').innerHTML = '<div class="card-3d bn" style="text-align:center;color:#A7F3D0">Leadership Election প্রকাশিত (Published) হলে এখানে শীর্ষ ৩ বিজয়ীর পোস্টার ও A4 অ্যাপয়েন্টমেন্ট লেটার তৈরি হবে।</div>' + archiveHtml;
    return;
  }
  const top3 = [...EA_NOMS].filter(x => x.final_rank && x.final_rank <= 3).sort((a, b) => a.final_rank - b.final_rank);
  window._TOP3 = top3;
  $('tab-winners').innerHTML = `<div class="card-3d stack">
    <h2 class="bn" style="color:#F5DC7B;font-size:18px;font-weight:800">🏆 প্রাইভেট উইনার ডকুমেন্ট — ${esc(EA_CUR.title)}</h2>
    <div class="grid-3">${top3.map((w, i) => `<div class="stack" style="padding:14px;border-radius:14px;background:rgba(3,12,28,.78);border:1.5px solid #D4AF37">
      <div style="display:flex;gap:10px;align-items:center"><img src="${esc(w.photo_url || '')}" style="width:58px;height:68px;object-fit:contain;border-radius:10px;background:#fff;border:2px solid #D4AF37"><div><span class="badge badge-gold">Rank #${w.final_rank}</span><div style="font-size:15px;font-weight:800;margin-top:3px">${esc(w.full_name)}</div><div style="font-size:11px;color:#6DD400;font-weight:700">${esc(w.elected_title)}</div></div></div>
      <button onclick="openWinnerPoster(${i})" class="btn el-gold bn">🖼️ Congratulation Poster (PNG)</button>
      <button onclick="openAppointmentLetter(${i})" class="btn btn-green bn">📜 Appointment Letter (A4 PDF)</button>
    </div>`).join('') || '<div class="bn" style="color:#94A3B8">শীর্ষ ৩ বিজয়ী পাওয়া যায়নি।</div>'}</div>
  </div>` + archiveHtml;
}

function openWinnerPoster(idx) {
  const w = (window._TOP3 || [])[idx]; if (!w) return;
  const logo = EA_SET.logo_url || HB_ORG_MAP['HBAYEF']?.logo_url || '';
  const html = `<div style="width:100%;max-width:640px;margin:0 auto;padding:32px;background:radial-gradient(circle at top,#065F46,#022C22 70%,#011812);color:#fff;border:6px solid #D4AF37;text-align:center;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif">
    ${logo ? `<img src="${esc(logo)}" crossorigin="anonymous" style="width:74px;height:74px;object-fit:contain;background:#fff;border-radius:50%;padding:4px;border:2px solid #D4AF37;margin:0 auto 10px">` : ''}
    <div style="font-size:12px;letter-spacing:2px;color:#F5DC7B;font-weight:800">HBAYEF ELECTION COMMISSION</div>
    <div style="font-size:32px;font-weight:800;color:#FEF08A;margin-top:6px">অভিনন্দন! CONGRATULATIONS</div>
    <div style="width:160px;height:188px;margin:18px auto;border-radius:18px;border:4px solid #D4AF37;overflow:hidden;background:#fff"><img src="${esc(w.photo_url || '')}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:contain"></div>
    <div style="font-size:26px;font-weight:800">${esc(w.full_name)}</div>
    <div style="display:inline-block;margin:10px 0;padding:6px 20px;border-radius:99px;background:linear-gradient(135deg,#F5DC7B,#D4AF37);color:#04221A;font-size:15px;font-weight:800">${esc(w.elected_title)}</div>
    <div style="font-size:13.5px;color:#A7F3D0;margin-top:6px">${esc(EA_CUR.title)} • 4-Month Elected Term</div>
  </div>`;
  elOpenPrintModal(`Congratulation_Poster_${w.member_code}`, html, false);
}

function openAppointmentLetter(idx) {
  const w = (window._TOP3 || [])[idx]; if (!w) return;
  const logo = EA_SET.logo_url || HB_ORG_MAP['HBAYEF']?.logo_url || '';
  const memo = `HBAYEF-APT-${EA_CUR.election_year}-${String(w.final_rank).padStart(2, '0')}`;
  const html = `<div style="width:100%;max-width:794px;min-height:980px;margin:0 auto;padding:34px 40px;background:#fff;color:#0F172A;border:4px solid #064E3B;box-shadow:inset 0 0 0 3px #D4AF37;display:flex;flex-direction:column;justify-content:space-between;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif">
    <div>
      <div style="display:flex;align-items:center;gap:14px;border-bottom:3px solid #D4AF37;padding-bottom:14px">${logo ? `<img src="${esc(logo)}" crossorigin="anonymous" style="width:68px;height:68px;object-fit:contain;mix-blend-mode:multiply">` : ''}<div><div style="font-size:21px;font-weight:800;color:#064E3B">HRIDOY BARUA AKASH YOUTH &amp; EDUCATION FOUNDATION</div><div style="font-size:13px;font-weight:700;color:#047857">HBAYEF Central Election Commission — Official Appointment Letter</div></div></div>
      <div style="display:flex;justify-content:space-between;font-size:12.5px;margin:16px 0"><b>Memo No: ${memo}</b><span>Date: ${new Date().toLocaleDateString('en-GB')}</span></div>
      <h2 style="text-align:center;font-size:20px;font-weight:800;color:#064E3B;margin:18px 0;text-decoration:underline">LETTER OF OFFICIAL APPOINTMENT</h2>
      <div style="font-size:14px;line-height:1.95;color:#1E293B">
        <p>Dear <b>${esc(w.full_name)}</b> (Member Code: <b style="font-family:monospace">${esc(w.member_code)}</b>),</p>
        <p style="margin-top:12px">On behalf of <b>HBAYEF</b> and the Central Election Commission, we formally appoint you to the elected executive post of:</p>
        <div style="margin:16px 0;padding:14px;text-align:center;border:2px solid #D4AF37;border-radius:10px;background:#F0FDF4"><div style="font-size:19px;font-weight:800;color:#064E3B">${esc(w.elected_title)}</div><div style="font-size:13px;color:#047857;margin-top:3px">${esc(EA_CUR.title)} — 4-Month Elected Term</div></div>
        <p>During your 4-month executive term, you are entrusted to uphold organizational discipline and excellence across <b>HBAYEF</b>, <b>TALENTOVA</b>, <b>GENIUS X</b>, and <b>NB EXCELSTAR PLATFORM</b>.</p>
      </div>
    </div>
    <div style="margin-top:34px;padding-top:16px;border-top:1.5px solid #D4AF37;display:flex;justify-content:space-between;align-items:flex-end">
      <div style="text-align:center;min-width:190px">${EA_SET.ceo_sig_url ? `<img src="${esc(EA_SET.ceo_sig_url)}" crossorigin="anonymous" style="height:46px;object-fit:contain;mix-blend-mode:multiply;display:block;margin:0 auto">` : '<div style="height:36px"></div>'}<div style="border-top:1.5px solid #0F172A;padding-top:4px;font-size:12px;font-weight:800">Founder Chairman &amp; CEO</div></div>
      <div style="text-align:center;min-width:190px">${EA_SET.cec_sig_url ? `<img src="${esc(EA_SET.cec_sig_url)}" crossorigin="anonymous" style="height:46px;object-fit:contain;mix-blend-mode:multiply;display:block;margin:0 auto">` : '<div style="height:36px"></div>'}<div style="border-top:1.5px solid #0F172A;padding-top:4px;font-size:12px;font-weight:800">Chief Election Commissioner</div></div>
    </div>
  </div>`;
  elOpenPrintModal(`Appointment_Letter_${w.member_code}`, html, true);
}

function renderSettingsTab() {
  const assets = [
    ['logo_url', 'Official Election Logo', 'Shown on every election page, slip & notice.'],
    ['ceo_sig_url', 'Founder Chairman & CEO Signature', 'Printed on A4 Promo Slips & Appointment Letters.'],
    ['cec_sig_url', 'Chief Election Commissioner (CEC) Signature', 'Printed on A4 Slips, Result Notices & Letters.'],
    ['ec_sig_url', 'Election Commissioner (EC) Signature', 'Printed on Pre-Symbol Approval Slips & EC Notices.']
  ];
  $('tab-settings').innerHTML = `
    <div class="grid-2">${assets.map(([col, lbl, desc]) => `
      <div class="card-3d stack">
        <div><b style="font-size:15px;color:#F5DC7B">${lbl}</b><div style="font-size:11.5px;color:#CBD5E1;margin-top:2px">${desc}</div></div>
        <div style="display:flex;gap:14px;align-items:center">
          <div style="width:110px;height:78px;border-radius:12px;background:#fff;border:2px solid #4FA300;display:flex;align-items:center;justify-content:center;padding:6px;flex-shrink:0">
            ${EA_SET[col] ? `<img src="${esc(EA_SET[col])}" style="max-width:100%;max-height:100%;object-fit:contain;mix-blend-mode:multiply">` : '<span style="font-size:11px;color:#64748B">None</span>'}
          </div>
          <div class="stack" style="gap:7px;flex:1">
            <label class="btn btn-green" style="cursor:pointer;padding:7px 12px;font-size:12px">⬆️ Choose Image<input type="file" accept="image/*" style="display:none" onchange="uploadElAsset('${col}',this.files[0])"></label>
            ${EA_SET[col] ? `<button onclick="removeElAsset('${col}')" class="btn btn-danger" style="padding:7px 12px;font-size:12px">🗑️ Remove</button>` : ''}
          </div>
        </div>
      </div>`).join('')}
    </div>
    <div class="card-3d row-between">
      <div class="bn"><b style="color:#F5DC7B">🛡️ EC ও CEC নিয়োগ এবং মেয়াদোত্তীর্ণ প্রোফাইল ক্লিনআপ</b><div style="font-size:12px;color:#CBD5E1">মেম্বার প্রোফাইল থেকেই ১ ক্লিকে EC/CEC যুক্ত বা বাতিল করুন।</div></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button onclick="swAdmTab('mem')" class="btn btn-green bn">👥 মেম্বার প্রোফাইল</button>
        <button onclick="runPurgeExpired()" class="btn btn-danger bn">🧹 Clean Expired Profiles</button>
      </div>
    </div>
    <div class="card-3d stack">
      <h3 class="bn" style="color:#F5DC7B;font-size:16px;font-weight:800">🏆 সাবেক নেতৃত্ব (Leadership History)</h3>
      <form id="lh-form" class="grid-3">
        <input id="lh-yr" type="number" required value="2026" placeholder="Year" class="inp" />
        <input id="lh-tm" required value="Term 01" placeholder="Term" class="inp" />
        <input id="lh-nm" required placeholder="Leader Name *" class="inp" />
        <input id="lh-ds" required placeholder="Designation *" class="inp" />
        <input id="lh-cd" placeholder="Member Code" class="inp" />
        <button type="submit" class="btn btn-green bn">➕ যুক্ত করুন</button>
      </form>
      <div class="stack" style="max-height:170px;overflow-y:auto;gap:5px">${EA_HIST.map(h => `<div class="row-between" style="padding:6px 10px;border-radius:8px;background:rgba(3,12,28,.75);font-size:11.5px"><div><b>${esc(h.leader_name)}</b> — ${esc(h.designation)} (${h.election_year} ${esc(h.term_label)})</div><button onclick="delHist('${h.id}')" class="btn btn-danger" style="padding:2px 7px;font-size:10px">✕</button></div>`).join('')}</div>
    </div>`;

  $('lh-form').onsubmit = async e => {
    e.preventDefault();
    const { error } = await sb.from('election_leadership_history').insert({ election_year: parseInt($('lh-yr').value, 10), term_label: $('lh-tm').value.trim(), leader_name: $('lh-nm').value.trim(), designation: $('lh-ds').value.trim(), member_code: $('lh-cd').value.trim() });
    if (error) return hbToast(error.message, 'error');
    e.target.reset(); hbToast('সাবেক নেতৃত্ব যুক্ত হয়েছে!', 'success'); await eaReloadAll();
  };
}

async function uploadElAsset(col, file) {
  if (!file) return;
  try { const url = await hbUpload('election-assets', file, col); await sb.from('election_settings').update({ [col]: url, updated_at: new Date().toISOString() }).eq('id', 1); hbToast('আপলোড সফল!', 'success'); await eaReloadAll(); }
  catch (err) { hbToast(err.message, 'error'); }
}
async function removeElAsset(col) {
  if (!confirm('এই ছবিটি মুছে ফেলতে চান?')) return;
  await sb.from('election_settings').update({ [col]: null, updated_at: new Date().toISOString() }).eq('id', 1);
  hbToast('অপসারিত হয়েছে।'); await eaReloadAll();
}
async function resetAll65Symbols() { if (!confirm('সব ৬৫টি প্রতীক আনলক করবেন?')) return; await sb.from('election_symbols').update({ is_available: true }).neq('id', 0); hbToast('৬৫টি প্রতীক রিসেট হয়েছে!', 'success'); await eaReloadAll(); }
async function runPurgeExpired() { const { data, error } = await sb.rpc('purge_expired_profiles'); if (error) return hbToast(error.message, 'error'); hbToast(`${data}টি মেয়াদোত্তীর্ণ প্রোফাইল মুছে ফেলা হয়েছে!`, 'success'); }
async function delHist(id) { await sb.from('election_leadership_history').delete().eq('id', id); await eaReloadAll(); }
