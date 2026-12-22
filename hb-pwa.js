/* HBAYEF Foundation OS — Core Unified Theme, Day/Festival Engine, Secret Admin Login & PWA (hb-pwa.js v20) */
(function () {
  if (window.__HB_OS_V20) return;
  window.__HB_OS_V20 = true;

  const SEEN_KEY = 'hb_ntf_seen_v20', FEED_KEY = 'hb_ntf_feed_v20';
  let deferredPrompt = null, swReg = null, feed = [];
  try { feed = JSON.parse(localStorage.getItem(FEED_KEY) || '[]'); } catch (_) { feed = []; }

  const pEsc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const pBn = s => String(s ?? '').replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  const isApp = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const getSeen = () => { try { return JSON.parse(localStorage.getItem(SEEN_KEY) || '{}'); } catch (_) { return {}; } };
  const saveSeen = o => { try { localStorage.setItem(SEEN_KEY, JSON.stringify(o)); } catch (_) {} };
  const saveFeed = () => { try { localStorage.setItem(FEED_KEY, JSON.stringify(feed.slice(0, 20))); } catch (_) {} };

  function injectGlobalCSS() {
    if (document.getElementById('hb-os20-css')) return;
    const st = document.createElement('style');
    st.id = 'hb-os20-css';
    st.textContent = `
      a[href*="admin.html"]:not(.hb-allow-adm){display:none!important}
      #hb-season-fx,#hg-mini-sticky{display:none!important}
      .ticker-track:hover,.ticker-track:active{animation-play-state:paused!important}

      /* Dual-Sticky Top Slim Date-Time Bar (Visible on Scroll Across ALL Panels) */
      #hb-top-clock-strip{position:fixed;top:0;left:0;right:0;height:26px;z-index:70;background:#006A4E;color:#FFF;border-bottom:1.5px solid #D4AF37;display:flex;align-items:center;justify-content:center;padding:0 10px;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif;font-size:11px;font-weight:700;transform:translateY(-110%);transition:transform .24s ease}
      #hb-top-clock-strip.show{transform:translateY(0)}
      #hb-top-clock-strip .in{max-width:1040px;width:100%;display:flex;justify-content:space-between;align-items:center;gap:8px;white-space:nowrap;overflow:hidden}

      /* One-Time Entry Celebration (Rises Up Once & Vanishes Cleanly) */
      @keyframes hbRiseOnce{0%{transform:translate3d(0,108vh,0) scale(.85);opacity:0}12%{opacity:.95}82%{opacity:.9}100%{transform:translate3d(var(--dx,16px),-18vh,0) scale(1.08);opacity:0}}
      #hb-entry-fx{position:fixed;inset:0;pointer-events:none;z-index:9200;overflow:hidden}
      .hb-efx-item{position:absolute;bottom:-40px;font-size:var(--sz,26px);animation:hbRiseOnce var(--dur,5.2s) ease-out var(--del,0s) 1 forwards}
      #hb-day-ribbon{background:linear-gradient(90deg,#061838,#006A4E,#061838);color:#F5DC7B;text-align:center;padding:4px 10px;font-size:11.5px;font-weight:800;font-family:'Hind Siliguri',sans-serif;border-bottom:1.5px solid #D4AF37}

      /* 60-30-10 Clean Institutional Light Theme on Member, Admin, Verify & Election Pages */
      body:not(.hb-gov-home){background:#EAF0F6!important;background-image:none!important;color:#0F172A!important}
      body:not(.hb-gov-home) .site-header{background:linear-gradient(125deg,#061838 0%,#00388C 55%,#006A4E 100%)!important;border-bottom:3px solid #D4AF37!important;box-shadow:0 4px 16px rgba(6,24,56,.18)!important}
      body:not(.hb-gov-home) .site-header .hb-dynamic-logo{background:transparent!important;border:none!important;box-shadow:none!important;filter:drop-shadow(0 2px 6px rgba(0,0,0,.45))!important}
      body:not(.hb-gov-home) .site-footer{background:#061838!important;color:#E2E8F0!important;border-top:4px solid #006A4E!important;margin-top:26px}
      body:not(.hb-gov-home) .card-3d{background:#FFFFFF!important;color:#0F172A!important;border:1px solid #CBD8E6!important;border-top:3.5px solid #006A4E!important;box-shadow:0 5px 18px rgba(6,24,56,.07)!important}

      /* 100% Crisp Contrast Fixes (Fixes Password btn, Active badge, Subheadings, 0 PTS & Level 1!) */
      body:not(.hb-gov-home) main .btn-ghost,body:not(.hb-gov-home) .modal-backdrop .btn-ghost{background:#FFFFFF!important;color:#061838!important;border:1.5px solid #94A3B8!important;font-weight:800!important}
      body:not(.hb-gov-home) main .inp,body:not(.hb-gov-home) .modal-backdrop .inp{background:#F8FAFC!important;color:#061838!important;border:1.5px solid #94A3B8!important;font-weight:600}
      body:not(.hb-gov-home) main .inp::placeholder{color:#64748B!important}
      body:not(.hb-gov-home) main .badge-green{background:#006A4E!important;color:#FFFFFF!important;border:none!important;font-weight:800!important}
      body:not(.hb-gov-home) main .badge-blue{background:#00388C!important;color:#FFFFFF!important;border:none!important;font-weight:800!important}
      body:not(.hb-gov-home) main .badge-red{background:#D91E36!important;color:#FFFFFF!important;border:none!important;font-weight:800!important}
      body:not(.hb-gov-home) main > .stack p,body:not(.hb-gov-home) main .mp-stat,body:not(.hb-gov-home) main .mp-item,body:not(.hb-gov-home) main .mp-cand{color:#0F172A!important}
      body:not(.hb-gov-home) .mp-stat,body:not(.hb-gov-home) .mp-item,body:not(.hb-gov-home) .mp-cand{background:#F8FAFC!important;border:1px solid #CBD5E1!important}
      body:not(.hb-gov-home) .mp-stat *{color:#061838!important}
      body:not(.hb-gov-home) .mp-tbl th{background:#061838!important;color:#FFFFFF!important}
      body:not(.hb-gov-home) .mp-tbl td{color:#0F172A!important;border-color:#E2E8F0!important}
      body:not(.hb-gov-home) main :not(#hb-poster-canvas):not(#hb-poster-canvas *):not(#doc-sheet):not(#doc-sheet *):not(#ntc-sheet):not(#ntc-sheet *):not(#idcard-stage):not(#idcard-stage *):not(.id-card-3d):not(.id-card-3d *):not(#hb-dp-canvas):not(#hb-dp-canvas *):not(.hb-exec-id):not(.hb-exec-id *):not(.btn):not(.badge):not(.mp-pill):not(.hb-dark-keep):not(.hb-dark-keep *)[style*="color:#FFF"],
      body:not(.hb-gov-home) main :not(#hb-poster-canvas):not(#hb-poster-canvas *):not(#doc-sheet):not(#doc-sheet *):not(#ntc-sheet):not(#ntc-sheet *):not(#idcard-stage):not(#idcard-stage *):not(.id-card-3d):not(.id-card-3d *):not(#hb-dp-canvas):not(#hb-dp-canvas *):not(.hb-exec-id):not(.hb-exec-id *):not(.btn):not(.badge):not(.mp-pill):not(.hb-dark-keep):not(.hb-dark-keep *)[style*="color:#fff"],
      body:not(.hb-gov-home) main :not(#hb-poster-canvas):not(#hb-poster-canvas *):not(#doc-sheet):not(#doc-sheet *):not(#ntc-sheet):not(#ntc-sheet *):not(#idcard-stage):not(#idcard-stage *):not(.id-card-3d):not(.id-card-3d *):not(#hb-dp-canvas):not(#hb-dp-canvas *):not(.hb-exec-id):not(.hb-exec-id *):not(.hb-dark-keep):not(.hb-dark-keep *)[style*="color:#CBD5E1"],
      body:not(.hb-gov-home) main :not(#hb-poster-canvas):not(#hb-poster-canvas *):not(#doc-sheet):not(#doc-sheet *):not(#ntc-sheet):not(#ntc-sheet *):not(#idcard-stage):not(#idcard-stage *):not(.id-card-3d):not(.id-card-3d *):not(#hb-dp-canvas):not(#hb-dp-canvas *):not(.hb-exec-id):not(.hb-exec-id *):not(.hb-dark-keep):not(.hb-dark-keep *)[style*="color:#E2E8F0"]{color:#0F172A!important}
      body:not(.hb-gov-home) main :not(#hb-poster-canvas):not(#hb-poster-canvas *):not(#doc-sheet):not(#doc-sheet *):not(#ntc-sheet):not(#ntc-sheet *):not(#idcard-stage):not(#idcard-stage *):not(.id-card-3d):not(.id-card-3d *):not(#hb-dp-canvas):not(#hb-dp-canvas *):not(.hb-exec-id):not(.hb-exec-id *):not(.hb-dark-keep):not(.hb-dark-keep *)[style*="color:#6DD400"],
      body:not(.hb-gov-home) main :not(#hb-poster-canvas):not(#hb-poster-canvas *):not(#doc-sheet):not(#doc-sheet *):not(#ntc-sheet):not(#ntc-sheet *):not(#idcard-stage):not(#idcard-stage *):not(.id-card-3d):not(.id-card-3d *):not(#hb-dp-canvas):not(#hb-dp-canvas *):not(.hb-exec-id):not(.hb-exec-id *):not(.hb-dark-keep):not(.hb-dark-keep *)[style*="color:#A6F456"]{color:#006A4E!important}
      body:not(.hb-gov-home) main :not(#hb-poster-canvas):not(#hb-poster-canvas *):not(#doc-sheet):not(#doc-sheet *):not(#ntc-sheet):not(#ntc-sheet *):not(#idcard-stage):not(#idcard-stage *):not(.id-card-3d):not(.id-card-3d *):not(#hb-dp-canvas):not(#hb-dp-canvas *):not(.hb-exec-id):not(.hb-exec-id *):not(.hb-dark-keep):not(.hb-dark-keep *)[style*="color:#94A3B8"]{color:#475569!important}
      body:not(.hb-gov-home) main :not(#hb-poster-canvas):not(#hb-poster-canvas *):not(#doc-sheet):not(#doc-sheet *):not(#ntc-sheet):not(#ntc-sheet *):not(#idcard-stage):not(#idcard-stage *):not(.id-card-3d):not(.id-card-3d *):not(#hb-dp-canvas):not(#hb-dp-canvas *):not(.hb-exec-id):not(.hb-exec-id *):not(.hb-dark-keep):not(.hb-dark-keep *)[style*="background:rgba(3,12,28"]{background:#F8FAFC!important;border-color:#CBD5E1!important;color:#0F172A!important}

      #hb-pwa-dock{position:fixed;right:12px;bottom:14px;z-index:35;display:flex;gap:7px;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif}
      .hb-fab{display:flex;align-items:center;gap:5px;padding:7px 11px;border-radius:999px;border:1.5px solid #D4AF37;background:#061838;color:#FFF;font-size:11.5px;font-weight:800;cursor:pointer;box-shadow:0 5px 15px rgba(0,0,0,.28)}
      .hb-fab.green{background:#006A4E;border-color:#6DD400}
      .hb-fab-badge{background:#E10600;color:#FFF;border-radius:999px;padding:0 6px;font-size:10px;font-weight:900}
      #hb-ntf-modal{position:fixed;inset:0;z-index:9999;background:rgba(2,8,23,.82);display:none;align-items:center;justify-content:center;padding:12px}
      #hb-ntf-modal.open{display:flex}
      .hb-ntf-card{width:100%;max-width:460px;max-height:84vh;overflow-y:auto;background:#FFF;border:2px solid #006A4E;border-radius:15px;padding:14px;color:#061838}
      .hb-ntf-item{display:block;text-decoration:none;color:#061838;padding:9px 11px;border-radius:10px;background:#F8FAFC;border:1px solid #CBD5E1;margin-bottom:7px}
      .hb-ntf-item.unread{border-left:4px solid #006A4E;background:#F0FDF4}
      @media print{#hb-pwa-dock,#hb-ntf-modal,#hb-top-clock-strip,#hb-entry-fx,#hb-day-ribbon{display:none!important}}
    `;
    document.head.appendChild(st);
  }
    /* 2. AUTO WHITE-BACKGROUND REMOVER (FOR TRANSPARENT LOGOS & SIGNATURES EVERYWHERE) */
  const _bgCache = {};
  window.hbStripWhiteBg = function (src, thresh = 232) {
    if (!src) return Promise.resolve('');
    if (_bgCache[src]) return Promise.resolve(_bgCache[src]);
    return new Promise(resolve => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const w = Math.min(img.naturalWidth || 300, 420);
          const h = Math.round((img.naturalHeight || 300) * (w / (img.naturalWidth || 300)));
          const c = document.createElement('canvas'); c.width = w; c.height = h;
          const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0, w, h);
          const id = ctx.getImageData(0, 0, w, h), d = id.data;
          for (let i = 0; i < d.length; i += 4) {
            const r = d[i], g = d[i + 1], b = d[i + 2];
            if (r >= thresh && g >= thresh && b >= thresh) {
              d[i + 3] = 0;
            } else if (r >= thresh - 26 && g >= thresh - 26 && b >= thresh - 26) {
              const avg = (r + g + b) / 3;
              d[i + 3] = Math.round(d[i + 3] * Math.max(0, (thresh - avg) / 26));
            }
          }
          ctx.putImageData(id, 0, 0);
          const out = c.toDataURL('image/png');
          _bgCache[src] = out; resolve(out);
        } catch (_) { resolve(src); }
      };
      img.onerror = () => resolve(src);
      img.src = src;
    });
  };

  /* 3. COMPLETE DAY, FESTIVAL, YOUTH-DAY & 6-SEASON CALENDAR */
  window.hbGetDayContext = function () {
    const now = new Date(), y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate();
    const tMs = new Date(y, m - 1, d).getTime();
    const inW = (ty, tm, td, bef = 2, aft = 0) => {
      const df = Math.round((new Date(ty, tm - 1, td).getTime() - tMs) / 864e5);
      return df <= bef && df >= -aft;
    };
    const list = [
      { chk: () => inW(y, 1, 1, 1, 1),   key: 'newyear',  ribbon: '✨ শুভ ইংরেজি নববর্ষ — HBAYEF পরিবার', fx: ['✨', '🎉', '⭐'] },
      { chk: () => inW(y, 2, 10, 0, 0),  key: 'teddy',    ribbon: '🧸 শুভ টেডি ডে — আনন্দ ও বন্ধুত্বের দিন', fx: ['🧸', '💛', '✨'] },
      { chk: () => inW(y, 2, 14, 1, 0),  key: 'valentine',ribbon: '❤️ শুভ ভালোবাসা ও বসন্ত উৎসব', fx: ['❤️', '🎈', '🌹', '💖'] },
      { chk: () => inW(y, 2, 21, 2, 0),  key: 'ekushey',  ribbon: '🕊️ অমর একুশে — আন্তর্জাতিক মাতৃভাষা দিবস', fx: ['অ', 'আ', 'ক', 'খ', '🌺'] },
      { chk: () => inW(y, 3, 8, 0, 0),   key: 'women',    ribbon: '💐 আন্তর্জাতিক নারী দিবস — শ্রদ্ধা ও সম্মান', fx: ['🌸', '💐', '✨'] },
      { chk: () => inW(2026,3,21,3,2)||inW(2027,3,10,3,2)||inW(2028,2,27,3,2), key: 'eid', ribbon: '🌙 পবিত্র ঈদুল ফিতর — ঈদ মোবারক', fx: ['🏮', '🌙', '✨'] },
      { chk: () => inW(y, 3, 26, 2, 0),  key: 'victory',  ribbon: '🇧🇩 ২৬শে মার্চ — মহান স্বাধীনতা দিবস', fx: ['🇧🇩', '🌺', '✨'] },
      { chk: () => inW(y, 4, 14, 2, 1),  key: 'boishakh', ribbon: '🌺 পহেলা বৈশাখ — শুভ বাংলা নববর্ষ', fx: ['🌺', '🪁', '🌼'] },
      { chk: () => inW(2026,5,1,2,1)||inW(2027,5,20,2,1)||inW(2028,5,8,2,1), key: 'buddha', ribbon: '🪷 শুভ বুদ্ধ পূর্ণিমা — মৈত্রী ও শান্তির বার্তা', fx: ['🏮', '🪷', '✨'] },
      { chk: () => inW(2026,5,28,3,2)||inW(2027,5,17,3,2)||inW(2028,5,5,3,2), key: 'eid', ribbon: '🌙 পবিত্র ঈদুল আযহা — ঈদ মোবারক', fx: ['🏮', '🌙', '✨'] },
      { chk: () => inW(y, 8, 12, 0, 0),  key: 'youth',    ribbon: '🌟 আন্তর্জাতিক যুব দিবস — তারুণ্যের জয়গান', fx: ['🌟', '🎈', '✨'] },
      { chk: () => inW(2026,10,20,3,1)||inW(2027,10,9,3,1)||inW(2028,9,28,3,1), key: 'puja', ribbon: '🪔 শারদীয় দুর্গোৎসব — শুভ বিজয়া', fx: ['🪔', '🌺', '✨'] },
      { chk: () => inW(2026,10,26,2,1)||inW(2027,10,15,2,1)||inW(2028,10,3,2,1), key: 'proborona', ribbon: '🏮 শুভ প্রবারণা পূর্ণিমা — আকাশে শান্তির ফানুস', fx: ['🏮', '🏮', '✨', '🌕'] },
      { chk: () => inW(y, 12, 16, 2, 0), key: 'victory',  ribbon: '🇧🇩 ১৬ই ডিসেম্বর — মহান বিজয় দিবস', fx: ['🇧🇩', '🌺', '⭐'] },
      { chk: () => inW(y, 12, 25, 2, 0), key: 'xmas',     ribbon: '❄️ শুভ বড়দিন — শান্তি ও সম্প্রীতির শুভেচ্ছা', fx: ['❄️', '🎄', '✨'] }
    ];
    for (const item of list) if (item.chk()) return Object.assign({ special: true }, item);
    if (m === 12 || m === 1) return { special: false, key: 'winter',  ribbon: '', fx: [] };
    if (m === 2 || m === 3)  return { special: false, key: 'spring',  ribbon: '', fx: [] };
    if (m === 4 || m === 5)  return { special: false, key: 'summer',  ribbon: '', fx: [] };
    if (m >= 6 && m <= 8)    return { special: false, key: 'monsoon', ribbon: '', fx: [] };
    return { special: false, key: 'autumn', ribbon: '', fx: [] };
  };

  /* 4. ONE-TIME ENTRY CELEBRATION (Lanterns/Balloons/Petals Rise Once, Then Disappear Forever!) */
  function runEntryCelebrationOnce() {
    const ctx = window.hbGetDayContext();
    if (!ctx.special) return;
    if (ctx.ribbon && !document.getElementById('hb-day-ribbon')) {
      const rb = document.createElement('div');
      rb.id = 'hb-day-ribbon'; rb.textContent = ctx.ribbon;
      document.body.insertBefore(rb, document.body.firstChild);
    }
    const sk = 'hb_efx_played_' + ctx.key + '_' + new Date().toISOString().slice(0, 10);
    if (!ctx.fx?.length || sessionStorage.getItem(sk)) return;
    sessionStorage.setItem(sk, '1');
    const wrap = document.createElement('div'); wrap.id = 'hb-entry-fx';
    let html = '';
    for (let i = 0; i < 14; i++) {
      const sym = ctx.fx[i % ctx.fx.length];
      const left = 6 + ((i * 7) % 88), sz = 20 + (i % 3) * 8;
      const dur = (4.2 + (i % 4) * 0.7).toFixed(1), del = (i * 0.22).toFixed(2);
      const dx = (i % 2 ? 22 : -22);
      html += `<span class="hb-efx-item" style="left:${left}%;--sz:${sz}px;--dur:${dur}s;--del:${del}s;--dx:${dx}px">${sym}</span>`;
    }
    wrap.innerHTML = html;
    document.body.appendChild(wrap);
    setTimeout(() => wrap.remove(), 7500);
  }
    /* 5. LIVE STICKY TOP DATE-TIME BAR (WORKS ON SCROLL ACROSS ALL PANELS) */
  function mountStickyClockBar() {
    if (document.getElementById('hb-top-clock-strip')) return;
    const bar = document.createElement('div');
    bar.id = 'hb-top-clock-strip';
    bar.innerHTML = `<div class="in"><span id="hb-stk-date"></span><span id="hb-stk-time" style="color:#D1FAE5"></span></div>`;
    document.body.appendChild(bar);
    const days = ['রবিবার','সোমবার','মঙ্গলবার','বুধবার','বৃহস্পতিবার','শুক্রবার','শনিবার'];
    const mons = ['জানু','ফেব্রু','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টে','অক্টো','নভে','ডিসে'];
    const tick = () => {
      const d = new Date(), h24 = d.getHours(), h12 = (h24 % 12) || 12;
      const per = h24 < 5 ? 'রাত' : (h24 < 12 ? 'সকাল' : (h24 < 15 ? 'দুপুর' : (h24 < 18 ? 'বিকাল' : (h24 < 20 ? 'সন্ধ্যা' : 'রাত'))));
      const de = document.getElementById('hb-stk-date'), te = document.getElementById('hb-stk-time');
      if (de) de.textContent = `📅 ${days[d.getDay()]}, ${pBn(d.getDate())} ${mons[d.getMonth()]} ${pBn(d.getFullYear())}`;
      if (te) te.textContent = `🕒 ${pBn(String(h12).padStart(2, '0'))}:${pBn(String(d.getMinutes()).padStart(2, '0'))}:${pBn(String(d.getSeconds()).padStart(2, '0'))} ${per}`;
    };
    tick(); setInterval(tick, 1000);
    window.addEventListener('scroll', () => { bar.classList.toggle('show', window.scrollY > 150); }, { passive: true });
  }

  /* 6. SECRET UNIFIED ADMIN LOGIN INSIDE MEMBER LOGIN */
  function attachUnifiedAdminLogin() {
    if (!location.pathname.toLowerCase().includes('member')) return;
    document.addEventListener('submit', async function (e) {
      const form = e.target;
      if (!form || form.id !== 'login-form' || window.__hbSkipAdmLogin) return;
      const id = (document.getElementById('lg-id')?.value || '').trim();
      const pw = document.getElementById('lg-pass')?.value || '';
      if (!id.includes('@') || !pw || typeof sb === 'undefined') return;
      e.preventDefault(); e.stopImmediatePropagation();
      const btn = form.querySelector('button[type="submit"],button'), oldTxt = btn ? btn.textContent : '';
      if (btn) { btn.disabled = true; btn.textContent = 'যাচাই করা হচ্ছে...'; }
      try {
        const { data, error } = await sb.auth.signInWithPassword({ email: id, password: pw });
        if (!error && data?.session) {
          if (typeof hbToast === 'function') hbToast('অ্যাডমিন ভেরিফায়েড! প্রবেশ হচ্ছে...', 'success');
          setTimeout(() => { location.href = 'admin.html'; }, 300);
          return;
        }
      } catch (_) {}
      if (btn) { btn.disabled = false; btn.textContent = oldTxt; }
      window.__hbSkipAdmLogin = true;
      try { if (typeof window.mpDoLogin === 'function') window.mpDoLogin(e); else form.requestSubmit(); }
      finally { setTimeout(() => { window.__hbSkipAdmLogin = false; }, 400); }
    }, true);
  }

  /* 7. BRISK NOTICE TICKER + DIRECT IMAGE OPEN ON CLICK */
  function applyNoticeTicker(list) {
    const arr = Array.isArray(list) ? list : (window.HB_NOTICES || []);
    window.HB_NOTICES = arr;
    const bar = document.getElementById('hb-ticker-bar'), track = document.getElementById('hb-ticker-track');
    if (!bar || !track || !arr.length) return;
    const text = arr.slice(0, 6).map((n, i) => `📌 ${pBn(i + 1)}. ${n.title || 'অফিশিয়াল নোটিশ'}`).join('     ✦     ');
    track.textContent = text;
    // Brisk, comfortable speed for titles
    track.style.animationDuration = `${Math.max(15, Math.round(text.length * 0.22))}s`;
    track.onclick = e => { e.stopPropagation(); window.hbOpenNoticeModal(0); };
    bar.classList.remove('hidden');
  }

  function patchNotices() {
    window.hbRenderTicker = applyNoticeTicker;
    const orig = window.hbOpenNoticeModal;
    window.hbOpenNoticeModal = function (idx = 0) {
      if (typeof orig === 'function') orig(idx);
      const list = window.HB_NOTICES || [], body = document.getElementById('hbn-body');
      if (!body || !list.length) return;
      const items = idx >= 0 && list[idx] ? [list[idx]] : list.slice(0, 10);
      body.innerHTML = items.map(n => `<div style="margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid #E2E8F0">
        <div class="bn" style="font-weight:800;color:#006A4E;font-size:15px;margin-bottom:6px">${pEsc(n.title || '')}</div>
        ${n.image_url ? `<a href="${pEsc(n.image_url)}" target="_blank"><img src="${pEsc(n.image_url)}" style="width:100%;max-height:72vh;object-fit:contain;border-radius:10px;background:#FFF;border:1px solid #CBD5E1;margin-bottom:8px;display:block"></a>` : ''}
        ${!n.image_url && n.content ? `<div class="bn" style="font-size:13px;color:#1E293B;white-space:pre-line;line-height:1.65">${pEsc(n.content)}</div>` : ''}
      </div>`).join('') + (idx >= 0 && list.length > 1 ? `<button onclick="window.hbOpenNoticeModal(-1)" class="btn btn-royal bn" style="width:100%;margin-top:6px">📋 সব নোটিশ দেখুন (${pBn(list.length)})</button>` : '');
    };
    if (Array.isArray(window.HB_NOTICES) && window.HB_NOTICES.length) applyNoticeTicker(window.HB_NOTICES);
  }

  /* 8. PWA INSTALL + NOTIFICATION DOCK & TRANSPARENT HEADER LOGOS */
  function injectDock() {
    if (document.getElementById('hb-pwa-dock')) return;
    const dock = document.createElement('div'); dock.id = 'hb-pwa-dock';
    dock.innerHTML = `<button class="hb-fab" onclick="window.hbOpenNotifDrawer()">🔔 <span id="hb-ntf-cnt" class="hb-fab-badge" style="display:none">0</span></button><button id="hb-inst-btn" class="hb-fab green" style="${isApp() ? 'display:none' : ''}" onclick="window.hbTriggerInstall()">📲 <span class="bn">অ্যাপ</span></button>`;
    document.body.appendChild(dock);
    const modal = document.createElement('div'); modal.id = 'hb-ntf-modal';
    modal.onclick = e => { if (e.target === modal) modal.classList.remove('open'); };
    modal.innerHTML = `<div class="hb-ntf-card" id="hb-ntf-box"></div>`;
    document.body.appendChild(modal);
    const u = feed.filter(x => !x.read).length, b = document.getElementById('hb-ntf-cnt');
    if (b) { b.textContent = u > 9 ? '9+' : u; b.style.display = u ? 'inline-block' : 'none'; }
  }

  window.hbEnableNotifications = async () => {
    if (!('Notification' in window)) return alert('এই ব্রাউজারে নোটিফিকেশন সাপোর্ট নেই।');
    if (await Notification.requestPermission() === 'granted') { if (typeof hbToast === 'function') hbToast('নোটিফিকেশন চালু হয়েছে!', 'success'); window.hbOpenNotifDrawer(); }
  };
  window.hbTriggerInstall = async () => {
    if (deferredPrompt) { deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; return; }
    const m = document.getElementById('hb-ntf-modal'), box = document.getElementById('hb-ntf-box');
    box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><strong class="bn" style="color:#006A4E">📲 HBAYEF অ্যাপ ইনস্টল</strong><button onclick="document.getElementById('hb-ntf-modal').classList.remove('open')" class="btn btn-danger" style="padding:4px 9px;font-size:11px">বন্ধ</button></div><div class="bn" style="font-size:13px;line-height:1.7"><b>Android:</b> Chrome-এর ৩ ডট (⋮) → <b>Install app</b> চাপুন।<br><b>iPhone:</b> Share (↑) → <b>Add to Home Screen</b>।</div>`;
    m.classList.add('open');
  };
  window.hbOpenNotifDrawer = () => {
    const m = document.getElementById('hb-ntf-modal'), box = document.getElementById('hb-ntf-box');
    const perm = ('Notification' in window) ? Notification.permission : 'denied';
    box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><strong class="bn" style="color:#006A4E">🔔 নোটিফিকেশন</strong><button onclick="document.getElementById('hb-ntf-modal').classList.remove('open')" class="btn btn-danger" style="padding:4px 9px;font-size:11px">বন্ধ</button></div>
      ${perm !== 'granted' ? `<button onclick="window.hbEnableNotifications()" class="btn btn-green bn" style="width:100%;margin-bottom:10px">🔔 মোবাইলে অ্যালার্ট চালু করুন</button>` : ''}
      ${feed.length ? feed.map(n => `<a class="hb-ntf-item ${n.read ? '' : 'unread'}" href="${pEsc(n.url)}"><strong class="bn" style="font-size:13px;color:#006A4E">${pEsc(n.title)}</strong><div class="bn" style="font-size:11.5px;color:#334155">${pEsc(n.body)}</div></a>`).join('') : '<div class="bn" style="text-align:center;color:#64748B;padding:16px">নতুন কোনো অ্যালার্ট নেই।</div>'}`;
    feed.forEach(x => { x.read = true; }); saveFeed();
    const b = document.getElementById('hb-ntf-cnt'); if (b) b.style.display = 'none';
    m.classList.add('open');
  };

  function cleanLogos() {
    document.querySelectorAll('.hb-dynamic-logo').forEach(img => {
      if (img.src && !img.dataset.hbClean) {
        img.dataset.hbClean = '1';
        window.hbStripWhiteBg(img.src).then(u => { if (u) img.src = u; });
      }
    });
  }

  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; const b = document.getElementById('hb-inst-btn'); if (b && !isApp()) b.style.display = 'flex'; });
  window.addEventListener('appinstalled', () => { const b = document.getElementById('hb-inst-btn'); if (b) b.style.display = 'none'; });

  injectGlobalCSS();
  patchNotices();
  attachUnifiedAdminLogin();
  function boot() {
    patchNotices(); injectDock(); mountStickyClockBar(); runEntryCelebrationOnce();
    setTimeout(cleanLogos, 900);
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js?v=20').then(r => { swReg = r; r.update(); }).catch(() => {});
  }
  if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
