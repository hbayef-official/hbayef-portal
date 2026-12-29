/* HBAYEF Clean Core Engine v84 (Block 1 of 2) */
const HB_CONFIG = {
  supabaseUrl: 'https://ueztxfsftbrrntbwnoph.supabase.co',
  supabaseKey: 'sb_publishable_id-XUQGYLhboNkyMOlV2dA_4lyEOLkU',
  sessionKey: 'hbayef_member_session_v2',
  orgCacheKey: 'hb_org_cache_v84',
  orgTsKey: 'hb_org_ts_v84'
};

const sb = window.supabase.createClient(HB_CONFIG.supabaseUrl, HB_CONFIG.supabaseKey);
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));
const hbBn = s => String(s ?? '').replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
window.hbTodayBD = function () {
  return new Date(Date.now() + 6 * 3600 * 1000).toISOString().slice(0, 10);
};

const HB_ORGS = [
  { key: 'HBAYEF', title: 'HBAYEF Foundation', subtitle: 'Hridoy Barua Akash Youth & Education Foundation', bn: 'মূল ফাউন্ডেশন — শিক্ষা, নেতৃত্ব ও তরুণ সমাজের উন্নয়নে নিবেদিত।', tag: 'Main Foundation' },
  { key: 'TALENTOVA', title: 'TALENTOVA', subtitle: 'Talent & Knowledge Wing', bn: 'ন্যাশনাল নলেজ কুইজ, ব্যাটেল অব নলেজ ও সাধারণ জ্ঞান প্রতিযোগিতা।', tag: 'Affiliated Wing' },
  { key: 'GENIUS X', title: 'GENIUS X', subtitle: 'Olympiad & Challenge Wing', bn: 'জিনিয়াস চ্যালেঞ্জ, এলিট জিনিয়াস ও আল্টিমেট জিনিয়াস চ্যালেঞ্জ।', tag: 'Affiliated Wing' },
  { key: 'NB EXCELSTAR PLATFORM', title: 'NB EXCELSTAR PLATFORM', subtitle: 'Merit & Learning Platform', bn: 'কুইজনোভা, নলেজ মাস্টার্স ও ন্যাশনাল মেরিট এক্সামিনেশন।', tag: 'Affiliated Wing' }
];

const HB_COMMITTEES = [
  { key: 'education', bn: 'শিক্ষা, সংস্কৃতি ও প্রতিযোগিতা বিষয়ক কমিটি', en: 'Education, Culture & Competition Committee' },
  { key: 'blood', bn: 'স্বেচ্ছায় রক্তদান ও মানবিক সহায়তা কমিটি', en: 'Voluntary Blood Donation & Humanitarian Committee' },
  { key: 'environment', bn: 'পরিবেশ সুরক্ষা ও বৃক্ষরোপণ কমিটি', en: 'Environment Protection & Tree Plantation Committee' },
  { key: 'street_children', bn: 'পথশিশু সহায়তা ও শীতবস্ত্র বিতরণ কমিটি', en: 'Street Children Support & Winter Clothing Committee' },
  { key: 'health', bn: 'স্বাস্থ্যসেবা ও সচেতনতা কমিটি', en: 'Healthcare & Awareness Committee' },
  { key: 'skill', bn: 'যুব দক্ষতা উন্নয়ন ও ক্যারিয়ার কমিটি', en: 'Youth Skill Development & Career Committee' },
  { key: 'debate_sports', bn: 'যুব নেতৃত্ব, বিতর্ক ও ক্রীড়া উন্নয়ন কমিটি', en: 'Youth Leadership, Debate & Sports Development Committee' }
];

const BD_DIVISIONS = {
  "Dhaka": ["Dhaka","Faridpur","Gazipur","Gopalganj","Kishoreganj","Madaripur","Manikganj","Munshiganj","Narayanganj","Narsingdi","Rajbari","Shariatpur","Tangail"],
  "Chattogram": ["Bandarban","Brahmanbaria","Chandpur","Chattogram","Cox's Bazar","Cumilla","Feni","Khagrachhari","Lakshmipur","Noakhali","Rangamati"],
  "Rajshahi": ["Bogura","Chapainawabganj","Joypurhat","Naogaon","Natore","Pabna","Rajshahi","Sirajganj"],
  "Khulna": ["Bagerhat","Chuadanga","Jashore","Jhenaidah","Khulna","Kushtia","Magura","Meherpur","Narail","Satkhira"],
  "Barishal": ["Barguna","Barishal","Bhola","Jhalokati","Patuakhali","Pirojpur"],
  "Sylhet": ["Habiganj","Moulvibazar","Sunamganj","Sylhet"],
  "Rangpur": ["Dinajpur","Gaibandha","Kurigram","Lalmonirhat","Nilphamari","Panchagarh","Rangpur","Thakurgaon"],
  "Mymensingh": ["Jamalpur","Mymensingh","Netrokona","Sherpur"]
};

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
let HB_NOTICES = [];
let HB_ORG_MAP = {};

// Auto-clean obsolete cache keys while preserving member login session & last quiz ID
(function () {
  try {
    ['hb_org_cache_v70', 'hb_org_ts_v70', 'hb_home_snap_v1', 'hb_pwa_done'].forEach(k => localStorage.removeItem(k));
    const cutoff = new Date(Date.now() + 6 * 3600 * 1000 - 7 * 864e5).toISOString().slice(0, 10);
    Object.keys(localStorage).forEach(k => {
      if (k.startsWith('hb_hq_done_')) {
        const dt = k.slice(11);
        if (/^\d{4}-\d{2}-\d{2}$/.test(dt) && dt < cutoff) localStorage.removeItem(k);
      }
    });
    const c = JSON.parse(localStorage.getItem(HB_CONFIG.orgCacheKey) || 'null');
    if (c && typeof c === 'object') HB_ORG_MAP = c;
  } catch (_) {}

  if (!document.getElementById('hb-core84-css')) {
    const st = document.createElement('style'); st.id = 'hb-core84-css';
    st.textContent = `
      footer a[href="admin.html"]:not(.hb-allow-adm),footer a[href="./admin.html"]:not(.hb-allow-adm){display:none!important}
      #hb-pwa-slim-bar{width:100%;box-sizing:border-box;background:#061838;border-bottom:2px solid #D4AF37;padding:5px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif;color:#F8FAFC;font-size:11.5px;font-weight:700;z-index:40}
      #hb-pwa-slim-bar .hb-psb-acts{display:flex;align-items:center;gap:6px;flex-shrink:0}
      #hb-pwa-slim-bar .hb-psb-btn{background:#006A4E;color:#FFF;border:1px solid #D4AF37;border-radius:99px;padding:4px 10px;font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap;line-height:1.2}
      #hb-pwa-slim-bar .hb-psb-x{background:transparent;color:#CBD5E1;border:none;font-size:15px;font-weight:800;cursor:pointer;padding:0 4px;line-height:1}
    `;
    document.head.appendChild(st);
  }
  if (!document.querySelector('link[rel="manifest"]')) {
    const l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.json'; document.head.appendChild(l);
  }
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () =>
      navigator.serviceWorker.register('./sw.js?v=84').then(r => r.update()).catch(() => {})
    );
  }
})();
window.HB_ORG_MAP = HB_ORG_MAP;
window.HB_COMMITTEES = HB_COMMITTEES;

const _hbBgCache = {};
window.hbStripWhiteBg = function (src, thresh = 232) {
  if (!src) return Promise.resolve('');
  if (_hbBgCache[src]) return Promise.resolve(_hbBgCache[src]);
  return new Promise(resolve => {
    const img = new Image(); img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = Math.min(img.naturalWidth || 300, 420);
        const h = Math.round((img.naturalHeight || 300) * (w / (img.naturalWidth || 300)));
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0, w, h);
        const id = ctx.getImageData(0, 0, w, h), d = id.data;
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i], g = d[i + 1], b = d[i + 2];
          if (r >= thresh && g >= thresh && b >= thresh) d[i + 3] = 0;
          else if (r >= thresh - 26 && g >= thresh - 26 && b >= thresh - 26) {
            d[i + 3] = Math.round(d[i + 3] * Math.max(0, (thresh - (r + g + b) / 3) / 26));
          }
        }
        ctx.putImageData(id, 0, 0);
        const out = c.toDataURL('image/png'); _hbBgCache[src] = out; resolve(out);
      } catch (_) { resolve(src); }
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });
};

function hbApplyLogos() {
  const mainLogo = HB_ORG_MAP['HBAYEF']?.logo_url;
  if (!mainLogo) return;
  document.querySelectorAll('.hb-dynamic-logo').forEach(img => {
    if (img.src !== mainLogo) img.src = mainLogo;
    img.classList.remove('hidden');
  });
  $('splash-fallback')?.classList.add('hidden');
}

function hbResolveOrgs(des, orgs) {
  const mp = {}; (orgs || []).forEach(o => { mp[o.org_key] = o; });
  const main = mp.HBAYEF || { org_key: 'HBAYEF', org_name: 'Hridoy Barua Akash Youth & Education Foundation', logo_url: null };
  const wk = [...new Set((des || []).map(d => d.organization).filter(k => k && k !== 'HBAYEF'))];
  return { main, wings: wk.map(k => mp[k] || { org_key: k, org_name: k, logo_url: null }) };
}

function hbToast(msg, type = 'info') {
  let box = $('hb-toast');
  if (!box) { box = document.createElement('div'); box.id = 'hb-toast'; box.className = 'toast-box hidden'; document.body.appendChild(box); }
  box.textContent = msg;
  box.style.borderColor = type === 'error' ? '#DC2626' : type === 'success' ? '#159A5C' : '#1D63DC';
  box.style.background = type === 'error' ? '#2A0D12' : type === 'success' ? '#09261A' : '#0D1B30';
  box.classList.remove('hidden');
  clearTimeout(box._t);
  box._t = setTimeout(() => box.classList.add('hidden'), 3800);
}

async function hbUpload(bucket, file, prefix) {
  const ext = (file.name.split('.').pop() || 'png').toLowerCase();
  const path = `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}.${ext}`;
  const { error } = await sb.storage.from(bucket).upload(path, file, { upsert: false });
  if (error) throw error;
  return sb.storage.from(bucket).getPublicUrl(path).data.publicUrl;
}

function hbStatusBadge(status) {
  const m = { Active: 'badge-green', Pending: 'badge-gold', Suspended: 'badge-red', Former: 'badge-blue', Inactive: 'badge-blue' };
  return m[status] || 'badge-blue';
}

function getSavedMemberCreds() { try { return JSON.parse(localStorage.getItem(HB_CONFIG.sessionKey) || 'null'); } catch (_) { return null; } }
function saveMemberCreds(identifier, password) { localStorage.setItem(HB_CONFIG.sessionKey, JSON.stringify({ identifier, password })); }
function clearMemberCreds() { localStorage.removeItem(HB_CONFIG.sessionKey); }
/* HBAYEF Clean Core Engine v84 — Auth, Notices, Fast Boot & Global App Install Bar (Block 2 of 2) */
async function hbMemberLogin(identifier, password) {
  let code = identifier.trim();
  if (code.includes('@')) {
    const { data: resolved } = await sb.rpc('resolve_member_code_by_email', { p_email: code });
    if (resolved) code = resolved;
  }
  const { data, error } = await sb.rpc('member_login', { p_member_code: code, p_password: password });
  if (error) throw error;
  if (!data?.success) return { success: false, error: data?.error || 'লগইন তথ্য সঠিক নয়।' };
  const { data: panels } = await sb.rpc('get_member_assigned_panels', { p_member_id: data.member.id });
  data.assigned_panels = panels || [];
  saveMemberCreds(identifier.trim(), password);
  return data;
}

async function hbLogActivity(actorName, actorCode, actorRole, panelId, actionType, details) {
  try {
    await sb.rpc('log_portal_activity', {
      p_actor_name: actorName, p_actor_code: actorCode || '',
      p_actor_role: actorRole, p_panel_id: panelId || 'MASTER',
      p_action_type: actionType, p_details: details || ''
    });
  } catch (_) {}
}

/* Secret Admin Login inside Member Login Form */
(function () {
  if (!location.pathname.toLowerCase().includes('member')) return;
  document.addEventListener('submit', async function (e) {
    const form = e.target;
    if (!form || form.id !== 'login-form' || window.__hbSkipAdmLogin) return;
    const id = ($('lg-id')?.value || '').trim(), pw = $('lg-pass')?.value || '';
    if (!id.includes('@') || !pw) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const btn = form.querySelector('button[type="submit"],button'), oldTxt = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = 'যাচাই করা হচ্ছে...'; }
    try {
      const { data, error } = await sb.auth.signInWithPassword({ email: id, password: pw });
      if (!error && data?.session) {
        hbToast('অ্যাডমিন ভেরিফায়েড! প্রবেশ হচ্ছে...', 'success');
        setTimeout(() => { location.href = 'admin.html'; }, 220);
        return;
      }
    } catch (_) {}
    if (btn) { btn.disabled = false; btn.textContent = oldTxt; }
    window.__hbSkipAdmLogin = true;
    try { form.requestSubmit(); } finally { setTimeout(() => { window.__hbSkipAdmLogin = false; }, 400); }
  }, true);
})();

function hbRenderTicker(notices) {
  HB_NOTICES = Array.isArray(notices) ? notices : [];
  window.HB_NOTICES = HB_NOTICES;
  const bar = $('hb-ticker-bar'), track = $('hb-ticker-track');
  if (!bar || !track) return;
  if (!HB_NOTICES.length) { bar.classList.add('hidden'); return; }
  const text = HB_NOTICES.slice(0, 8)
    .map((n, i) => `${hbBn(i + 1)}. ${(n.title || 'অফিশিয়াল নোটিশ').trim()}`)
    .join('     •     ');
  track.textContent = text;
  track.style.animationDuration = `${Math.min(36, Math.max(16, Math.round(text.length * 0.24)))}s`;
  bar.classList.remove('hidden');
}

async function hbOpenNoticeModal(index = -1) {
  if (!HB_NOTICES.length) return;
  let mod = $('hb-notice-modal');
  if (!mod) {
    mod = document.createElement('div');
    mod.id = 'hb-notice-modal'; mod.className = 'modal-backdrop hidden';
    mod.onclick = e => { if (e.target === mod) mod.classList.add('hidden'); };
    mod.innerHTML = `<div class="card-3d" style="max-width:560px;width:100%;background:#0D1B30;border:1px solid rgba(148,163,184,.25)">
      <div class="row-between" style="margin-bottom:10px">
        <h3 id="hbn-title" class="bn" style="color:#34D399;font-size:16.5px;font-weight:800"></h3>
        <button onclick="$('hb-notice-modal').classList.add('hidden')" class="btn btn-ghost" style="padding:4px 10px">✕</button>
      </div>
      <div id="hbn-date" style="font-size:11px;color:#94A3B8;margin-bottom:10px"></div>
      <div id="hbn-body" class="bn" style="font-size:13.5px;color:#E2E8F0;max-height:68vh;overflow-y:auto"></div>
      <div style="text-align:right;margin-top:14px"><button onclick="$('hb-notice-modal').classList.add('hidden')" class="btn btn-royal bn">বন্ধ করুন</button></div>
    </div>`;
    document.body.appendChild(mod);
  }
  mod.classList.remove('hidden');
  if (!HB_NOTICES[0]._full) {
    $('hbn-body').innerHTML = '<div style="text-align:center;color:#94A3B8;padding:18px">নোটিশ লোড হচ্ছে...</div>';
    try {
      const { data } = await sb.from('notices').select('id,title,content,image_url,created_at').order('created_at', { ascending: false }).limit(8);
      if (data?.length) { HB_NOTICES = data.map(x => ({ ...x, _full: true })); window.HB_NOTICES = HB_NOTICES; }
    } catch (_) {}
  }
  const items = (index >= 0 && HB_NOTICES[index]) ? [HB_NOTICES[index]] : HB_NOTICES;
  $('hbn-title').textContent = (index < 0 && HB_NOTICES.length > 1) ? 'সকল অফিশিয়াল নোটিশ' : (items[0].title || 'অফিশিয়াল নোটিশ');
  $('hbn-date').textContent = items[0].created_at ? new Date(items[0].created_at).toLocaleString() : '';
  $('hbn-body').innerHTML = items.map(n => `<div style="margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid rgba(148,163,184,.16)">
    <div style="font-weight:800;color:#F8FAFC;margin-bottom:6px">${esc(n.title || '')}</div>
    ${n.image_url ? `<a href="${esc(n.image_url)}" target="_blank"><img src="${esc(n.image_url)}" loading="lazy" style="width:100%;max-height:66vh;object-fit:contain;border-radius:10px;background:#FFF;margin-bottom:8px;display:block"></a>` : ''}
    ${n.content ? `<div style="white-space:pre-line;line-height:1.65;color:#CBD5E1">${esc(n.content)}</div>` : ''}
  </div>`).join('');
}

async function hbBootCommon() {
  const yr = $('hb-year'); if (yr) yr.textContent = window.hbTodayBD().slice(0, 4);
  hbApplyLogos();
  const saved = getSavedMemberCreds();
  const navMemberBtn = $('nav-member-btn');
  if (navMemberBtn && saved) navMemberBtn.textContent = '🪪 My Dashboard';

  const isAdm = location.pathname.toLowerCase().includes('admin');
  const lastTs = Number(localStorage.getItem(HB_CONFIG.orgTsKey) || 0);
  const needOrg = isAdm || !Object.keys(HB_ORG_MAP).length || (Date.now() - lastTs > 900000);
  const needTicker = !!$('hb-ticker-bar');

  const jobs = [];
  if (needOrg) {
    jobs.push(sb.from('organization_settings').select('org_key,org_name,logo_url').then(r => {
      const fresh = {}; (r.data || []).forEach(o => { fresh[o.org_key] = o; });
      if (Object.keys(fresh).length) {
        HB_ORG_MAP = fresh; window.HB_ORG_MAP = fresh;
        try { localStorage.setItem(HB_CONFIG.orgCacheKey, JSON.stringify(fresh)); localStorage.setItem(HB_CONFIG.orgTsKey, String(Date.now())); } catch (_) {}
        hbApplyLogos();
        window.dispatchEvent(new Event('hb:orgs-updated'));
      }
    }));
  }
  if (needTicker) {
    jobs.push(sb.from('notices').select('id,title,created_at').order('created_at', { ascending: false }).limit(8).then(r => hbRenderTicker(r.data || [])));
  }
  if (jobs.length) await Promise.allSettled(jobs);
}

/* Global PWA App Install Controller (Navbar pill on Home, slim top bar on inner pages) */
(function () {
  let deferredPrompt = null;
  let installedNow = false;
  const PWA_FLAG = 'hb_pwa_done_v84';

  const isStandalone = () =>
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;

  const isAdminPage = () => {
    const p = location.pathname.toLowerCase();
    return p.includes('admin') || p.includes('exam-admin');
  };

  const isHomePage = () => {
    const p = location.pathname.toLowerCase();
    return !p.includes('verify') && !p.includes('election') && !p.includes('member') && !isAdminPage();
  };

  const shouldShow = () => {
    if (isAdminPage() || isStandalone() || installedNow) return false;
    try { if (!deferredPrompt && localStorage.getItem(PWA_FLAG) === '1') return false; } catch (_) {}
    return true;
  };

  function showInstallHelp() {
    let m = $('hb-pwa-guide');
    if (!m) {
      m = document.createElement('div');
      m.id = 'hb-pwa-guide';
      m.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(3,10,24,.84);display:flex;align-items:center;justify-content:center;padding:14px';
      m.onclick = e => { if (e.target === m) m.style.display = 'none'; };
      document.body.appendChild(m);
    }
    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
    const isInApp = /FBAN|FBAV|Messenger|Instagram/i.test(navigator.userAgent);
    m.style.display = 'flex';
    m.innerHTML = `<div style="width:100%;max-width:400px;background:#FFF;color:#061838;border-radius:15px;padding:16px;font-family:'Hind Siliguri',sans-serif;box-shadow:0 12px 30px rgba(0,0,0,.32)">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <b style="font-size:15px;color:#006A4E">📲 HBAYEF অ্যাপ ডাউনলোড করুন</b>
        <button type="button" onclick="document.getElementById('hb-pwa-guide').style.display='none'" style="background:#D91E36;color:#FFF;border:none;border-radius:6px;padding:3px 9px;font-size:12px;font-weight:800;cursor:pointer">বন্ধ</button>
      </div>
      <div style="font-size:13px;line-height:1.72;color:#1E293B">
        ${isIOS
          ? '১. নিচের <b>Share (⬆️)</b> বাটনে চাপুন।<br>২. <b>“Add to Home Screen”</b> সিলেক্ট করে <b>Add</b> চাপুন।'
          : (isInApp ? '১. আগে ওপরের <b>⋮</b> মেনু থেকে <b>“Open in Chrome”</b> দিন।<br>' : '১. ') + 'ব্রাউজারের ওপরে ডানপাশে <b>⋮ (তিন ডট)</b> চাপুন।<br>' + (isInApp ? '২. ' : '২. ') + '<b>“Install app”</b> অথবা <b>“Add to Home screen”</b> নির্বাচন করুন।'}
      </div>
      <button type="button" onclick="document.getElementById('hb-pwa-guide').style.display='none'" style="width:100%;margin-top:12px;padding:9px;border:none;border-radius:9px;background:#006A4E;color:#FFF;font-size:13px;font-weight:800;cursor:pointer">বুঝেছি</button>
    </div>`;
  }

  function mountSlimBarIfNeeded() {
    if (isHomePage() || $('hg-pwa-nav-btn') || !shouldShow()) {
      $('hb-pwa-slim-bar')?.remove();
      return;
    }
    try { if (sessionStorage.getItem('hb_pwa_bar_x') === '1') return; } catch (_) {}
    if ($('hb-pwa-slim-bar')) return;
    const bar = document.createElement('div');
    bar.id = 'hb-pwa-slim-bar';
    bar.innerHTML = `<span>📲 সহজে প্রবেশের জন্য HBAYEF অ্যাপ রাখুন</span>
      <div class="hb-psb-acts">
        <button type="button" class="hb-psb-btn hb-pwa-btn" onclick="window.hbTriggerAppInstall()">ডাউনলোড অ্যাপস</button>
        <button type="button" class="hb-psb-x" title="আপাতত বন্ধ করুন" onclick="try{sessionStorage.setItem('hb_pwa_bar_x','1')}catch(_){};document.getElementById('hb-pwa-slim-bar')?.remove()">×</button>
      </div>`;
    const hdr = document.querySelector('header.site-header');
    if (hdr && hdr.parentNode) hdr.parentNode.insertBefore(bar, hdr.nextSibling);
    else document.body.insertBefore(bar, document.body.firstChild);
  }

  window.hbIsAppInstalled = isStandalone;
  window.hbSyncPwaUI = function () {
    const show = shouldShow();
    const navBtn = $('hg-pwa-nav-btn');
    if (navBtn) navBtn.style.display = show ? 'inline-flex' : 'none';
    if (!show) $('hb-pwa-slim-bar')?.remove();
    else mountSlimBarIfNeeded();
  };

  window.hbTriggerAppInstall = async function () {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      try {
        const choice = await deferredPrompt.userChoice;
        if (choice?.outcome === 'accepted') {
          deferredPrompt = null;
          installedNow = true;
          try { localStorage.setItem(PWA_FLAG, '1'); } catch (_) {}
          window.hbSyncPwaUI();
        }
      } catch (_) {}
    } else {
      showInstallHelp();
    }
  };

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredPrompt = e;
    installedNow = false;
    try { localStorage.removeItem(PWA_FLAG); } catch (_) {}
    window.hbSyncPwaUI();
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    installedNow = true;
    try { localStorage.setItem(PWA_FLAG, '1'); } catch (_) {}
    window.hbSyncPwaUI();
    hbToast('HBAYEF অ্যাপ সফলভাবে ইনস্টল হয়েছে!', 'success');
  });

  window.addEventListener('DOMContentLoaded', () => window.hbSyncPwaUI());
})();

/* Safe lightweight fallback if quiz module is not loaded on a page */
if (!window._HBCQ) {
  window._HBCQ = { loadData: async () => {}, renderRankCard: () => {}, renderQuizLauncher: () => {} };
}
