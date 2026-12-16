/* HBAYEF Foundation OS — Public Election Hub (election-public.js) */
window.EL_STATE = window.EL_STATE || {
  view: 'home',
  elections: [],
  notices: [],
  ecTeam: [],
  activeElId: '',
  candidates: [],
  picks: [],
  voterCreds: null,
  lastReceipt: null
};

const _EL_POSITIONS = [
  'Central President',
  'Vice President',
  'Board Administration, Discipline & Member Affairs Commissioner'
];

function _el$(id) {
  return document.getElementById(id);
}

function _elEsc(s) {
  if (typeof window.esc === 'function') return window.esc(s);
  return String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

function _elToast(msg, type = 'success') {
  if (typeof window.hbToast === 'function') return window.hbToast(msg, type === 'err' ? 'error' : type);
  alert(msg);
}

function _elSavedCreds() {
  if (EL_STATE.voterCreds?.identifier && EL_STATE.voterCreds?.password) return EL_STATE.voterCreds;
  if (typeof window.getSavedMemberCreds === 'function') {
    const sv = window.getSavedMemberCreds();
    if (sv?.identifier && sv?.password) return sv;
  }
  return null;
}

window.elSwitch = function(view) {
  EL_STATE.view = view || 'home';
  const map = { home: 'ev-home', nom: 'ev-nom', prof: 'ev-prof', vote: 'ev-vote' };
  Object.keys(map).forEach(k => {
    const el = _el$(map[k]);
    if (el) el.classList.toggle('hidden', k !== EL_STATE.view);
    const tb = _el$('et-' + k) || _el$('tab-' + k);
    if (tb) tb.className = 'btn bn ' + (k === EL_STATE.view ? 'btn-green' : 'btn-royal');
  });
  if (view === 'nom') renderNominationPage();
  if (view === 'vote') renderVotingSelector();
};

window.bootElectionHub = async function() {
  try {
    if (typeof window.hbBootCommon === 'function') await window.hbBootCommon();
  } catch (_) {}

  // Dynamic EC / HBAYEF Header Logo
  const hdrLogo = _el$('el-header-logo');
  if (hdrLogo && window.HB_ORG_MAP) {
    const ec = window.HB_ORG_MAP.HBAYEF_EC || window.HB_ORG_MAP.HBAYEF;
    const url = typeof ec === 'string' ? ec : (ec?.logo_url || ec?.logo || '');
    if (url) { hdrLogo.src = url; hdrLogo.classList.remove('hidden'); }
  }

  // Load Elections, Notices & EC Showcase in parallel
  const jobs = [
    sb.from('elections').select('*').order('created_at', { ascending: false }).then(r => {
      EL_STATE.elections = r.data || [];
      if (!EL_STATE.activeElId && EL_STATE.elections.length) {
        const open = EL_STATE.elections.find(e => ['voting', 'active', 'nomination', 'open'].includes(String(e.status || '').toLowerCase()));
        EL_STATE.activeElId = (open || EL_STATE.elections[0]).id;
      }
    }),
    sb.from('portal_team_showcase').select('*').eq('page_key', 'election_commission').eq('is_active', true).order('sort_order', { ascending: true }).then(r => {
      EL_STATE.ecTeam = r.data || [];
    }),
    sb.from('notices').select('*').order('created_at', { ascending: false }).limit(20).then(r => {
      EL_STATE.notices = r.data || [];
    })
  ];
  await Promise.allSettled(jobs);

  renderElectionList();
  renderPublicNotices();
  renderEcShowcase();
  bindProfileLookup();

  const tabParam = new URLSearchParams(location.search).get('tab');
  if (tabParam && ['home', 'nom', 'prof', 'vote'].includes(tabParam)) elSwitch(tabParam);
  else elSwitch('home');
};

window.renderElectionList = function() {
  const box = _el$('el-list');
  if (!box) return;
  if (!EL_STATE.elections.length) {
    box.innerHTML = '<div class="card-3d bn" style="text-align:center;color:#94A3B8">বর্তমানে কোনো ঘোষিত নির্বাচন নেই।</div>';
    return;
  }

  box.innerHTML = EL_STATE.elections.map(e => {
    const st = String(e.status || 'upcoming').toLowerCase();
    const isVote = st.includes('vot') || st === 'active';
    const isNom = st.includes('nom') || st === 'open';
    const badgeCls = isVote ? 'badge-green' : (isNom ? 'badge-blue' : 'badge-red');
    const stTxt = isVote ? 'ভোটগ্রহণ চলমান' : (isNom ? 'মনোনয়ন উন্মুক্ত' : (st.includes('pub') || st.includes('end') ? 'ফলাফল প্রকাশিত' : st.toUpperCase()));

    return `<div class="card-3d stack" style="border-top:4px solid ${isVote ? '#6DD400' : '#00388C'}">
      <div class="row-between">
        <span class="badge ${badgeCls} bn">${_elEsc(stTxt)}</span>
        <span style="font-size:11.5px;color:#94A3B8;font-weight:700">${_elEsc(e.term_label || '4-Month Term · 2027')}</span>
      </div>
      <div>
        <h3 style="font-size:18px;font-weight:800;color:#FFFFFF;margin:0">${_elEsc(e.title || e.name || 'HBAYEF Central Leadership Election')}</h3>
        ${e.description ? `<p class="bn" style="font-size:12.5px;color:#CBD5E1;margin-top:5px">${_elEsc(e.description)}</p>` : ''}
      </div>
      <div style="font-size:12px;color:#A6F456;line-height:1.6" class="bn">
        নির্বাচিত পদবী (৪ মাস): <b>Central President</b> • <b>Vice President</b> • <b>Board Administration, Discipline &amp; Member Affairs Commissioner</b>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px">
        ${isVote ? `<button onclick="EL_STATE.activeElId='${e.id}';elSwitch('vote')" class="btn btn-green bn">🗳️ গোপন ভোট দিন</button>` : ''}
        ${isNom ? `<button onclick="EL_STATE.activeElId='${e.id}';elSwitch('nom')" class="btn btn-royal bn">📝 মনোনয়ন জমা দিন</button>` : ''}
        <button onclick="elShowCandidatesModal('${e.id}')" class="btn btn-ghost bn">👥 প্রার্থী ও ফলাফল</button>
      </div>
    </div>`;
  }).join('');
};

window.renderPublicNotices = function() {
  const box = _el$('el-notices') || _el$('ec-notices');
  const ecOnly = (EL_STATE.notices || []).filter(n => {
    const hay = `${n.category || ''} ${n.organization || ''} ${n.title || ''}`.toLowerCase();
    return hay.includes('elect') || hay.includes('নির্বাচন') || hay.includes('ec');
  });
  const list = ecOnly.length ? ecOnly : (EL_STATE.notices || []).slice(0, 6);
  if (!box) return;
  box.innerHTML = list.length
    ? list.map(n => `<div style="padding:11px;border-radius:12px;background:rgba(3,12,28,0.72);border:1px solid rgba(109,212,0,0.22);margin-bottom:8px">
        <div class="bn" style="font-size:13.5px;font-weight:800;color:#6DD400">${_elEsc(n.title || 'নির্বাচন বিজ্ঞপ্তি')}</div>
        <div class="bn" style="font-size:12px;color:#CBD5E1;margin-top:4px;white-space:pre-line">${_elEsc(n.content || '')}</div>
      </div>`).join('')
    : '<div class="bn" style="font-size:12.5px;color:#94A3B8">কোনো নির্বাচন বিজ্ঞপ্তি নেই।</div>';
};

function renderEcShowcase() {
  let host = _el$('ec-team-box');
  if (!host) {
    const home = _el$('ev-home');
    if (!home) return;
    host = document.createElement('div');
    host.id = 'ec-team-box';
    host.className = 'card-3d stack';
    host.style.marginTop = '16px';
    home.appendChild(host);
  }
  if (!EL_STATE.ecTeam.length) {
    host.style.display = 'none';
    return;
  }
  host.style.display = '';
  host.innerHTML = `
    <div class="row-between">
      <div>
        <span class="badge badge-green">HBAYEF ELECTION COMMISSION</span>
        <h3 class="bn" style="font-size:18px;font-weight:800;color:#FFFFFF;margin:5px 0 0">কেন্দ্রীয় নির্বাচন কমিশন প্যানেল</h3>
      </div>
    </div>
    <div class="grid-3">
      ${EL_STATE.ecTeam.map(t => `<div style="padding:14px;border-radius:14px;background:rgba(3,12,28,0.78);border:1px solid rgba(109,212,0,0.28);text-align:center">
        ${t.photo_url
          ? `<img src="${_elEsc(t.photo_url)}" style="width:74px;height:74px;border-radius:50%;object-fit:cover;border:2px solid #6DD400;margin:0 auto 8px;display:block">`
          : `<div style="width:74px;height:74px;border-radius:50%;background:#00388C;color:#FFF;font-size:24px;font-weight:900;display:flex;align-items:center;justify-content:center;margin:0 auto 8px;border:2px solid #6DD400">${_elEsc((t.display_name || 'E').charAt(0))}</div>`}
        <div style="font-size:14.5px;font-weight:800;color:#FFF">${_elEsc(t.display_name)}</div>
        ${t.display_name_bn ? `<div class="bn" style="font-size:12px;color:#A6F456">${_elEsc(t.display_name_bn)}</div>` : ''}
        <div style="font-size:11.5px;color:#CBD5E1;margin-top:4px">${_elEsc(t.designation || '')}</div>
      </div>`).join('')}
    </div>`;
}
"bn" style="font-size:12px;color:#A7F3D0">ইমেইল (প্রোফাইল অ্যাক্সেসের জন্য) *</label><input id="nf-email" type="email" required placeholder="email@example.com" class="inp" /></div>
        <div><label class="bn" style="font-size:12px;color:#A7F3D0">মোবাইল নম্বর *</label><input id="nf-phone" required placeholder="01XXXXXXXXX" class="inp" /></div>
      </div>

      <div class="el-sec-bar bn">Section B: শিক্ষা ও পেশা (Education &amp; Occupation)</div>
      <div class="grid-2">
        <input id="nf-edu" required placeholder="শিক্ষাগত যোগ্যতা (Educational Qualification) *" class="inp bn" />
        <input id="nf-occ" required placeholder="বর্তমান পেশা (Current Occupation) *" class="inp bn" />
      </div>

      <div class="el-sec-bar bn">Section C: নেতৃত্ব ও যোগাযোগ মূল্যায়ন</div>
      <div class="stack">${SEC_C_QS.map((q, i) => `<div><label class="bn" style="display:block;font-size:12.5px;color:#FEF08A;margin-bottom:4px">${q} *</label><textarea id="nf-c${i}" rows="2" required class="inp bn" placeholder="আপনার উত্তর লিখুন..."></textarea></div>`).join('')}</div>

      <div class="el-sec-bar bn">Section D: সময় ও কর্মপরিকল্পনা (অঙ্গীকারসমূহ)</div>
      <div class="grid-3">
        <div><label class="bn" style="font-size:12px;color:#A7F3D0">দৈনিক কত ঘণ্টা সময় দিতে পারবেন? *</label><input id="nf-hrs" required placeholder="যেমন: ২–৩ ঘণ্টা" class="inp bn" /></div>
        <div style="font-size:12px"><div class="bn" style="color:#A7F3D0;margin-bottom:4px">নিয়মিত মিটিংয়ে উপস্থিত থাকতে পারবেন? *</div><label class="bn"><input type="radio" name="tc1" value="হ্যাঁ, নিয়মিত উপস্থিত থাকব" required> হ্যাঁ</label> &nbsp; <label class="bn"><input type="radio" name="tc1" value="জরুরি ক্ষেত্রে পূর্বে অবহিত করব"> শর্তসাপেক্ষে</label></div>
        <div style="font-size:12px"><div class="bn" style="color:#A7F3D0;margin-bottom:4px">পূর্ণ মেয়াদ (৪ মাস/১ বছর) সক্রিয় থাকবেন? *</div><label class="bn"><input type="radio" name="tc2" value="হ্যাঁ, পূর্ণ মেয়াদ সক্রিয় থাকব" required> হ্যাঁ, নিশ্চিত</label> &nbsp; <label class="bn"><input type="radio" name="tc2" value="সর্বোচ্চ চেষ্টা করব"> চেষ্টা করব</label></div>
      </div>
      <div class="stack">
        <input id="nf-cm1" required placeholder="অঙ্গীকার ১ (প্রধান কাজ ১) *" class="inp bn" />
        <input id="nf-cm2" required placeholder="অঙ্গীকার ২ (প্রধান কাজ ২) *" class="inp bn" />
        <input id="nf-cm3" required placeholder="অঙ্গীকার ৩ (প্রধান কাজ ৩) *" class="inp bn" />
      </div>

      <div class="el-sec-bar bn">Section E: শর্তাবলি ও অঙ্গীকারনামা (Agreements &amp; Declaration)</div>
      <div class="stack" style="gap:7px">
        ${SEC_E_RULES.map((r, i) => `<label class="bn" style="display:flex;gap:8px;align-items:flex-start;font-size:12.5px;color:#E2E8F0"><input id="nf-ag${i}" type="checkbox" required style="margin-top:4px;accent-color:#D4AF37"><span>${r}</span></label>`).join('')}
        <label class="bn" style="display:flex;gap:8px;align-items:flex-start;font-size:13px;font-weight:700;color:#FEF08A;padding-top:6px;border-top:1px solid rgba(255,255,255,.15)"><input id="nf-decl" type="checkbox" required style="margin-top:4px;accent-color:#6DD400"><span>আমি সজ্ঞানে ঘোষণা করছি যে উপরের সকল তথ্য সত্য ও নির্ভুল।</span></label>
        <input id="nf-sig-auto" readonly placeholder="অটো স্বাক্ষর (নাম ও সদস্য কোড থেকে পূরণ হবে)" class="inp bn" style="background:rgba(6,78,59,.45);color:#F5DC7B;font-weight:700" />
      </div>

      <button id="nf-submit" type="submit" class="btn el-gold bn" style="padding:13px;font-size:14.5px">✅ মনোনয়ন ফর্ম জমা দিন</button>
    </form>
  </div>`;

  $('nom-form').onsubmit = submitNominationForm;
}

function syncDeclSig() {
  const n = $('nf-name')?.value.trim() || '', c = $('nf-code')?.value.trim().toUpperCase() || '';
  if ($('nf-sig-auto')) $('nf-sig-auto').value = (n || c) ? `স্বাক্ষর: ${n} (${c})` : '';
}

async function submitNominationForm(e) {
  e.preventDefault();
  const btn = $('nf-submit'); btn.disabled = true; btn.textContent = 'জমা হচ্ছে...';
  try {
    const photoUrl = await hbUpload('election-assets', $('nf-photo').files[0], 'cand');
    const secC = {}; SEC_C_QS.forEach((q, i) => { secC['q' + (i + 1)] = $('nf-c' + i).value.trim(); });
    const payload = {
      election_id: $('nf-election').value, photo_url: photoUrl,
      full_name: $('nf-name').value.trim(), member_code: $('nf-code').value.trim().toUpperCase(),
      current_position: $('nf-pos').value.trim(), affiliated_org: $('nf-org').value,
      email: $('nf-email').value.trim().toLowerCase(), phone: $('nf-phone').value.trim(),
      education: $('nf-edu').value.trim(), occupation: $('nf-occ').value.trim(),
      sec_c: secC, daily_hours: $('nf-hrs').value.trim(),
      time_choice_1: document.querySelector('input[name="tc1"]:checked')?.value || '',
      time_choice_2: document.querySelector('input[name="tc2"]:checked')?.value || '',
      commitments: [$('nf-cm1').value.trim(), $('nf-cm2').value.trim(), $('nf-cm3').value.trim()],
      agreements: SEC_E_RULES
    };
    const { data, error } = await sb.rpc('submit_nomination', { p_data: payload });
    if (error) throw error;
    if (!data?.success) return hbToast(data?.error || 'জমা দেওয়া যায়নি', 'error');

    $('ev-nom').innerHTML = `<div class="card-3d stack" style="text-align:center;padding:30px">
      <div style="font-size:48px">✅</div>
      <h2 class="bn" style="color:#6DD400;font-size:22px;font-weight:800">মনোনয়ন সফলভাবে জমা হয়েছে!</h2>
      <p class="bn" style="font-size:14px;color:#E2E8F0">আপনার প্রার্থী নম্বর: <b style="color:#F5DC7B">#${data.candidate_number}</b></p>
      <p class="bn" style="font-size:13px;color:#A7F3D0">আপনার <b>Member Code (${esc(payload.member_code)})</b> ও <b>Email (${esc(payload.email)})</b> সংরক্ষণ করুন। "প্রার্থীর প্রোফাইল" ট্যাব থেকে যেকোনো সময় স্ট্যাটাস, প্রতীক ও স্লিপ ডাউনলোড করতে পারবেন।</p>
      <div><button onclick="$('pl-code').value='${esc(payload.member_code)}';$('pl-email').value='${esc(payload.email)}';elSwitch('prof')" class="btn el-gold bn">🪪 আমার প্রোফাইল দেখুন</button></div>
    </div>`;
    hbToast('মনোনয়ন সফলভাবে জমা হয়েছে!', 'success');
  } catch (err) { hbToast('সমস্যা: ' + err.message, 'error'); btn.disabled = false; btn.textContent = '✅ মনোনয়ন ফর্ম জমা দিন'; }
}
/* ============== NOMINATION HUB (PROFILE VERIFIED) ============== */
window.renderNominationPage = function() {
  const box = _el$('ev-nom');
  if (!box) return;
  const saved = _elSavedCreds();
  const elOpts = (EL_STATE.elections || []).map(e =>
    `<option value="${e.id}" ${String(EL_STATE.activeElId) === String(e.id) ? 'selected' : ''}>${_elEsc(e.title || e.name)} (${_elEsc(e.status || '')})</option>`).join('');
  const posOpts = _EL_POSITIONS.map(p => `<option value="${_elEsc(p)}">${_elEsc(p)}</option>`).join('');

  box.innerHTML = `
    <div class="card-3d stack" style="max-width:680px;margin:0 auto">
      <div class="row-between">
        <div>
          <span class="badge badge-blue">FORM: HBAYEF-CSB-NF-001</span>
          <h2 class="bn" style="font-size:20px;font-weight:800;color:#6DD400;margin:6px 0 2px">প্রার্থিতা মনোনয়ন ফরম</h2>
          <p class="bn" style="font-size:12.5px;color:#CBD5E1;margin:0">আপনার HBAYEF মেম্বার প্রোফাইল দিয়ে সরাসরি মনোনয়নপত্র জমা দিন।</p>
        </div>
        <button onclick="elSwitch('home')" class="btn btn-ghost bn">← ফিরে যান</button>
      </div>
      <form id="el-nom-form" class="stack" onsubmit="event.preventDefault();submitNominationForm();">
        <div>
          <label class="bn" style="font-size:12px;color:#A6F456;font-weight:700;display:block;margin-bottom:4px">নির্বাচন নির্বাচন করুন *</label>
          <select id="nf-el" class="inp" required>${elOpts || '<option value="">কোনো নির্বাচন নেই</option>'}</select>
        </div>
        <div>
          <label class="bn" style="font-size:12px;color:#A6F456;font-weight:700;display:block;margin-bottom:4px">প্রত্যাশিত পদবী *</label>
          <select id="nf-pos" class="inp" required>${posOpts}</select>
        </div>
        <div class="grid-2">
          <div>
            <label class="bn" style="font-size:12px;color:#CBD5E1;font-weight:700;display:block;margin-bottom:4px">মেম্বার কোড / ইমেইল *</label>
            <input id="nf-id" class="inp" required value="${_elEsc(saved?.identifier || '')}" placeholder="Member Code / Email" />
          </div>
          <div>
            <label class="bn" style="font-size:12px;color:#CBD5E1;font-weight:700;display:block;margin-bottom:4px">মেম্বার পাসওয়ার্ড *</label>
            <input id="nf-pw" type="password" class="inp" required value="${_elEsc(saved?.password || '')}" placeholder="Password" />
          </div>
        </div>
        <div>
          <label class="bn" style="font-size:12px;color:#CBD5E1;font-weight:700;display:block;margin-bottom:4px">নির্বাচনী ইশতেহার ও ৪ মাসের অঙ্গীকারনামা *</label>
          <textarea id="nf-man" rows="4" class="inp" required placeholder="নির্বাচিত হলে ৪ মাসে সংগঠনের জন্য কী করবেন..."></textarea>
        </div>
        <button id="nf-submit" type="submit" class="btn btn-green bn" style="padding:12px;font-size:14px">মনোনয়নপত্র জমা দিন</button>
      </form>
      <div id="nf-result"></div>
    </div>`;
};

window.submitNominationForm = async function() {
  const btn = _el$('nf-submit'), resBox = _el$('nf-result');
  const election_id = _el$('nf-el')?.value;
  const target_position = _el$('nf-pos')?.value;
  const identifier = (_el$('nf-id')?.value || '').trim();
  const password = (_el$('nf-pw')?.value || '').trim();
  const manifesto = (_el$('nf-man')?.value || '').trim();

  if (!election_id || !identifier || !password || !manifesto) {
    return _elToast('সবগুলো ঘর সঠিকভাবে পূরণ করুন।', 'err');
  }
  if (btn) { btn.disabled = true; btn.textContent = 'জমা দেওয়া হচ্ছে...'; }

  try {
    const { data, error } = await sb.rpc('submit_profile_nomination', {
      p_identifier: identifier,
      p_password: password,
      p_data: { election_id, target_position, manifesto }
    });
    if (error || data?.success === false) {
      throw new Error(data?.message || data?.error || error?.message || 'মনোনয়ন জমা ব্যর্থ হয়েছে।');
    }
    EL_STATE.voterCreds = { identifier, password };
    const candNo = data?.candidate_number || data?.id || 'SUBMITTED';
    _elToast(`মনোনয়ন গৃহীত হয়েছে! ক্যান্ডিডেট নম্বর: ${candNo}`, 'success');
    if (resBox) {
      resBox.innerHTML = `<div style="padding:14px;border-radius:12px;background:rgba(79,163,0,0.2);border:1.5px solid #6DD400;margin-top:8px" class="bn">
        <div style="font-weight:800;color:#6DD400;font-size:15px">✅ মনোনয়নপত্র সফলভাবে জমা হয়েছে!</div>
        <div style="font-size:13px;color:#FFF;margin-top:4px">ক্যান্ডিডেট রেফারেন্স নং: <b style="font-family:monospace">${_elEsc(candNo)}</b></div>
        <div style="font-size:12px;color:#CBD5E1;margin-top:4px">নির্বাচন কমিশন যাচাই শেষে চূড়ান্ত প্রার্থী তালিকা প্রকাশ করবে।</div>
      </div>`;
    }
    _el$('nf-man').value = '';
  } catch (e) {
    _elToast(e.message, 'err');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = 'মনোনয়নপত্র জমা দিন'; }
  }
};

/* ============== SECRET BALLOT VOTING (PROFILE VERIFIED) ============== */
window.renderVotingSelector = async function() {
  const box = _el$('ev-vote');
  if (!box) return;
  const elOpts = (EL_STATE.elections || []).map(e =>
    `<option value="${e.id}" ${String(EL_STATE.activeElId) === String(e.id) ? 'selected' : ''}>${_elEsc(e.title || e.name)} (${_elEsc(e.status || '')})</option>`).join('');

  box.innerHTML = `
    <div class="card-3d stack" style="max-width:740px;margin:0 auto">
      <div class="row-between">
        <div>
          <span class="badge badge-green">SECRET DIGITAL BALLOT</span>
          <h2 class="bn" style="font-size:20px;font-weight:800;color:#6DD400;margin:6px 0 2px">গোপন ডিজিটাল ভোটকেন্দ্র</h2>
          <p class="bn" style="font-size:12.5px;color:#CBD5E1;margin:0">মেম্বার প্রোফাইল যাচাই করে নিরাপদে ভোট দিন এবং তাৎক্ষণিক ভেরিফিকেশন রিসিট সংগ্রহ করুন।</p>
        </div>
        <button onclick="elSwitch('home')" class="btn btn-ghost bn">← ফিরে যান</button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
        <select id="vt-el-sel" class="inp" style="flex:1;min-width:220px" onchange="EL_STATE.activeElId=this.value;EL_STATE.picks=[];renderVotingGate()">${elOpts || '<option value="">কোনো নির্বাচন নেই</option>'}</select>
        <button onclick="renderVotingGate()" class="btn btn-royal bn">ব্যালট লোড করুন</button>
      </div>
      <div id="vt-gate"></div>
    </div>`;

  await renderVotingGate();
};

window.renderVotingGate = async function() {
  const gate = _el$('vt-gate');
  if (!gate) return;
  const curEl = (EL_STATE.elections || []).find(e => String(e.id) === String(EL_STATE.activeElId));
  if (!curEl) {
    gate.innerHTML = '<div class="bn" style="padding:16px;text-align:center;color:#94A3B8">অনুগ্রহ করে একটি নির্বাচন নির্বাচন করুন।</div>';
    return;
  }

  gate.innerHTML = '<div class="bn" style="padding:16px;text-align:center;color:#A6F456">প্রার্থী তালিকা লোড হচ্ছে...</div>';
  const { data: cands } = await sb
    .from('election_candidates')
    .select('*')
    .eq('election_id', curEl.id)
    .order('candidate_number', { ascending: true });

  EL_STATE.candidates = (cands || []).filter(c => !['rejected', 'withdrawn', 'disqualified'].includes(String(c.status || '').toLowerCase()));
  const saved = _elSavedCreds();
  const maxSel = Number(curEl.max_votes || curEl.max_choices || 3);

  if (EL_STATE.lastReceipt && String(EL_STATE.lastReceipt.electionId) === String(curEl.id)) {
    const rc = EL_STATE.lastReceipt.code;
    gate.innerHTML = `
      <div style="padding:18px;border-radius:14px;background:rgba(79,163,0,0.2);border:2px solid #6DD400;text-align:center" class="stack">
        <div class="bn" style="font-size:18px;font-weight:800;color:#6DD400">✅ আপনার গোপন ভোট সফলভাবে গৃহীত হয়েছে!</div>
        <div style="font-size:13px;color:#E2E8F0">Digital Voter Receipt Code:</div>
        <div style="font-size:20px;font-weight:900;font-family:monospace;color:#FFFFFF;background:rgba(0,56,140,0.65);padding:10px 16px;border-radius:10px;display:inline-block;margin:0 auto">${_elEsc(rc)}</div>
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:6px">
          <a target="_blank" href="verify.html?code=${encodeURIComponent(rc)}" class="btn btn-green bn">রিসিট যাচাই ও প্রিন্ট</a>
          <button onclick="navigator.clipboard?.writeText('${_elEsc(rc)}');_elToast('রিসিট কোড কপি হয়েছে!')" class="btn btn-royal bn">কোড কপি করুন</button>
        </div>
      </div>`;
    return;
  }

  const candHtml = EL_STATE.candidates.length
    ? EL_STATE.candidates.map(c => {
        const picked = EL_STATE.picks.includes(c.id);
        return `<div onclick="elToggleCandidate('${c.id}',${maxSel})" style="display:flex;align-items:center;gap:12px;padding:11px 13px;border-radius:12px;cursor:pointer;margin-bottom:8px;background:${picked ? 'rgba(79,163,0,0.22)' : 'rgba(3,12,28,0.72)'};border:1.5px solid ${picked ? '#6DD400' : 'rgba(255,255,255,0.14)'}">
          <input type="checkbox" ${picked ? 'checked' : ''} style="pointer-events:none;transform:scale(1.2)" />
          ${c.photo_url ? `<img src="${_elEsc(c.photo_url)}" style="width:44px;height:44px;border-radius:50%;object-fit:cover;border:2px solid #6DD400">` : ''}
          <div style="flex:1">
            <div style="font-size:14.5px;font-weight:800;color:#FFF">${_elEsc(c.full_name || c.candidate_name || c.name || 'Candidate')}</div>
            <div style="font-size:12px;color:#A6F456">${_elEsc(c.target_position || c.position || 'Central Leadership')} ${c.candidate_number ? '• ব্যালট #' + _elEsc(c.candidate_number) : ''}</div>
          </div>
        </div>`;
      }).join('')
    : '<div class="bn" style="padding:14px;color:#94A3B8;text-align:center">এই নির্বাচনে এখনো কোনো অনুমোদিত প্রার্থী পাওয়া যায়নি।</div>';

  gate.innerHTML = `
    <div class="stack" style="margin-top:8px">
      <div class="grid-2">
        <input id="vt-id" class="inp" value="${_elEsc(saved?.identifier || '')}" placeholder="ভোটার মেম্বার কোড / ইমেইল *" />
        <input id="vt-pw" type="password" class="inp" value="${_elEsc(saved?.password || '')}" placeholder="মেম্বার পাসওয়ার্ড *" />
      </div>
      <div class="row-between">
        <span class="bn" style="font-size:13px;color:#CBD5E1">সর্বোচ্চ <b>${maxSel}</b> জন প্রার্থী বাছাই করুন:</span>
        <span class="badge badge-green">নির্বাচিত: ${EL_STATE.picks.length} / ${maxSel}</span>
      </div>
      <div>${candHtml}</div>
      ${EL_STATE.candidates.length ? `<button id="vt-cast-btn" onclick="elSubmitPublicBallot('${curEl.id}')" class="btn btn-green bn" style="padding:13px;font-size:14.5px">🗳️ গোপন ব্যালট নিশ্চিত করুন</button>` : ''}
    </div>`;
};
window.elToggleCandidate = function(cid, maxSel) {
  const idx = EL_STATE.picks.indexOf(cid);
  if (idx >= 0) EL_STATE.picks.splice(idx, 1);
  else {
    if (EL_STATE.picks.length >= maxSel) return _elToast(`সর্বোচ্চ ${maxSel} জন প্রার্থী নির্বাচন করা যাবে।`, 'err');
    EL_STATE.picks.push(cid);
  }
  renderVotingGate();
};

window.elSubmitPublicBallot = async function(electionId) {
  const identifier = (_el$('vt-id')?.value || '').trim();
  const password = (_el$('vt-pw')?.value || '').trim();
  const btn = _el$('vt-cast-btn');
  if (!identifier || !password) return _elToast('ভোটার মেম্বার কোড এবং পাসওয়ার্ড দিন।', 'err');
  if (!EL_STATE.picks.length) return _elToast('কমপক্ষে একজন প্রার্থী নির্বাচন করুন।', 'err');
  if (!confirm('একবার ভোট দিলে আর পরিবর্তন করা যাবে না। আপনি কি নিশ্চিত?')) return;

  if (btn) { btn.disabled = true; btn.textContent = 'ভোট প্রক্রিয়াকরণ হচ্ছে...'; }
  try {
    const { data, error } = await sb.rpc('cast_profile_vote', {
      p_election_id: electionId,
      p_identifier: identifier,
      p_password: password,
      p_target_ids: EL_STATE.picks
    });
    if (error || data?.success === false) {
      throw new Error(data?.message || data?.error || error?.message || 'ভোট প্রদান ব্যর্থ হয়েছে।');
    }
    EL_STATE.voterCreds = { identifier, password };
    EL_STATE.lastReceipt = { electionId, code: data?.receipt_code || 'CONFIRMED' };
    EL_STATE.picks = [];
    _elToast('আপনার গোপন ভোট সফলভাবে গৃহীত হয়েছে!', 'success');
    await renderVotingGate();
  } catch (e) {
    _elToast(e.message, 'err');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = '🗳️ গোপন ব্যালট নিশ্চিত করুন'; }
  }
};

/* ============== CANDIDATES & PUBLISHED RESULTS VIEWER ============== */
window.elShowCandidatesModal = async function(electionId) {
  const curEl = (EL_STATE.elections || []).find(e => String(e.id) === String(electionId));
  const { data: cands } = await sb
    .from('election_candidates')
    .select('*')
    .eq('election_id', electionId)
    .order('votes_count', { ascending: false });

  const list = (cands || []).filter(c => !['rejected', 'withdrawn'].includes(String(c.status || '').toLowerCase()));
  const showVotes = ['published', 'completed', 'closed', 'ended'].includes(String(curEl?.status || '').toLowerCase()) || !!curEl?.results_published;

  let old = _el$('el-cand-modal');
  if (old) old.remove();

  const ov = document.createElement('div');
  ov.id = 'el-cand-modal';
  ov.style.cssText = 'position:fixed;inset:0;background:rgba(2,8,23,.82);z-index:9999;display:flex;align-items:center;justify-content:center;padding:14px;';
  ov.onclick = e => { if (e.target === ov) ov.remove(); };

  const rankTitles = ['১ম: Central President', '২য়: Vice President', '৩য়: Board Administration, Discipline & Member Affairs Commissioner'];
  ov.innerHTML = `<div class="card-3d stack" style="width:100%;max-width:640px;max-height:85vh;overflow-y:auto">
    <div class="row-between">
      <div>
        <h3 style="margin:0;color:#6DD400;font-size:18px;font-weight:800">${_elEsc(curEl?.title || 'প্রার্থী ও ফলাফল')}</h3>
        <div class="bn" style="font-size:12px;color:#CBD5E1">${showVotes ? 'চূড়ান্ত প্রকাশিত ফলাফল' : 'অনুমোদিত প্রার্থী তালিকা'}</div>
      </div>
      <button onclick="document.getElementById('el-cand-modal').remove()" class="btn btn-danger">বন্ধ করুন</button>
    </div>
    <div class="stack">
      ${list.length ? list.map((c, i) => `
        <div style="padding:11px 13px;border-radius:12px;background:rgba(3,12,28,0.8);border:1px solid ${showVotes && i < 3 ? '#6DD400' : 'rgba(255,255,255,0.12)'}" class="row-between">
          <div>
            <div style="font-size:14.5px;font-weight:800;color:#FFF">${showVotes ? '#' + (i + 1) + ' ' : ''}${_elEsc(c.full_name || c.candidate_name || c.name)}</div>
            <div style="font-size:12px;color:#A6F456">${_elEsc(c.target_position || c.position || '')}${c.candidate_number ? ' • নং ' + _elEsc(c.candidate_number) : ''}</div>
            ${showVotes && i < 3 ? `<div class="bn" style="font-size:11px;color:#93C5FD;margin-top:2px">🏆 নির্বাচিত: ${rankTitles[i]}</div>` : ''}
          </div>
          ${showVotes ? `<span class="badge badge-green" style="font-size:13px">${c.votes_count ?? 0} ভোট</span>` : `<span class="badge badge-blue">অনুমোদিত</span>`}
        </div>`).join('') : '<div class="bn" style="text-align:center;color:#94A3B8;padding:16px">কোনো প্রার্থী তালিকাভুক্ত নেই।</div>'}
    </div>
  </div>`;
  document.body.appendChild(ov);
};

/* ============== PROFILE / VOTER RECEIPT LOOKUP ============== */
function bindProfileLookup() {
  const resBox = _el$('prof-results');
  const codeInp = _el$('pl-code');
  const emailInp = _el$('pl-email');
  const form = codeInp?.closest('form') || emailInp?.closest('form');
  if (form) {
    form.onsubmit = e => { e.preventDefault(); elRunProfileLookup(); };
  }
  if (resBox && !resBox.innerHTML.trim()) {
    resBox.innerHTML = '<div class="bn" style="font-size:12.5px;color:#94A3B8">মেম্বার কোড, ইমেইল অথবা ভোট রিসিট কোড লিখে অনুসন্ধান করুন।</div>';
  }
}

window.elRunProfileLookup = async function() {
  const code = (_el$('pl-code')?.value || '').trim();
  const email = (_el$('pl-email')?.value || '').trim();
  const resBox = _el$('prof-results');
  if (!resBox) return;
  const q = code || email;
  if (!q) return _elToast('অনুগ্রহ করে কোড বা ইমেইল লিখুন।', 'err');

  resBox.innerHTML = '<div class="bn" style="color:#A6F456">তথ্য যাচাই করা হচ্ছে...</div>';

  // 1. Check Election Voter Receipt
  try {
    const { data: rec } = await sb.from('election_voter_receipts').select('*').ilike('receipt_code', q).maybeSingle();
    if (rec) {
      resBox.innerHTML = `<div style="padding:14px;border-radius:12px;background:rgba(79,163,0,0.18);border:1.5px solid #6DD400" class="stack">
        <div class="bn" style="font-weight:800;color:#6DD400">✅ বৈধ ডিজিটাল ভোট রিসিট (VERIFIED)</div>
        <div style="font-size:13px;color:#FFF">Receipt Code: <b style="font-family:monospace">${_elEsc(rec.receipt_code)}</b></div>
        <div style="font-size:12px;color:#CBD5E1">সময়: ${_elEsc(String(rec.voted_at || rec.created_at || '').replace('T', ' ').slice(0, 19))}</div>
        <a target="_blank" href="verify.html?code=${encodeURIComponent(rec.receipt_code)}" class="btn btn-green bn" style="width:fit-content">সম্পূর্ণ ভেরিফিকেশন স্লিপ</a>
      </div>`;
      return;
    }
  } catch (_) {}

  // 2. Check Candidate / Member Status
  try {
    const { data: cands } = await sb.from('election_candidates').select('*').or(`member_code.ilike.${q},email.ilike.${q},candidate_number.ilike.${q}`).limit(10);
    if (cands && cands.length) {
      resBox.innerHTML = cands.map(c => `<div style="padding:12px;border-radius:12px;background:rgba(3,12,28,0.78);border:1px solid rgba(109,212,0,0.3);margin-bottom:8px">
        <div class="row-between"><b style="color:#FFF">${_elEsc(c.full_name || c.candidate_name || '')}</b><span class="badge badge-green">${_elEsc(c.status || 'submitted')}</span></div>
        <div style="font-size:12px;color:#A6F456;margin-top:3px">${_elEsc(c.target_position || '')} • নং: ${_elEsc(c.candidate_number || 'Pending')}</div>
      </div>`).join('');
      return;
    }
  } catch (_) {}

  resBox.innerHTML = `<div class="bn" style="color:#FCA5A5">কোনো নির্বাচন রেকর্ড পাওয়া যায়নি। ডকুমেন্ট বা মেম্বার যাচাই করতে <a href="verify.html?code=${encodeURIComponent(q)}" style="color:#6DD400;font-weight:700">Verify Portal</a> ব্যবহার করুন।</div>`;
};

window.addEventListener('DOMContentLoaded', () => {
  if (_el$('el-list') || _el$('ev-home')) bootElectionHub();
});
