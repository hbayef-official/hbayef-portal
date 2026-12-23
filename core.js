/* HBAYEF Shared Core — Supabase, Persistent Member Session, Logos, Notice Ticker & Helpers */
const HB_CONFIG = {
  supabaseUrl: 'https://ueztxfsftbrrntbwnoph.supabase.co',
  supabaseKey: 'sb_publishable_id-XUQGYLhboNkyMOlV2dA_4lyEOLkU',
  sessionKey: 'hbayef_member_session_v2'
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

/* Persistent Member Session (Email OR Member ID Code + Password) */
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

/* Shared Logo & Medium-Speed Right-to-Left Scrolling Notice Ticker */
function hbRenderTicker(notices) {
  HB_NOTICES = notices || [];
  const bar = $('hb-ticker-bar'), track = $('hb-ticker-track');
  if (!bar || !track) return;
  if (!HB_NOTICES.length) { bar.classList.add('hidden'); return; }
  const text = HB_NOTICES
    .map((n, i) => `【${i + 1}. ${n.title}】 ${n.content.replace(/\s+/g, ' ').trim()}`)
    .join('     ✦     ');
  track.textContent = text;
  const sec = Math.min(46, Math.max(16, Math.round(text.length / 7.5)));
  track.style.animationDuration = `${sec}s`;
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
    mod.innerHTML = `<div class="card-3d" style="max-width:540px;width:100%;background:#071B3E">
      <div class="row-between" style="margin-bottom:8px">
        <h3 id="hbn-title" class="bn" style="color:#6DD400;font-size:18px;font-weight:800"></h3>
        <button onclick="$('hb-notice-modal').classList.add('hidden')" class="btn btn-ghost" style="padding:4px 10px">✕</button>
      </div>
      <div id="hbn-date" style="font-size:11px;color:#94A3B8;margin-bottom:12px"></div>
      <div id="hbn-body" class="bn" style="font-size:14px;color:#F1F5F9;white-space:pre-line;max-height:60vh;overflow-y:auto"></div>
      <div style="text-align:right;margin-top:16px"><button onclick="$('hb-notice-modal').classList.add('hidden')" class="btn btn-green bn">বন্ধ করুন</button></div>
    </div>`;
    document.body.appendChild(mod);
  }
  const n = index >= 0 ? HB_NOTICES[index] : HB_NOTICES[0];
  $('hbn-title').textContent = (index < 0 && HB_NOTICES.length > 1) ? 'সকল অফিশিয়াল নোটিশ (All Notices)' : n.title;
  $('hbn-date').textContent = new Date(n.created_at).toLocaleString();
  $('hbn-body').textContent = (index < 0 && HB_NOTICES.length > 1)
    ? HB_NOTICES.map((x, i) => `${i + 1}. ${x.title}\n${x.content}`).join('\n\n────────────────────\n\n')
    : n.content;
  mod.classList.remove('hidden');
}

async function hbBootCommon() {
  const yr = $('hb-year');
  if (yr) yr.textContent = new Date().getFullYear();

  const saved = getSavedMemberCreds();
  const navMemberBtn = $('nav-member-btn');
  if (navMemberBtn && saved) navMemberBtn.textContent = '🪪 My Dashboard';

  try {
    const [oRes, nRes] = await Promise.all([
      sb.from('organization_settings').select('*'),
      sb.from('notices').select('*').order('created_at', { ascending: false })
    ]);
    HB_ORG_MAP = {};
    (oRes.data || []).forEach(o => { HB_ORG_MAP[o.org_key] = o; });
    const mainLogo = HB_ORG_MAP['HBAYEF']?.logo_url;
    if (mainLogo) {
      document.querySelectorAll('.hb-dynamic-logo').forEach(img => {
        img.src = mainLogo;
        img.classList.remove('hidden');
      });
      const fb = $('splash-fallback');
      if (fb) fb.classList.add('hidden');
    }
    hbRenderTicker(nRes.data || []);
  } catch (_) {}
}
/* Auto-Inject PWA Manifest & Live Notification Engine */
(function () {
  if (!document.querySelector('link[rel="manifest"]')) {
    const l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.json'; document.head.appendChild(l);
  }
  const s = document.createElement('script'); s.src = 'hb-pwa.js?v=20'; document.head.appendChild(s);
(function(){var s=document.createElement('script');s.src='hb-tv.js?v=22';document.head.appendChild(s);})();
(function(){var s=document.createElement('script');s.src='hb-quiz.js?v=24';document.head.appendChild(s);})();
(function(){var s=document.createElement('script');s.src='hb-festival-fix.js?v=1';document.head.appendChild(s);})();
})();
