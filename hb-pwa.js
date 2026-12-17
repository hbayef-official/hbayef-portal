/* HBAYEF Foundation OS — PWA Install & Live Mobile Notification Engine (hb-pwa.js) */
(function () {
  if (window.__HB_PWA_LOADED) return;
  window.__HB_PWA_LOADED = true;

  const SEEN_KEY = 'hb_ntf_seen_v1';
  const FEED_KEY = 'hb_ntf_feed_v1';
  let deferredPrompt = null;
  let swReg = null;
  let feed = [];
  try { feed = JSON.parse(localStorage.getItem(FEED_KEY) || '[]'); } catch (_) { feed = []; }

  function getSeen() {
    try { return JSON.parse(localStorage.getItem(SEEN_KEY) || '{}'); } catch (_) { return {}; }
  }
  function saveSeen(obj) {
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(obj)); } catch (_) {}
  }
  function saveFeed() {
    try { localStorage.setItem(FEED_KEY, JSON.stringify(feed.slice(0, 35))); } catch (_) {}
  }
  function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }
  function getLogo() {
    const map = window.HB_ORG_MAP || {};
    const hb = map.HBAYEF || {};
    return hb.logo_url || './icon.svg';
  }
  function pwaEsc(s) {
    return String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function injectUI() {
    if (document.getElementById('hb-pwa-dock')) return;
    const st = document.createElement('style');
    st.textContent = `
      #hb-pwa-dock{position:fixed;right:14px;bottom:16px;z-index:9990;display:flex;flex-direction:column;align-items:flex-end;gap:9px;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif}
      .hb-fab{display:flex;align-items:center;gap:7px;padding:10px 14px;border-radius:999px;border:1.5px solid rgba(109,212,0,.65);background:linear-gradient(135deg,#061838,#00388C);color:#FFF;font-size:12.5px;font-weight:800;cursor:pointer;box-shadow:0 8px 24px rgba(2,12,34,.55)}
      .hb-fab.green{background:linear-gradient(135deg,#2E6B00,#4FA300);border-color:#6DD400}
      .hb-fab-badge{background:#E10600;color:#FFF;border-radius:999px;padding:1px 7px;font-size:11px;font-weight:900}
      #hb-ntf-modal{position:fixed;inset:0;z-index:9999;background:rgba(2,8,23,.82);display:none;align-items:center;justify-content:center;padding:14px}
      #hb-ntf-modal.open{display:flex}
      .hb-ntf-card{width:100%;max-width:460px;max-height:82vh;overflow-y:auto;background:#071836;border:1.5px solid rgba(109,212,0,.45);border-radius:16px;padding:16px;color:#FFF;box-shadow:0 16px 40px rgba(0,0,0,.6)}
      .hb-ntf-item{display:block;text-decoration:none;color:#FFF;padding:10px 12px;border-radius:11px;background:rgba(3,12,28,.8);border:1px solid rgba(255,255,255,.12);margin-bottom:8px}
      .hb-ntf-item.unread{border-left:4px solid #6DD400;background:rgba(0,56,140,.35)}
      @media print{#hb-pwa-dock,#hb-ntf-modal{display:none!important}}
    `;
    document.head.appendChild(st);

    const dock = document.createElement('div');
    dock.id = 'hb-pwa-dock';
    dock.innerHTML = `
      <button id="hb-ntf-btn" class="hb-fab" onclick="window.hbOpenNotifDrawer()">
        🔔 <span class="bn">নোটিফিকেশন</span> <span id="hb-ntf-cnt" class="hb-fab-badge" style="display:none">0</span>
      </button>
      <button id="hb-inst-btn" class="hb-fab green" style="${isStandalone() ? 'display:none' : ''}" onclick="window.hbTriggerInstall()">
        📲 <span class="bn">অ্যাপ ডাউনলোড</span>
      </button>`;
    document.body.appendChild(dock);

    const modal = document.createElement('div');
    modal.id = 'hb-ntf-modal';
    modal.onclick = e => { if (e.target === modal) modal.classList.remove('open'); };
    modal.innerHTML = `<div class="hb-ntf-card" id="hb-ntf-box"></div>`;
    document.body.appendChild(modal);
    updateBadge();
  }

  function updateBadge() {
    const unread = feed.filter(x => !x.read).length;
    const b = document.getElementById('hb-ntf-cnt');
    if (b) { b.textContent = unread > 9 ? '9+' : unread; b.style.display = unread ? 'inline-block' : 'none'; }
  }

  async function fireSystemNotif(title, body, url, tag) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const opts = { body, icon: getLogo(), badge: './icon.svg', tag: tag || ('hb-' + Date.now()), data: { url: url || './index.html' }, vibrate: [180, 80, 180] };
    try {
      if (swReg && swReg.showNotification) await swReg.showNotification(title, opts);
      else new Notification(title, opts);
    } catch (_) {}
  }

  function pushAlert(id, title, body, url, silentSystem) {
    const seen = getSeen();
    if (seen[id]) return;
    seen[id] = Date.now();
    saveSeen(seen);
    feed.unshift({ id, title, body, url: url || './index.html', at: new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' }), read: false });
    saveFeed();
    updateBadge();
    if (!silentSystem) fireSystemNotif(title, body, url, id);
  }

  window.hbEnableNotifications = async function () {
    if (!('Notification' in window)) return alert('আপনার ব্রাউজারে নোটিফিকেশন সাপোর্ট নেই।');
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      await fireSystemNotif('HBAYEF Foundation OS', 'মোবাইল নোটিফিকেশন সফলভাবে চালু হয়েছে! সব আপডেট এখন সময়মতো পাবেন।', './index.html', 'hb-welcome');
      if (typeof hbToast === 'function') hbToast('মোবাইল নোটিফিকেশন চালু হয়েছে!', 'success');
      window.hbOpenNotifDrawer();
    } else {
      if (typeof hbToast === 'function') hbToast('ব্রাউজার সেটিংস থেকে Notification Allow করুন।', 'error');
    }
  };

  window.hbTriggerInstall = async function () {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const res = await deferredPrompt.userChoice;
      deferredPrompt = null;
      if (res && res.outcome === 'accepted') {
        const b = document.getElementById('hb-inst-btn');
        if (b) b.style.display = 'none';
        if (typeof hbToast === 'function') hbToast('HBAYEF অ্যাপ ইনস্টল হচ্ছে!', 'success');
      }
      return;
    }
    const modal = document.getElementById('hb-ntf-modal'), box = document.getElementById('hb-ntf-box');
    if (!modal || !box) return;
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <strong class="bn" style="font-size:16px;color:#6DD400">📲 HBAYEF অ্যাপ ইনস্টল গাইড</strong>
        <button onclick="document.getElementById('hb-ntf-modal').classList.remove('open')" class="btn btn-danger" style="padding:5px 10px;font-size:11px">বন্ধ</button>
      </div>
      <div class="bn" style="font-size:13px;color:#E2E8F0;line-height:1.7">
        <p><b>Android (Chrome):</b> ওপরে ডানপাশের <b>৩ ডট (⋮)</b> মেনুতে চাপ দিন → <b>"Install app"</b> বা <b>"Add to Home screen"</b> সিলেক্ট করুন।</p>
        <p style="margin-top:8px"><b>iPhone (Safari):</b> নিচের <b>Share (↑)</b> বাটনে চাপ দিন → <b>"Add to Home Screen"</b> সিলেক্ট করুন।</p>
        <p style="margin-top:8px;color:#A6F456">একবার ইনস্টল করলে একদম মোবাইল অ্যাপের মতোই আইকন ও ফুল-স্ক্রিনে চলবে!</p>
      </div>`;
    modal.classList.add('open');
  };
  window.hbOpenNotifDrawer = function () {
    const modal = document.getElementById('hb-ntf-modal'), box = document.getElementById('hb-ntf-box');
    if (!modal || !box) return;
    const perm = ('Notification' in window) ? Notification.permission : 'denied';
    const items = feed.length
      ? feed.map(n => `<a class="hb-ntf-item ${n.read ? '' : 'unread'}" href="${pwaEsc(n.url)}">
          <div style="display:flex;justify-content:space-between;gap:8px"><strong class="bn" style="font-size:13px;color:#6DD400">${pwaEsc(n.title)}</strong><span style="font-size:10.5px;color:#94A3B8">${pwaEsc(n.at || '')}</span></div>
          <div class="bn" style="font-size:12px;color:#CBD5E1;margin-top:3px">${pwaEsc(n.body)}</div>
        </a>`).join('')
      : '<div class="bn" style="text-align:center;color:#94A3B8;padding:22px 8px">এখনো কোনো নতুন নোটিফিকেশন নেই।</div>';

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <strong class="bn" style="font-size:16px;color:#6DD400">🔔 HBAYEF নোটিফিকেশন সেন্টার</strong>
        <button onclick="document.getElementById('hb-ntf-modal').classList.remove('open')" class="btn btn-danger" style="padding:5px 10px;font-size:11px">বন্ধ</button>
      </div>
      ${perm !== 'granted' ? `<button onclick="window.hbEnableNotifications()" class="btn btn-green bn" style="width:100%;margin-bottom:10px;padding:10px">🔔 মোবাইলে লাইভ অ্যালার্ট চালু করুন</button>` : '<div class="bn" style="font-size:11.5px;color:#A6F456;margin-bottom:10px">✅ আপনার মোবাইলে লাইভ নোটিফিকেশন চালু আছে।</div>'}
      <div>${items}</div>
      ${feed.length ? `<button onclick="window.hbClearNotifs()" class="btn btn-ghost bn" style="width:100%;margin-top:8px;font-size:12px">সব পঠিত চিহ্নিত করুন</button>` : ''}`;

    feed.forEach(x => { x.read = true; });
    saveFeed();
    updateBadge();
    modal.classList.add('open');
  };

  window.hbClearNotifs = function () {
    feed = [];
    saveFeed();
    updateBadge();
    document.getElementById('hb-ntf-modal')?.classList.remove('open');
  };

  async function scanAllUpdates() {
    if (typeof sb === 'undefined') return;
    const isAdminPage = location.pathname.includes('admin');
    const todayKey = new Date().toISOString().slice(0, 10);
    const todayMD = todayKey.slice(5, 10);

    // 1. Public Notices (সবার জন্য)
    try {
      const { data: nts } = await sb.from('notices').select('id,title,content,created_at').order('created_at', { ascending: false }).limit(5);
      (nts || []).forEach((n, idx) => pushAlert(`ntc-${n.id}`, '📢 নতুন অফিশিয়াল নোটিশ', n.title || 'নতুন বিজ্ঞপ্তি প্রকাশিত হয়েছে', './index.html', idx > 0));
    } catch (_) {}

    // 2. Active Elections (সবার জন্য)
    try {
      const { data: res } = await sb.rpc('get_public_elections_bundle');
      const els = res?.elections || [];
      els.filter(e => ['nomination_open', 'voting_open', 'published'].includes(String(e.status || '').toLowerCase())).slice(0, 3).forEach(e => {
        const stTxt = e.status === 'voting_open' ? 'ভোটগ্রহণ এখন চলছে!' : (e.status === 'nomination_open' ? 'মনোনয়ন জমা চলছে!' : 'ফলাফল প্রকাশিত হয়েছে!');
        pushAlert(`el-${e.id}-${e.status}`, `🗳️ ${e.title || 'HBAYEF নির্বাচন'}`, stTxt, './election.html', false);
      });
    } catch (_) {}

    // 3. Admin Alerts (জন্মদিন + পেন্ডিং ছুটি + CEO ইনবক্স)
    if (isAdminPage) {
      try {
        const { data: mems } = await sb.from('members').select('id,full_name_bn,full_name_en,dob,status').neq('status', 'Former');
        (mems || []).filter(m => m.dob && String(m.dob).slice(5, 10) === todayMD).forEach(b => {
          pushAlert(`adm-bday-${b.id}-${todayKey}`, '🎂 আজকের জন্মদিন অ্যালার্ট!', `${b.full_name_bn || b.full_name_en}-এর জন্মদিনের পোস্টার ডাউনলোড ও শেয়ার করুন।`, './admin.html', false);
        });
        const { data: lvs } = await sb.from('member_leave_requests').select('id,leave_type,status').in('status', ['pending_hr', 'hr_approved']).limit(5);
        (lvs || []).forEach(l => pushAlert(`adm-lv-${l.id}-${l.status}`, '📅 নতুন ছুটির আবেদন', `${l.leave_type || 'Leave'} (${l.status}) অনুমোদনের অপেক্ষায়।`, './admin.html', false));
        const { data: ibs } = await sb.from('ceo_confidential_inbox').select('id,subject').eq('is_read', false).limit(5);
        (ibs || []).forEach(i => pushAlert(`adm-ib-${i.id}`, '🔒 CEO গোপন ইনবক্স', `নতুন বার্তা: ${i.subject || 'Confidential'}`, './admin.html', false));
      } catch (_) {}
    }

    // 4. Logged-in Member Alerts (নিজের জন্মদিন, ছুটি, CEO উত্তর, ডকুমেন্ট)
    try {
      const sv = typeof getSavedMemberCreds === 'function' ? getSavedMemberCreds() : null;
      if (sv?.identifier && sv?.password) {
        const { data: b } = await sb.rpc('get_member_hub_bundle', { p_identifier: sv.identifier, p_password: sv.password });
        if (b && b.success !== false) {
          const dob = b.my_points?.dob || '';
          if (dob && String(dob).slice(5, 10) === todayMD) {
            pushAlert(`my-bday-${todayKey}`, '🎂 শুভ জন্মদিন!', 'HBAYEF পরিবারের পক্ষ থেকে আপনাকে জন্মদিনের আন্তরিক শুভেচ্ছা! আপনার জন্মদিন কার্ড ডাউনলোড করুন।', './member.html', false);
          }
          (b.leaves || []).filter(l => l.status !== 'pending_hr').slice(0, 3).forEach(l => {
            pushAlert(`my-lv-${l.id}-${l.status}`, '📅 ছুটির আপডেট', `আপনার ${l.leave_type || 'ছুটির'} স্ট্যাটাস: ${l.status}`, './member.html', false);
          });
          (b.ceo_inbox || []).filter(m => m.ceo_reply).slice(0, 3).forEach(m => {
            pushAlert(`my-ib-${m.id}`, '🔒 CEO উত্তর দিয়েছেন', `বিষয়: ${m.subject || ''}`, './member.html', false);
          });
          (b.documents || []).slice(0, 3).forEach(d => {
            pushAlert(`my-doc-${d.serial_no}`, '📜 নতুন অফিশিয়াল ডকুমেন্ট', `${d.title || 'Document'} (${d.serial_no}) ইস্যু হয়েছে।`, `./verify.html?code=${encodeURIComponent(d.serial_no)}`, false);
          });
        }
      }
    } catch (_) {}
  }

  function startRealtime() {
    if (typeof sb === 'undefined' || typeof sb.channel !== 'function') return;
    try {
      sb.channel('hb-live-alerts')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notices' }, p => {
          const n = p.new || {};
          pushAlert(`rt-ntc-${n.id}`, '📢 নতুন অফিশিয়াল নোটিশ', n.title || 'নতুন বিজ্ঞপ্তি এসেছে!', './index.html', false);
        })
        .on('postgres_changes', { event: '*', schema: 'public', table: 'elections' }, p => {
          const e = p.new || {};
          if (['nomination_open', 'voting_open', 'published'].includes(String(e.status || '').toLowerCase())) {
            pushAlert(`rt-el-${e.id}-${e.status}`, `🗳️ ${e.title || 'HBAYEF নির্বাচন'}`, `নতুন আপডেট: ${e.status}`, './election.html', false);
          }
        })
        .subscribe();
    } catch (_) {}
  }

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredPrompt = e;
    const b = document.getElementById('hb-inst-btn');
    if (b && !isStandalone()) b.style.display = 'flex';
  });

  window.addEventListener('appinstalled', () => {
    const b = document.getElementById('hb-inst-btn');
    if (b) b.style.display = 'none';
  });

  window.addEventListener('DOMContentLoaded', async () => {
    injectUI();
    if ('serviceWorker' in navigator) {
      try { swReg = await navigator.serviceWorker.register('./sw.js'); } catch (_) {}
    }
    setTimeout(() => { scanAllUpdates(); startRealtime(); }, 1800);
    setInterval(scanAllUpdates, 120000);
  });
})();
