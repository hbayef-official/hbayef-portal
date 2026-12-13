/* HBAYEF Election Hub — Public Elections, Form HBAYEF-CSB-NF-001, Candidate Profile & Secret Ballot Voting */
let EL_SET = {}, EL_ALL = [], EL_PUB_NOTICES = [], EL_HIST = [];
let VOTE_EL = null, VOTE_CODE = '', VOTE_NAME = '', VOTE_PICKED = new Set();

const NOM_ORGS = [
  'HBAYEF (Main Foundation)',
  'TALENTOVA',
  'GENIUS X',
  'NB EXCELSTAR PLATFORM',
  'HBAYEF Central Supreme Board',
  'General Board Member'
];

const SEC_C_QS = [
  '১. HBAYEF-এর উন্নয়নে আপনার নেতৃত্বের মূল দৃষ্টিভঙ্গি (Leadership Vision) কী?',
  '২. কোনো সংকট বা মতবিরোধ দেখা দিলে আপনি কীভাবে নিরপেক্ষভাবে সমাধান করবেন?',
  '৩. টিমওয়ার্ক ও অন্যান্য সদস্যদের সাথে সমন্বয় করে কাজ করার ক্ষেত্রে আপনার কৌশল কী?',
  '৪. দায়িত্ব পালনে স্বচ্ছতা ও জবাবদিহিতা (Accountability) কীভাবে নিশ্চিত করবেন?',
  '৫. ফাউন্ডেশন ও উইংগুলোর (TALENTOVA, GENIUS X, NB EXCELSTAR PLATFORM) মধ্যে যোগাযোগ কীভাবে আরও শক্তিশালী করবেন?'
];

const SEC_E_RULES = [
  'আমি HBAYEF সংবিধান ও নির্বাচন কমিশনের সকল আচরণবিধি মেনে চলব।',
  'নির্বাচনী প্রচারণায় কোনো প্রকার অসত্য তথ্য বা ব্যক্তিগত আক্রমণ করব না।',
  'নির্বাচন কমিশন (EC) ও প্রধান নির্বাচন কমিশনারের (CEC) যেকোনো বৈধ সিদ্ধান্ত মেনে নেব।',
  'আমি নির্বাচিত হলে ফাউন্ডেশনের স্বার্থকে ব্যক্তিগত স্বার্থের ঊর্ধ্বে রাখব।',
  'আবেদনপত্রে প্রদত্ত আমার সকল তথ্য সত্য; কোনো তথ্য ভুল প্রমাণিত হলে প্রার্থিতা বাতিল হবে।',
  'নির্বাচনের ফলাফল যা-ই হোক না কেন, তা শান্তিপূর্ণ ও সম্মানজনকভাবে গ্রহণ করব।'
];

function elSwitch(tab) {
  ['home', 'nom', 'prof', 'vote'].forEach(t => {
    $('ev-' + t).classList.toggle('hidden', t !== tab);
    $('et-' + t).className = 'btn bn ' + (t === tab ? 'el-gold' : (t === 'vote' ? 'btn-green' : 'btn-royal'));
  });
  scrollTo({ top: 0, behavior: 'smooth' });
}

async function bootElectionHub() {
  await hbBootCommon();
  const [sR, eR, nR, hR] = await Promise.all([
    sb.from('election_settings').select('*').eq('id', 1).single(),
    sb.from('elections').select('*').order('created_at', { ascending: false }),
    sb.from('election_notices').select('*').eq('notice_type', 'custom_public').order('created_at', { ascending: false }),
    sb.from('election_leadership_history').select('*').order('election_year', { ascending: false }).order('rank_order', { ascending: true })
  ]);
  EL_SET = sR.data || {};
  EL_ALL = eR.data || [];
  EL_PUB_NOTICES = nR.data || [];
  EL_HIST = hR.data || [];

  const elLogo = EL_SET.logo_url || HB_ORG_MAP['HBAYEF']?.logo_url;
  if (elLogo && $('el-header-logo')) {
    $('el-header-logo').src = elLogo;
    $('el-header-logo').classList.remove('hidden');
  }

  renderElectionList();
  renderPublicNotices();
  renderLeadershipHistory();
  renderNominationPage();
  renderVotingSelector();

  const pCode = new URLSearchParams(location.search).get('profile');
  if (pCode) { $('pl-code').value = pCode; elSwitch('prof'); }
}

function renderElectionList() {
  $('el-list').innerHTML = EL_ALL.length ? EL_ALL.map(e => {
    const canNom = e.status === 'nomination_open' && e.election_type !== 'award_poll';
    const canVote = e.status === 'voting_open';
    return `<div class="card-3d card-lift stack" style="justify-content:space-between">
      <div>
        <div class="row-between">
          <span class="badge ${canVote ? 'badge-green' : (canNom ? 'badge-gold' : 'badge-blue')} bn">${esc(EL_STATUS_BN[e.status] || e.status)}</span>
          <span style="font-size:11.5px;color:#A7F3D0;font-weight:700">${esc(e.election_year)}${e.term_label ? ' • ' + esc(e.term_label) : ''}</span>
        </div>
        <h3 style="font-size:17px;font-weight:800;margin-top:8px;color:#fff">${esc(e.title)}</h3>
        <div style="font-size:12px;color:#F5DC7B;margin-top:3px">${esc(EL_TYPE_LABEL[e.election_type] || e.election_type)}</div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">
        ${canNom ? `<button onclick="openNomFor('${e.id}')" class="btn el-gold bn">📝 মনোনয়ন জমা দিন</button>` : ''}
        ${canVote ? `<button onclick="openVoteFor('${e.id}')" class="btn btn-green bn">🗳️ ভোট দিন</button>` : ''}
        <button onclick="elSwitch('prof')" class="btn btn-ghost bn">🪪 প্রার্থীর প্রোফাইল</button>
      </div>
    </div>`;
  }).join('') : '<div class="card-3d bn" style="grid-column:1/-1;text-align:center;color:#A7F3D0">বর্তমানে কোনো নির্বাচন তালিকাভুক্ত নেই।</div>';
}

function renderPublicNotices() {
  $('el-pub-notices').innerHTML = EL_PUB_NOTICES.length ? EL_PUB_NOTICES.map((n, i) => `
    <div onclick="showCustomNotice(${i})" style="padding:14px;border-radius:14px;background:rgba(2,18,14,.75);border:1px solid rgba(212,175,55,.3);cursor:pointer">
      <div class="row-between"><span class="badge badge-gold bn" style="font-size:10px">${esc(n.memo_no)}</span><span style="font-size:10.5px;color:#A7F3D0">${new Date(n.created_at).toLocaleDateString('bn-BD')}</span></div>
      <div class="bn" style="font-size:14.5px;font-weight:700;color:#FEF08A;margin-top:6px">${esc(n.title)}</div>
      <div class="bn" style="font-size:12px;color:#D1FAE5;margin-top:4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(n.content)}</div>
    </div>`).join('') : '<div class="bn" style="font-size:13px;color:#94A3B8">কোনো পাবলিক নোটিশ প্রকাশিত হয়নি।</div>';
}

function showCustomNotice(idx) { if (EL_PUB_NOTICES[idx]) elShowOfficialNotice(EL_PUB_NOTICES[idx], EL_SET); }

function renderLeadershipHistory() {
  if (!EL_HIST.length) {
    $('el-history').innerHTML = '<div class="bn" style="font-size:13px;color:#94A3B8">সাবেক নেতৃত্বের তালিকা এখনো যুক্ত হয়নি।</div>';
    return;
  }
  const groups = {};
  EL_HIST.forEach(h => {
    const k = `${h.election_year} — ${h.term_label}`;
    (groups[k] = groups[k] || []).push(h);
  });
  $('el-history').innerHTML = Object.entries(groups).map(([k, rows]) => `
    <div style="padding:14px;border-radius:14px;background:rgba(2,18,14,.72);border:1px solid rgba(212,175,55,.3)">
      <div style="font-size:14px;font-weight:800;color:#F5DC7B;margin-bottom:10px">📅 ${esc(k)}</div>
      <div class="grid-3">${rows.map(r => `<div style="display:flex;gap:10px;align-items:center;padding:10px;border-radius:12px;background:rgba(6,56,42,.55);border:1px solid rgba(255,255,255,.1)">
        <div style="width:48px;height:56px;border-radius:10px;overflow:hidden;border:1.5px solid #D4AF37;background:#fff;flex-shrink:0;display:flex;align-items:center;justify-content:center">${r.photo_url ? `<img src="${esc(r.photo_url)}" style="width:100%;height:100%;object-fit:contain">` : '👤'}</div>
        <div><div style="font-size:13.5px;font-weight:800;color:#fff">${esc(r.leader_name)}</div><div style="font-size:11px;color:#A6F456;font-weight:700">${esc(r.designation)}</div>${r.member_code ? `<div style="font-size:10px;color:#CBD5E1;font-family:monospace">${esc(r.member_code)}</div>` : ''}</div>
      </div>`).join('')}</div>
    </div>`).join('');
}

/* SECTION 2: OFFICIAL NOMINATION FORM (HBAYEF-CSB-NF-001) */
function openNomFor(elId) {
  elSwitch('nom');
  const sel = $('nf-election');
  if (sel) sel.value = elId;
}

function renderNominationPage() {
  const openEls = EL_ALL.filter(e => e.status === 'nomination_open' && e.election_type !== 'award_poll');
  const logo = EL_SET.logo_url || HB_ORG_MAP['HBAYEF']?.logo_url || '';
  if (!openEls.length) {
    $('ev-nom').innerHTML = '<div class="card-3d bn" style="text-align:center;padding:30px"><div style="font-size:34px">📋</div><h2 style="color:#F5DC7B;margin-top:8px">বর্তমানে কোনো নির্বাচনে মনোনয়ন জমা নেওয়া হচ্ছে না</h2><p style="font-size:13px;color:#A7F3D0;margin-top:6px">মনোনয়ন কার্যক্রম শুরু হলে এখানে অফিশিয়াল ফর্ম (HBAYEF-CSB-NF-001) উন্মুক্ত হবে।</p></div>';
    return;
  }

  $('ev-nom').innerHTML = `<div class="card-3d stack" style="padding:0;overflow:hidden">
    <div style="background:linear-gradient(135deg,#064E3B,#047857);padding:18px 22px;border-bottom:3px solid #D4AF37;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
      <div style="display:flex;align-items:center;gap:12px">
        ${logo ? `<img src="${esc(logo)}" style="width:54px;height:54px;border-radius:50%;background:#fff;padding:3px;object-fit:contain">` : ''}
        <div>
          <div style="font-size:17px;font-weight:800;color:#F5DC7B">CENTRAL ELECTION COMMISSION</div>
          <div style="font-size:12px;color:#ECFDF5">Hridoy Barua Akash Youth &amp; Education Foundation (HBAYEF)</div>
        </div>
      </div>
      <span class="badge badge-gold" style="font-family:monospace">Form ID: HBAYEF-CSB-NF-001</span>
    </div>

    <form id="nom-form" class="stack" style="padding:20px">
      <div>
        <label class="bn" style="display:block;font-size:12.5px;font-weight:700;color:#F5DC7B;margin-bottom:5px">নির্বাচন নির্বাচন করুন *</label>
        <select id="nf-election" required class="inp">${openEls.map(e => `<option value="${e.id}">${esc(e.title)}</option>`).join('')}</select>
      </div>

      <div class="el-sec-bar bn">Section A: প্রাথমিক তথ্য (Basic Information)</div>
      <div class="grid-2">
        <div><label class="bn" style="font-size:12px;color:#A7F3D0">পাসপোর্ট সাইজ ছবি *</label><input id="nf-photo" type="file" accept="image/*" required class="inp" /></div>
        <div><label class="bn" style="font-size:12px;color:#A7F3D0">পূর্ণ নাম (Full Name) *</label><input id="nf-name" required oninput="syncDeclSig()" placeholder="পূর্ণ নাম লিখুন" class="inp bn" /></div>
        <div><label class="bn" style="font-size:12px;color:#A7F3D0">সদস্য কোড (Member Code) *</label><input id="nf-code" required oninput="syncDeclSig()" placeholder="যেমন: HB-001" class="inp" /></div>
        <div><label class="bn" style="font-size:12px;color:#A7F3D0">বর্তমান পদবি *</label><input id="nf-pos" required placeholder="বর্তমান পদবি" class="inp bn" /></div>
        <div><label class="bn" style="font-size:12px;color:#A7F3D0">সংগঠন / প্যানেল *</label><select id="nf-org" required class="inp">${NOM_ORGS.map(o => `<option>${esc(o)}</option>`).join('')}</select></div>
        <div><label class="bn" style="font-size:12px;color:#A7F3D0">ইমেইল (প্রোফাইল অ্যাক্সেসের জন্য) *</label><input id="nf-email" type="email" required placeholder="email@example.com" class="inp" /></div>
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
