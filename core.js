/* HBAYEF Shared Core v40 — Fast Cached Logos, Safe Notice Ticker & Clean Ordered Boot */
const HB_CONFIG = {
  supabaseUrl: 'https://ueztxfsftbrrntbwnoph.supabase.co',
  supabaseKey: 'sb_publishable_id-XUQGYLhboNkyMOlV2dA_4lyEOLkU',
  sessionKey: 'hbayef_member_session_v2',
  orgCacheKey: 'hb_org_cache_v40'
};

const sb = window.supabase.createClient(HB_CONFIG.supabaseUrl, HB_CONFIG.supabaseKey);
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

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

// Instant logo cache hydration (prevents fallback icon flash on reload)
try {
  const cachedOrgs = JSON.parse(localStorage.getItem(HB_CONFIG.orgCacheKey) || 'null');
  if (cachedOrgs && typeof cachedOrgs === 'object') HB_ORG_MAP = cachedOrgs;
} catch (_) {}
window.HB_ORG_MAP = HB_ORG_MAP;

function hbApplyLogos() {
  const mainLogo = HB_ORG_MAP['HBAYEF']?.logo_url;
  if (!mainLogo) return;
  document.querySelectorAll('.hb-dynamic-logo').forEach(img => {
    if (img.src !== mainLogo) img.src = mainLogo;
    img.classList.remove('hidden');
  });
  const fb = $('splash-fallback');
  if (fb) fb.classList.add('hidden');
}

function hbResolveOrgs(des, orgs) {
  const mp = {};
  (orgs || []).forEach(o => { mp[o.org_key] = o; });
  const main = mp.HBAYEF || { org_key: 'HBAYEF', org_name: 'Hridoy Barua Akash Youth & Education Foundation', logo_url: null };
  const wk = [...new Set((des || []).map(d => d.organization).filter(k => k && k !== 'HBAYEF'))];
  return { main, wings: wk.map(k => mp[k] || { org_key: k, org_name: k, logo_url: null }) };
}

function hbToast(msg, type = 'info') {
  let box = $('hb-toast');
  if (!box) {
    box = document.createElement('div');
    box.id = 'hb-toast';
    box.className = 'toast-box hidden';
    document.body.appendChild(box);
  }
  box.textContent = msg;
  box.style.borderColor = type === 'error' ? '#E10600' : type === 'success' ? '#6DD400' : '#1456C2';
  box.style.background = type === 'error' ? '#3B0808' : type === 'success' ? '#0B2E13' : '#071B3E';
  box.classList.remove('hidden');
  clearTimeout(box._t);
  box._t = setTimeout(() => box.classList.add('hidden'), 4200);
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

function getSavedMemberCreds() {
  try { return JSON.parse(localStorage.getItem(HB_CONFIG.sessionKey) || 'null'); }
  catch (_) { return null; }
}
function saveMemberCreds(identifier, password) {
  localStorage.setItem(HB_CONFIG.sessionKey, JSON.stringify({ identifier, password }));
}
function clearMemberCreds() {
  localStorage.removeItem(HB_CONFIG.sessionKey);
}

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

function hbRenderTicker(notices) {
  HB_NOTICES = Array.isArray(notices) ? notices : [];
  window.HB_NOTICES = HB_NOTICES;
  const bar = $('hb-ticker-bar'), track = $('hb-ticker-track');
  if (!bar || !track) return;
  if (!HB_NOTICES.length) { bar.classList.add('hidden'); return; }
  const text = HB_NOTICES.slice(0, 8)
    .map((n, i) => `📌 ${i + 1}. ${(n.title || 'অফিশিয়াল নোটিশ').trim()}`)
    .join('     ✦     ');
  track.textContent = text;
  track.style.animationDuration = `${Math.min(36, Math.max(15, Math.round(text.length * 0.22)))}s`;
  bar.classList.remove('hidden');
}

function hbOpenNoticeModal(index = -1) {
  if (!HB_NOTICES.length) return;
  let mod = $('hb-notice-modal');
  if (!mod) {
    mod = document.createElement('div');
    mod.id = 'hb-notice-modal';
    mod.className = 'modal-backdrop hidden';
    mod.onclick = e => { if (e.target === mod) mod.classList.add('hidden'); };
    mod.innerHTML = `<div class="card-3d" style="max-width:540px;width:100%;background:#FFFFFF;color:#061838">
      <div class="row-between" style="margin-bottom:8px">
        <h3 id="hbn-title" class="bn" style="color:#006A4E;font-size:17px;font-weight:800"></h3>
        <button onclick="$('hb-notice-modal').classList.add('hidden')" class="btn btn-danger" style="padding:4px 10px">✕</button>
      </div>
      <div id="hbn-date" style="font-size:11px;color:#475569;margin-bottom:10px"></div>
      <div id="hbn-body" class="bn" style="font-size:13.5px;color:#0F172A;white-space:pre-line;max-height:66vh;overflow-y:auto"></div>
      <div style="text-align:right;margin-top:14px"><button onclick="$('hb-notice-modal').classList.add('hidden')" class="btn btn-green bn">বন্ধ করুন</button></div>
    </div>`;
    document.body.appendChild(mod);
  }
  const items = (index >= 0 && HB_NOTICES[index]) ? [HB_NOTICES[index]] : HB_NOTICES;
  $('hbn-title').textContent = (index < 0 && HB_NOTICES.length > 1) ? 'সকল অফিশিয়াল নোটিশ' : (items[0].title || 'অফিশিয়াল নোটিশ');
  $('hbn-date').textContent = items[0].created_at ? new Date(items[0].created_at).toLocaleString() : '';
  $('hbn-body').innerHTML = items.map(n => `<div style="margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid #E2E8F0">
    <div style="font-weight:800;color:#006A4E;margin-bottom:5px">${esc(n.title || '')}</div>
    ${n.image_url ? `<a href="${esc(n.image_url)}" target="_blank"><img src="${esc(n.image_url)}" style="width:100%;max-height:68vh;object-fit:contain;border-radius:10px;border:1px solid #CBD5E1;margin-bottom:8px;display:block"></a>` : ''}
    ${n.content ? `<div style="white-space:pre-line;line-height:1.6">${esc(n.content)}</div>` : ''}
  </div>`).join('');
  mod.classList.remove('hidden');
}

async function hbBootCommon() {
  const yr = $('hb-year');
  if (yr) yr.textContent = new Date().getFullYear();
  hbApplyLogos();
  const saved = getSavedMemberCreds();
  const navMemberBtn = $('nav-member-btn');
  if (navMemberBtn && saved) navMemberBtn.textContent = '🪪 My Dashboard';

  try {
    const [oRes, nRes] = await Promise.all([
      sb.from('organization_settings').select('*'),
      sb.from('notices').select('*').order('created_at', { ascending: false })
    ]);
    const fresh = {};
    (oRes.data || []).forEach(o => { fresh[o.org_key] = o; });
    if (Object.keys(fresh).length) {
      HB_ORG_MAP = fresh;
      window.HB_ORG_MAP = fresh;
      try { localStorage.setItem(HB_CONFIG.orgCacheKey, JSON.stringify(fresh)); } catch (_) {}
      hbApplyLogos();
    }
    hbRenderTicker(nRes.data || []);
  } catch (_) {}
}

/* Manifest + Sequential Safe Loader (Only for admin/election/verify — NO duplicate hb-quiz.js!) */
(function () {
  if (!document.querySelector('link[rel="manifest"]')) {
    const l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.json'; document.head.appendChild(l);
  }
  if (window.__HB_EXPLICIT_SCRIPTS) return;
  const queue = ['hb-pwa.js?v=40', 'hb-tv.js?v=40', 'hb-festival-fix.js?v=40'];
  let idx = 0;
  function loadNext() {
    if (idx >= queue.length) return;
    const src = queue[idx++];
    const base = src.split('?')[0];
    if (document.querySelector(`script[src*="${base}"]`)) return loadNext();
    const s = document.createElement('script');
    s.src = src; s.onload = loadNext; s.onerror = loadNext;
    document.head.appendChild(s);
  }
  loadNext();
})();
