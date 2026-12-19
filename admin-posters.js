/* HBAYEF Foundation OS — Unique Concept 4:5 Poster Studio (admin-posters.js) */
let PST_STATE = {
  type: 'bday', // 'bday' | 'best' | 'appoint' | 'national' | 'top3'
  memberId: '',
  orgKey: 'HBAYEF',
  edition: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
  headline: 'শুভ জন্মদিন!',
  subhead: 'WARMEST BIRTHDAY WISHES',
  metric: 'বার্ষিক পয়েন্ট: ৪৯০ | GPA 5.00',
  natDate: '১৬ ডিসেম্বর',
  customPhoto: '',
  message: '',
  sigIds: [],
  top3Year: new Date().getFullYear() >= 2027 ? new Date().getFullYear() : 2027,
  top3Month: '',
  top3: [{ memberId: '', pts: '' }, { memberId: '', pts: '' }, { memberId: '', pts: '' }]
};

const PST_ORGS = ['HBAYEF', 'TALENTOVA', 'GENIUS X', 'NB EXCELSTAR PLATFORM', 'HBAYEF_EC'];
const PST_MONTHS = ['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];

function _pstDes(mid) {
  const raw = Array.isArray(window.A_DES) ? A_DES.filter(d => String(d.member_id) === String(mid)) : ((window.A_DES && A_DES[mid]) || []);
  const prim = raw.find(d => d.is_primary) || raw[0];
  return prim ? `${prim.title_full || prim.title || 'Board Member'} • ${prim.organization || 'HBAYEF'}` : 'Executive Board Member • HBAYEF';
}

function _pstOrg(key) {
  const list = Array.isArray(window.A_ORGLIST) ? A_ORGLIST : [];
  const hit = list.find(o => o.org_key === key) || list.find(o => o.org_key === 'HBAYEF') || {};
  return { key, name: hit.org_name || key, logo: hit.logo_url || '' };
}

function _pstAllSigs() {
  const pool = window.A_VAULT_SIGS || (window._DOC && _DOC.sigs) || [];
  return Array.isArray(pool) ? pool : Object.values(pool || {});
}

async function _pstEnsureSigs() {
  if (_pstAllSigs().length) return;
  try {
    const { data } = await sb.from('portal_signatures').select('*').order('updated_at', { ascending: true });
    if (Array.isArray(data) && data.length) window.A_VAULT_SIGS = data;
  } catch (_) {}
}

function _pstSigsHtml(darkText = true) {
  const all = _pstAllSigs();
  const chosen = (PST_STATE.sigIds || []).map(id => all.find(s => String(s.id) === String(id))).filter(Boolean);
  if (!chosen.length) return '';
  const txtCol = darkText ? '#061838' : '#FFFFFF';
  const subCol = darkText ? '#475569' : '#CBD5E1';
  const lineCol = darkText ? '#061838' : '#C8A24A';
  return `<div style="display:flex;justify-content:${chosen.length === 1 ? 'flex-end' : 'space-around'};align-items:flex-end;gap:12px;width:100%">
    ${chosen.map(s => `<div style="text-align:center;min-width:128px">
      <div style="height:30px;display:flex;align-items:flex-end;justify-content:center">
        ${s.signature_url ? `<img src="${esc(s.signature_url)}" crossorigin="anonymous" style="max-height:28px;max-width:112px;object-fit:contain;${darkText ? '' : 'filter:brightness(0) invert(1)'}">` : ''}
      </div>
      <div style="border-top:1.2px solid ${lineCol};padding-top:3px;font-size:9.8px;font-weight:800;color:${txtCol}">${esc(s.signer_name || 'Authorized')}</div>
      <div class="bn" style="font-size:8.2px;color:${subCol}">${esc(s.signer_title || '')}</div>
    </div>`).join('')}
  </div>`;
}

function getTodaysBirthdays() {
  const now = new Date();
  const md = `${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  return (window.A_MEMS || []).filter(m => m.status !== 'Former' && m.dob && String(m.dob).slice(5, 10) === md);
}

function renderBirthdayAlertBanner() {
  const bar = $('bday-alert-bar');
  if (!bar) return;
  const bdays = getTodaysBirthdays();
  if (!bdays.length) { bar.classList.add('hidden'); bar.innerHTML = ''; return; }
  bar.classList.remove('hidden');
  bar.innerHTML = `<div class="card-3d" style="background:linear-gradient(125deg,#061838,#00388C 70%,rgba(79,163,0,.45));border:1.5px solid #6DD400;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">
    <div style="display:flex;align-items:center;gap:12px">
      <div style="font-size:28px">🎂</div>
      <div>
        <span class="badge badge-green" style="font-size:10px">TODAY'S BIRTHDAY ALERT</span>
        <div class="bn" style="font-size:14.5px;font-weight:800;color:#FFF;margin-top:3px">আজ ${bdays.map(b => `<span style="color:#6DD400">${esc(b.full_name_bn || b.full_name_en)}</span>`).join(', ')}-এর শুভ জন্মদিন!</div>
      </div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:7px">
      ${bdays.map(b => `<button onclick="openPosterForMember('${b.id}','bday')" class="btn btn-green bn" style="padding:7px 13px;font-size:12px">🎨 ${esc((b.full_name_en || '').split(' ')[0])}-এর পোস্টার</button>`).join('')}
    </div>
  </div>`;
}

function openPosterForMember(mid, type = 'bday') {
  PST_STATE.memberId = mid;
  PST_STATE.type = type;
  PST_STATE.message = '';
  if (typeof swAdmTab === 'function') swAdmTab('pst');
}

function getDefaultPosterPreset(m, type) {
  const bn = m ? (m.full_name_bn || m.full_name_en) : 'সদস্য';
  if (type === 'bday') return {
    headline: 'শুভ জন্মদিন!', subhead: 'CELEBRATING ANOTHER YEAR OF LEADERSHIP',
    message: `হৃদয় বড়ুয়া আকাশ ইয়ুথ অ্যান্ড এডুকেশন ফাউন্ডেশন (HBAYEF) পরিবারের পক্ষ থেকে ${bn}-কে জানাই জন্মদিনের আন্তরিক শুভেচ্ছা ও ভালোবাসা। আপনার আগামীর পথচলা হোক আনন্দময় ও সাফল্যমণ্ডিত।`
  };
  if (type === 'best') return {
    headline: 'BEST BOARD MEMBER', subhead: 'RECOGNITION OF EXCELLENCE & DEDICATION',
    message: `সাংগঠনিক দক্ষতা, ধারাবাহিক নিষ্ঠা ও নেতৃত্বের অসামান্য অবদানের স্বীকৃতিস্বরূপ ${bn}-কে "${PST_STATE.edition}"-এর সেরা বোর্ড মেম্বার সম্মাননা প্রদান করা হলো।`
  };
  if (type === 'appoint') return {
    headline: 'OFFICIAL APPOINTMENT', subhead: 'NEW LEADERSHIP RESPONSIBILITY',
    message: `দক্ষতা, সততা ও সাংগঠনিক নেতৃত্বের প্রতি আস্থা রেখে ${bn}-কে আনুষ্ঠানিকভাবে নতুন দায়িত্বে নিয়োগ প্রদান করা হলো। আপনার নেতৃত্বে সংগঠন আরও এগিয়ে যাবে বলে আমরা আশাবাদী।`
  };
  if (type === 'national') return {
    headline: 'মহান বিজয় দিবস', subhead: 'SALUTING THE HEROES OF OUR INDEPENDENCE',
    message: 'লাখো শহীদের রক্তে অর্জিত স্বাধীনতার চেতনায় উজ্জীবিত হয়ে শিক্ষিত, মানবিক ও নেতৃত্বশীল তরুণ সমাজ গড়ে তুলতে HBAYEF প্রতিশ্রুতিবদ্ধ।'
  };
  return {
    headline: 'সেরা ৩ বোর্ড মেম্বার', subhead: 'OFFICIAL PERFORMANCE LEADERBOARD',
    message: `ধারাবাহিক সক্রিয়তা ও সাংগঠনিক উৎকর্ষতার স্বীকৃতিস্বরূপ "${PST_STATE.edition}"-এর শীর্ষ ৩ বোর্ড মেম্বারকে জানাই আন্তরিক অভিনন্দন।`
  };
}
async function mountPosterStudio() {
  const host = $('ap-pst'); if (!host) return;
  await _pstEnsureSigs();
  const activeMems = (window.A_MEMS || []).filter(m => m.status !== 'Former');
  const bdays = getTodaysBirthdays();

  if (!PST_STATE.memberId || !activeMems.some(m => String(m.id) === String(PST_STATE.memberId))) {
    PST_STATE.memberId = bdays[0]?.id || activeMems[0]?.id || '';
  }
  const selM = activeMems.find(m => String(m.id) === String(PST_STATE.memberId)) || activeMems[0];
  if (!PST_STATE.message) Object.assign(PST_STATE, getDefaultPosterPreset(selM, PST_STATE.type));

  const memOpts = (cur, ph) => `<option value="">${ph}</option>` + activeMems.map(m => {
    const isB = bdays.some(b => b.id === m.id);
    return `<option value="${m.id}" ${String(m.id) === String(cur) ? 'selected' : ''}>${isB ? '🎂 ' : ''}${esc(m.full_name_en)} (${esc(m.member_code || '')})</option>`;
  }).join('');

  const sigs = _pstAllSigs();
  const sigBox = `<div style="padding:8px 10px;border-radius:10px;background:rgba(3,12,28,.75);border:1px solid rgba(109,212,0,.25)">
    <div class="bn" style="font-size:11.5px;color:#A6F456;font-weight:700;margin-bottom:5px">✍️ স্বাক্ষর যুক্ত করুন (ঐচ্ছিক • ১–৩টি)</div>
    <div style="display:flex;flex-wrap:wrap;gap:6px">
      ${sigs.map(s => {
        const on = (PST_STATE.sigIds || []).includes(String(s.id));
        return `<label style="font-size:11px;padding:4px 8px;border-radius:7px;background:${on ? 'rgba(79,163,0,.28)' : 'rgba(255,255,255,.06)'};border:1px solid ${on ? '#6DD400' : 'rgba(255,255,255,.12)'};cursor:pointer"><input type="checkbox" ${on ? 'checked' : ''} onchange="pstToggleSig('${esc(s.id)}',this.checked)"> ${esc(s.signer_name || s.id)}</label>`;
      }).join('') || '<span class="bn" style="font-size:11px;color:#94A3B8">ডকুমেন্ট ট্যাব থেকে স্বাক্ষর যোগ করুন</span>'}
    </div>
  </div>`;

  let ctxFields = '';
  if (PST_
  
