/* HBAYEF Foundation OS — Fast Realistic Broadcast TV + Lower-Third Clock Bar (hb-tv.js v21 — Block 1) */
(function () {
  if (window.__HB_TV_V21) return;
  window.__HB_TV_V21 = true;

  const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=960&q=76`;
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
    if (document.getElementById('hb-tv21-css')) return;
    const st = document.createElement('style'); st.id = 'hb-tv21-css';
    st.textContent = `
      /* Hide old duplicate clock strip so ONLY our crisp unified Broadcast Bar shows on scroll */
      #hb-top-clock-strip,.hg-clock{display:none!important}
      .hg-topbar{padding:6px 12px!important}
      .hg-sel{max-width:100%!important;width:100%!important}
      body:not(.hb-gov-home) .site-header{position:relative!important;top:auto!important;z-index:20!important}

      .hb-tv-stage{position:relative;width:100%;max-width:1040px;margin:0 auto;overflow:hidden;background:#041229;border-bottom:2.5px solid #D4AF37;box-shadow:0 8px 22px rgba(6,24,56,.22)}
      .hb-tv-stage.sub-page{margin:10px auto 0;border-radius:14px;border:2px solid #D4AF37;width:calc(100% - 24px)}
      .hb-tv-screen{position:relative;width:100%;height:220px;overflow:hidden;background:linear-gradient(125deg,#061838,#00388C 55%,#006A4E)}
      @media(min-width:720px){.hb-tv-screen{height:300px}}

      @keyframes hbKB0{0%{transform:scale(1.02)}100%{transform:scale(1.11) translate3d(-1.5%,-1%,0)}}
      @keyframes hbKB1{0%{transform:scale(1.10) translate3d(-1%,1%,0)}100%{transform:scale(1.02) translate3d(1%,-1%,0)}}
      @keyframes hbKB2{0%{transform:scale(1.02) translate3d(1%,0,0)}100%{transform:scale(1.11) translate3d(-1%,1%,0)}}
      .hb-tv-layer{position:absolute;inset:0;opacity:0;transition:opacity 1.1s ease-in-out;overflow:hidden;pointer-events:none}
      .hb-tv-layer.on{opacity:1}
      .hb-tv-layer img,.hb-tv-layer video{width:100%;height:100%;object-fit:cover;object-position:center;display:block}
      .hb-tv-layer.kb0 img{animation:hbKB0 7s linear forwards}
      .hb-tv-layer.kb1 img{animation:hbKB1 7s linear forwards}
      .hb-tv-layer.kb2 img{animation:hbKB2 7s linear forwards}

      /* Subtle corner contrast shade (NO box!) so Transparent Logo stays razor-sharp even on white snow */
      .hb-tv-corner-shade{position:absolute;top:0;right:0;width:140px;height:115px;pointer-events:none;z-index:4;background:radial-gradient(circle at 86% 18%,rgba(4,16,40,.68) 0%,rgba(4,16,40,.22) 52%,transparent 76%)}
      .hb-tv-wm{position:absolute;top:8px;right:10px;z-index:6;width:68px;height:68px;pointer-events:none;display:flex;align-items:center;justify-content:center}
      .hb-tv-wm img{width:100%;height:100%;object-fit:contain;display:block;filter:drop-shadow(0 0 3px rgba(255,255,255,.95)) drop-shadow(0 2px 7px rgba(0,0,0,.9))}

      /* Broadcast Lower-Third Date & Time Bar (Right at the Bottom Edge of TV!) */
      .hb-tv-bar{position:relative;z-index:6;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 12px;background:linear-gradient(90deg,#061838 0%,#00388C 48%,#006A4E 100%);color:#FFF;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif;font-size:12px;font-weight:800;border-top:1.5px solid rgba(212,175,55,.75)}
      .hb-tv-bar span{white-space:nowrap}
      .hb-tv-bar .tm{color:#F5DC7B}

      /* Clean Zero-Crop Single Slim Broadcast Bar on Scroll (No Chopped Photo!) */
      #hb-tv-scrollbar{position:fixed;top:0;left:0;right:0;height:40px;z-index:75;background:linear-gradient(90deg,#061838 0%,#00388C 52%,#006A4E 100%);border-bottom:2px solid #D4AF37;box-shadow:0 5px 16px rgba(2,10,28,.34);transform:translateY(-115%);transition:transform .24s ease;display:flex;align-items:center;justify-content:center;padding:0 10px;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif}
      #hb-tv-scrollbar.show{transform:translateY(0)}
      #hb-tv-scrollbar .in{max-width:1040px;width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;color:#FFF;font-size:11.5px;font-weight:800}
      #hb-tv-scrollbar img{width:28px;height:28px;object-fit:contain;filter:drop-shadow(0 0 2px rgba(255,255,255,.9))}
      @media print{.hb-tv-stage,#hb-tv-scrollbar{display:none!important}}
    `;
    document.head.appendChild(st);
  }

  window._HBTV = { CURATED, injectCSS };
})();
/* HBAYEF Broadcast TV — Fast Playlist Loader, Preloader & Crisp Watermark Logo (Block 2) */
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
    const clean = (typeof window.hbStripWhiteBg === 'function') ? await window.hbStripWhiteBg(raw, 228) : raw;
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
        sb.from('portal_gallery').select('image_url,organization_key').eq('is_active', true).order('event_date', { ascending: false }).limit(24),
        sb.from('portal_tv_media').select('media_url,media_type,season_key,organization_key').eq('is_active', true).order('sort_order', { ascending: true }).limit(30)
      ]);
      if (gR.status === 'fulfilled' && Array.isArray(gR.value.data)) {
        const rows = gR.value.data;
        rows.filter(r => r.organization_key === unit).forEach(r => add(r.image_url, 'image'));
        if (unit === 'HBAYEF') rows.slice(0, 10).forEach(r => add(r.image_url, 'image'));
      }
      if (tvR.status === 'fulfilled' && Array.isArray(tvR.value.data)) {
        const rows = tvR.value.data.filter(r => !r.organization_key || r.organization_key === 'ALL' || r.organization_key === unit);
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
/* HBAYEF Broadcast TV — Zero-Delay Player, Broadcast Clock & Clean Scroll Bar (Block 3) */
(function () {
  const T = window._HBTV; if (!T) return;
  const _bn = s => String(s ?? '').replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  let playlist = [], idx = 0, slot = 0, timer = null, fails = 0;

  function preloadNext() {
    if (playlist.length < 2) return;
    const nxt = playlist[idx % playlist.length];
    if (nxt && nxt.type === 'image') { const p = new Image(); p.src = nxt.url; }
  }

  function advance() {
    if (!playlist.length) return;
    const item = playlist[idx % playlist.length];
    idx = (idx + 1) % playlist.length;
    const cur = document.getElementById(`hbtv-big-${slot}`);
    const nxt = document.getElementById(`hbtv-big-${1 - slot}`);
    if (!cur || !nxt) return;

    nxt.className = `hb-tv-layer kb${idx % 3}`;
    if (item.type === 'video') {
      nxt.innerHTML = `<video src="${item.url}" autoplay muted loop playsinline></video>`;
      requestAnimationFrame(() => { nxt.classList.add('on'); cur.classList.remove('on'); });
    } else {
      const im = new Image();
      im.onload = () => {
        fails = 0;
        nxt.innerHTML = ''; nxt.appendChild(im);
        requestAnimationFrame(() => { nxt.classList.add('on'); cur.classList.remove('on'); });
        preloadNext();
      };
      im.onerror = () => {
        fails++;
        if (fails < Math.min(6, playlist.length)) { clearTimeout(timer); advance(); }
      };
      im.src = item.url;
    }
    slot = 1 - slot;
    clearTimeout(timer);
    timer = setTimeout(advance, item.type === 'video' ? 14000 : 6000);
  }

  async function reloadChannel(unitKey) {
    playlist = await T.buildPlaylist(unitKey);
    idx = 0; fails = 0;
    await T.refreshLogo();
    if (playlist.length) advance();
  }
  window.hbTvRefreshUnit = reloadChannel;

  function startBroadcastClock() {
    const days = ['রবিবার','সোমবার','মঙ্গলবার','বুধবার','বৃহস্পতিবার','শুক্রবার','শনিবার'];
    const mons = ['জানু','ফেব্রু','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টে','অক্টো','নভে','ডিসে'];
    const tick = () => {
      const d = new Date(), h24 = d.getHours(), h12 = (h24 % 12) || 12;
      const per = h24 < 5 ? 'রাত' : (h24 < 12 ? 'সকাল' : (h24 < 15 ? 'দুপুর' : (h24 < 18 ? 'বিকাল' : (h24 < 20 ? 'সন্ধ্যা' : 'রাত'))));
      const dt = `📅 ${days[d.getDay()]}, ${_bn(d.getDate())} ${mons[d.getMonth()]} ${_bn(d.getFullYear())}`;
      const tm = `🕒 ${_bn(String(h12).padStart(2, '0'))}:${_bn(String(d.getMinutes()).padStart(2, '0'))}:${_bn(String(d.getSeconds()).padStart(2, '0'))} ${per}`;
      ['hbtv-dt-1', 'hbtv-dt-2'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = dt; });
      ['hbtv-tm-1', 'hbtv-tm-2'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = tm; });
    };
    tick(); setInterval(tick, 1000);
  }

  function mountTV() {
    T.injectCSS();
    if (document.getElementById('hb-tv-stage')) return;

    const isHome = document.body.classList.contains('hb-gov-home') || (!location.pathname.includes('member') && !location.pathname.includes('admin') && !location.pathname.includes('election') && !location.pathname.includes('verify'));
    const stage = document.createElement('section');
    stage.id = 'hb-tv-stage';
    stage.className = 'hb-tv-stage' + (isHome ? '' : ' sub-page');
    stage.innerHTML = `
      <div class="hb-tv-screen">
        <div id="hbtv-big-0" class="hb-tv-layer on"></div>
        <div id="hbtv-big-1" class="hb-tv-layer"></div>
        <div class="hb-tv-corner-shade"></div>
        <div class="hb-tv-wm"><img id="hb-tv-wm-1" src="./icon.svg" alt="HBAYEF"></div>
      </div>
      <div class="hb-tv-bar"><span id="hbtv-dt-1"></span><span id="hbtv-tm-1" class="tm"></span></div>`;

    const homeHero = document.getElementById('hg-hero');
    if (homeHero) {
      homeHero.style.padding = '0'; homeHero.style.background = '#041229';
      homeHero.innerHTML = ''; homeHero.appendChild(stage);
      const origSel = window.hgSelectUnit;
      if (typeof origSel === 'function' && !origSel.__tv21) {
        window.hgSelectUnit = function (k) {
          const r = origSel.apply(this, arguments);
          setTimeout(() => {
            const h = document.getElementById('hg-hero');
            if (h && !h.contains(stage)) { h.style.padding = '0'; h.innerHTML = ''; h.appendChild(stage); }
            reloadChannel(k);
          }, 40);
          return r;
        };
        window.hgSelectUnit.__tv21 = true;
      }
    } else {
      const main = document.querySelector('main') || document.body;
      main.parentNode.insertBefore(stage, main);
    }

    const sbar = document.createElement('div');
    sbar.id = 'hb-tv-scrollbar';
    sbar.innerHTML = `<div class="in"><div style="display:flex;align-items:center;gap:7px"><img id="hb-tv-wm-2" src="./icon.svg" alt="HBAYEF"><span id="hbtv-dt-2"></span></div><span id="hbtv-tm-2" style="color:#F5DC7B"></span></div>`;
    document.body.appendChild(sbar);

    window.addEventListener('scroll', () => {
      sbar.classList.toggle('show', stage.getBoundingClientRect().bottom < 12);
    }, { passive: true });

    startBroadcastClock();
    reloadChannel(window._hgCurUnit || 'HBAYEF');
    setTimeout(() => T.refreshLogo(), 1400);
  }

  function start() { setTimeout(mountTV, 220); }
  if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', start);
  else start();
})();
