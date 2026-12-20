/* HBAYEF Foundation OS — Bulletproof 5-Concept 4:5 HD Poster Studio (admin-posters.js) */
window.PST_STATE = window.PST_STATE || {
  type: 'bday', org: 'HBAYEF', mid: '',
  ed: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
  headline: 'মহান বিজয় দিবস', metric: '499 PTS • GPA 5.00', msg: '', sig: 'ceo', yr: 2027, mo: '',
  t3: [{ id: '', pts: '' }, { id: '', pts: '' }, { id: '', pts: '' }]
};

const _PST_M = ['জানু','ফেব্রু','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টে','অক্টো','নভে','ডিসে'];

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

function _pstDefMsg(m, t) {
  const n = m ? (m.full_name_bn || m.full_name_en) : 'সদস্য';
  if (t === 'bday') return `HBAYEF পরিবারের পক্ষ থেকে ${n}-কে জন্মদিনের আন্তরিক শুভেচ্ছা। আপনার আগামীর প্রতিটি দিন হোক আনন্দময় ও সাফল্যমণ্ডিত।`;
  if (t === 'best') return `ধারাবাহিক নিষ্ঠা, দক্ষতা ও অসামান্য সাংগঠনিক অবদানের স্বীকৃতিস্বরূপ ${n}-কে এই সম্মাননা প্রদান করা হলো।`;
  if (t === 'top3') return `${PST_STATE.ed}-এ অসাধারণ পারফরম্যান্সের মাধ্যমে শীর্ষ ৩ স্থানে জায়গা করে নেওয়া নেতৃত্ববৃন্দকে জানাই আন্তরিক অভিনন্দন।`;
  if (t === 'appt') return `সাংগঠনিক শৃঙ্খলা, স্বচ্ছতা ও উন্নয়নে নিষ্ঠার সাথে দায়িত্ব পালনের অঙ্গীকারসহ ${n}-কে নতুন পদে আনুষ্ঠানিকভাবে অভিনন্দন।`;
  return `মুক্তিযুদ্ধের চেতনা ও শিক্ষা-নেতৃত্বের আলোয় আলোকিত হোক প্রিয় বাংলাদেশ। সকলকে জানাই বিনম্র শ্রদ্ধা ও শুভেচ্ছা।`;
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
  try {
    if (!Array.isArray(window.A_MEMS) || !window.A_MEMS.length) {
      host.innerHTML = '<div class="card-3d bn" style="text-align:center;color:#A6F456">পোস্টার স্টুডিও ও মেম্বার ডাটা লোড হচ্ছে...</div>';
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

    const opt = (sid, ph) => `<option value="">${ph}</option>` + mems.map(m => `<option value="${m.id}" ${String(m.id) === String(sid) ? 'selected' : ''}>${bd.some(b => b.id === m.id) ? '🎂 ' : ''}${esc(m.full_name_en)} (${esc(m.member_code || '')})</option>`).join('');

    let midControls = '';
    if (s.type === 'top3') {
      midControls = `<div class="grid-2">
          <select class="inp" onchange="PST_STATE.yr=+this.value">${[2026, 2027, 2028].map(y => `<option value="${y}" ${s.yr === y ? 'selected' : ''}>${y}</option>`).join('')}</select>
          <select class="inp" onchange="PST_STATE.mo=this.value"><option value="">বার্ষিক</option>${_PST_M.map((m, i) => `<option value="${i + 1}" ${String(s.mo) === String(i + 1) ? 'selected' : ''}>${m}</option>`).join('')}</select>
        </div>
        <button onclick="pstLoadTop3()" class="btn btn-royal bn">⚡ লিডারবোর্ড থেকে টপ ৩ অটো লোড</button>
        ${[0, 1, 2].map(i => `<div style="display:grid;grid-template-columns:1fr 82px;gap:5px"><select class="inp" onchange="PST_STATE.t3[${i}].id=this.value;pstDraw()">${opt(s.t3[i].id, `#${i + 1} মেম্বার`)}</select><input class="inp" placeholder="PTS" value="${esc(s.t3[i].pts)}" oninput="PST_STATE.t3[${i}].pts=this.value;pstDraw()" /></div>`).join('')}`;
    } else {
      midControls = `<select class="inp" onchange="PST_STATE.mid=this.value;PST_STATE.msg='';mountPosterStudio()">${opt(s.mid, '-- মেম্বার নির্বাচন করুন --')}</select>`;
      if (s.type === 'best') midControls += `<input class="inp" placeholder="স্কোর (499 PTS • GPA 5.00)" value="${esc(s.metric)}" oninput="PST_STATE.metric=this.value;pstDraw()" />`;
      if (s.type === 'national') midControls += `<input class="inp bn" placeholder="দিবসের নাম (যেমন: মহান বিজয় দিবস)" value="${esc(s.headline)}" oninput="PST_STATE.headline=this.value;pstDraw()" />`;
    }

    host.innerHTML = `<div class="grid-2" style="align-items:start">
      <div class="card-3d stack">
        <div><span class="badge badge-green">HBAYEF Brand Studio</span><h2 class="bn" style="font-size:18px;font-weight:800;color:#6DD400;margin-top:4px">🎨 পোস্টার ও জন্মদিন স্টুডিও (৫টি ডিজাইন)</h2></div>
        <div class="grid-2">
          <select class="inp" onchange="pstMode(this.value)">
            <option value="bday" ${s.type === 'bday' ? 'selected' : ''}>🎂 শুভ জন্মদিন</option>
            <option value="best" ${s.type === 'best' ? 'selected' : ''}>🏆 Best Board Member</option>
            <option value="top3" ${s.type === 'top3' ? 'selected' : ''}>🥇 Top 3 লিডারবোর্ড</option>
            <option value="appt" ${s.type === 'appt' ? 'selected' : ''}>📌 Appointment / নিয়োগ</option>
            <option value="national" ${s.type === 'national' ? 'selected' : ''}>🇧🇩 জাতীয় দিবস</option>
          </select>
          <select class="inp" onchange="PST_STATE.org=this.value;pstDraw()">${['HBAYEF', 'TALENTOVA', 'GENIUS X', 'NB EXCELSTAR PLATFORM', 'HBAYEF_EC'].map(o => `<option value="${o}" ${s.org === o ? 'selected' : ''}>${o}</option>`).join('')}</select>
        </div>
        ${midControls}
        <div class="grid-2">
          <input class="inp" placeholder="তারিখ / সেশন" value="${esc(s.ed)}" oninput="PST_STATE.ed=this.value;pstDraw()" />
          <select class="inp" onchange="PST_STATE.sig=this.value;pstDraw()"><option value="ceo" ${s.sig === 'ceo' ? 'selected' : ''}>CEO স্বাক্ষর</option><option value="2sig" ${s.sig === '2sig' ? 'selected' : ''}>২টি স্বাক্ষর</option><option value="none" ${s.sig === 'none' ? 'selected' : ''}>স্বাক্ষর ছাড়া</option></select>
        </div>
        <textarea rows="3" class="inp bn" oninput="PST_STATE.msg=this.value;pstDraw()">${esc(s.msg)}</textarea>
        <div style="display:flex;gap:7px"><button onclick="downloadPosterPng()" class="btn btn-green bn" style="flex:1">⬇️ HD PNG (1080×1350)</button><button onclick="copyPosterCaption()" class="btn btn-royal bn">📋 ক্যাপশন</button></div>
      </div>
      <div class="card-3d stack" style="align-items:center"><div style="font-size:11.5px;font-weight:800;color:#6DD400">LIVE 4:5 HD PREVIEW</div><div id="pst-wrap" style="width:100%;display:flex;justify-content:center;overflow:hidden"></div></div>
    </div>`;
    pstDraw();
  } catch (err) {
    host.innerHTML = `<div class="card-3d bn" style="color:#FCA5A5">পোস্টার স্টুডিও ত্রুটি: ${esc(err.message)}</div>`;
  }
};
window.pstMode = function (t) {
  PST_STATE.type = t; PST_STATE.msg = '';
  if (t === 'bday') PST_STATE.ed = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  mountPosterStudio();
};

window.pstLoadTop3 = async function () {
  const s = PST_STATE;
  const { data, error } = await sb.rpc('get_points_leaderboard', { p_year: s.yr, p_month: s.mo ? Number(s.mo) : null });
  if (error || !data?.length) return hbToast('পয়েন্ট ডাটা পাওয়া যায়নি।', 'error');
  [0, 1, 2].forEach(i => { const r = data[i]; s.t3[i] = r ? { id: r.member_id, pts: `${s.mo ? r.monthly_points : r.yearly_points} PTS` } : { id: '', pts: '' }; });
  s.ed = s.mo ? `${_PST_M[Number(s.mo) - 1]} ${s.yr}` : `Annual ${s.yr}`; s.msg = _pstDefMsg(null, 'top3');
  mountPosterStudio(); hbToast('টপ ৩ অটো লোড হয়েছে!', 'success');
};

window.pstDraw = function () {
  const wrap = $('pst-wrap'); if (!wrap) return;
  const s = PST_STATE, m = (window.A_MEMS || []).find(x => String(x.id) === String(s.mid)) || {};
  const logo = _pstLogo(s.org), sigs = _pstSigs(s.sig), des = m.id ? _pstDes(m.id) : 'HBAYEF Board';
  const sigHtml = dark => sigs.length ? `<div style="display:flex;justify-content:${sigs.length === 1 ? 'flex-end' : 'space-around'};gap:12px">${sigs.map(sg => `<div style="text-align:center;min-width:120px">${sg.signature_url ? `<img src="${esc(sg.signature_url)}" crossorigin="anonymous" style="max-height:28px;object-fit:contain;${dark ? 'filter:brightness(0) invert(1)' : ''}">` : ''}<div style="border-top:1px solid ${dark ? '#C8A24A' : '#061838'};padding-top:2px;font-size:9.5px;color:${dark ? '#FFF' : '#061838'}"><b>${esc(sg.signer_name || '')}</b><div style="font-size:8px;opacity:.75">${esc(sg.signer_title || '')}</div></div></div>`).join('')}</div>` : '';
  const ph = (w, h, bdr, rad) => `<div style="width:${w}px;height:${h}px;border-radius:${rad};border:${bdr};overflow:hidden;background:#071A3E;flex-shrink:0">${m.photo_url ? `<img src="${esc(m.photo_url)}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:cover;object-position:top center">` : ''}</div>`;
  const lg = (sz = 42) => logo ? `<img src="${esc(logo)}" crossorigin="anonymous" style="width:${sz}px;height:${sz}px;object-fit:contain;background:#FFF;border-radius:8px;padding:3px">` : '';
  let card = '';

  if (s.type === 'bday') {
    card = `<div id="hb-poster-canvas" style="width:540px;height:675px;background:linear-gradient(160deg,#FFFFFF 0%,#F2FBF4 55%,#EAF2FF 100%);color:#061838;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;padding:24px 28px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;border-bottom:8px solid #4FA300">
      <div style="display:flex;justify-content:space-between;align-items:center"><div style="display:flex;align-items:center;gap:10px">${lg(42)}<div><b style="font-size:13px">${esc(s.org)}</b><div style="font-size:9px;color:#475569">Youth &amp; Education Foundation</div></div></div><span style="background:#00388C;color:#FFF;padding:4px 12px;border-radius:99px;font-size:10px;font-weight:800">${esc(s.ed)}</span></div>
      <div style="text-align:center">
        <div style="font-size:10.5px;font-weight:800;letter-spacing:1.8px;color:#4FA300">WARMEST BIRTHDAY WISHES</div>
        <div class="bn" style="font-size:36px;font-weight:900;color:#061838;line-height:1.1">শুভ জন্মদিন</div>
        <div style="display:flex;justify-content:center;margin:14px 0">${ph(178, 210, '4px solid #FFFFFF', '90px 90px 14px 14px')}</div>
        <div style="font-size:22px;font-weight:900;color:#061838">${esc(m.full_name_en || '')}</div>
        <div class="bn" style="font-size:17px;font-weight:700;color:#4FA300">${esc(m.full_name_bn || '')}</div>
        <div style="display:inline-block;margin-top:6px;padding:4px 14px;background:#061838;color:#FFF;border-radius:6px;font-size:10.5px;font-weight:700">${esc(des)}</div>
      </div>
      <div class="bn" style="background:#FFFFFF;border-left:4px solid #4FA300;border-radius:8px;padding:10px 14px;font-size:12px;line-height:1.55;color:#334155;text-align:center">${esc(s.msg)}</div>
      <div>${sigHtml(false)}</div>
    </div>`;
  } else if (s.type === 'best') {
    card = `<div id="hb-poster-canvas" style="width:540px;height:675px;display:grid;grid-template-columns:215px 1fr;background:#FFFFFF;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;overflow:hidden;box-sizing:border-box">
      <div style="background:linear-gradient(180deg,#061838 0%,#00388C 100%);padding:22px 16px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;border-right:4px solid #C8A24A">
        <div style="text-align:center">${lg(48)}<div style="font-size:10px;color:#E2C686;font-weight:800;letter-spacing:1.2px;margin-top:8px">EXCELLENCE AWARD</div></div>
        <div style="text-align:center">${ph(156, 194, '3px solid #C8A24A', '10px')}<div style="margin-top:10px;background:#4FA300;color:#FFF;padding:5px 10px;border-radius:6px;font-size:10.5px;font-weight:800">${esc(s.metric)}</div></div>
        <div style="font-size:9px;color:#CBD5E1;font-family:monospace">ID: ${esc(m.member_code || 'HBAYEF')}</div>
      </div>
      <div style="padding:28px 24px;display:flex;flex-direction:column;justify-content:space-between;color:#061838">
        <div style="text-align:right"><span style="font-size:9.5px;font-weight:800;color:#00388C;background:#EFF6FF;padding:4px 10px;border-radius:99px">${esc(s.ed)}</span></div>
        <div>
          <div style="font-size:10px;font-weight:800;letter-spacing:1.6px;color:#4FA300">OFFICIAL RECOGNITION</div>
          <div style="font-size:30px;font-weight:900;line-height:1.1;margin:4px 0 12px;color:#061838">BEST BOARD<br>MEMBER</div>
          <div style="width:44px;height:3px;background:#C8A24A;margin-bottom:14px"></div>
          <div style="font-size:20px;font-weight:800;color:#00388C">${esc(m.full_name_en || '')}</div>
          <div class="bn" style="font-size:15px;font-weight:700;color:#4FA300;margin-top:2px">${esc(m.full_name_bn || '')}</div>
          <div style="font-size:11px;font-weight:700;color:#475569;margin-top:6px">${esc(des)}</div>
          <p class="bn" style="margin-top:14px;font-size:12px;color:#334155;line-height:1.6">${esc(s.msg)}</p>
        </div>
        <div>${sigHtml(false)}</div>
      </div>
    </div>`;
  } else if (s.type === 'top3') {
    const cols = ['#4FA300', '#00388C', '#C8A24A'];
    const cards = [0, 1, 2].map(i => {
      const mm = (window.A_MEMS || []).find(x => String(x.id) === String(s.t3[i].id)) || {};
      return `<div style="display:flex;align-items:center;gap:12px;background:#F8FAFC;border:1px solid #E2E8F0;border-left:7px solid ${cols[i]};border-radius:10px;padding:12px 14px">
        <div style="width:38px;height:38px;border-radius:8px;background:${cols[i]};color:#FFF;font-weight:900;font-size:16px;display:flex;align-items:center;justify-content:center">#${i + 1}</div>
        <div style="width:58px;height:68px;border-radius:8px;overflow:hidden;background:#061838;flex-shrink:0">${mm.photo_url ? `<img src="${esc(mm.photo_url)}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:cover;object-position:top center">` : ''}</div>
        <div style="flex:1;min-width:0"><div style="font-size:15.5px;font-weight:800;color:#061838">${esc(mm.full_name_en || `Rank #${i + 1}`)}</div><div class="bn" style="font-size:12.5px;color:#4FA300;font-weight:700">${esc(mm.full_name_bn || '')}</div></div>
        <div style="background:#061838;color:#FFF;padding:6px 10px;border-radius:6px;font-size:11.5px;font-weight:800">${esc(s.t3[i].pts || '0 PTS')}</div>
      </div>`;
    }).join('');
    card = `<div id="hb-poster-canvas" style="width:540px;height:675px;background:#FFFFFF;color:#061838;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box">
      <div style="background:#061838;color:#FFF;padding:22px 26px;border-bottom:5px solid #4FA300;display:flex;justify-content:space-between;align-items:center"><div><div style="font-size:10px;color:#6DD400;font-weight:800">${esc(s.ed).toUpperCase()}</div><div class="bn" style="font-size:24px;font-weight:900">সেরা ৩ বোর্ড মেম্বার</div></div>${lg(46)}</div>
      <div style="padding:20px 26px;display:flex;flex-direction:column;gap:14px">${cards}</div>
      <div style="padding:0 26px 20px"><div class="bn" style="font-size:11.5px;color:#334155;text-align:center;margin-bottom:12px">${esc(s.msg)}</div>${sigHtml(false)}</div>
    </div>`;
  } else if (s.type === 'appt') {
    card = `<div id="hb-poster-canvas" style="width:540px;height:675px;background:#FFFFFF;color:#061838;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;overflow:hidden">
      <div style="height:14px;background:linear-gradient(90deg,#061838 0%,#061838 68%,#4FA300 68%)"></div>
      <div style="padding:20px 30px;flex:1;display:flex;flex-direction:column;justify-content:space-between">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #E2E8F0;padding-bottom:12px"><div style="display:flex;align-items:center;gap:10px">${lg(44)}<div><b style="font-size:13.5px">${esc(s.org)}</b><div style="font-size:9px;color:#475569">OFFICIAL APPOINTMENT</div></div></div><span style="font-size:10px;font-weight:800;color:#00388C">${esc(s.ed)}</span></div>
        <div style="border-left:5px solid #00388C;padding-left:14px"><div style="font-size:10.5px;font-weight:800;color:#4FA300">CONGRATULATIONS</div><div style="font-size:28px;font-weight:900;color:#061838;line-height:1.1">OFFICIAL<br>APPOINTMENT</div></div>
        <div style="display:flex;align-items:center;gap:18px;background:#F8FAFC;padding:14px;border-radius:10px;border:1px solid #CBD5E1">${ph(132, 160, '2px solid #061838', '8px')}<div><div style="font-size:10px;font-family:monospace;color:#00388C;font-weight:800">ID: ${esc(m.member_code || 'HBAYEF')}</div><div style="font-size:20px;font-weight:800;margin-top:2px">${esc(m.full_name_en || '')}</div><div class="bn" style="font-size:14.5px;font-weight:700;color:#4FA300">${esc(m.full_name_bn || '')}</div><div style="margin-top:8px;padding:4px 10px;background:#061838;color:#FFF;font-size:10.5px;font-weight:700;border-radius:4px;display:inline-block">${esc(des)}</div></div></div>
        <p class="bn" style="font-size:12px;color:#334155;line-height:1.65;margin:0">${esc(s.msg)}</p>
        <div>${sigHtml(false)}</div>
      </div>
      <div style="height:10px;background:#061838"></div>
    </div>`;
  } else {
    card = `<div id="hb-poster-canvas" style="width:540px;height:675px;background:radial-gradient(circle at 50% 40%,#F42A41 0%,#F42A41 21%,#006A4E 21.5%,#004B37 100%);color:#FFFFFF;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;padding:26px 30px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between">
      <div style="display:flex;justify-content:space-between;align-items:center"><div style="display:flex;align-items:center;gap:10px;background:#FFFFFF;color:#061838;padding:5px 12px;border-radius:99px">${lg(32)}<b style="font-size:12px">${esc(s.org)}</b></div><span style="font-size:10px;font-weight:800;background:rgba(0,0,0,.28);padding:5px 11px;border-radius:99px">${esc(s.ed)}</span></div>
      <div style="text-align:center"><div class="bn" style="font-size:38px;font-weight:900;text-shadow:0 3px 12px rgba(0,0,0,.4)">${esc(s.headline || 'মহান বিজয় দিবস')}</div><div class="bn" style="font-size:13.5px;line-height:1.65;max-width:410px;margin:18px auto 0;background:rgba(0,40,28,.55);padding:12px 16px;border-radius:10px">${esc(s.msg)}</div></div>
      <div style="border-top:2px solid rgba(255,255,255,.3);padding-top:12px">${sigHtml(true)}</div>
    </div>`;
  }

  const sc = Math.min(1, Math.max(240, wrap.clientWidth - 4) / 540);
  wrap.innerHTML = `<div style="width:${Math.round(540 * sc)}px;height:${Math.round(675 * sc)}px;overflow:hidden"><div style="transform:scale(${sc});transform-origin:top left;width:540px;height:675px">${card}</div></div>`;
};

window.downloadPosterPng = async function () {
  const src = $('hb-poster-canvas'); if (!src || typeof html2canvas !== 'function') return hbToast('ইঞ্জিন প্রস্তুত নয়।', 'error');
  const h = document.createElement('div'); h.style.cssText = 'position:fixed;left:-9999px;top:0;width:540px;height:675px';
  const cl = src.cloneNode(true); cl.style.transform = 'none'; h.appendChild(cl); document.body.appendChild(h);
  try {
    hbToast('HD পোস্টার তৈরি হচ্ছে...');
    const c = await html2canvas(cl, { scale: 2, useCORS: true, allowTaint: false, backgroundColor: '#FFFFFF', logging: false });
    const a = document.createElement('a'); a.download = `HBAYEF_${PST_STATE.type}_${Date.now()}.png`; a.href = c.toDataURL('image/png', 1.0); a.click();
    hbToast('HD পোস্টার ডাউনলোড হয়েছে!', 'success');
  } catch (e) { hbToast('ডাউনলোড ব্যর্থ: ' + e.message, 'error'); } finally { h.remove(); }
};

window.copyPosterCaption = function () {
  const m = (window.A_MEMS || []).find(x => String(x.id) === String(PST_STATE.mid));
  const head = PST_STATE.type === 'bday' ? `🎂 শুভ জন্মদিন ${m?.full_name_bn || ''} (${m?.full_name_en || ''})!`
    : (PST_STATE.type === 'top3' ? `🥇 সেরা ৩ বোর্ড মেম্বার (${PST_STATE.ed})`
    : (PST_STATE.type === 'best' ? `🏆 Best Board Member (${PST_STATE.ed}) — ${m?.full_name_en || ''}`
    : (PST_STATE.type === 'appt' ? `📌 Official Appointment — ${m?.full_name_en || ''}` : `🇧🇩 ${PST_STATE.headline || 'মহান বিজয় দিবস'}`)));
  navigator.clipboard.writeText(`${head}\n\n${PST_STATE.msg}\n\n#HBAYEF #YouthLeadership`).then(() => hbToast('ক্যাপশন কপি হয়েছে!', 'success'));
};
