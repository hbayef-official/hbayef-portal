/* HBAYEF Election Hub — Private Winner Posters, A4 Appointment Letters & Super Admin Settings */
function renderWinnersTab() {
  if (!EA_CUR || EA_CUR.election_type !== 'central_leadership' || EA_CUR.status !== 'published') {
    $('tab-winners').innerHTML = '<div class="card-3d bn" style="text-align:center;color:#A7F3D0">HBAYEF Central Leadership Election-এর ফলাফল প্রকাশিত (Published) হলে এখানে শীর্ষ ৩ বিজয়ীর ৩টি অভিনন্দন পোস্টার ও ৩টি অ্যাপয়েন্টমেন্ট লেটার অটো তৈরি হবে।</div>';
    return;
  }
  const top3 = [...EA_NOMS].filter(x => x.final_rank && x.final_rank <= 3).sort((a, b) => a.final_rank - b.final_rank);
  $('tab-winners').innerHTML = `<div class="card-3d stack">
    <h2 class="bn" style="color:#F5DC7B;font-size:18px;font-weight:800">🏆 প্রাইভেট উইনার ডকুমেন্ট (শুধুমাত্র Super Admin, EC ও CEC প্যানেলে)</h2>
    <div class="grid-3">${top3.map((w, i) => `<div class="stack" style="padding:14px;border-radius:14px;background:rgba(2,18,14,.78);border:1.5px solid #D4AF37">
      <div style="display:flex;gap:10px;align-items:center">
        <img src="${esc(w.photo_url || '')}" style="width:58px;height:68px;object-fit:contain;border-radius:10px;background:#fff;border:2px solid #D4AF37">
        <div><span class="badge badge-gold">Rank #${w.final_rank}</span><div style="font-size:15px;font-weight:800;margin-top:3px">${esc(w.full_name)}</div><div style="font-size:11px;color:#6DD400;font-weight:700">${esc(w.elected_title)}</div></div>
      </div>
      <button onclick="openWinnerPoster(${i})" class="btn el-gold bn">🖼️ Congratulation Poster (PNG)</button>
      <button onclick="openAppointmentLetter(${i})" class="btn btn-green bn">📜 Appointment Letter (A4 PDF)</button>
    </div>`).join('') || '<div class="bn" style="color:#94A3B8">শীর্ষ ৩ বিজয়ী পাওয়া যায়নি।</div>'}</div>
  </div>`;
  window._TOP3 = top3;
}

function openWinnerPoster(idx) {
  const w = (window._TOP3 || [])[idx]; if (!w) return;
  const logo = EA_SET.logo_url || HB_ORG_MAP['HBAYEF']?.logo_url || '';
  const html = `<div style="width:100%;max-width:640px;margin:0 auto;padding:32px;background:radial-gradient(circle at top,#065F46,#022C22 70%,#011812);color:#fff;border:6px solid #D4AF37;text-align:center;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif">
    ${logo ? `<img src="${esc(logo)}" crossorigin="anonymous" style="width:74px;height:74px;object-fit:contain;background:#fff;border-radius:50%;padding:4px;border:2px solid #D4AF37;margin:0 auto 10px">` : ''}
    <div style="font-size:12px;letter-spacing:2px;color:#F5DC7B;font-weight:800">HBAYEF ELECTION COMMISSION</div>
    <div style="font-size:32px;font-weight:800;color:#FEF08A;margin-top:6px">অভিনন্দন! CONGRATULATIONS</div>
    <div style="width:160px;height:188px;margin:18px auto;border-radius:18px;border:4px solid #D4AF37;overflow:hidden;background:#fff;box-shadow:0 16px 40px rgba(0,0,0,.5)">
      <img src="${esc(w.photo_url || '')}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:contain">
    </div>
    <div style="font-size:26px;font-weight:800;color:#fff">${esc(w.full_name)}</div>
    <div style="display:inline-block;margin:10px 0;padding:6px 20px;border-radius:99px;background:linear-gradient(135deg,#F5DC7B,#D4AF37);color:#04221A;font-size:15px;font-weight:800">${esc(w.elected_title)}</div>
    <div style="font-size:13.5px;color:#A7F3D0;margin-top:6px">${esc(EA_CUR.title)} • 4-Month Elected Term</div>
    <div style="margin-top:18px;font-size:11px;color:#D1FAE5;border-top:1px solid rgba(212,175,55,.4);padding-top:10px">Hridoy Barua Akash Youth &amp; Education Foundation (HBAYEF)</div>
  </div>`;
  elOpenPrintModal(`Congratulation_Poster_${w.member_code}`, html, false);
}

function openAppointmentLetter(idx) {
  const w = (window._TOP3 || [])[idx]; if (!w) return;
  const logo = EA_SET.logo_url || HB_ORG_MAP['HBAYEF']?.logo_url || '';
  const memo = `HBAYEF-APT-${EA_CUR.election_year}-${String(w.final_rank).padStart(2, '0')}`;
  const html = `<div style="width:100%;max-width:794px;min-height:980px;margin:0 auto;padding:34px 40px;background:#fff;color:#0F172A;border:4px solid #064E3B;box-shadow:inset 0 0 0 3px #D4AF37;display:flex;flex-direction:column;justify-content:space-between;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif">
    <div>
      <div style="display:flex;align-items:center;gap:14px;border-bottom:3px solid #D4AF37;padding-bottom:14px">
        ${logo ? `<img src="${esc(logo)}" crossorigin="anonymous" style="width:68px;height:68px;object-fit:contain;mix-blend-mode:multiply">` : ''}
        <div><div style="font-size:21px;font-weight:800;color:#064E3B">HRIDOY BARUA AKASH YOUTH &amp; EDUCATION FOUNDATION</div><div style="font-size:13px;font-weight:700;color:#047857">HBAYEF Central Election Commission — Official Appointment Letter</div></div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:12.5px;margin:16px 0"><b>Memo No: ${memo}</b><span>Date: ${new Date().toLocaleDateString('en-GB')}</span></div>
      <h2 style="text-align:center;font-size:20px;font-weight:800;color:#064E3B;margin:18px 0;text-decoration:underline">LETTER OF OFFICIAL APPOINTMENT</h2>
      <div style="font-size:14px;line-height:1.95;color:#1E293B">
        <p>Dear <b>${esc(w.full_name)}</b> (Member Code: <b style="font-family:monospace">${esc(w.member_code)}</b>),</p>
        <p style="margin-top:12px">On behalf of the <b>Hridoy Barua Akash Youth &amp; Education Foundation (HBAYEF)</b> and the Central Election Commission, we are honored to formally appoint you to the elected executive post of:</p>
        <div style="margin:16px 0;padding:14px;text-align:center;border:2px solid #D4AF37;border-radius:10px;background:#F0FDF4">
          <div style="font-size:19px;font-weight:800;color:#064E3B">${esc(w.elected_title)}</div>
          <div style="font-size:13px;color:#047857;margin-top:3px">${esc(EA_CUR.title)} — 4-Month Elected Term</div>
        </div>
        <p>You have been democratically elected by the board members of HBAYEF. During your 4-month executive term, you are entrusted to uphold organizational discipline, transparency, and leadership across <b>HBAYEF</b>, <b>TALENTOVA</b>, <b>GENIUS X</b>, and <b>NB EXCELSTAR PLATFORM</b>.</p>
        <p style="margin-top:10px">We wish you every success in fulfilling your responsibilities with integrity and excellence.</p>
      </div>
    </div>
    <div style="margin-top:34px;padding-top:16px;border-top:1.5px solid #D4AF37;display:flex;justify-content:space-between;align-items:flex-end">
      <div style="text-align:center;min-width:190px">
        ${EA_SET.ceo_sig_url ? `<img src="${esc(EA_SET.ceo_sig_url)}" crossorigin="anonymous" style="height:46px;object-fit:contain;mix-blend-mode:multiply;display:block;margin:0 auto">` : '<div style="height:36px"></div>'}
        <div style="border-top:1.5px solid #0F172A;padding-top:4px;font-size:12px;font-weight:800">Founder Chairman &amp; CEO</div>
        <div style="font-size:10.5px;color:#475569">HBAYEF Foundation</div>
      </div>
      <div style="text-align:center;min-width:190px">
        ${EA_SET.cec_sig_url ? `<img src="${esc(EA_SET.cec_sig_url)}" crossorigin="anonymous" style="height:46px;object-fit:contain;mix-blend-mode:multiply;display:block;margin:0 auto">` : '<div style="height:36px"></div>'}
        <div style="border-top:1.5px solid #0F172A;padding-top:4px;font-size:12px;font-weight:800">Chief Election Commissioner</div>
        <div style="font-size:10.5px;color:#475569">HBAYEF Election Commission</div>
      </div>
    </div>
  </div>`;
  elOpenPrintModal(`Appointment_Letter_${w.member_code}`, html, true);
}

/* SUPER ADMIN SETTINGS: Logo, CEO/CEC/EC Signatures, EC/CEC Roles, Symbol Reset, Clean Expired Profiles & Leadership History */
function renderSettingsTab() {
  $('tab-settings').innerHTML = `
    <div class="grid-2">
      <div class="card-3d stack">
        <h3 class="bn" style="color:#F5DC7B;font-size:16px;font-weight:800">🏛️ লোগো ও স্বাক্ষর আপলোড (Leadership &amp; Branding)</h3>
        ${[['logo_url','EC Official Logo'],['ceo_sig_url','Founder Chairman & CEO Signature'],['cec_sig_url','CEC Signature'],['ec_sig_url','EC Signature (ইসির স্বাক্ষর)']].map(([col, lbl]) => `
          <div style="padding:10px;border-radius:12px;background:rgba(2,18,14,.75);border:1px solid rgba(212,175,55,.25)" class="stack">
            <div class="row-between"><b style="font-size:12.5px">${lbl}</b>${EA_SET[col] ? `<img src="${esc(EA_SET[col])}" style="height:30px;background:#fff;padding:2px;border-radius:4px">` : '<span style="font-size:11px;color:#94A3B8">None</span>'}</div>
            <input type="file" accept="image/*" onchange="uploadElAsset('${col}',this.files[0])" class="inp" style="padding:6px;font-size:11.5px" />
          </div>`).join('')}
      </div>

      <div class="card-3d stack">
        <h3 class="bn" style="color:#F5DC7B;font-size:16px;font-weight:800">🛡️ EC ও CEC রোল অ্যাসাইন (ইমেইল ভিত্তিক)</h3>
        <form id="erole-form" class="stack">
          <input id="er-email" type="email" required placeholder="Supabase Auth User Email *" class="inp" />
          <div class="grid-2">
            <input id="er-name" required placeholder="Full Name *" class="inp" />
            <select id="er-role" class="inp"><option value="ec">EC (নির্বাচন কমিশন)</option><option value="cec">CEC (প্রধান নির্বাচন কমিশনার)</option><option value="super_admin">Super Admin</option></select>
          </div>
          <button type="submit" class="btn el-gold bn">রোল সেভ করুন</button>
        </form>
        <div class="stack" style="gap:6px">${EA_ROLES.map(r => `<div class="row-between" style="padding:7px 10px;border-radius:10px;background:rgba(2,18,14,.75);font-size:12px"><div><b>${esc(r.full_name || r.email)}</b> <span class="badge badge-gold" style="font-size:9.5px">${r.role}</span></div><button onclick="delElRole('${esc(r.email)}')" class="btn btn-danger" style="padding:2px 8px;font-size:10.5px">✕</button></div>`).join('')}</div>
      </div>

      <div class="card-3d stack">
        <h3 class="bn" style="color:#F5DC7B;font-size:16px;font-weight:800">🏅 ৬৫টি প্রতীক পুল ও প্রোফাইল মেইনটেন্যান্স</h3>
        <p class="bn" style="font-size:12.5px;color:#A7F3D0">বর্তমানে অ্যাভেইলেবল প্রতীক: <b>${EA_SYMS.filter(s => s.is_available).length} / 65</b></p>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <button onclick="resetAll65Symbols()" class="btn btn-royal bn">🔄 সব ৬৫টি প্রতীক আনলক করুন</button>
          <button onclick="runPurgeExpired()" class="btn btn-danger bn">🧹 Clean Expired Profiles</button>
        </div>
      </div>

      <div class="card-3d stack">
        <h3 class="bn" style="color:#F5DC7B;font-size:16px;font-weight:800">🏆 সাবেক নেতৃত্ব (Manual Legacy Entry)</h3>
        <form id="lh-form" class="grid-2">
          <input id="lh-yr" type="number" required value="2026" placeholder="Year" class="inp" />
          <input id="lh-tm" required value="Term 01" placeholder="Term (e.g. Term 01)" class="inp" />
          <input id="lh-nm" required placeholder="Leader Name *" class="inp" />
          <input id="lh-ds" required placeholder="Designation (e.g. President) *" class="inp" />
          <input id="lh-cd" placeholder="Member Code" class="inp" />
          <button type="submit" class="btn btn-green bn">➕ যুক্ত করুন</button>
        </form>
        <div class="stack" style="max-height:170px;overflow-y:auto;gap:5px">${EA_HIST.map(h => `<div class="row-between" style="padding:6px 10px;border-radius:8px;background:rgba(2,18,14,.75);font-size:11.5px"><div><b>${esc(h.leader_name)}</b> — ${esc(h.designation)} (${h.election_year} ${esc(h.term_label)})</div><button onclick="delHist('${h.id}')" class="btn btn-danger" style="padding:2px 7px;font-size:10px">✕</button></div>`).join('')}</div>
      </div>
    </div>`;

  $('erole-form').onsubmit = async e => {
    e.preventDefault();
    const { error } = await sb.from('election_roles').upsert({ email: $('er-email').value.trim().toLowerCase(), full_name: $('er-name').value.trim(), role: $('er-role').value });
    if (error) return hbToast(error.message, 'error');
    e.target.reset(); hbToast('রোল সেভ হয়েছে!', 'success'); await eaReloadAll();
  };
  $('lh-form').onsubmit = async e => {
    e.preventDefault();
    const { error } = await sb.from('election_leadership_history').insert({ election_year: parseInt($('lh-yr').value, 10), term_label: $('lh-tm').value.trim(), leader_name: $('lh-nm').value.trim(), designation: $('lh-ds').value.trim(), member_code: $('lh-cd').value.trim() });
    if (error) return hbToast(error.message, 'error');
    e.target.reset(); hbToast('সাবেক নেতৃত্ব যুক্ত হয়েছে!', 'success'); await eaReloadAll();
  };
}

async function uploadElAsset(col, file) {
  if (!file) return;
  try {
    const url = await hbUpload('election-assets', file, col);
    const { error } = await sb.from('election_settings').update({ [col]: url, updated_at: new Date().toISOString() }).eq('id', 1);
    if (error) throw error;
    hbToast('আপলোড সফল হয়েছে!', 'success'); await eaReloadAll();
  } catch (err) { hbToast(err.message, 'error'); }
}
async function delElRole(em) { await sb.from('election_roles').delete().eq('email', em); hbToast('রোল অপসারিত।'); await eaReloadAll(); }
async function resetAll65Symbols() { if (!confirm('সব ৬৫টি প্রতীক আনলক করবেন?')) return; await sb.from('election_symbols').update({ is_available: true }).neq('id', 0); hbToast('৬৫টি প্রতীক রিসেট হয়েছে!', 'success'); await eaReloadAll(); }
async function runPurgeExpired() { const { data, error } = await sb.rpc('purge_expired_profiles'); if (error) return hbToast(error.message, 'error'); hbToast(`${data}টি মেয়াদোত্তীর্ণ প্রোফাইল মুছে ফেলা হয়েছে!`, 'success'); }
async function delHist(id) { await sb.from('election_leadership_history').delete().eq('id', id); await eaReloadAll(); }
