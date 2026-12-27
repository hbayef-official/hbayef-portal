/* HBAYEF Master Admin — Dropdown Signature Vault & Light Asset Engine v71 (Block 1 of 2) */
const AS_LOGO_CATALOG = [
  { key: 'HBAYEF', name: 'HBAYEF (মূল ফাউন্ডেশন)' },
  { key: 'TALENTOVA', name: 'TALENTOVA' },
  { key: 'GENIUS X', name: 'GENIUS X' },
  { key: 'NB EXCELSTAR PLATFORM', name: 'NB EXCELSTAR PLATFORM' },
  { key: 'HBAYEF_EC', name: 'HBAYEF_EC (নির্বাচন কমিশন)' },
  { key: 'BLDP', name: 'BLDP (মাসিক পরীক্ষার লোগো)' },
  { key: 'COMM_education', name: 'কমিটি ১: শিক্ষা, সংস্কৃতি ও প্রতিযোগিতা' },
  { key: 'COMM_blood', name: 'কমিটি ২: স্বেচ্ছায় রক্তদান ও মানবিক সহায়তা' },
  { key: 'COMM_environment', name: 'কমিটি ৩: পরিবেশ সুরক্ষা ও বৃক্ষরোপণ' },
  { key: 'COMM_street_children', name: 'কমিটি ৪: পথশিশু সহায়তা ও শীতবস্ত্র বিতরণ' },
  { key: 'COMM_health', name: 'কমিটি ৫: স্বাস্থ্যসেবা ও সচেতনতা' },
  { key: 'COMM_skill', name: 'কমিটি ৬: যুব দক্ষতা উন্নয়ন ও ক্যারিয়ার' },
  { key: 'COMM_debate_sports', name: 'কমিটি ৭: যুব নেতৃত্ব, বিতর্ক ও ক্রীড়া উন্নয়ন' }
];

window._AS_SEL_SIG = '';
window._AS_NOTICES = [];

function asShrinkImageFile(file, maxW = 360, stripWhite = false) {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => {
      try {
        const sc = Math.min(1, maxW / (img.width || maxW));
        const w = Math.round(img.width * sc), h = Math.round(img.height * sc);
        const c = document.createElement('canvas'); c.width = w; c.height = h;
        const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0, w, h);
        if (stripWhite) {
          const id = ctx.getImageData(0, 0, w, h), d = id.data;
          for (let i = 0; i < d.length; i += 4) {
            if (d[i] > 224 && d[i + 1] > 224 && d[i + 2] > 224) d[i + 3] = 0;
          }
          ctx.putImageData(id, 0, 0);
        }
        c.toBlob(blob => resolve(blob ? new File([blob], 'asset.png', { type: 'image/png' }) : file), 'image/png', 0.9);
      } catch (_) { resolve(file); }
    };
    img.onerror = () => resolve(file);
    img.src = URL.createObjectURL(file);
  });
}

function asBuildSigSlots() {
  const raw = Array.isArray(window.A_VAULT_SIGS) ? window.A_VAULT_SIGS : [];
  const byId = {}; raw.forEach(s => { byId[s.id] = s; });
  const existingCert = raw.filter(s => s.category === 'certificate' && !String(s.id).startsWith('MRK_SIG_'));
  const existingEl = raw.filter(s => s.category === 'election');
  const slots = [];

  for (let i = 0; i < 5; i++) {
    const ex = existingCert[i];
    const id = ex ? ex.id : `CERT_SIG_${i + 1}`;
    slots.push(ex ? { ...ex, _grp: 'সার্টিফিকেট ও লেটার', _exists: true }
      : { id, slot_label: `Certificate / Letter Signer ${i + 1}`, category: 'certificate', signer_name: '', signer_title: '', signature_url: '', _grp: 'সার্টিফিকেট ও লেটার', _exists: false });
  }
  for (let i = 1; i <= 6; i++) {
    const id = `MRK_SIG_${i}`, ex = byId[id];
    slots.push(ex ? { ...ex, _grp: 'মার্কশিট (সর্বোচ্চ ৬টি)', _exists: true }
      : { id, slot_label: `Marksheet Signer ${i}`, category: 'certificate', signer_name: '', signer_title: '', signature_url: '', _grp: 'মার্কশিট (সর্বোচ্চ ৬টি)', _exists: false });
  }
  existingEl.forEach(s => slots.push({ ...s, _grp: 'নির্বাচন কমিশন', _exists: true }));
  return slots;
}

function renderVaultSignatures() {
  const el = $('vault-sig-grid'); if (!el) return;
  el.style.display = 'block';
  const slots = asBuildSigSlots();
  if (!window._AS_SEL_SIG || !slots.some(s => s.id === window._AS_SEL_SIG)) {
    window._AS_SEL_SIG = slots[0]?.id || '';
  }
  const cur = slots.find(s => s.id === window._AS_SEL_SIG) || slots[0];
  if (!cur) return;

  const groups = ['সার্টিফিকেট ও লেটার', 'মার্কশিট (সর্বোচ্চ ৬টি)', 'নির্বাচন কমিশন'];
  const optsHtml = groups.map(g => {
    const items = slots.filter(s => s._grp === g);
    if (!items.length) return '';
    return `<optgroup label="${g}">${items.map(s => `<option value="${esc(s.id)}" ${s.id === cur.id ? 'selected' : ''}>${esc(s.slot_label)}${s.signer_name ? ' — ' + esc(s.signer_name) : ' (খালি)'}</option>`).join('')}</optgroup>`;
  }).join('');

  const filled = slots.filter(s => s.signer_name || s.signature_url);

  el.innerHTML = `
    <div style="padding:14px;border-radius:14px;background:#F8FAFC;border:1.5px solid #CBD5E1" class="stack">
      <div>
        <label class="bn" style="font-size:12px;font-weight:800;color:#061838">স্বাক্ষর স্লট নির্বাচন করুন (ড্রপডাউন)</label>
        <select onchange="window._AS_SEL_SIG=this.value;renderVaultSignatures()" class="inp" style="margin-top:4px">${optsHtml}</select>
      </div>
      <div class="grid-2" style="gap:8px">
        <input id="vs-nm-${esc(cur.id)}" value="${esc(cur.signer_name || '')}" placeholder="স্বাক্ষরকারীর পূর্ণ নাম" class="inp" />
        <input id="vs-tl-${esc(cur.id)}" value="${esc(cur.signer_title || '')}" placeholder="পদবী (যেমন: Founder Chairman & CEO)" class="inp" />
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">
        <div style="width:130px;height:56px;border-radius:10px;background:#FFFFFF;border:1.5px solid #006A4E;display:flex;align-items:center;justify-content:center;padding:4px;flex-shrink:0">
          ${cur.signature_url ? `<img src="${esc(cur.signature_url)}" style="max-width:100%;max-height:100%;object-fit:contain;mix-blend-mode:multiply">` : '<span style="font-size:11px;color:#64748B">স্বাক্ষর নেই</span>'}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;flex:1">
          <label class="btn btn-royal bn" style="padding:7px 12px;font-size:12px;cursor:pointer">⬆️ স্বাক্ষর PNG আপলোড<input type="file" accept="image/*" style="display:none" onchange="uploadVaultSig('${esc(cur.id)}',this.files[0])"></label>
          <button onclick="saveVaultSigText('${esc(cur.id)}')" class="btn btn-green bn" style="padding:7px 12px;font-size:12px">💾 নাম ও পদবী সেভ</button>
          ${(cur.signature_url || cur.signer_name) ? `<button onclick="removeVaultSigImg('${esc(cur.id)}')" class="btn btn-danger bn" style="padding:7px 10px;font-size:12px">🗑️ মুছুন</button>` : ''}
        </div>
      </div>
      ${filled.length ? `<div style="padding-top:8px;border-top:1px solid #E2E8F0;display:flex;flex-wrap:wrap;gap:6px">${filled.map(s => `<button type="button" onclick="window._AS_SEL_SIG='${esc(s.id)}';renderVaultSignatures()" class="btn ${s.id === cur.id ? 'btn-green' : 'btn-ghost'}" style="padding:4px 9px;font-size:11px">${esc(s.signer_name || s.slot_label)} ${s.signature_url ? '✓' : ''}</button>`).join('')}</div>` : ''}
    </div>`;
}

async function syncElectionSigMirror(sigId, url) {
  const map = { EL_CEO_SIG: 'ceo_sig_url', EL_CEC_SIG: 'cec_sig_url', EL_EC_SIG: 'ec_sig_url' };
  if (map[sigId]) await sb.from('election_settings').update({ [map[sigId]]: url, updated_at: new Date().toISOString() }).eq('id', 1);
}

async function asUpsertSigRow(id, patch) {
  const slots = asBuildSigSlots();
  const s = slots.find(x => x.id === id);
  const now = new Date().toISOString();
  if (s?._exists) {
    return await sb.from('portal_signatures').update({ ...patch, updated_at: now }).eq('id', id);
  }
  return await sb.from('portal_signatures').insert({
    id, slot_label: s?.slot_label || id, category: s?.category || 'certificate',
    signer_name: patch.signer_name || '', signer_title: patch.signer_title || '',
    signature_url: patch.signature_url || null, updated_at: now
  });
}

async function saveVaultSigText(id) {
  const signer_name = ($('vs-nm-' + id)?.value || '').trim();
  const signer_title = ($('vs-tl-' + id)?.value || '').trim();
  const { error } = await asUpsertSigRow(id, { signer_name, signer_title });
  if (error) return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  hbToast('স্বাক্ষরের নাম ও পদবী সেভ হয়েছে!', 'success');
  await loadAllAdminData();
}

async function uploadVaultSig(id, file) {
  if (!file) return;
  try {
    hbToast('স্বাক্ষর আপলোড হচ্ছে...');
    const clean = await asShrinkImageFile(file, 360, true);
    const url = await hbUpload('signatures', clean, 'vault_' + id);
    const signer_name = ($('vs-nm-' + id)?.value || '').trim();
    const signer_title = ($('vs-tl-' + id)?.value || '').trim();
    const { error } = await asUpsertSigRow(id, { signature_url: url, ...(signer_name ? { signer_name } : {}), ...(signer_title ? { signer_title } : {}) });
    if (error) throw error;
    await syncElectionSigMirror(id, url);
    hbToast('স্বাক্ষর সফলভাবে আপডেট হয়েছে!', 'success');
    await loadAllAdminData();
  } catch (err) { hbToast('আপলোড ব্যর্থ: ' + err.message, 'error'); }
}

async function removeVaultSigImg(id) {
  if (!confirm('এই স্লটের স্বাক্ষর ও তথ্য খালি করবেন?')) return;
  await sb.from('portal_signatures').update({ signer_name: '', signer_title: '', signature_url: null, updated_at: new Date().toISOString() }).eq('id', id);
  await syncElectionSigMirror(id, null);
  hbToast('স্বাক্ষর স্লট খালি করা হয়েছে।', 'success');
  await loadAllAdminData();
}
/* HBAYEF Master Admin — All Logos Dropdown, Notice Edit/Delete, PIN Sig & Boot v71 (Block 2 of 2) */
function asPopulateLogoDropdown() {
  const sel = $('lg-org'); if (!sel) return;
  const cur = sel.value || 'HBAYEF';
  sel.innerHTML = AS_LOGO_CATALOG.map(o => `<option value="${esc(o.key)}" ${o.key === cur ? 'selected' : ''}>${esc(o.name)}</option>`).join('');
}

function renderLogos() {
  asPopulateLogoDropdown();
  const grid = $('logo-grid'); if (!grid) return;
  const map = {}; (window.A_ORGLIST || []).forEach(o => { map[o.org_key] = o; });
  const shown = AS_LOGO_CATALOG.filter(c => map[c.key]?.logo_url || ['HBAYEF','TALENTOVA','GENIUS X','NB EXCELSTAR PLATFORM','HBAYEF_EC','BLDP'].includes(c.key));

  grid.innerHTML = shown.map(c => {
    const url = map[c.key]?.logo_url || '';
    return `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:12px;background:#F8FAFC;border:1px solid #CBD5E1">
      <div style="display:flex;align-items:center;gap:8px;min-width:0">
        <div style="width:38px;height:38px;border-radius:8px;background:#FFFFFF;border:1px solid #CBD5E1;padding:3px;display:flex;align-items:center;justify-content:center;flex-shrink:0">
          ${url ? `<img src="${esc(url)}" style="max-width:100%;max-height:100%;object-fit:contain">` : '<span style="font-size:9px;color:#64748B">None</span>'}
        </div>
        <b class="bn" style="font-size:11.5px;color:#061838;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(c.name)}</b>
      </div>
      ${url ? `<button onclick="delLogo('${esc(c.key)}')" class="btn btn-danger" style="padding:3px 7px;font-size:10.5px;flex-shrink:0">✕</button>` : ''}
    </div>`;
  }).join('');
}

if ($('logo-form')) $('logo-form').onsubmit = async e => {
  e.preventDefault();
  const org = $('lg-org').value, f = $('lg-file').files[0]; if (!f) return;
  const cat = AS_LOGO_CATALOG.find(x => x.key === org);
  try {
    hbToast('লোগো আপলোড হচ্ছে...');
    const lightFile = await asShrinkImageFile(f, 320, false);
    const url = await hbUpload('org-logos', lightFile, org.replace(/\s+/g, '_'));
    const exists = (window.A_ORGLIST || []).some(o => o.org_key === org);
    const { error } = exists
      ? await sb.from('organization_settings').update({ logo_url: url }).eq('org_key', org)
      : await sb.from('organization_settings').insert({ org_key: org, org_name: cat?.name || org, logo_url: url });
    if (error) throw error;
    if (org === 'HBAYEF_EC') await sb.from('election_settings').update({ logo_url: url }).eq('id', 1);
    try { localStorage.removeItem('hb_org_ts_v70'); } catch (_) {}
    e.target.reset(); hbToast(`${cat?.name || org} লোগো আপডেট হয়েছে!`, 'success');
    await loadAllAdminData(); hbBootCommon();
  } catch (err) { hbToast('লোগো আপলোড ব্যর্থ: ' + err.message, 'error'); }
};

async function delLogo(orgKey) {
  if (!confirm('এই লোগোটি মুছে ফেলবেন?')) return;
  const { error } = await sb.from('organization_settings').update({ logo_url: null }).eq('org_key', orgKey);
  if (error) return hbToast('মুছতে ব্যর্থ: ' + error.message, 'error');
  if (orgKey === 'HBAYEF_EC') await sb.from('election_settings').update({ logo_url: null }).eq('id', 1);
  try { localStorage.removeItem('hb_org_ts_v70'); } catch (_) {}
  hbToast('লোগো মুছে ফেলা হয়েছে।', 'success');
  await loadAllAdminData(); hbBootCommon();
}

function renderNotices(list) {
  window._AS_NOTICES = Array.isArray(list) ? list : [];
  const box = $('ntc-list'); if (!box) return;
  box.innerHTML = window._AS_NOTICES.length ? window._AS_NOTICES.map(n => `<div class="row-between" style="padding:9px 11px;border-radius:10px;background:#F8FAFC;border:1px solid #CBD5E1;gap:8px">
    <div style="flex:1;min-width:0"><b class="bn" style="font-size:12.5px;color:#061838">${esc(n.title)}</b><div class="bn" style="font-size:11.5px;color:#475569">${esc(n.content || '')}</div></div>
    <div style="display:flex;gap:4px;flex-shrink:0">
      <button onclick="editNotice('${n.id}')" class="btn btn-ghost" style="padding:4px 8px;font-size:11px">✏️</button>
      <button onclick="delNotice('${n.id}')" class="btn btn-danger" style="padding:4px 8px;font-size:11px">✕</button>
    </div>
  </div>`).join('') : '<div class="bn" style="font-size:12px;color:#64748B">কোনো নোটিশ নেই।</div>';
}

if ($('ntc-form')) $('ntc-form').onsubmit = async e => {
  e.preventDefault();
  const title = $('nt-title').value.trim(), content = $('nt-body').value.trim();
  const { error } = await sb.from('notices').insert({ title, content });
  if (error) return hbToast(error.message, 'error');
  await hbLogActivity('Master Admin', 'CEO', 'master_admin', 'NOTICE', 'PUBLISH_NOTICE', title);
  e.target.reset(); hbToast('নোটিশ প্রকাশিত হয়েছে!', 'success'); loadAllAdminData();
};

async function editNotice(id) {
  const n = window._AS_NOTICES.find(x => x.id === id); if (!n) return;
  const newTitle = prompt('নোটিশের শিরোনাম এডিট করুন:', n.title || '');
  if (newTitle === null || !newTitle.trim()) return;
  const newBody = prompt('নোটিশের বিবরণ এডিট করুন:', n.content || '');
  if (newBody === null) return;
  const { error } = await sb.from('notices').update({ title: newTitle.trim(), content: newBody.trim() }).eq('id', id);
  if (error) return hbToast('আপডেট ব্যর্থ: ' + error.message, 'error');
  hbToast('নোটিশ আপডেট হয়েছে!', 'success'); loadAllAdminData();
}

async function delNotice(id) {
  if (!confirm('এই নোটিশটি মুছে ফেলবেন?')) return;
  await sb.from('notices').delete().eq('id', id);
  hbToast('নোটিশ মুছে ফেলা হয়েছে।', 'success'); loadAllAdminData();
}

function unlockSig() {
  if ($('sig-pin').value !== A_SIG.signature_pin) return hbToast('ভুল PIN!', 'error');
  $('sig-lock').classList.add('hidden'); $('sig-unlock').classList.remove('hidden');
  $('sg-title').value = A_SIG.signer_title || 'Founder Chairman & CEO';
  renderSigPreview(); hbToast('আনলক হয়েছে!', 'success');
}
function renderSigPreview() {
  $('sg-tprev').textContent = A_SIG.signer_title || 'Founder Chairman & CEO';
  if (A_SIG.signature_url) { $('sg-prev').src = A_SIG.signature_url; $('sg-prev').classList.remove('hidden'); $('sg-none').classList.add('hidden'); }
  else { $('sg-prev').classList.add('hidden'); $('sg-none').classList.remove('hidden'); }
}
if ($('sig-form')) $('sig-form').onsubmit = async e => {
  e.preventDefault();
  try {
    const upd = { signer_title: $('sg-title').value.trim() };
    if ($('sg-file').files[0]) {
      const clean = await asShrinkImageFile($('sg-file').files[0], 360, true);
      upd.signature_url = await hbUpload('signatures', clean, 'auth_sig');
    }
    if ($('sg-newpin').value.trim()) upd.signature_pin = $('sg-newpin').value.trim();
    const { error } = await sb.from('admin_settings').update(upd).eq('id', 1);
    if (error) throw error;
    $('sg-file').value = ''; $('sg-newpin').value = '';
    hbToast('সিগনেচার সেভ হয়েছে!', 'success'); loadAllAdminData();
  } catch (err) { hbToast('সমস্যা: ' + err.message, 'error'); }
};

function renderLogs() {
  const box = $('log-list'); if (!box) return;
  const list = Array.isArray(window.A_LOGS) ? window.A_LOGS : [];
  box.innerHTML = list.length ? list.map(l => `<div class="row-between" style="padding:9px 11px;border-radius:10px;background:#F8FAFC;border:1px solid #CBD5E1;font-size:12px;gap:8px">
    <div style="color:#0F172A"><span class="badge badge-blue" style="font-size:10px">${esc(l.panel_id || 'SYSTEM')}</span> <b style="color:#006A4E">${esc(l.action_type)}</b> — ${esc(l.details || '')} <span style="color:#64748B">(${esc(l.actor_name)})</span></div>
    <span style="font-size:10.5px;color:#64748B;white-space:nowrap">${new Date(l.created_at).toLocaleString()}</span>
  </div>`).join('') : '<div class="bn" style="font-size:12.5px;color:#64748B">এখনো কোনো রেকর্ড নেই।</div>';
}

window.addEventListener('DOMContentLoaded', async () => {
  try {
    asPopulateLogoDropdown();
    await hbBootCommon();
    if (typeof verifyMasterAccess === 'function') await verifyMasterAccess();
    else { if ($('a-load')) $('a-load').classList.add('hidden'); if ($('a-login')) $('a-login').classList.remove('hidden'); }
  } catch (err) {
    if ($('a-load')) $('a-load').classList.add('hidden');
    if ($('a-login')) $('a-login').classList.remove('hidden');
    hbToast('সেশন যাচাইয়ে সমস্যা: ' + err.message, 'error');
  }
});
