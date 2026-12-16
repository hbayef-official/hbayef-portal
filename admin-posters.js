/* HBAYEF Foundation OS — Auto Birthday Alert & 4:5 HD Poster Studio (admin-posters.js) */
let PST_STATE = {
  type: 'bday', // 'bday' | 'best' | 'top3'
  memberId: '',
  orgKey: 'HBAYEF',
  edition: 'December 2026',
  metric: 'অর্জিত পয়েন্ট: ৪৮০ | GPA 5.00',
  sigMode: 'ceo', // 'none' | 'ceo' | 'cert3' | 'ec3'
  message: '',
  top3Year: 2027,
  top3Month: '',
  top3: [
    { memberId: '', pts: '' },
    { memberId: '', pts: '' },
    { memberId: '', pts: '' }
  ]
};

const PST_ORGS = ['HBAYEF', 'TALENTOVA', 'GENIUS X', 'NB EXCELSTAR PLATFORM', 'HBAYEF_EC'];
const PST_MONTHS = ['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];

function _pstGetDesText(mid) {
  const raw = Array.isArray(A_DES) ? A_DES.filter(d => d.member_id === mid) : ((A_DES && A_DES[mid]) || []);
  const prim = raw.find(d => d.is_primary) || raw[0];
  return prim ? `${prim.title_full || prim.title || 'Board Member'} • ${prim.organization || 'HBAYEF'}` : 'Executive Board Member • HBAYEF';
}

function _pstVaultList() {
  if (Array.isArray(A_VAULT_SIGS)) return A_VAULT_SIGS;
  if (A_VAULT_SIGS && typeof A_VAULT_SIGS === 'object') return Object.values(A_VAULT_SIGS);
  return [];
}

function _pstPickSigs(mode) {
  if (mode === 'none') return [];
  const all = _pstVaultList();
  const findBy = keys => all.filter(s => keys.includes(s.id || s.sig_key || s.slot_key));
  if (mode === 'cert3') {
    const arr = findBy(['CERT_SIG_1', 'CERT_SIG_2', 'CERT_SIG_3', 'CERT_CEO_SIG']);
    if (arr.length) return arr.slice(0, 3);
  }
  if (mode === 'ec3') {
    const arr = findBy(['EL_CEO_SIG', 'EL_CEC_SIG', 'EL_EC_SIG']);
    if (arr.length) return arr.slice(0, 3);
  }
  const ceo = all.find(s => ['CERT_SIG_1', 'CERT_CEO_SIG', 'EL_CEO_SIG'].includes(s.id || s.sig_key || s.slot_key)) || all[0];
  if (ceo) return [ceo];
  return [{
    signature_url: (typeof A_SIG !== 'undefined' && A_SIG?.signature_url) || '',
    signer_name: 'Hridoy Barua Akash',
    signer_title: (typeof A_SIG !== 'undefined' && A_SIG?.signer_title) || 'Founder Chairman & CEO'
  }];
}

function getTodaysBirthdays() {
  const now = new Date();
  const todayMD = `${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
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
    <div class="card-3d" style="background:linear-gradient(135deg,#00388C,rgba(79,163,0,.45));border:1.5px solid #6DD400;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">
      <div style="display:flex;align-items:center;gap:12px">
        <div style="font-size:28px">🎂</div>
        <div>
          <span class="badge badge-green" style="font-size:10px">TODAY'S BIRTHDAY ALERT</span>
          <div class="bn" style="font-size:14.5px;font-weight:800;color:#fff;margin-top:3px">
            আজ ${bdays.map(b => `<span style="color:#6DD400">${esc(b.full_name_bn)} (${esc(b.full_name_en)})</span>`).join(', ')}-এর শুভ জন্মদিন!
          </div>
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:7px">
        ${bdays.map(b => `<button onclick="openPosterForMember('${b.id}','bday')" class="btn btn-green bn" style="padding:7px 13px;font-size:12px">🎨 ${esc((b.full_name_en || '').split(' ')[0])}-এর পোস্টার বানান</button>`).join('')}
      </div>
    </div>`;
}

function openPosterForMember(mid, type = 'bday') {
  PST_STATE.memberId = mid;
  PST_STATE.type = type;
  PST_STATE.message = '';
  swAdmTab('pst');
}

function getDefaultPosterMessage(m, type) {
  if (type === 'top3') {
    return `সাংগঠনিক দক্ষতা, নিয়মিত সক্রিয়তা ও নেতৃত্বের অসামান্য অবদানের স্বীকৃতিস্বরূপ "${PST_STATE.edition}"-এর সেরা ৩ বোর্ড মেম্বারকে জানাই আন্তরিক অভিনন্দন।`;
  }
  if (!m) return '';
  if (type === 'bday') {
    return `হৃদয় বড়ুয়া আকাশ ইয়ুথ অ্যান্ড এডুকেশন ফাউন্ডেশন (HBAYEF) পরিবারের পক্ষ থেকে ${m.full_name_bn || m.full_name_en}-কে জানাই জন্মদিনের আন্তরিক শুভেচ্ছা ও অভিনন্দন। আপনার আগামীর পথচলা হোক সাফল্যমণ্ডিত ও অনুপ্রেরণাদায়ক।`;
  }
  return `সাংগঠনিক দক্ষতা, নিষ্ঠা ও অসামান্য অবদানের স্বীকৃতিস্বরূপ ${m.full_name_bn || m.full_name_en}-কে "${PST_STATE.edition}"-এর সেরা বোর্ড মেম্বার (Best Board Member) হিসেবে সম্মাননা প্রদান করা হলো।`;
}

function mountPosterStudio() {
  const host = $('ap-pst');
  if (!host) return;
  const activeMems = (A_MEMS || []).filter(m => m.status !== 'Former');
  const bdays = getTodaysBirthdays();

  if (!PST_STATE.memberId || !activeMems.some(m => m.id === PST_STATE.memberId)) {
    PST_STATE.memberId = bdays[0]?.id || activeMems[0]?.id || '';
  }
  const selM = activeMems.find(m => m.id === PST_STATE.memberId) || activeMems[0];
  if (!PST_STATE.message) PST_STATE.message = getDefaultPosterMessage(selM, PST_STATE.type);

  const isTop3 = PST_STATE.type === 'top3';
  const memOpts = (selectedId, ph) =>
    `<option value="">${ph}</option>` +
    activeMems.map(m => {
      const isBday = bdays.some(b => b.id === m.id);
      return `<option value="${m.id}" ${m.id === selectedId ? 'selected' : ''}>${isBday ? '🎂 [TODAY] ' : ''}${esc(m.full_name_en)} (${esc(m.member_code || 'No ID')})</option>`;
    }).join('');

  const top3Controls = isTop3 ? `
    <div style="padding:10px;border-radius:10px;background:rgba(0,56,140,.28);border:1px solid rgba(109,212,0,.35)" class="stack">
      <div class="bn" style="font-size:12px;font-weight:800;color:#6DD400">লিডারবোর্ড থেকে অটো টপ ৩ লোড করুন</div>
      <div class="grid-2">
        <select class="inp" onchange="PST_STATE.top3Year=+this.value">
          ${[2026, 2027, 2028].map(y => `<option value="${y}" ${PST_STATE.top3Year === y ? 'selected' : ''}>${y}</option>`).join('')}
        </select>
        <select class="inp" onchange="PST_STATE.top3Month=this.value">
          <option value="">বার্ষিক (সারা বছর)</option>
          ${PST_MONTHS.map((mn, i) => `<option value="${i + 1}" ${String(PST_STATE.top3Month) === String(i + 1) ? 'selected' : ''}>${mn}</option>`).join('')}
        </select>
      </div>
      <button onclick="autoLoadPosterTop3()" class="btn btn-royal bn">⚡ টপ ৩ অটো লোড করুন</button>
    </div>
    ${[0, 1, 2].map(i => `
      <div style="display:grid;grid-template-columns:1fr 92px;gap:6px">
        <select class="inp" onchange="PST_STATE.top3[${i}].memberId=this.value;renderPosterPreviewCard()">${memOpts(PST_STATE.top3[i].memberId, `-- র‍্যাংক #${i + 1} --`)}</select>
        <input class="inp" placeholder="PTS" value="${esc(PST_STATE.top3[i].pts)}" oninput="PST_STATE.top3[${i}].pts=this.value;renderPosterPreviewCard()" />
      </div>`).join('')}
  ` : `
    <div>
      <label class="bn" style="font-size:11.5px;color:#A6F456;font-weight:700">মেম্বার নির্বাচন করুন</label>
      <select id="pst-mem" onchange="onPosterMemberSelect(this.value)" class="inp">${memOpts(PST_STATE.memberId, '-- মেম্বার নির্বাচন --')}</select>
    </div>
    ${PST_STATE.type === 'best' ? `
      <div>
        <label class="bn" style="font-size:11.5px;color:#A6F456;font-weight:700">পয়েন্ট / GPA ব্যাজ</label>
        <input id="pst-met" value="${esc(PST_STATE.metric)}" oninput="PST_STATE.metric=this.value;renderPosterPreviewCard()" class="inp" />
      </div>` : ''}
  `;

  host.innerHTML = `
    <div class="grid-2" style="align-items:start">
      <div class="card-3d stack">
        <div>
          <span class="badge badge-green">4:5 HD Graphic Studio</span>
          <h2 class="bn" style="font-size:18px;font-weight:800;color:#6DD400;margin-top:6px">🎨 অটো জন্মদিন, Best Member ও টপ ৩ পোস্টার</h2>
          <p class="bn" style="font-size:12px;color:#CBD5E1">Royal Blue, Green, Red &amp; White ব্র্যান্ড স্ট্যান্ডার্ড • ১০৮০×১৩৫০ HD PNG।</p>
        </div>

        <div class="grid-2">
          <div>
            <label class="bn" style="font-size:11.5px;color:#A6F456;font-weight:700">পোস্টারের ধরন</label>
            <select id="pst-type" onchange="onPosterControlChange()" class="inp">
              <option value="bday" ${PST_STATE.type === 'bday' ? 'selected' : ''}>🎂 শুভ জন্মদিন (Birthday)</option>
              <option value="best" ${PST_STATE.type === 'best' ? 'selected' : ''}>🏆 Best Board Member (একক)</option>
              <option value="top3" ${PST_STATE.type === 'top3' ? 'selected' : ''}>🥇 Top 3 লিডারবোর্ড পোস্টার</option>
            </select>
          </div>
          <div>
            <label class="bn" style="font-size:11.5px;color:#A6F456;font-weight:700">সংস্থা / ব্র্যান্ড</label>
            <select id="pst-org" onchange="onPosterControlChange()" class="inp">
              ${PST_ORGS.map(o => `<option value="${o}" ${PST_STATE.orgKey === o ? 'selected' : ''}>${o}</option>`).join('')}
            </select>
          </div>
        </div>

        ${top3Controls}

        <div class="grid-2">
          <div>
            <label class="bn" style="font-size:11.5px;color:#A6F456;font-weight:700">সেশন / তারিখ ট্যাগ</label>
            <input id="pst-ed" value="${esc(PST_STATE.edition)}" oninput="PST_STATE.edition=this.value;renderPosterPreviewCard()" class="inp" />
          </div>
          <div>
            <label class="bn" style="font-size:11.5px;color:#A6F456;font-weight:700">স্বাক্ষর (Signature Vault)</label>
            <select class="inp" onchange="PST_STATE.sigMode=this.value;renderPosterPreviewCard()">
              <option value="ceo" ${PST_STATE.sigMode === 'ceo' ? 'selected' : ''}>CEO স্বাক্ষর</option>
              <option value="cert3" ${PST_STATE.sigMode === 'cert3' ? 'selected' : ''}>সার্টিফিকেট ভল্ট (১–৩)</option>
              <option value="ec3" ${PST_STATE.sigMode === 'ec3' ? 'selected' : ''}>নির্বাচন কমিশন (EC)</option>
              <option value="none" ${PST_STATE.sigMode === 'none' ? 'selected' : ''}>স্বাক্ষর ছাড়া</option>
            </select>
          </div>
        </div>

        <div>
          <label class="bn" style="font-size:11.5px;color:#A6F456;font-weight:700">শুভেচ্ছা বার্তা</label>
          <textarea id="pst-msg" rows="3" oninput="PST_STATE.message=this.value;renderPosterPreviewCard()" class="inp bn">${esc(PST_STATE.message)}</textarea>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:4px">
          <button onclick="downloadPosterPng()" class="btn btn-green bn" style="flex:1;padding:11px;font-size:13.5px">⬇️ Download HD (1080×1350)</button>
          <button onclick="copyPosterCaption()" class="btn btn-royal bn" style="padding:11px 14px;font-size:13px">📋 ক্যাপশন কপি</button>
        </div>
      </div>

      <div class="card-3d stack" style="align-items:center">
        <div class="row-between" style="width:100%">
          <span style="font-size:12px;font-weight:800;color:#6DD400">LIVE 4:5 HD PREVIEW (1080×1350)</span>
          <span class="badge badge-blue">Official Brand</span>
        </div>
        <div id="pst-preview-wrap" style="width:100%;display:flex;justify-content:center;overflow-x:auto"></div>
      </div>
    </div>`;
  renderPosterPreviewCard();
}

function onPosterMemberSelect(mid) {
  PST_STATE.memberId = mid;
  const m = (A_MEMS || []).find(x => x.id === mid);
  PST_STATE.message = getDefaultPosterMessage(m, PST_STATE.type);
  if ($('pst-msg')) $('pst-msg').value = PST_STATE.message;
  renderPosterPreviewCard();
}

function onPosterControlChange() {
  PST_STATE.type = $('pst-type').value;
  PST_STATE.orgKey = $('pst-org').value;
  const m = (A_MEMS || []).find(x => x.id === PST_STATE.memberId);
  if (PST_STATE.type === 'bday') {
    PST_STATE.edition = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  PST_STATE.message = getDefaultPosterMessage(m, PST_STATE.type);
  mountPosterStudio();
}

async function autoLoadPosterTop3() {
  try {
    let rows = [];
    const { data, error } = await sb.rpc('get_points_leaderboard', {
      p_year: PST_STATE.top3Year,
      p_month: PST_STATE.top3Month ? Number(PST_STATE.top3Month) : null
    });
    if (!error && Array.isArray(data) && data.length) {
      rows = data;
    } else {
      let q = sb.from('member_monthly_points').select('member_id,points').eq('point_year', PST_STATE.top3Year);
      if (PST_STATE.top3Month) q = q.eq('point_month', Number(PST_STATE.top3Month));
      const { data: raw } = await q;
      const sums = {};
      (raw || []).forEach(r => { sums[r.member_id] = (sums[r.member_id] || 0) + Number(r.points || 0); });
      rows = Object.keys(sums).map(id => ({ member_id: id, total_points: sums[id] })).sort((a, b) => b.total_points - a.total_points);
    }
    if (!rows.length) return hbToast('এই সময়ের জন্য কোনো পয়েন্ট পাওয়া যায়নি।', 'error');
    [0, 1, 2].forEach(i => {
      const r = rows[i];
      PST_STATE.top3[i] = r ? { memberId: r.member_id, pts: `${r.total_points ?? r.points ?? 0} PTS` } : { memberId: '', pts: '' };
    });
    PST_STATE.edition = PST_STATE.top3Month ? `${PST_MONTHS[Number(PST_STATE.top3Month) - 1]} ${PST_STATE.top3Year}` : `Annual ${PST_STATE.top3Year}`;
    PST_STATE.message = getDefaultPosterMessage(null, 'top3');
    mountPosterStudio();
    hbToast('টপ ৩ অটো লোড হয়েছে!', 'success');
  } catch (e) {
    hbToast('লোড ব্যর্থ: ' + e.message, 'error');
  }
}

function renderPosterPreviewCard() {
  const wrap = $('pst-preview-wrap');
  if (!wrap) return;
  const orgList = typeof A_ORGLIST !== 'undefined' ? A_ORGLIST : [];
  const orgObj = orgList.find(o => o.org_key === PST_STATE.orgKey) || orgList.find(o => o.org_key === 'HBAYEF') || {};
  const orgLogo = orgObj.logo_url || '';
  const sigs = _pstPickSigs(PST_STATE.sigMode);

  const sigRow = sigs.length ? `
    <div style="display:flex;justify-content:${sigs.length === 1 ? 'flex-end' : 'space-around'};align-items:flex-end;gap:12px;width:100%;z-index:2">
      ${sigs.map(s => `
        <div style="text-align:center;min-width:135px">
          <div style="height:34px;display:flex;align-items:flex-end;justify-content:center">
            ${s.signature_url ? `<img src="${esc(s.signature_url)}" crossorigin="anonymous" style="max-height:32px;max-width:115px;object-fit:contain;filter:brightness(0) invert(1)">` : ''}
          </div>
          <div style="border-top:1.5px solid #6DD400;padding-top:3px;font-size:10px">
            <b style="color:#FFFFFF">${esc(s.signer_name || 'Authorized Signatory')}</b>
            <div style="font-size:8.5px;color:#CBD5E1">${esc(s.signer_title || '')}</div>
          </div>
        </div>`).join('')}
    </div>` : '';

  let centerHtml = '';
  if (PST_STATE.type === 'top3') {
    const rankCols = ['#4FA300', '#00388C', '#E10600'];
    const cards = [0, 1, 2].map(i => {
      const slot = PST_STATE.top3[i] || {};
      const m = (A_MEMS || []).find(x => x.id === slot.memberId);
      const nm = m ? m.full_name_en : `র‍্যাংক #${i + 1} মেম্বার`;
      const bn = m ? m.full_name_bn : '';
      const dg = m ? _pstGetDesText(m.id) : 'Executive Board Member • HBAYEF';
      return `<div style="display:flex;align-items:center;gap:12px;background:rgba(4,16,38,.86);border:1.5px solid ${i === 0 ? '#6DD400' : 'rgba(255,255,255,.22)'};border-left:6px solid ${rankCols[i]};border-radius:12px;padding:10px 12px">
        <div style="min-width:34px;height:34px;border-radius:8px;background:${rankCols[i]};color:#FFF;font-weight:900;font-size:15px;display:flex;align-items:center;justify-content:center">#${i + 1}</div>
        <div style="width:54px;height:62px;border-radius:10px;border:2px solid ${rankCols[i]};background:#041026;overflow:hidden;flex-shrink:0">
          ${m?.photo_url ? `<img src="${esc(m.photo_url)}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:contain">` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-weight:900;color:#FFF">${esc(nm.charAt(0))}</div>`}
        </div>
        <div style="flex:1;min-width:0">
          <div style="font-size:14.5px;font-weight:800;color:#FFF;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(nm)}</div>
          ${bn ? `<div class="bn" style="font-size:12px;color:#6DD400;font-weight:700">${esc(bn)}</div>` : ''}
          <div style="font-size:10px;color:#CBD5E1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(dg)}</div>
        </div>
        <div style="background:#4FA300;color:#FFF;padding:5px 9px;border-radius:7px;font-size:11.5px;font-weight:800;white-space:nowrap">${esc(slot.pts || '0 PTS')}</div>
      </div>`;
    }).join('');

    centerHtml = `
      <div style="text-align:center;z-index:2">
        <span style="display:inline-block;background:#4FA300;color:#FFF;font-size:10px;font-weight:800;padding:4px 14px;border-radius:99px;letter-spacing:.7px">TOP 3 PERFORMERS • OFFICIAL LEADERBOARD</span>
        <div class="bn" style="font-size:26px;font-weight:900;color:#FFFFFF;margin-top:6px">সেরা ৩ বোর্ড মেম্বার সম্মাননা</div>
        <div style="font-size:10.5px;color:#6DD400;font-weight:700">${esc(PST_STATE.edition).toUpperCase()} • EXCELLENCE &amp; LEADERSHIP</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;z-index:2">${cards}</div>`;
  } else {
    const m = (A_MEMS || []).find(x => x.id === PST_STATE.memberId);
    if (!m) { wrap.innerHTML = '<div class="bn" style="color:#94A3B8;padding:30px">কোনো মেম্বার পাওয়া যায়নি।</div>'; return; }
    const isBday = PST_STATE.type === 'bday';
    const desText = _pstGetDesText(m.id);
    const pillBg = isBday ? '#E10600' : '#4FA300';

    centerHtml = `
      <div style="text-align:center;z-index:2">
        <span style="display:inline-block;background:${pillBg};color:#FFF;font-size:10.5px;font-weight:800;padding:4px 14px;border-radius:99px;letter-spacing:.7px">${isBday ? '🎂 HAPPY BIRTHDAY GREETINGS 🎂' : '🏆 BEST BOARD MEMBER AWARD 🏆'}</span>
        <div class="bn" style="font-size:30px;font-weight:900;color:#FFFFFF;line-height:1.15;margin-top:6px">${isBday ? 'শুভ জন্মদিন!' : 'BEST BOARD MEMBER'}</div>
        <div style="font-size:10.5px;font-weight:700;color:#6DD400;letter-spacing:.8px">${isBday ? 'WISHING YOU A YEAR OF EXCELLENCE & LEADERSHIP' : esc(PST_STATE.edition).toUpperCase() + ' • HONOUR & RECOGNITION'}</div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:center;text-align:center;background:rgba(4,16,38,.82);border:1.5px solid rgba(109,212,0,.55);border-radius:16px;padding:16px 18px;z-index:2">
        <div style="width:152px;height:178px;border-radius:14px;border:3.5px solid #6DD400;background:#041026;overflow:hidden;box-shadow:0 8px 22px rgba(0,0,0,.55)">
          <img src="${esc(m.photo_url)}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:contain">
        </div>
        <div style="font-size:10.5px;font-weight:800;color:#6DD400;font-family:monospace;margin-top:10px">ID: ${esc(m.member_code || 'HBAYEF-MEMBER')}</div>
        <div style="font-size:21px;font-weight:900;color:#FFFFFF;margin-top:2px">${esc(m.full_name_en)}</div>
        <div class="bn" style="font-size:16px;font-weight:700;color:#6DD400;margin-top:1px">${esc(m.full_name_bn)}</div>
        <div style="margin-top:7px;display:inline-block;background:#00388C;border:1px solid #6DD400;color:#FFF;font-size:11px;font-weight:700;padding:4px 12px;border-radius:7px">${esc(desText)}</div>
        ${!isBday && PST_STATE.metric ? `<div style="margin-top:8px;background:#4FA300;color:#FFF;font-size:11.5px;font-weight:800;padding:4px 14px;border-radius:99px">${esc(PST_STATE.metric)}</div>` : ''}
        <div style="font-size:11px;color:#CBD5E1;margin-top:6px">📍 ${esc(m.district || 'Bangladesh')} &nbsp;•&nbsp; 🩸 ${esc(m.blood_group || 'N/A')}</div>
      </div>`;
  }

  wrap.innerHTML = `
    <div id="hb-poster-canvas" style="width:540px;min-width:540px;height:675px;background:linear-gradient(160deg,#00388C 0%,#05193D 55%,#030B1A 100%);border:4px solid #6DD400;border-radius:16px;padding:20px 22px;box-sizing:border-box;position:relative;color:#FFF;display:flex;flex-direction:column;justify-content:space-between;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;overflow:hidden">
      <div style="position:absolute;top:0;left:0;right:0;height:6px;background:linear-gradient(90deg,#00388C,#4FA300,#6DD400,#E10600)"></div>

      <div style="display:flex;align-items:center;justify-content:space-between;z-index:2">
        <div style="display:flex;align-items:center;gap:10px">
          ${orgLogo ? `<img src="${esc(orgLogo)}" crossorigin="anonymous" style="width:46px;height:46px;border-radius:10px;background:#FFF;padding:3px;object-fit:contain">` : ''}
          <div>
            <div style="font-size:14px;font-weight:900;color:#FFFFFF;letter-spacing:.4px">${esc(PST_STATE.orgKey)}</div>
            <div style="font-size:9.5px;color:#CBD5E1">Hridoy Barua Akash Youth &amp; Education Foundation</div>
          </div>
        </div>
        <span style="background:#E10600;color:#FFF;font-size:10px;font-weight:800;padding:5px 11px;border-radius:99px">${esc(PST_STATE.edition)}</span>
      </div>

      ${centerHtml}

      <div class="bn" style="background:rgba(0,56,140,.42);border-left:4px solid #6DD400;padding:9px 13px;border-radius:8px;font-size:11.5px;line-height:1.5;color:#F8FAFC;text-align:center;z-index:2">
        "${esc(PST_STATE.message)}"
      </div>

      <div style="display:flex;flex-direction:column;gap:8px;z-index:2">
        ${sigRow}
        <div style="display:flex;justify-content:space-between;align-items:center;border-top:1px solid rgba(255,255,255,.18);padding-top:7px;font-size:9.5px;color:#CBD5E1">
          <span>Official Digital Publication • HBAYEF Foundation OS</span>
          <span style="color:#6DD400;font-weight:800">Together for Youth &amp; Education</span>
        </div>
      </div>
    </div>`;
}

async function downloadPosterPng() {
  const el = $('hb-poster-canvas');
  const m = (A_MEMS || []).find(x => x.id === PST_STATE.memberId);
  if (!el || typeof html2canvas !== 'function') return hbToast('পোস্টার ইঞ্জিন প্রস্তুত নয়।', 'error');
  try {
    hbToast('HD পোস্টার (1080×1350) তৈরি হচ্ছে...');
    const canvas = await html2canvas(el, { scale: 2, useCORS: true, allowTaint: true, backgroundColor: '#030B1A' });
    const link = document.createElement('a');
    const prefix = PST_STATE.type === 'bday' ? 'Birthday' : (PST_STATE.type === 'top3' ? 'Top3_Leaderboard' : 'Best_Board_Member');
    link.download = `HBAYEF_${prefix}_${PST_STATE.type === 'top3' ? PST_STATE.top3Year : (m?.full_name_en || 'Member').replace(/\s+/g, '_')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    if (typeof hbLogActivity === 'function') {
      try { await hbLogActivity('Master Admin', 'CEO', 'master_admin', 'POSTER', 'EXPORT_POSTER', `${prefix} poster`); } catch (_) {}
    }
    hbToast('HD পোস্টার ডাউনলোড হয়েছে!', 'success');
  } catch (err) {
    hbToast('ডাউনলোড ব্যর্থ: ' + err.message, 'error');
  }
}

function copyPosterCaption() {
  let caption = '';
  if (PST_STATE.type === 'top3') {
    const lines = [0, 1, 2].map(i => {
      const m = (A_MEMS || []).find(x => x.id === PST_STATE.top3[i]?.memberId);
      return m ? `#${i + 1} ${m.full_name_bn || m.full_name_en} (${PST_STATE.top3[i].pts || ''})` : '';
    }).filter(Boolean).join('\n');
    caption = `🏆 সেরা ৩ বোর্ড মেম্বার সম্মাননা (${PST_STATE.edition})\n\n${lines}\n\n${PST_STATE.message}\n\n#HBAYEF #YouthLeadership #${PST_STATE.orgKey.replace(/\s+/g, '')}`;
  } else {
    const m = (A_MEMS || []).find(x => x.id === PST_STATE.memberId);
    if (!m) return;
    const header = PST_STATE.type === 'bday'
      ? `🎂 শুভ জন্মদিন ${m.full_name_bn} (${m.full_name_en})! 🎉`
      : `🏆 অভিনন্দন! Best Board Member (${PST_STATE.edition}) — ${m.full_name_bn} (${m.full_name_en}) 🌟`;
    const des = typeof getMemberPrimaryDes === 'function' ? getMemberPrimaryDes(m.id) : _pstGetDesText(m.id);
    caption = `${header}\n\n${PST_STATE.message}\n\n🆔 Member ID: ${m.member_code || 'HBAYEF'}\n📌 ${des}\n\n#HBAYEF #YouthLeadership #${PST_STATE.orgKey.replace(/\s+/g, '')}`;
  }
  navigator.clipboard.writeText(caption).then(() => hbToast('ফেসবুক ক্যাপশন কপি হয়েছে!', 'success'));
}
