/* HBAYEF Foundation OS — Luxury 9-Theme Editorial 4:5 HD Poster Studio (admin-posters.js) */
window.PST_STATE = window.PST_STATE || {
  type: 'bday', org: 'HBAYEF', mid: '',
  ed: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
  headline: '', metric: '499 PTS • GPA 5.00', msg: '', sig: 'ceo', yr: 2027, mo: '',
  t3: [{ id: '', pts: '' }, { id: '', pts: '' }, { id: '', pts: '' }]
};

const _PST_M = ['জানু','ফেব্রু','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টে','অক্টো','নভে','ডিসে'];

const _PST_MODES = [
  ['bday',         '🎂 শুভ জন্মদিন (Luxury Arch)'],
  ['best',         '🏆 Best Board Member (Royal Gala)'],
  ['top3',         '🥇 Top 3 লিডারবোর্ড (Podium)'],
  ['appt',         '📌 Official Appointment (Decree)'],
  ['victory',      '🇧🇩 মহান বিজয় দিবস (১৬ ডিসেম্বর)'],
  ['independence', '🌅 মহান স্বাধীনতা দিবস (২৬ মার্চ)'],
  ['ekushey',      '🕊️ অমর একুশে (২১শে ফেব্রুয়ারি)'],
  ['boishakh',     '🌺 পহেলা বৈশাখ (বাংলা নববর্ষ)'],
  ['eid',          '🌙 ঈদ মোবারক (Royal Crescent)']
];

const _PST_DAY_DEFAULTS = {
  victory:      { ed: '১৬ ডিসেম্বর • মহান বিজয় দিবস', head: 'মহান বিজয় দিবস', msg: 'লাখো শহীদের রক্তে অর্জিত স্বাধীনতার চেতনায় গড়ে উঠুক আলোকিত ও সমৃদ্ধ বাংলাদেশ। সকল বীর মুক্তিযোদ্ধাদের প্রতি বিনম্র শ্রদ্ধা।' },
  independence: { ed: '২৬ মার্চ • মহান স্বাধীনতা দিবস', head: 'মহান স্বাধীনতা দিবস', msg: 'স্বাধীনতার অনির্বাণ চেতনায় শিক্ষা, নেতৃত্ব ও মানবিকতার পথে এগিয়ে যাক প্রিয় বাংলাদেশ। সকলকে মহান স্বাধীনতা দিবসের শুভেচ্ছা।' },
  ekushey:      { ed: '২১শে ফেব্রুয়ারি • আন্তর্জাতিক মাতৃভাষা দিবস', head: 'অমর একুশে', msg: 'মায়ের ভাষার মর্যাদা রক্ষায় যাঁরা প্রাণ উৎসর্গ করেছেন, সেই সকল ভাষা শহীদের প্রতি জানাই গভীর শ্রদ্ধা ও ভালোবাসা।' },
  boishakh:     { ed: '১লা বৈশাখ • শুভ বাংলা নববর্ষ', head: 'শুভ নববর্ষ', msg: 'পুরোনো বছরের সকল গ্লানি মুছে নতুন বছর বয়ে আনুক অনাবিল আনন্দ, শান্তি ও সমৃদ্ধি। HBAYEF পরিবারের পক্ষ থেকে নববর্ষের শুভেচ্ছা।' },
  eid:          { ed: 'ঈদ মোবারক • HBAYEF পরিবার', head: 'ঈদ মোবারক', msg: 'ত্যাগ, ভ্রাতৃত্ববোধ ও আনন্দের বার্তা নিয়ে আসুক পবিত্র ঈদ। আপনার ও আপনার পরিবারের সকলের জীবন হোক আনন্দময় ও কল্যাণময়।' }
};

function _pstDes(id) {
  const r = Array.isArray(window.A_DES) ? A_DES.filter(d => String(d.member_id) === String(id)) : ((window.A_DES && A_DES[id]) || []);
  const p = r.find(d => d.is_primary) || r[0];
  return p ? `${p.title_full || p.title || 'Board Member'} • ${p.organization || 'HBAYEF'}` : 'Executive Board Member • HBAYEF';
}

function _pstLogo(k) {
  const list = Array.isArray(window.A_ORGLIST) ? window.A_ORGLIST : [];
  return (list.find(o => o.org_key === k) || list.find(o => o.org_key === 'HBAYEF') || {}).logo_url || '';
}

function _pstSigs(mode) {
  if (mode === 'none') return [];
  const arr = Array.isArray(window.A_VAULT_SIGS) ? window.A_VAULT_SIGS : Object.values(window.A_VAULT_SIGS || {});
  if (mode === '2sig' && arr.length) return arr.slice(0, 2);
  const ceo = arr.find(s => /CEO|SIG_1/i.test(String(s?.id || s?.sig_key || ''))) || arr[0];
  if (ceo) return [ceo];
  return window.A_SIG?.signature_url ? [{ signature_url: A_SIG.signature_url, signer_name: 'Hridoy Barua Akash', signer_title: A_SIG.signer_title || 'Founder Chairman & CEO' }] : [];
}

// Crisp White/Ivory Signature Plate — NEVER causes white-box bug on dark posters!
function _pstSigPlate(sigs, orgName) {
  const footLeft = `<div><div style="font-size:10px;font-weight:900;color:#061838;letter-spacing:.6px">${esc(orgName)}</div><div style="font-size:8.5px;color:#475569">Hridoy Barua Akash Youth &amp; Education Foundation</div></div>`;
  if (!sigs.length) {
    return `<div style="background:#FFFFFF;border-radius:12px;padding:10px 16px;display:flex;justify-content:space-between;align-items:center;border-top:3px solid #D4AF37;box-shadow:0 6px 18px rgba(0,0,0,.14)">${footLeft}<div style="font-size:9px;font-weight:800;color:#4FA300;letter-spacing:.8px">OFFICIAL EDITION</div></div>`;
  }
  return `<div style="background:#FFFFFF;border-radius:12px;padding:8px 16px;display:flex;justify-content:space-between;align-items:center;gap:10px;border-top:3px solid #D4AF37;box-shadow:0 6px 18px rgba(0,0,0,.15)">
    ${sigs.length === 1 ? footLeft : ''}
    <div style="display:flex;justify-content:${sigs.length === 1 ? 'flex-end' : 'space-around'};align-items:flex-end;gap:16px;flex:1">
      ${sigs.map(sg => `<div style="text-align:center;min-width:118px">
        ${sg.signature_url ? `<img src="${esc(sg.signature_url)}" crossorigin="anonymous" style="max-height:30px;max-width:120px;object-fit:contain;display:block;margin:0 auto 2px">` : '<div style="height:20px"></div>'}
        <div style="border-top:1.3px solid #061838;padding-top:2px;font-size:9.5px;font-weight:800;color:#061838;line-height:1.15">${esc(sg.signer_name || 'Authorized')}</div>
        <div style="font-size:7.8px;color:#475569;line-height:1.2">${esc(sg.signer_title || '')}</div>
      </div>`).join('')}
    </div>
  </div>`;
}

// Big, Proud Executive Logo Crest (66px–72px)
function _pstLogoCrest(logo, orgName, lightText = false) {
  return `<div style="display:flex;align-items:center;gap:12px">
    <div style="width:68px;height:68px;background:#FFFFFF;border-radius:15px;padding:5px;border:2px solid #D4AF37;box-shadow:0 8px 20px rgba(0,0,0,.22);display:flex;align-items:center;justify-content:center;flex-shrink:0">
      ${logo ? `<img src="${esc(logo)}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:contain;display:block">` : `<b style="font-size:18px;color:#00388C">HB</b>`}
    </div>
    <div>
      <div style="font-size:15px;font-weight:900;letter-spacing:.5px;color:${lightText ? '#FFFFFF' : '#061838'};line-height:1.1">${esc(orgName)}</div>
      <div style="font-size:9px;font-weight:700;color:${lightText ? '#E2C686' : '#4FA300'};letter-spacing:.4px;margin-top:2px">YOUTH &amp; EDUCATION FOUNDATION</div>
    </div>
  </div>`;
}

function _pstDefMsg(m, t) {
  if (_PST_DAY_DEFAULTS[t]) return _PST_DAY_DEFAULTS[t].msg;
  const n = m ? (m.full_name_bn || m.full_name_en) : 'সদস্য';
  if (t === 'bday') return `HBAYEF পরিবারের পক্ষ থেকে ${n}-কে জানাই জন্মদিনের আন্তরিক শুভেচ্ছা ও ভালোবাসা। আপনার আগামীর প্রতিটি দিন হোক আনন্দময় ও সাফল্যমণ্ডিত।`;
  if (t === 'best') return `ধারাবাহিক নিষ্ঠা, দূরদর্শী নেতৃত্ব ও অসামান্য সাংগঠনিক অবদানের স্বীকৃতিস্বরূপ ${n}-কে এই বিশেষ সম্মাননা প্রদান করা হলো।`;
  if (t === 'top3') return `${PST_STATE.ed}-এ অসাধারণ পারফরম্যান্সের মাধ্যমে শীর্ষ ৩ স্থানে জায়গা করে নেওয়া নেতৃত্ববৃন্দকে জানাই প্রাণঢালা অভিনন্দন।`;
  return `সাংগঠনিক শৃঙ্খলা, স্বচ্ছতা ও উন্নয়নে নিষ্ঠার সাথে দায়িত্ব পালনের অঙ্গীকারসহ ${n}-কে নতুন পদে আনুষ্ঠানিকভাবে অভিনন্দন জানাই।`;
}

window.getTodaysBirthdays = function () {
  const d = new Date(), md = `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  return (window.A_MEMS || []).filter(m => m.status !== 'Former' && m.dob && String(m.dob).slice(5, 10) === md);
};

window.renderBirthdayAlertBanner = function () {
  const bar = $('bday-alert-bar'); if (!bar) return;
  const bd = getTodaysBirthdays();
  if (!bd.length) { bar.classList.add('hidden'); bar.innerHTML = ''; return; }
  bar.classList.remove('hidden');
  bar.innerHTML = `<div class="card-3d row-between" style="background:linear-gradient(120deg,#061838,#00388C 70%,#2E6B00);border:1.5px solid #6DD400">
    <div class="bn" style="font-size:14px;font-weight:800;color:#FFF">🎂 আজ ${bd.map(b => `<span style="color:#6DD400">${esc(b.full_name_bn || b.full_name_en)}</span>`).join(', ')}-এর জন্মদিন!</div>
    <div style="display:flex;flex-wrap:wrap;gap:6px">${bd.map(b => `<button onclick="openPosterForMember('${b.id}','bday')" class="btn btn-green bn" style="padding:6px 11px;font-size:11.5px">পোস্টার বানান</button>`).join('')}</div>
  </div>`;
};

window.openPosterForMember = function (mid, type = 'bday') {
  PST_STATE.mid = mid; PST_STATE.type = type; PST_STATE.msg = '';
  if (typeof swAdmTab === 'function') swAdmTab('pst');
};

window.mountPosterStudio = async function () {
  const host = $('ap-pst'); if (!host) return;
  if (!Array.isArray(window.A_MEMS) || !window.A_MEMS.length) {
    host.innerHTML = '<div class="card-3d bn" style="text-align:center;color:#A6F456">পোস্টার স্টুডিও লোড হচ্ছে...</div>';
    const [mR, dR, oR, sR] = await Promise.allSettled([
      sb.from('members').select('*').order('created_at', { ascending: false }),
      sb.from('member_designations').select('*'),
      sb.from('organization_settings').select('*'),
      sb.from('portal_signatures').select('*')
    ]);
    if (mR.status === 'fulfilled' && mR.value.data) window.A_MEMS = mR.value.data;
    if (dR.status === 'fulfilled' && dR.value.data) window.A_DES = dR.value.data;
    if (oR.status === 'fulfilled' && oR.value.data) window.A_ORGLIST = oR.value.data;
    if (sR.status === 'fulfilled' && sR.value.data) window.A_VAULT_SIGS = sR.value.data;
  }

  const s = PST_STATE, mems = (window.A_MEMS || []).filter(m => m.status !== 'Former'), bd = getTodaysBirthdays();
  if (!s.mid || !mems.some(m => String(m.id) === String(s.mid))) s.mid = bd[0]?.id || mems[0]?.id || '';
  const sel = mems.find(m => String(m.id) === String(s.mid));
  if (!s.msg) s.msg = _pstDefMsg(sel, s.type);
  const isDay = !!_PST_DAY_DEFAULTS[s.type];
  const opt = (sid, ph) => `<option value="">${ph}</option>` + mems.map(m => `<option value="${m.id}" ${String(m.id) === String(sid) ? 'selected' : ''}>${bd.some(b => b.id === m.id) ? '🎂 ' : ''}${esc(m.full_name_en)} (${esc(m.member_code || '')})</option>`).join('');

  let midUI = '';
  if (s.type === 'top3') {
    midUI = `<div class="grid-2"><select class="inp" onchange="PST_STATE.yr=+this.value">${[2026, 2027, 2028].map(y => `<option value="${y}" ${s.yr === y ? 'selected' : ''}>${y}</option>`).join('')}</select>
      <select class="inp" onchange="PST_STATE.mo=this.value"><option value="">বার্ষিক</option>${_PST_M.map((m, i) => `<option value="${i + 1}" ${String(s.mo) === String(i + 1) ? 'selected' : ''}>${m}</option>`).join('')}</select></div>
      <button onclick="pstLoadTop3(false)" class="btn btn-royal bn">⚡ লিডারবোর্ড থেকে টপ ৩ অটো লোড</button>
      ${[0, 1, 2].map(i => `<div style="display:grid;grid-template-columns:1fr 84px;gap:5px"><select class="inp" onchange="PST_STATE.t3[${i}].id=this.value;pstDraw()">${opt(s.t3[i].id, `#${i + 1} মেম্বার`)}</select><input class="inp" placeholder="PTS" value="${esc(s.t3[i].pts)}" oninput="PST_STATE.t3[${i}].pts=this.value;pstDraw()" /></div>`).join('')}`;
  } else if (isDay) {
    midUI = `<input class="inp bn" placeholder="দিবসের মূল শিরোনাম" value="${esc(s.headline || _PST_DAY_DEFAULTS[s.type].head)}" oninput="PST_STATE.headline=this.value;pstDraw()" />`;
  } else {
    midUI = `<select class="inp" onchange="PST_STATE.mid=this.value;PST_STATE.msg='';mountPosterStudio()">${opt(s.mid, '-- মেম্বার নির্বাচন --')}</select>`;
    if (s.type === 'best') midUI += `<input class="inp" placeholder="স্কোর (যেমন: 499 PTS • GPA 5.00)" value="${esc(s.metric)}" oninput="PST_STATE.metric=this.value;pstDraw()" />`;
  }

  host.innerHTML = `<div class="grid-2" style="align-items:start">
    <div class="card-3d stack">
      <div><span class="badge badge-green">Luxury Brand Studio</span><h2 class="bn" style="font-size:18px;font-weight:800;color:#6DD400;margin-top:4px">🎨 ৯টি ইউনিক প্রিমিয়াম পোস্টার (4:5 HD)</h2></div>
      <div class="grid-2">
        <select class="inp bn" onchange="pstMode(this.value)">${_PST_MODES.map(([k, l]) => `<option value="${k}" ${s.type === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
        <select class="inp" onchange="PST_STATE.org=this.value;pstDraw()">${['HBAYEF', 'TALENTOVA', 'GENIUS X', 'NB EXCELSTAR PLATFORM', 'HBAYEF_EC'].map(o => `<option value="${o}" ${s.org === o ? 'selected' : ''}>${o}</option>`).join('')}</select>
      </div>
      ${midUI}
      <div class="grid-2">
        <input class="inp bn" placeholder="তারিখ / এডিশন" value="${esc(s.ed)}" oninput="PST_STATE.ed=this.value;pstDraw()" />
        <select class="inp" onchange="PST_STATE.sig=this.value;pstDraw()"><option value="ceo" ${s.sig === 'ceo' ? 'selected' : ''}>CEO স্বাক্ষর</option><option value="2sig" ${s.sig === '2sig' ? 'selected' : ''}>২টি স্বাক্ষর</option><option value="none" ${s.sig === 'none' ? 'selected' : ''}>স্বাক্ষর ছাড়া</option></select>
      </div>
      <textarea rows="3" class="inp bn" oninput="PST_STATE.msg=this.value;pstDraw()">${esc(s.msg)}</textarea>
      <div style="display:flex;gap:7px"><button onclick="downloadPosterPng()" class="btn btn-green bn" style="flex:1">⬇️ HD PNG (1080×1350)</button><button onclick="copyPosterCaption()" class="btn btn-royal bn">📋 ক্যাপশন</button></div>
    </div>
    <div class="card-3d stack" style="align-items:center"><div style="font-size:11.5px;font-weight:800;color:#6DD400">LUXURY 4:5 HD PREVIEW</div><div id="pst-wrap" style="width:100%;display:flex;justify-content:center;overflow:hidden"></div></div>
  </div>`;
  pstDraw();
  if (s.type === 'top3' && !s.t3[0].id) pstLoadTop3(true);
};

window.pstMode = function (t) {
  PST_STATE.type = t; PST_STATE.msg = '';
  if (_PST_DAY_DEFAULTS[t]) { PST_STATE.ed = _PST_DAY_DEFAULTS[t].ed; PST_STATE.headline = _PST_DAY_DEFAULTS[t].head; }
  else if (t === 'bday') PST_STATE.ed = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  mountPosterStudio();
};

window.pstLoadTop3 = async function (silent = false) {
  const s = PST_STATE;
  try {
    const { data } = await sb.rpc('get_points_leaderboard', { p_year: s.yr, p_month: s.mo ? Number(s.mo) : null });
    let list = Array.isArray(data) ? data : [];
    if (!list.length) {
      const mems = (window.A_MEMS || []).filter(m => m.status !== 'Former' && m.is_supreme_authority !== true);
      list = mems.slice(0, 3).map(m => ({ member_id: m.id, monthly_points: 0, yearly_points: 0 }));
    }
    [0, 1, 2].forEach(i => { const r = list[i]; s.t3[i] = r ? { id: r.member_id, pts: `${s.mo ? r.monthly_points : r.yearly_points} PTS` } : { id: '', pts: '' }; });
    s.ed = s.mo ? `${_PST_M[Number(s.mo) - 1]} ${s.yr}` : `Annual ${s.yr}`;
    if (!silent) { s.msg = _pstDefMsg(null, 'top3'); mountPosterStudio(); hbToast('টপ ৩ লোড হয়েছে!', 'success'); }
    else pstDraw();
  } catch (_) {}
};
/* ============== 4 LUXURY MEMBER & GOVERNANCE POSTER TEMPLATES ============== */
function _pstRenderMemberCard(s, m, logo, sigPlate, des) {
  const ph = (w, h, bdr, rad, shd = '') => `<div style="width:${w}px;height:${h}px;border-radius:${rad};border:${bdr};overflow:hidden;background:linear-gradient(145deg,#0C234B,#061530);flex-shrink:0;${shd}">${m.photo_url ? `<img src="${esc(m.photo_url)}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:cover;object-position:top center;display:block">` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:48px;font-weight:900;color:#D4AF37">${esc((m.full_name_en || 'H')[0])}</div>`}</div>`;

  // 1. LUXURY BIRTHDAY EDITION (Royal Navy Curved Crest + Champagne Gold Arch)
  if (s.type === 'bday') {
    const sparkles = `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="220" viewBox="0 0 540 220" style="position:absolute;top:0;left:0;pointer-events:none"><path d="M0,0 L540,0 L540,148 Q270,210 0,148 Z" fill="#061838"/><path d="M0,148 Q270,210 540,148" fill="none" stroke="#D4AF37" stroke-width="4"/><circle cx="72" cy="128" r="4" fill="#D4AF37" opacity=".75"/><circle cx="468" cy="122" r="5" fill="#6DD400" opacity=".75"/><circle cx="430" cy="48" r="3" fill="#FFF" opacity=".45"/><circle cx="120" cy="42" r="2.5" fill="#D4AF37" opacity=".6"/><path d="M476 74 L480 84 L490 88 L480 92 L476 102 L472 92 L462 88 L472 84 Z" fill="#D4AF37" opacity=".85"/><path d="M64 74 L67 81 L74 84 L67 87 L64 94 L61 87 L54 84 L61 81 Z" fill="#6DD400" opacity=".8"/></svg>`;
    return `<div id="hb-poster-canvas" style="width:540px;height:675px;background:linear-gradient(180deg,#FAF8F2 0%,#F1F6EE 100%);color:#061838;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;padding:20px 26px 18px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden">
      ${sparkles}
      <div style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2">
        ${_pstLogoCrest(logo, s.org, true)}
        <span style="background:rgba(212,175,55,.18);border:1.2px solid #D4AF37;color:#F5DC7B;padding:5px 12px;border-radius:99px;font-size:10px;font-weight:800">${esc(s.ed)}</span>
      </div>
      <div style="text-align:center;position:relative;z-index:2;margin-top:-4px">
        <div style="font-size:10px;font-weight:800;letter-spacing:2.4px;color:#F5DC7B;text-transform:uppercase">Warmest Birthday Wishes</div>
        <div class="bn" style="font-size:35px;font-weight:900;color:#FFFFFF;line-height:1.1;text-shadow:0 3px 12px rgba(0,0,0,.35)">শুভ জন্মদিন</div>
        <div style="display:inline-block;padding:6px;border-radius:108px 108px 18px 18px;background:linear-gradient(180deg,#D4AF37,#4FA300);box-shadow:0 14px 30px rgba(6,24,56,.26);margin:10px 0 8px">
          ${ph(184, 214, '4px solid #FFFFFF', '102px 102px 14px 14px')}
        </div>
        <div style="font-size:23px;font-weight:900;color:#061838;line-height:1.15">${esc(m.full_name_en || '')}</div>
        <div class="bn" style="font-size:17px;font-weight:700;color:#2E7D32;margin-top:2px">${esc(m.full_name_bn || '')}</div>
        <div style="display:inline-block;margin-top:6px;padding:4px 16px;background:linear-gradient(90deg,#061838,#00388C);color:#F5DC7B;border-radius:99px;font-size:10.5px;font-weight:700;border:1px solid #D4AF37">${esc(des)}</div>
      </div>
      <div class="bn" style="position:relative;z-index:2;background:#FFFFFF;border:1px solid #E2D9C5;border-left:5px solid #4FA300;border-radius:10px;padding:9px 14px;font-size:11.8px;line-height:1.55;color:#1E293B;text-align:center;box-shadow:0 4px 14px rgba(6,24,56,.06)">${esc(s.msg)}</div>
      <div style="position:relative;z-index:2">${sigPlate}</div>
    </div>`;
  }

  // 2. ROYAL GALA — BEST BOARD MEMBER (Midnight Navy Spotlight + Gold Filigree)
  if (s.type === 'best') {
    const cornerSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="675" viewBox="0 0 540 675" style="position:absolute;inset:0;pointer-events:none"><rect x="14" y="14" width="512" height="647" rx="14" fill="none" stroke="#D4AF37" stroke-width="1.5" opacity=".6"/><rect x="20" y="20" width="500" height="635" rx="10" fill="none" stroke="#D4AF37" stroke-width=".7" opacity=".35"/><circle cx="380" cy="240" r="185" fill="#1D4ED8" opacity=".18"/><circle cx="140" cy="420" r="150" fill="#4FA300" opacity=".12"/></svg>`;
    return `<div id="hb-poster-canvas" style="width:540px;height:675px;background:linear-gradient(155deg,#040F24 0%,#092252 52%,#04132C 100%);color:#FFFFFF;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;padding:28px 28px 22px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden">
      ${cornerSvg}
      <div style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2">
        ${_pstLogoCrest(logo, s.org, true)}
        <div style="text-align:right">
          <div style="font-size:9px;font-weight:800;letter-spacing:1.6px;color:#6DD400">HALL OF EXCELLENCE</div>
          <div style="margin-top:3px;background:rgba(212,175,55,.16);border:1px solid #D4AF37;color:#F5DC7B;padding:4px 11px;border-radius:99px;font-size:10px;font-weight:800">${esc(s.ed)}</div>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:202px 1fr;gap:20px;align-items:center;position:relative;z-index:2">
        <div style="text-align:center">
          <div style="padding:5px;border-radius:18px;background:linear-gradient(145deg,#F5DC7B,#B8860B,#4FA300);box-shadow:0 14px 32px rgba(0,0,0,.45);display:inline-block">
            ${ph(188, 232, '3px solid #061838', '13px')}
          </div>
          <div style="margin-top:10px;display:inline-block;background:linear-gradient(90deg,#3A8200,#5BB800);color:#FFF;padding:5px 13px;border-radius:99px;font-size:11px;font-weight:900;box-shadow:0 4px 12px rgba(79,163,0,.4)">★ ${esc(s.metric)}</div>
        </div>
        <div>
          <div style="font-size:10px;font-weight:800;letter-spacing:2.2px;color:#F5DC7B">PRESTIGIOUS HONOUR</div>
          <div style="font-size:31px;font-weight:900;line-height:1.06;margin:5px 0 10px;color:#FFFFFF">BEST BOARD<br><span style="color:#F5DC7B">MEMBER</span></div>
          <div style="width:58px;height:3.5px;background:linear-gradient(90deg,#D4AF37,#6DD400);border-radius:99px;margin-bottom:12px"></div>
          <div style="font-size:21px;font-weight:900;color:#FFFFFF;line-height:1.15">${esc(m.full_name_en || '')}</div>
          <div class="bn" style="font-size:16px;font-weight:700;color:#6DD400;margin-top:2px">${esc(m.full_name_bn || '')}</div>
          <div style="margin-top:7px;font-size:11px;color:#CBD5E1;line-height:1.4">${esc(des)}</div>
          ${m.member_code ? `<div style="margin-top:6px;display:inline-block;padding:2px 9px;background:rgba(255,255,255,.1);border-radius:5px;font-size:10px;font-family:monospace;color:#F5DC7B">ID: ${esc(m.member_code)}</div>` : ''}
        </div>
      </div>
      <div class="bn" style="position:relative;z-index:2;background:rgba(255,255,255,.08);border:1px solid rgba(212,175,55,.45);border-left:4px solid #6DD400;border-radius:10px;padding:10px 15px;font-size:12px;color:#F1F5F9;line-height:1.58;text-align:center">${esc(s.msg)}</div>
      <div style="position:relative;z-index:2">${sigPlate}</div>
    </div>`;
  }

  // 3. CHAMPIONSHIP PODIUM — TOP 3 LEADERBOARD (Gold #1 Center Crown + #2 Left + #3 Right)
  if (s.type === 'top3') {
    const getM = idx => (window.A_MEMS || []).find(x => String(x.id) === String(s.t3[idx]?.id)) || {};
    const slot = (idx, rank, col, glow, topPad, phW, phH, crown) => {
      const mm = getM(idx), pts = s.t3[idx]?.pts || '0 PTS';
      return `<div style="padding-top:${topPad}px;text-align:center;display:flex;flex-direction:column;align-items:center">
        ${crown ? `<svg xmlns="http://www.w3.org/2000/svg" width="34" height="24" viewBox="0 0 34 24" style="margin-bottom:4px"><path d="M2 20 L5 6 L12 13 L17 3 L22 13 L29 6 L32 20 Z" fill="#F5DC7B" stroke="#B8860B" stroke-width="1.5"/></svg>` : `<div style="height:28px"></div>`}
        <div style="position:relative;padding:4px;border-radius:14px;background:${col};box-shadow:0 10px 24px ${glow}">
          <div style="width:${phW}px;height:${phH}px;border-radius:11px;overflow:hidden;background:#081D42">${mm.photo_url ? `<img src="${esc(mm.photo_url)}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:cover;object-position:top center;display:block">` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:900;color:#F5DC7B">${rank}</div>`}</div>
          <div style="position:absolute;bottom:-11px;left:50%;transform:translateX(-50%);background:${col};color:#061838;padding:2px 11px;border-radius:99px;font-size:11px;font-weight:900;border:2px solid #061838;white-space:nowrap">#${rank}</div>
        </div>
        <div style="margin-top:16px;font-size:${rank === 1 ? '13.5px' : '12px'};font-weight:800;color:#FFFFFF;line-height:1.2;max-width:152px">${esc(mm.full_name_en || `Rank #${rank}`)}</div>
        <div class="bn" style="font-size:10.5px;color:#A6F456;margin-top:2px;max-width:152px">${esc(mm.full_name_bn || '')}</div>
        <div style="margin-top:6px;background:rgba(255,255,255,.12);border:1px solid ${col};color:#FFFFFF;padding:3px 10px;border-radius:99px;font-size:10.5px;font-weight:800">${esc(pts)}</div>
      </div>`;
    };
    return `<div id="hb-poster-canvas" style="width:540px;height:675px;background:radial-gradient(circle at 50% 24%,#0E357A 0%,#061838 56%,#030B1A 100%);color:#FFFFFF;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;padding:22px 24px 18px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden">
      <div style="position:absolute;top:0;left:0;right:0;height:6px;background:linear-gradient(90deg,#00388C,#D4AF37,#4FA300)"></div>
      <div style="display:flex;justify-content:space-between;align-items:center">
        ${_pstLogoCrest(logo, s.org, true)}
        <div style="text-align:right"><div style="font-size:9.5px;font-weight:800;color:#6DD400;letter-spacing:1.4px">LEADERBOARD</div><div style="font-size:12px;font-weight:800;color:#F5DC7B;margin-top:2px">${esc(s.ed)}</div></div>
      </div>
      <div style="text-align:center;margin-top:-2px">
        <div class="bn" style="font-size:27px;font-weight:900;color:#FFFFFF;line-height:1.1">সেরা ৩ বোর্ড মেম্বার</div>
        <div style="font-size:10px;color:#CBD5E1;letter-spacing:1.5px;margin-top:2px">TOP PERFORMING LEADERS</div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:8px;align-items:start;margin:2px 0">
        ${slot(1, 2, '#93C5FD', 'rgba(147,197,253,.28)', 28, 108, 130, false)}
        ${slot(0, 1, '#F5DC7B', 'rgba(245,220,123,.4)', 0, 128, 154, true)}
        ${slot(2, 3, '#6DD400', 'rgba(109,212,0,.28)', 36, 108, 130, false)}
      </div>
      <div class="bn" style="background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);border-radius:10px;padding:8px 14px;font-size:11.5px;color:#E2E8F0;text-align:center;line-height:1.5">${esc(s.msg)}</div>
      <div>${sigPlate}</div>
    </div>`;
  }

  // 4. EXECUTIVE DIPLOMATIC DECREE — OFFICIAL APPOINTMENT
  return `<div id="hb-poster-canvas" style="width:540px;height:675px;background:#FAF9F5;color:#061838;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;padding:24px 26px 20px">
    <div style="position:absolute;top:0;left:0;right:0;height:14px;background:linear-gradient(90deg,#061838 0%,#061838 62%,#D4AF37 62%,#D4AF37 66%,#4FA300 66%)"></div>
    <div style="position:absolute;right:-40px;top:90px;width:190px;height:190px;border-radius:50%;border:18px solid rgba(0,56,140,.05)"></div>
    <div style="display:flex;justify-content:space-between;align-items:center;padding-top:6px;border-bottom:2px solid #E2D9C5;padding-bottom:12px">
      ${_pstLogoCrest(logo, s.org, false)}
      <div style="text-align:right"><span style="background:#061838;color:#F5DC7B;padding:4px 11px;border-radius:6px;font-size:9.5px;font-weight:800;letter-spacing:.8px">${esc(s.ed)}</span><div style="font-size:9px;color:#475569;margin-top:4px;font-weight:700">OFFICIAL ORDER</div></div>
    </div>
    <div style="border-left:6px solid #061838;padding-left:14px">
      <div style="font-size:10px;font-weight:800;letter-spacing:2px;color:#4FA300">CONGRATULATIONS &amp; WELCOME</div>
      <div style="font-size:30px;font-weight:900;color:#061838;line-height:1.05;margin-top:2px">OFFICIAL <span style="color:#00388C">APPOINTMENT</span></div>
    </div>
    <div style="background:linear-gradient(135deg,#061838 0%,#0B2E6B 100%);border-radius:16px;padding:16px;display:flex;align-items:center;gap:16px;border:2px solid #D4AF37;box-shadow:0 12px 28px rgba(6,24,56,.22)">
      ${ph(142, 174, '3px solid #D4AF37', '10px')}
      <div style="color:#FFFFFF;min-width:0">
        <span style="background:rgba(109,212,0,.22);border:1px solid #6DD400;color:#A6F456;padding:2px 9px;border-radius:99px;font-size:9.5px;font-family:monospace;font-weight:800">ID: ${esc(m.member_code || 'HBAYEF')}</span>
        <div style="font-size:21px;font-weight:900;margin-top:6px;line-height:1.15">${esc(m.full_name_en || '')}</div>
        <div class="bn" style="font-size:15.5px;font-weight:700;color:#F5DC7B;margin-top:2px">${esc(m.full_name_bn || '')}</div>
        <div style="margin-top:10px;padding:5px 11px;background:#FFFFFF;color:#061838;font-size:10.5px;font-weight:800;border-radius:6px;border-left:4px solid #4FA300">${esc(des)}</div>
      </div>
    </div>
    <div class="bn" style="background:#FFFFFF;border:1px solid #E2D9C5;border-radius:10px;padding:11px 14px;font-size:12px;color:#1E293B;line-height:1.62;text-align:justify">${esc(s.msg)}</div>
    <div>${sigPlate}</div>
  </div>`;
}
/* ============== 5 ARTISTIC OCCASION & NATIONAL DAY POSTERS (CUSTOM VECTOR ART) ============== */
function _pstRenderDayCard(s, logo, sigPlate) {
  const head = s.headline || (_PST_DAY_DEFAULTS[s.type]?.head) || 'HBAYEF Special Day';

  // 5. মহান বিজয় দিবস — জাতীয় স্মৃতিসৌধ (National Martyrs' Memorial) + Golden Sunburst + Peace Doves
  if (s.type === 'victory') {
    const art = `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="440" viewBox="0 0 540 440" style="position:absolute;top:0;left:0;pointer-events:none">
      <defs>
        <radialGradient id="vsun" cx="50%" cy="62%" r="45%"><stop offset="0%" stop-color="#F5DC7B" stop-opacity=".45"/><stop offset="50%" stop-color="#E11D48" stop-opacity=".35"/><stop offset="100%" stop-color="#022C22" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="540" height="440" fill="url(#vsun)"/>
      <circle cx="270" cy="245" r="88" fill="#D91E36" opacity=".88"/>
      <circle cx="270" cy="245" r="102" fill="none" stroke="#F5DC7B" stroke-width="1.2" stroke-dasharray="4 5" opacity=".55"/>
      <!-- National Memorial (জাতীয় স্মৃতিসৌধ) 7-Pair Geometric Silhouette -->
      <polygon points="270,84 242,320 298,320" fill="#06221B" stroke="#F5DC7B" stroke-width="1.2"/>
      <polygon points="270,118 220,320 320,320" fill="#082D24" opacity=".92"/>
      <polygon points="270,152 195,320 345,320" fill="#0A372C" opacity=".88"/>
      <polygon points="270,185 168,320 372,320" fill="#0D4234" opacity=".84"/>
      <polygon points="270,218 140,320 400,320" fill="#0F4D3D" opacity=".8"/>
      <polygon points="270,250 112,320 428,320" fill="#125846" opacity=".76"/>
      <rect x="88" y="320" width="364" height="5" rx="2" fill="#F5DC7B" opacity=".85"/>
      <!-- Flying Peace Doves -->
      <path d="M98 158 Q112 142 126 154 Q115 154 106 164 Z" fill="#FFF" opacity=".75"/>
      <path d="M416 146 Q430 132 444 144 Q432 145 424 154 Z" fill="#FFF" opacity=".75"/>
      <path d="M388 118 Q398 108 408 116 Q399 117 394 123 Z" fill="#F5DC7B" opacity=".75"/>
    </svg>`;
    return `<div id="hb-poster-canvas" style="width:540px;height:675px;background:linear-gradient(175deg,#021E18 0%,#064234 55%,#03241C 100%);color:#FFFFFF;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;padding:24px 26px 20px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden">
      ${art}
      <div style="position:absolute;inset:12px;border:1.5px solid rgba(245,220,123,.4);border-radius:12px;pointer-events:none"></div>
      <div style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2">
        ${_pstLogoCrest(logo, s.org, true)}
        <span style="background:rgba(217,30,54,.88);border:1px solid #F5DC7B;color:#FFF;padding:5px 13px;border-radius:99px;font-size:10.5px;font-weight:800">১৬ ডিসেম্বর</span>
      </div>
      <div style="text-align:center;position:relative;z-index:2;margin-top:165px">
        <div style="font-size:10.5px;font-weight:800;letter-spacing:2.4px;color:#F5DC7B">VICTORY DAY OF BANGLADESH</div>
        <div class="bn" style="font-size:42px;font-weight:900;color:#FFFFFF;line-height:1.08;text-shadow:0 4px 18px rgba(0,0,0,.55);margin-top:3px">${esc(head)}</div>
        <div class="bn" style="margin:12px auto 0;max-width:440px;background:rgba(2,24,18,.72);border:1px solid rgba(245,220,123,.45);border-radius:12px;padding:12px 16px;font-size:12.5px;line-height:1.65;color:#ECFDF5">${esc(s.msg)}</div>
      </div>
      <div style="position:relative;z-index:2">${sigPlate}</div>
    </div>`;
  }

  // 6. মহান স্বাধীনতা দিবস (২৬ মার্চ — Radiant Sunrise Heritage Poster)
  if (s.type === 'independence') {
    const art = `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="380" viewBox="0 0 540 380" style="position:absolute;top:0;left:0;pointer-events:none">
      <circle cx="270" cy="255" r="145" fill="#F59E0B" opacity=".12"/>
      <circle cx="270" cy="255" r="95" fill="#DC2626" opacity=".88"/>
      <path d="M0,310 Q135,270 270,295 T540,285 L540,380 L0,380 Z" fill="#064E3B" opacity=".92"/>
      <path d="M0,330 Q180,295 360,322 T540,310 L540,380 L0,380 Z" fill="#022C22"/>
      <line x1="270" y1="115" x2="270" y2="145" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
      <line x1="175" y1="155" x2="195" y2="178" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
      <line x1="365" y1="155" x2="345" y2="178" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
      <line x1="130" y1="230" x2="160" y2="235" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
      <line x1="410" y1="230" x2="380" y2="235" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
    </svg>`;
    return `<div id="hb-poster-canvas" style="width:540px;height:675px;background:linear-gradient(180deg,#FFFBF0 0%,#FEF3C7 44%,#022C22 45%,#022C22 100%);color:#FFFFFF;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;padding:24px 26px 20px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden">
      ${art}
      <div style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2">
        ${_pstLogoCrest(logo, s.org, false)}
        <span style="background:#064E3B;color:#F5DC7B;border:1.5px solid #D4AF37;padding:5px 13px;border-radius:99px;font-size:10.5px;font-weight:800">২৬ মার্চ</span>
      </div>
      <div style="text-align:center;position:relative;z-index:2;margin-top:155px">
        <div style="font-size:10.5px;font-weight:800;letter-spacing:2.2px;color:#F5DC7B">INDEPENDENCE DAY OF BANGLADESH</div>
        <div class="bn" style="font-size:38px;font-weight:900;color:#FFFFFF;line-height:1.1;text-shadow:0 4px 16px rgba(0,0,0,.5);margin-top:4px">${esc(head)}</div>
        <div class="bn" style="margin:12px auto 0;max-width:440px;background:rgba(255,255,255,.09);border:1px solid rgba(245,220,123,.45);border-radius:12px;padding:12px 16px;font-size:12.5px;line-height:1.65;color:#F8FAFC">${esc(s.msg)}</div>
      </div>
      <div style="position:relative;z-index:2">${sigPlate}</div>
    </div>`;
  }

  // 7. অমর একুশে (২১শে ফেব্রুয়ারি — Shaheed Minar Vector Silhouette + Bengali Letters Watermark)
  if (s.type === 'ekushey') {
    const art = `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="400" viewBox="0 0 540 400" style="position:absolute;top:0;left:0;pointer-events:none">
      <text x="36" y="185" font-size="78" font-weight="900" fill="#FFFFFF" opacity=".045">অ</text>
      <text x="420" y="210" font-size="84" font-weight="900" fill="#FFFFFF" opacity=".045">ক</text>
      <text x="75" y="340" font-size="68" font-weight="900" fill="#FFFFFF" opacity=".04">আ</text>
      <text x="410" y="355" font-size="68" font-weight="900" fill="#FFFFFF" opacity=".04">খ</text>
      <circle cx="270" cy="215" r="78" fill="#C81E1E" opacity=".92"/>
      <!-- Shaheed Minar (শহীদ মিনার) Vector Silhouette -->
      <path d="M234 315 L234 150 L248 124 L292 124 L306 150 L306 315" fill="none" stroke="#FFFFFF" stroke-width="6"/>
      <line x1="255" y1="126" x2="255" y2="315" stroke="#FFFFFF" stroke-width="3"/>
      <line x1="270" y1="126" x2="270" y2="315" stroke="#FFFFFF" stroke-width="3"/>
      <line x1="285" y1="126" x2="285" y2="315" stroke="#FFFFFF" stroke-width="3"/>
      <rect x="176" y="178" width="44" height="137" fill="none" stroke="#E2E8F0" stroke-width="4.5"/>
      <rect x="320" y="178" width="44" height="137" fill="none" stroke="#E2E8F0" stroke-width="4.5"/>
      <rect x="132" y="214" width="32" height="101" fill="none" stroke="#94A3B8" stroke-width="3.5"/>
      <rect x="376" y="214" width="32" height="101" fill="none" stroke="#94A3B8" stroke-width="3.5"/>
      <rect x="108" y="315" width="324" height="7" rx="2" fill="#FFFFFF"/>
    </svg>`;
    return `<div id="hb-poster-canvas" style="width:540px;height:675px;background:linear-gradient(175deg,#0B0E14 0%,#171C26 55%,#090B10 100%);color:#FFFFFF;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;padding:24px 26px 20px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden">
      ${art}
      <div style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2">
        ${_pstLogoCrest(logo, s.org, true)}
        <span style="background:#B91C1C;color:#FFF;padding:5px 13px;border-radius:99px;font-size:10.5px;font-weight:800">২১শে ফেব্রুয়ারি</span>
      </div>
      <div style="text-align:center;position:relative;z-index:2;margin-top:165px">
        <div style="font-size:10px;font-weight:800;letter-spacing:2px;color:#CBD5E1">INTERNATIONAL MOTHER LANGUAGE DAY</div>
        <div class="bn" style="font-size:40px;font-weight:900;color:#FFFFFF;line-height:1.1;margin-top:4px">${esc(head)}</div>
        <div class="bn" style="margin:12px auto 0;max-width:440px;background:rgba(255,255,255,.07);border-left:4px solid #DC2626;border-radius:10px;padding:12px 16px;font-size:12.5px;line-height:1.65;color:#E2E8F0">${esc(s.msg)}</div>
      </div>
      <div style="position:relative;z-index:2">${sigPlate}</div>
    </div>`;
  }

  // 8. পহেলা বৈশাখ (বাংলা নববর্ষ — Traditional Alpona Mandala Heritage Poster)
  if (s.type === 'boishakh') {
    const alpona = `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="320" viewBox="0 0 540 320" style="position:absolute;top:0;left:0;pointer-events:none">
      <circle cx="270" cy="215" r="115" fill="none" stroke="#DC2626" stroke-width="2" stroke-dasharray="8 6" opacity=".45"/>
      <circle cx="270" cy="215" r="92" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/>
      <circle cx="270" cy="215" r="70" fill="none" stroke="#B91C1C" stroke-width="2" stroke-dasharray="4 4"/>
      <circle cx="0" cy="0" r="95" fill="#B91C1C" opacity=".12"/>
      <circle cx="540" cy="0" r="95" fill="#D97706" opacity=".14"/>
    </svg>`;
    return `<div id="hb-poster-canvas" style="width:540px;height:675px;background:linear-gradient(175deg,#FFFDF7 0%,#FEF2F2 55%,#FFFBEB 100%);color:#7F1D1D;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;padding:24px 26px 20px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;border:10px solid #991B1B">
      ${alpona}
      <div style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2">
        ${_pstLogoCrest(logo, s.org, false)}
        <span style="background:#B91C1C;color:#FEF3C7;padding:5px 13px;border-radius:99px;font-size:10.5px;font-weight:800">১লা বৈশাখ</span>
      </div>
      <div style="text-align:center;position:relative;z-index:2">
        <div style="font-size:10.5px;font-weight:800;letter-spacing:2px;color:#D97706">POHELA BOISHAKH • BANGLA NEW YEAR</div>
        <div class="bn" style="font-size:46px;font-weight:900;color:#991B1B;line-height:1.1;margin-top:6px">${esc(head)}</div>
        <div class="bn" style="margin:20px auto 0;max-width:430px;background:#FFFFFF;border:1.5px solid #FDE68A;border-left:5px solid #B91C1C;border-radius:12px;padding:13px 16px;font-size:12.5px;line-height:1.65;color:#1E293B;box-shadow:0 8px 20px rgba(153,27,27,.08)">${esc(s.msg)}</div>
      </div>
      <div style="position:relative;z-index:2">${sigPlate}</div>
    </div>`;
  }

  // 9. ঈদ মোবারক — Royal Islamic Arch + Crescent Moon + Hanging Lanterns (ফানুস)
  const eidArt = `<svg xmlns="http://www.w3.org/2000/svg" width="540" height="400" viewBox="0 0 540 400" style="position:absolute;top:0;left:0;pointer-events:none">
    <path d="M40,390 L40,160 Q40,70 270,38 Q500,70 500,160 L500,390" fill="none" stroke="#D4AF37" stroke-width="1.6" opacity=".45"/>
    <!-- Hanging Lantern Left -->
    <line x1="92" y1="0" x2="92" y2="115" stroke="#F5DC7B" stroke-width="1.5"/>
    <path d="M78,125 L92,112 L106,125 L102,158 L82,158 Z" fill="#F5DC7B" opacity=".9"/>
    <circle cx="92" cy="140" r="8" fill="#FFFBEB"/>
    <!-- Hanging Lantern Right -->
    <line x1="448" y1="0" x2="448" y2="132" stroke="#F5DC7B" stroke-width="1.5"/>
    <path d="M434,142 L448,129 L462,142 L458,175 L438,175 Z" fill="#F5DC7B" opacity=".9"/>
    <circle cx="448" cy="157" r="8" fill="#FFFBEB"/>
    <!-- Golden Crescent Moon -->
    <path d="M286,125 A58,58 0 1,0 286,235 A46,46 0 1,1 286,125 Z" fill="#F5DC7B"/>
    <circle cx="310" cy="166" r="4" fill="#FFFBEB"/><circle cx="332" cy="145" r="2.5" fill="#F5DC7B"/><circle cx="176" cy="145" r="3" fill="#F5DC7B"/>
  </svg>`;
  return `<div id="hb-poster-canvas" style="width:540px;height:675px;background:radial-gradient(circle at 50% 28%,#0E2E68 0%,#051433 60%,#020A1C 100%);color:#FFFFFF;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;padding:24px 26px 20px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden">
    ${eidArt}
    <div style="display:flex;justify-content:space-between;align-items:center;position:relative;z-index:2">
      ${_pstLogoCrest(logo, s.org, true)}
      <span style="background:rgba(212,175,55,.2);border:1px solid #F5DC7B;color:#F5DC7B;padding:5px 13px;border-radius:99px;font-size:10.5px;font-weight:800">EID MUBARAK</span>
    </div>
    <div style="text-align:center;position:relative;z-index:2;margin-top:125px">
      <div style="font-size:10.5px;font-weight:800;letter-spacing:2.4px;color:#F5DC7B">WARMEST EID GREETINGS</div>
      <div class="bn" style="font-size:44px;font-weight:900;color:#FFFFFF;line-height:1.1;text-shadow:0 4px 18px rgba(245,220,123,.35);margin-top:4px">${esc(head)}</div>
      <div class="bn" style="margin:14px auto 0;max-width:440px;background:rgba(255,255,255,.08);border:1px solid rgba(245,220,123,.45);border-radius:12px;padding:12px 16px;font-size:12.5px;line-height:1.65;color:#F1F5F9">${esc(s.msg)}</div>
    </div>
    <div style="position:relative;z-index:2">${sigPlate}</div>
  </div>`;
}

window.pstDraw = function () {
  const wrap = $('pst-wrap'); if (!wrap) return;
  const s = PST_STATE, m = (window.A_MEMS || []).find(x => String(x.id) === String(s.mid)) || {};
  const logo = _pstLogo(s.org), sigPlate = _pstSigPlate(_pstSigs(s.sig), s.org), des = m.id ? _pstDes(m.id) : 'Executive Board Member • HBAYEF';
  const card = _PST_DAY_DEFAULTS[s.type] ? _pstRenderDayCard(s, logo, sigPlate) : _pstRenderMemberCard(s, m, logo, sigPlate, des);
  const sc = Math.min(1, Math.max(240, wrap.clientWidth - 4) / 540);
  wrap.innerHTML = `<div style="width:${Math.round(540 * sc)}px;height:${Math.round(675 * sc)}px;overflow:hidden;border-radius:12px;box-shadow:0 14px 36px rgba(0,0,0,.45)"><div style="transform:scale(${sc});transform-origin:top left;width:540px;height:675px">${card}</div></div>`;
};

window.downloadPosterPng = async function () {
  const src = $('hb-poster-canvas'); if (!src || typeof html2canvas !== 'function') return hbToast('ইঞ্জিন প্রস্তুত নয়।', 'error');
  const h = document.createElement('div'); h.style.cssText = 'position:fixed;left:-9999px;top:0;width:540px;height:675px';
  const cl = src.cloneNode(true); cl.style.transform = 'none'; h.appendChild(cl); document.body.appendChild(h);
  try {
    hbToast('HD 1080×1350 পোস্টার তৈরি হচ্ছে...');
    const c = await html2canvas(cl, { scale: 2, useCORS: true, allowTaint: false, backgroundColor: '#FFFFFF', logging: false });
    const a = document.createElement('a'); a.download = `HBAYEF_${PST_STATE.type}_${Date.now()}.png`; a.href = c.toDataURL('image/png', 1.0); a.click();
    hbToast('HD পোস্টার ডাউনলোড হয়েছে!', 'success');
  } catch (e) { hbToast('ডাউনলোড ব্যর্থ: ' + e.message, 'error'); } finally { h.remove(); }
};

window.copyPosterCaption = function () {
  const m = (window.A_MEMS || []).find(x => String(x.id) === String(PST_STATE.mid));
  const head = _PST_DAY_DEFAULTS[PST_STATE.type]
    ? `✨ ${PST_STATE.headline || _PST_DAY_DEFAULTS[PST_STATE.type].head} — ${PST_STATE.org}`
    : (PST_STATE.type === 'bday' ? `🎂 শুভ জন্মদিন ${m?.full_name_bn || ''} (${m?.full_name_en || ''})!`
    : (PST_STATE.type === 'top3' ? `🥇 সেরা ৩ বোর্ড মেম্বার (${PST_STATE.ed})`
    : (PST_STATE.type === 'best' ? `🏆 Best Board Member (${PST_STATE.ed}) — ${m?.full_name_en || ''}` : `📌 Official Appointment — ${m?.full_name_en || ''}`)));
  navigator.clipboard.writeText(`${head}\n\n${PST_STATE.msg}\n\n#HBAYEF #YouthLeadership`).then(() => hbToast('ক্যাপশন কপি হয়েছে!', 'success'));
};
