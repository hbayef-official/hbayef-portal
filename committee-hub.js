/* HBAYEF 7-Committee Hub & Lightweight Zero-Repeat Daily Quiz v66 (Block 1 of 5) */
const CH_LIST = [
  { key: 'education', icon: '🎓', short: 'শিক্ষা ও সংস্কৃতি', bn: 'শিক্ষা, সংস্কৃতি ও প্রতিযোগিতা বিষয়ক কমিটি', en: 'Education, Culture & Competition Committee', sub: 'মেধা বিকাশ, সংস্কৃতি চর্চা ও জাতীয় পর্যায়ের প্রতিযোগিতা', grad: 'linear-gradient(130deg,#061838 0%,#00388C 62%,#006A4E 100%)', acc: '#00388C', pill: '#D4AF37' },
  { key: 'blood', icon: '🩸', short: 'রক্তদান ও মানবিক', bn: 'স্বেচ্ছায় রক্তদান ও মানবিক সহায়তা কমিটি', en: 'Voluntary Blood Donation & Humanitarian Committee', sub: 'জরুরি রক্তের ব্যবস্থা ও মানবিক সহায়তা কার্যক্রম', grad: 'linear-gradient(130deg,#450A0A 0%,#991B1B 58%,#DC2626 100%)', acc: '#991B1B', pill: '#FCA5A5' },
  { key: 'environment', icon: '🌿', short: 'পরিবেশ ও বৃক্ষরোপণ', bn: 'পরিবেশ সুরক্ষা ও বৃক্ষরোপণ কমিটি', en: 'Environment Protection & Tree Plantation Committee', sub: 'সবুজ বাংলাদেশ গড়া, বৃক্ষরোপণ ও পরিবেশ সচেতনতা', grad: 'linear-gradient(130deg,#022C22 0%,#065F46 58%,#059669 100%)', acc: '#065F46', pill: '#6EE7B7' },
  { key: 'street_children', icon: '🤝', short: 'পথশিশু ও শীতবস্ত্র', bn: 'পথশিশু সহায়তা ও শীতবস্ত্র বিতরণ কমিটি', en: 'Street Children Support & Winter Clothing Committee', sub: 'পথশিশুদের শিক্ষা-খাদ্য সহায়তা ও শীতবস্ত্র বিতরণ', grad: 'linear-gradient(130deg,#0C2D48 0%,#0F4C5C 55%,#006A4E 100%)', acc: '#0F4C5C', pill: '#FBBF24' },
  { key: 'health', icon: '🩺', short: 'স্বাস্থ্য ও সচেতনতা', bn: 'স্বাস্থ্যসেবা ও সচেতনতা কমিটি', en: 'Healthcare & Awareness Committee', sub: 'প্রাথমিক স্বাস্থ্যসচেতনতা, ফ্রি ক্যাম্প ও মানবিক সেবা', grad: 'linear-gradient(130deg,#082F49 0%,#0369A1 58%,#0D9488 100%)', acc: '#0369A1', pill: '#67E8F9' },
  { key: 'skill', icon: '💼', short: 'দক্ষতা ও ক্যারিয়ার', bn: 'যুব দক্ষতা উন্নয়ন ও ক্যারিয়ার কমিটি', en: 'Youth Skill Development & Career Committee', sub: 'প্রযুক্তি, ক্যারিয়ার গাইডলাইন ও দক্ষ যুবসমাজ গঠন', grad: 'linear-gradient(130deg,#1E1B4B 0%,#3730A3 58%,#1D4ED8 100%)', acc: '#3730A3', pill: '#A5B4FC' },
  { key: 'debate_sports', icon: '🏆', short: 'নেতৃত্ব, বিতর্ক ও ক্রীড়া', bn: 'যুব নেতৃত্ব, বিতর্ক ও ক্রীড়া উন্নয়ন কমিটি', en: 'Youth Leadership, Debate & Sports Development Committee', sub: 'বিতর্ক চর্চা, ক্রীড়া বিকাশ ও আধুনিক যুব নেতৃত্ব', grad: 'linear-gradient(130deg,#061838 0%,#004D40 58%,#B45309 100%)', acc: '#004D40', pill: '#F5DC7B' }
];

window._CH = {
  key: 'education', actFilter: 'ALL',
  bundle: null, posts: [], quiz: null,
  member: null, myMonthAtts: [], todayAtt: null,
  qAnswers: {}, qOpen: false, qReview: false
};

const _cEl = id => document.getElementById(id);
const _cEsc = s => typeof esc === 'function' ? esc(s) : String(s ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
const _cToast = (m, t) => typeof hbToast === 'function' ? hbToast(m, t) : alert(m);

function chFmtDateBn(d) {
  if (!d) return '';
  try { return new Date(d + 'T00:00:00').toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' }); }
  catch (_) { return d; }
}

function chQuizGrade(pts) {
  const pct = Math.min(100, Math.round((Number(pts || 0) / 150) * 1000) / 10);
  if (pct >= 90) return 'A+ (5.00)';
  if (pct >= 80) return 'A (4.50)';
  if (pct >= 70) return 'A- (4.00)';
  if (pct >= 60) return 'B+ (3.50)';
  if (pct >= 50) return 'B (3.00)';
  if (pct >= 30) return 'C (2.00)';
  return 'D (1.00)';
}
/* HBAYEF 7-Committee Hub — Lightweight RPC Data Loader (Block 2 of 5) */
async function chSelect(key) {
  const valid = CH_LIST.find(c => c.key === key) || CH_LIST[0];
  _CH.key = valid.key;
  _CH.actFilter = 'ALL';
  try { history.replaceState(null, '', `?c=${encodeURIComponent(valid.key)}`); } catch (_) {}
  chRenderPills();
  chRenderHero();
  await chLoadCommitteeData();
}

async function chLoadCommitteeData() {
  const ck = _CH.key;
  _cEl('ch-msg').innerHTML = '<div class="card-3d bn" style="text-align:center;font-size:13px;color:#64748B">আজকের বার্তা লোড হচ্ছে...</div>';
  _cEl('ch-don').innerHTML = '';

  const jobs = [
    sb.rpc('get_committee_today_bundle', { p_committee_key: ck }).then(r => { _CH.bundle = r.data || null; }),
    sb.from('committee_posts').select('*').eq('committee_key', ck).eq('is_active', true).order('event_date', { ascending: false }).order('sort_order', { ascending: true }).then(r => { _CH.posts = r.data || []; })
  ];
  await Promise.allSettled(jobs);

  chRenderMsgCard();
  chRenderDonation();
  chRenderLeaders();
  chRenderGallery();
}

async function chLoadQuizOnce() {
  try {
    const { data } = await sb.rpc('get_daily_quiz_today');
    _CH.quiz = data || null;
  } catch (_) {}

  const sv = typeof getSavedMemberCreds === 'function' ? getSavedMemberCreds() : null;
  if (sv?.identifier && sv?.password && typeof hbMemberLogin === 'function') {
    try {
      const res = await hbMemberLogin(sv.identifier, sv.password);
      if (res?.success && res.member?.id) {
        _CH.member = res.member;
        const ym = (_CH.quiz?.date || new Date().toISOString().slice(0, 10)).slice(0, 7);
        const { data: atts } = await sb.from('daily_quiz_attempts').select('*').eq('member_id', res.member.id).eq('year_month', ym);
        _CH.myMonthAtts = atts || [];
        _CH.todayAtt = _CH.myMonthAtts.find(a => a.quiz_date === _CH.quiz?.date) || null;
      }
    } catch (_) {}
  }
  chRenderQuiz();
}

function chCopy(txt, label = 'কপি হয়েছে!') {
  navigator.clipboard?.writeText(txt).then(() => _cToast(label, 'success')).catch(() => prompt('কপি করুন:', txt));
}

window.addEventListener('DOMContentLoaded', async () => {
  try { await hbBootCommon(); } catch (_) {}
  const qk = new URLSearchParams(location.search).get('c') || new URLSearchParams(location.search).get('key') || 'education';
  await chSelect(qk);
  chLoadQuizOnce();
});
/* HBAYEF 7-Committee Hub — Pills, Themed Daily Message Card & Donation Box (Block 3 of 5) */
function chRenderPills() {
  const box = _cEl('ch-pills'); if (!box) return;
  box.innerHTML = CH_LIST.map(c => {
    const on = c.key === _CH.key;
    return `<button onclick="chSelect('${c.key}')" class="ch-pill bn ${on ? 'on' : ''}" style="${on ? `background:${c.acc}` : ''}">${c.icon} ${_cEsc(c.short)}</button>`;
  }).join('');
}

function chRenderHero() {
  const c = CH_LIST.find(x => x.key === _CH.key) || CH_LIST[0];
  _cEl('ch-hero').innerHTML = `<div class="ch-hero hb-dark-keep" style="background:${c.grad};border-bottom:3.5px solid ${c.pill}">
    <div style="display:flex;align-items:center;gap:14px">
      <div style="width:54px;height:54px;border-radius:14px;background:rgba(255,255,255,.16);border:1.5px solid rgba(255,255,255,.32);display:flex;align-items:center;justify-content:center;font-size:26px;flex-shrink:0">${c.icon}</div>
      <div>
        <h1 class="bn" style="font-size:20px;font-weight:800;color:#FFF;line-height:1.25">${_cEsc(c.bn)}</h1>
        <div style="font-size:11.5px;color:${c.pill};font-weight:700;margin-top:2px">${_cEsc(c.en)}</div>
        <div class="bn" style="font-size:12.5px;color:#E2E8F0;margin-top:4px">${_cEsc(c.sub)}</div>
      </div>
    </div>
  </div>`;
}

function chRenderMsgCard() {
  const box = _cEl('ch-msg'), b = _CH.bundle;
  const c = CH_LIST.find(x => x.key === _CH.key) || CH_LIST[0];
  const msg = b?.today_message;
  if (!msg) {
    box.innerHTML = `<div class="card-3d bn" style="text-align:center;font-size:13px;color:#64748B">💬 এই কমিটির প্রতিদিনের বার্তা অ্যাডমিন প্যানেল থেকে যুক্ত করলে প্রতিদিন অটো বদলাবে।</div>`;
    return;
  }
  const copyTxt = `${msg.title ? msg.title + ' — ' : ''}${msg.message} (${c.bn}, HBAYEF)`;
  box.innerHTML = `<div class="ch-msg-card hb-dark-keep" style="background:${c.grad};border:1.5px solid ${c.pill}">
    <div class="row-between" style="margin-bottom:8px">
      <span class="bn" style="padding:3px 10px;border-radius:999px;background:rgba(255,255,255,.16);font-size:11.5px;font-weight:800;color:${c.pill}">✨ আজকের বিশেষ বার্তা • #${b.day_serial}/${b.total_messages}</span>
      <span class="bn" style="font-size:11.5px;color:#E2E8F0">📅 ${chFmtDateBn(b.date)}</span>
    </div>
    ${msg.title ? `<div class="bn" style="font-size:16.5px;font-weight:800;color:#FFFFFF;margin-bottom:5px">${_cEsc(msg.title)}</div>` : ''}
    <div class="bn" style="font-size:14.5px;color:#F8FAFC;line-height:1.75;white-space:pre-line">${_cEsc(msg.message)}</div>
    <div style="margin-top:12px;padding-top:9px;border-top:1px solid rgba(255,255,255,.18);display:flex;justify-content:space-between;align-items:center;gap:8px">
      <span class="bn" style="font-size:11px;color:#CBD5E1">প্রতিদিন রাত ১২টায় নতুন বার্তা অটো আপডেট হয়</span>
      <button onclick="chCopy('${_cEsc(copyTxt).replace(/'/g, "\\'")}','আজকের বার্তা কপি হয়েছে!')" class="btn btn-ghost bn" style="padding:4px 10px;font-size:11.5px;background:rgba(255,255,255,.14);color:#FFF;border-color:rgba(255,255,255,.3)">📋 কপি</button>
    </div>
  </div>`;
}

function chRenderDonation() {
  const box = _cEl('ch-don'), st = _CH.bundle?.settings;
  if (!st || !st.donation_enabled) { box.innerHTML = ''; return; }
  box.innerHTML = `<div class="ch-don-card stack" style="gap:8px">
    <div class="row-between">
      <div class="bn" style="font-size:16px;font-weight:800;color:#92400E">🤲 ${_cEsc(st.donation_title || 'মানবিক সহায়তা ও অনুদান')}</div>
      <span class="badge badge-gold bn">সহায়তা চালু</span>
    </div>
    ${st.donation_details ? `<div class="bn" style="font-size:13px;color:#78350F;line-height:1.65;white-space:pre-line">${_cEsc(st.donation_details)}</div>` : ''}
    ${st.donation_number ? `<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;border-radius:10px;background:#FFFFFF;border:1px solid #F59E0B">
      <div class="bn" style="font-size:13px;color:#061838"><b>নম্বর / যোগাযোগ:</b> <span style="font-family:monospace;font-weight:800;color:#B45309">${_cEsc(st.donation_number)}</span></div>
      <button onclick="chCopy('${_cEsc(st.donation_number)}','নম্বর কপি হয়েছে!')" class="btn btn-green bn" style="padding:5px 12px;font-size:12px">📋 নম্বর কপি করুন</button>
    </div>` : ''}
  </div>`;
}
/* HBAYEF 7-Committee Hub — Zero-Repeat Daily Quiz Engine (Block 4 of 5) */
function chRenderQuiz() {
  const box = _cEl('ch-quiz'), qz = _CH.quiz;
  if (!box || !qz) return;
  const qs = Array.isArray(qz.questions) ? qz.questions : [];
  const monthPts = _CH.myMonthAtts.reduce((a, b) => a + Number(b.score || 0), 0);
  const boardPts = Math.round((monthPts / 150) * 30 * 10) / 10;
  const labels = ['A', 'B', 'C', 'D'];

  let bodyHtml = '';
  if (!qs.length) {
    bodyHtml = '<div class="bn" style="font-size:12.5px;color:#64748B;text-align:center">আজকের কুইজের প্রশ্ন এখনো প্রশ্ন ব্যাংকে যুক্ত হয়নি।</div>';
  } else if (!_CH.member) {
    bodyHtml = `<div class="row-between" style="background:#F8FAFC;border:1px solid #CBD5E1;border-radius:11px;padding:11px 14px">
      <span class="bn" style="font-size:12.5px;color:#334155">আজকের ৫ নম্বরের কুইজে অংশ নিতে মেম্বার পোর্টালে লগইন করুন।</span>
      <a href="member.html" class="btn btn-green bn">লগইন করুন</a>
    </div>`;
  } else if (_CH.todayAtt) {
    bodyHtml = `<div class="row-between" style="background:#ECFDF5;border:1px solid #006A4E;border-radius:11px;padding:11px 14px">
      <b class="bn" style="font-size:13.5px;color:#006A4E">✓ আজকের স্কোর: ${_CH.todayAtt.score} / ${_CH.todayAtt.total_questions}</b>
      <button onclick="_CH.qReview=!_CH.qReview;chRenderQuiz()" class="btn btn-royal bn" style="padding:6px 12px;font-size:12px">${_CH.qReview ? 'উত্তর লুকান' : 'উত্তর দেখুন'}</button>
    </div>`;
    if (_CH.qReview) {
      const myA = _CH.todayAtt.answers_json || {};
      bodyHtml += `<div class="stack" style="margin-top:8px">${qs.map((q, i) => {
        const opts = [q.option_a, q.option_b, q.option_c, q.option_d];
        const picked = myA[q.id];
        return `<div style="padding:10px 12px;border-radius:10px;background:#F8FAFC;border:1px solid #CBD5E1">
          <div class="bn" style="font-size:13px;font-weight:800;color:#061838">${i + 1}. ${_cEsc(q.question_text)}</div>
          <div class="bn" style="font-size:12px;color:#006A4E;font-weight:700;margin-top:4px">✓ সঠিক উত্তর: ${_cEsc(opts[q.correct_index] || '')}</div>
          ${picked !== undefined && picked !== q.correct_index ? `<div class="bn" style="font-size:11.5px;color:#DC2626">✗ আপনার উত্তর: ${_cEsc(opts[picked] || '')}</div>` : ''}
        </div>`;
      }).join('')}</div>`;
    }
  } else if (!_CH.qOpen) {
    bodyHtml = `<button onclick="_CH.qOpen=true;chRenderQuiz()" class="btn btn-green bn" style="width:100%;padding:11px">▶ আজকের কুইজ শুরু করুন (${qs.length} প্রশ্ন • ৫ নম্বর)</button>`;
  } else {
    bodyHtml = `<div class="stack">${qs.map((q, i) => {
      const opts = [q.option_a, q.option_b, q.option_c, q.option_d];
      return `<div style="padding:12px;border-radius:11px;background:#F8FAFC;border:1px solid #CBD5E1">
        <div class="bn" style="font-size:13.5px;font-weight:800;color:#061838;margin-bottom:8px">${i + 1}. ${_cEsc(q.question_text)}</div>
        <div class="grid-2">${opts.map((o, idx) => {
          const sel = _CH.qAnswers[q.id] === idx;
          return `<button type="button" onclick="_CH.qAnswers['${q.id}']=${idx};chRenderQuiz()" class="bn" style="text-align:left;padding:8px 10px;border-radius:9px;border:1.6px solid ${sel ? '#006A4E' : '#CBD5E1'};background:${sel ? '#ECFDF5' : '#FFFFFF'};color:#061838;font-size:12.5px;font-weight:${sel ? '800' : '600'};cursor:pointer">${labels[idx]}) ${_cEsc(o)}</button>`;
        }).join('')}</div>
      </div>`;
    }).join('')}<button id="ch-qsub" onclick="chSubmitQuiz()" class="btn btn-green bn" style="padding:11px">✓ কুইজ জমা দিন</button></div>`;
  }

  box.innerHTML = `<div class="card-3d stack">
    <div class="hb-dark-keep row-between" style="background:linear-gradient(125deg,#061838 0%,#006A4E 100%);padding:13px 16px;border-radius:12px;color:#FFF">
      <div><div class="bn" style="font-size:15.5px;font-weight:800">🧠 আজকের কুইজ (৫ নম্বর)</div><div style="font-size:11px;color:#CBD5E1;margin-top:2px">${_cEsc(qz.host_committee_name || 'HBAYEF')} • ${chFmtDateBn(qz.date)}</div></div>
      <span class="badge badge-gold bn">মাসিক ১৫০ নম্বর</span>
    </div>
    ${_CH.member ? `<div class="grid-3">
      <div class="ch-stat"><strong>${monthPts} / 150</strong><small class="bn">চলতি মাসের নম্বর</small></div>
      <div class="ch-stat"><strong style="color:#006A4E">${chQuizGrade(monthPts)}</strong><small class="bn">গ্রেড ও জিপিএ</small></div>
      <div class="ch-stat"><strong style="color:#00388C">+${boardPts} / 30</strong><small class="bn">বোর্ড পয়েন্ট</small></div>
    </div>` : ''}
    ${bodyHtml}
  </div>`;
}

async function chSubmitQuiz() {
  const qz = _CH.quiz, m = _CH.member;
  if (!qz?.questions?.length || !m?.id) return;
  const btn = _cEl('ch-qsub'); if (btn) { btn.disabled = true; btn.textContent = 'জমা হচ্ছে...'; }
  let score = 0;
  qz.questions.forEach(q => { if (_CH.qAnswers[q.id] === Number(q.correct_index)) score++; });
  const row = {
    quiz_date: qz.date, year_month: String(qz.date).slice(0, 7),
    member_id: m.id, member_code: m.member_code || '', member_name: m.full_name_en || '',
    score, total_questions: qz.questions.length, answers_json: _CH.qAnswers
  };
  const { error } = await sb.from('daily_quiz_attempts').insert(row);
  if (error && !String(error.message || '').toLowerCase().includes('duplicate')) {
    if (btn) { btn.disabled = false; btn.textContent = '✓ কুইজ জমা দিন'; }
    return _cToast('জমা ব্যর্থ: ' + error.message, 'error');
  }
  _CH.todayAtt = row;
  _CH.myMonthAtts = [..._CH.myMonthAtts.filter(a => a.quiz_date !== qz.date), row];
  _CH.qOpen = false;
  _cToast(`কুইজ সম্পন্ন! আপনার আজকের স্কোর: ${score}/${qz.questions.length}`, 'success');
  chRenderQuiz();
}
/* HBAYEF 7-Committee Hub — Leadership & Dated 2-Part Activity Gallery (Block 5 of 5) */
function chRenderLeaders() {
  const box = _cEl('ch-leaders'); if (!box) return;
  const list = _CH.posts.filter(p => p.post_type === 'leader');
  box.innerHTML = `<div class="card-3d stack">
    <div class="hb-dark-keep row-between" style="background:#006A4E;color:#FFF;padding:10px 14px;border-radius:10px">
      <b class="bn" style="font-size:15px">👥 নেতৃত্ব পরিচিতি</b>
      <span class="badge badge-gold bn">${list.length} জন</span>
    </div>
    ${list.length ? `<div class="grid-3">${list.map(l => `<div class="ch-ldr">
      ${l.image_url ? `<img src="${_cEsc(l.image_url)}" loading="lazy" decoding="async" alt="${_cEsc(l.title)}" />` : ''}
      <div class="bn" style="font-size:14px;font-weight:800;color:#061838">${_cEsc(l.title)}</div>
      ${l.subtitle ? `<div class="bn" style="font-size:12px;font-weight:700;color:#006A4E;margin-top:2px">${_cEsc(l.subtitle)}</div>` : ''}
      ${l.details ? `<div class="bn" style="font-size:11.5px;color:#475569;margin-top:4px">${_cEsc(l.details)}</div>` : ''}
    </div>`).join('')}</div>` : '<div class="bn" style="text-align:center;font-size:13px;color:#64748B;padding:8px 0">এই কমিটির নেতৃত্বের তথ্য অ্যাডমিন প্যানেল থেকে যুক্ত করুন।</div>'}
  </div>`;
}

function chRenderGallery() {
  const box = _cEl('ch-gallery'); if (!box) return;
  const all = _CH.posts.filter(p => p.post_type === 'activity');
  const isStreet = _CH.key === 'street_children';
  const tabs = isStreet
    ? [
        { k: 'ALL', l: 'সব' },
        { k: 'পথশিশু সহায়তা', l: '👶 পথশিশু সহায়তা' },
        { k: 'শীতবস্ত্র বিতরণ', l: '🧥 শীতবস্ত্র বিতরণ' }
      ]
    : [
        { k: 'ALL', l: 'সব' },
        { k: 'কার্যক্রম', l: '🌱 কার্যক্রম' },
        { k: 'বিজয়ী', l: '🏆 বিজয়ী / অর্জন' }
      ];

  const shown = _CH.actFilter === 'ALL' ? all : all.filter(a => a.sub_category === _CH.actFilter);

  box.innerHTML = `<div class="card-3d stack">
    <div class="hb-dark-keep row-between" style="background:#006A4E;color:#FFF;padding:10px 14px;border-radius:10px">
      <b class="bn" style="font-size:15px">${isStreet ? '🤝 পথশিশু সহায়তা ও শীতবস্ত্র বিতরণ কার্যক্রম' : '🖼️ কার্যক্রম ও অর্জন গ্যালারি'}</b>
      <span class="badge badge-gold bn">${shown.length}টি</span>
    </div>

    <div style="display:flex;flex-wrap:wrap;gap:7px">
      ${tabs.map(t => `<button onclick="_CH.actFilter='${t.k}';chRenderGallery()" class="btn bn ${_CH.actFilter === t.k ? 'btn-green' : 'btn-ghost'}" style="padding:5px 12px;font-size:12px">${t.l}</button>`).join('')}
    </div>

    ${shown.length ? `<div class="grid-2">${shown.map(a => `<div class="ch-act">
      ${a.image_url ? `<img src="${_cEsc(a.image_url)}" loading="lazy" decoding="async" alt="${_cEsc(a.title)}" />` : ''}
      <div style="padding:12px 14px;display:flex;flex-direction:column;gap:5px">
        <div class="row-between">
          <span class="badge badge-blue bn" style="font-size:10.5px">${_cEsc(a.sub_category || 'কার্যক্রম')}</span>
          <span class="bn" style="font-size:11.5px;font-weight:700;color:#006A4E">📅 ${chFmtDateBn(a.event_date)}</span>
        </div>
        <div class="bn" style="font-size:14.5px;font-weight:800;color:#061838">${_cEsc(a.title)}</div>
        ${a.details ? `<div class="bn" style="font-size:12.5px;color:#475569;line-height:1.55">${_cEsc(a.details)}</div>` : ''}
      </div>
    </div>`).join('')}</div>` : '<div class="bn" style="text-align:center;font-size:13px;color:#64748B;padding:12px 0">এই বিভাগে এখনো কোনো কার্যক্রম যুক্ত হয়নি।</div>'}
  </div>`;
}
/* HBAYEF 7-Committee Custom Logo Display v69 */
(function () {
  const _origLoad = window.chLoadCommitteeData;
  const _origHero = window.chRenderHero;
  if (typeof _origLoad !== 'function' || typeof _origHero !== 'function') return;

  window.chLoadCommitteeData = async function () {
    const ck = _CH.key;
    _CH.commLogo = '';
    await Promise.allSettled([
      _origLoad.apply(this, arguments),
      sb.from('committee_settings').select('donation_details').eq('committee_key', '_LOGO_' + ck).maybeSingle()
        .then(r => { if (_CH.key === ck) _CH.commLogo = r.data?.donation_details || ''; })
    ]);
    chRenderHero();
  };

  window.chRenderHero = function () {
    _origHero.apply(this, arguments);
    if (!_CH.commLogo) return;
    const box = document.querySelector('#ch-hero .ch-hero > div > div:first-child');
    if (box) {
      box.style.background = '#FFFFFF';
      box.style.padding = '4px';
      box.innerHTML = `<img src="${_cEsc(_CH.commLogo)}" alt="Logo" style="width:100%;height:100%;object-fit:contain" />`;
    }
  };
})();
