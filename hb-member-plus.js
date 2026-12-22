/* HBAYEF Member Panel Plus: 3D DP Maker, Executive ID, Countdowns & 3-Tier Family Gallery (hb-member-plus.js v1 — Block 1) */
(function () {
  if (window.__HB_MP_V1 || !location.pathname.toLowerCase().includes('member')) return;
  window.__HB_MP_V1 = true;

  const _e = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
  const _bn = s => String(s ?? '').replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  const stripBg = (u, t = 228) => (u && typeof window.hbStripWhiteBg === 'function') ? window.hbStripWhiteBg(u, t) : Promise.resolve(u || '');

  const THEMES = {
    crimson:  { name:'Crimson',  c1:'#7A0D1E', c2:'#32020B', nameCol:'#6B0A19', acc:'#F5DC7B' },
    navy:     { name:'Navy',     c1:'#0D367D', c2:'#04122B', nameCol:'#061838', acc:'#F5DC7B' },
    emerald:  { name:'Emerald',  c1:'#007A59', c2:'#022C21', nameCol:'#005740', acc:'#D4AF37' },
    charcoal: { name:'Charcoal', c1:'#33302A', c2:'#11141B', nameCol:'#1E293B', acc:'#F5DC7B' }
  };

  if (!document.getElementById('hb-mp-css')) {
    const st = document.createElement('style'); st.id = 'hb-mp-css';
    st.textContent = `
      .hmp-card{background:#FFF;border:1.5px solid #CBD8E6;border-top:4px solid #006A4E;border-radius:14px;padding:13px;color:#0F172A;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif;margin-top:12px}
      .hmp-head{background:linear-gradient(90deg,#061838,#00388C 55%,#006A4E);color:#FFF;padding:9px 12px;border-radius:9px;margin-bottom:11px;display:flex;justify-content:space-between;align-items:center;gap:8px}
      .hmp-btn-on{background:#4FA300!important;color:#FFF!important;border-color:#4FA300!important}
      .hmp-grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .hmp-lbl{display:block;font-size:11px;font-weight:800;color:#334155;margin:8px 0 3px}
      .hmp-sel,.hmp-rng{width:100%;box-sizing:border-box;padding:8px 9px;border-radius:8px;border:1.5px solid #94A3B8;background:#F8FAFC;color:#061838;font-size:12px;font-weight:700}
      .hmp-themes{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:5px}
      .hmp-th{padding:7px 4px;border-radius:8px;border:2px solid #CBD5E1;color:#FFF;font-size:10.5px;font-weight:800;cursor:pointer;text-align:center}
      .hmp-th.on{border-color:#D4AF37;box-shadow:0 0 0 2px #061838}
      .hmp-dp-prev{width:100%;max-width:340px;aspect-ratio:1/1;margin:10px auto;border-radius:10px;border:1.5px solid #CBD5E1;box-shadow:0 8px 22px rgba(6,24,56,.16);display:block;background:#FFF}
      .hmp-act{width:100%;padding:11px;border:none;border-radius:9px;background:#006A4E;color:#FFF;font-size:13.5px;font-weight:800;cursor:pointer;margin-top:9px}
      .hmp-act.navy{background:#061838}.hmp-act.ghost{background:#E2E8F0;color:#061838}

      /* Full Executive ID Card (Exempt from light override via .hb-exec-id!) */
      .hb-exec-id{max-width:410px;margin:10px auto;background:#FFFFFF;border-radius:16px;overflow:hidden;border:2px solid #061838;box-shadow:0 10px 28px rgba(6,24,56,.2);font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;color:#061838}
      .hei-top{background:linear-gradient(125deg,#061838 0%,#00388C 55%,#006A4E 100%);padding:12px 14px;display:flex;align-items:center;gap:10px;border-bottom:3px solid #D4AF37;color:#FFF}
      .hei-top img{width:44px;height:44px;object-fit:contain;flex-shrink:0;filter:drop-shadow(0 0 2px rgba(255,255,255,.9))}
      .hei-body{padding:14px}
      .hei-prof{display:flex;gap:12px;align-items:center;margin-bottom:12px}
      .hei-ph{width:96px;height:118px;border-radius:11px;object-fit:cover;object-position:top center;border:2.5px solid #061838;background:#E8EFF9;flex-shrink:0}
      .hei-badge{display:inline-block;background:#006A4E;color:#FFF;padding:3px 9px;border-radius:6px;font-size:10.5px;font-weight:800;margin-top:4px;line-height:1.25}
      .hei-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px}
      .hei-box{background:#F8FAFC;border:1px solid #CFDCE8;border-radius:8px;padding:7px 9px;min-width:0}
      .hei-box.full{grid-column:1 / -1}
      .hei-box small{display:block;font-size:9px;font-weight:800;color:#64748B;text-transform:uppercase;letter-spacing:.4px}
      .hei-box b{display:block;font-size:11.5px;font-weight:800;color:#061838;margin-top:1px;word-break:break-word}
      .hei-foot{display:flex;justify-content:space-between;align-items:flex-end;margin-top:12px;padding-top:10px;border-top:1.5px dashed #CBD5E1;gap:10px}
      .hei-qr{width:70px;height:70px;border:1.5px solid #CBD5E1;border-radius:8px;padding:3px;background:#FFF;display:block}

      /* Countdowns & 3-Tier Family Photo Gallery */
      .hmp-cd-card{background:linear-gradient(135deg,#061838,#0B2E6B);color:#FFF;border-radius:11px;padding:11px;border-top:3px solid #6DD400;margin-bottom:8px}
      .hmp-cd-nums{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:7px}
      .hmp-cd-c{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);border-radius:8px;padding:5px 2px;text-align:center}
      .hmp-cd-c b{display:block;font-size:15.5px;color:#6DD400}.hmp-cd-c small{font-size:9.5px;color:#E2E8F0;font-weight:700}
      .hmp-f-lead{max-width:190px;margin:0 auto 12px;background:linear-gradient(180deg,#FFFBEB,#FFF);border:2px solid #D4AF37;border-radius:12px;padding:9px;text-align:center}
      .hmp-f-lead img{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:top center;border-radius:8px;border:1.5px solid #061838;background:#E8EFF9}
      .hmp-f-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(74px,1fr));gap:8px;margin-top:7px}
      .hmp-f-mini{text-align:center;background:#F8FAFC;border:1px solid #CFDCE8;border-radius:9px;padding:6px 4px}
      .hmp-f-mini img{width:54px;height:66px;object-fit:cover;object-position:top center;border-radius:7px;border:1.5px solid #061838;background:#E8EFF9;display:block;margin:0 auto 4px}
      .hmp-f-mini b{display:block;font-size:9.5px;color:#061838;line-height:1.18;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
      .hmp-f-mini span{display:block;font-size:8.5px;color:#006A4E;font-weight:700;margin-top:1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

      #hmp-print-stage{display:none}
      @media print{body.hmp-print-id > *:not(#hmp-print-stage){display:none!important}body.hmp-print-id #hmp-print-stage{display:block!important;padding:18px}}
    `;
    document.head.appendChild(st);
  }

  function parseDomFallback() {
    const txt = (document.getElementById('tab-overview')?.innerText || document.getElementById('mp-dash')?.innerText || '');
    const pick = rx => (txt.match(rx)?.[1] || '').trim();
    const img = document.querySelector('#tab-overview img[src*="http"], #mp-dash img[src*="http"]');
    return {
      member_code: pick(/ID:\s*([A-Z0-9-]{3,16})/i) || pick(/\(([A-Z0-9-]{4,14})\)/),
      joining_date: pick(/Joining:\s*([0-9-]+)/i),
      blood_group: pick(/Blood:\s*([ABO]{1,2}[+-])/i),
      dob: pick(/DOB:\s*([0-9-]+)/i),
      email: pick(/Email:\s*([^\s|\n]+@[^\s|\n]+)/i),
      address: pick(/Location:\s*([^\n]+)/i),
      org_line: pick(/Org:\s*([^\n]+)/i),
      photo_url: img?.src || ''
    };
  }

  async function loadProfile() {
    const h = window._HUB?.data?.member || null;
    const dom = parseDomFallback();
    const code = (h?.member_code || dom.member_code || '').trim().toUpperCase();
    let db = null, des = Array.isArray(window._HUB?.data?.designations) ? window._HUB.data.designations : [];
    if (typeof sb !== 'undefined' && code) {
      try {
        const { data } = await sb.from('members').select('*').ilike('member_code', code).maybeSingle();
        if (data) db = data;
        if (db?.id && !des.length) {
          const { data: ds } = await sb.from('member_designations').select('*').eq('member_id', db.id).order('is_primary', { ascending: false });
          if (Array.isArray(ds)) des = ds;
        }
      } catch (_) {}
    }
    const m = Object.assign({}, dom, h || {}, db || {});
    m.member_code = m.member_code || code;
    m.full_name_en = m.full_name_en || m.name || 'HBAYEF Member';
    m.full_name_bn = m.full_name_bn || '';
    m.blood_group = m.blood_group || dom.blood_group || '—';
    m.joining_date = m.joining_date || dom.joining_date || '—';
    m.dob = m.dob || dom.dob || '—';
    m.email = m.email || dom.email || '—';
    m.address = m.address || [m.district, m.division].filter(Boolean).join(', ') || dom.address || 'Bangladesh';
    m.status = m.status || 'Active';
    m.designations = des;
    window._HMP.mem = m;
    return m;
  }

  window._HMP = { _e, _bn, stripBg, THEMES, loadProfile, mem: null, dir: [], cds: [], dp: { theme:'crimson', mode:'studio', zoom:1.05, yOff:0, desIdx:0, localImg:'', fileObj:null }, cdTimer: null };
})();
/* HBAYEF Member Panel Plus — Create Your Profile Picture Studio (1080x1080 HD Canvas, Block 2) */
(function () {
  const M = window._HMP; if (!M) return;
  const { _e, stripBg, THEMES } = M;

  function loadImg(src, cors = true) {
    return new Promise(res => {
      if (!src) return res(null);
      const im = new Image();
      if (cors && !src.startsWith('data:')) im.crossOrigin = 'anonymous';
      im.onload = () => res(im);
      im.onerror = () => res(null);
      im.src = src;
    });
  }

  M.drawDP = async function () {
    const cv = document.getElementById('hb-dp-canvas'); if (!cv) return;
    const ctx = cv.getContext('2d'), m = M.mem || await M.loadProfile();
    const st = M.dp, th = THEMES[st.theme] || THEMES.crimson;
    const desList = m.designations?.length ? m.designations : [{ title_full: 'Board Member', organization: 'HBAYEF' }];
    const pickD = desList[Math.min(st.desIdx, desList.length - 1)];
    const roleTxt = String(pickD.title_full || 'Board Member').toUpperCase();
    const nameTxt = String(m.full_name_en || 'HBAYEF MEMBER').toUpperCase();

    // 1. Clean White Outer Editorial Frame (Matches Reference Layout!)
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 1080, 1080);

    // 2. Textured Inner Background Rectangle (Leaves Top Space for 3D Pop-Out Head + Bottom White Strip for Big Name)
    const bx = 56, by = 128, bw = 968, bh = 812;
    const g = ctx.createRadialGradient(540, 440, 80, 540, 540, 620);
    g.addColorStop(0, th.c1); g.addColorStop(1, th.c2);
    ctx.fillStyle = g;
    ctx.fillRect(bx, by, bw, bh);

    // Subtle Editorial Texture
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    for (let i = 0; i < 420; i++) ctx.fillRect(bx + (i * 73) % bw, by + (i * 41) % bh, 4, 4);

    // 3. Draw Member Photo (Auto Studio Clipped vs 3D Pop-Out Rising Above Top Edge!)
    const photoSrc = st.localImg || m.dp_cutout_url || m.photo_url || '';
    const pImg = await loadImg(photoSrc, true);
    if (pImg) {
      ctx.save();
      ctx.beginPath();
      if (st.mode === 'popout') ctx.rect(bx - 16, 0, bw + 32, by + bh);
      else ctx.rect(bx, by, bw, bh);
      ctx.clip();

      const scaleBase = Math.max(bw / pImg.naturalWidth, (st.mode === 'popout' ? 910 : bh) / pImg.naturalHeight);
      const dw = pImg.naturalWidth * scaleBase * st.zoom;
      const dh = pImg.naturalHeight * scaleBase * st.zoom;
      const dx = (1080 - dw) / 2;
      const dy = (st.mode === 'popout' ? 30 : by) + st.yOff * 2.4;
      ctx.drawImage(pImg, dx, dy, dw, dh);
      ctx.restore();
    }

    // 4. Smooth Bottom Gradient Inside Box so Logos & White Title Pop Cleanly
    const fg = ctx.createLinearGradient(0, 610, 0, by + bh);
    fg.addColorStop(0, 'rgba(0,0,0,0)');
    fg.addColorStop(0.65, 'rgba(0,0,0,0.68)');
    fg.addColorStop(1, th.c2);
    ctx.fillStyle = fg;
    ctx.fillRect(bx, 610, bw, (by + bh) - 610);

    // 5. Dual Transparent Logo Strip (HBAYEF | Org/Committee)
    const rawMain = window.HB_ORG_MAP?.HBAYEF?.logo_url || './icon.svg';
    const rawSub = (pickD.organization && pickD.organization !== 'HBAYEF') ? (window.HB_ORG_MAP?.[pickD.organization]?.logo_url || '') : '';
    const [u1, u2] = await Promise.all([stripBg(rawMain, 228), rawSub ? stripBg(rawSub, 228) : Promise.resolve('')]);
    const [l1, l2] = await Promise.all([loadImg(u1, true), u2 ? loadImg(u2, true) : Promise.resolve(null)]);
    const ly = 772, lh = 66;
    if (l1 && l2) {
      const w1 = (l1.naturalWidth / l1.naturalHeight) * lh, w2 = (l2.naturalWidth / l2.naturalHeight) * lh;
      const tw = Math.min(w1, 130) + 34 + Math.min(w2, 130), sx = (1080 - tw) / 2;
      ctx.drawImage(l1, sx, ly, Math.min(w1, 130), lh);
      ctx.fillStyle = th.acc; ctx.fillRect(sx + Math.min(w1, 130) + 16, ly + 8, 3, lh - 16);
      ctx.drawImage(l2, sx + Math.min(w1, 130) + 34, ly, Math.min(w2, 130), lh);
    } else if (l1) {
      const w1 = Math.min((l1.naturalWidth / l1.naturalHeight) * lh, 150);
      ctx.drawImage(l1, (1080 - w1) / 2, ly, w1, lh);
    }

    // 6. Bold White Designation Overlapping Box Bottom + Huge Name on White Strip
    ctx.textAlign = 'center';
    let rSize = 54;
    do { ctx.font = `900 ${rSize}px "Plus Jakarta Sans", Arial, sans-serif`; rSize -= 2; } while (ctx.measureText(roleTxt).width > 940 && rSize > 24);
    ctx.lineJoin = 'round'; ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(0,0,0,0.88)';
    ctx.strokeText(roleTxt, 540, 922);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(roleTxt, 540, 922);

    let nSize = 78;
    do { ctx.font = `900 ${nSize}px "Plus Jakarta Sans", Arial, sans-serif`; nSize -= 2; } while (ctx.measureText(nameTxt).width > 970 && nSize > 34);
    ctx.shadowColor = 'rgba(0,0,0,0.18)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4;
    ctx.fillStyle = th.nameCol;
    ctx.fillText(nameTxt, 540, 1024);
    ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  };

  window.hmpDpSet = (k, v) => { M.dp[k] = v; if (k === 'theme' || k === 'mode') M.renderDPMaker(); else M.drawDP(); };
  window.hmpDpFile = inp => {
    const f = inp.files?.[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => { M.dp.localImg = r.result; M.drawDP(); };
    r.readAsDataURL(f);
  };
  window.hmpDpDownload = () => {
    const cv = document.getElementById('hb-dp-canvas'); if (!cv) return;
    try {
      const a = document.createElement('a');
      a.download = `HBAYEF-DP-${(M.mem?.member_code || 'MEMBER')}.png`;
      a.href = cv.toDataURL('image/png'); a.click();
    } catch (_) {
      alert('বাইরের ছবিতে সিকিউরিটি লকের কারণে সরাসরি ডাউনলোড হয়নি। অনুগ্রহ করে নিচ থেকে আপনার গ্যালারির ছবিটি একবার আপলোড করে আবার ডাউনলোড চাপুন।');
    }
  };

  M.renderDPMaker = async function () {
    const box = document.getElementById('hb-mp-dp-panel'); if (!box) return;
    const m = M.mem || await M.loadProfile();
    const desList = m.designations?.length ? m.designations : [{ title_full: 'Board Member', organization: 'HBAYEF' }];
    box.innerHTML = `<div class="hmp-card">
      <div class="hmp-head"><b style="font-size:13.5px">🎨 Create Your Profile Picture</b><span style="font-size:10px;background:rgba(255,255,255,.18);padding:2px 8px;border-radius:99px">Facebook • HD 1080×1080</span></div>
      <canvas id="hb-dp-canvas" class="hmp-dp-prev" width="1080" height="1080"></canvas>
      <div class="hmp-grid2">
        <button type="button" class="hmp-act ${M.dp.mode === 'studio' ? '' : 'ghost'}" style="margin-top:0" onclick="window.hmpDpSet('mode','studio')">🖼️ অটো স্টুডিও মোড</button>
        <button type="button" class="hmp-act ${M.dp.mode === 'popout' ? 'navy' : 'ghost'}" style="margin-top:0" onclick="window.hmpDpSet('mode','popout')">✨ 3D পপ-আউট মোড</button>
      </div>
      <label class="hmp-lbl">ব্যাকগ্রাউন্ড থিম</label>
      <div class="hmp-themes">${Object.entries(THEMES).map(([k, t]) => `<button type="button" class="hmp-th ${M.dp.theme === k ? 'on' : ''}" style="background:${t.c1}" onclick="window.hmpDpSet('theme','${k}')">${t.name}</button>`).join('')}</div>
      <label class="hmp-lbl">কোন পদবী দিয়ে DP বানাবেন?</label>
      <select class="hmp-sel" onchange="window.hmpDpSet('desIdx',Number(this.value))">${desList.map((d, i) => `<option value="${i}" ${M.dp.desIdx === i ? 'selected' : ''}>${_e(d.title_full)} (${_e(d.organization || 'HBAYEF')})</option>`).join('')}</select>
      <label class="hmp-lbl">নিজের ছবি আপলোড / 3D PNG কাটআউট <a href="https://www.remove.bg/upload" target="_blank" style="color:#00388C;margin-left:4px">(ব্যাকগ্রাউন্ড মুছুন ↗)</a></label>
      <input type="file" accept="image/*" class="hmp-sel" onchange="window.hmpDpFile(this)" />
      <div class="hmp-grid2">
        <div><label class="hmp-lbl">জুম (${Math.round(M.dp.zoom * 100)}%)</label><input type="range" class="hmp-rng" min="0.8" max="1.9" step="0.05" value="${M.dp.zoom}" oninput="window.hmpDpSet('zoom',Number(this.value))" /></div>
        <div><label class="hmp-lbl">ওপর-নিচ</label><input type="range" class="hmp-rng" min="-90" max="90" step="2" value="${M.dp.yOff}" oninput="window.hmpDpSet('yOff',Number(this.value))" /></div>
      </div>
      <button type="button" class="hmp-act" onclick="window.hmpDpDownload()">⬇️ HD প্রোফাইল পিকচার ডাউনলোড করুন</button>
    </div>`;
    M.drawDP();
  };
})();
/* HBAYEF Member Panel Plus — Full Executive ID Card Studio (English Institutional Layout, Block 3) */
(function () {
  const M = window._HMP; if (!M) return;
  const { _e, stripBg } = M;

  window.hmpPrintId = function () {
    const card = document.querySelector('.hb-exec-id'); if (!card) return;
    let stage = document.getElementById('hmp-print-stage');
    if (!stage) { stage = document.createElement('div'); stage.id = 'hmp-print-stage'; document.body.appendChild(stage); }
    stage.innerHTML = ''; stage.appendChild(card.cloneNode(true));
    document.body.classList.add('hmp-print-id');
    const clean = () => document.body.classList.remove('hmp-print-id');
    window.addEventListener('afterprint', clean, { once: true });
    setTimeout(() => { window.print(); setTimeout(clean, 800); }, 120);
  };

  window.hmpToggleOldId = function () {
    const oldEl = document.getElementById('idcard-stage');
    if (!oldEl) return;
    oldEl.style.display = oldEl.style.display === 'none' ? '' : 'none';
  };

  M.buildExecIdHTML = async function () {
    const m = M.mem || await M.loadProfile();
    const rawLg = window.HB_ORG_MAP?.HBAYEF?.logo_url || './icon.svg';
    const lg = await stripBg(rawLg, 228);
    const prim = (m.designations || []).find(d => d.is_primary) || (m.designations || [])[0] || { title_full: 'Board Member', organization: 'HBAYEF' };
    const orgTxt = [...new Set((m.designations || []).map(d => d.organization).filter(Boolean))].join(' • ') || 'HBAYEF';
    const base = location.origin + location.pathname.replace(/member\.html.*/i, '');
    const vUrl = `${base}verify.html?code=${encodeURIComponent(m.member_code || '')}`;
    const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=130x130&margin=2&data=${encodeURIComponent(vUrl)}`;
    const sigRaw = window.HB_ORG_MAP?.HBAYEF?.signature_url || '';
    const sigImg = sigRaw ? await stripBg(sigRaw, 220) : '';

    return `<div id="hmp-exec-wrap">
      <div class="hb-exec-id">
        <div class="hei-top">
          <img src="${_e(lg)}" alt="HBAYEF">
          <div style="min-width:0">
            <div style="font-size:11.5px;font-weight:900;letter-spacing:.35px;line-height:1.2">HRIDOY BARUA AKASH YOUTH &amp; EDUCATION FOUNDATION</div>
            <div style="font-size:9.5px;color:#F5DC7B;font-weight:800;letter-spacing:.9px;margin-top:2px">OFFICIAL EXECUTIVE IDENTITY CARD • HBAYEF OS</div>
          </div>
        </div>
        <div class="hei-body">
          <div class="hei-prof">
            ${m.photo_url ? `<img class="hei-ph" src="${_e(m.photo_url)}" alt="${_e(m.full_name_en)}">` : `<div class="hei-ph" style="display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:900;color:#00388C">${_e((m.full_name_en || 'H')[0])}</div>`}
            <div style="min-width:0;flex:1">
              <div style="font-size:17px;font-weight:900;color:#061838;line-height:1.18">${_e(m.full_name_en)}</div>
              ${m.full_name_bn ? `<div style="font-size:13px;font-weight:700;color:#006A4E;margin-top:2px;font-family:'Hind Siliguri',sans-serif">${_e(m.full_name_bn)}</div>` : ''}
              <div class="hei-badge">${_e(prim.title_full || 'Board Member')}</div>
              <div style="font-size:10.5px;font-weight:800;color:#00388C;margin-top:6px;font-family:monospace">ID: ${_e(m.member_code)}</div>
              <div style="font-size:9.5px;color:#475569;font-weight:700;margin-top:2px;line-height:1.3">${_e(orgTxt)}</div>
            </div>
          </div>
          <div class="hei-grid">
            <div class="hei-box"><small>Date of Birth</small><b>${_e(m.dob)}</b></div>
            <div class="hei-box"><small>Blood Group</small><b style="color:#B91C1C">${_e(m.blood_group)}</b></div>
            <div class="hei-box"><small>Joining Date</small><b>${_e(m.joining_date)}</b></div>
            <div class="hei-box"><small>Member Status</small><b style="color:#006A4E">● ${_e(m.status)}</b></div>
            <div class="hei-box full"><small>Email Address</small><b>${_e(m.email)}</b></div>
            <div class="hei-box full"><small>Present / Permanent Address</small><b>${_e(m.address)}</b></div>
          </div>
          <div class="hei-foot">
            <div style="text-align:left">
              ${sigImg ? `<img src="${_e(sigImg)}" style="height:28px;object-fit:contain;display:block;margin-bottom:2px">` : `<div style="font-style:italic;font-weight:900;font-size:13px;color:#00388C">Hridoy Barua Akash</div>`}
              <div style="border-top:1px solid #061838;padding-top:2px;font-size:9.5px;font-weight:800;color:#061838">Founder, Chairman &amp; CEO</div>
              <div style="font-size:8.5px;color:#64748B;font-weight:700">HBAYEF • Authorized Signatory</div>
            </div>
            <div style="text-align:center">
              <img class="hei-qr" src="${qrSrc}" alt="Verify QR">
              <div style="font-size:8px;font-weight:800;color:#061838;margin-top:2px">SCAN TO VERIFY</div>
            </div>
          </div>
        </div>
        <div style="background:#061838;color:#F5DC7B;text-align:center;font-size:9px;font-weight:700;padding:6px;letter-spacing:.5px">If found, please return to HBAYEF Headquarters, Chattogram, Bangladesh</div>
      </div>
      <div class="hmp-grid2" style="max-width:410px;margin:8px auto 12px">
        <button type="button" class="hmp-act" style="margin-top:0" onclick="window.hmpPrintId()">🖨️ Print / Save PDF</button>
        <button type="button" class="hmp-act ghost" style="margin-top:0" onclick="window.hmpToggleOldId()">পুরোনো কার্ড দেখুন</button>
      </div>
    </div>`;
  };

  M.mountExecIdCard = async function () {
    const oldStage = document.getElementById('idcard-stage');
    const host = document.getElementById('tab-idcard') || document.getElementById('tab-id') || (oldStage ? oldStage.parentElement : null);
    if (!host) return;
    if (oldStage && !oldStage.dataset.hmpHid) { oldStage.style.display = 'none'; oldStage.dataset.hmpHid = '1'; }
    if (document.getElementById('hmp-exec-wrap')) return;
    const tmp = document.createElement('div');
    tmp.innerHTML = await M.buildExecIdHTML();
    if (oldStage) host.insertBefore(tmp.firstElementChild, oldStage);
    else host.prepend(tmp.firstElementChild);
  };
})();
/* HBAYEF Member Panel Plus — Countdowns, 3-Tier Family Gallery, DP Tab & Boot (Block 4) */
(function () {
  const M = window._HMP; if (!M) return;
  const { _e, _bn } = M;

  function findTabStrip() {
    const ref = Array.from(document.querySelectorAll('button')).find(b => b.id !== 'hb-mp-dp-tab' && /^(Overview|আইডি কার্ড)$/i.test((b.textContent || '').trim()));
    return ref ? { bar: ref.parentElement, ref } : null;
  }

  function hideDpPanel() {
    document.getElementById('hb-mp-dp-tab')?.classList.remove('hmp-btn-on');
    const p = document.getElementById('hb-mp-dp-panel');
    if (p) {
      p.style.display = 'none';
      Array.from(p.parentElement.children).forEach(ch => {
        if (ch !== p && ch.dataset.hmpHid === '1') { ch.style.display = ch.dataset.hmpPrev || ''; delete ch.dataset.hmpHid; delete ch.dataset.hmpPrev; }
      });
    }
  }

  window.hmpOpenDpTab = function () {
    const p = document.getElementById('hb-mp-dp-panel'); if (!p) return;
    document.getElementById('hb-cq-mem-tab')?.classList.remove('hcq-tab-on');
    const qp = document.getElementById('hb-cq-mem-panel'); if (qp) qp.style.display = 'none';
    document.getElementById('hb-mp-dp-tab')?.classList.add('hmp-btn-on');
    Array.from(p.parentElement.children).forEach(ch => {
      if (ch !== p && (ch.id?.startsWith('tab-') || ch.classList.contains('mp-pane') || ch.id?.startsWith('mp-tab-'))) {
        if (ch.dataset.hmpHid !== '1') { ch.dataset.hmpPrev = ch.style.display || ''; ch.dataset.hmpHid = '1'; }
        ch.style.display = 'none';
      }
    });
    p.style.display = 'block';
    M.renderDPMaker();
  };

  function renderCountdowns(ov) {
    if (!M.cds.length) return;
    const myOrgs = new Set(['HBAYEF', ...(M.mem?.designations || []).map(d => d.organization).filter(Boolean)]);
    const list = M.cds.filter(c => myOrgs.has(c.organization_key)).slice(0, 3);
    if (!list.length) return;
    let box = document.getElementById('hmp-cd-box');
    if (!box) { box = document.createElement('div'); box.id = 'hmp-cd-box'; box.className = 'hmp-card'; ov.appendChild(box); }
    box.innerHTML = `<div class="hmp-head"><b style="font-size:13.5px">⏳ আসন্ন ইভেন্ট কাউন্টডাউন</b><span style="font-size:10.5px">${_bn(list.length)}টি</span></div>` +
      list.map(c => `<div class="hmp-cd-card"><div style="font-size:13.5px;font-weight:900">${_e(c.title)}</div><div class="hmp-cd-nums" data-hmp-cd="${_e(c.target_at)}">
        <div class="hmp-cd-c"><b class="cd-d">০০</b><small>দিন</small></div><div class="hmp-cd-c"><b class="cd-h">০০</b><small>ঘণ্টা</small></div>
        <div class="hmp-cd-c"><b class="cd-m">০০</b><small>মিনিট</small></div><div class="hmp-cd-c"><b class="cd-s">০০</b><small>সেকেন্ড</small></div>
      </div></div>`).join('');
    if (M.cdTimer) clearInterval(M.cdTimer);
    const tick = () => box.querySelectorAll('[data-hmp-cd]').forEach(el => {
      const df = Math.max(0, new Date(el.dataset.hmpCd).getTime() - Date.now());
      el.querySelector('.cd-d').textContent = _bn(String(Math.floor(df / 864e5)).padStart(2, '0'));
      el.querySelector('.cd-h').textContent = _bn(String(Math.floor((df % 864e5) / 36e5)).padStart(2, '0'));
      el.querySelector('.cd-m').textContent = _bn(String(Math.floor((df % 36e5) / 6e4)).padStart(2, '0'));
      el.querySelector('.cd-s').textContent = _bn(String(Math.floor((df % 6e4) / 1e3)).padStart(2, '0'));
    });
    tick(); M.cdTimer = setInterval(tick, 1000);
  }

  function miniCard(r) {
    const prim = (r.designations || []).find(d => d.is_primary) || (r.designations || [])[0] || {};
    return `<div class="hmp-f-mini">${r.photo_url ? `<img src="${_e(r.photo_url)}" loading="lazy">` : `<div style="width:54px;height:66px;border-radius:7px;background:#E2E8F0;margin:0 auto 4px;display:flex;align-items:center;justify-content:center;font-weight:900;color:#00388C">${_e((r.full_name_en || 'H')[0])}</div>`}<b>${_e(r.full_name_bn || r.full_name_en)}</b><span>${_e((prim.title_full || 'Member').split(',')[0])}</span></div>`;
  }

  function renderFamilyGallery(ov) {
    if (!M.dir.length) return;
    let box = document.getElementById('hmp-fam-box');
    if (!box) { box = document.createElement('div'); box.id = 'hmp-fam-box'; box.className = 'hmp-card'; }
    const posters = document.getElementById('hb-cq-mem-posters');
    if (posters && posters.parentElement === ov) ov.insertBefore(box, posters);
    else ov.appendChild(box);

    const isFounder = r => String(r.member_code || '').toUpperCase() === 'FCC271' || (r.designations || []).some(d => /Founder/i.test(d.title_full || ''));
    const founder = M.dir.find(isFounder);
    const others = M.dir.filter(r => r !== founder);

    const myOrgs = [...new Set((M.mem?.designations || []).map(d => d.organization).filter(o => o && o !== 'HBAYEF'))];
    const orgSections = myOrgs.map(org => {
      const peers = M.dir.filter(r => (r.designations || []).some(d => d.organization === org));
      if (!peers.length) return '';
      return `<div style="margin-top:12px;padding-top:10px;border-top:1px dashed #CBD5E1"><div style="font-size:12px;font-weight:900;color:#00388C">🏢 ${_e(org)} (${_bn(peers.length)} জন)</div><div class="hmp-f-grid">${peers.map(miniCard).join('')}</div></div>`;
    }).join('');

    box.innerHTML = `<div class="hmp-head"><b style="font-size:13.5px">👨‍👩‍👧‍👦 HBAYEF ফ্যামিলি গ্যালারি</b><span style="font-size:10.5px">${_bn(M.dir.length)} জন</span></div>
      ${founder ? `<div class="hmp-f-lead">${founder.photo_url ? `<img src="${_e(founder.photo_url)}">` : ''}<div style="font-size:10px;font-weight:900;color:#9A6B16;margin-top:6px">FOUNDER, CHAIRMAN &amp; CEO</div><div style="font-size:13.5px;font-weight:900;color:#061838">${_e(founder.full_name_bn || founder.full_name_en)}</div></div>` : ''}
      ${others.length ? `<div style="font-size:12px;font-weight:900;color:#006A4E">🏛️ মূল ফাউন্ডেশন সদস্যবৃন্দ (${_bn(others.length)} জন)</div><div class="hmp-f-grid">${others.map(miniCard).join('')}</div>` : ''}
      ${orgSections}`;
  }

  function syncUI() {
    const lg = document.getElementById('login-form');
    if (lg && lg.offsetParent !== null) return;
    const strip = findTabStrip(), ov = document.getElementById('tab-overview');
    if (!strip && !ov) return;

    if (strip && !document.getElementById('hb-mp-dp-tab')) {
      const sample = Array.from(strip.bar.querySelectorAll('button')).find(b => /আইডি কার্ড/.test(b.textContent || '')) || strip.ref;
      const btn = document.createElement('button'); btn.type = 'button'; btn.id = 'hb-mp-dp-tab';
      btn.className = (sample.className || 'btn btn-royal').replace(/\b(active|btn-green|hcq-tab-on)\b/g, '').trim();
      btn.textContent = '🎨 DP মেকার'; btn.onclick = window.hmpOpenDpTab;
      const qTab = document.getElementById('hb-cq-mem-tab');
      if (qTab) strip.bar.insertBefore(btn, qTab); else strip.bar.appendChild(btn);
      if (!strip.bar.dataset.hmpBound) {
        strip.bar.dataset.hmpBound = '1';
        strip.bar.addEventListener('click', e => {
          const b = e.target.closest('button');
          if (b && b.id !== 'hb-mp-dp-tab') hideDpPanel();
          if (b && /আইডি কার্ড/.test(b.textContent || '')) setTimeout(() => M.mountExecIdCard(), 150);
        }, true);
      }
    }

    const parent = ov ? ov.parentElement : document.getElementById('mp-dash');
    if (parent && !document.getElementById('hb-mp-dp-panel')) {
      const dp = document.createElement('div'); dp.id = 'hb-mp-dp-panel'; dp.style.display = 'none';
      if (ov && ov.nextSibling) parent.insertBefore(dp, ov.nextSibling); else parent.appendChild(dp);
    }

    if (ov) { renderCountdowns(ov); renderFamilyGallery(ov); }
    M.mountExecIdCard();
  }

  async function boot() {
    const lg = document.getElementById('login-form');
    if (lg && lg.offsetParent !== null) return;
    await M.loadProfile();
    if (typeof sb !== 'undefined') {
      const [dR, cR] = await Promise.allSettled([
        sb.rpc('get_public_member_directory'),
        sb.from('portal_countdowns').select('*').eq('is_active', true).order('sort_order', { ascending: true })
      ]);
      if (dR.status === 'fulfilled' && Array.isArray(dR.value.data)) M.dir = dR.value.data;
      if (cR.status === 'fulfilled' && Array.isArray(cR.value.data)) M.cds = cR.value.data;
    }
    syncUI();
  }

  setTimeout(boot, 700);
  setInterval(() => {
    const lg = document.getElementById('login-form');
    if (lg && lg.offsetParent !== null) return;
    if (!document.getElementById('hb-mp-dp-tab') || !M.mem) boot();
    else syncUI();
  }, 2600);
})();
