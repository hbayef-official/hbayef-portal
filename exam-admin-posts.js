/* HBAYEF Exam Admin Plug-in — Committee Leadership & Dated Activities Manager v67 (Block 1 of 3) */
window._EAP = { posts: [], filterType: 'ALL' };

function eapCompressImg(file, maxW = 680) {
  return new Promise(res => {
    const im = new Image();
    im.onload = () => {
      const sc = Math.min(1, maxW / im.width);
      const w = Math.round(im.width * sc), h = Math.round(im.height * sc);
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      c.getContext('2d').drawImage(im, 0, 0, w, h);
      res(c.toDataURL('image/jpeg', 0.78));
    };
    im.onerror = () => res('');
    im.src = URL.createObjectURL(file);
  });
}

async function eapLoadPosts() {
  const { data } = await sb.from('committee_posts').select('*').order('event_date', { ascending: false }).order('sort_order', { ascending: true });
  _EAP.posts = data || [];
}

function eapSubOpts(ck, curVal = '') {
  const arr = ck === 'street_children'
    ? ['পথশিশু সহায়তা', 'শীতবস্ত্র বিতরণ']
    : ['কার্যক্রম', 'বিজয়ী'];
  return arr.map(v => `<option value="${v}" ${curVal === v ? 'selected' : ''}>${v}</option>`).join('');
}

(function eapAttachHooks() {
  if (typeof window.eaLoadAll === 'function' && !window._EAP_LHOOK) {
    window._EAP_LHOOK = true;
    const _origLoad = window.eaLoadAll;
    window.eaLoadAll = async function () {
      await eapLoadPosts();
      return await _origLoad.apply(this, arguments);
    };
  }
  if (typeof window.eaRenderCommittees === 'function' && !window._EAP_RHOOK) {
    window._EAP_RHOOK = true;
    const _origRen = window.eaRenderCommittees;
    window.eaRenderCommittees = function () {
      const r = _origRen.apply(this, arguments);
      eapRenderManager();
      return r;
    };
  }
})();
/* HBAYEF Admin Committee Posts — Upload & List UI (Block 2 of 3) */
function eapToggleFormType() {
  const tp = $('cp-type')?.value || 'activity';
  const subBox = $('cp-sub-wrap'), dateBox = $('cp-date-wrap'), subInp = $('cp-subtitle');
  if (subBox) subBox.classList.toggle('hidden', tp !== 'activity');
  if (dateBox) dateBox.classList.toggle('hidden', tp !== 'activity');
  if (subInp) subInp.placeholder = tp === 'leader' ? 'পদবী (যেমন: আহ্বায়ক / সমন্বয়ক)' : 'সংক্ষিপ্ত স্থান বা সাব-টাইটেল (ঐচ্ছিক)';
}

function eapRenderManager() {
  const parent = $('ep-cm'); if (!parent) return;
  const ck = _EA.selComm || 'education';
  const td = new Date().toISOString().slice(0, 10);
  const all = _EAP.posts.filter(p => p.committee_key === ck);
  const leaders = all.filter(p => p.post_type === 'leader');
  const acts = all.filter(p => p.post_type === 'activity');

  let host = $('eap-comm-posts-card');
  if (!host) {
    host = document.createElement('div');
    host.id = 'eap-comm-posts-card';
    host.className = 'card-3d stack';
    parent.appendChild(host);
  }

  host.innerHTML = `
    <div class="row-between">
      <div>
        <h2 class="bn" style="font-size:17px;font-weight:800;color:#061838">👥 নেতৃত্ব পরিচিতি ও তারিখসহ কার্যক্রম আপলোড</h2>
        <div class="bn" style="font-size:12px;color:#475569">ছবি অটো-কমপ্রেস হয়ে সেভ হবে (সাইট ফাস্ট থাকবে) • পথশিশু ও শীতবস্ত্র আলাদা ভাগে সাজানো যাবে</div>
      </div>
      <a target="_blank" href="committees.html?c=${encodeURIComponent(ck)}" class="btn btn-ghost bn" style="font-size:11.5px">👁️ পেজ দেখুন</a>
    </div>

    <div class="ea-box stack">
      <div class="grid-3">
        <select id="cp-type" onchange="eapToggleFormType()" class="inp bn">
          <option value="activity">🖼️ তারিখসহ কার্যক্রম / অর্জন</option>
          <option value="leader">👤 কমিটির নেতৃত্ব (ছবি ও পদবী)</option>
        </select>
        <div id="cp-sub-wrap"><select id="cp-sub" class="inp bn">${eapSubOpts(ck)}</select></div>
        <div id="cp-date-wrap"><input id="cp-date" type="date" class="inp" value="${td}" /></div>
      </div>
      <div class="grid-2">
        <input id="cp-title" class="inp bn" placeholder="শিরোনাম / নেতার পূর্ণ নাম *" />
        <input id="cp-subtitle" class="inp bn" placeholder="সংক্ষিপ্ত স্থান বা সাব-টাইটেল (ঐচ্ছিক)" />
      </div>
      <textarea id="cp-det" rows="2" class="inp bn" placeholder="সংক্ষিপ্ত বিবরণ (ঐচ্ছিক)..."></textarea>
      <div class="grid-2">
        <input id="cp-file" type="file" accept="image/*" class="inp" />
        <button id="cp-add-btn" onclick="eapAddPost('${ck}')" class="btn btn-green bn">⬆️ যুক্ত করুন</button>
      </div>
    </div>

    <div class="stack">
      <b class="bn" style="font-size:14px;color:#006A4E">👤 নেতৃত্বের তালিকা (${leaders.length} জন):</b>
      ${leaders.length ? `<div class="grid-2">${leaders.map(l => `<div class="ea-box row-between" style="gap:10px">
        <div style="display:flex;align-items:center;gap:10px;min-width:0">
          ${l.image_url ? `<img src="${esc(l.image_url)}" style="width:46px;height:52px;border-radius:8px;object-fit:cover;object-position:top center;flex-shrink:0" />` : ''}
          <div class="bn" style="min-width:0"><b style="font-size:13px;color:#061838">${esc(l.title)}</b><div style="font-size:11.5px;color:#006A4E;font-weight:700">${esc(l.subtitle || '')}</div></div>
        </div>
        <div style="display:flex;gap:4px;flex-shrink:0">
          <button onclick="eapEditPost('${l.id}')" class="btn btn-ghost bn" style="padding:3px 7px;font-size:11px">✏️ এডিট</button>
          <button onclick="eapDelPost('${l.id}')" class="btn btn-danger bn" style="padding:3px 7px;font-size:11px">🗑️ মুছুন</button>
        </div>
      </div>`).join('')}</div>` : '<div class="bn" style="font-size:12px;color:#64748B">কোনো নেতৃত্ব যুক্ত হয়নি।</div>'}
    </div>

    <div class="stack">
      <b class="bn" style="font-size:14px;color:#00388C">🖼️ তারিখসহ কার্যক্রম (${acts.length}টি):</b>
      ${acts.length ? acts.map(a => `<div class="ea-box row-between" style="gap:10px">
        <div style="display:flex;align-items:center;gap:10px;min-width:0">
          ${a.image_url ? `<img src="${esc(a.image_url)}" style="width:62px;height:46px;border-radius:8px;object-fit:cover;flex-shrink:0" />` : ''}
          <div class="bn" style="min-width:0">
            <div style="font-size:11px;color:#006A4E;font-weight:800">${esc(a.sub_category || 'কার্যক্রম')} • 📅 ${esc(a.event_date || '')}</div>
            <b style="font-size:13px;color:#061838">${esc(a.title)}</b>
            ${a.details ? `<div style="font-size:11.5px;color:#475569">${esc(a.details.slice(0, 80))}</div>` : ''}
          </div>
        </div>
        <div style="display:flex;gap:4px;flex-shrink:0">
          <button onclick="eapEditPost('${a.id}')" class="btn btn-ghost bn" style="padding:3px 7px;font-size:11px">✏️ এডিট</button>
          <button onclick="eapDelPost('${a.id}')" class="btn btn-danger bn" style="padding:3px 7px;font-size:11px">🗑️ মুছুন</button>
        </div>
      </div>`).join('') : '<div class="bn" style="font-size:12px;color:#64748B">কোনো কার্যক্রম যুক্ত হয়নি।</div>'}
    </div>`;
}
/* HBAYEF Admin Committee Posts — Add, Edit & Delete Actions (Block 3 of 3) */
async function eapAddPost(ck) {
  const post_type = $('cp-type').value;
  const title = ($('cp-title').value || '').trim();
  if (!title) return hbToast('শিরোনাম বা নাম লিখুন।', 'error');
  const btn = $('cp-add-btn'); if (btn) { btn.disabled = true; btn.textContent = 'সেভ হচ্ছে...'; }

  const file = $('cp-file')?.files?.[0];
  let image_url = '';
  if (file) image_url = await eapCompressImg(file, post_type === 'leader' ? 460 : 720);

  const row = {
    committee_key: ck,
    post_type,
    sub_category: post_type === 'activity' ? ($('cp-sub')?.value || 'কার্যক্রম') : 'নেতৃত্ব',
    title,
    subtitle: ($('cp-subtitle')?.value || '').trim(),
    details: ($('cp-det')?.value || '').trim(),
    image_url,
    event_date: $('cp-date')?.value || new Date().toISOString().slice(0, 10),
    is_active: true
  };

  const { error } = await sb.from('committee_posts').insert(row);
  if (btn) { btn.disabled = false; btn.textContent = '⬆️ যুক্ত করুন'; }
  if (error) return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  hbToast('সফলভাবে যুক্ত হয়েছে!', 'success');
  await eapLoadPosts();
  eapRenderManager();
}

function eapEditPost(id) {
  const p = _EAP.posts.find(x => x.id === id); if (!p) return;
  const isAct = p.post_type === 'activity';
  eaOpenModal(isAct ? '✏️ কার্যক্রম এডিট করুন' : '✏️ নেতৃত্ব এডিট করুন', `
    <div class="stack">
      ${isAct ? `<div class="grid-2"><select id="ep-sub" class="inp bn">${eapSubOpts(p.committee_key, p.sub_category)}</select><input id="ep-dt" type="date" class="inp" value="${esc(p.event_date || '')}" /></div>` : ''}
      <input id="ep-ttl" class="inp bn" value="${esc(p.title)}" placeholder="শিরোনাম / নাম *" />
      <input id="ep-sttl" class="inp bn" value="${esc(p.subtitle || '')}" placeholder="পদবী / সাব-টাইটেল" />
      <textarea id="ep-det" rows="3" class="inp bn" placeholder="বিবরণ...">${esc(p.details || '')}</textarea>
      <div><label class="bn" style="font-size:11.5px;font-weight:700;color:#475569">নতুন ছবি বদলাতে চাইলে সিলেক্ট করুন (ঐচ্ছিক)</label><input id="ep-file" type="file" accept="image/*" class="inp" style="margin-top:3px" /></div>
      <button onclick="eapSavePostEdit('${id}')" class="btn btn-green bn">✓ পরিবর্তন সেভ করুন</button>
    </div>`);
}

async function eapSavePostEdit(id) {
  const p = _EAP.posts.find(x => x.id === id); if (!p) return;
  const upd = {
    title: $('ep-ttl').value.trim(),
    subtitle: $('ep-sttl').value.trim(),
    details: $('ep-det').value.trim()
  };
  if (p.post_type === 'activity') {
    upd.sub_category = $('ep-sub').value;
    upd.event_date = $('ep-dt').value;
  }
  const f = $('ep-file')?.files?.[0];
  if (f) upd.image_url = await eapCompressImg(f, p.post_type === 'leader' ? 460 : 720);

  const { error } = await sb.from('committee_posts').update(upd).eq('id', id);
  if (error) return hbToast('আপডেট ব্যর্থ: ' + error.message, 'error');
  eaCloseModal(); hbToast('আপডেট হয়েছে!', 'success');
  await eapLoadPosts(); eapRenderManager();
}

async function eapDelPost(id) {
  if (!confirm('এটি স্থায়ীভাবে মুছে ফেলবেন?')) return;
  const { error } = await sb.from('committee_posts').delete().eq('id', id);
  if (error) return hbToast('মুছতে ব্যর্থ: ' + error.message, 'error');
  hbToast('মুছে ফেলা হয়েছে।', 'success');
  await eapLoadPosts(); eapRenderManager();
}
/* HBAYEF Admin — Per-Committee Logo Upload & Delete v69 */
(function () {
  const _origMgr = window.eapRenderManager;
  if (typeof _origMgr !== 'function') return;
  window.eapRenderManager = function () {
    const r = _origMgr.apply(this, arguments);
    eapRenderCommLogoBox();
    return r;
  };
})();

function eapRenderCommLogoBox() {
  const parent = $('ep-cm'); if (!parent) return;
  const ck = _EA.selComm || 'education';
  const curLogo = (_EA.commSets || []).find(x => x.committee_key === '_LOGO_' + ck)?.donation_details || '';
  let box = $('eap-comm-logo-card');
  if (!box) {
    box = document.createElement('div');
    box.id = 'eap-comm-logo-card';
    box.className = 'card-3d stack';
    const postsCard = $('eap-comm-posts-card');
    if (postsCard) parent.insertBefore(box, postsCard);
    else parent.appendChild(box);
  }
  box.innerHTML = `
    <div class="row-between">
      <div>
        <h2 class="bn" style="font-size:16.5px;font-weight:800;color:#061838">🖼️ এই কমিটির নিজস্ব লোগো</h2>
        <div class="bn" style="font-size:12px;color:#475569">আপলোড করলে কমিটির পেজের হেডারে এই লোগোটি দেখাবে (যেকোনো সময় আপডেট বা মুছে ফেলা যাবে)।</div>
      </div>
      <div style="display:flex;align-items:center;gap:8px">
        ${curLogo ? `<img src="${esc(curLogo)}" style="width:52px;height:52px;object-fit:contain;border-radius:10px;border:1px solid #CBD5E1;background:#FFF;padding:3px" /><button onclick="eapDelCommLogo('${ck}')" class="btn btn-danger bn" style="padding:5px 9px;font-size:11px">🗑️ মুছুন</button>` : '<span class="badge badge-gold bn">লোগো নেই</span>'}
      </div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
      <input id="eap-clg-file" type="file" accept="image/*" class="inp" style="flex:1;min-width:200px" />
      <button onclick="eapSaveCommLogo('${ck}')" class="btn btn-green bn">⬆️ কমিটির লোগো সেভ / আপডেট</button>
    </div>`;
}

async function eapSaveCommLogo(ck) {
  const f = $('eap-clg-file')?.files?.[0];
  if (!f) return hbToast('আগে লোগোর ছবি সিলেক্ট করুন।', 'error');
  const url = typeof eaImgToCleanPng === 'function' ? await eaImgToCleanPng(f, 260, false) : await eapCompressImg(f, 260);
  const { error } = await sb.from('committee_settings').upsert({
    committee_key: '_LOGO_' + ck, committee_name_bn: 'Committee Logo', committee_name_en: 'Committee Logo',
    donation_enabled: false, donation_details: url, updated_at: new Date().toISOString()
  });
  if (error) return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  hbToast('কমিটির লোগো সেভ হয়েছে!', 'success');
  await eaLoadAll();
}

async function eapDelCommLogo(ck) {
  if (!confirm('এই কমিটির লোগোটি মুছে ফেলবেন?')) return;
  await sb.from('committee_settings').delete().eq('committee_key', '_LOGO_' + ck);
  hbToast('কমিটির লোগো মুছে ফেলা হয়েছে।', 'success');
  await eaLoadAll();
}
