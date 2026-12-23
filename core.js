/* HBAYEF Shared Core v50 — Fast Logo Cache, Clean Notices, Secret Admin Login & Shared Quiz (Block 1) */
const HB_CONFIG = {
  supabaseUrl: 'https://ueztxfsftbrrntbwnoph.supabase.co',
  supabaseKey: 'sb_publishable_id-XUQGYLhboNkyMOlV2dA_4lyEOLkU',
  sessionKey: 'hbayef_member_session_v2',
  orgCacheKey: 'hb_org_cache_v50'
};

const sb = window.supabase.createClient(HB_CONFIG.supabaseUrl, HB_CONFIG.supabaseKey);
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));
const hbBn = s => String(s ?? '').replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);

const HB_ORGS = [
  { key: 'HBAYEF', title: 'HBAYEF Foundation', subtitle: 'Hridoy Barua Akash Youth & Education Foundation', bn: 'মূল ফাউন্ডেশন — শিক্ষা, নেতৃত্ব ও তরুণ সমাজের উন্নয়নে নিবেদিত।', tag: 'Main Foundation' },
  { key: 'TALENTOVA', title: 'TALENTOVA', subtitle: 'Talent & Knowledge Wing', bn: 'ন্যাশনাল নলেজ কুইজ, ব্যাটেল অব নলেজ ও সাধারণ জ্ঞান প্রতিযোগিতা।', tag: 'Affiliated Wing' },
  { key: 'GENIUS X', title: 'GENIUS X', subtitle: 'Olympiad & Challenge Wing', bn: 'জিনিয়াস চ্যালেঞ্জ, এলিট জিনিয়াস ও আল্টিমেট জিনিয়াস চ্যালেঞ্জ।', tag: 'Affiliated Wing' },
  { key: 'NB EXCELSTAR PLATFORM', title: 'NB EXCELSTAR PLATFORM', subtitle: 'Merit & Learning Platform', bn: 'কুইজনোভা, নলেজ মাস্টার্স ও ন্যাশনাল মেরিট এক্সামিনেশন।', tag: 'Affiliated Wing' }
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

try {
  const c = JSON.parse(localStorage.getItem(HB_CONFIG.orgCacheKey) || 'null');
  if (c && typeof c === 'object') HB_ORG_MAP = c;
} catch (_) {}
window.HB_ORG_MAP = HB_ORG_MAP;

/* Hide public footer admin links cleanly + register SW + manifest */
(function () {
  if (!document.getElementById('hb-core50-css')) {
    const st = document.createElement('style'); st.id = 'hb-core50-css';
    st.textContent = `a[href*="admin.html"]:not(.hb-allow-adm){display:none!important}`;
    document.head.appendChild(st);
  }
  if (!document.querySelector('link[rel="manifest"]')) {
    const l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.json'; document.head.appendChild(l);
  }
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js?v=50').then(r => r.update()).catch(() => {}));
  }
})();

/* Transparent white-background remover for logos & signatures */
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
  box._t = setTimeout(() => box.classList.add('hidden'), 4000);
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

/* Secret Unified Admin Login inside Member Login Form */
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
        setTimeout(() => { location.href = 'admin.html'; }, 250);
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
  track.style.animationDuration = `${Math.min(38, Math.max(16, Math.round(text.length * 0.24)))}s`;
  bar.classList.remove('hidden');
}

function hbOpenNoticeModal(index = -1) {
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
  const items = (index >= 0 && HB_NOTICES[index]) ? [HB_NOTICES[index]] : HB_NOTICES;
  $('hbn-title').textContent = (index < 0 && HB_NOTICES.length > 1) ? 'সকল অফিশিয়াল নোটিশ' : (items[0].title || 'অফিশিয়াল নোটিশ');
  $('hbn-date').textContent = items[0].created_at ? new Date(items[0].created_at).toLocaleString() : '';
  $('hbn-body').innerHTML = items.map(n => `<div style="margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid rgba(148,163,184,.16)">
    <div style="font-weight:800;color:#F8FAFC;margin-bottom:6px">${esc(n.title || '')}</div>
    ${n.image_url ? `<a href="${esc(n.image_url)}" target="_blank"><img src="${esc(n.image_url)}" style="width:100%;max-height:66vh;object-fit:contain;border-radius:10px;background:#FFF;margin-bottom:8px;display:block"></a>` : ''}
    ${n.content ? `<div style="white-space:pre-line;line-height:1.65;color:#CBD5E1">${esc(n.content)}</div>` : ''}
  </div>`).join('');
  mod.classList.remove('hidden');
}

async function hbBootCommon() {
  const yr = $('hb-year'); if (yr) yr.textContent = new Date().getFullYear();
  hbApplyLogos();
  const saved = getSavedMemberCreds();
  const navMemberBtn = $('nav-member-btn');
  if (navMemberBtn && saved) navMemberBtn.textContent = '🪪 My Dashboard';
  try {
    const [oRes, nRes] = await Promise.all([
      sb.from('organization_settings').select('*'),
      sb.from('notices').select('*').order('created_at', { ascending: false })
    ]);
    const fresh = {}; (oRes.data || []).forEach(o => { fresh[o.org_key] = o; });
    if (Object.keys(fresh).length) {
      HB_ORG_MAP = fresh; window.HB_ORG_MAP = fresh;
      try { localStorage.setItem(HB_CONFIG.orgCacheKey, JSON.stringify(fresh)); } catch (_) {}
      hbApplyLogos();
    }
    hbRenderTicker(nRes.data || []);
  } catch (_) {}
}
/* HBAYEF Shared Daily Quiz Engine (150 Regular / 300 Supreme No-F, Days 1–7 Public Top 3) — Block 2 */
(function () {
  if (window._HBCQ) return;

  const SUPREME_CODES = ['FCC271'];
  const SUPREME_RX = /Founder|Chairman|Vice[\s-]*Chairman|CEO|CFO|Chief Executive|Managing Director|Chief Advisor|Authority Advisor|Central Supreme Board|Supreme Authority|প্রতিষ্ঠাতা|চেয়ারম্যান|চেয়ারম্যান|সুপ্রিম/i;

  function isSupreme(mem, des) {
    if (SUPREME_CODES.includes(String(mem?.member_code || '').toUpperCase())) return true;
    return (des || []).some(d => SUPREME_RX.test(`${d.title_full || ''} ${d.organization || ''}`));
  }

  function grade150(raw) {
    const m = Math.max(0, Math.min(150, Number(raw || 0)));
    const bp = Number((m / 5).toFixed(2));
    const tbl = [[140,'A+','5.00'],[130,'A','4.50'],[120,'A−','4.00'],[110,'B+','3.50'],[100,'B','3.25'],[90,'B−','3.00'],[80,'C+','2.75'],[70,'C','2.50'],[60,'C−','2.00'],[40,'D+','1.50'],[20,'D','1.00'],[5,'D−','0.50'],[0,'F','0.00']];
    const row = tbl.find(r => m >= r[0]) || [0,'F','0.00'];
    return { marks: m, grade: row[1], gpa: row[2], bp };
  }

  function grade300(pts) {
    const p = Math.max(0, Math.min(300, Number(pts || 0)));
    const tbl = [[250,'A+','5.00'],[200,'A','4.50'],[180,'A−','4.00'],[160,'B+','3.50'],[145,'B','3.25'],[130,'B−','3.00'],[115,'C+','2.75'],[100,'C','2.50'],[80,'C−','2.00'],[60,'D+','1.50'],[40,'D','1.00'],[20,'D−','0.50'],[0,'D','0.50']];
    const row = tbl.find(r => p >= r[0]) || [0,'D','0.50'];
    return { pts: p, grade: row[1], gpa: row[2] };
  }

  function dailyMathQ(seed) {
    const a = 11 + (seed * 7) % 33, b = 5 + (seed * 11) % 21, c = 3 + (seed * 5) % 8;
    let q = '', ans = 0;
    if (seed % 3 === 0) { ans = a * c + b; q = `সরল করুন: (${a} × ${c}) + ${b} = কত?`; }
    else if (seed % 3 === 1) { const p = [10,20,25,50][seed % 4], v = (8 + seed % 16) * 20; ans = (v * p) / 100; q = `${v}-এর ${p}% = কত?`; }
    else { const d = 4 + (seed % 7); ans = a + d * 4; q = `ধারাটির পরের সংখ্যা কত? ${a}, ${a + d}, ${a + d * 2}, ${a + d * 3}, ?`; }
    const raw = [ans, ans + 4, Math.max(1, ans - 3), ans + 9], pos = seed % 4;
    return { c: 'গণিত ও যুক্তি', q: hbBn(q), o: raw.map((_, i) => hbBn(raw[(i + 4 - pos) % 4])), a: pos };
  }

  const FALLBACK_BANK = [
    { c:'সাম্প্রতিক', q:'২০২৬ ফিফা ফুটবল বিশ্বকাপ কোন তিনটি দেশে অনুষ্ঠিত হয়?', o:['যুক্তরাষ্ট্র, কানাডা ও মেক্সিকো','ব্রাজিল, আর্জেন্টিনা ও উরুগুয়ে','ফ্রান্স, জার্মানি ও স্পেন','জাপান, কোরিয়া ও অস্ট্রেলিয়া'], a:0 },
    { c:'বাংলা', q:'বাংলা সাহিত্যের প্রথম সার্থক উপন্যাস ‘দুর্গেশনন্দিনী’-এর রচয়িতা কে?', o:['রবীন্দ্রনাথ ঠাকুর','বঙ্কিমচন্দ্র চট্টোপাধ্যায়','শরৎচন্দ্র চট্টোপাধ্যায়','মাইকেল মধুসূদন দত্ত'], a:1 },
    { c:'ইংরেজি', q:'Choose the correct synonym of "Benevolent":', o:['Cruel','Kind','Lazy','Strict'], a:1 },
    { c:'বিজ্ঞান', q:'মানবদেহের সবচেয়ে বড় অঙ্গ (Organ) কোনটি?', o:['হৃৎপিণ্ড','যকৃত','ত্বক','ফুসফুস'], a:2 },
    { c:'ভূগোল', q:'পৃথিবীর বৃহত্তম মহাসাগর কোনটি?', o:['আটলান্টিক','ভারত','প্রশান্ত','আর্কটিক'], a:2 },
    { c:'জাতীয়', q:'বাংলাদেশের প্রথম মেট্রোরেল (MRT-6) কোন দুটি স্থানের মধ্যে চলে?', o:['উত্তরা উত্তর থেকে মতিঝিল','গাজীপুর থেকে সায়েদাবাদ','মিরপুর থেকে নারায়ণগঞ্জ','এয়ারপোর্ট থেকে কমলাপুর'], a:0 },
    { c:'আন্তর্জাতিক', q:'জাতিসংঘের (UN) সদর দপ্তর কোথায় অবস্থিত?', o:['জেনেভা','প্যারিস','নিউইয়র্ক','লন্ডন'], a:2 },
    { c:'সমাজ', q:'আন্তর্জাতিক যুব দিবস (International Youth Day) পালিত হয় কবে?', o:['১২ আগস্ট','২১ ফেব্রুয়ারি','৫ জুন','১০ ডিসেম্বর'], a:0 },
    { c:'বিজ্ঞান', q:'রক্তের কোন গ্রুপকে ‘সর্বজনীন দাতা’ বলা হয়?', o:['AB+','A+','O-','B-'], a:2 },
    { c:'ইংরেজি', q:'Identify the correct spelling:', o:['Accomodation','Accommodation','Acommodation','Accommodetion'], a:1 },
    { c:'জাতীয়', q:'পদ্মা বহুমুখী সেতুর মূল দৈর্ঘ্য কত কিলোমিটার?', o:['৫.১৫ কিমি','৬.১৫ কিমি','৭.২৫ কিমি','৪.৮০ কিমি'], a:1 },
    { c:'সাম্প্রতিক', q:'২০২৮ সালের গ্রীষ্মকালীন অলিম্পিক কোন শহরে অনুষ্ঠিত হবে?', o:['টোকিও','লস অ্যাঞ্জেলেস','প্যারিস','দোহা'], a:1 }
  ];

  if (!document.getElementById('hb-qz50-css')) {
    const st = document.createElement('style'); st.id = 'hb-qz50-css';
    st.textContent = `
      .hqz-card{background:#0D1B30;border:1px solid rgba(148,163,184,.18);border-radius:16px;padding:16px;color:#F1F5F9;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif}
      .hqz-head{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding-bottom:11px;margin-bottom:12px;border-bottom:1px solid rgba(148,163,184,.14)}
      .hqz-pill{background:rgba(21,154,92,.16);color:#6EE7B7;border:1px solid rgba(52,211,153,.32);padding:3px 10px;border-radius:99px;font-size:11px;font-weight:700;white-space:nowrap}
      .hqz-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px}
      .hqz-st{background:#081224;border:1px solid rgba(148,163,184,.14);border-radius:10px;padding:9px 6px;text-align:center}
      .hqz-st b{display:block;font-size:14px;color:#FFFFFF;font-weight:800}.hqz-st small{font-size:10.5px;color:#94A3B8;font-weight:600}
      .hqz-row{display:flex;gap:8px;align-items:stretch}
      .hqz-inp{flex:1;min-width:0;padding:10px 12px;border-radius:10px;border:1px solid rgba(148,163,184,.25);background:#071224;color:#F8FAFC;font-size:13px;font-weight:700;outline:none}
      .hqz-inp:focus{border-color:#1D63DC}
      .hqz-btn{padding:10px 16px;border:none;border-radius:10px;background:linear-gradient(135deg,#226CE8,#154BB0);color:#FFF;font-size:13px;font-weight:700;cursor:pointer;white-space:nowrap}
      .hqz-btn.em{background:linear-gradient(135deg,#19AD68,#138750)}.hqz-btn.gh{background:rgba(255,255,255,.06);border:1px solid rgba(148,163,184,.22)}
      .hqz-done{display:flex;justify-content:space-between;align-items:center;gap:10px;background:rgba(21,154,92,.14);border:1px solid rgba(52,211,153,.32);border-radius:10px;padding:10px 12px;font-size:13px;font-weight:700;color:#A7F3D0}
      .hqz-lb{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;background:#081224;border:1px solid rgba(224,180,76,.28);margin-bottom:7px;font-size:12.5px}
      #hcq-exam-modal,#hcq-cert-modal{position:fixed;inset:0;z-index:9999;background:rgba(3,8,18,.88);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:12px}
      #hcq-exam-modal.open,#hcq-cert-modal.open{display:flex}
      .hqz-q{background:#081224;border:1px solid rgba(148,163,184,.16);border-radius:12px;padding:12px;margin-bottom:9px}
      .hqz-opts{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:8px}@media(max-width:520px){.hqz-opts{grid-template-columns:1fr}}
      .hqz-opt{display:flex;align-items:center;gap:7px;padding:9px 10px;border-radius:9px;border:1px solid rgba(148,163,184,.22);background:#0D1B30;color:#E2E8F0;font-size:12.5px;font-weight:600;cursor:pointer;text-align:left}
      .hqz-opt.sel{border-color:#226CE8;background:rgba(34,108,232,.2);color:#FFF}
      .hqz-opt.ok{border-color:#159A5C;background:rgba(21,154,92,.22);color:#A7F3D0}
      .hqz-opt.bad{border-color:#DC2626;background:rgba(220,38,38,.22);color:#FECACA}
    `;
    document.head.appendChild(st);
  }

  const now = new Date(), prevD = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const C = {
    isSupreme, grade150, grade300,
    qs: [], picks: {}, done: null, board: [], prevBoard: [], loaded: false,
    examOpen: false, strikes: 0, warnShown: false, activeCode: '',
    dateKey: now.toISOString().slice(0, 10),
    monthKey: now.toISOString().slice(0, 7),
    prevMonthKey: `${prevD.getFullYear()}-${String(prevD.getMonth() + 1).padStart(2, '0')}`
  };
  const lsKey = () => `hb_cq_done_${C.dateKey}`;

  function getMem() {
    const hd = window._HUB?.data || window.HB_CURRENT_MEM || null;
    if (hd?.member) return { code: hd.member.member_code || '', name: hd.member.full_name_en || hd.member.full_name_bn || '', sup: isSupreme(hd.member, hd.designations) };
    const sv = getSavedMemberCreds();
    const id = (sv?.identifier && !sv.identifier.includes('@')) ? sv.identifier : (localStorage.getItem('hb_dq_code') || '');
    return { code: id, name: '', sup: SUPREME_CODES.includes(String(id).toUpperCase()) };
  }

  C.loadData = async function (force = false) {
    if (C.loaded && !force) return;
    C.loaded = true;
    const daySeed = Math.floor(Date.now() / 864e5), picked = [];
    try {
      const { data: locked } = await sb.from('portal_daily_quiz_bank').select('*').eq('is_active', true).eq('used_on_date', C.dateKey).limit(5);
      (locked || []).forEach(r => picked.push({ c: r.category || 'সাম্প্রতিক', q: r.question, o: [r.option_a, r.option_b, r.option_c, r.option_d], a: Number(r.correct_idx || 0) }));
      if (picked.length < 4) {
        const { data: fresh } = await sb.from('portal_daily_quiz_bank').select('*').eq('is_active', true).is('used_on_date', null).order('created_at', { ascending: true }).limit(4 - picked.length);
        if (Array.isArray(fresh) && fresh.length) {
          sb.from('portal_daily_quiz_bank').update({ used_on_date: C.dateKey }).in('id', fresh.map(r => r.id)).then(() => {}).catch(() => {});
          fresh.forEach(r => picked.push({ c: r.category || 'সাম্প্রতিক', q: r.question, o: [r.option_a, r.option_b, r.option_c, r.option_d], a: Number(r.correct_idx || 0) }));
        }
      }
    } catch (_) {}
    const [cR, pR] = await Promise.allSettled([
      sb.rpc('get_monthly_daily_quiz_board', { p_month: C.monthKey }),
      sb.rpc('get_monthly_daily_quiz_board', { p_month: C.prevMonthKey })
    ]);
    if (cR.status === 'fulfilled' && Array.isArray(cR.value.data)) C.board = cR.value.data;
    if (pR.status === 'fulfilled' && Array.isArray(pR.value.data)) C.prevBoard = pR.value.data;
    if (picked.length < 5) picked.push(dailyMathQ(daySeed));
    const start = (daySeed * 4) % FALLBACK_BANK.length;
    for (let i = 0; picked.length < 5 && i < FALLBACK_BANK.length; i++) {
      const it = FALLBACK_BANK[(start + i) % FALLBACK_BANK.length];
      if (!picked.some(p => p.q === it.q)) picked.push(it);
    }
    C.qs = picked.slice(0, 5);
    try { const sv = JSON.parse(localStorage.getItem(lsKey()) || 'null'); if (sv) C.done = sv; } catch (_) {}
  };

  function refreshUIs() {
    if ($('hb-cq-home-quiz')) C.renderQuizLauncher('hb-cq-home-quiz', false);
    if ($('hb-cq-home-rank')) C.renderRankCard('hb-cq-home-rank');
    if ($('hb-cq-mem-qcard')) C.renderQuizLauncher('hb-cq-mem-qcard', true);
    if ($('hb-cq-mem-panel-rank')) C.renderRankCard('hb-cq-mem-panel-rank');
    if ($('hb-cq-mem-rank')) C.renderRankCard('hb-cq-mem-rank');
  }

  window.hbCQEnterQuiz = function (inpId) {
    const mem = getMem(), typed = ($(inpId)?.value || mem.code || '').trim().toUpperCase();
    if (typed) { C.activeCode = typed; localStorage.setItem('hb_dq_code', typed); }
    C.examOpen = true; C.warnShown = false; if (!C.done) C.strikes = 0;
    renderExamModal();
  };
  window.hbCQCloseExam = () => { C.examOpen = false; C.warnShown = false; $('hcq-exam-modal')?.classList.remove('open'); };
  window.hbCQDismissWarn = () => { C.warnShown = false; renderExamModal(); };
  window.hbCQPick = (qi, oi) => { if (!C.done) { C.picks[qi] = oi; renderExamModal(); } };

  window.hbCQSubmit = async function (auto = false) {
    if (C.done) return;
    if (!auto && Object.keys(C.picks).length < C.qs.length) return hbToast('৫টি প্রশ্নেরই উত্তর নির্বাচন করুন।', 'error');
    const mem = getMem(), code = (C.activeCode || mem.code || '').trim().toUpperCase();
    let score = 0; C.qs.forEach((q, i) => { if (Number(C.picks[i]) === Number(q.a)) score++; });
    let msg = auto ? 'পৃষ্ঠা পরিবর্তনের কারণে উত্তরগুলো স্বয়ংক্রিয়ভাবে জমা হয়েছে।' : 'অনুশীলন সম্পন্ন! আইডি কোড দিলে মাসিক রেকর্ডে যুক্ত হবে।';
    if (code) {
      try {
        let name = mem.name;
        if (!name) {
          const { data: mr } = await sb.from('members').select('full_name_en,full_name_bn').ilike('member_code', code).maybeSingle();
          if (mr) name = mr.full_name_en || mr.full_name_bn || code;
        }
        const { error } = await sb.from('portal_daily_quiz_attempts').insert({ quiz_date: C.dateKey, member_code: code, member_name: name || code, score, total_q: 5 });
        if (!error) msg = mem.sup ? `✓ ${code}: আজকের +${hbBn(score * 2)} পয়েন্ট (৩০০ স্কেলে) যুক্ত হয়েছে!` : `✓ ${code}: আজকের ${hbBn(score)}/৫ নম্বর যুক্ত হয়েছে (+${(score / 5).toFixed(1)} বোর্ড পয়েন্ট)!`;
        else if (error.code === '23505') msg = `${code} আজকের কুইজ ইতিমধ্যে একবার দিয়েছেন।`;
      } catch (_) {}
    }
    C.done = { score, picks: Object.assign({}, C.picks), msg }; C.warnShown = false;
    try { localStorage.setItem(lsKey(), JSON.stringify(C.done)); } catch (_) {}
    await C.loadData(true); renderExamModal(); refreshUIs();
  };

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden || !C.examOpen || C.done) return;
    C.strikes++;
    if (C.strikes === 1) { C.warnShown = true; renderExamModal(); }
    else if (C.strikes >= 2) window.hbCQSubmit(true);
  });

  function renderExamModal() {
    let m = $('hcq-exam-modal');
    if (!m) { m = document.createElement('div'); m.id = 'hcq-exam-modal'; document.body.appendChild(m); }
    const lts = ['ক','খ','গ','ঘ'], done = C.done, picks = done ? done.picks : C.picks;
    m.innerHTML = `<div style="max-width:560px;width:100%;max-height:92vh;overflow-y:auto;background:#0D1B30;border:1px solid rgba(148,163,184,.24);border-radius:16px;padding:15px;color:#F1F5F9;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif">
      <div class="hqz-head"><div><b style="font-size:15px;color:#FFF">🧠 আজকের কুইজ (৫ প্রশ্ন)</b><div style="font-size:11px;color:#94A3B8">Education, Culture &amp; Competition Committee</div></div>
      <button type="button" onclick="window.hbCQCloseExam()" class="hqz-btn gh" style="padding:6px 12px">বন্ধ</button></div>
      ${C.warnShown ? `<div style="background:rgba(224,180,76,.14);border:1px solid rgba(224,180,76,.45);border-radius:10px;padding:11px;margin-bottom:10px;text-align:center"><b style="color:#FDE68A;font-size:13px">দয়া করে কুইজ চলাকালীন পেজ ছাড়বেন না</b><div style="font-size:11.5px;color:#E2E8F0;margin:4px 0 9px">আরেকবার অন্য ট্যাবে গেলে উত্তরগুলো স্বয়ংক্রিয়ভাবে জমা হবে।</div><button type="button" onclick="window.hbCQDismissWarn()" class="hqz-btn em" style="padding:6px 14px">চালিয়ে যান</button></div>` : ''}
      ${done ? `<div class="hqz-done" style="margin-bottom:10px;display:block"><div>✓ আজকের স্কোর: ${hbBn(done.score)} / ৫</div><div style="font-size:11.5px;font-weight:500;margin-top:3px;color:#E2E8F0">${esc(done.msg)}</div></div>` : ''}
      ${C.qs.map((q, qi) => `<div class="hqz-q"><div style="font-size:13px;font-weight:700;color:#FFF"><span style="color:#34D399">[${esc(q.c)}]</span> ${hbBn(qi + 1)}. ${esc(q.q)}</div><div class="hqz-opts">${q.o.map((opt, oi) => {
        let cls = 'hqz-opt';
        if (done) { if (oi === q.a) cls += ' ok'; else if (Number(picks[qi]) === oi) cls += ' bad'; }
        else if (Number(picks[qi]) === oi) cls += ' sel';
        return `<button type="button" class="${cls}" onclick="window.hbCQPick(${qi},${oi})"><span>${lts[oi]}.</span><span>${esc(opt)}</span></button>`;
      }).join('')}</div></div>`).join('')}
      ${!done ? `<button type="button" class="hqz-btn em" style="width:100%;margin-top:6px" onclick="window.hbCQSubmit(false)">✓ উত্তর সাবমিট করুন</button>` : `<button type="button" class="hqz-btn" style="width:100%;margin-top:6px" onclick="window.hbCQCloseExam()">ঠিক আছে</button>`}
    </div>`;
    m.classList.add('open');
  }

  C.renderQuizLauncher = function (boxId, isProfile) {
    const el = $(boxId); if (!el || !C.qs.length) return;
    const mem = getMem(), myCode = (mem.code || '').toUpperCase();
    const myRow = myCode ? C.board.find(r => String(r.member_code || '').toUpperCase() === myCode) : null;
    const prevWin = (isProfile && myCode) ? C.prevBoard.find(r => String(r.member_code || '').toUpperCase() === myCode && Number(r.rank_no) <= 3) : null;
    const inpId = `hcq-id-${boxId}`;

    let statsHtml = '';
    if (myRow) {
      if (isProfile && mem.sup) {
        const g3 = grade300(Number(myRow.total_marks || 0) * 2);
        statsHtml = `<div class="hqz-stats">
          <div class="hqz-st"><b>${hbBn(g3.pts)} / ৩০০</b><small>সুপ্রিম কুইজ পয়েন্ট</small></div>
          <div class="hqz-st"><b style="color:#6EE7B7">${g3.grade} (${g3.gpa})</b><small>গ্রেড ও জিপিএ</small></div>
          <div class="hqz-st"><b>${hbBn(myRow.days_played || 0)} দিন</b><small>অংশগ্রহণ</small></div>
        </div>`;
      } else {
        const g = grade150(myRow.total_marks);
        statsHtml = `<div class="hqz-stats">
          <div class="hqz-st"><b>${hbBn(myRow.total_marks)} / ১৫০</b><small>চলতি মাসের নম্বর</small></div>
          <div class="hqz-st"><b style="color:#6EE7B7">${g.grade} (${g.gpa})</b><small>গ্রেড ও জিপিএ</small></div>
          <div class="hqz-st"><b style="color:#93C5FD">+${hbBn(g.bp)} / ৩০</b><small>বোর্ড পয়েন্ট</small></div>
        </div>`;
      }
    }

    el.innerHTML = `<div class="hqz-card">
      <div class="hqz-head">
        <div><b style="font-size:15px;color:#FFF">🧠 আজকের কুইজ (${isProfile && mem.sup ? '১০ পয়েন্ট • প্রতি উত্তর ২' : '৫ নম্বর'})</b>
        <div style="font-size:11.5px;color:#94A3B8;margin-top:2px">Education, Culture &amp; Competition Committee</div></div>
        <span class="hqz-pill">${isProfile && mem.sup ? 'মাসিক ৩০০ পয়েন্ট' : 'মাসিক ১৫০ নম্বর'}</span>
      </div>
      ${prevWin ? `<div style="background:rgba(224,180,76,.14);border:1px solid rgba(224,180,76,.42);border-radius:11px;padding:10px 12px;margin-bottom:11px;display:flex;justify-content:space-between;align-items:center;gap:8px">
        <div><div style="font-size:10px;font-weight:800;color:#FDE68A">🏆 TOP-3 CERTIFICATE (${C.prevMonthKey})</div><div style="font-size:12.5px;font-weight:800;color:#FFF">গত মাসে #${hbBn(prevWin.rank_no)} (${prevWin.total_marks}/150)</div></div>
        <button type="button" onclick="window.hbCQCert('${esc(prevWin.member_code)}')" class="hqz-btn em" style="padding:7px 11px;font-size:11.5px">📜 সার্টিফিকেট</button>
      </div>` : ''}
      ${statsHtml}
      ${C.done ? `<div class="hqz-done"><span>✓ আজকের স্কোর: ${hbBn(C.done.score)} / ৫</span><button type="button" onclick="window.hbCQEnterQuiz('${inpId}')" class="hqz-btn" style="padding:6px 12px;font-size:12px">উত্তর দেখুন</button></div>`
        : `<div class="hqz-row"><input id="${inpId}" class="hqz-inp" placeholder="আইডি কোড (FCC271)" value="${esc(mem.code)}" ${isProfile && mem.code ? 'readonly' : ''} /><button type="button" class="hqz-btn em" onclick="window.hbCQEnterQuiz('${inpId}')">কুইজ শুরু করুন</button></div>`}
    </div>`;
  };

  /* Public Top-3 Rank ONLY visible days 1–7 of month for completed previous month */
  C.renderRankCard = function (boxId) {
    const el = $(boxId); if (!el) return;
    if (new Date().getDate() > 7) { el.style.display = 'none'; el.innerHTML = ''; return; }
    const top3 = (C.prevBoard || []).slice(0, 3);
    if (!top3.length) { el.style.display = 'none'; el.innerHTML = ''; return; }
    el.style.display = 'block';
    el.innerHTML = `<div class="hqz-card" style="border-color:rgba(224,180,76,.35)">
      <div class="hqz-head"><div><b style="font-size:14.5px;color:#FDE68A">🏆 গত মাসের কুইজ সেরা ৩</b><div style="font-size:11px;color:#94A3B8">মাসের ৭ তারিখ পর্যন্ত প্রকাশিত থাকবে</div></div><span class="hqz-pill">${C.prevMonthKey}</span></div>
      ${top3.map((r, i) => {
        const g = grade150(r.total_marks);
        return `<div class="hqz-lb"><div><b style="color:#FFF">${['🥇','🥈','🥉'][i]} ${esc(r.full_name_en)}</b> <small style="color:#94A3B8">(${esc(r.member_code)})</small><div style="font-size:11px;color:#6EE7B7;margin-top:2px">${r.total_marks}/150 • Grade ${g.grade} (GPA ${g.gpa}) • +${g.bp} Board Pts</div></div><b style="color:#FDE68A">#${hbBn(r.rank_no)}</b></div>`;
      }).join('')}
    </div>`;
  };

  window.hbCQCert = async function (code) {
    const r = C.prevBoard.find(x => String(x.member_code || '').toUpperCase() === String(code || '').toUpperCase());
    if (!r || Number(r.rank_no) > 3) return hbToast('শুধুমাত্র মাসিক সেরা ৩ জন এই সার্টিফিকেট পাবেন।', 'error');
    const g = grade150(r.total_marks);
    const rk = Number(r.rank_no) === 1 ? '1ST PLACE (CHAMPION)' : (Number(r.rank_no) === 2 ? '2ND PLACE (1ST RUNNER-UP)' : '3RD PLACE (2ND RUNNER-UP)');
    const mLbl = new Date(C.prevMonthKey + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const rawLg = window.HB_ORG_MAP?.HBAYEF?.logo_url || './icon.svg';
    const lg = await window.hbStripWhiteBg(rawLg, 228);
    let m = $('hcq-cert-modal');
    if (!m) { m = document.createElement('div'); m.id = 'hcq-cert-modal'; m.onclick = e => { if (e.target === m) m.classList.remove('open'); }; document.body.appendChild(m); }
    m.innerHTML = `<div style="max-width:620px;width:100%;background:#FFFFFF;border-radius:14px;padding:12px;max-height:92vh;overflow-y:auto">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="color:#061838;font-size:13px">📜 Monthly Quiz Top-3 Certificate</b><div style="display:flex;gap:6px"><button onclick="window.print()" class="btn btn-green" style="padding:5px 11px;font-size:11.5px">🖨️ Print / PDF</button><button onclick="document.getElementById('hcq-cert-modal').classList.remove('open')" class="btn btn-danger" style="padding:5px 10px;font-size:11.5px">Close</button></div></div>
      <div id="doc-sheet" style="background:#FFFDF7;border:6px double #061838;outline:2px solid #D4AF37;outline-offset:-12px;padding:22px 18px;text-align:center;color:#061838;font-family:'Plus Jakarta Sans',Georgia,serif">
        <img src="${esc(lg)}" style="height:52px;object-fit:contain;margin-bottom:6px">
        <div style="font-size:10.5px;font-weight:800;letter-spacing:1.2px;color:#006A4E">HRIDOY BARUA AKASH YOUTH &amp; EDUCATION FOUNDATION (HBAYEF)</div>
        <div style="font-size:12px;font-weight:800;color:#00388C;margin-top:2px">Education, Culture &amp; Competition Committee</div>
        <div style="font-size:23px;font-weight:900;letter-spacing:1.3px;margin:10px 0 4px">CERTIFICATE OF EXCELLENCE</div>
        <div style="display:inline-block;background:#061838;color:#F5DC7B;padding:4px 14px;border-radius:99px;font-size:11px;font-weight:800">${rk} • ${mLbl.toUpperCase()}</div>
        <div style="font-size:12px;color:#475569;margin-top:12px">This prestigious certificate is proudly awarded to</div>
        <div style="font-size:26px;font-weight:900;margin:6px 0 2px;text-transform:uppercase">${esc(r.full_name_en)}</div>
        <div style="font-size:11.5px;font-weight:700;color:#006A4E">ID: ${esc(r.member_code)} • Address: ${esc(r.address || 'Bangladesh')}</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:440px;margin:12px auto">
          <div style="background:#F8FAFC;border:1.5px solid #CBD5E1;border-radius:8px;padding:7px"><div style="font-size:9.5px;color:#64748B;font-weight:700">MARKS</div><div style="font-size:16px;font-weight:900">${g.marks} / 150</div></div>
          <div style="background:#FFFBEB;border:1.5px solid #D4AF37;border-radius:8px;padding:7px"><div style="font-size:9.5px;color:#9A6B16;font-weight:700">GRADE &amp; GPA</div><div style="font-size:16px;font-weight:900">${g.grade} (${g.gpa})</div></div>
          <div style="background:#F0FDF4;border:1.5px solid #006A4E;border-radius:8px;padding:7px"><div style="font-size:9.5px;color:#006A4E;font-weight:700">BOARD PTS</div><div style="font-size:16px;font-weight:900;color:#006A4E">+${g.bp} / 30</div></div>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:18px;padding-top:10px;border-top:1px solid #E2E8F0;font-size:10.5px;color:#475569">
          <div style="text-align:left"><b style="color:#061838">Convener</b><br>Education, Culture &amp; Competition Committee</div>
          <div style="text-align:right"><b style="color:#061838">Hridoy Barua Akash</b><br>Founder, Chairman &amp; CEO, HBAYEF</div>
        </div>
      </div>
    </div>`;
    m.classList.add('open');
  };

  window._HBCQ = C;
})();
