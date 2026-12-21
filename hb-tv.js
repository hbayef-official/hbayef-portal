/* HBAYEF Foundation OS — Living 24/7 Procedural TV Channel Engine (hb-tv.js) */
(function () {
  if (window.__HB_TV_V1) return;
  window.__HB_TV_V1 = true;

  const _nowMode = () => {
    const d = new Date(), y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate();
    const tMs = new Date(y, m - 1, day).getTime();
    const inWin = (ty, tm, td, bef = 3, aft = 1) => {
      const df = Math.round((new Date(ty, tm - 1, td).getTime() - tMs) / 864e5);
      return df <= bef && df >= -aft;
    };
    if (inWin(y, 12, 16, 2, 0)) return { key: 'victory', tag: 'মহান বিজয় দিবস' };
    if (inWin(y, 3, 26, 2, 0))  return { key: 'victory', tag: 'মহান স্বাধীনতা দিবস' };
    if (inWin(y, 2, 21, 2, 0))  return { key: 'ekushey', tag: 'অমর একুশে' };
    if (inWin(2026, 3, 21, 3, 2) || inWin(2027, 3, 10, 3, 2) || inWin(2028, 2, 27, 3, 2)) return { key: 'eid', tag: 'ঈদুল ফিতর' };
    if (inWin(2026, 5, 28, 3, 2) || inWin(2027, 5, 17, 3, 2) || inWin(2028, 5, 5, 3, 2))  return { key: 'eid', tag: 'ঈদুল আযহা' };
    if (inWin(2026, 5, 1, 3, 1)  || inWin(2027, 5, 20, 3, 1) || inWin(2028, 5, 8, 3, 1))  return { key: 'buddha', tag: 'বুদ্ধ পূর্ণিমা' };
    if (inWin(y, 4, 14, 2, 1))  return { key: 'boishakh', tag: 'পহেলা বৈশাখ' };
    if (inWin(2026, 10, 20, 3, 1) || inWin(2027, 10, 9, 3, 1) || inWin(2028, 9, 28, 3, 1)) return { key: 'puja', tag: 'শারদীয় দুর্গোৎসব' };
    if (inWin(y, 12, 25, 2, 0)) return { key: 'winter', tag: 'শুভ বড়দিন' };
    if (m === 12 || m === 1) return { key: 'winter', tag: 'শীতকাল' };
    if (m === 2 || m === 3)  return { key: 'spring', tag: 'বসন্তকাল' };
    if (m === 4 || m === 5)  return { key: 'summer', tag: 'গ্রীষ্মকাল' };
    if (m >= 6 && m <= 8)    return { key: 'monsoon', tag: 'বর্ষাকাল' };
    return { key: 'autumn', tag: 'শরৎ-হেমন্ত' };
  };

  function getActiveLogo() {
    const unit = window._hgCurUnit || 'HBAYEF';
    const map = window.HB_ORG_MAP || {};
    return map[unit]?.logo_url || map.HBAYEF?.logo_url || document.querySelector('.hb-dynamic-logo')?.src || './icon.svg';
  }

  function injectTVStyles() {
    if (document.getElementById('hb-tv-css')) return;
    const st = document.createElement('style');
    st.id = 'hb-tv-css';
    st.textContent = `
      /* Hide old static mini sticky so ONLY the Live TV docks at top */
      #hg-mini-sticky{display:none!important}
      .hb-tv-stage{position:relative;width:100%;max-width:1040px;margin:0 auto;overflow:hidden;background:#041229;box-shadow:0 10px 28px rgba(6,24,56,.26);border-bottom:3px solid #D4AF37}
      .hb-tv-stage.sub-page{margin:10px auto 0;border-radius:14px;border:2px solid #D4AF37;width:calc(100% - 24px)}
      .hb-tv-big-wrap{position:relative;width:100%;height:230px;overflow:hidden;display:block}
      @media(min-width:720px){.hb-tv-big-wrap{height:290px}}
      .hb-tv-canvas{width:100%;height:100%;display:block}

      /* BTV-Style Pure Corner Watermark Logo ONLY (Zero Clutter Text) */
      .hb-tv-bug{position:absolute;top:10px;right:12px;z-index:5;width:48px;height:48px;border-radius:12px;background:rgba(255,255,255,.92);padding:4px;border:1.8px solid #D4AF37;box-shadow:0 4px 14px rgba(0,0,0,.35);pointer-events:none;display:flex;align-items:center;justify-content:center}
      .hb-tv-bug img{width:100%;height:100%;object-fit:contain;display:block}
      .hb-tv-live{position:absolute;top:11px;left:12px;z-index:5;display:inline-flex;align-items:center;gap:5px;background:rgba(4,16,38,.62);backdrop-filter:blur(4px);color:#FFF;padding:3px 9px;border-radius:99px;font-size:10px;font-weight:800;letter-spacing:.6px;border:1px solid rgba(255,255,255,.22);pointer-events:none}
      @keyframes hbLiveDot{0%,100%{opacity:1}50%{opacity:.25}}
      .hb-tv-dot{width:7px;height:7px;border-radius:50%;background:#EF4444;animation:hbLiveDot 1.3s ease-in-out infinite}

      /* Smooth Scroll-Docked Panoramic Top Mini-TV (Zero Cropping!) */
      #hb-tv-dock{position:fixed;top:0;left:0;right:0;height:66px;z-index:60;background:#041229;border-bottom:2.5px solid #D4AF37;box-shadow:0 8px 24px rgba(2,10,28,.4);transform:translateY(-112%);transition:transform .28s cubic-bezier(.22,1,.36,1);overflow:hidden}
      #hb-tv-dock.show{transform:translateY(0)}
      #hb-tv-dock .hb-tv-bug{top:9px;right:10px;width:44px;height:44px;border-radius:10px;padding:3px}
      #hb-tv-dock .hb-tv-live{top:9px;left:10px;font-size:9px;padding:2px 7px}
      @media print{.hb-tv-stage,#hb-tv-dock{display:none!important}}
    `;
    document.head.appendChild(st);
  }

  /* 1-HOUR CONTINUOUS LIVING CHAPTER SCHEDULE (6 Chapters × 10 Minutes, Rotates Daily!) */
  const CHAPTER_PALETTES = [
    { name: 'dawn',    sky: ['#162447', '#6B3FA0', '#F28C5E'], river: ['#1B2D52', '#C76D53'], celestial: 'sun',  cY: 0.62, stars: 0.15, lights: 0.25 },
    { name: 'morning', sky: ['#1D6FA5', '#5AB2E6', '#BCE3FA'], river: ['#145685', '#68B4E0'], celestial: 'sun',  cY: 0.30, stars: 0.00, lights: 0.00 },
    { name: 'noon',    sky: ['#0E5A8A', '#3B9AD9', '#A8DCFA'], river: ['#0B4A73', '#4AA6DE'], celestial: 'sun',  cY: 0.20, stars: 0.00, lights: 0.00 },
    { name: 'golden',  sky: ['#1C3B6E', '#C96A42', '#F7C97E'], river: ['#19355E', '#D48A4C'], celestial: 'sun',  cY: 0.56, stars: 0.05, lights: 0.15 },
    { name: 'dusk',    sky: ['#0D1633', '#4E2A69', '#D95B5B'], river: ['#0B1430', '#7D3554'], celestial: 'moon', cY: 0.36, stars: 0.45, lights: 0.65 },
    { name: 'night',   sky: ['#030B1E', '#0A1E45', '#133463'], river: ['#020817', '#0D264F'], celestial: 'moon', cY: 0.26, stars: 0.95, lights: 1.00 }
  ];

  function hexToRgb(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  function lerpCol(a, b, t) {
    const c1 = hexToRgb(a), c2 = hexToRgb(b);
    return `rgb(${Math.round(c1[0] + (c2[0] - c1[0]) * t)},${Math.round(c1[1] + (c2[1] - c1[1]) * t)},${Math.round(c1[2] + (c2[2] - c1[2]) * t)})`;
  }

  function getHourlyChapter(modeKey) {
    const now = new Date();
    const daySeed = Math.floor(now.getTime() / 864e5);
    // 1-hour continuous cycle (3600s) split into 6 smooth 10-min living chapters
    const secInHour = now.getMinutes() * 60 + now.getSeconds() + now.getMilliseconds() / 1000;
    const pos = ((secInHour / 600) + (daySeed % 6)) % 6;
    const i0 = Math.floor(pos), i1 = (i0 + 1) % 6;
    const frac = pos - i0;
    const blend = frac > 0.85 ? (frac - 0.85) / 0.15 : 0; // smooth 90-second cinematic crossfade
    const p0 = CHAPTER_PALETTES[i0], p1 = CHAPTER_PALETTES[i1];

    // Special night/festival overrides for authentic mood
    if (modeKey === 'eid' || modeKey === 'buddha') return { sky: ['#030B22', '#0B2459', '#163D7A'], river: ['#02091C', '#0F3066'], celestial: 'moon', cY: 0.27, stars: 0.95, lights: 1.0, chapter: i0, daySeed };
    if (modeKey === 'ekushey') return { sky: ['#0C0E14', '#231924', '#6E1D23'], river: ['#080A10', '#4A151B'], celestial: 'crimson', cY: 0.50, stars: 0.25, lights: 0.6, chapter: i0, daySeed };
    if (modeKey === 'monsoon') return { sky: ['#1A293B', '#334E68', '#627D98'], river: ['#102A43', '#334E68'], celestial: 'none', cY: 0.3, stars: 0, lights: 0.3, chapter: i0, daySeed };
    if (modeKey === 'boishakh') return { sky: ['#5C1118', '#C53030', '#F6AD55'], river: ['#4A0E14', '#DD6B20'], celestial: 'sun', cY: 0.48, stars: 0, lights: 0.2, chapter: i0, daySeed };

    return {
      sky: [0, 1, 2].map(k => lerpCol(p0.sky[k], p1.sky[k], blend)),
      river: [0, 1].map(k => lerpCol(p0.river[k], p1.river[k], blend)),
      celestial: blend > 0.5 ? p1.celestial : p0.celestial,
      cY: p0.cY + (p1.cY - p0.cY) * blend,
      stars: p0.stars + (p1.stars - p0.stars) * blend,
      lights: p0.lights + (p1.lights - p0.lights) * blend,
      chapter: i0, daySeed
    };
  }

  window._HB_TV_ENGINE = { _nowMode, getActiveLogo, injectTVStyles, getHourlyChapter };
})();
/* HBAYEF Living TV — Real-Time Animated Movie Renderer & All-Page Mount */
(function () {
  const E = window._HB_TV_ENGINE; if (!E) return;

  // Deterministic pseudo-random particles (Zero stutter, smooth mobile FPS)
  const PARTICLES = Array.from({ length: 42 }, (_, i) => ({
    x: (i * 0.024 + (i % 7) * 0.013) % 1,
    y: (i * 0.037 + (i % 5) * 0.05) % 1,
    sp: 0.018 + (i % 6) * 0.007,
    sz: 1.8 + (i % 4) * 1.1,
    ph: i * 1.37
  }));

  const BIRDS = Array.from({ length: 7 }, (_, i) => ({
    x: (i * 0.15) % 1, y: 0.14 + (i % 4) * 0.075, sp: 0.022 + (i % 3) * 0.008, sc: 0.65 + (i % 3) * 0.25, ph: i * 1.9
  }));

  const FIREWORKS = Array.from({ length: 4 }, (_, i) => ({
    cx: 0.18 + i * 0.22, cy: 0.20 + (i % 2) * 0.14, period: 4.5 + i * 1.1, off: i * 1.6,
    col: ['#F5DC7B', '#6DD400', '#EF4444', '#38BDF8'][i]
  }));

  function drawScene(ctx, W, H, tSec, mode) {
    const ch = E.getHourlyChapter(mode.key);
    const hor = H * 0.66; // Clean horizon ratio (works identically for BIG TV & SLIM DOCK!)

    // 1. Living Sky Gradient
    const sg = ctx.createLinearGradient(0, 0, 0, hor);
    sg.addColorStop(0, ch.sky[0]); sg.addColorStop(0.55, ch.sky[1]); sg.addColorStop(1, ch.sky[2]);
    ctx.fillStyle = sg; ctx.fillRect(0, 0, W, hor + 2);

    // 2. Twinkling Stars (Night/Dusk/Eid/Buddha)
    if (ch.stars > 0.05) {
      for (let i = 0; i < 28; i++) {
        const sx = ((i * 73 + ch.daySeed * 19) % 100) / 100 * W;
        const sy = ((i * 41) % 85) / 100 * hor;
        const tw = 0.4 + 0.6 * Math.sin(tSec * 2.2 + i * 1.7);
        ctx.fillStyle = `rgba(255,253,240,${(ch.stars * tw).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(sx, sy, (i % 3 === 0 ? 1.8 : 1.1), 0, 6.28); ctx.fill();
      }
    }

    // 3. Sun / Moon / Crescent / Crimson Sun
    const cx = W * (0.18 + 0.64 * ((Math.sin(tSec * 0.015 + ch.chapter) + 1) / 2));
    const cy = hor * ch.cY;
    const cr = Math.max(12, Math.min(H * 0.14, 34));
    if (ch.celestial === 'sun' || ch.celestial === 'crimson') {
      const col = ch.celestial === 'crimson' ? '220,38,38' : (mode.key === 'boishakh' ? '239,68,68' : '253,224,71');
      const rg = ctx.createRadialGradient(cx, cy, cr * 0.3, cx, cy, cr * 2.8);
      rg.addColorStop(0, `rgba(${col},0.92)`); rg.addColorStop(0.45, `rgba(${col},0.28)`); rg.addColorStop(1, `rgba(${col},0)`);
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(cx, cy, cr * 2.8, 0, 6.28); ctx.fill();
      ctx.fillStyle = `rgb(${col})`; ctx.beginPath(); ctx.arc(cx, cy, cr, 0, 6.28); ctx.fill();
    } else if (ch.celestial === 'moon') {
      const mCol = mode.key === 'buddha' ? '#FDE68A' : '#FFFBEB';
      const rg = ctx.createRadialGradient(cx, cy, cr * 0.4, cx, cy, cr * 2.6);
      rg.addColorStop(0, 'rgba(254,243,199,0.55)'); rg.addColorStop(1, 'rgba(254,243,199,0)');
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(cx, cy, cr * 2.6, 0, 6.28); ctx.fill();
      ctx.fillStyle = mCol; ctx.beginPath(); ctx.arc(cx, cy, cr * 0.85, 0, 6.28); ctx.fill();
      if (mode.key === 'eid') {
        ctx.fillStyle = ch.sky[0]; ctx.beginPath(); ctx.arc(cx + cr * 0.32, cy - cr * 0.14, cr * 0.72, 0, 6.28); ctx.fill();
      }
    }

    // 4. Drifting Multi-Layer Clouds
    ctx.fillStyle = mode.key === 'monsoon' ? 'rgba(30,41,59,0.52)' : 'rgba(255,255,255,0.18)';
    for (let i = 0; i < 5; i++) {
      const cw = W * (0.14 + (i % 3) * 0.05), clx = (((i * 0.24 + tSec * (0.008 + i * 0.002)) % 1.3) - 0.15) * W;
      const cly = hor * (0.18 + (i % 3) * 0.16);
      ctx.beginPath(); ctx.ellipse(clx, cly, cw, H * 0.055, 0, 0, 6.28); ctx.fill();
    }

    // 5. Distant Hills & Trees Silhouette (Changes smoothly per season/festival)
    ctx.fillStyle = mode.key === 'winter' ? 'rgba(8,36,72,0.68)' : (mode.key === 'ekushey' ? 'rgba(24,20,30,0.72)' : 'rgba(6,44,40,0.55)');
    ctx.beginPath(); ctx.moveTo(0, hor);
    for (let x = 0; x <= W; x += W / 16) {
      const y = hor - Math.sin(x * 0.007 + ch.daySeed) * H * 0.09 - Math.cos(x * 0.015) * H * 0.05 - H * 0.04;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, hor); ctx.closePath(); ctx.fill();

    // 6. FESTIVAL MONUMENTS & LIVING SCENES ON THE HORIZON
    if (mode.key === 'victory') {
      // National Martyrs' Memorial (জাতীয় স্মৃতিসৌধ)
      const mx = W * 0.26, mh = H * 0.42;
      for (let k = 0; k < 5; k++) {
        ctx.fillStyle = k === 0 ? '#031F18' : `rgba(6,58,46,${0.85 - k * 0.12})`;
        ctx.beginPath(); ctx.moveTo(mx, hor - mh * (1 - k * 0.14)); ctx.lineTo(mx - mh * (0.14 + k * 0.1), hor); ctx.lineTo(mx + mh * (0.14 + k * 0.1), hor); ctx.closePath(); ctx.fill();
      }
      // Waving Red-Green Bangladesh Flag (Sine-wave cloth physics!)
      const fx = W * 0.56, poleH = H * 0.44, fw = Math.min(82, H * 0.36), fh = fw * 0.6;
      ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(fx, hor); ctx.lineTo(fx, hor - poleH); ctx.stroke();
      for (let s = 0; s < 16; s++) {
        const sx = fx + (s / 16) * fw, sw = fw / 16 + 1;
        const wv = Math.sin(tSec * 5.2 - s * 0.42) * (s * 0.28);
        ctx.fillStyle = '#006A4E'; ctx.fillRect(sx, hor - poleH + 3 + wv, sw, fh);
      }
      const rWv = Math.sin(tSec * 5.2 - 3.0) * 1.8;
      ctx.fillStyle = '#F42A41'; ctx.beginPath(); ctx.arc(fx + fw * 0.46, hor - poleH + 3 + fh * 0.5 + rWv, fh * 0.32, 0, 6.28); ctx.fill();

      // Silhouetted Celebrating People Walking/Waving Mini Flags along the Bank
      ctx.fillStyle = '#04121D';
      for (let p = 0; p < 7; p++) {
        const px = ((W * 0.1 + p * (W * 0.12) + tSec * 9) % (W * 0.92)) + W * 0.04;
        const bob = Math.abs(Math.sin(tSec * 4.5 + p)) * 2.5, ph = Math.max(10, H * 0.09);
        ctx.beginPath(); ctx.arc(px, hor - ph - bob, ph * 0.22, 0, 6.28); ctx.fill();
        ctx.fillRect(px - ph * 0.18, hor - ph * 0.78 - bob, ph * 0.36, ph * 0.78);
        if (p % 2 === 0) {
          ctx.strokeStyle = '#F5DC7B'; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(px + 2, hor - ph * 0.6); ctx.lineTo(px + 7, hor - ph * 1.35); ctx.stroke();
          ctx.fillStyle = '#006A4E'; ctx.fillRect(px + 7, hor - ph * 1.35, 9, 5);
          ctx.fillStyle = '#F42A41'; ctx.fillRect(px + 10, hor - ph * 1.34, 3, 3);
          ctx.fillStyle = '#04121D';
        }
      }
      // Celebratory Fireworks in Sky
      FIREWORKS.forEach(fwk => {
        const cyc = ((tSec + fwk.off) % fwk.period) / fwk.period;
        if (cyc < 0.45) {
          const r = cyc * H * 0.28, al = 1 - cyc / 0.45;
          ctx.fillStyle = fwk.col; ctx.globalAlpha = al * 0.85;
          for (let a = 0; a < 10; a++) {
            const ang = (a / 10) * 6.28;
            ctx.beginPath(); ctx.arc(W * fwk.cx + Math.cos(ang) * r, hor * fwk.cy + Math.sin(ang) * r, 2, 0, 6.28); ctx.fill();
          }
          ctx.globalAlpha = 1;
        }
      });
    } else if (mode.key === 'ekushey') {
      // Shaheed Minar Silhouette
      const sx = W * 0.5, sh = H * 0.36;
      ctx.strokeStyle = '#F8FAFC'; ctx.lineWidth = Math.max(2, H * 0.012);
      ctx.beginPath(); ctx.moveTo(sx - sh * 0.25, hor); ctx.lineTo(sx - sh * 0.25, hor - sh * 0.82); ctx.lineTo(sx - sh * 0.14, hor - sh); ctx.lineTo(sx + sh * 0.14, hor - sh); ctx.lineTo(sx + sh * 0.25, hor - sh * 0.82); ctx.lineTo(sx + sh * 0.25, hor); ctx.stroke();
      ctx.strokeRect(sx - sh * 0.56, hor - sh * 0.68, sh * 0.22, sh * 0.68);
      ctx.strokeRect(sx + sh * 0.34, hor - sh * 0.68, sh * 0.22, sh * 0.68);
    } else if (mode.key === 'eid') {
      // Mosque Domes & Swinging Lanterns
      const mx = W * 0.5, mh = H * 0.24;
      ctx.fillStyle = '#040F26';
      ctx.beginPath(); ctx.arc(mx, hor - mh * 0.4, mh * 0.65, Math.PI, 0); ctx.fill();
      ctx.fillRect(mx - mh * 0.9, hor - mh * 0.4, mh * 1.8, mh * 0.4);
      ctx.fillRect(mx - mh * 1.25, hor - mh * 1.2, mh * 0.18, mh * 1.2);
      ctx.fillRect(mx + mh * 1.07, hor - mh * 1.2, mh * 0.18, mh * 1.2);
      [0.16, 0.84].forEach((lx, idx) => {
        const sw = Math.sin(tSec * 2 + idx * 2) * 5, px = W * lx + sw, py = H * 0.26;
        ctx.strokeStyle = '#F5DC7B'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(W * lx, 0); ctx.lineTo(px, py); ctx.stroke();
        ctx.fillStyle = '#FDE68A'; ctx.beginPath(); ctx.arc(px, py + 6, Math.max(4, H * 0.03), 0, 6.28); ctx.fill();
      });
    } else {
      // Swaying Bangladeshi Trees / Pine / Kashphool along the Horizon
      const treeCol = mode.key === 'winter' ? '#072238' : '#052E24';
      ctx.fillStyle = treeCol;
      for (let i = 0; i < 9; i++) {
        const tx = ((i * 0.115 + 0.04) % 0.96) * W, sway = Math.sin(tSec * 1.6 + i) * 3;
        const th = H * (0.12 + (i % 3) * 0.04);
        ctx.beginPath(); ctx.moveTo(tx + sway, hor - th); ctx.lineTo(tx - th * 0.35, hor); ctx.lineTo(tx + th * 0.35, hor); ctx.closePath(); ctx.fill();
        if (mode.key === 'puja' || mode.key === 'autumn') {
          ctx.fillStyle = 'rgba(248,250,252,0.72)';
          ctx.beginPath(); ctx.arc(tx + sway, hor - th * 0.8, 3.2, 0, 6.28); ctx.fill();
          ctx.fillStyle = treeCol;
        }
      }
      // Twinkling Village Horizon Lights at Dusk/Night
      if (ch.lights > 0.1) {
        ctx.fillStyle = `rgba(253,224,71,${(ch.lights * 0.85).toFixed(2)})`;
        for (let i = 0; i < 12; i++) ctx.fillRect(((i * 89 + 25) % 94) / 100 * W, hor - 4 - (i % 3) * 2, 2.4, 2.4);
      }
    }

    // 7. Living Shimmering Bangladeshi River & Sailing Wooden Boats (নৌকা)
    const rg = ctx.createLinearGradient(0, hor, 0, H);
    rg.addColorStop(0, ch.river[1]); rg.addColorStop(1, ch.river[0]);
    ctx.fillStyle = rg; ctx.fillRect(0, hor, W, H - hor);

    // Animated Water Shimmer Lines
    ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1.2;
    for (let i = 0; i < 8; i++) {
      const ry = hor + (H - hor) * (0.14 + i * 0.11);
      const rx = cx + Math.sin(tSec * 2.4 + i) * 18 - (30 - i * 2);
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + 60 - i * 4, ry); ctx.stroke();
    }

    // Sailing Boat gliding peacefully across the river
    const bx = (((tSec * 14 + ch.daySeed * 40) % (W + 120)) - 60), by = hor + (H - hor) * 0.42 + Math.sin(tSec * 2.2) * 1.5;
    const bsc = Math.max(0.55, Math.min(1.1, H / 210));
    ctx.save(); ctx.translate(bx, by); ctx.scale(bsc, bsc);
    ctx.fillStyle = '#071324';
    ctx.beginPath(); ctx.moveTo(-24, 0); ctx.quadraticCurveTo(0, 11, 24, 0); ctx.lineTo(18, -4); ctx.lineTo(-18, -4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = mode.key === 'boishakh' ? '#F59E0B' : '#F8FAFC';
    ctx.beginPath(); ctx.moveTo(-2, -5); ctx.quadraticCurveTo(10, -22, -2, -34); ctx.lineTo(-4, -5); ctx.closePath(); ctx.fill();
    ctx.restore();

    // Floating Glowing Pradip / Lotus Lamps on River (Buddha Purnima / Puja / Eid)
    if (mode.key === 'buddha' || mode.key === 'puja') {
      for (let i = 0; i < 6; i++) {
        const lx = ((i * 0.18 + tSec * 0.012) % 1) * W, ly = hor + (H - hor) * (0.28 + (i % 3) * 0.22);
        ctx.fillStyle = 'rgba(253,224,71,0.9)'; ctx.beginPath(); ctx.arc(lx, ly, 3, 0, 6.28); ctx.fill();
        ctx.fillStyle = 'rgba(245,158,11,0.35)'; ctx.beginPath(); ctx.arc(lx, ly, 8, 0, 6.28); ctx.fill();
      }
    }

    // 8. Flapping Birds / Peace Doves in the Sky
    ctx.strokeStyle = mode.key === 'victory' ? '#FFFFFF' : 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 1.5;
    BIRDS.forEach(b => {
      const x = ((b.x + tSec * b.sp) % 1.15 - 0.07) * W, y = hor * b.y + Math.sin(tSec * 2 + b.ph) * 5;
      const fl = Math.sin(tSec * 8 + b.ph) * 4.5 * b.sc, w = 7 * b.sc;
      ctx.beginPath(); ctx.moveTo(x - w, y + fl); ctx.quadraticCurveTo(x - w * 0.4, y - 3, x, y); ctx.quadraticCurveTo(x + w * 0.4, y - 3, x + w, y + fl); ctx.stroke();
    });

    // 9. Seasonal Particles (Snow in Winter, Rain in Monsoon, Petals in Spring/Boishakh, Bangla Letters on Ekushey, Fireflies at Night)
    PARTICLES.forEach(p => {
      const px = ((p.x + Math.sin(tSec * 0.8 + p.ph) * 0.03 + (mode.key === 'monsoon' ? -tSec * 0.12 : 0) + 10) % 1) * W;
      const py = ((p.y + tSec * (mode.key === 'monsoon' ? p.sp * 14 : p.sp * 2.2)) % 1) * H;
      if (mode.key === 'winter') {
        ctx.fillStyle = 'rgba(240,249,255,0.78)'; ctx.beginPath(); ctx.arc(px, py, p.sz * 0.75, 0, 6.28); ctx.fill();
      } else if (mode.key === 'monsoon') {
        ctx.strokeStyle = 'rgba(186,230,253,0.55)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 4, py + 11); ctx.stroke();
      } else if (mode.key === 'spring' || mode.key === 'boishakh') {
        ctx.fillStyle = p.ph % 2 > 1 ? 'rgba(251,113,133,0.78)' : 'rgba(253,224,71,0.78)';
        ctx.beginPath(); ctx.ellipse(px, py, p.sz * 1.1, p.sz * 0.55, tSec + p.ph, 0, 6.28); ctx.fill();
      } else if (mode.key === 'ekushey' && p.sz > 2.5) {
        const chs = ['অ', 'আ', 'ক', 'খ', 'গ'];
        ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.font = 'bold 12px sans-serif';
        ctx.fillText(chs[Math.floor(p.ph) % chs.length], px, py);
      } else if (ch.lights > 0.35 && py > hor * 0.6) {
        ctx.fillStyle = `rgba(166,244,86,${(0.35 + 0.5 * Math.sin(tSec * 4 + p.ph)).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(px, py, 1.8, 0, 6.28); ctx.fill();
      }
    });
  }

  function mountTVEverywhere() {
    E.injectTVStyles();
    if (document.getElementById('hb-tv-big-c')) return;
    const mode = E._nowMode();
    const logo = E.getActiveLogo();

    // 1. Create Big TV Stage
    const stage = document.createElement('section');
    stage.id = 'hb-tv-stage';
    const isHome = document.body.classList.contains('hb-gov-home') || (!location.pathname.includes('member') && !location.pathname.includes('admin') && !location.pathname.includes('election') && !location.pathname.includes('verify'));
    stage.className = 'hb-tv-stage' + (isHome ? '' : ' sub-page');
    stage.innerHTML = `<div class="hb-tv-big-wrap">
      <canvas id="hb-tv-big-c" class="hb-tv-canvas"></canvas>
      <div class="hb-tv-live"><span class="hb-tv-dot"></span><span>HBAYEF TV • ${mode.tag}</span></div>
      <div class="hb-tv-bug"><img id="hb-tv-logo-1" src="${logo}" alt="HBAYEF" onerror="this.src='./icon.svg'"></div>
    </div>`;

    const homeHero = document.getElementById('hg-hero');
    if (homeHero) {
      homeHero.style.padding = '0';
      homeHero.style.background = '#041229';
      homeHero.innerHTML = '';
      homeHero.appendChild(stage);
      // Keep hero clean even when unit switches — just update corner TV logo!
      const origSel = window.hgSelectUnit;
      if (typeof origSel === 'function' && !origSel.__tvWrapped) {
        window.hgSelectUnit = function () {
          const r = origSel.apply(this, arguments);
          setTimeout(() => {
            const h = document.getElementById('hg-hero');
            if (h && !h.contains(stage)) { h.style.padding = '0'; h.innerHTML = ''; h.appendChild(stage); }
            const lg = E.getActiveLogo();
            ['hb-tv-logo-1', 'hb-tv-logo-2'].forEach(id => { const im = document.getElementById(id); if (im) im.src = lg; });
          }, 30);
          return r;
        };
        window.hgSelectUnit.__tvWrapped = true;
      }
    } else {
      const main = document.querySelector('main') || document.body;
      main.parentNode.insertBefore(stage, main);
    }

    // 2. Create Scroll-Docked Panoramic Top Mini-TV
    const dock = document.createElement('div');
    dock.id = 'hb-tv-dock';
    dock.innerHTML = `<canvas id="hb-tv-dock-c" class="hb-tv-canvas"></canvas>
      <div class="hb-tv-live"><span class="hb-tv-dot"></span><span>HBAYEF TV</span></div>
      <div class="hb-tv-bug"><img id="hb-tv-logo-2" src="${logo}" alt="HBAYEF" onerror="this.src='./icon.svg'"></div>`;
    document.body.appendChild(dock);

    const bigC = document.getElementById('hb-tv-big-c'), dockC = document.getElementById('hb-tv-dock-c');
    let isDocked = false;
    window.addEventListener('scroll', () => {
      isDocked = stage.getBoundingClientRect().bottom < 24;
      dock.classList.toggle('show', isDocked);
    }, { passive: true });

    // Refresh corner logo once Supabase org settings finish loading
    setTimeout(() => {
      const lg = E.getActiveLogo();
      ['hb-tv-logo-1', 'hb-tv-logo-2'].forEach(id => { const im = document.getElementById(id); if (im) im.src = lg; });
    }, 1500);

    // Smooth 30fps Animation Loop (Draws ONLY the active visible TV to save battery & stay buttery smooth)
    let lastDraw = 0;
    function loop(ts) {
      requestAnimationFrame(loop);
      if (document.hidden || ts - lastDraw < 33) return;
      lastDraw = ts;
      const target = isDocked ? dockC : bigC;
      const rect = target.getBoundingClientRect();
      if (rect.width < 20 || rect.height < 20) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const cw = Math.round(rect.width * dpr), ch = Math.round(rect.height * dpr);
      if (target.width !== cw || target.height !== ch) { target.width = cw; target.height = ch; }
      const ctx = target.getContext('2d');
      ctx.save(); ctx.scale(dpr, dpr);
      drawScene(ctx, rect.width, rect.height, ts / 1000, E._nowMode());
      ctx.restore();
    }
    requestAnimationFrame(loop);
  }

  window.addEventListener('DOMContentLoaded', () => setTimeout(mountTVEverywhere, 320));
})();
