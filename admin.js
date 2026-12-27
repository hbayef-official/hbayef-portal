/* HBAYEF Master Admin Engine v74 — Members, 7 Committees, Panels & Clean Light UI (Block 1 of 2) */
const A_MAIN_ORGS = ['HBAYEF', 'TALENTOVA', 'GENIUS X', 'NB EXCELSTAR PLATFORM'];
const A_COMM_ORGS = [
  'শিক্ষা, সংস্কৃতি ও প্রতিযোগিতা বিষয়ক কমিটি',
  'স্বেচ্ছায় রক্তদান ও মানবিক সহায়তা কমিটি',
  'পরিবেশ সুরক্ষা ও বৃক্ষরোপণ কমিটি',
  'পথশিশু সহায়তা ও শীতবস্ত্র বিতরণ কমিটি',
  'স্বাস্থ্যসেবা ও সচেতনতা কমিটি',
  'যুব দক্ষতা উন্নয়ন ও ক্যারিয়ার কমিটি',
  'যুব নেতৃত্ব, বিতর্ক ও ক্রীড়া উন্নয়ন কমিটি'
];
const A_ORGS = [...A_MAIN_ORGS, ...A_COMM_ORGS];
const A_STATS = ['Pending', 'Active', 'Inactive', 'Suspended', 'Former'];

let A_MEMS = [], A_DES = {}, A_PANELS = [], A_ROLES = [], A_ORGLIST = [], A_LOGS = [], A_VAULT_SIGS = [];
let A_SIG = { signature_url: null, signer_title: 'Founder Chairman & CEO', signature_pin: '2027' };

function showAdmView(id) {
  ['a-load', 'a-login', 'a-dash'].forEach(v => $(v)?.classList.toggle('hidden', v !== id));
  $('adm-logout-btn')?.classList.toggle('hidden', id !== 'a-dash');
}

function swAdmTab(t) {
  const allTabs = ['mem', 'pts', 'doc', 'el', 'hr', 'pan', 'set', 'log'];
  const ghostTabs = ['pan', 'set', 'log'];
  allTabs.forEach(x => {
    $('ap-' + x)?.classList.toggle('hidden', x !== t);
    const b = $('at-' + x);
    if (b) b.className = 'btn bn ' + (x === t ? 'btn-green' : (ghostTabs.includes(x) ? 'btn-ghost' : 'btn-royal'));
  });
  if (t === 'pts' && typeof mountPointsSheet === 'function') mountPointsSheet();
  if (t === 'doc' && typeof mountDocGenerator === 'function') mountDocGenerator();
  if (t === 'hr' && typeof mountHrTeamHub === 'function') mountHrTeamHub();
  if (t === 'el' && $('ap-el') && !$('ap-el').dataset.mounted) {
    $('ap-el').dataset.mounted = '1';
    if (typeof mountElectionDesk === 'function') mountElectionDesk('ap-el', { mode: 'master' });
  }
}

async function verifyMasterAccess() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session?.user) { showAdmView('a-login'); return false; }
  const { data: ok, error } = await sb.rpc('is_master_admin');
  if (error || !ok) {
    await sb.auth.signOut();
    hbToast('শুধুমাত্র মাস্টার অ্যাডমিন প্রবেশ করতে পারবেন।', 'error');
    showAdmView('a-login');
    return false;
  }
  showAdmView('a-dash');
  await loadAllAdminData();
  return true;
}

if ($('adm-login-form')) $('adm-login-form').onsubmit = async e => {
  e.preventDefault();
  const btn = $('al-btn'); btn.disabled = true; btn.textContent = 'Checking...';
  try {
    const { error } = await sb.auth.signInWithPassword({ email: $('al-email').value.trim(), password: $('al-pass').value });
    if (error) throw error;
    $('al-email').value = ''; $('al-pass').value = '';
    if (await verifyMasterAccess()) hbToast('মাস্টার অ্যাডমিন আনলক হয়েছে!', 'success');
  } catch (err) { hbToast('লগইন ব্যর্থ: ' + err.message, 'error'); }
  finally { btn.disabled = false; btn.textContent = 'Unlock Foundation OS'; }
};

async function adminLogout() { await sb.auth.signOut(); showAdmView('a-login'); hbToast('লগআউট সম্পন্ন।'); }

async function loadAllAdminData() {
  const [mR, dR, nR, oR, sR, pR, rR, lR, vR] = await Promise.all([
    sb.from('members').select('*').order('created_at', { ascending: false }),
    sb.from('member_designations').select('*').order('slot_number'),
    sb.from('notices').select('id,title,content,created_at').order('created_at', { ascending: false }).limit(25),
    sb.from('organization_settings').select('*'),
    sb.from('admin_settings').select('*').eq('id', 1).single(),
    sb.from('portal_panels').select('*').order('created_at'),
    sb.from('member_panel_roles').select('*').eq('is_active', true),
    sb.from('portal_activity_logs').select('*').order('created_at', { ascending: false }).limit(45),
    sb.from('portal_signatures').select('*').order('id')
  ]);
  A_MEMS = mR.data || []; A_DES = {};
  (dR.data || []).forEach(x => { (A_DES[x.member_id] = A_DES[x.member_id] || []).push(x); });
  A_ORGLIST = oR.data || []; if (sR.data) A_SIG = sR.data;
  A_PANELS = pR.data || []; A_ROLES = rR.data || []; A_LOGS = lR.data || []; A_VAULT_SIGS = vR.data || [];

  renderMembers(); renderPanelsOverview();
  if (typeof renderNotices === 'function') renderNotices(nR.data || []);
  if (typeof renderLogos === 'function') renderLogos();
  if (typeof renderSigPreview === 'function') renderSigPreview();
  if (typeof renderLogs === 'function') renderLogs();
  if (typeof renderVaultSignatures === 'function') renderVaultSignatures();
}

function getMemberRoles(mid) { return A_ROLES.filter(r => r.member_id === mid); }

async function admToggleSupreme(mid, val) {
  const { error } = await sb.from('members').update({ is_supreme_authority: !!val }).eq('id', mid);
  if (error) return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  const m = A_MEMS.find(x => String(x.id) === String(mid));
  if (m) m.is_supreme_authority = !!val;
  hbToast(val ? 'সুপ্রিম অথরিটি চালু হয়েছে (পয়েন্টমুক্ত)।' : 'স্বাভাবিক মেম্বার (পয়েন্ট চালু)।', 'success');
  renderMembers();
}

function renderMembers() {
  const grid = $('m-grid'); if (!grid) return;
  const q = ($('m-search')?.value || '').toLowerCase(), st = $('m-filter')?.value || 'ALL';
  const list = A_MEMS.filter(m => (st === 'ALL' || m.status === st) &&
    (!q || [m.full_name_en, m.full_name_bn, m.member_code, m.email, m.district].some(v => (v || '').toLowerCase().includes(q))));

  grid.innerHTML = list.length ? list.map(m => {
    const chips = getMemberRoles(m.id).map(r => {
      const p = A_PANELS.find(x => x.id === r.panel_id);
      return `<span class="badge badge-blue" style="font-size:10px">${esc(p ? p.name : r.panel_id)} (${r.role_level === 'moderator' ? 'Mod' : 'Sub-Mod'})</span>`;
    }).join(' ');
    const sup = m.is_supreme_authority === true;
    const desCount = (A_DES[m.id] || []).length;
    return `<div class="card-3d" style="display:flex;gap:12px;align-items:flex-start">
      <div style="width:66px;height:80px;border-radius:11px;border:2px solid #006A4E;background:#E2E8F0;overflow:hidden;flex-shrink:0">
        ${m.photo_url ? `<img src="${esc(m.photo_url)}" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:top center">` : ''}
      </div>
      <div style="flex:1;min-width:0">
        <div class="row-between" style="gap:6px"><b style="font-size:14px;color:#061838;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(m.full_name_en)}</b><span class="badge ${hbStatusBadge(m.status)}">${esc(m.status)}</span></div>
        <div class="bn" style="font-size:12.5px;font-weight:700;color:#006A4E">${esc(m.full_name_bn || '')}</div>
        <div style="font-size:11.5px;color:#334155;margin-top:2px">ID: <b style="color:#00388C;font-family:monospace">${esc(m.member_code || 'Unassigned')}</b> • ${esc(m.blood_group || '')} • ${esc(m.district || '')} • পদবী: ${desCount}টি</div>
        ${chips ? `<div style="margin-top:5px;display:flex;flex-wrap:wrap;gap:4px">${chips}</div>` : ''}
        <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px;align-items:center">
          <button onclick="openEditModal('${m.id}')" class="btn btn-green" style="padding:5px 11px;font-size:11.5px">Approve / Edit &amp; Panel</button>
          <button onclick="admToggleSupreme('${m.id}',${!sup})" class="btn ${sup ? 'btn-royal' : 'btn-ghost'} bn" style="padding:5px 10px;font-size:11px">${sup ? '🛡️ সুপ্রিম (পয়েন্টমুক্ত)' : 'স্বাভাবিক (পয়েন্ট চালু)'}</button>
        </div>
      </div>
    </div>`;
  }).join('') : '<div class="card-3d bn" style="grid-column:1/-1;text-align:center;color:#64748B">কোনো মেম্বার পাওয়া যায়নি।</div>';
}
/* HBAYEF Master Admin Engine v74 — Edit Modal with 7 Committees & Panels (Block 2 of 2) */
function admBuildOrgOpts(selectedVal) {
  const inStd = !selectedVal || A_ORGS.includes(selectedVal);
  return `
    ${!inStd ? `<option value="${esc(selectedVal)}" selected>${esc(selectedVal)}</option>` : ''}
    <optgroup label="মূল ও অঙ্গসংগঠন">
      ${A_MAIN_ORGS.map(o => `<option value="${esc(o)}" ${selectedVal === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}
    </optgroup>
    <optgroup label="৭টি বিশেষায়িত কমিটি">
      ${A_COMM_ORGS.map(o => `<option value="${esc(o)}" ${selectedVal === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}
    </optgroup>`;
}

function admShrinkMemberPhoto(file) {
  return new Promise(res => {
    const im = new Image();
    im.onload = () => {
      const sc = Math.min(1, 520 / (im.width || 520)), c = document.createElement('canvas');
      c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      c.toBlob(b => res(b ? new File([b], 'member.jpg', { type: 'image/jpeg' }) : file), 'image/jpeg', 0.82);
    };
    im.onerror = () => res(file);
    im.src = URL.createObjectURL(file);
  });
}

function openEditModal(mid) {
  const m = A_MEMS.find(x => x.id === mid); if (!m) return;
  const ex = A_DES[mid] || [];
  let slots = '';
  for (let i = 1; i <= 6; i++) {
    const s = ex.find(d => d.slot_number === i) || {};
    slots += `<div style="display:grid;grid-template-columns:1.25fr 1.35fr 0.85fr auto;gap:6px;align-items:center;padding:8px;border-radius:10px;background:#F8FAFC;border:1px solid #CBD5E1">
      <select id="so-${i}" class="inp bn" style="padding:6px;font-size:11.5px">${admBuildOrgOpts(s.organization || 'HBAYEF')}</select>
      <input id="st-${i}" value="${esc(s.title_full || '')}" placeholder="Slot ${i} পদবী (Title)" class="inp" style="padding:6px;font-size:12px" />
      <input id="ss-${i}" value="${esc(s.short_code || '')}" placeholder="Short Code" class="inp" style="padding:6px;font-size:12px" />
      <label style="font-size:11px;font-weight:800;color:#006A4E;display:flex;align-items:center;gap:4px;white-space:nowrap"><input id="sp-${i}" type="checkbox" ${s.is_primary ? 'checked' : ''} style="accent-color:#006A4E" />Primary</label>
    </div>`;
  }

  const mod = $('edit-modal');
  mod.innerHTML = `<div class="card-3d stack" style="max-width:780px;width:100%;margin:auto;background:#FFFFFF;color:#061838;max-height:92vh;overflow-y:auto">
    <div class="row-between">
      <h2 style="font-size:18px;font-weight:800;color:#061838">Member Profile &amp; Panel Role</h2>
      <button onclick="closeEditModal()" class="btn btn-ghost" style="padding:4px 10px">✕</button>
    </div>

    <div class="stack" style="padding:12px;border-radius:13px;background:#F1F5F9;border:1.5px solid #00388C">
      <div class="bn" style="font-size:13px;font-weight:800;color:#061838">🛡️ প্যানেল, EC / CEC / HR ও সাব-মডারেটর নিয়ন্ত্রণ (১ ক্লিকে যুক্ত/বাতিল)</div>
      <div id="mp-assigned-list" style="display:flex;flex-wrap:wrap;gap:6px"></div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
        <select id="mp-panel-sel" class="inp" style="flex:1.4;min-width:160px">${A_PANELS.map(p => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}</select>
        <select id="mp-role-sel" class="inp" style="flex:1;min-width:125px"><option value="moderator">Officer / Moderator</option><option value="sub_moderator">Sub-Moderator</option></select>
        <button type="button" onclick="assignPanelRole('${m.id}')" class="btn btn-green bn">➕ যুক্ত করুন</button>
      </div>
    </div>

    <form id="edit-m-form" class="stack">
      <div class="grid-3">
        <div><label style="font-size:11.5px;font-weight:800;color:#061838">Member ID *</label><input id="em-code" required value="${esc(m.member_code || '')}" class="inp" /></div>
        <div><label style="font-size:11.5px;font-weight:800;color:#061838">Status *</label><select id="em-stat" class="inp">${A_STATS.map(st => `<option ${(m.status === 'Pending' ? 'Active' : m.status) === st ? 'selected' : ''}>${st}</option>`).join('')}</select></div>
        <div><label class="bn" style="font-size:11.5px;font-weight:800;color:#061838">Joining Date (ম্যানুয়াল)</label><input id="em-join" type="date" value="${m.joining_date ? esc(m.joining_date) : ''}" class="inp" /></div>
      </div>

      <div id="em-sup-box" style="padding:10px 13px;border-radius:12px;background:#ECFDF5;border:1.5px solid #006A4E">
        <label style="display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer">
          <div>
            <div class="bn" style="font-size:13px;font-weight:800;color:#061838">🛡️ সুপ্রিম অথরিটি মেম্বার (পয়েন্ট ও র‍্যাংক মুক্ত)</div>
            <div class="bn" style="font-size:11px;color:#475569">টিক দিলে এই সদস্যের পয়েন্ট ও র‍্যাংক থাকবে না</div>
          </div>
          <input id="em-sup-chk" type="checkbox" ${m.is_supreme_authority ? 'checked' : ''} style="width:20px;height:20px;accent-color:#006A4E;flex-shrink:0" />
        </label>
      </div>

      <div class="grid-2"><input id="em-en" required value="${esc(m.full_name_en)}" placeholder="Full Name (English)" class="inp" /><input id="em-bn" required value="${esc(m.full_name_bn || '')}" placeholder="পূর্ণ নাম (বাংলায়)" class="inp bn" /></div>
      <div class="grid-3">
        <select id="em-bg" class="inp">${BLOOD_GROUPS.map(b => `<option ${m.blood_group === b ? 'selected' : ''}>${b}</option>`).join('')}</select>
        <input id="em-dob" type="date" required value="${esc(m.dob || '')}" class="inp" />
        <input id="em-photo" type="file" accept="image/*" class="inp" />
      </div>

      <div class="stack" style="gap:6px">
        <div class="bn" style="font-size:12.5px;font-weight:800;color:#006A4E">৬টি পদবী স্লট — সংস্থা ও ৭টি কমিটিসহ (Primary = কার্ডে বড় করে দেখাবে)</div>
        ${slots}
      </div>

      <div class="row-between" style="padding-top:10px;border-top:1px solid #CBD5E1">
        <button type="button" onclick="deleteMember('${m.id}')" class="btn btn-danger">Delete</button>
        <div style="display:flex;gap:8px"><button type="button" onclick="closeEditModal()" class="btn btn-ghost">Cancel</button><button id="em-save" type="submit" class="btn btn-green">Save Changes</button></div>
      </div>
    </form>
  </div>`;
  renderModalRoles(m.id);
  $('edit-m-form').onsubmit = e => saveMemberProfile(e, m);
  mod.classList.remove('hidden');
}

function closeEditModal() { $('edit-modal')?.classList.add('hidden'); }

function renderModalRoles(mid) {
  const el = $('mp-assigned-list'); if (!el) return;
  const list = getMemberRoles(mid);
  el.innerHTML = list.length ? list.map(r => {
    const p = A_PANELS.find(x => x.id === r.panel_id);
    return `<div style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:99px;background:#FFFFFF;border:1.5px solid #006A4E;font-size:11.5px;color:#061838">
      <b>${esc(p ? p.name : r.panel_id)}</b> <span style="color:#006A4E;font-weight:700">(${r.role_level === 'moderator' ? 'Officer/Mod' : 'Sub-Mod'})</span>
      <button type="button" onclick="revokePanelRole('${r.id}','${mid}')" style="background:none;border:none;color:#DC2626;font-weight:800;cursor:pointer">✕</button>
    </div>`;
  }).join('') : '<div class="bn" style="font-size:12px;color:#475569">কোনো প্যানেলে যুক্ত নেই।</div>';
}

async function assignPanelRole(mid) {
  const pid = $('mp-panel-sel').value, lvl = $('mp-role-sel').value, m = A_MEMS.find(x => x.id === mid);
  const { error } = await sb.from('member_panel_roles').upsert(
    { member_id: mid, panel_id: pid, role_level: lvl, is_active: true, updated_at: new Date().toISOString() },
    { onConflict: 'member_id,panel_id' }
  );
  if (error) return hbToast('ত্রুটি: ' + error.message, 'error');
  await hbLogActivity('Master Admin', 'CEO', 'master_admin', pid, 'ASSIGN_ROLE', `${m?.full_name_en} -> ${lvl}`);
  hbToast('প্যানেল দায়িত্ব যুক্ত হয়েছে!', 'success');
  await loadAllAdminData(); renderModalRoles(mid);
}

async function revokePanelRole(rid, mid) {
  const row = A_ROLES.find(x => x.id === rid), m = A_MEMS.find(x => x.id === mid);
  const { error } = await sb.from('member_panel_roles').delete().eq('id', rid);
  if (error) return hbToast(error.message, 'error');
  await hbLogActivity('Master Admin', 'CEO', 'master_admin', row?.panel_id || 'PANEL', 'REVOKE_ROLE', `Removed ${m?.full_name_en || mid}`);
  hbToast('দায়িত্ব অপসারণ হয়েছে।');
  await loadAllAdminData(); renderModalRoles(mid);
}

async function saveMemberProfile(e, m) {
  e.preventDefault();
  const btn = $('em-save'); btn.disabled = true; btn.textContent = 'Saving...';
  try {
    const upd = {
      member_code: $('em-code').value.trim(), status: $('em-stat').value, joining_date: $('em-join').value || null,
      full_name_en: $('em-en').value.trim(), full_name_bn: $('em-bn').value.trim(), blood_group: $('em-bg').value, dob: $('em-dob').value,
      is_supreme_authority: $('em-sup-chk') ? $('em-sup-chk').checked : !!m.is_supreme_authority
    };
    if ($('em-photo').files[0]) {
      const lightImg = await admShrinkMemberPhoto($('em-photo').files[0]);
      upd.photo_url = await hbUpload('member-photos', lightImg, 'member');
    }
    const { error: e1 } = await sb.from('members').update(upd).eq('id', m.id); if (e1) throw e1;
    await sb.from('member_designations').delete().eq('member_id', m.id);
    const rows = [];
    for (let i = 1; i <= 6; i++) {
      const t = $('st-' + i).value.trim();
      if (t) rows.push({ member_id: m.id, slot_number: i, organization: $('so-' + i).value, title_full: t, short_code: $('ss-' + i).value.trim(), is_primary: $('sp-' + i).checked });
    }
    if (rows.length) { const { error: e2 } = await sb.from('member_designations').insert(rows); if (e2) throw e2; }
    await hbLogActivity('Master Admin', 'CEO', 'master_admin', 'MEMBERS', 'UPDATE_MEMBER', `${upd.full_name_en} (${upd.member_code}) [${upd.status}]`);
    hbToast('সেভ হয়েছে!', 'success'); closeEditModal(); loadAllAdminData();
  } catch (err) { hbToast('সমস্যা: ' + err.message, 'error'); }
  finally { btn.disabled = false; btn.textContent = 'Save Changes'; }
}

async function deleteMember(id) {
  if (!confirm('স্থায়ীভাবে ডিলিট করতে চান?')) return;
  const { error } = await sb.from('members').delete().eq('id', id);
  if (error) return hbToast(error.message, 'error');
  hbToast('ডিলিট হয়েছে।'); closeEditModal(); loadAllAdminData();
}

function renderPanelsOverview() {
  const el = $('panels-overview'); if (!el) return;
  el.innerHTML = A_PANELS.map(p => {
    const assigned = A_ROLES.filter(r => r.panel_id === p.id);
    return `<div class="card-3d stack">
      <div class="row-between"><div><b style="font-size:15px;color:#061838">${esc(p.name)}</b><div class="bn" style="font-size:11.5px;color:#475569">${esc(p.description || p.id)}</div></div><span class="badge badge-blue">${esc(p.category)}</span></div>
      <div class="stack" style="gap:6px">${assigned.length ? assigned.map(r => {
        const m = A_MEMS.find(x => x.id === r.member_id);
        return `<div class="row-between" style="padding:7px 10px;border-radius:10px;background:#F8FAFC;border:1px solid #CBD5E1;font-size:12px">
          <div><b style="color:#061838">${esc(m ? m.full_name_en : 'Member')}</b> <span style="color:#006A4E;font-weight:700">(${r.role_level === 'moderator' ? 'Officer/Mod' : 'Sub-Mod'})</span></div>
          <button onclick="revokePanelRole('${r.id}','${r.member_id}')" class="btn btn-danger" style="padding:3px 8px;font-size:10.5px">Remove</button>
        </div>`;
      }).join('') : '<div class="bn" style="font-size:12px;color:#64748B">কোনো মডারেটর যুক্ত নেই।</div>'}</div>
    </div>`;
  }).join('');
}

if ($('new-panel-form')) $('new-panel-form').onsubmit = async e => {
  e.preventDefault();
  const id = $('np-id').value.trim().toUpperCase().replace(/\s+/g, '_');
  const { error } = await sb.from('portal_panels').insert({ id, name: $('np-name').value.trim(), category: $('np-cat').value, description: $('np-desc').value.trim() });
  if (error) return hbToast(error.message, 'error');
  e.target.reset(); hbToast('নতুন প্যানেল তৈরি হয়েছে!', 'success'); loadAllAdminData();
};
