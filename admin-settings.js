/* HBAYEF Master Admin — Notices, Logos, PIN Signature, Activity Logs & Safe Boot */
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
    if (typeof verifyMasterAccess === 'function') {
      await verifyMasterAccess();
    } else {
      if ($('a-load')) $('a-load').classList.add('hidden');
      if ($('a-login')) $('a-login').classList.remove('hidden');
      hbToast('admin.js সম্পূর্ণ লোড হয়নি। রিফ্রেশ দিন।', 'error');
    }
  } catch (err) {
    if ($('a-load')) $('a-load').classList.add('hidden');
    if ($('a-login')) $('a-login').classList.remove('hidden');
    hbToast('সেশন যাচাইয়ে সমস্যা: ' + err.message, 'error');
  }
});
