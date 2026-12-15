/* HBAYEF Foundation OS — Official 4:5 Poster Studio (js/admin-posters.js) */
window._PST = window._PST || {
  mode: 'birthday',
  org: 'HBAYEF',
  sigSet: 'cert',
  memberId: '',
  photoOverride: '',
  title: 'শুভ জন্মদিন',
  subtitle: 'HBAYEF পরিবারের পক্ষ থেকে আন্তরিক শুভেচ্ছা ও শুভকামনা',
  badgeText: 'HAPPY BIRTHDAY',
  periodText: 'ডিসেম্বর ২০২৬',
  metricText: '',
  wishText: 'আপনার আগামী দিনগুলো হোক আনন্দময়, সফল ও অনুপ্রেরণাদায়ী।',
  top3Year: 2027,
  top3Month: '',
  top3: [
    { memberId: '', pts: '', photo: '' },
    { memberId: '', pts: '', photo: '' },
    { memberId: '', pts: '', photo: '' }
  ]
};

const _PST_ORGS = [
  { key: 'HBAYEF', label: 'HBAYEF (মূল ফাউন্ডেশন)', sub: 'Hridoy Barua Akash Youth & Education Foundation' },
  { key: 'TALENTOVA', label: 'TALENTOVA', sub: 'An Initiative of HBAYEF' },
  { key: 'GENIUS X', label: 'GENIUS X', sub: 'An Initiative of HBAYEF' },
  { key: 'NB EXCELSTAR PLATFORM', label: 'NB EXCELSTAR PLATFORM', sub: 'An Initiative of HBAYEF' },
  { key: 'HBAYEF_EC', label: 'HBAYEF Election Commission', sub: 'Central Election Commission · HBAYEF' }
];

const _PST_MONTHS = [
  'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
  'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
];

function _pstEsc(s) {
  if (typeof window.esc === 'function') return window.esc(s);
  return String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

function _pstToast(msg, type = 'ok') {
  if (typeof window.hbToast === 'function') return window.hbToast(msg, type);
  alert(msg);
}

function _pstOrgMeta(orgKey) {
  const base = _PST_ORGS.find(o => o.key === orgKey) || _PST_ORGS[0];
  const map = window.HB_ORG_MAP || {};
  const entry = map[orgKey] || map[orgKey.replace(/\s+/g, '_')] || null;
  const logoUrl = typeof entry === 'string'
    ? entry
    : (entry?.logo_url || entry?.logo || entry?.icon_url || '');
  return {
    key: base.key,
    name: entry?.display_name || entry?.name || base.key,
    sub: entry?.tagline || base.sub,
    logoUrl
  };
}

function _pstGetMember(id) {
  return (window.A_MEMS || []).find(m => String(m.id) === String(id)) || null;
}

function _pstDesig(memberId) {
  const list = (window.A_DES || []).filter(d => String(d.member_id) === String(memberId) && d.is_active !== false);
  if (!list.length) return 'Executive Board Member';
  return list.slice(0, 2).map(d => d.title || d.designation_title || d.role_title || '').filter(Boolean).join(' | ');
}

function _pstGetSig(slotKey) {
  const v = window.A_VAULT_SIGS;
  if (!v) return null;
  if (Array.isArray(v)) {
    return v.find(s => (s.sig_key || s.slot_key || s.key || s.code) === slotKey) || null;
  }
  return v[slotKey] || null;
}

function _pstRenderSigsHtml(sigSet) {
  if (sigSet === 'none') return '';
  const keys = sigSet === 'election'
    ? ['EL_CEO_SIG', 'EL_CEC_SIG', 'EL_EC_SIG']
    : ['CERT_SIG_1', 'CERT_SIG_2', 'CERT_SIG_3'];
  const items = keys.map(k => _pstGetSig(k)).filter(s => s && (s.image_url || s.signature_url || s.sig_url || s.signer_name || s.name));
  if (!items.length) return '';
  return `<div style="display:flex;justify-content:space-around;align-items:flex-end;gap:10px;padding:8px 18px 4px;border-top:1px solid #E2E8F0;background:#FFF;">
    ${items.map(s => {
      const img = s.image_url || s.signature_url || s.sig_url || '';
      const nm = s.signer_name || s.name || '';
      const tl = s.signer_title || s.designation || s.title || '';
      return `<div style="text-align:center;min-width:110px;">
        ${img ? `<img src="${_pstEsc(img)}" crossorigin="anonymous" style="height:28px;max-width:105px;object-fit:contain;display:block;margin:0 auto 2px;">` : '<div style="height:24px;"></div>'}
        <div style="border-top:1px solid #00388C;padding-top:2px;font-size:10px;font-weight:800;color:#00388C;">${_pstEsc(nm)}</div>
        <div style="font-size:8.5px;color:#475569;">${_pstEsc(tl)}</div>
      </div>`;
    }).join('')}
  </div>`;
}

window.mountPosterStudio = async function() {
  const host = document.getElementById('ap-pst');
  if (!host) return;

  if (!document.getElementById('pst-os-css')) {
    const st = document.createElement('style');
    st.id = 'pst-os-css';
    st.textContent = `
      .pst-wrap{font-family:inherit;color:#111827}
      .pst-head{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center;padding:14px 16px;background:#00388C;color:#FFF;border-radius:10px;margin-bottom:14px}
      .pst-grid{display:grid;grid-template-columns:minmax(290px,370px) 1fr;gap:16px;align-items:start}
      @media(max-width:900px){.pst-grid{grid-template-columns:1fr}}
      .pst-card{background:#FFF;border:1px solid #E2E8F0;border-radius:10px;padding:14px}
      .pst-tabs{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px}
      .pst-tab{flex:1;min-width:95px;padding:8px 10px;border:1px solid #CBD5E1;border-radius:7px;background:#FFF;color:#00388C;font-weight:700;font-size:12px;cursor:pointer}
      .pst-tab.active{background:#00388C;color:#FFF;border-color:#00388C}
      .pst-fld{margin-bottom:10px}
      .pst-fld label{display:block;font-size:11.5px;font-weight:700;color:#334155;margin-bottom:4px}
      .pst-inp,.pst-sel,.pst-ta{width:100%;box-sizing:border-box;padding:7px 10px;border:1px solid #CBD5E1;border-radius:6px;font-size:13px;background:#FFF}
      .pst-btn{padding:8px 14px;border:none;border-radius:7px;font-size:13px;font-weight:700;cursor:pointer;color:#FFF;background:#00388C}
      .pst-btn.green{background:#4FA300}.pst-btn.red{background:#E10600}
      .pst-stage-wrap{overflow-x:auto;display:flex;justify-content:center;padding:12px;background:#F1F5F9;border-radius:10px;border:1px solid #CBD5E1}
      #pst-stage{width:540px;height:675px;min-width:540px;background:#FFF;position:relative;overflow:hidden;box-shadow:0 10px 28px rgba(0,56,140,.15);display:flex;flex-direction:column;justify-content:space-between}
    `;
    document.head.appendChild(st);
  }

  if (!Array.isArray(window.A_MEMS) || !window.A_MEMS.length) {
    const { data } = await sb.from('members').select('*').order('full_name', { ascending: true });
    window.A_MEMS = data || [];
  }
  if (!Array.isArray(window.A_DES) || !window.A_DES.length) {
    const { data } = await sb.from('member_designations').select('*');
    window.A_DES = data || [];
  }
  if (!window.A_VAULT_SIGS || (Array.isArray(window.A_VAULT_SIGS) && !window.A_VAULT_SIGS.length)) {
    const { data } = await sb.from('portal_signatures').select('*');
    if (Array.isArray(data)) {
      const m = {};
      data.forEach(r => { m[r.sig_key || r.slot_key || r.key || r.id] = r; });
      window.A_VAULT_SIGS = m;
    }
  }
  if (!_PST.memberId && window.A_MEMS.length) _PST.memberId = window.A_MEMS[0].id;

  host.innerHTML = `
    <div class="pst-wrap">
      <div class="pst-head">
        <div>
          <div style="font-size:16px;font-weight:800;">HBAYEF পোস্টার স্টুডিও (৪:৫ HD)</div>
          <div style="font-size:12px;opacity:.9;">জন্মদিন, একক অ্যাওয়ার্ড ও টপ ৩ লিডারবোর্ড — ১০৮০×১৩৫০ PNG ডাউনলোড</div>
        </div>
        <button class="pst-btn green" onclick="pstDownloadPNG()">HD PNG ডাউনলোড</button>
      </div>
      <div class="pst-grid">
        <div class="pst-card" id="pst-controls"></div>
        <div class="pst-stage-wrap"><div id="pst-stage"></div></div>
      </div>
    </div>`;

  pstRenderControls();
  pstRenderPreview();
};

window.pstSetMode = function(mode) {
  _PST.mode = mode;
  if (mode === 'birthday') {
    _PST.badgeText = 'HAPPY BIRTHDAY';
    _PST.title = 'শুভ জন্মদিন';
    _PST.subtitle = 'HBAYEF পরিবারের পক্ষ থেকে আন্তরিক শুভেচ্ছা ও শুভকামনা';
    _PST.wishText = 'আপনার আগামী দিনগুলো হোক আনন্দময়, সফল ও অনুপ্রেরণাদায়ী।';
    _PST.sigSet = 'none';
  } else if (mode === 'award_solo') {
    _PST.badgeText = 'OFFICIAL RECOGNITION';
    _PST.title = 'BEST BOARD MEMBER';
    _PST.subtitle = 'অসামান্য সাংগঠনিক অবদান ও নেতৃত্বের স্বীকৃতিস্বরূপ';
    _PST.metricText = 'অর্জিত পয়েন্ট: ৪৮০ | GPA 5.00';
    _PST.sigSet = 'cert';
  } else {
    _PST.badgeText = 'TOP 3 PERFORMERS';
    _PST.title = 'সেরা ৩ লিডারবোর্ড সম্মাননা';
    _PST.subtitle = 'মাসিক ও বার্ষিক সাংগঠনিক পারফরম্যান্স র‍্যাংকিং';
    _PST.sigSet = 'cert';
  }
  pstRenderControls();
  pstRenderPreview();
};
window.pstRenderControls = function() {
  const box = document.getElementById('pst-controls');
  if (!box) return;
  const orgOpts = _PST_ORGS.map(o => `<option value="${o.key}" ${_PST.org===o.key?'selected':''}>${o.label}</option>`).join('');
  const memOpts = `<option value="">-- মেম্বার নির্বাচন করুন --</option>` +
    (window.A_MEMS || []).map(m => `<option value="${m.id}" ${String(_PST.memberId)===String(m.id)?'selected':''}>${_pstEsc(m.full_name||m.name)} (${_pstEsc(m.member_code||m.code||'')})</option>`).join('');

  let extra = '';
  if (_PST.mode === 'award_top3') {
    const yrOpts = [2026, 2027, 2028].map(y => `<option value="${y}" ${_PST.top3Year===y?'selected':''}>${y}</option>`).join('');
    const mnOpts = `<option value="">বার্ষিক (সারা বছর)</option>` + _PST_MONTHS.map((m, i) => `<option value="${i+1}" ${String(_PST.top3Month)===String(i+1)?'selected':''}>${m}</option>`).join('');
    extra = `
      <div style="background:#F8FAFC;border:1px solid #E2E8F0;padding:10px;border-radius:8px;margin-bottom:10px;">
        <div style="font-size:12px;font-weight:800;color:#00388C;margin-bottom:6px;">লিডারবোর্ড থেকে অটো টপ ৩ আনুন</div>
        <div style="display:flex;gap:6px;margin-bottom:8px;">
          <select class="pst-sel" onchange="_PST.top3Year=+this.value">${yrOpts}</select>
          <select class="pst-sel" onchange="_PST.top3Month=this.value">${mnOpts}</select>
        </div>
        <button class="pst-btn green" style="width:100%;" onclick="pstAutoLoadTop3()">টপ ৩ অটো লোড করুন</button>
      </div>
      ${[0, 1, 2].map(idx => {
        const cur = _PST.top3[idx] || {};
        const opts = `<option value="">-- র‍্যাংক #${idx+1} --</option>` + (window.A_MEMS || []).map(m =>
          `<option value="${m.id}" ${String(cur.memberId)===String(m.id)?'selected':''}>${_pstEsc(m.full_name||m.name)}</option>`).join('');
        return `<div class="pst-fld" style="display:grid;grid-template-columns:1fr 82px;gap:6px;">
          <select class="pst-sel" onchange="_PST.top3[${idx}].memberId=this.value;_PST.top3[${idx}].photo='';pstRenderPreview()">${opts}</select>
          <input class="pst-inp" placeholder="পয়েন্ট" value="${_pstEsc(cur.pts)}" oninput="_PST.top3[${idx}].pts=this.value;pstRenderPreview()">
        </div>`;
      }).join('')}`;
  } else {
    extra = `
      <div class="pst-fld"><label>মেম্বার নির্বাচন</label>
        <select class="pst-sel" onchange="_PST.memberId=this.value;_PST.photoOverride='';pstRenderPreview()">${memOpts}</select>
      </div>
      <div class="pst-fld"><label>কাস্টম ছবি আপলোড (ঐচ্ছিক)</label>
        <input type="file" accept="image/*" class="pst-inp" onchange="pstPickPhoto(this)">
      </div>
      ${_PST.mode==='award_solo'
        ? `<div class="pst-fld"><label>পয়েন্ট / GPA ব্যাজ</label><input class="pst-inp" value="${_pstEsc(_PST.metricText)}" oninput="_PST.metricText=this.value;pstRenderPreview()"></div>`
        : `<div class="pst-fld"><label>শুভেচ্ছা বার্তা</label><textarea rows="2" class="pst-ta" oninput="_PST.wishText=this.value;pstRenderPreview()">${_pstEsc(_PST.wishText)}</textarea></div>`}`;
  }

  box.innerHTML = `
    <div class="pst-tabs">
      <button class="pst-tab ${_PST.mode==='birthday'?'active':''}" onclick="pstSetMode('birthday')">জন্মদিন</button>
      <button class="pst-tab ${_PST.mode==='award_solo'?'active':''}" onclick="pstSetMode('award_solo')">একক অ্যাওয়ার্ড</button>
      <button class="pst-tab ${_PST.mode==='award_top3'?'active':''}" onclick="pstSetMode('award_top3')">টপ ৩ পোস্টার</button>
    </div>
    <div class="pst-fld"><label>অর্গানাইজেশন</label>
      <select class="pst-sel" onchange="_PST.org=this.value;pstRenderPreview()">${orgOpts}</select>
    </div>
    <div class="pst-fld"><label>টপ ব্যাজ টেক্সট</label>
      <input class="pst-inp" value="${_pstEsc(_PST.badgeText)}" oninput="_PST.badgeText=this.value;pstRenderPreview()">
    </div>
    <div class="pst-fld"><label>মূল শিরোনাম</label>
      <input class="pst-inp" value="${_pstEsc(_PST.title)}" oninput="_PST.title=this.value;pstRenderPreview()">
    </div>
    <div class="pst-fld"><label>সাব-টাইটেল</label>
      <input class="pst-inp" value="${_pstEsc(_PST.subtitle)}" oninput="_PST.subtitle=this.value;pstRenderPreview()">
    </div>
    <div class="pst-fld"><label>মাস / সময়কাল</label>
      <input class="pst-inp" value="${_pstEsc(_PST.periodText)}" oninput="_PST.periodText=this.value;pstRenderPreview()">
    </div>
    ${extra}
    <div class="pst-fld"><label>স্বাক্ষর (Signature Vault)</label>
      <select class="pst-sel" onchange="_PST.sigSet=this.value;pstRenderPreview()">
        <option value="none" ${_PST.sigSet==='none'?'selected':''}>স্বাক্ষর ছাড়া</option>
        <option value="cert" ${_PST.sigSet==='cert'?'selected':''}>সার্টিফিকেট সিগনেচার (১–৩)</option>
        <option value="election" ${_PST.sigSet==='election'?'selected':''}>ইলেকশন কমিশন সিগনেচার</option>
      </select>
    </div>`;
};

window.pstPickPhoto = function(input) {
  const f = input.files && input.files[0];
  if (!f) return;
  const rd = new FileReader();
  rd.onload = () => { _PST.photoOverride = rd.result; pstRenderPreview(); };
  rd.readAsDataURL(f);
};

window.pstAutoLoadTop3 = async function() {
  const { data, error } = await sb.rpc('get_points_leaderboard', {
    p_year: _PST.top3Year,
    p_month: _PST.top3Month ? Number(_PST.top3Month) : null
  });
  let rows = Array.isArray(data) ? data : [];
  if (error || !rows.length) {
    let q = sb.from('member_monthly_points').select('member_id,points').eq('point_year', _PST.top3Year);
    if (_PST.top3Month) q = q.eq('point_month', Number(_PST.top3Month));
    const { data: raw } = await q;
    const sums = {};
    (raw || []).forEach(r => { sums[r.member_id] = (sums[r.member_id] || 0) + Number(r.points || 0); });
    rows = Object.keys(sums).map(id => ({ member_id: id, total_points: sums[id] })).sort((a, b) => b.total_points - a.total_points);
  }
  if (!rows.length) return _pstToast('এই সময়ের জন্য কোনো পয়েন্ট পাওয়া যায়নি।', 'err');
  [0, 1, 2].forEach(i => {
    const r = rows[i];
    _PST.top3[i] = r ? { memberId: r.member_id, pts: `${r.total_points ?? r.points ?? 0} PTS`, photo: '' } : { memberId: '', pts: '', photo: '' };
  });
  _PST.periodText = _PST.top3Month ? `${_PST_MONTHS[Number(_PST.top3Month)-1]} ${_PST.top3Year}` : `বার্ষিক র‍্যাংকিং ${_PST.top3Year}`;
  pstRenderControls();
  pstRenderPreview();
  _pstToast('টপ ৩ অটো লোড হয়েছে!');
};

function _pstAvatarHtml(url, name, size, borderCol) {
  const init = (name || 'H').trim().charAt(0).toUpperCase();
  if (url) {
    return `<img src="${_pstEsc(url)}" crossorigin="anonymous" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover;border:4px solid ${borderCol};background:#FFF;display:block;margin:0 auto;">`;
  }
  return `<div style="width:${size}px;height:${size}px;border-radius:50%;border:4px solid ${borderCol};background:#00388C;color:#FFF;display:flex;align-items:center;justify-content:center;font-size:${Math.round(size*0.38)}px;font-weight:900;margin:0 auto;">${_pstEsc(init)}</div>`;
}

window.pstRenderPreview = function() {
  const st = document.getElementById('pst-stage');
  if (!st) return;
  const org = _pstOrgMeta(_PST.org);
  const headerHtml = `
    <div style="background:#00388C;color:#FFF;padding:16px 22px;display:flex;align-items:center;justify-content:space-between;border-bottom:5px solid #4FA300;">
      <div style="display:flex;align-items:center;gap:12px;">
        ${org.logoUrl
          ? `<img src="${_pstEsc(org.logoUrl)}" crossorigin="anonymous" style="width:46px;height:46px;object-fit:contain;background:#FFF;border-radius:8px;padding:3px;">`
          : `<div style="width:44px;height:44px;border-radius:8px;background:#FFF;color:#00388C;font-weight:900;display:flex;align-items:center;justify-content:center;font-size:18px;">H</div>`}
        <div>
          <div style="font-size:15px;font-weight:900;letter-spacing:.4px;">${_pstEsc(org.name)}</div>
          <div style="font-size:10px;opacity:.88;">${_pstEsc(org.sub)}</div>
        </div>
      </div>
      <div style="background:#E10600;color:#FFF;font-size:10px;font-weight:800;padding:5px 10px;border-radius:999px;letter-spacing:.5px;">${_pstEsc(_PST.periodText)}</div>
    </div>`;

  let bodyHtml = '';
  if (_PST.mode === 'award_top3') {
    const rankCols = ['#4FA300', '#00388C', '#E10600'];
    const cards = [0, 1, 2].map(i => {
      const slot = _PST.top3[i] || {};
      const m = _pstGetMember(slot.memberId);
      const nm = m ? (m.full_name || m.name) : `র‍্যাংক #${i+1} মেম্বার`;
      const dg = m ? _pstDesig(m.id) : 'HBAYEF Board Member';
      const ph = slot.photo || (m ? (m.photo_url || m.avatar_url || '') : '');
      return `<div style="display:flex;align-items:center;gap:12px;background:#F8FAFC;border:1.5px solid ${i===0?'#4FA300':'#CBD5E1'};border-left:6px solid ${rankCols[i]};border-radius:10px;padding:10px 14px;">
        <div style="min-width:34px;height:34px;border-radius:8px;background:${rankCols[i]};color:#FFF;font-weight:900;font-size:16px;display:flex;align-items:center;justify-content:center;">#${i+1}</div>
        ${_pstAvatarHtml(ph, nm, 54, rankCols[i])}
        <div style="flex:1;min-width:0;">
          <div style="font-size:15px;font-weight:900;color:#00388C;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${_pstEsc(nm)}</div>
          <div style="font-size:10.5px;color:#475569;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${_pstEsc(dg)}</div>
        </div>
        <div style="background:#00388C;color:#FFF;padding:5px 10px;border-radius:6px;font-size:12px;font-weight:800;white-space:nowrap;">${_pstEsc(slot.pts || '0 PTS')}</div>
      </div>`;
    }).join('');

    bodyHtml = `<div style="flex:1;padding:18px 24px;display:flex;flex-direction:column;justify-content:center;gap:10px;">
      <div style="text-align:center;">
        <span style="display:inline-block;background:#4FA300;color:#FFF;font-size:10.5px;font-weight:800;padding:4px 12px;border-radius:999px;letter-spacing:.8px;">${_pstEsc(_PST.badgeText)}</span>
        <div style="font-size:24px;font-weight:900;color:#00388C;margin-top:6px;">${_pstEsc(_PST.title)}</div>
        <div style="font-size:12px;color:#475569;margin-top:2px;">${_pstEsc(_PST.subtitle)}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;margin-top:6px;">${cards}</div>
    </div>`;
  } else {
    const m = _pstGetMember(_PST.memberId);
    const nm = m ? (m.full_name || m.name) : 'মেম্বারের নাম';
    const dg = m ? _pstDesig(m.id) : 'Central Board Member';
    const ph = _PST.photoOverride || (m ? (m.photo_url || m.avatar_url || '') : '');
    const accent = _PST.mode === 'birthday' ? '#E10600' : '#4FA300';

    bodyHtml = `<div style="flex:1;padding:20px 28px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">
      <span style="display:inline-block;background:${accent};color:#FFF;font-size:11px;font-weight:800;padding:5px 14px;border-radius:999px;letter-spacing:1px;">${_pstEsc(_PST.badgeText)}</span>
      <div style="font-size:28px;font-weight:900;color:#00388C;margin:8px 0 4px;line-height:1.15;">${_pstEsc(_PST.title)}</div>
      <div style="font-size:12px;color:#475569;max-width:430px;margin-bottom:16px;">${_pstEsc(_PST.subtitle)}</div>
      <div style="padding:6px;border-radius:50%;border:3px dashed #00388C;margin-bottom:14px;">
        ${_pstAvatarHtml(ph, nm, 168, accent)}
      </div>
      <div style="font-size:22px;font-weight:900;color:#00388C;">${_pstEsc(nm)}</div>
      <div style="font-size:12.5px;font-weight:700;color:#4FA300;margin-top:3px;">${_pstEsc(dg)}</div>
      ${_PST.mode === 'award_solo' && _PST.metricText
        ? `<div style="margin-top:12px;background:#00388C;color:#FFF;padding:7px 18px;border-radius:8px;font-size:13px;font-weight:800;">${_pstEsc(_PST.metricText)}</div>`
        : `<div style="margin-top:12px;background:#F8FAFC;border-left:4px solid #4FA300;padding:10px 14px;border-radius:6px;font-size:12px;color:#334155;max-width:430px;">${_pstEsc(_PST.wishText)}</div>`}
    </div>`;
  }

  const footerHtml = `
    <div>
      ${_pstRenderSigsHtml(_PST.sigSet)}
      <div style="background:#00388C;color:#FFF;padding:9px 20px;display:flex;justify-content:space-between;align-items:center;font-size:10px;border-top:3px solid #E10600;">
        <span style="font-weight:700;">HBAYEF Foundation OS · Official Digital Publication</span>
        <span style="color:#6DD400;font-weight:800;">hbayef-official</span>
      </div>
    </div>`;

  st.innerHTML = headerHtml + bodyHtml + footerHtml;
};

async function _pstEnsureH2C() {
  if (typeof window.html2canvas === 'function') return true;
  return new Promise(resolve => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js';
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.head.appendChild(s);
  });
}

window.pstDownloadPNG = async function() {
  const stage = document.getElementById('pst-stage');
  if (!stage) return;
  _pstToast('HD পোস্টার (১০৮০×১৩৫০) তৈরি হচ্ছে...');
  const ok = await _pstEnsureH2C();
  if (!ok) return _pstToast('html2canvas লোড ব্যর্থ হয়েছে। ইন্টারনেট চেক করুন।', 'err');
  try {
    const canvas = await window.html2canvas(stage, { scale: 2, useCORS: true, backgroundColor: '#FFFFFF' });
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `HBAYEF_${_PST.mode}_${Date.now()}.png`;
    a.click();
    _pstToast('HD পোস্টার ডাউনলোড সম্পন্ন!');
  } catch (e) {
    _pstToast('ছবি CORS সমস্যার কারণে ব্যর্থ হলে কাস্টম ছবি আপলোড করে আবার চেষ্টা করুন।', 'err');
  }
};
