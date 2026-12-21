/* HBAYEF Foundation OS — Global Unified Theme, Unified Secret Admin Login, Seasonal Ambience & PWA (hb-pwa.js) */
(function () {
  if (window.__HB_OS_V3) return;
  window.__HB_OS_V3 = true;

  const SEEN_KEY = 'hb_ntf_seen_v3', FEED_KEY = 'hb_ntf_feed_v3';
  let deferredPrompt = null, swReg = null, feed = [];
  try { feed = JSON.parse(localStorage.getItem(FEED_KEY) || '[]'); } catch (_) { feed = []; }

  const pwaEsc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const isApp = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const getSeen = () => { try { return JSON.parse(localStorage.getItem(SEEN_KEY) || '{}'); } catch (_) { return {}; } };
  const saveSeen = o => { try { localStorage.setItem(SEEN_KEY, JSON.stringify(o)); } catch (_) {} };
  const saveFeed = () => { try { localStorage.setItem(FEED_KEY, JSON.stringify(feed.slice(0, 20))); } catch (_) {} };

  /* 1. GLOBAL UNIFIED INSTITUTIONAL THEME + ZERO VISIBLE ADMIN LINKS */
  function injectUnifiedTheme() {
    if (document.getElementById('hb-unified-css')) return;
    const st = document.createElement('style');
    st.id = 'hb-unified-css';
    st.textContent = `
      /* Hide all public Master Admin links everywhere */
      a[href*="admin.html"]:not(.hb-allow-adm){display:none!important}
      .ticker-track:hover,.ticker-track:active{animation-play-state:paused!important}

      @keyframes hbOrbitSpin{to{transform:rotate(360deg)}}
      @keyframes hbFall{0%{transform:translate3d(0,-10vh,0) rotate(0deg);opacity:0}12%{opacity:.85}88%{opacity:.75}100%{transform:translate3d(var(--dx,24px),105vh,0) rotate(220deg);opacity:0}}

      /* Seasonal Overlay (Zero Lag, Click-Through) */
      #hb-season-fx{position:fixed;inset:0;pointer-events:none;z-index:8500;overflow:hidden}
      .hb-fx-p{position:absolute;top:-36px;user-select:none;will-change:transform,opacity;animation:hbFall var(--dur,9s) linear var(--del,0s) infinite}
      #hb-season-bar{text-align:center;padding:6px 12px;font-size:12px;font-weight:800;font-family:'Hind Siliguri',sans-serif;letter-spacing:.2px}

      /* Apply Ministry Light Theme uniformly to member.html, verify.html, election.html & admin.html */
      body:not(.hb-gov-home){background:#EBF1F6!important;background-image:none!important;color:#0F172A!important}
      body:not(.hb-gov-home) .site-header{background:linear-gradient(125deg,#061838 0%,#00388C 55%,#006A4E 100%)!important;border-bottom:3px solid #D4AF37!important;box-shadow:0 6px 20px rgba(6,24,56,.18)!important}
      body:not(.hb-gov-home) .site-header .hb-dynamic-logo{border:2.5px solid #D4AF37!important;box-shadow:0 0 16px rgba(109,212,0,.55)!important;border-radius:12px!important}
      body:not(.hb-gov-home) .site-footer{background:#061838!important;color:#E2E8F0!important;border-top:4px solid #006A4E!important;margin-top:26px}
      body:not(.hb-gov-home) .card-3d{background:#FFFFFF!important;color:#0F172A!important;border:1px solid #CFDCE8!important;border-top:3.5px solid #006A4E!important;box-shadow:0 6px 20px rgba(6,24,56,.07)!important}
      body:not(.hb-gov-home) .card-3d .inp,body:not(.hb-gov-home) .modal-backdrop .inp{background:#F8FAFC!important;color:#061838!important;border:1.5px solid #94A3B8!important;font-weight:600}
      body:not(.hb-gov-home) .card-3d .inp::placeholder{color:#64748B!important}
      body:not(.hb-gov-home) .card-3d .btn-ghost{background:#F1F5F9!important;color:#061838!important;border:1.5px solid #CBD5E1!important}
      body:not(.hb-gov-home) .card-3d .mp-stat,body:not(.hb-gov-home) .card-3d .mp-item,body:not(.hb-gov-home) .card-3d .mp-cand{background:#F8FAFC!important;color:#061838!important;border:1px solid #CBD5E1!important}
      body:not(.hb-gov-home) .card-3d .mp-tbl th{background:#061838!important;color:#FFFFFF!important}
      body:not(.hb-gov-home) .card-3d .mp-tbl td{color:#0F172A!important;border-color:#E2E8F0!important}
      body:not(.hb-gov-home) .modal-backdrop .card-3d{background:#FFFFFF!important;color:#061838!important}
      body:not(.hb-gov-home) #bday-alert-bar .card-3d{background:linear-gradient(120deg,#061838,#00388C 68%,#006A4E)!important;color:#FFFFFF!important}
      body:not(.hb-gov-home) #bday-alert-bar .card-3d *{color:#FFFFFF!important}

      /* Smart Text Contrast Guard on White Cards (Never touches Posters, Notices, Docs, or 3D ID Cards) */
      body:not(.hb-gov-home) .card-3d :not(#hb-poster-canvas):not(#hb-poster-canvas *):not(#doc-sheet):not(#doc-sheet *):not(#ntc-sheet):not(#ntc-sheet *):not(#idcard-stage):not(#idcard-stage *):not(.id-card-3d):not(.id-card-3d *):not(.btn):not(.badge):not(.mp-pill)[style*="color:#FFF"],
      body:not(.hb-gov-home) .card-3d :not(#hb-poster-canvas):not(#hb-poster-canvas *):not(#doc-sheet):not(#doc-sheet *):not(#ntc-sheet):not(#ntc-sheet *):not(#idcard-stage):not(#idcard-stage *):not(.id-card-3d):not(.id-card-3d *):not(.btn):not(.badge):not(.mp-pill)[style*="color:#fff"],
      body:not(.hb-gov-home) .card-3d :not(#hb-poster-canvas):not(#hb-poster-canvas *):not(#doc-sheet):not(#doc-sheet *):not(#ntc-sheet):not(#ntc-sheet *):not(#idcard-stage):not(#idcard-stage *):not(.id-card-3d):not(.id-card-3d *)[style*="color:#CBD5E1"],
      body:not(.hb-gov-home) .card-3d :not(#hb-poster-canvas):not(#hb-poster-canvas *):not(#doc-sheet):not(#doc-sheet *):not(#ntc-sheet):not(#ntc-sheet *):not(#idcard-stage):not(#idcard-stage *):not(.id-card-3d):not(.id-card-3d *)[style*="color:#E2E8F0"],
      body:not(.hb-gov-home) .card-3d :not(#hb-poster-canvas):not(#hb-poster-canvas *):not(#doc-sheet):not(#doc-sheet *):not(#ntc-sheet):not(#ntc-sheet *):not(#idcard-stage):not(#idcard-stage *):not(.id-card-3d):not(.id-card-3d *)[style*="color:#F1F5F9"]{color:#0F172A!important}
      body:not(.hb-gov-home) .card-3d :not(#hb-poster-canvas):not(#hb-poster-canvas *):not(#doc-sheet):not(#doc-sheet *):not(#ntc-sheet):not(#ntc-sheet *):not(#idcard-stage):not(#idcard-stage *):not(.id-card-3d):not(.id-card-3d *)[style*="color:#6DD400"],
      body:not(.hb-gov-home) .card-3d :not(#hb-poster-canvas):not(#hb-poster-canvas *):not(#doc-sheet):not(#doc-sheet *):not(#ntc-sheet):not(#ntc-sheet *):not(#idcard-stage):not(#idcard-stage *):not(.id-card-3d):not(.id-card-3d *)[style*="color:#A6F456"]{color:#006A4E!important}
      body:not(.hb-gov-home) .card-3d :not(#hb-poster-canvas):not(#hb-poster-canvas *):not(#doc-sheet):not(#doc-sheet *):not(#ntc-sheet):not(#ntc-sheet *):not(#idcard-stage):not(#idcard-stage *):not(.id-card-3d):not(.id-card-3d *)[style*="color:#94A3B8"]{color:#475569!important}
      body:not(.hb-gov-home) .card-3d :not(#hb-poster-canvas):not(#hb-poster-canvas *):not(#doc-sheet):not(#doc-sheet *):not(#ntc-sheet):not(#ntc-sheet *):not(#idcard-stage):not(#idcard-stage *):not(.id-card-3d):not(.id-card-3d *)[style*="background:rgba(3,12,28"]{background:#F8FAFC!important;border-color:#CBD5E1!important;color:#0F172A!important}

      /* Floating Dock & Notification Drawer */
      #hb-pwa-dock{position:fixed;right:12px;bottom:14px;z-index:35;display:flex;gap:7px;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif}
      .hb-fab{display:flex;align-items:center;gap:5px;padding:8px 12px;border-radius:999px;border:1.5px solid #D4AF37;background:#061838;color:#FFF;font-size:11.5px;font-weight:800;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.3)}
      .hb-fab.green{background:#006A4E;border-color:#6DD400}
      .hb-fab-badge{background:#E10600;color:#FFF;border-radius:999px;padding:0 6px;font-size:10.5px;font-weight:900}
      #hb-ntf-modal{position:fixed;inset:0;z-index:9999;background:rgba(2,8,23,.82);display:none;align-items:center;justify-content:center;padding:14px}
      #hb-ntf-modal.open{display:flex}
      .hb-ntf-card{width:100%;max-width:440px;max-height:80vh;overflow-y:auto;background:#FFF;border:2px solid #006A4E;border-radius:16px;padding:15px;color:#061838;box-shadow:0 16px 40px rgba(0,0,0,.35)}
      .hb-ntf-item{display:block;text-decoration:none;color:#061838;padding:9px 11px;border-radius:10px;background:#F8FAFC;border:1px solid #CBD5E1;margin-bottom:7px}
      .hb-ntf-item.unread{border-left:4px solid #006A4E;background:#F0FDF4}
      @media print{#hb-pwa-dock,#hb-ntf-modal,#hb-season-fx,#hb-season-bar{display:none!important}}
    `;
    document.head.appendChild(st);
  }

  /* 2. UNIFIED SECRET MASTER ADMIN LOGIN INSIDE MEMBER LOGIN FORM */
  function attachUnifiedAdminLogin() {
    if (!location.pathname.toLowerCase().includes('member')) return;
    document.addEventListener('submit', async function (e) {
      const form = e.target;
      if (!form || form.id !== 'login-form' || window.__hbSkipAdmLogin) return;
      const idEl = document.getElementById('lg-id');
      const pwEl = document.getElementById('lg-pass');
      const id = (idEl?.value || '').trim(), pw = pwEl?.value || '';
      if (!id.includes('@') || !pw || typeof sb === 'undefined') return;

      e.preventDefault();
      e.stopImmediatePropagation();
      const btn = form.querySelector('button[type="submit"],button');
      const oldTxt = btn ? btn.textContent : '';
      if (btn) { btn.disabled = true; btn.textContent = 'যাচাই করা হচ্ছে...'; }

      try {
        const { data, error } = await sb.auth.signInWithPassword({ email: id, password: pw });
        if (!error && data?.session) {
          if (typeof hbToast === 'function') hbToast('অ্যাডমিন ভেরিফায়েড! কন্ট্রোল সেন্টারে প্রবেশ হচ্ছে...', 'success');
          setTimeout(() => { location.href = 'admin.html'; }, 350);
          return;
        }
      } catch (_) {}

      if (btn) { btn.disabled = false; btn.textContent = oldTxt; }
      window.__hbSkipAdmLogin = true;
      try {
        if (typeof window.mpDoLogin === 'function') window.mpDoLogin(e);
        else form.requestSubmit();
      } finally {
        setTimeout(() => { window.__hbSkipAdmLogin = false; }, 400);
      }
    }, true);
  }

  /* 3. AUTOMATIC SEASONAL & NATIONAL DAY AMBIENCE ENGINE */
  function mountSeasonalAmbience() {
    if (location.pathname.toLowerCase().includes('admin')) return;
    if (document.getElementById('hb-season-fx')) return;
    const d = new Date(), m = d.getMonth() + 1, day = d.getDate();
    let theme = null;

    if (m === 2 && day >= 18 && day <= 22) {
      theme = { bg: '#111827', fg: '#F8FAFC', text: '🕊️ অমর একুশে — আন্তর্জাতিক মাতৃভাষা দিবসে সকল ভাষা শহীদের প্রতি বিনম্র শ্রদ্ধা', syms: ['অ', 'আ', 'ক', 'খ', 'গ', 'বাংলা', '✿'], colors: ['#E2E8F0', '#DC2626', '#94A3B8'], count: 16 };
    } else if (m === 3 && day >= 24 && day <= 28) {
      theme = { bg: '#006A4E', fg: '#FFF', text: '🇧🇩 ২৬শে মার্চ — মহান স্বাধীনতা ও জাতীয় দিবসের শুভেচ্ছা ও শ্রদ্ধা', syms: ['★', '✦', '●', '✿'], colors: ['#D91E36', '#6DD400', '#F5DC7B'], count: 18 };
    } else if (m === 4 && day >= 12 && day <= 16) {
      theme = { bg: '#991B1B', fg: '#FEF3C7', text: '🌺 শুভ বাংলা নববর্ষ — পহেলা বৈশাখের আন্তরিক শুভেচ্ছা', syms: ['✿', '❀', '✦', '❁'], colors: ['#DC2626', '#F59E0B', '#FDE68A'], count: 18 };
    } else if (m === 12 && day >= 14 && day <= 18) {
      theme = { bg: '#064E3B', fg: '#F5DC7B', text: '🇧🇩 ১৬ই ডিসেম্বর — মহান বিজয় দিবসে সকল বীর মুক্তিযোদ্ধাদের প্রতি বিনম্র শ্রদ্ধা', syms: ['★', '✦', '●', '✿'], colors: ['#E11D48', '#4FA300', '#F5DC7B'], count: 18 };
    } else if (m === 12 || m === 1) {
      const isXmas = m === 12 && day >= 23 && day <= 26;
      theme = { bg: '#061838', fg: '#E0F2FE', text: isXmas ? '❄️ শুভ বড়দিন ও শীতকালীন শুভেচ্ছা — HBAYEF পরিবার' : '', syms: ['❄', '❅', '•', '✦'], colors: ['#FFFFFF', '#BAE6FD', '#E0F2FE'], count: 20 };
    } else if ((m === 2 && day >= 13 && day <= 17) || (m === 3 && day <= 23)) {
      theme = { bg: '#B45309', fg: '#FFFBEB', text: '', syms: ['✿', '❀', '•'], colors: ['#F59E0B', '#FBBF24', '#FB7185'], count: 14 };
    }

    if (!theme) return;
    if (theme.text) {
      const bar = document.createElement('div');
      bar.id = 'hb-season-bar';
      bar.style.cssText = `background:${theme.bg};color:${theme.fg}`;
      bar.textContent = theme.text;
      document.body.insertBefore(bar, document.body.firstChild);
    }

    const fx = document.createElement('div');
    fx.id = 'hb-season-fx';
    let html = '';
    for (let i = 0; i < theme.count; i++) {
      const sym = theme.syms[i % theme.syms.length];
      const col = theme.colors[i % theme.colors.length];
      const left = Math.round((i * (100 / theme.count) + (i % 3) * 3) % 98);
      const sz = 11 + (i % 4) * 4;
      const dur = (8 + (i % 5) * 2.2).toFixed(1);
      const del = ((i % 7) * 1.1).toFixed(1);
      const dx = (i % 2 === 0 ? 1 : -1) * (14 + (i % 4) * 10);
      html += `<span class="hb-fx-p" style="left:${left}%;font-size:${sz}px;color:${col};--dur:${dur}s;--del:${del}s;--dx:${dx}px;text-shadow:0 1px 4px rgba(0,0,0,.22)">${sym}</span>`;
    }
    fx.innerHTML = html;
    document.body.appendChild(fx);
  }
    /* 4. CALM NOTICE TICKER + IMAGE NOTICE MODAL */
  function applyCalmTicker(list) {
    const arr = Array.isArray(list) ? list : (window.HB_NOTICES || []);
    window.HB_NOTICES = arr;
    const bar = document.getElementById('hb-ticker-bar'), track = document.getElementById('hb-ticker-track');
    if (!bar || !track || !arr.length) return;
    const text = arr.slice(0, 6).map((n, i) => `📌 ${i + 1}. ${n.title || 'অফিশিয়াল নোটিশ'}`).join('     ✦     ');
    track.textContent = text;
    track.style.animationDuration = `${Math.max(28, Math.round(text.length * 0.4))}s`;
    bar.classList.remove('hidden');
  }

  function patchNoticeSystem() {
    window.hbRenderTicker = applyCalmTicker;
    const origModal = window.hbOpenNoticeModal;
    window.hbOpenNoticeModal = function (idx = -1) {
      if (typeof origModal === 'function') origModal(idx);
      const list = window.HB_NOTICES || [], body = document.getElementById('hbn-body');
      if (!body || !list.length) return;
      const items = idx >= 0 && list[idx] ? [list[idx]] : list.slice(0, 8);
      body.innerHTML = items.map(n => `<div style="margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid #E2E8F0">
        <div style="font-weight:800;color:#006A4E;font-size:14.5px;margin-bottom:4px">${pwaEsc(n.title || '')}</div>
        ${n.image_url ? `<a href="${pwaEsc(n.image_url)}" target="_blank"><img src="${pwaEsc(n.image_url)}" style="width:100%;max-height:360px;object-fit:contain;border-radius:8px;background:#FFF;border:1px solid #CBD5E1;margin:6px 0"></a>` : ''}
        ${n.content ? `<div style="font-size:12.5px;color:#1E293B;white-space:pre-line;line-height:1.65">${pwaEsc(n.content)}</div>` : ''}
      </div>`).join('');
    };
    if (Array.isArray(window.HB_NOTICES) && window.HB_NOTICES.length) applyCalmTicker(window.HB_NOTICES);
  }

  /* 5. FLOATING APP DOWNLOAD & NOTIFICATION CENTER */
  function injectDock() {
    if (document.getElementById('hb-pwa-dock')) return;
    const dock = document.createElement('div');
    dock.id = 'hb-pwa-dock';
    dock.innerHTML = `
      <button class="hb-fab" onclick="window.hbOpenNotifDrawer()">🔔 <span id="hb-ntf-cnt" class="hb-fab-badge" style="display:none">0</span></button>
      <button id="hb-inst-btn" class="hb-fab green" style="${isApp() ? 'display:none' : ''}" onclick="window.hbTriggerInstall()">📲 <span class="bn">অ্যাপ</span></button>`;
    document.body.appendChild(dock);

    const modal = document.createElement('div');
    modal.id = 'hb-ntf-modal';
    modal.onclick = e => { if (e.target === modal) modal.classList.remove('open'); };
    modal.innerHTML = `<div class="hb-ntf-card" id="hb-ntf-box"></div>`;
    document.body.appendChild(modal);
    updateBadge();
  }

  function updateBadge() {
    const u = feed.filter(x => !x.read).length, b = document.getElementById('hb-ntf-cnt');
    if (b) { b.textContent = u > 9 ? '9+' : u; b.style.display = u ? 'inline-block' : 'none'; }
  }

  function pushAlert(id, title, body, url, notify) {
    const seen = getSeen();
    if (seen[id]) return;
    seen[id] = Date.now(); saveSeen(seen);
    feed.unshift({ id, title, body, url: url || './index.html', at: new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' }), read: false });
    saveFeed(); updateBadge();
    if (notify && 'Notification' in window && Notification.permission === 'granted') {
      const opts = { body, icon: './icon.svg', tag: id, data: { url: url || './index.html' } };
      try { swReg?.showNotification ? swReg.showNotification(title, opts) : new Notification(title, opts); } catch (_) {}
    }
  }

  window.hbEnableNotifications = async function () {
    if (!('Notification' in window)) return alert('এই ব্রাউজারে নোটিফিকেশন সাপোর্ট নেই।');
    const p = await Notification.requestPermission();
    if (p === 'granted') {
      if (typeof hbToast === 'function') hbToast('মোবাইল নোটিফিকেশন চালু হয়েছে!', 'success');
      window.hbOpenNotifDrawer();
    }
  };

  window.hbTriggerInstall = async function () {
    if (deferredPrompt) { deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; return; }
    const m = document.getElementById('hb-ntf-modal'), box = document.getElementById('hb-ntf-box');
    box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><strong class="bn" style="color:#006A4E;font-size:15px">📲 HBAYEF অ্যাপ ইনস্টল</strong><button onclick="document.getElementById('hb-ntf-modal').classList.remove('open')" class="btn btn-danger" style="padding:4px 9px;font-size:11px">বন্ধ</button></div>
      <div class="bn" style="font-size:13px;color:#1E293B;line-height:1.7"><b>Android (Chrome):</b> ওপরে ডানপাশের <b>৩ ডট (⋮)</b> → <b>"Install app"</b> বা <b>"Add to Home screen"</b> চাপুন।<br><b>iPhone:</b> নিচের <b>Share (↑)</b> → <b>"Add to Home Screen"</b> চাপুন।</div>`;
    m.classList.add('open');
  };

  window.hbOpenNotifDrawer = function () {
    const m = document.getElementById('hb-ntf-modal'), box = document.getElementById('hb-ntf-box');
    const perm = ('Notification' in window) ? Notification.permission : 'denied';
    box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><strong class="bn" style="color:#006A4E;font-size:15px">🔔 নোটিফিকেশন</strong><button onclick="document.getElementById('hb-ntf-modal').classList.remove('open')" class="btn btn-danger" style="padding:4px 9px;font-size:11px">বন্ধ</button></div>
      ${perm !== 'granted' ? `<button onclick="window.hbEnableNotifications()" class="btn btn-green bn" style="width:100%;margin-bottom:10px">🔔 মোবাইলে অ্যালার্ট চালু করুন</button>` : ''}
      ${feed.length ? feed.map(n => `<a class="hb-ntf-item ${n.read ? '' : 'unread'}" href="${pwaEsc(n.url)}"><strong class="bn" style="font-size:13px;color:#006A4E">${pwaEsc(n.title)}</strong><div class="bn" style="font-size:11.5px;color:#334155;margin-top:2px">${pwaEsc(n.body)}</div></a>`).join('') : '<div class="bn" style="text-align:center;color:#64748B;padding:18px">কোনো নতুন অ্যালার্ট নেই।</div>'}`;
    feed.forEach(x => { x.read = true; }); saveFeed(); updateBadge();
    m.classList.add('open');
  };

  async function lightCheck() {
    if (typeof sb === 'undefined') return;
    if (Array.isArray(window.HB_NOTICES) && window.HB_NOTICES.length) {
      applyCalmTicker(window.HB_NOTICES);
      const top = window.HB_NOTICES[0];
      pushAlert(`ntc-${top.id}`, '📢 নতুন নোটিশ', top.title || 'বিজ্ঞপ্তি প্রকাশিত হয়েছে', './index.html', true);
    }
    try {
      const { data } = await sb.from('elections').select('id,title,status').in('status', ['nomination_open', 'voting_open']).limit(2);
      (data || []).forEach(e => pushAlert(`el-${e.id}-${e.status}`, `🗳️ ${e.title}`, e.status === 'voting_open' ? 'ভোটগ্রহণ চলছে!' : 'মনোনয়ন চলছে!', './election.html', true));
    } catch (_) {}
  }

  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; const b = document.getElementById('hb-inst-btn'); if (b && !isApp()) b.style.display = 'flex'; });
  window.addEventListener('appinstalled', () => { const b = document.getElementById('hb-inst-btn'); if (b) b.style.display = 'none'; });

  injectUnifiedTheme();
  patchNoticeSystem();
  attachUnifiedAdminLogin();
  window.addEventListener('DOMContentLoaded', () => {
    patchNoticeSystem();
    injectDock();
    mountSeasonalAmbience();
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').then(r => { swReg = r; }).catch(() => {});
    setTimeout(lightCheck, 2200);
  });
})();
