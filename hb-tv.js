/* HBAYEF Foundation OS — Crisp Broadcast TV + Taller Scroll-Docked Live TV (hb-tv.js v22 — Block 1) */
(function () {
  if (window.__HB_TV_V22) return;
  window.__HB_TV_V22 = true;

  const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=76`;
  const NATURE = [
    U('1506744038136-46273834b3fb'), U('1470071459604-3b5ec3a7fe05'), U('1501785888041-af3ef285b470'),
    U('1441974231531-c6227db76b6e'), U('1507525428034-b723cf961d3e'), U('1472214103451-9374bd1c798e'),
    U('1469474968028-56623f02e42e'), U('1433086966358-54859d0ed716'), U('1426604966848-d7adac402bff'),
    U('1518173946687-a4c8892bbd9f'), U('1500530855697-b586d89ba3ee'), U('1475924156734-496f6cac6ec1')
  ];
  const CURATED = {
    winter:    [U('1483664852095-d6cc6870702d'), U('1519681393784-d120267933ba'), U('1477601263568-180e2c6d046e'), U('1491002052546-bf38f186af56'), U('1517299321609-52687d1bc55a'), U('1457269449834-928af64c684d'), ...NATURE],
    spring:    [U('1490750967868-88aa4486c946'), U('1462275646964-a0e3386b89fa'), U('1465146344425-f00d5f5c8f07'), U('1490730141103-6cac27aaab94'), ...NATURE],
    summer:    [U('1506744038136-46273834b3fb'), U('1507525428034-b723cf961d3e'), U('1472214103451-9374bd1c798e'), U('1500530855697-b586d89ba3ee'), ...NATURE],
    monsoon:   [U('1515694346937-94d85e41e6f0'), U('1501696461415-6bd6660c6942'), U('1433086966358-54859d0ed716'), U('1518173946687-a4c8892bbd9f'), ...NATURE],
    autumn:    [U('1501785888041-af3ef285b470'), U('1475924156734-496f6cac6ec1'), U('1469474968028-56623f02e42e'), ...NATURE],
    victory:   [U('1467810563316-b5476525c0f9'), U('1513151233558-d860c5398176'), U('1472214103451-9374bd1c798e'), ...NATURE],
    ekushey:   [U('1490750967868-88aa4486c946'), U('1519681393784-d120267933ba'), U('1470071459604-3b5ec3a7fe05'), ...NATURE],
    eid:       [U('1519817650390-64a93db51149'), U('1532693322450-2cb5c511067d'), U('1514539079130-25950c84af65'), U('1467810563316-b5476525c0f9'), ...NATURE],
    buddha:    [U('1514539079130-25950c84af65'), U('1532693322450-2cb5c511067d'), U('1506744038136-46273834b3fb'), ...NATURE],
    proborona: [U('1514539079130-25950c84af65'), U('1532693322450-2cb5c511067d'), U('1519681393784-d120267933ba'), ...NATURE],
    puja:      [U('1514539079130-25950c84af65'), U('1490750967868-88aa4486c946'), U('1513151233558-d860c5398176'), ...NATURE],
    boishakh:  [U('1490750967868-88aa4486c946'), U('1513151233558-d860c5398176'), U('1507525428034-b723cf961d3e'), ...NATURE],
    valentine: [U('1518199266791-5375a83190b7'), U('1490750967868-88aa4486c946'), U('1462275646964-a0e3386b89fa'), ...NATURE],
    teddy:     [U('1518199266791-5375a83190b7'), U('1513151233558-d860c5398176'), U('1490750967868-88aa4486c946'), ...NATURE],
    xmas:      [U('1483664852095-d6cc6870702d'), U('1477601263568-180e2c6d046e'), U('1514539079130-25950c84af65'), ...NATURE],
    newyear:   [U('1467810563316-b5476525c0f9'), U('1513151233558-d860c5398176'), U('1519681393784-d120267933ba'), ...NATURE]
  };

  function injectCSS() {
    if (document.getElementById('hb-tv22-css')) return;
    const st = document.createElement('style'); st.id = 'hb-tv22-css';
    st.textContent = `
      body:not(.hb-gov-home) .site-header{position:relative!important;top:auto!important;z-index:20!important}
      .hb-tv-stage{position:relative;width:100%;max-width:1040px;margin:0 auto;overflow:hidden;background:#041229;border-bottom:2.5px solid #D4AF37;box-shadow:0 8px 22px rgba(6,24,56,.22)}
      .hb-tv-stage.sub-page{margin:10px auto 0;border-radius:14px;border:2px solid #D4AF37;width:calc(100% - 24px)}
      .hb-tv-screen{position:relative;width:100%;height:225px;overflow:hidden;background:linear-gradient(125deg,#061838,#00388C 55%,#006A4E)}
      @media(min-width:720px){.hb-tv-screen{height:300px}}

      @keyframes hbKB0{0%{transform:scale(1.01)}100%{transform:scale(1.09) translate3d(-1.5%,-1%,0)}}
      @keyframes hbKB1{0%{transform:scale(1.09) translate3d(-1%,1%,0)}100%{transform:scale(1.01) translate3d(1%,-1%,0)}}
      @keyframes hbKB2{0%{transform:scale(1.02) translate3d(1%,0,0)}100%{transform:scale(1.10) translate3d(-1%,1%,0)}}
      .hb-tv-layer{position:absolute;inset:0;opacity:0;transition:opacity .75s ease-in-out;overflow:hidden;pointer-events:none}
      .hb-tv-layer.on{opacity:1}
      .hb-tv-layer img,.hb-tv-layer video{width:100%;height:100%;object-fit:cover;object-position:center 45%;display:block}
      .hb-tv-layer.kb0 img{animation:hbKB0 5.5s linear forwards}
      .hb-tv-layer.kb1 img{animation:hbKB1 5.5s linear forwards}
      .hb-tv-layer.kb2 img{animation:hbKB2 5.5s linear forwards}

      /* Crisp High-Definition Watermark Logo (NO blurry white halo, NO box!) */
      .hb-tv-corner-shade{position:absolute;top:0;right:0;width:155px;height:120px;pointer-events:none;z-index:4;background:radial-gradient(circle at 82% 24%,rgba(255,255,255,.52) 0%,rgba(255,255,255,.18) 44%,transparent 72%)}
      .hb-tv-wm{position:absolute;top:8px;right:10px;z-index:6;width:78px;height:78px;pointer-events:none;display:flex;align-items:center;justify-content:center}
      .hb-tv-wm img{width:100%;height:100%;object-fit:contain;display:block;image-rendering:auto;filter:contrast(1.08) drop-shadow(0 1px 2px rgba(0,0,0,.55))}

      /* Restored Scroll-Docked Live TV Right Below the 26px Top Clock Bar (Taller 76px Panoramic View!) */
      #hb-tv-dock{position:fixed;top:26px;left:0;right:0;height:76px;z-index:65;background:#041229;border-bottom:2.5px solid #D4AF37;box-shadow:0 7px 20px rgba(2,10,28,.38);transform:translateY(-150%);transition:transform .26s cubic-bezier(.22,1,.36,1);overflow:hidden}
      #hb-tv-dock.show{transform:translateY(0)}
      #hb-tv-dock .hb-tv-corner-shade{width:125px;height:76px;background:radial-gradient(circle at 80% 50%,rgba(255,255,255,.56) 0%,rgba(255,255,255,.18) 48%,transparent 76%)}
      #hb-tv-dock .hb-tv-wm{top:7px;right:10px;width:62px;height:62px}
      @media print{.hb-tv-stage,#hb-tv-dock{display:none!important}}
    `;
    document.head.appendChild(st);
  }

  window._HBTV = { CURATED, injectCSS, customTvLogo: '' };
})();
/* HBAYEF Broadcast TV — Razor-Sharp Logo Processor & Priority Playlist (Block 2) */
(function () {
  const T = window._HBTV; if (!T) return;
  const _logoCache = {};

  function getDayKey() {
    if (typeof window.hbGetDayContext === 'function') return window.hbGetDayContext().key || 'winter';
    const m = new Date().getMonth() + 1;
    return (m === 12 || m === 1) ? 'winter' : (m <= 3 ? 'spring' : (m <= 5 ? 'summer' : (m <= 8 ? 'monsoon' : 'autumn')));
  }

  function rawLogoUrl() {
    const u = window._hgCurUnit || 'HBAYEF', map = window.HB_ORG_MAP || {};
    if (u === 'HBAYEF' && T.customTvLogo) return T.customTvLogo;
    return map[u]?.logo_url || map.HBAYEF?.logo_url || document.querySelector('.hb-dynamic-logo')?.src || './icon.svg';
  }

  // Preserves already-transparent PNGs at 100% original HD sharpness; cleanly removes solid white bg only if needed
  function crispLogo(src) {
    if (!src) return Promise.resolve('');
    if (_logoCache[src]) return Promise.resolve(_logoCache[src]);
    return new Promise(resolve => {
      const img = new Image(); img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const nw = img.naturalWidth || 300, nh = img.naturalHeight || 300;
          const sc = Math.min(1, 640 / Math.max(nw, nh));
          const w = Math.round(nw * sc), h = Math.round(nh * sc);
          const c = document.createElement('canvas'); c.width = w; c.height = h;
          const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0, w, h);
          const id = ctx.getImageData(0, 0, w, h), d = id.data;
          // Check corners: if already transparent PNG, keep original untouched HD!
          const corners = [3, (w - 1) * 4 + 3, ((h - 1) * w) * 4 + 3, (w * h - 1) * 4 + 3];
          if (corners.filter(i => d[i] < 40).length >= 2) { _logoCache[src] = src; return resolve(src); }
          for (let i = 0; i < d.length; i += 4) {
            if (d[i] > 236 && d[i + 1] > 236 && d[i + 2] > 236) d[i + 3] = 0;
          }
          ctx.putImageData(id, 0, 0);
          const out = c.toDataURL('image/png');
          _logoCache[src] = out; resolve(out);
        } catch (_) { resolve(src); }
      };
      img.onerror = () => resolve(src);
      img.src = src;
    });
  }

  async function refreshLogo() {
    const clean = await crispLogo(rawLogoUrl());
    ['hb-tv-wm-1', 'hb-tv-wm-2'].forEach(id => {
      const im = document.getElementById(id); if (im && clean) im.src = clean;
    });
  }

  async function buildPlaylist(unitKey) {
    const dayKey = getDayKey();
    const unit = unitKey || window._hgCurUnit || 'HBAYEF';
    const list = [], seen = new Set();
    const add = (url, type = 'image') => {
      const u = String(url || '').trim();
      if (!u || seen.has(u)) return;
      seen.add(u);
      const isVid = type === 'video' || /\.(mp4|webm|ogg)(\?|$)/i.test(u);
      list.push({ url: u, type: isVid ? 'video' : 'image' });
    };

    if (typeof sb !== 'undefined') {
      const [gR, tvR] = await Promise.allSettled([
        sb.from('portal_gallery').select('image_url,organization_key').eq('is_active', true).order('event_date', { ascending: false }).limit(24),
        sb.from('portal_tv_media').select('media_url,media_type,season_key,organization_key').eq('is_active', true).order('sort_order', { ascending: true }).limit(36)
      ]);
      if (gR.status === 'fulfilled' && Array.isArray(gR.value.data)) {
        const rows = gR.value.data;
        rows.filter(r => r.organization_key === unit).forEach(r => add(r.image_url, 'image'));
        if (unit === 'HBAYEF') rows.slice(0, 10).forEach(r => add(r.image_url, 'image'));
      }
      if (tvR.status === 'fulfilled' && Array.isArray(tvR.value.data)) {
        const all = tvR.value.data;
        const lgRow = all.find(r => r.season_key === 'tv_logo' && (!r.organization_key || r.organization_key === 'ALL' || r.organization_key === unit));
        if (lgRow?.media_url) T.customTvLogo = lgRow.media_url;
        const rows = all.filter(r => r.season_key !== 'tv_logo' && (!r.organization_key || r.organization_key === 'ALL' || r.organization_key === unit));
        rows.filter(r => r.season_key === dayKey).forEach(r => add(r.media_url, r.media_type));
        rows.filter(r => r.season_key === 'general').forEach(r => add(r.media_url, r.media_type));
      }
    }

    const pool = T.CURATED[dayKey] || T.CURATED.winter;
    const shift = Math.floor(Date.now() / 864e5) % pool.length;
    for (let i = 0; i < pool.length; i++) add(pool[(i + shift) % pool.length], 'image');
    return list;
  }

  T.refreshLogo = refreshLogo;
  T.buildPlaylist = buildPlaylist;
})();
/* HBAYEF Broadcast TV — Balanced 4.5s Player, Preloader & Dual-Sticky Live TV Dock (Block 3) */
(function () {
  const T = window._HBTV; if (!T) return;
  let playlist = [], idx = 0, slot = 0, timer = null, fails = 0;

  function preloadAhead() {
    for (let k = 0; k < 2; k++) {
      const it = playlist[(idx + k) % playlist.length];
      if (it && it.type === 'image') { const p = new Image(); p.src = it.url; }
    }
  }

  function showSlide(prefix, item, kbCls) {
    const cur = document.getElementById(`${prefix}-${slot}`);
    const nxt = document.getElementById(`${prefix}-${1 - slot}`);
    if (!cur || !nxt || !item) return;
    nxt.className = `hb-tv-layer ${kbCls}`;
    if (item.type === 'video') {
      nxt.innerHTML = `<video src="${item.url}" autoplay muted loop playsinline></video>`;
    } else {
      nxt.innerHTML = `<img src="${item.url}" alt="">`;
    }
    requestAnimationFrame(() => { nxt.classList.add('on'); cur.classList.remove('on'); });
  }

  function advance() {
    if (!playlist.length) return;
    const item = playlist[idx % playlist.length];
    idx = (idx + 1) % playlist.length;
    const kbCls = `kb${idx % 3}`;

    if (item.type === 'video') {
      showSlide('hbtv-big', item, kbCls);
      showSlide('hbtv-min', item, kbCls);
      slot = 1 - slot;
      clearTimeout(timer);
      timer = setTimeout(advance, 12000);
      return;
    }

    const im = new Image();
    im.onload = () => {
      fails = 0;
      showSlide('hbtv-big', item, kbCls);
      showSlide('hbtv-min', item, kbCls);
      slot = 1 - slot;
      preloadAhead();
      clearTimeout(timer);
      timer = setTimeout(advance, 4500); // Smooth balanced 4.5s speed
    };
    im.onerror = () => {
      fails++;
      if (fails < Math.min(6, playlist.length)) { clearTimeout(timer); advance(); }
    };
    im.src = item.url;
  }

  async function reloadChannel(unitKey) {
    playlist = await T.buildPlaylist(unitKey);
    idx = 0; fails = 0;
    await T.refreshLogo();
    if (playlist.length) advance();
  }
  window.hbTvRefreshUnit = reloadChannel;

  function mountTV() {
    T.injectCSS();
    if (document.getElementById('hb-tv-stage')) return;

    const isHome = document.body.classList.contains('hb-gov-home') || (!location.pathname.includes('member') && !location.pathname.includes('admin') && !location.pathname.includes('election') && !location.pathname.includes('verify'));
    const stage = document.createElement('section');
    stage.id = 'hb-tv-stage';
    stage.className = 'hb-tv-stage' + (isHome ? '' : ' sub-page');
    stage.innerHTML = `<div class="hb-tv-screen">
      <div id="hbtv-big-0" class="hb-tv-layer on"></div>
      <div id="hbtv-big-1" class="hb-tv-layer"></div>
      <div class="hb-tv-corner-shade"></div>
      <div class="hb-tv-wm"><img id="hb-tv-wm-1" src="./icon.svg" alt="HBAYEF"></div>
    </div>`;

    const homeHero = document.getElementById('hg-hero');
    if (homeHero) {
      homeHero.style.padding = '0'; homeHero.style.background = '#041229';
      homeHero.innerHTML = ''; homeHero.appendChild(stage);
      const origSel = window.hgSelectUnit;
      if (typeof origSel === 'function' && !origSel.__tv22) {
        window.hgSelectUnit = function (k) {
          const r = origSel.apply(this, arguments);
          setTimeout(() => {
            const h = document.getElementById('hg-hero');
            if (h && !h.contains(stage)) { h.style.padding = '0'; h.innerHTML = ''; h.appendChild(stage); }
            reloadChannel(k);
          }, 40);
          return r;
        };
        window.hgSelectUnit.__tv22 = true;
      }
    } else {
      const main = document.querySelector('main') || document.body;
      main.parentNode.insertBefore(stage, main);
    }

    const dock = document.createElement('div');
    dock.id = 'hb-tv-dock';
    dock.innerHTML = `
      <div id="hbtv-min-0" class="hb-tv-layer on"></div>
      <div id="hbtv-min-1" class="hb-tv-layer"></div>
      <div class="hb-tv-corner-shade"></div>
      <div class="hb-tv-wm"><img id="hb-tv-wm-2" src="./icon.svg" alt="HBAYEF"></div>`;
    document.body.appendChild(dock);

    // Sync Top 26px Clock Bar + 76px Live Panoramic TV Dock Together on Scroll!
    window.addEventListener('scroll', () => {
      const docked = stage.getBoundingClientRect().bottom < 65;
      dock.classList.toggle('show', docked);
      const clk = document.getElementById('hb-top-clock-strip');
      if (clk) clk.classList.toggle('show', docked);
    }, { passive: true });

    reloadChannel(window._hgCurUnit || 'HBAYEF');
    setTimeout(() => T.refreshLogo(), 1400);
  }

  function start() { setTimeout(mountTV, 200); }
  if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', start);
  else start();
})();
