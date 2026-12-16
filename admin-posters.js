/* HBAYEF Master Admin — Auto Birthday Notification Banner & HD Poster Studio (Birthday + Best Board Member) */
let PST_STATE = {
  type: 'bday', // 'bday' | 'best'
  memberId: '',
  orgKey: 'HBAYEF',
  edition: 'December 2026',
  message: ''
};

function getTodaysBirthdays() {
  const now = new Date();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const todayMD = `${mm}-${dd}`;
  return (A_MEMS || []).filter(m => m.status !== 'Former' && m.dob && m.dob.slice(5, 10) === todayMD);
}

function renderBirthdayAlertBanner() {
  const bar = $('bday-alert-bar');
  if (!bar) return;
  const bdays = getTodaysBirthdays();
  if (!bdays.length) {
    bar.classList.add('hidden');
    bar.innerHTML = '';
    return;
  }
  bar.classList.remove('hidden');
  bar.innerHTML = `
    <div class="card-3d" style="background:linear-gradient(135deg,rgba(0,56,140,.92),rgba(79,163,0,.35));border:1.5px solid #D4AF37;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">
      <div style="display:flex;align-items:center;gap:12px">
        <div style="font-size:28px">🎂</div>
        <div>
          <span class="badge el-gold" style="font-size:10px">TODAY'S BIRTHDAY ALERT</span>
          <div class="bn" style="font-size:14.5px;font-weight:800;color:#fff;margin-top:3px">
            আজ ${bdays.map(b => `<span style="color:#F5DC7B">${esc(b.full_name_bn)} (${esc(b.full_name_en)})</span>`).join(', ')}-এর শুভ জন্মদিন!
          </div>
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:7px">
        ${bdays.map(b => `<button onclick="openPosterForMember('${b.id}','bday')" class="btn el-gold bn" style="padding:7px 13px;font-size:12px">🎨 ${esc(b.full_name_en.split(' ')[0])}-এর পোস্টার বানান</button>`).join('')}
      </div>
    </div>
  `;
}

function openPosterForMember(mid, type = 'bday') {
  PST_STATE.memberId = mid;
  PST_STATE.type = type;
  PST_STATE.message = '';
  swAdmTab('pst');
}

function getDefaultPosterMessage(m, type) {
  if (!m) return '';
  if (type === 'bday') {
    return `হৃদয় বড়ুয়া আকাশ ইয়ুথ অ্যান্ড এডুকেশন ফাউন্ডেশন (HBAYEF) পরিবারের পক্ষ থেকে ${m.full_name_bn}-কে জানাই জন্মদিনের আন্তরিক শুভেচ্ছা ও অভিনন্দন। আপনার আগামীর পথচলা হোক সাফল্যমণ্ডিত ও অনুপ্রেরণাদায়ক।`;
  }
  return `সাংগঠনিক দক্ষতা, নিষ্ঠা ও অসামান্য অবদানের স্বীকৃতিস্বরূপ ${m.full_name_bn}-কে "${PST_STATE.edition}"-এর সেরা বোর্ড মেম্বার (Best Board Member) হিসেবে সম্মাননা প্রদান করা হলো।`;
}

function mountPosterStudio() {
  const host = $('ap-pst');
  if (!host) return;
  const activeMems = A_MEMS.filter(m => m.status !== 'Former');
  const bdays = getTodaysBirthdays();

  if (!PST_STATE.memberId || !activeMems.some(m => m.id === PST_STATE.memberId)) {
    PST_STATE.memberId = bdays[0]?.id || activeMems[0]?.id || '';
  }
  const selM = activeMems.find(m => m.id === PST_STATE.memberId) || activeMems[0];
  if (!PST_STATE.message && selM) {
    PST_STATE.message = getDefaultPosterMessage(selM, PST_STATE.type);
  }

  host.innerHTML = `
    <div class="grid-2" style="align-items:start">
      <div class="card-3d stack">
        <div>
          <span class="badge badge-green">Automated Graphic Studio</span>
          <h2 class="bn" style="font-size:18px;font-weight:800;color:#6DD400;margin-top:6px">🎨 অটো জন্মদিন ও Best Board Member পোস্টার স্টুডিও</h2>
          <p class="bn" style="font-size:12px;color:#CBD5E1">মেম্বার সিলেক্ট করলেই ছবি, নাম, আইডি, পদবী ও স্বাক্ষর অটোমেটিক বসে যাবে।</p>
        </div>

        <div class="grid-2">
          <div>
            <label class="bn" style="font-size:11.5px;color:#A6F456;font-weight:700">পোস্টারের ধরন</label>
            <select id="pst-type" onchange="onPosterControlChange()" class="inp">
              <option value="bday" ${PST_STATE.type === 'bday' ? 'selected' : ''}>🎂 শুভ জন্মদিন (Birthday Poster)</option>
              <option value="best" ${PST_STATE.type === 'best' ? 'selected' : ''}>🏆 Best Board Member Award</option>
            </select>
          </div>
          <div>
            <label class="bn" style="font-size:11.5px;color:#A6F456;font-weight:700">সংস্থা / ব্র্যান্ড</label>
            <select id="pst-org" onchange="onPosterControlChange()" class="inp">
              ${['HBAYEF', 'TALENTOVA', 'GENIUS X', 'NB EXCELSTAR PLATFORM'].map(o => `<option value="${o}" ${PST_STATE.orgKey === o ? 'selected' : ''}>${o}</option>`).join('')}
            </select>
          </div>
        </div>

        <div>
          <label class="bn" style="font-size:11.5px;color:#A6F456;font-weight:700">মেম্বার নির্বাচন করুন</label>
          <select id="pst-mem" onchange="onPosterMemberSelect(this.value)" class="inp">
            ${activeMems.map(m => {
              const isBday = bdays.some(b => b.id === m.id);
              return `<option value="${m.id}" ${m.id === PST_STATE.memberId ? 'selected' : ''}>${isBday ? '🎂 [TODAY] ' : ''}${esc(m.full_name_en)} (${esc(m.member_code || 'No ID')})</option>`;
            }).join('')}
          </select>
        </div>

        <div>
          <label class="bn" style="font-size:11.5px;color:#A6F456;font-weight:700">সেশন / তারিখ ট্যাগ</label>
          <input id="pst-ed" value="${esc(PST_STATE.edition)}" oninput="PST_STATE.edition=this.value;renderPosterPreviewCard()" class="inp" placeholder="e.g. December 2026 বা 16 December 2026" />
        </div>

        <div>
          <label class="bn" style="font-size:11.5px;color:#A6F456;font-weight:700">শুভেচ্ছা বার্তা (কাস্টমাইজ করতে পারবেন)</label>
          <textarea id="pst-msg" rows="3" oninput="PST_STATE.message=this.value;renderPosterPreviewCard()" class="inp bn">${esc(PST_STATE.message)}</textarea>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:6px">
          <button onclick="downloadPosterPng()" class="btn btn-green bn" style="flex:1;padding:11px;font-size:13.5px">⬇️ Download HD Poster (PNG)</button>
          <button onclick="copyPosterCaption()" class="btn btn-royal bn" style="padding:11px 14px;font-size:13px">📋 ক্যাপশন কপি</button>
        </div>
      </div>

      <div class="card-3d stack" style="align-items:center">
        <div class="row-between" style="width:100%">
          <span style="font-size:12px;font-weight:800;color:#F5DC7B">LIVE HD PREVIEW (1080×1080 EXPORT)</span>
          <span class="badge badge-blue">Auto-Signed</span>
        </div>
        <div id="pst-preview-wrap" style="width:100%;display:flex;justify-content:center;overflow-x:auto"></div>
      </div>
    </div>
  `;
  renderPosterPreviewCard();
}
function onPosterMemberSelect(mid) {
  PST_STATE.memberId = mid;
  const m = A_MEMS.find(x => x.id === mid);
  PST_STATE.message = getDefaultPosterMessage(m, PST_STATE.type);
  if ($('pst-msg')) $('pst-msg').value = PST_STATE.message;
  renderPosterPreviewCard();
}

function onPosterControlChange() {
  PST_STATE.type = $('pst-type').value;
  PST_STATE.orgKey = $('pst-org').value;
  const m = A_MEMS.find(x => x.id === PST_STATE.memberId);
  if (PST_STATE.type === 'bday' && m?.dob) {
    PST_STATE.edition = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    if ($('pst-ed')) $('pst-ed').value = PST_STATE.edition;
  }
  PST_STATE.message = getDefaultPosterMessage(m, PST_STATE.type);
  if ($('pst-msg')) $('pst-msg').value = PST_STATE.message;
  renderPosterPreviewCard();
}

function renderPosterPreviewCard() {
  const wrap = $('pst-preview-wrap');
  if (!wrap) return;
  const m = A_MEMS.find(x => x.id === PST_STATE.memberId);
  if (!m) {
    wrap.innerHTML = `<div class="bn" style="color:#94A3B8;padding:30px">কোনো মেম্বার পাওয়া যায়নি।</div>`;
    return;
  }

  const orgLogo = (A_ORGLIST.find(o => o.org_key === PST_STATE.orgKey) || A_ORGLIST.find(o => o.org_key === 'HBAYEF') || {}).logo_url || '';
  const list = A_DES[m.id] || [];
  const prim = list.find(d => d.is_primary) || list[0];
  const desText = prim ? `${prim.title_full} • ${prim.organization}` : 'Executive Board Member • HBAYEF';

  const ceoVault = (A_VAULT_SIGS || []).find(s => s.id === 'CERT_CEO_SIG' || s.id === 'EL_CEO_SIG') || (A_VAULT_SIGS || [])[0];
  const sigUrl = ceoVault?.signature_url || A_SIG.signature_url || '';
  const sigName = ceoVault?.signer_name || 'Hridoy Barua Akash';
  const sigTitle = ceoVault?.signer_title || A_SIG.signer_title || 'Founder Chairman & CEO';

  const isBday = PST_STATE.type === 'bday';
  const topBadge = isBday ? '🎂 HAPPY BIRTHDAY GREETINGS 🎂' : '🏆 BEST BOARD MEMBER AWARD 🏆';
  const mainHeading = isBday ? 'শুভ জন্মদিন!' : 'BEST BOARD MEMBER';
  const subHeading = isBday ? 'WISHING YOU A YEAR OF EXCELLENCE & LEADERSHIP' : `${esc(PST_STATE.edition).toUpperCase()} • HONOUR & RECOGNITION`;

  wrap.innerHTML = `
    <div id="hb-poster-canvas" style="width:520px;min-width:520px;height:520px;background:radial-gradient(circle at top right,#00388C 0%,#071B3E 52%,#030B1A 100%);border:4px solid #D4AF37;border-radius:16px;padding:18px;box-sizing:border-box;position:relative;color:#fff;display:flex;flex-direction:column;justify-content:space-between;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;overflow:hidden">
      <div style="position:absolute;inset:8px;border:1.5px solid rgba(109,212,0,.45);border-radius:12px;pointer-events:none"></div>

      <div style="display:flex;align-items:center;justify-content:space-between;z-index:2">
        <div style="display:flex;align-items:center;gap:9px">
          ${orgLogo ? `<img src="${esc(orgLogo)}" crossorigin="anonymous" style="width:44px;height:44px;border-radius:10px;background:#fff;padding:3px;object-fit:contain">` : ''}
          <div>
            <div style="font-size:13px;font-weight:800;color:#F5DC7B;letter-spacing:.4px">${esc(PST_STATE.orgKey)}</div>
            <div style="font-size:9.5px;color:#CBD5E1">Hridoy Barua Akash Youth &amp; Education Foundation</div>
          </div>
        </div>
        <span style="background:linear-gradient(135deg,#F5DC7B,#D4AF37);color:#041026;font-size:9.5px;font-weight:800;padding:4px 10px;border-radius:99px">${esc(PST_STATE.edition)}</span>
      </div>

      <div style="text-align:center;z-index:2;margin-top:2px">
        <div style="display:inline-block;background:rgba(79,163,0,.25);border:1px solid #6DD400;color:#A6F456;font-size:10px;font-weight:800;padding:3px 12px;border-radius:99px;letter-spacing:.6px">${topBadge}</div>
        <div class="bn" style="font-size:27px;font-weight:800;color:#F5DC7B;line-height:1.15;margin-top:4px;text-shadow:0 2px 10px rgba(0,0,0,.6)">${mainHeading}</div>
        <div style="font-size:9.5px;font-weight:700;color:#93C5FD;letter-spacing:.8px">${subHeading}</div>
      </div>

      <div style="display:flex;align-items:center;gap:16px;background:rgba(4,16,38,.78);border:1.5px solid rgba(212,175,55,.65);border-radius:14px;padding:12px 14px;z-index:2">
        <div style="width:112px;height:132px;border-radius:12px;border:3px solid #D4AF37;background:#041026;overflow:hidden;flex-shrink:0;box-shadow:0 6px 18px rgba(0,0,0,.5)">
          <img src="${esc(m.photo_url)}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:contain">
        </div>
        <div style="flex:1;min-width:0">
          <div style="font-size:10px;font-weight:800;color:#6DD400;font-family:monospace">ID: ${esc(m.member_code || 'HBAYEF-MEMBER')}</div>
          <div style="font-size:17px;font-weight:800;color:#ffffff;line-height:1.2;margin-top:2px">${esc(m.full_name_en)}</div>
          <div class="bn" style="font-size:14.5px;font-weight:700;color:#F5DC7B;margin-top:2px">${esc(m.full_name_bn)}</div>
          <div style="margin-top:6px;display:inline-block;background:#00388C;border:1px solid #6DD400;color:#fff;font-size:10.5px;font-weight:700;padding:3px 9px;border-radius:6px">${esc(desText)}</div>
          <div style="font-size:10.5px;color:#CBD5E1;margin-top:5px">📍 ${esc(m.district)} &nbsp;•&nbsp; 🩸 ${esc(m.blood_group)}</div>
        </div>
      </div>

      <div class="bn" style="background:rgba(0,56,140,.32);border-left:3px solid #6DD400;padding:8px 12px;border-radius:8px;font-size:11.5px;line-height:1.5;color:#F1F5F9;text-align:center;z-index:2">
        "${esc(PST_STATE.message)}"
      </div>

      <div style="display:flex;align-items:flex-end;justify-content:space-between;z-index:2;padding-top:2px">
        <div style="font-size:9.5px;color:#94A3B8">
          <div>Official Digital Recognition • HBAYEF Foundation OS</div>
          <div style="color:#A6F456;font-weight:700">Together for Youth, Education &amp; Leadership</div>
        </div>
        <div style="text-align:center;min-width:155px">
          <div style="height:34px;display:flex;align-items:flex-end;justify-content:center">
            ${sigUrl ? `<img src="${esc(sigUrl)}" crossorigin="anonymous" style="max-height:32px;object-fit:contain;filter:brightness(0) invert(1)">` : ''}
          </div>
          <div style="border-top:1px solid #D4AF37;padding-top:2px;font-size:10px">
            <b style="color:#F5DC7B">${esc(sigName)}</b>
            <div style="font-size:8.5px;color:#CBD5E1">${esc(sigTitle)}</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

async function downloadPosterPng() {
  const el = $('hb-poster-canvas');
  const m = A_MEMS.find(x => x.id === PST_STATE.memberId);
  if (!el || typeof html2canvas !== 'function') return hbToast('পোস্টার ইঞ্জিন প্রস্তুত নয়।', 'error');
  try {
    hbToast('HD পোস্টার রেন্ডার হচ্ছে...');
    const canvas = await html2canvas(el, { scale: 2, useCORS: true, allowTaint: true, backgroundColor: '#030B1A' });
    const link = document.createElement('a');
    const prefix = PST_STATE.type === 'bday' ? 'Birthday' : 'Best_Board_Member';
    link.download = `HBAYEF_${prefix}_${(m?.full_name_en || 'Member').replace(/\s+/g, '_')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    await hbLogActivity('Master Admin', 'CEO', 'master_admin', 'POSTER', 'EXPORT_POSTER', `${prefix} poster for ${m?.full_name_en}`);
    hbToast('HD পোস্টার ডাউনলোড হয়েছে!', 'success');
  } catch (err) {
    hbToast('ডাউনলোড ব্যর্থ: ' + err.message, 'error');
  }
}

function copyPosterCaption() {
  const m = A_MEMS.find(x => x.id === PST_STATE.memberId);
  if (!m) return;
  const header = PST_STATE.type === 'bday'
    ? `🎂 শুভ জন্মদিন ${m.full_name_bn} (${m.full_name_en})! 🎉`
    : `🏆 অভিনন্দন! Best Board Member (${PST_STATE.edition}) — ${m.full_name_bn} (${m.full_name_en}) 🌟`;
  const caption = `${header}\n\n${PST_STATE.message}\n\n🆔 Member ID: ${m.member_code || 'HBAYEF'}\n📌 ${getMemberPrimaryDes(m.id)}\n\n#HBAYEF #YouthLeadership #${PST_STATE.orgKey.replace(/\s+/g, '')}`;
  navigator.clipboard.writeText(caption).then(() => hbToast('ফেসবুক ক্যাপশন কপি হয়েছে!', 'success'));
    }
