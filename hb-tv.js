/* HBAYEF Foundation OS — Realistic Broadcast TV Engine (hb-tv.js v20 — Block 1) */
(function () {
  if (window.__HB_TV_V20) return;
  window.__HB_TV_V20 = true;

  const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=82`;
  const CURATED = {
    winter:    [U('1483664852095-d6cc6870702d'), U('1519681393784-d120267933ba'), U('1477601263568-180e2c6d046e'), U('1470071459604-3b5ec3a7fe05')],
    spring:    [U('1490750967868-88aa4486c946'), U('1462275646964-a0e3386b89fa'), U('1441974231531-c6227db76b6e'), U('1501785888041-af3ef285b470')],
    summer:    [U('1506744038136-46273834b3fb'), U('1441974231531-c6227db76b6e'), U('1507525428034-b723cf961d3e'), U('1501785888041-af3ef285b470')],
    monsoon:   [U('1515694346937-94d85e41e6f0'), U('1501696461415-6bd6660c6942'), U('1470071459604-3b5ec3a7fe05'), U('1441974231531-c6227db76b6e')],
    autumn:    [U('1501785888041-af3ef285b470'), U('1470071459604-3b5ec3a7fe05'), U('1506744038136-46273834b3fb'), U('1507525428034-b723cf961d3e')],
    victory:   [U('1467810563316-b5476525c0f9'), U('1513151233558-d860c5398176'), U('1470071459604-3b5ec3a7fe05'), U('1506744038136-46273834b3fb')],
    ekushey:   [U('1490750967868-88aa4486c946'), U('1519681393784-d120267933ba'), U('1470071459604-3b5ec3a7fe05')],
    eid:       [U('1519817650390-64a93db51149'), U('1532693322450-2cb5c511067d'), U('1514539079130-25950c84af65'), U('1467810563316-b5476525c0f9')],
    buddha:    [U('1514539079130-25950c84af65'), U('1532693322450-2cb5c511067d'), U('1506744038136-46273834b3fb')],
    proborona: [U('1514539079130-25950c84af65'), U('1532693322450-2cb5c511067d'), U('1519681393784-d120267933ba')],
    puja:      [U('1514539079130-25950c84af65'), U('1490750967868-88aa4486c946'), U('1513151233558-d860c5398176')],
    boishakh:  [U('1490750967868-88aa4486c946'), U('1513151233558-d860c5398176'), U('1507525428034-b723cf961d3e')],
    valentine: [U('1518199266791-5375a83190b7'), U('1490750967868-88aa4486c946'), U('1462275646964-a0e3386b89fa')],
    teddy:     [U('1518199266791-5375a83190b7'), U('1490750967868-88aa4486c946'), U('1513151233558-d860c5398176')],
    xmas:      [U('1483664852095-d6cc6870702d'), U('1477601263568-180e2c6d046e'), U('1514539079130-25950c84af65')],
    newyear:   [U('1467810563316-b5476525c0f9'), U('1513151233558-d860c5398176'), U('1519681393784-d120267933ba')]
  };

  function injectCSS() {
    if (document.getElementById('hb-tv20-css')) return;
    const st = document.createElement('style');
    st.id = 'hb-tv20-css';
    st.textContent = `
      body:not(.hb-gov-home) .site-header{position:relative!important;top:auto!important;z-index:20!important}
      .hb-tv-stage{position:relative;width:100%;max-width:1040px;margin:0 auto;overflow:hidden;background:linear-gradient(125deg,#061838,#00388C 55%,#006A4E);border-bottom:3px solid #D4AF37;box-shadow:0 8px 24px rgba(6,24,56,.22)}
      .hb-tv-stage.sub-page{margin:10px auto 0;border-radius:14px;border:2px solid #D4AF37;width:calc(100% - 24px)}
      .hb-tv-screen{position:relative;width:100%;height:225px;overflow:hidden;background:#041229}
      @media(min-width:720px){.hb-tv-screen{height:300px}}

      /* Double-Buffered Realistic Photo & Video Layers (Smooth Ken Burns Motion) */
      @keyframes hbKB0{0%{transform:scale(1.02) translate3d(0,0,0)}100%{transform:scale(1.13) translate3d(-2%,-1.5%,0)}}
      @keyframes hbKB1{0%{transform:scale(1.12) translate3d(-1.5%,1%,0)}100%{transform:scale(1.02) translate3d(1.5%,-1%,0)}}
      @keyframes hbKB2{0%{transform:scale(1.03) translate3d(1.5%,0,0)}100%{transform:scale(1.13) translate3d(-1.5%,1.5%,0)}}
      .hb-tv-layer{position:absolute;inset:0;opacity:0;transition:opacity 1.5s ease-in-out;overflow:hidden;pointer-events:none}
      .hb-tv-layer.on{opacity:1}
      .hb-tv-layer img,.hb-tv-layer video{width:100%;height:100%;object-fit:cover;object-position:center;display:block}
      .hb-tv-layer.kb0 img{animation:hbKB0 10s linear forwards}
      .hb-tv-layer.kb1 img{animation:hbKB1 10s linear forwards}
      .hb-tv-layer.kb2 img{animation:hbKB2 10s linear forwards}
      .hb-tv-vignette{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(4,14,34,.22) 0%,transparent 35%,transparent 70%,rgba(4,14,34,.35) 100%)}

      /* Pure Broadcast Corner Watermark Logo (NO Background Box, NO LIVE Text!) */
      .hb-tv-wm{position:absolute;top:10px;right:12px;z-index:6;width:66px;height:66px;pointer-events:none;display:flex;align-items:center;justify-content:center}
      .hb-tv-wm img{width:100%;height:100%;object-fit:contain;display:block;filter:drop-shadow(0 2px 8px rgba(0,0,0,.72)) drop-shadow(0 0 2px rgba(255,255,255,.55))}

      /* Dual-Sticky Panoramic Mini-TV (Sits Directly Below the 26px Clock Bar — Zero Overlap!) */
      #hb-tv-dock{position:fixed;top:26px;left:0;right:0;height:54px;z-index:65;background:#041229;border-bottom:2px solid #D4AF37;box-shadow:0 6px 18px rgba(2,10,28,.36);transform:translateY(-145%);transition:transform .26s cubic-bezier(.22,1,.36,1);overflow:hidden}
      #hb-tv-dock.show{transform:translateY(0)}
      #hb-tv-dock .hb-tv-wm{top:5px;right:10px;width:44px;height:44px}
      @media print{.hb-tv-stage,#hb-tv-dock{display:none!important}}
    `;
    document.head.appendChild(st);
  }

  window._HBTV = { CURATED, injectCSS };
})();
/* HBAYEF Realistic TV — Priority Playlist Loader & Transparent Watermark Logo (Block 2) */
(function () {
  const T = window._HBTV; if (!T) return;

  function getDayKey() {
    if (typeof window.hbGetDayContext === 'function') return window.hbGetDayContext().key || 'winter';
    const m = new Date().getMonth() + 1;
    return (m === 12 || m === 1) ? 'winter' : (m <= 3 ? 'spring' : (m <= 5 ? 'summer' : (m <= 8 ? 'monsoon' : 'autumn')));
  }

  function rawLogoUrl() {
    const u = window._hgCurUnit || 'HBAYEF', map = window.HB_ORG_MAP || {};
    return map[u]?.logo_url || map.HBAYEF?.logo_url || document.querySelector('.hb-dynamic-logo')?.src || './icon.svg';
  }

  async function refreshLogo() {
    const raw = rawLogoUrl();
    const clean = (typeof window.hbStripWhiteBg === 'function') ? await window.hbStripWhiteBg(raw, 232) : raw;
    ['hb-tv-wm-1', 'hb-tv-wm-2'].forEach(id => {
      const im = document.getElementById(id);
      if (im && clean) im.src = clean;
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
        sb.from('portal_gallery').select('image_url,organization_key').eq('is_active', true).order('event_date', { ascending: false }).limit(18),
        sb.from('portal_tv_media').select('media_url,media_type,season_key,organization_key').eq('is_active', true).order('sort_order', { ascending: true }).limit(24)
      ]);

      // PRIORITY 1: Event Gallery Photos (Current Org/Committee First, then Foundation-Wide)
      if (gR.status === 'fulfilled' && Array.isArray(gR.value.data)) {
        const rows = gR.value.data;
        rows.filter(r => r.organization_key === unit).forEach(r => add(r.image_url, 'image'));
        if (unit === 'HBAYEF') rows.slice(0, 8).forEach(r => add(r.image_url, 'image'));
      }

      // PRIORITY 2: Admin Uploaded TV Videos & HD Photos (Matching Today's Season/Day First)
      if (tvR.status === 'fulfilled' && Array.isArray(tvR.value.data)) {
        const rows = tvR.value.data.filter(r => !r.organization_key || r.organization_key === 'ALL' || r.organization_key === unit);
        rows.filter(r => r.season_key === dayKey).forEach(r => add(r.media_url, r.media_type));
        rows.filter(r => r.season_key === 'general').forEach(r => add(r.media_url, r.media_type));
      }
    }

    // PRIORITY 3: Built-In Realistic HD Seasonal & Festival Photography (Rotates Daily!)
    const pool = T.CURATED[dayKey] || T.CURATED.winter;
    const shift = Math.floor(Date.now() / 864e5) % pool.length;
    for (let i = 0; i < pool.length; i++) add(pool[(i + shift) % pool.length], 'image');

    return list;
  }

  T.refreshLogo = refreshLogo;
  T.buildPlaylist = buildPlaylist;
})();
/* HBAYEF Realistic TV — Double-Buffered Cinematic Player & All-Page Dual-Sticky Mount (Block 3) */
(function () {
  const T = window._HBTV; if (!T) return;

  let playlist = [], idx = 0, slot = 0, timer = null, fails = 0;

  function renderInto(prefix, item, kbCls) {
    const cur = document.getElementById(`${prefix}-${slot}`);
    const nxt = document.getElementById(`${prefix}-${1 - slot}`);
    if (!cur || !nxt || !item) return;

    nxt.className = `hb-tv-layer ${kbCls}`;
    if (item.type === 'video') {
      nxt.innerHTML = `<video src="${item.url}" autoplay muted loop playsinline></video>`;
    } else {
      const im = new Image();
      im.src = item.url;
      im.alt = '';
      im.onerror = () => {
        fails++;
        if (fails < Math.max(2, playlist.length)) { clearTimeout(timer); advance(); }
      };
      im.onload = () => { fails = 0; };
      nxt.innerHTML = '';
      nxt.appendChild(im);
    }
    requestAnimationFrame(() => {
      nxt.classList.add('on');
      cur.classList.remove('on');
    });
  }

  function advance() {
    if (!playlist.length) return;
    const item = playlist[idx % playlist.length];
    idx = (idx + 1) % playlist.length;
    const kbCls = `kb${idx % 3}`;
    renderInto('hbtv-big', item, kbCls);
    renderInto('hbtv-min', item, kbCls);
    slot = 1 - slot;
    clearTimeout(timer);
    timer = setTimeout(advance, item.type === 'video' ? 16000 : 8500);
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
      <div class="hb-tv-vignette"></div>
      <div class="hb-tv-wm"><img id="hb-tv-wm-1" src="./icon.svg" alt="HBAYEF"></div>
    </div>`;

    const homeHero = document.getElementById('hg-hero');
    if (homeHero) {
      homeHero.style.padding = '0';
      homeHero.style.background = '#041229';
      homeHero.innerHTML = '';
      homeHero.appendChild(stage);
      const origSel = window.hgSelectUnit;
      if (typeof origSel === 'function' && !origSel.__tv20) {
        window.hgSelectUnit = function (k) {
          const r = origSel.apply(this, arguments);
          setTimeout(() => {
            const h = document.getElementById('hg-hero');
            if (h && !h.contains(stage)) { h.style.padding = '0'; h.innerHTML = ''; h.appendChild(stage); }
            reloadChannel(k);
          }, 40);
          return r;
        };
        window.hgSelectUnit.__tv20 = true;
      }
    } else {
      const main = document.querySelector('main') || document.body;
      main.parentNode.insertBefore(stage, main);
    }

    const dock = document.createElement('div');
    dock.id = 'hb-tv-dock';
    dock.innerHTML = `<div id="hbtv-min-0" class="hb-tv-layer on"></div>
      <div id="hbtv-min-1" class="hb-tv-layer"></div>
      <div class="hb-tv-vignette"></div>
      <div class="hb-tv-wm"><img id="hb-tv-wm-2" src="./icon.svg" alt="HBAYEF"></div>`;
    document.body.appendChild(dock);

    // Sync Dual-Sticky (26px Top Clock Bar + 54px Panoramic Mini-TV) Together on Scroll
    window.addEventListener('scroll', () => {
      const docked = stage.getBoundingClientRect().bottom < 74;
      dock.classList.toggle('show', docked);
      const clk = document.getElementById('hb-top-clock-strip');
      if (clk) clk.classList.toggle('show', docked);
    }, { passive: true });

    reloadChannel(window._hgCurUnit || 'HBAYEF');
    setTimeout(() => T.refreshLogo(), 1600);
  }

  function start() { setTimeout(mountTV, 260); }
  if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', start);
  else start();
})();
