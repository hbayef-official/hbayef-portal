/* HBAYEF Master Admin — Global 6-Signature Vault, Logos, Notices, PIN Signature, Logs & Safe Boot */
function renderVaultSignatures() {
  const el = $('vault-sig-grid'); if (!el) return;
  el.innerHTML = (A_VAULT_SIGS || []).map(s => `
    <div style="padding:13px;border-radius:14px;background:rgba(3,12,28,.8);border:1.5px solid ${s.category === 'certificate' ? '#4FA300' : '#00388C'}" class="stack">
      <div class="row-between">
        <b style="font-size:13px;color:${s.category === 'certificate' ? '#A6F456' : '#93C5FD'}">${esc(s.slot_label)}</b>
        <span class="badge ${s.category === 'certificate' ? 'badge-green' : 'badge-blue'}" style="font-size:9.5px">${esc(s.category).toUpperCase()}</span>
      </div>
      <div class="grid-2" style="gap:7px">
        <input id="vs-nm-${s.id}" value="${esc(s.signer_name || '')}" placeholder="Signer Full Name" class="inp" style="padding:7px;font-size:12px" />
        <input id="vs-tl-${s.id}" value="${esc(s.signer_title || '')}" placeholder="Designation / Title" class="inp" style="padding:7px;font-size:12px" />
      </div>
      <div style="display:flex;gap:10px;align-items:center">
        <div style="width:110px;height:52px;border-radius:8px;background:#fff;border:1.5px solid #4FA300;display:flex;align-items:center;justify-content:center;padding:4px;flex-shrink:0">
          ${s.signature_url ? `<img src="${esc(s.signature_url)}" style="max-width:100%;max-height:100%;object-fit:contain;mix-blend-mode:multiply">` : '<span style="font-size:10px;color:#64748B">No Sign</span>'}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;flex:1">
          <label class="btn btn-royal" style="padding:6px 10px;font-size:11px;cursor:pointer">⬆️ Upload PNG<input type="file" accept="image/*" style="display:none" onchange="uploadVaultSig('${s.id}',this.files[0])"></label>
          <button onclick="saveVaultSigText('${s.id}')" class="btn btn-green" style="padding:6px 10px;font-size:11px">💾 Save</button>
          ${s.signature_url ? `<button onclick="removeVaultSigImg('${s.id}')" class="btn btn-danger" style="padding:6px 9px;font-size:11px">✕</button>` : ''}
        </div>
      </div>
    </div>`).join('');
}

async function syncElectionSigMirror(sigId, url) {
  const map = { EL_CEO_SIG: 'ceo_sig_url', EL_CEC_SIG: 'cec_sig_url', EL_EC_SIG: 'ec_sig_url' };
  if (map[sigId]) await sb.from('election_settings').update({ [map[sigId]]: url, updated_at: new Date().toISOString() }).eq('id', 1);
}

async function saveVaultSigText(id) {
  const signer_name = ($('vs-nm-' + id)?.value || '').trim();
  const signer_title = ($('vs-tl-' + id)?.value || '').trim();
  const { error } = await sb.from('portal_signatures').update({ signer_name, signer_title, updated_at: new Date().toISOString() }).eq('id', id);
  if (error) return hbToast(error.message, 'error');
  hbToast('স্বাক্ষরের নাম ও পদবী গ্লোবাল ভল্টে সেভ হয়েছে!', 'success');
  await loadAllAdminData();
}

async function uploadVaultSig(id, file) {
  if (!file) return;
  try {
    hbToast('স্বাক্ষর আপলোড হচ্ছে...');
    const url = await hbUpload('signatures', file, 'vault_' + id);
    const { error } = await sb.from('portal_signatures').update({ signature_url: url, updated_at: new Date().toISOString() }).eq('id', id);
    if (error) throw error;
    await syncElectionSigMirror(id, url);
    hbToast('স্বাক্ষর গ্লোবাল ভল্টে আপডেট হয়েছে!', 'success');
    await loadAllAdminData();
  } catch (err) { hbToast(err.message, 'error'); }
}

async function removeVaultSigImg(id) {
  if (!confirm('স্বাক্ষর ছবিটি মুছে ফেলবেন?')) return;
  await sb.from('portal_signatures').update({ signature_url: null, updated_at: new Date().toISOString() }).eq('id', id);
  await syncElectionSigMirror(id, null);
  hbToast('স্বাক্ষর ছবি অপসারিত।');
  await loadAllAdminData();
}

function renderNotices(list) {
  $('ntc-list').innerHTML = list.length ? list.map(n => `<div class="row-between" style="padding:9px;border-radius:10px;background:rgba(3,12,28,.75);border:1px solid rgba(255,255,255,.1)">
    <div style="flex:1"><b class="bn" style="font-size:12.5px;color:#A6F456">${esc(n.title)}</b><div class="bn" style="font-size:11.5px;color:#CBD5E1">${esc(n.content)}</div></div>
    <button onclick="delNotice('${n.id}')" class="btn btn-danger" style="padding:4px 8px;font-size:11px">✕</button>
  </div>`).join('') : '<div class="bn" style="font-size:12px;color:#94A3B8">কোনো নোটিশ নেই।</div>';
}
if ($('ntc-form')) $('ntc-form').onsubmit = async e => {
  e.preventDefault();
  const title = $('nt-title').value.trim(), content = $('nt-body').value.trim();
  const { error } = await sb.from('notices').insert({ title, content });
  if (error) return hbToast(error.message, 'error');
  await hbLogActivity('Master Admin', 'CEO', 'master_admin', 'NOTICE', 'PUBLISH_NOTICE', title);
  e.target.reset(); hbToast('নোটিশ প্রকাশিত হয়েছে!', 'success'); loadAllAdminData();
};
async function delNotice(id) { await sb.from('notices').delete().eq('id', id); hbToast('নোটিশ মুছে ফেলা হয়েছে।'); loadAllAdminData(); }

function renderLogos() {
  $('logo-grid').innerHTML = A_ORGLIST.map(o => `<div style="display:flex;align-items:center;gap:9px;padding:8px;border-radius:12px;background:rgba(3,12,28,.75);border:1px solid rgba(109,212,0,.22)">
    <div style="width:38px;height:38px;border-radius:8px;background:#fff;padding:3px;display:flex;align-items:center;justify-content:center;flex-shrink:0">${o.logo_url ? `<img src="${esc(o.logo_url)}" style="max-width:100%;max-height:100%;object-fit:contain">` : '<span style="font-size:9px;color:#64748B">None</span>'}</div>
    <b style="font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(o.org_key)}</b>
  </div>`).join('');
}
if ($('logo-form')) $('logo-form').onsubmit = async e => {
  e.preventDefault();
  const org = $('lg-org').value, f = $('lg-file').files[0]; if (!f) return;
  try {
    const url = await hbUpload('org-logos', f, org.replace(/\s+/g, '_'));
    const { error } = await sb.from('organization_settings').update({ logo_url: url }).eq('org_key', org);
    if (error) throw error;
    if (org === 'HBAYEF_EC') await sb.from('election_settings').update({ logo_url: url }).eq('id', 1);
    e.target.reset(); hbToast(`${org} লোগো আপডেট হয়েছে!`, 'success'); loadAllAdminData(); hbBootCommon();
  } catch (err) { hbToast('লোগো আপলোড ব্যর্থ: ' + err.message, 'error'); }
};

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
    if ($('sg-file').files[0]) upd.signature_url = await hbUpload('signatures', $('sg-file').files[0], 'auth_sig');
    if ($('sg-newpin').value.trim()) upd.signature_pin = $('sg-newpin').value.trim();
    const { error } = await sb.from('admin_settings').update(upd).eq('id', 1);
    if (error) throw error;
    $('sg-file').value = ''; $('sg-newpin').value = '';
    hbToast('সিগনেচার সেভ হয়েছে!', 'success'); loadAllAdminData();
  } catch (err) { hbToast('সমস্যা: ' + err.message, 'error'); }
};

function renderLogs() {
  $('log-list').innerHTML = A_LOGS.length ? A_LOGS.map(l => `<div class="row-between" style="padding:9px 11px;border-radius:10px;background:rgba(3,12,28,.75);border:1px solid rgba(255,255,255,.08);font-size:12px">
    <div><span class="badge badge-blue" style="font-size:10px">${esc(l.panel_id || 'SYSTEM')}</span> <b style="color:#A6F456">${esc(l.action_type)}</b> — ${esc(l.details || '')} <span style="color:#94A3B8">(${esc(l.actor_name)})</span></div>
    <span style="font-size:10.5px;color:#64748B">${new Date(l.created_at).toLocaleString()}</span>
  </div>`).join('') : '<div class="bn" style="font-size:12.5px;color:#94A3B8">এখনো কোনো রেকর্ড নেই।</div>';
}

window.addEventListener('DOMContentLoaded', async () => {
  try {
    await hbBootCommon();
    if (typeof verifyMasterAccess === 'function') await verifyMasterAccess();
    else { if ($('a-load')) $('a-load').classList.add('hidden'); if ($('a-login')) $('a-login').classList.remove('hidden'); }
  } catch (err) {
    if ($('a-load')) $('a-load').classList.add('hidden');
    if ($('a-login')) $('a-login').classList.remove('hidden');
    hbToast('সেশন যাচাইয়ে সমস্যা: ' + err.message, 'error');
  }
});
