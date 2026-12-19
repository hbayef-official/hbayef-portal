/* HBAYEF Foundation OS — Ultra-Fast Notice Fix, PWA Install & Light Notification Engine (hb-pwa.js) */
(function () {
  if (window.__HB_PWA_V2) return;
  window.__HB_PWA_V2 = true;

  const SEEN_KEY = 'hb_ntf_seen_v2';
  const FEED_KEY = 'hb_ntf_feed_v2';
  let deferredPrompt = null, swReg = null, feed = [];
  try { feed = JSON.parse(localStorage.getItem(FEED_KEY) || '[]'); } catch (_) { feed = []; }

  const pwaEsc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const isApp = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const getSeen = () => { try { return JSON.parse(localStorage.getItem(SEEN_KEY) || '{}'); } catch (_) { return {}; } };
  const saveSeen = o => { try { localStorage.setItem(SEEN_KEY, JSON.stringify(o)); } catch (_) {} };
  const saveFeed = () => { try { localStorage.setItem(FEED_KEY, JSON.stringify(feed.slice(0, 20))); } catch (_) {} };

  /* 1. CALM, READABLE NOTICE TICKER + IMAGE NOTICE MODAL FIX */
  function applyCalmTicker(list) {
    const arr = Array.isArray(list) ? list : (window.HB_NOTICES || []);
    window.HB_NOTICES = arr;
    const bar = document.getElementById('hb-ticker-bar');
    const track = document.getElementById('hb-ticker-track');
    if (!bar || !track || !arr.length) return;
    // শুধু নোটিশের শিরোনাম দেখাবে — পুরো বডি না, তাই আর রকেট স্পিডে ছুটবে না
    const text = arr.slice(0, 6).map((n, i) => `📌 ${i + 1}. ${n.title || 'অফিশিয়াল নোটিশ'}`).join('     ✦     ');
    track.textContent = text;
    const sec = Math.max(28, Math.round(text.length * 0.38));
    track.style.animationDuration = `${sec}s`;
    bar.classList.remove('hidden');
  }

  function patchNoticeSystem() {
    window.hbRenderTicker = applyCalmTicker;
    const origModal = window.hbOpenNoticeModal;
    window.hbOpenNoticeModal = function (idx = -1) {
      if (typeof origModal === 'function') origModal(idx);
      const list = window.HB_NOTICES || [];
      const body = document.getElementById('hbn-body');
      if (!body || !list.length) return;
      const items = idx >= 0 && list[idx] ? [list[idx]] : list.slice(0, 8);
      body.innerHTML = items.map(n => `
        <div style="margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid rgba(255,255,255,.12)">
          <div style="font-weight:800;color:#6DD400;font-size:14px;margin-bottom:4px">${pwaEsc(n.title || '')}</div>
          ${n.image_url ? `<a href="${pwaEsc(n.image_url)}" target="_blank"><img src="${pwaEsc(n.image_url)}" style="width:100%;max-height:360px;object-fit:contain;border-radius:8px;background:#FFF;margin:6px 0"></a>` : ''}
          ${n.content ? `<div style="font-size:12.5px;color:#E2E8F0;white-space:pre-line;line-height:1.6">${pwaEsc(n.content)}</div>` : ''}
        </div>`).join('');
    };
    if (Array.isArray(window.HB_NOTICES) && window.HB_NOTICES.length) applyCalmTicker(window.HB_NOTICES);
  }

  /* 2. COMPACT FLOATING APP + NOTIFICATION DOCK (NEVER BLOCKS POPUPS) */
  function injectUI() {
    if (document.getElementById('hb-pwa-dock')) return;
    const st = document.createElement('style');
    st.textContent = `
      .ticker-track:hover,.ticker-track:active{animation-play-state:paused!important}
      #hb-pwa-dock{position:fixed;right:12px;bottom:14px;z-index:35;display:flex;gap:7px;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif}
      .hb-fab{display:flex;align-items:center;gap:5px;padding:8px 12px;border-radius:999px;border:1.5px solid rgba(109,212,0,.6);background:rgba(6,24,56,.94);color:#FFF;font-size:11.5px;font-weight:800;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.45)}
      .hb-fab.green{background:#3A7D00;border-color:#6DD400}
      .hb-fab-badge{background:#E10600;color:#FFF;border-radius:999px;padding:0 6px;font-size:10.5px;font-weight:900}
      #hb-ntf-modal{position:fixed;inset:0;z-index:9999;background:rgba(2,8,23,.82);display:none;align-items:center;justify-content:center;padding:14px}
      #hb-ntf-modal.open{display:flex}
      .hb-ntf-card{width:100%;max-width:440px;max-height:80vh;overflow-y:auto;background:#071836;border:1.5px solid rgba(109,212,0,.45);border-radius:16px;padding:15px;color:#FFF}
      .hb-ntf-item{display:block;text-decoration:none;color:#FFF;padding:9px 11px;border-radius:10px;background:rgba(3,12,28,.8);border:1px solid rgba(255,255,255,.1);margin-bottom:7px}
      .hb-ntf-item.unread{border-left:4px solid #6DD400}
      @media print{#hb-pwa-dock,#hb-ntf-modal{display:none!important}}`;
    document.head.appendChild(st);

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
    box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><strong class="bn" style="color:#6DD400">📲 HBAYEF অ্যাপ ইনস্টল</strong><button onclick="document.getElementById('hb-ntf-modal').classList.remove('open')" class="btn btn-danger" style="padding:4px 9px;font-size:11px">বন্ধ</button></div>
      <div class="bn" style="font-size:13px;color:#E2E8F0;line-height:1.7"><b>Android (Chrome):</b> ওপরে ডানপাশের <b>৩ ডট (⋮)</b> → <b>"Install app"</b> বা <b>"Add to Home screen"</b> চাপুন।<br><b>iPhone:</b> নিচের <b>Share (↑)</b> → <b>"Add to Home Screen"</b> চাপুন।</div>`;
    m.classList.add('open');
  };

  window.hbOpenNotifDrawer = function () {
    const m = document.getElementById('hb-ntf-modal'), box = document.getElementById('hb-ntf-box');
    const perm = ('Notification' in window) ? Notification.permission : 'denied';
    box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><strong class="bn" style="color:#6DD400">🔔 নোটিফিকেশন</strong><button onclick="document.getElementById('hb-ntf-modal').classList.remove('open')" class="btn btn-danger" style="padding:4px 9px;font-size:11px">বন্ধ</button></div>
      ${perm !== 'granted' ? `<button onclick="window.hbEnableNotifications()" class="btn btn-green bn" style="width:100%;margin-bottom:10px">🔔 মোবাইলে অ্যালার্ট চালু করুন</button>` : ''}
      ${feed.length ? feed.map(n => `<a class="hb-ntf-item ${n.read ? '' : 'unread'}" href="${pwaEsc(n.url)}"><strong class="bn" style="font-size:12.5px;color:#6DD400">${pwaEsc(n.title)}</strong><div class="bn" style="font-size:11.5px;color:#CBD5E1;margin-top:2px">${pwaEsc(n.body)}</div></a>`).join('') : '<div class="bn" style="text-align:center;color:#94A3B8;padding:18px">কোনো নতুন অ্যালার্ট নেই।</div>'}`;
    feed.forEach(x => { x.read = true; }); saveFeed(); updateBadge();
    m.classList.add('open');
  };

  /* 3. SINGLE LIGHTWEIGHT CHECK (NO LAG, NO CONTINUOUS POLLING) */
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

  patchNoticeSystem();
  window.addEventListener('DOMContentLoaded', () => {
    patchNoticeSystem();
    injectUI();
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').then(r => { swReg = r; }).catch(() => {});
    setTimeout(lightCheck, 2500);
  });
})();
