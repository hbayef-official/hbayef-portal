/* HBAYEF Committee Studio, Awareness Posters, Native Member Quiz Tab & Bottom Rank (hb-comm-quiz.js v31 — Block 1) */
(function () {
  if (window.__HB_CQ_V31) return;
  window.__HB_CQ_V31 = true;

  // Change this single line anytime if you want a separate hotline (or leave '' to hide phone number)
  const CONTACT_NO = '01864957209';
  const CONTACT_EMAIL = 'hridoybaruaakashyoutheducation@gmail.com';

  const COMMS = {
    comm_edu: {
      bn: 'শিক্ষা, সংস্কৃতি ও প্রতিযোগিতা বিষয়ক কমিটি',
      en: 'Education, Culture & Competition Committee',
      bg: 'linear-gradient(130deg,#061838,#00388C)', hasQuiz: true, action: null,
      posters: [
        ['আজকের জ্ঞানবার্তা', 'প্রতিদিন মাত্র ২০ মিনিট নতুন কিছু পড়ার অভ্যাস এক বছরে আপনাকে হাজারো মানুষের চেয়ে এগিয়ে রাখবে।'],
        ['সংস্কৃতি ও শিক্ষা', 'শিক্ষা শুধু পরীক্ষার নম্বর নয়—সুস্থ সংস্কৃতি, নৈতিকতা ও যুক্তিবোধই প্রকৃত মানুষ গড়ে তোলে।'],
        ['প্রতিযোগিতার প্রস্তুতি', 'দৈনিক ৫টি নতুন প্রশ্ন চর্চা করলে মাস শেষে ১৫০টি গুরুত্বপূর্ণ তথ্য আপনার ঝুলিতে জমা হয়।']
      ]
    },
    comm_blood: {
      bn: 'স্বেচ্ছায় রক্তদান কমিটি', en: 'Voluntary Blood Donation Committee',
      bg: 'linear-gradient(130deg,#450A0A,#991B1B)',
      action: {
        badge: '🩸 রক্তদান ও জরুরি রক্ত সংগ্রহ',
        title: 'রক্ত দিতে বা নিতে যোগাযোগ করুন',
        note: 'স্বেচ্ছায় রক্তদাতা হিসেবে যুক্ত হতে অথবা জরুরি রক্তের প্রয়োজনে সরাসরি আমাদের রক্তদান সমন্বয়কের সাথে যোগাযোগ করুন।',
        showPay: false
      },
      posters: [
        ['রক্তদান সচেতনতা', '১৮ থেকে ৬০ বছর বয়সী যেকোনো সুস্থ মানুষ প্রতি ৪ মাস পরপর নিরাপদে রক্তদান করতে পারেন।'],
        ['মানবিক আহ্বান', 'আপনার এক ব্যাগ রক্তদান একজন মুমূর্ষু রোগীর পরিবারে নতুন জীবনের আলো ফিরিয়ে দিতে পারে।'],
        ['রক্তদানের উপকারিতা', 'নিয়মিত রক্তদানে শরীরের নতুন রক্তকণিকা তৈরি হয় এবং হৃদরোগের ঝুঁকি কমে।']
      ]
    },
    comm_env: {
      bn: 'পরিবেশ সুরক্ষা, উন্নয়ন ও বৃক্ষরোপণ কমিটি', en: 'Environment Protection, Development & Tree Plantation Committee',
      bg: 'linear-gradient(130deg,#052E16,#006A4E)',
      action: {
        badge: '🌱 সবুজায়ন ও স্বেচ্ছাসেবা',
        title: 'বৃক্ষরোপণ অভিযানে যুক্ত হোন',
        note: 'চারাগাছ বিতরণ, বৃক্ষরোপণ কর্মসূচি বা পরিবেশ রক্ষায় স্বেচ্ছাসেবক হিসেবে কাজ করতে আমাদের সাথে যোগাযোগ করুন।',
        showPay: false
      },
      posters: [
        ['সবুজ পৃথিবী বার্তা', 'একটি পূর্ণবয়স্ক গাছ বছরে গড়ে ৪ জন মানুষের সারা বছরের অক্সিজেনের জোগান দেয়।'],
        ['প্লাস্টিক বর্জন করুন', 'একবার ব্যবহারযোগ্য পলিথিনের বদলে কাপড়ের ব্যাগ ব্যবহার করে নদী ও মাটিকে বাঁচান।'],
        ['বৃক্ষরোপণ অভিযান', 'প্রতিটি জন্মদিন বা বিশেষ দিনে অন্তত একটি ফলদ বা বনজ চারা রোপণ করুন।']
      ]
    },
    comm_winter: {
      bn: 'পথশিশু সহায়তা ও শীতবস্ত্র বিতরণ কমিটি', en: 'Street Children Support & Winter Clothing Distribution Committee',
      bg: 'linear-gradient(130deg,#061838,#0E7490)',
      action: {
        badge: '🤝 মানবিক সহায়তা ও অংশগ্রহণ',
        title: 'শীতবস্ত্র, শিক্ষা উপকরণ বা খাবার দিয়ে পাশে দাঁড়ান',
        note: 'অব্যবহৃত পরিষ্কার শীতবস্ত্র, কম্বল, খাতা-কলম, খাবার দিয়ে কিংবা স্বেচ্ছাসেবক হিসেবে এই মানবিক কাজে যুক্ত হতে যোগাযোগ করুন।',
        showPay: true
      },
      posters: [
        ['মানবতার উষ্ণতা', 'শীতের রাতে খোলা আকাশের নিচে থাকা একটি শিশুর গায়ে কম্বল জড়িয়ে দেওয়াই শ্রেষ্ঠ মানবতা।'],
        ['পথশিশুর অধিকার', 'পথশিশুদের হাতে একটি খাতা-কলম ও একবেলা পুষ্টিকর খাবার তুলে দেওয়া আমাদের সামাজিক দায়িত্ব।'],
        ['সহমর্মিতার ডাক', 'আপনার একটি পরিষ্কার শীতবস্ত্র কিংবা সামান্য সহযোগিতা একজন অসহায়ের শীতের ঢাল হতে পারে।']
      ]
    },
    comm_health: {
      bn: 'স্বাস্থ্যসেবা ও সচেতনতা কমিটি', en: 'Healthcare & Awareness Committee',
      bg: 'linear-gradient(130deg,#064E3B,#0F766E)',
      action: {
        badge: '🩺 স্বাস্থ্য ক্যাম্প ও স্বেচ্ছাসেবা',
        title: 'ফ্রি স্বাস্থ্যসেবা ও সচেতনতা কার্যক্রমে যুক্ত হোন',
        note: 'স্বাস্থ্য ক্যাম্প আয়োজন, চিকিৎসক বা স্বেচ্ছাসেবক হিসেবে সহযোগিতা করতে এবং যেকোনো সমন্বয়ের জন্য যোগাযোগ করুন।',
        showPay: false
      },
      posters: [
        ['স্বাস্থ্য টিপস', 'প্রতিদিন পর্যাপ্ত বিশুদ্ধ পানি পান এবং অন্তত ৩০ মিনিট হাঁটা অধিকাংশ রোগ প্রতিরোধ করে।'],
        ['মৌসুমি সতর্কতা', 'বাড়ির ছাদ, ফুলের টব বা আঙিনায় ৩ দিনের বেশি পরিষ্কার পানি জমে থাকতে দেবেন না।'],
        ['মানসিক স্বাস্থ্য যত্ন', 'রাত ১১টার মধ্যে ঘুমানোর অভ্যাস স্মৃতিশক্তি বাড়ায় এবং মানসিক চাপ কমায়।']
      ]
    },
    comm_youth: {
      bn: 'যুব উন্নয়ন ও দক্ষতা বিকাশ কমিটি', en: 'Youth Development & Skill Building Committee',
      bg: 'linear-gradient(130deg,#061838,#1E3A8A)', action: null,
      posters: [
        ['স্কিল টিপস • পাবলিক স্পিকিং', 'আত্মবিশ্বাসী বক্তা হতে প্রতিদিন আয়নার সামনে ২ মিনিট স্পষ্ট উচ্চারণে কথা বলার চর্চা করুন।'],
        ['স্কিল টিপস • নেতৃত্বগুণ', 'সফল লিডার কখনো একা এগোয় না—সে টিমের প্রতিটি সদস্যের কথা শোনে এবং সবাইকে সাথে নিয়ে এগোয়।'],
        ['স্কিল টিপস • স্পোকেন ইংলিশ', 'প্রতিদিন ৫টি নতুন ইংরেজি শব্দ দিয়ে ৫টি বাক্য বললে ৩ মাসে স্পোকেন ইংলিশে বড় পরিবর্তন আসবে।']
      ]
    }
  };
  COMMS.comm_exam = COMMS.comm_edu;

  function grade150(raw) {
    const m = Math.max(0, Math.min(150, Number(raw || 0)));
    const bp = Number((m / 5).toFixed(2));
    const tbl = [
      [140,'A+','5.00'], [130,'A','4.50'], [120,'A−','4.00'], [110,'B+','3.50'], [100,'B','3.25'],
      [90,'B−','3.00'],  [80,'C+','2.75'], [70,'C','2.50'],   [60,'C−','2.00'],  [40,'D+','1.50'],
      [20,'D','1.00'],   [5,'D−','0.50'],  [0,'F','0.00']
    ];
    const row = tbl.find(r => m >= r[0]) || [0, 'F', '0.00'];
    return { marks: m, grade: row[1], gpa: row[2], bp };
  }

  function dailyMathQ(seed) {
    const bn = s => String(s).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
    const a = 11 + (seed * 7) % 33, b = 5 + (seed * 11) % 21, c = 3 + (seed * 5) % 8;
    let q = '', ans = 0;
    if (seed % 3 === 0) { ans = a * c + b; q = `সরল করুন: (${a} × ${c}) + ${b} = কত?`; }
    else if (seed % 3 === 1) { const p = [10, 20, 25, 50][seed % 4], v = (8 + seed % 16) * 20; ans = (v * p) / 100; q = `${v}-এর ${p}% = কত?`; }
    else { const d = 4 + (seed % 7); ans = a + d * 4; q = `ধারাটির পরের সংখ্যা কত? ${a}, ${a + d}, ${a + d * 2}, ${a + d * 3}, ?`; }
    const raw = [ans, ans + 4, Math.max(1, ans - 3), ans + 9], pos = seed % 4;
    return { c: 'গণিত ও যুক্তি', q: bn(q), o: raw.map((_, i) => bn(raw[(i + 4 - pos) % 4])), a: pos };
  }

  const BANK = [
    { c:'সাম্প্রতিক', q:'২০২৬ ফিফা ফুটবল বিশ্বকাপ কোন তিনটি দেশে অনুষ্ঠিত হয়?', o:['যুক্তরাষ্ট্র, কানাডা ও মেক্সিকো','ব্রাজিল, আর্জেন্টিনা ও উরুগুয়ে','ফ্রান্স, জার্মানি ও স্পেন','জাপান, কোরিয়া ও অস্ট্রেলিয়া'], a:0 },
    { c:'বাংলা', q:'বাংলা সাহিত্যের প্রথম সার্থক উপন্যাস ‘দুর্গেশনন্দিনী’-এর রচয়িতা কে?', o:['রবীন্দ্রনাথ ঠাকুর','বঙ্কিমচন্দ্র চট্টোপাধ্যায়','শরৎচন্দ্র চট্টোপাধ্যায়','মাইকেল মধুসূদন দত্ত'], a:1 },
    { c:'ইংরেজি', q:'Choose the correct synonym of "Benevolent":', o:['Cruel','Kind','Lazy','Strict'], a:1 },
    { c:'বিজ্ঞান', q:'মানবদেহের সবচেয়ে বড় অঙ্গ (Organ) কোনটি?', o:['হৃৎপিণ্ড','যকৃত','ত্বক','ফুসফুস'], a:2 },
    { c:'ভূগোল', q:'পৃথিবীর বৃহত্তম মহাসাগর কোনটি?', o:['আটলান্টিক','ভারত','প্রশান্ত','আর্কটিক'], a:2 },
    { c:'জাতীয়', q:'বাংলাদেশের প্রথম মেট্রোরেল (MRT-6) কোন দুটি স্থানের মধ্যে চলে?', o:['উত্তরা উত্তর থেকে মতিঝিল','গাজীপুর থেকে সায়েদাবাদ','মিরপুর থেকে নারায়ণগঞ্জ','এয়ারপোর্ট থেকে কমলাপুর'], a:0 },
    { c:'আন্তর্জাতিক', q:'জাতিসংঘের (UN) সদর দপ্তর কোথায় অবস্থিত?', o:['জেনেভা','প্যারিস','নিউইয়র্ক','লন্ডন'], a:2 },
    { c:'সমাজ', q:'আন্তর্জাতিক যুব দিবস (International Youth Day) পালিত হয় কবে?', o:['১২ আগস্ট','২১ ফেব্রুয়ারি','৫ জুন','১০ ডিসেম্বর'], a:0 },
    { c:'বিজ্ঞান', q:'রক্তের কোন গ্রুপকে ‘সর্বজনীন দাতা’ (Universal Donor) বলা হয়?', o:['AB+','A+','O-','B-'], a:2 },
    { c:'ইংরেজি', q:'Identify the correct spelling:', o:['Accomodation','Accommodation','Acommodation','Accommodetion'], a:1 },
    { c:'জাতীয়', q:'পদ্মা বহুমুখী সেতুর মূল দৈর্ঘ্য কত কিলোমিটার?', o:['৫.১৫ কিমি','৬.১৫ কিমি','৭.২৫ কিমি','৪.৮০ কিমি'], a:1 },
    { c:'সাম্প্রতিক', q:'২০২৮ সালের গ্রীষ্মকালীন অলিম্পিক কোন শহরে অনুষ্ঠিত হবে?', o:['টোকিও','লস অ্যাঞ্জেলেস','প্যারিস','দোহা'], a:1 },
    { c:'বাংলা', q:'‘নকশী কাঁথার মাঠ’ কাব্যগ্রন্থের কবি কে?', o:['জীবনানন্দ দাশ','জসীমউদ্দীন','শামসুর রাহমান','সুকান্ত ভট্টাচার্য'], a:1 },
    { c:'ভূগোল', q:'সুন্দরবন কত সালে ইউনেস্কো বিশ্ব ঐতিহ্যের স্বীকৃতি পায়?', o:['১৯৯৫','১৯৯৭','২০০০','১৯৯১'], a:1 },
    { c:'বিজ্ঞান', q:'সূর্যের আলো থেকে মানবদেহে কোন ভিটামিন তৈরি হয়?', o:['ভিটামিন এ','ভিটামিন বি','ভিটামিন সি','ভিটামিন ডি'], a:3 },
    { c:'আন্তর্জাতিক', q:'আন্তর্জাতিক মাতৃভাষা দিবসের স্বীকৃতি দেয় কোন সংস্থা?', o:['UNICEF','WHO','UNESCO','UNDP'], a:2 }
  ];

  if (!document.getElementById('hb-cq31-css')) {
    const st = document.createElement('style'); st.id = 'hb-cq31-css';
    st.textContent = `
      .hcq-poster{border-radius:13px;padding:14px 15px;color:#FFF;border:2px solid #D4AF37;box-shadow:0 6px 16px rgba(6,24,56,.14);margin-bottom:12px}
      .hcq-poster.mini{padding:12px 13px;margin-bottom:9px;border-width:1.5px}
      .hcq-action{background:linear-gradient(135deg,#F8FAFC,#FFFFFF);border:1.5px solid #CBD8E6;border-left:4px solid #006A4E;border-radius:13px;padding:14px;color:#061838;margin-bottom:12px;box-shadow:0 4px 12px rgba(6,24,56,.06)}
      .hcq-act-btns{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px}
      .hcq-abtn{display:inline-flex;align-items:center;gap:5px;padding:8px 12px;border-radius:8px;font-size:12px;font-weight:800;text-decoration:none;border:none;cursor:pointer}
      .hcq-abtn.green{background:#006A4E;color:#FFF}.hcq-abtn.navy{background:#061838;color:#FFF}.hcq-abtn.ghost{background:#E2E8F0;color:#061838}
      .hcq-payline{margin-top:10px;padding-top:9px;border-top:1px dashed #CBD5E1;font-size:11.5px;color:#334155;line-height:1.55}
      .hcq-card{background:#FFF;border:1.5px solid #CBD8E6;border-top:4px solid #00388C;border-radius:13px;padding:13px;color:#0F172A;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif}
      .hcq-qhead{background:linear-gradient(90deg,#061838,#00388C 58%,#006A4E);color:#FFF;padding:10px 12px;border-radius:9px;margin-bottom:10px}
      .hcq-inprow{display:flex;gap:8px;align-items:stretch}
      .hcq-inp{flex:1;min-width:0;box-sizing:border-box;padding:9px 10px;border-radius:9px;border:1.5px solid #94A3B8;font-size:12.5px;font-weight:700;background:#F8FAFC;color:#061838}
      .hcq-enter{flex-shrink:0;padding:9px 14px;border:none;border-radius:9px;background:#006A4E;color:#FFF;font-size:12.5px;font-weight:800;cursor:pointer;white-space:nowrap}
      .hcq-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}
      .hcq-st{background:#F0FDF4;border:1px solid #86EFAC;border-radius:8px;padding:6px 4px;text-align:center}.hcq-st b{display:block;font-size:13px;color:#061838;font-weight:900}.hcq-st small{font-size:10px;color:#006A4E;font-weight:700}
      .hcq-lb{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-radius:9px;background:linear-gradient(90deg,#FFFBEB,#FFF);border:1px solid #D4AF37;margin-bottom:6px;font-size:12px}
      .hcq-lb.self{background:#F0FDF4;border-color:#006A4E}
      .hcq-ym{white-space:nowrap;font-size:11px;font-weight:800;color:#006A4E;flex-shrink:0}
      .hcq-q{background:#F8FAFC;border:1px solid #DCE4EE;border-radius:10px;padding:10px;margin-bottom:8px}
      .hcq-opts{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:7px}@media(max-width:520px){.hcq-opts{grid-template-columns:1fr}}
      .hcq-opt{display:flex;align-items:center;gap:7px;padding:8px 9px;border-radius:8px;border:1.5px solid #CBD5E1;background:#FFF;color:#061838;font-size:12px;font-weight:700;cursor:pointer;text-align:left}
      .hcq-opt.sel{border-color:#00388C;background:#DBEAFE}.hcq-opt.ok{border-color:#006A4E;background:#DCFCE7;color:#14532D}.hcq-opt.bad{border-color:#D91E36;background:#FEE2E2;color:#991B1B}
      .hcq-sub{width:100%;padding:11px;border:none;border-radius:9px;background:#006A4E;color:#FFF;font-size:13.5px;font-weight:800;cursor:pointer;margin-top:6px}
      .hcq-fb-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}@media(max-width:600px){.hcq-fb-grid{grid-template-columns:1fr}}
      .hcq-fb-btn{display:flex;align-items:center;gap:8px;padding:9px 11px;border-radius:10px;background:#F0F6FF;border:1.5px solid #93C5FD;color:#00388C;text-decoration:none;font-size:12px;font-weight:800}
      #hcq-exam-modal,#hcq-cert-modal{position:fixed;inset:0;z-index:9999;background:rgba(3,10,24,.88);display:none;align-items:center;justify-content:center;padding:10px}
      #hcq-exam-modal.open,#hcq-cert-modal.open{display:flex}
      .hcq-tab-on{background:#4FA300!important;color:#FFF!important;border-color:#4FA300!important}
      .hcq-quiz-mode .hcq-orig-on{background:#1E4E9C!important;color:#FFF!important}
    `;
    document.head.appendChild(st);
  }

  const now = new Date(), prevD = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  window._HBCQ = {
    CONTACT_NO, CONTACT_EMAIL, COMMS, BANK, grade150, dailyMathQ,
    qs: [], picks: {}, done: null, board: [], prevBoard: [], socials: [], loaded: false,
    examOpen: false, strikes: 0, warnShown: false, activeCode: '',
    dateKey: now.toISOString().slice(0, 10),
    monthKey: now.toISOString().slice(0, 7),
    prevMonthKey: `${prevD.getFullYear()}-${String(prevD.getMonth() + 1).padStart(2, '0')}`
  };
})();
/* HBAYEF Quiz Loader, Clean Launcher, Focus Modal, Bottom Rank & Profile Top-3 Cert (Block 2) */
(function () {
  const C = window._HBCQ; if (!C) return;
  const _e = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
  const _bn = s => String(s ?? '').replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  const lsKey = () => `hb_cq_done_${C.dateKey}`;

  function getMem() {
    if (window._HUB?.data?.member) {
      const m = window._HUB.data.member;
      return { code: m.member_code || '', name: m.full_name_en || m.full_name_bn || '' };
    }
    try {
      const raw = localStorage.getItem('hb_member_session') || localStorage.getItem('hb_member_creds');
      if (raw) { const j = JSON.parse(raw); return { code: j.member_code || j.code || '', name: j.full_name_en || j.name || '' }; }
    } catch (_) {}
    return { code: localStorage.getItem('hb_dq_code') || '', name: '' };
  }
  C.getMem = getMem;

  C.loadData = async function (force = false) {
    if (C.loaded && !force) return;
    C.loaded = true;
    const daySeed = Math.floor(Date.now() / 864e5), picked = [];
    if (typeof sb !== 'undefined') {
      try {
        const { data: locked } = await sb.from('portal_daily_quiz_bank').select('*').eq('is_active', true).eq('used_on_date', C.dateKey).limit(5);
        (locked || []).forEach(r => picked.push({ c: r.category || 'সাম্প্রতিক', q: r.question, o: [r.option_a, r.option_b, r.option_c, r.option_d], a: Number(r.correct_idx || 0) }));
        if (picked.length < 4) {
          const { data: fresh } = await sb.from('portal_daily_quiz_bank').select('*').eq('is_active', true).is('used_on_date', null).order('created_at', { ascending: true }).limit(4 - picked.length);
          if (Array.isArray(fresh) && fresh.length) {
            sb.from('portal_daily_quiz_bank').update({ used_on_date: C.dateKey }).in('id', fresh.map(r => r.id)).then(() => {}).catch(() => {});
            fresh.forEach(r => picked.push({ c: r.category || 'সাম্প্রতিক', q: r.question, o: [r.option_a, r.option_b, r.option_c, r.option_d], a: Number(r.correct_idx || 0) }));
          }
        }
      } catch (_) {}
      const [cR, pR, sR] = await Promise.allSettled([
        sb.rpc('get_monthly_daily_quiz_board', { p_month: C.monthKey }),
        sb.rpc('get_monthly_daily_quiz_board', { p_month: C.prevMonthKey }),
        sb.from('portal_social_links').select('*').eq('is_active', true).order('sort_order', { ascending: true })
      ]);
      if (cR.status === 'fulfilled' && Array.isArray(cR.value.data)) C.board = cR.value.data;
      if (pR.status === 'fulfilled' && Array.isArray(pR.value.data)) C.prevBoard = pR.value.data;
      if (sR.status === 'fulfilled' && Array.isArray(sR.value.data)) C.socials = sR.value.data;
    }
    if (picked.length < 5) picked.push(C.dailyMathQ(daySeed));
    const start = (daySeed * 4) % C.BANK.length;
    for (let i = 0; picked.length < 5 && i < C.BANK.length; i++) {
      const it = C.BANK[(start + i) % C.BANK.length];
      if (!picked.some(p => p.q === it.q)) picked.push(it);
    }
    C.qs = picked.slice(0, 5);
    try { const sv = JSON.parse(localStorage.getItem(lsKey()) || 'null'); if (sv) C.done = sv; } catch (_) {}
  };

  function refreshAllQuizUIs() {
    if (document.getElementById('hb-cq-home-quiz')) C.renderQuizLauncher('hb-cq-home-quiz', false);
    if (document.getElementById('hb-cq-home-rank')) C.renderRankCard('hb-cq-home-rank');
    if (document.getElementById('hb-cq-mem-qcard')) C.renderQuizLauncher('hb-cq-mem-qcard', true);
    if (document.getElementById('hb-cq-mem-panel-rank')) C.renderRankCard('hb-cq-mem-panel-rank');
    if (document.getElementById('hb-cq-mem-rank')) C.renderRankCard('hb-cq-mem-rank');
  }

  window.hbCQEnterQuiz = function (inpId) {
    const mem = getMem();
    const typed = (document.getElementById(inpId)?.value || mem.code || '').trim().toUpperCase();
    if (typed) { C.activeCode = typed; localStorage.setItem('hb_dq_code', typed); }
    C.examOpen = true; C.warnShown = false;
    if (!C.done) C.strikes = 0;
    renderExamModal();
  };

  window.hbCQCloseExam = function () {
    C.examOpen = false; C.warnShown = false;
    document.getElementById('hcq-exam-modal')?.classList.remove('open');
  };

  window.hbCQDismissWarn = function () {
    C.warnShown = false;
    renderExamModal();
  };

  window.hbCQPick = (qi, oi) => { if (!C.done) { C.picks[qi] = oi; renderExamModal(); } };

  window.hbCQSubmit = async function (auto = false) {
    if (C.done) return;
    if (!auto && Object.keys(C.picks).length < C.qs.length) {
      return typeof hbToast === 'function' ? hbToast('৫টি প্রশ্নেরই উত্তর নির্বাচন করুন।', 'error') : alert('৫টি প্রশ্নেরই উত্তর নির্বাচন করুন।');
    }
    const mem = getMem(), code = (C.activeCode || mem.code || '').trim().toUpperCase();
    let score = 0;
    C.qs.forEach((q, i) => { if (Number(C.picks[i]) === Number(q.a)) score++; });

    let msg = auto ? 'পৃষ্ঠা পরিবর্তনের কারণে উত্তরগুলো স্বয়ংক্রিয়ভাবে জমা হয়েছে।' : 'অনুশীলন সম্পন্ন! মেম্বার আইডি দিলে মাসিক ১৫০ নম্বর ও বোর্ড পয়েন্টে যুক্ত হবে।';
    if (code && typeof sb !== 'undefined') {
      try {
        let name = mem.name;
        if (!name) {
          const { data: mr } = await sb.from('members').select('full_name_en,full_name_bn').ilike('member_code', code).maybeSingle();
          if (mr) name = mr.full_name_en || mr.full_name_bn || code;
        }
        const { error } = await sb.from('portal_daily_quiz_attempts').insert({
          quiz_date: C.dateKey, member_code: code, member_name: name || code, score, total_q: 5
        });
        if (!error) msg = `✅ ${code}: আজকের ${_bn(score)}/৫ নম্বর যুক্ত হয়েছে (+${(score / 5).toFixed(1)} বোর্ড পয়েন্ট)!`;
        else if (error.code === '23505') msg = `ℹ️ ${code} আজকের কুইজ ইতিমধ্যে একবার দিয়েছেন।`;
      } catch (_) {}
    }
    C.done = { score, picks: Object.assign({}, C.picks), msg };
    C.warnShown = false;
    try { localStorage.setItem(lsKey(), JSON.stringify(C.done)); } catch (_) {}
    await C.loadData(true);
    renderExamModal();
    refreshAllQuizUIs();
  };

  // Gentle focus check during active quiz (silent — no cluttered header label)
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden || !C.examOpen || C.done) return;
    C.strikes++;
    if (C.strikes === 1) { C.warnShown = true; renderExamModal(); }
    else if (C.strikes >= 2) { window.hbCQSubmit(true); }
  });

  function renderExamModal() {
    let m = document.getElementById('hcq-exam-modal');
    if (!m) { m = document.createElement('div'); m.id = 'hcq-exam-modal'; document.body.appendChild(m); }
    const lts = ['ক', 'খ', 'গ', 'ঘ'], done = C.done, picks = done ? done.picks : C.picks;
    m.innerHTML = `<div style="max-width:560px;width:100%;max-height:92vh;overflow-y:auto;background:#FFF;border-radius:14px;padding:13px;color:#061838;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif">
      <div class="hcq-qhead" style="display:flex;justify-content:space-between;align-items:center;gap:8px">
        <div><b style="font-size:14.5px">🧠 আজকের কুইজ (৫ নম্বর)</b><div style="font-size:10.5px;color:#D1FAE5">Education, Culture &amp; Competition Committee</div></div>
        <button type="button" onclick="window.hbCQCloseExam()" style="background:#D91E36;color:#FFF;border:none;border-radius:7px;padding:5px 10px;font-size:11.5px;font-weight:800;cursor:pointer">বন্ধ</button>
      </div>
      ${C.warnShown ? `<div style="background:#FEF3C7;border:2px solid #D97706;border-radius:10px;padding:11px;margin-bottom:10px;text-align:center"><div style="font-size:13px;font-weight:900;color:#92400E">দয়া করে কুইজ চলাকালীন পেজ ছাড়বেন না</div><div style="font-size:11.5px;color:#78350F;margin:4px 0 8px">আরেকবার অন্য ট্যাবে গেলে আপনার বর্তমান উত্তরগুলো স্বয়ংক্রিয়ভাবে জমা হয়ে যাবে।</div><button type="button" onclick="window.hbCQDismissWarn()" style="background:#006A4E;color:#FFF;border:none;border-radius:7px;padding:6px 14px;font-size:12px;font-weight:800;cursor:pointer">চালিয়ে যান</button></div>` : ''}
      ${done ? `<div style="background:#DCFCE7;border:1.5px solid #006A4E;border-radius:9px;padding:10px;margin-bottom:10px;color:#14532D;font-size:12.5px;font-weight:800">🎉 আজকের স্কোর: ${_bn(done.score)} / ৫<div style="font-size:11px;font-weight:700;margin-top:2px">${_e(done.msg)}</div></div>` : ''}
      ${C.qs.map((q, qi) => `<div class="hcq-q"><div style="font-size:12.5px;font-weight:800;color:#061838"><span style="color:#006A4E">[${_e(q.c)}]</span> ${_bn(qi + 1)}. ${_e(q.q)}</div><div class="hcq-opts">${q.o.map((opt, oi) => {
        let cls = 'hcq-opt';
        if (done) { if (oi === q.a) cls += ' ok'; else if (Number(picks[qi]) === oi) cls += ' bad'; }
        else if (Number(picks[qi]) === oi) cls += ' sel';
        return `<button type="button" class="${cls}" onclick="window.hbCQPick(${qi},${oi})"><span>${lts[oi]}.</span><span>${_e(opt)}</span></button>`;
      }).join('')}</div></div>`).join('')}
      ${!done ? `<button type="button" class="hcq-sub" onclick="window.hbCQSubmit(false)">✓ উত্তর সাবমিট করুন (৫ নম্বর)</button>` : `<button type="button" class="hcq-sub" style="background:#061838" onclick="window.hbCQCloseExam()">ঠিক আছে</button>`}
    </div>`;
    m.classList.add('open');
  }

  C.renderQuizLauncher = function (boxId, isProfile) {
    const el = document.getElementById(boxId); if (!el || !C.qs.length) return;
    const mem = getMem(), myCode = (mem.code || '').toUpperCase();
    const myRow = myCode ? C.board.find(r => r.member_code === myCode) : null;
    const myG = myRow ? C.grade150(myRow.total_marks) : null;
    const prevWin = (isProfile && myCode) ? C.prevBoard.find(r => r.member_code === myCode && Number(r.rank_no) <= 3) : null;
    const inpId = `hcq-id-${boxId}`;

    el.innerHTML = `<div class="hcq-card">
      <div class="hcq-qhead">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <b style="font-size:14.5px">🧠 আজকের কুইজ (৫ নম্বর)</b>
          <span style="font-size:10.5px;background:rgba(255,255,255,.18);padding:2px 9px;border-radius:99px;white-space:nowrap">মাসিক ১৫০ নম্বর</span>
        </div>
        <div style="font-size:11px;color:#D1FAE5;margin-top:2px">Education, Culture &amp; Competition Committee • সর্বোচ্চ ৩০ বোর্ড পয়েন্ট</div>
      </div>
      ${prevWin ? `<div style="background:linear-gradient(125deg,#061838,#9A6B16);color:#FFF;border:2px solid #D4AF37;border-radius:10px;padding:10px 12px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px">
        <div><div style="font-size:10px;font-weight:800;color:#F5DC7B">🏆 TOP-3 CERTIFICATE (${C.prevMonthKey})</div><div style="font-size:12.5px;font-weight:900">গত মাসে আপনি #${_bn(prevWin.rank_no)} (${prevWin.total_marks}/150)</div></div>
        <button type="button" onclick="window.hbCQCert('${_e(prevWin.member_code)}')" style="background:#FFF;color:#061838;border:none;border-radius:8px;padding:7px 11px;font-size:11.5px;font-weight:900;cursor:pointer;white-space:nowrap">📜 সার্টিফিকেট</button>
      </div>` : ''}
      ${myRow ? `<div class="hcq-stats"><div class="hcq-st"><b>${_bn(myRow.total_marks)} / ১৫০</b><small>চলতি মাস (#${_bn(myRow.rank_no)})</small></div><div class="hcq-st"><b>${myG.grade} (${myG.gpa})</b><small>গ্রেড ও জিপিএ</small></div><div class="hcq-st"><b>+${_bn(myG.bp)} / ৩০</b><small>বোর্ড পয়েন্ট</small></div></div>` : ''}
      ${C.done ? `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;background:#DCFCE7;border:1.5px solid #006A4E;border-radius:9px;padding:9px 11px;color:#14532D;font-size:12.5px;font-weight:800"><span>✅ আজকের স্কোর: ${_bn(C.done.score)} / ৫</span><button type="button" onclick="window.hbCQEnterQuiz('${inpId}')" style="background:#061838;color:#FFF;border:none;border-radius:7px;padding:5px 10px;font-size:11.5px;font-weight:800;cursor:pointer">উত্তর দেখুন</button></div>`
        : `<div class="hcq-inprow"><input id="${inpId}" class="hcq-inp" placeholder="আইডি কোড (FCC271)" value="${_e(mem.code)}" ${isProfile && mem.code ? 'readonly' : ''} /><button type="button" class="hcq-enter" onclick="window.hbCQEnterQuiz('${inpId}')">📝 কুইজে ঢুকুন</button></div>`}
    </div>`;
  };

  C.renderRankCard = function (boxId) {
    const el = document.getElementById(boxId); if (!el) return;
    const mem = getMem(), myCode = (mem.code || '').toUpperCase();
    const myRow = myCode ? C.board.find(r => r.member_code === myCode) : null;
    const top3 = C.board.slice(0, 3);
    el.innerHTML = `<div class="hcq-card" style="border-top-color:#D4AF37">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:9px">
        <b style="font-size:13px;color:#061838">🏆 কুইজ র‍্যাংকিং (সেরা ৩ • মাস শেষে প্রোফাইলে সার্টিফিকেট)</b>
        <span class="hcq-ym">${C.monthKey}</span>
      </div>
      ${top3.length ? top3.map((r, i) => {
        const g = C.grade150(r.total_marks);
        return `<div class="hcq-lb"><div style="min-width:0"><b>${['🥇','🥈','🥉'][i]} ${_e(r.full_name_en)}</b> <small style="color:#475569">(${_e(r.member_code)})</small><div style="font-size:10.5px;color:#006A4E;font-weight:700">${r.total_marks}/150 • Grade ${g.grade} (GPA ${g.gpa}) • +${g.bp} Board Pts</div></div><b style="color:#061838;white-space:nowrap">#${_bn(r.rank_no)}</b></div>`;
      }).join('') : '<div style="font-size:12px;color:#64748B;text-align:center;padding:8px">এই মাসে এখনো কেউ কুইজ জমা দেয়নি।</div>'}
      ${myRow && Number(myRow.rank_no) > 3 ? `<div class="hcq-lb self" style="margin-top:8px"><div><b>আপনার অবস্থান: ${_e(myRow.full_name_en)}</b><div style="font-size:10.5px;color:#006A4E;font-weight:700">${myRow.total_marks}/150 • +${C.grade150(myRow.total_marks).bp} Board Pts</div></div><b style="color:#006A4E">#${_bn(myRow.rank_no)}</b></div>` : ''}
    </div>`;
  };

  window.hbCQCert = async function (code) {
    const r = C.prevBoard.find(x => x.member_code === String(code || '').toUpperCase());
    if (!r || Number(r.rank_no) > 3) return alert('শুধুমাত্র মাসিক সেরা ৩ জন এই সার্টিফিকেট পাবেন।');
    const g = C.grade150(r.total_marks);
    const rk = Number(r.rank_no) === 1 ? '1ST PLACE (CHAMPION)' : (Number(r.rank_no) === 2 ? '2ND PLACE (1ST RUNNER-UP)' : '3RD PLACE (2ND RUNNER-UP)');
    const mLbl = new Date(C.prevMonthKey + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    const rawLg = window.HB_ORG_MAP?.HBAYEF?.logo_url || './icon.svg';
    const lg = (typeof window.hbStripWhiteBg === 'function') ? await window.hbStripWhiteBg(rawLg, 228) : rawLg;
    let m = document.getElementById('hcq-cert-modal');
    if (!m) { m = document.createElement('div'); m.id = 'hcq-cert-modal'; m.onclick = e => { if (e.target === m) m.classList.remove('open'); }; document.body.appendChild(m); }
    m.innerHTML = `<div style="max-width:620px;width:100%;background:#FFF;border-radius:14px;padding:12px;max-height:92vh;overflow-y:auto">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="color:#061838;font-size:13px">📜 Monthly Quiz Top-3 Certificate</b><div style="display:flex;gap:6px"><button onclick="window.print()" style="background:#006A4E;color:#FFF;border:none;border-radius:7px;padding:5px 11px;font-size:11.5px;font-weight:800;cursor:pointer">🖨️ Print / PDF</button><button onclick="document.getElementById('hcq-cert-modal').classList.remove('open')" style="background:#D91E36;color:#FFF;border:none;border-radius:7px;padding:5px 10px;font-size:11.5px;font-weight:800;cursor:pointer">Close</button></div></div>
      <div id="doc-sheet" style="background:#FFFDF7;border:6px double #061838;outline:2px solid #D4AF37;outline-offset:-12px;padding:22px 18px;text-align:center;color:#061838;font-family:'Plus Jakarta Sans',Georgia,serif">
        <img src="${_e(lg)}" style="height:52px;object-fit:contain;margin-bottom:6px">
        <div style="font-size:10.5px;font-weight:800;letter-spacing:1.2px;color:#006A4E">HRIDOY BARUA AKASH YOUTH &amp; EDUCATION FOUNDATION (HBAYEF)</div>
        <div style="font-size:12px;font-weight:800;color:#00388C;margin-top:2px">Education, Culture &amp; Competition Committee</div>
        <div style="font-size:23px;font-weight:900;letter-spacing:1.3px;margin:10px 0 4px">CERTIFICATE OF EXCELLENCE</div>
        <div style="display:inline-block;background:#061838;color:#F5DC7B;padding:4px 14px;border-radius:99px;font-size:11px;font-weight:800">${rk} • ${mLbl.toUpperCase()}</div>
        <div style="font-size:12px;color:#475569;margin-top:12px">This prestigious certificate is proudly awarded to</div>
        <div style="font-size:26px;font-weight:900;margin:6px 0 2px;text-transform:uppercase">${_e(r.full_name_en)}</div>
        <div style="font-size:11.5px;font-weight:700;color:#006A4E">ID: ${_e(r.member_code)} • Address: ${_e(r.address || 'Bangladesh')}</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:440px;margin:12px auto">
          <div style="background:#F8FAFC;border:1.5px solid #CBD5E1;border-radius:8px;padding:7px"><div style="font-size:9.5px;color:#64748B;font-weight:700">MARKS</div><div style="font-size:16px;font-weight:900">${g.marks} / 150</div></div>
          <div style="background:#FFFBEB;border:1.5px solid #D4AF37;border-radius:8px;padding:7px"><div style="font-size:9.5px;color:#9A6B16;font-weight:700">GRADE &amp; GPA</div><div style="font-size:16px;font-weight:900">${g.grade} (${g.gpa})</div></div>
          <div style="background:#F0FDF4;border:1.5px solid #006A4E;border-radius:8px;padding:7px"><div style="font-size:9.5px;color:#006A4E;font-weight:700">BOARD PTS</div><div style="font-size:16px;font-weight:900;color:#006A4E">+${g.bp} / 30</div></div>
        </div>
        <div style="display:flex;justify-content:space-between;margin-top:18px;padding-top:10px;border-top:1px solid #E2E8F0;font-size:10.5px;color:#475569">
          <div style="text-align:left"><b style="color:#061838">Convener</b><br>Education, Culture &amp; Competition Committee</div>
          <div style="text-align:right"><b style="color:#061838">Hridoy Barua Akash</b><br>Founder, Chairman &amp; CEO, HBAYEF</div>
        </div>
      </div>
    </div>`;
    m.classList.add('open');
  };
})();
/* HBAYEF Clean Awareness Posters, Committee-Specific Action Cards & Home Sync (Block 3) */
(function () {
  const C = window._HBCQ; if (!C) return;
  const _e = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
  const _bn = s => String(s ?? '').replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);

  window.hbCQCopy = function (txt) {
    try { navigator.clipboard.writeText(txt); } catch (_) {
      const t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove();
    }
    if (typeof hbToast === 'function') hbToast('কপি হয়েছে: ' + txt, 'success');
    else alert('কপি হয়েছে: ' + txt);
  };

  window.hbCQCopyPoster = function (key) {
    const u = C.COMMS[key]; if (!u) return;
    const [, body] = u.posters[Math.floor(Date.now() / 864e5) % u.posters.length];
    window.hbCQCopy(`“${body}” — ${u.bn}, HBAYEF`);
  };

  // Clean poster WITHOUT "দৈনিক পোস্টার" label
  C.buildPosterHTML = function (key, mini = false) {
    const u = C.COMMS[key]; if (!u) return '';
    const [title, body] = u.posters[Math.floor(Date.now() / 864e5) % u.posters.length];
    return `<div class="hcq-poster ${mini ? 'mini' : ''}" style="background:${u.bg}">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
        <span style="background:rgba(255,255,255,.16);border:1px solid #F5DC7B;color:#F5DC7B;padding:2px 9px;border-radius:99px;font-size:10.5px;font-weight:800">✨ ${_e(title)}</span>
        <span style="font-size:10px;color:#D1FAE5;font-weight:700;white-space:nowrap">${new Date().toLocaleDateString('bn-BD')}</span>
      </div>
      <div style="font-size:${mini ? '14px' : '15.5px'};font-weight:900;line-height:1.45;margin:${mini ? '8px' : '11px'} 0;color:#FFF">“${_e(body)}”</div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:7px;border-top:1px solid rgba(255,255,255,.2);font-size:10.5px;color:#E2E8F0">
        <b>${_e(u.en)}</b>
        <button type="button" onclick="window.hbCQCopyPoster('${key}')" style="background:#FFF;color:#061838;border:none;border-radius:6px;padding:4px 9px;font-size:10.5px;font-weight:800;cursor:pointer;white-space:nowrap">📋 কপি</button>
      </div>
    </div>`;
  };

  // Authentic action card matched to each committee's real mission (NO forced money-asking!)
  C.buildActionHTML = function (key) {
    const u = C.COMMS[key]; if (!u || !u.action) return '';
    const a = u.action, ph = C.CONTACT_NO;
    return `<div class="hcq-action">
      <div style="font-size:11px;font-weight:900;color:#006A4E">${_e(a.badge)}</div>
      <div style="font-size:15.5px;font-weight:900;color:#061838;margin-top:3px">${_e(a.title)}</div>
      <div style="font-size:12px;color:#334155;margin-top:4px;line-height:1.55">${_e(a.note)}</div>
      <div class="hcq-act-btns">
        ${ph ? `<a class="hcq-abtn green" href="tel:${ph}">📞 কল করুন</a><button type="button" class="hcq-abtn ghost" onclick="window.hbCQCopy('${ph}')">📋 নম্বর কপি</button>` : ''}
        <a class="hcq-abtn navy" href="mailto:${C.EMAIL}">✉️ ইমেইল করুন</a>
      </div>
      ${a.showPay && ph ? `<div class="hcq-payline">অন্যান্য উপকরণ ছাড়াও কেউ চাইলে ঐচ্ছিকভাবে আর্থিক সহায়তা পাঠাতে পারেন (bKash / Nagad / Rocket): <b style="color:#061838;font-family:monospace">${ph}</b></div>` : ''}
    </div>`;
  };

  function getCurUnit() {
    if (window._hgCurUnit) return window._hgCurUnit;
    const sel = document.getElementById('hg-unit-sel');
    if (sel && sel.value) return sel.value;
    if (location.hash.startsWith('#unit=')) return decodeURIComponent(location.hash.slice(6));
    return 'HBAYEF';
  }

  C.syncHomePage = function () {
    const body = document.querySelector('.hg-body'); if (!body) return;
    const unit = getCurUnit(), comm = C.COMMS[unit] || null;

    if (comm) {
      const titleDiv = document.getElementById('hg-sub-bar')?.querySelector('div[style*="font-weight:900"]');
      if (titleDiv && !document.getElementById('hcq-en-title')) {
        const enEl = document.createElement('div'); enEl.id = 'hcq-en-title';
        enEl.style.cssText = 'font-size:11px;font-weight:800;color:#006A4E;margin-top:2px';
        enEl.textContent = comm.en; titleDiv.insertAdjacentElement('afterend', enEl);
      }
    }

    let commBox = document.getElementById('hb-cq-comm-box');
    if (!commBox) {
      commBox = document.createElement('section'); commBox.id = 'hb-cq-comm-box';
      const lead = document.getElementById('hg-lead-sec');
      if (lead) body.insertBefore(commBox, lead); else body.prepend(commBox);
    }
    if (comm) { commBox.style.display = 'block'; commBox.innerHTML = C.buildPosterHTML(unit, false) + C.buildActionHTML(unit); }
    else commBox.style.display = 'none';

    const gal = document.getElementById('hg-gal-sec');
    if (gal && comm) {
      const hSpan = gal.querySelector('.hg-bar span:first-child');
      if (hSpan) hSpan.textContent = '📸 কমিটির কার্যক্রম ও সচেতনতা গ্যালারি';
      const fBtn = gal.querySelector('button[onclick*="hgSetGalCat"]');
      if (fBtn && fBtn.parentElement) fBtn.parentElement.style.display = 'none';
    }

    const showQ = unit === 'HBAYEF' || unit === 'comm_edu' || unit === 'comm_exam';
    let qBox = document.getElementById('hb-cq-home-quiz');
    if (!qBox) {
      qBox = document.createElement('section'); qBox.id = 'hb-cq-home-quiz';
      const vf = document.getElementById('hg-verify-sec');
      if (vf) body.insertBefore(qBox, vf); else body.insertBefore(qBox, document.getElementById('hg-lead-sec'));
    }
    qBox.style.display = showQ ? 'block' : 'none';
    if (showQ && C.qs.length) C.renderQuizLauncher('hb-cq-home-quiz', false);

    let fbBox = document.getElementById('hb-cq-fb-box');
    if (!fbBox) {
      fbBox = document.createElement('section'); fbBox.id = 'hb-cq-fb-box'; fbBox.className = 'hg-box';
      const hot = document.getElementById('hg-hotline-sec');
      if (hot) body.insertBefore(fbBox, hot); else body.appendChild(fbBox);
    }
    const links = unit === 'HBAYEF' ? C.socials : C.socials.filter(s => s.organization_key === unit || s.organization_key === 'HBAYEF');
    fbBox.style.display = (links.length || unit === 'HBAYEF') ? 'block' : 'none';
    fbBox.innerHTML = `<div class="hg-bar navy"><span>📘 অফিশিয়াল ফেসবুক পেজসমূহ</span><span style="font-size:11px">${_bn(links.length)}টি</span></div>
      ${links.length ? `<div class="hcq-fb-grid">${links.map(s => `<a class="hcq-fb-btn" href="${_e(s.url)}" target="_blank" rel="noopener"><span>📘</span><span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${_e(s.label)}</span><span>↗</span></a>`).join('')}</div>` : '<div style="text-align:center;font-size:12px;color:#475569;padding:5px">অ্যাডমিন প্যানেল থেকে অফিশিয়াল ফেসবুক পেজ লিংক যুক্ত করলে এখানে দেখাবে।</div>'}`;

    // Rank / Leaderboard ALWAYS placed at the very bottom!
    let rBox = document.getElementById('hb-cq-home-rank');
    if (!rBox) { rBox = document.createElement('section'); rBox.id = 'hb-cq-home-rank'; }
    body.appendChild(rBox);
    rBox.style.display = showQ ? 'block' : 'none';
    if (showQ) C.renderRankCard('hb-cq-home-rank');
  };
})();
/* HBAYEF Member Profile Native Quiz Tab + Bottom 6 Awareness Posters & Bottom Rank (Block 4) */
(function () {
  const C = window._HBCQ; if (!C) return;
  const COMM_KEYS = ['comm_edu', 'comm_blood', 'comm_env', 'comm_winter', 'comm_health', 'comm_youth'];

  function findTabStrip() {
    const btns = Array.from(document.querySelectorAll('button'));
    const ref = btns.find(b => b.id !== 'hb-cq-mem-tab' && /^(Overview|আইডি কার্ড)$/i.test((b.textContent || '').trim()));
    return ref ? { bar: ref.parentElement, ref } : null;
  }

  function findOverviewPane() {
    return document.getElementById('tab-overview') || document.querySelector('[id$="-overview"]');
  }

  function deactivateQuizTab() {
    const bar = findTabStrip()?.bar;
    const tab = document.getElementById('hb-cq-mem-tab');
    const panel = document.getElementById('hb-cq-mem-panel');
    if (tab) tab.classList.remove('hcq-tab-on');
    if (bar) bar.classList.remove('hcq-quiz-mode');
    if (panel) {
      panel.style.display = 'none';
      Array.from(panel.parentElement.children).forEach(ch => {
        if (ch !== panel && ch.dataset.hcqHid === '1') {
          ch.style.display = ch.dataset.hcqPrev || '';
          delete ch.dataset.hcqHid; delete ch.dataset.hcqPrev;
        }
      });
    }
  }

  window.hbCQOpenMemTab = function () {
    const strip = findTabStrip(), panel = document.getElementById('hb-cq-mem-panel');
    if (!panel) return;
    if (strip?.bar) {
      strip.bar.classList.add('hcq-quiz-mode');
      Array.from(strip.bar.querySelectorAll('button')).forEach(b => {
        if (b.id !== 'hb-cq-mem-tab' && (b.classList.contains('active') || b.classList.contains('btn-green'))) b.classList.add('hcq-orig-on');
      });
    }
    document.getElementById('hb-cq-mem-tab')?.classList.add('hcq-tab-on');
    Array.from(panel.parentElement.children).forEach(ch => {
      if (ch !== panel && (ch.id?.startsWith('tab-') || ch.classList.contains('mp-pane') || ch.id?.startsWith('mp-tab-'))) {
        if (ch.dataset.hcqHid !== '1') {
          ch.dataset.hcqPrev = ch.style.display || '';
          ch.dataset.hcqHid = '1';
        }
        ch.style.display = 'none';
      }
    });
    panel.style.display = 'block';
    if (C.qs.length) C.renderQuizLauncher('hb-cq-mem-qcard', true);
    C.renderRankCard('hb-cq-mem-panel-rank');
  };

  function syncMemberPage() {
    if (!location.pathname.toLowerCase().includes('member')) return;
    const lgForm = document.getElementById('login-form');
    if (lgForm && lgForm.offsetParent !== null) return;

    // Remove legacy inline box from v30 if present
    document.getElementById('hb-cq-mem-quiz')?.remove();

    const strip = findTabStrip();
    const ov = findOverviewPane();
    if (!strip && !ov) return;

    // 1. Inject native "🧠 কুইজ" Tab Button inside Member Dashboard button bar
    if (strip && !document.getElementById('hb-cq-mem-tab')) {
      const sample = Array.from(strip.bar.querySelectorAll('button')).find(b => (b.textContent || '').includes('আইডি কার্ড')) || strip.ref;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'hb-cq-mem-tab';
      btn.className = (sample.className || 'btn btn-royal').replace(/\b(active|btn-green)\b/g, '').trim();
      if (!/btn-/.test(btn.className)) btn.className += ' btn btn-royal';
      btn.textContent = '🧠 কুইজ';
      btn.onclick = window.hbCQOpenMemTab;

      const pwBtn = Array.from(strip.bar.querySelectorAll('button')).find(b => /Password/i.test(b.textContent || ''));
      if (pwBtn) strip.bar.insertBefore(btn, pwBtn);
      else strip.bar.appendChild(btn);

      // Capture clicks on any original tab button so native switching works cleanly
      if (!strip.bar.dataset.hcqBound) {
        strip.bar.dataset.hcqBound = '1';
        strip.bar.addEventListener('click', e => {
          const b = e.target.closest('button');
          if (b && b.id !== 'hb-cq-mem-tab') deactivateQuizTab();
        }, true);
      }
    }

    // 2. Create Dedicated Quiz Tab Panel (Quiz Card + Rank Below It)
    const hostParent = ov ? ov.parentElement : (document.getElementById('mp-dash') || document.querySelector('main'));
    if (hostParent && !document.getElementById('hb-cq-mem-panel')) {
      const panel = document.createElement('div');
      panel.id = 'hb-cq-mem-panel';
      panel.style.cssText = 'display:none;margin-top:12px';
      panel.innerHTML = `<div id="hb-cq-mem-qcard"></div><div id="hb-cq-mem-panel-rank" style="margin-top:12px"></div>`;
      if (ov && ov.nextSibling) hostParent.insertBefore(panel, ov.nextSibling);
      else hostParent.appendChild(panel);
    }

    // 3. Bottom of Overview: All 6 Committees' Awareness Posters (NO "দৈনিক পোস্টার" tag!) + Rank LAST
    const ovHost = ov || document.getElementById('mp-dash');
    if (ovHost) {
      let pBox = document.getElementById('hb-cq-mem-posters');
      if (!pBox) {
        pBox = document.createElement('div');
        pBox.id = 'hb-cq-mem-posters';
        pBox.style.cssText = 'margin-top:16px;padding:12px;background:#FFF;border:1px solid #CBD8E6;border-top:3.5px solid #006A4E;border-radius:13px';
      }
      pBox.innerHTML = `<div style="font-size:13.5px;font-weight:900;color:#061838;margin-bottom:9px">🌿 সচেতনতা, মানবিক ও দক্ষতা বার্তা</div>` +
        COMM_KEYS.map(k => C.buildPosterHTML(k, true)).join('');
      ovHost.appendChild(pBox);

      let rBox = document.getElementById('hb-cq-mem-rank');
      if (!rBox) { rBox = document.createElement('div'); rBox.id = 'hb-cq-mem-rank'; rBox.style.marginTop = '12px'; }
      ovHost.appendChild(rBox);
      C.renderRankCard('hb-cq-mem-rank');
    }

    if (C.qs.length && document.getElementById('hb-cq-mem-panel')?.style.display === 'block') {
      C.renderQuizLauncher('hb-cq-mem-qcard', true);
    }
  }

  async function boot() {
    await C.loadData();
    C.syncHomePage();
    syncMemberPage();

    const orig = window.hgSelectUnit;
    if (typeof orig === 'function' && !orig.__cq31) {
      window.hgSelectUnit = function () {
        const r = orig.apply(this, arguments);
        setTimeout(C.syncHomePage, 50);
        return r;
      };
      window.hgSelectUnit.__cq31 = true;
    }
    document.addEventListener('change', e => { if (e.target?.id === 'hg-unit-sel') setTimeout(C.syncHomePage, 80); });
    window.addEventListener('hashchange', () => setTimeout(C.syncHomePage, 80));

    setTimeout(() => { C.syncHomePage(); syncMemberPage(); }, 1000);
    setTimeout(() => { C.syncHomePage(); syncMemberPage(); }, 2500);
    if (location.pathname.toLowerCase().includes('member')) setInterval(syncMemberPage, 2500);
  }

  if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', () => setTimeout(boot, 300));
  else setTimeout(boot, 300);
})();
