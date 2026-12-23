/* HBAYEF Foundation OS — Midnight Navy Institutional Portal (home-team.js v50 — Block 1) */
(function () {
  const CONTACT_NO = '01864957209';
  const CONTACT_EMAIL = 'hridoybaruaakashyoutheducation@gmail.com';

  const mkSvg = (bg, ico) => 'data:image/svg+xml;utf8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" fill="${bg}" stroke="#3B82F6" stroke-opacity="0.45" stroke-width="2"/><text x="32" y="41" text-anchor="middle" font-size="26">${ico}</text></svg>`
  );

  const UNITS = [
    { key: 'HBAYEF', name: 'HBAYEF (মূল ফাউন্ডেশন)', short: 'HBAYEF', en: 'Hridoy Barua Akash Youth & Education Foundation', group: 'main', leadKey: 'home_leadership', slogan: 'শিক্ষা, নেতৃত্ব, প্রতিভা বিকাশ ও সামাজিক কল্যাণের প্রাতিষ্ঠানিক প্ল্যাটফর্ম' },
    { key: 'TALENTOVA', name: 'TALENTOVA', short: 'TALENTOVA', en: 'A New Horizon of Talent', group: 'wing', leadKey: 'talentova', slogan: 'প্রতিভার নতুন দিগন্ত • National Knowledge Quiz & Olympiad' },
    { key: 'GENIUS X', name: 'GENIUS X', short: 'GENIUS X', en: 'Redefining Brilliance', group: 'wing', leadKey: 'genius_x', slogan: 'মেধার নতুন সংজ্ঞা • Genius Challenge & Elite Genius' },
    { key: 'NB EXCELSTAR PLATFORM', name: 'NB EXCELSTAR PLATFORM', short: 'NB EXCELSTAR', en: 'The New Home of Excellence', group: 'wing', leadKey: 'nb_excelstar', slogan: 'উৎকর্ষের নতুন ঠিকানা • Quiznova & National Merit' },
    {
      key: 'comm_edu', name: 'শিক্ষা, সংস্কৃতি ও প্রতিযোগিতা বিষয়ক কমিটি', short: 'শিক্ষা ও সংস্কৃতি',
      en: 'Education, Culture & Competition Committee', group: 'comm', leadKey: 'comm_edu', icon: mkSvg('#0F2A56', '🎓'),
      slogan: 'মেধা বিকাশ, সংস্কৃতি চর্চা ও জাতীয় পর্যায়ের প্রতিযোগিতা', hasQuiz: true, action: null,
      posters: [
        ['আজকের জ্ঞানবার্তা', 'প্রতিদিন মাত্র ২০ মিনিট নতুন কিছু পড়ার অভ্যাস এক বছরে আপনাকে হাজারো মানুষের চেয়ে এগিয়ে রাখবে।'],
        ['সংস্কৃতি ও শিক্ষা', 'শিক্ষা শুধু পরীক্ষার নম্বর নয়—সুস্থ সংস্কৃতি, নৈতিকতা ও যুক্তিবোধই প্রকৃত মানুষ গড়ে তোলে।'],
        ['প্রতিযোগিতার প্রস্তুতি', 'দৈনিক ৫টি নতুন প্রশ্ন চর্চা করলে মাস শেষে ১৫০টি গুরুত্বপূর্ণ তথ্য আপনার ঝুলিতে জমা হয়।']
      ]
    },
    {
      key: 'comm_blood', name: 'স্বেচ্ছায় রক্তদান কমিটি', short: 'স্বেচ্ছায় রক্তদান',
      en: 'Voluntary Blood Donation Committee', group: 'comm', leadKey: 'comm_blood', icon: mkSvg('#4C1118', '🩸'),
      slogan: 'মানবতার তরে রক্তদান — একটি জীবন, একটি হাসি',
      action: { badge: '🩸 রক্তদান ও জরুরি রক্ত সংগ্রহ', title: 'রক্ত দিতে বা নিতে যোগাযোগ করুন', note: 'স্বেচ্ছায় রক্তদাতা হিসেবে যুক্ত হতে অথবা জরুরি রক্তের প্রয়োজনে সরাসরি আমাদের রক্তদান সমন্বয়কের সাথে যোগাযোগ করুন।', showPay: false },
      posters: [
        ['রক্তদান সচেতনতা', '১৮ থেকে ৬০ বছর বয়সী যেকোনো সুস্থ মানুষ প্রতি ৪ মাস পরপর নিরাপদে রক্তদান করতে পারেন।'],
        ['মানবিক আহ্বান', 'আপনার এক ব্যাগ রক্তদান একজন মুমূর্ষু রোগীর পরিবারে নতুন জীবনের আলো ফিরিয়ে দিতে পারে।'],
        ['রক্তদানের উপকারিতা', 'নিয়মিত রক্তদানে শরীরের নতুন রক্তকণিকা তৈরি হয় এবং হৃদরোগের ঝুঁকি কমে।']
      ]
    },
    {
      key: 'comm_env', name: 'পরিবেশ সুরক্ষা, উন্নয়ন ও বৃক্ষরোপণ কমিটি', short: 'পরিবেশ ও বৃক্ষরোপণ',
      en: 'Environment Protection, Development & Tree Plantation Committee', group: 'comm', leadKey: 'comm_env', icon: mkSvg('#0B3B2B', '🌱'),
      slogan: 'সবুজ পৃথিবী, নিরাপদ ভবিষ্যৎ — বৃক্ষরোপণে তরুণ সমাজ',
      action: { badge: '🌱 সবুজায়ন ও স্বেচ্ছাসেবা', title: 'বৃক্ষরোপণ অভিযানে যুক্ত হোন', note: 'চারাগাছ বিতরণ, বৃক্ষরোপণ কর্মসূচি বা পরিবেশ রক্ষায় স্বেচ্ছাসেবক হিসেবে কাজ করতে আমাদের সাথে যোগাযোগ করুন।', showPay: false },
      posters: [
        ['সবুজ পৃথিবী বার্তা', 'একটি পূর্ণবয়স্ক গাছ বছরে গড়ে ৪ জন মানুষের সারা বছরের অক্সিজেনের জোগান দেয়।'],
        ['প্লাস্টিক বর্জন করুন', 'একবার ব্যবহারযোগ্য পলিথিনের বদলে কাপড়ের ব্যাগ ব্যবহার করে নদী ও মাটিকে বাঁচান।'],
        ['বৃক্ষরোপণ অভিযান', 'প্রতিটি জন্মদিন বা বিশেষ দিনে অন্তত একটি ফলদ বা বনজ চারা রোপণ করুন।']
      ]
    },
    {
      key: 'comm_winter', name: 'পথশিশু সহায়তা ও শীতবস্ত্র বিতরণ কমিটি', short: 'পথশিশু ও শীতবস্ত্র',
      en: 'Street Children Support & Winter Clothing Distribution Committee', group: 'comm', leadKey: 'comm_winter', icon: mkSvg('#0D364B', '🧣'),
      slogan: 'উষ্ণতার বন্ধনে মানবতা — অসহায় শিশুদের পাশে আমরা',
      action: { badge: '🤝 মানবিক সহায়তা ও অংশগ্রহণ', title: 'শীতবস্ত্র, শিক্ষা উপকরণ বা খাবার দিয়ে পাশে দাঁড়ান', note: 'অব্যবহৃত পরিষ্কার শীতবস্ত্র, কম্বল, খাতা-কলম, খাবার দিয়ে কিংবা স্বেচ্ছাসেবক হিসেবে এই মানবিক কাজে যুক্ত হতে যোগাযোগ করুন।', showPay: true },
      posters: [
        ['মানবতার উষ্ণতা', 'শীতের রাতে খোলা আকাশের নিচে থাকা একটি শিশুর গায়ে কম্বল জড়িয়ে দেওয়াই শ্রেষ্ঠ মানবতা।'],
        ['পথশিশুর অধিকার', 'পথশিশুদের হাতে একটি খাতা-কলম ও একবেলা পুষ্টিকর খাবার তুলে দেওয়া আমাদের সামাজিক দায়িত্ব।'],
        ['সহমর্মিতার ডাক', 'আপনার একটি পরিষ্কার শীতবস্ত্র কিংবা সামান্য সহযোগিতা একজন অসহায়ের শীতের ঢাল হতে পারে।']
      ]
    },
    {
      key: 'comm_health', name: 'স্বাস্থ্যসেবা ও সচেতনতা কমিটি', short: 'স্বাস্থ্যসেবা ও সচেতনতা',
      en: 'Healthcare & Awareness Committee', group: 'comm', leadKey: 'comm_health', icon: mkSvg('#0A3B3D', '🩺'),
      slogan: 'সুস্থ দেহ, সুন্দর মন — সবার জন্য স্বাস্থ্য সচেতনতা',
      action: { badge: '🩺 স্বাস্থ্য ক্যাম্প ও স্বেচ্ছাসেবা', title: 'ফ্রি স্বাস্থ্যসেবা ও সচেতনতা কার্যক্রমে যুক্ত হোন', note: 'স্বাস্থ্য ক্যাম্প আয়োজন, চিকিৎসক বা স্বেচ্ছাসেবক হিসেবে সহযোগিতা করতে এবং যেকোনো সমন্বয়ের জন্য যোগাযোগ করুন।', showPay: false },
      posters: [
        ['স্বাস্থ্য টিপস', 'প্রতিদিন পর্যাপ্ত বিশুদ্ধ পানি পান এবং অন্তত ৩০ মিনিট হাঁটা অধিকাংশ রোগ প্রতিরোধ করে।'],
        ['মৌসুমি সতর্কতা', 'বাড়ির ছাদ, ফুলের টব বা আঙিনায় ৩ দিনের বেশি পরিষ্কার পানি জমে থাকতে দেবেন না।'],
        ['মানসিক স্বাস্থ্য যত্ন', 'রাত ১১টার মধ্যে ঘুমানোর অভ্যাস স্মৃতিশক্তি বাড়ায় এবং মানসিক চাপ কমায়।']
      ]
    },
    {
      key: 'comm_youth', name: 'যুব উন্নয়ন ও দক্ষতা বিকাশ কমিটি', short: 'যুব ও দক্ষতা বিকাশ',
      en: 'Youth Development & Skill Building Committee', group: 'comm', leadKey: 'comm_youth', icon: mkSvg('#162B5A', '🚀'),
      slogan: 'দক্ষ তরুণ, সমৃদ্ধ দেশ — নেতৃত্ব ও ক্যারিয়ার গঠনে এগিয়ে',
      action: null,
      posters: [
        ['দক্ষতা উন্নয়ন', 'নিয়মিত যোগাযোগ দক্ষতা, প্রযুক্তি জ্ঞান ও সময় ব্যবস্থাপনা একজন তরুণকে পেশাগত জীবনে এগিয়ে নেয়।'],
        ['ক্যারিয়ার প্রস্তুতি', 'প্রতিদিন অল্প করে হলেও নতুন একটি ব্যবহারিক দক্ষতা চর্চা করলে বছর শেষে বড় পরিবর্তন আসে।'],
        ['আত্মবিশ্বাস গঠন', 'ছোট ছোট লক্ষ্য নির্ধারণ করে তা পূরণ করার অভ্যাসই বড় সাফল্যের মূল ভিত্তি।']
      ]
    },
    {
      key: 'comm_debate', name: 'যুব নেতৃত্ব, বিতর্ক ও ক্রীড়া উন্নয়ন কমিটি', short: 'যুব নেতৃত্ব, বিতর্ক ও ক্রীড়া',
      en: 'Youth Leadership, Debate & Sports Development Committee', group: 'comm', leadKey: 'comm_debate', icon: mkSvg('#1E2654', '🎙️'),
      slogan: 'যুক্তি, নেতৃত্ব, উপস্থিত বক্তৃতা ও ক্রীড়া চর্চায় আলোকিত তরুণ সমাজ',
      action: null,
      posters: [
        ['বিতর্ক ও উপস্থিত বক্তৃতা', 'আত্মবিশ্বাসী বক্তা হতে প্রতিদিন ২ মিনিট স্পষ্ট উচ্চারণ ও যুক্তিনির্ভর উপস্থাপনার চর্চা করুন।'],
        ['যুব নেতৃত্ব', 'সফল লিডার কখনো একা এগোয় না—সে টিমের প্রতিটি সদস্যের মতামত শোনে এবং সবাইকে সাথে নিয়ে এগোয়।'],
        ['ক্রীড়া ও দলগত চেতনা', 'নিয়মিত ক্রীড়া চর্চা শরীর সুস্থ রাখার পাশাপাশি শৃঙ্খলা, ধৈর্য ও দলগত নেতৃত্বগুণ বাড়ায়।']
      ]
    }
  ];

  const _e = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
  const _bn = s => String(s ?? '').replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  const _st = { unit:'HBAYEF', galCat:'all', team:[], mems:[], memPhotos:{}, countdowns:[], gallery:[], socials:[], bestMonth:null, bestYear:null, bdayMin:false, cdTimer:null };

  function injectCSS() {
    if (document.getElementById('hb-home50-css')) return;
    const st = document.createElement('style'); st.id = 'hb-home50-css';
    st.textContent = `
      .hn-hdr{position:sticky;top:0;z-index:50;background:rgba(6,14,28,.9);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-bottom:1px solid rgba(148,163,184,.16)}
      .hn-in{max-width:1060px;margin:0 auto;padding:0 14px}
      .hn-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0}
      .hn-brand{display:flex;align-items:center;gap:10px;text-decoration:none;color:#FFF;min-width:0}
      .hn-logo{width:38px;height:38px;border-radius:50%;background:#FFF;padding:2px;object-fit:contain;border:1.5px solid rgba(29,99,220,.65);flex-shrink:0}
      .hn-sel-bar{padding:0 0 9px;display:flex;gap:8px;align-items:center}
      .hn-sel{flex:1;min-width:0;padding:8px 11px;border-radius:10px;border:1px solid rgba(148,163,184,.22);background:#0A162B;color:#F1F5F9;font-size:12.5px;font-weight:700;outline:none}
      .hn-sel option,.hn-sel optgroup{background:#0D1B30;color:#F1F5F9}
      .hn-body{max-width:1060px;margin:14px auto 0;padding:0 14px 86px;display:flex;flex-direction:column;gap:16px}
      .hn-box{background:#0D1B30;border:1px solid rgba(148,163,184,.16);border-radius:16px;padding:16px;color:#F1F5F9}
      .hn-sec-h{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:13px;padding-bottom:10px;border-bottom:1px solid rgba(148,163,184,.12)}
      .hn-sec-h b{font-size:15px;color:#FFF;font-weight:800}.hn-sec-h span,.hn-sec-h a{font-size:11.5px;color:#6EE7B7;font-weight:700;text-decoration:none}

      .hn-hero{text-align:center;padding:28px 18px 22px;background:radial-gradient(ellipse 90% 70% at 50% 0%,rgba(29,99,220,.22),rgba(13,27,48,.92) 72%);border:1px solid rgba(56,130,246,.24);border-radius:18px}
      .hn-hero-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:99px;background:rgba(21,154,92,.14);border:1px solid rgba(52,211,153,.32);color:#6EE7B7;font-size:11.5px;font-weight:700}
      .hn-hero h1{font-size:clamp(22px,5vw,38px);font-weight:800;line-height:1.22;margin:14px 0 10px;color:#FFF}
      .hn-hero h1 span{color:#34D399}
      .hn-hero p{max-width:600px;margin:0 auto;font-size:13.5px;color:#94A3B8;line-height:1.65}
      .hn-hero-cta{display:flex;flex-wrap:wrap;justify-content:center;gap:9px;margin-top:18px}
      .hn-stats{display:grid;grid-template-columns:repeat(3,1fr);margin-top:22px;padding-top:16px;border-top:1px solid rgba(148,163,184,.14);gap:8px}
      .hn-stats div b{display:block;font-size:21px;font-weight:800;color:#FFF;line-height:1.15}
      .hn-stats div small{display:block;font-size:11px;color:#94A3B8;margin-top:3px}

      .hn-dir-4{display:grid;grid-template-columns:repeat(2,1fr);gap:9px}
      .hn-dir-7{display:grid;grid-template-columns:repeat(2,1fr);gap:9px}
      .hn-dir-7 > :last-child:nth-child(odd){grid-column:1 / -1}
      .hn-tile{display:flex;align-items:center;gap:10px;text-align:left;padding:11px;background:#081224;border:1px solid rgba(148,163,184,.16);border-radius:12px;text-decoration:none;color:#F1F5F9;cursor:pointer;transition:.16s}
      .hn-tile:hover{border-color:#226CE8;background:#0F203C;transform:translateY(-1px)}
      .hn-tile img{width:38px;height:38px;object-fit:contain;border-radius:9px;flex-shrink:0}
      .hn-tile b{display:block;font-size:12.5px;font-weight:800;color:#FFF;line-height:1.25}
      .hn-tile span{display:block;font-size:10.5px;color:#94A3B8;margin-top:2px}

      .hb-vf-inp{width:100%;box-sizing:border-box;text-align:center;font-size:14px;font-weight:700;letter-spacing:.7px;padding:11px;border:1px solid rgba(148,163,184,.26);border-radius:10px;color:#FFF;background:#071224;font-family:monospace;outline:none}
      .hb-vf-inp:focus{border-color:#226CE8}
      .hb-vf-btn{width:100%;margin-top:9px;padding:11px;border:none;border-radius:10px;background:linear-gradient(135deg,#226CE8,#154BB0);color:#FFF;font-size:13.5px;font-weight:800;cursor:pointer}
      .hb-vf-card{margin-top:12px;background:#081224;color:#F1F5F9;border-radius:12px;border:1px solid rgba(52,211,153,.3);padding:14px}
      .hb-vf-pill{display:inline-flex;align-items:center;gap:5px;background:rgba(21,154,92,.2);color:#6EE7B7;border:1px solid rgba(52,211,153,.35);padding:3px 11px;border-radius:99px;font-size:11.5px;font-weight:800}
      .hb-vf-pill.err{background:rgba(220,38,38,.2);color:#FCA5A5;border-color:rgba(248,113,113,.35)}
      .hb-vf-head{display:flex;align-items:center;gap:12px;margin:11px 0 8px;padding-bottom:10px;border-bottom:1px solid rgba(148,163,184,.14)}
      .hb-vf-photo{width:64px;height:78px;border-radius:9px;object-fit:cover;object-position:top center;border:1.5px solid #226CE8;background:#0D1B30;flex-shrink:0}
      .hb-vf-row{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px solid rgba(148,163,184,.1);font-size:12.5px}
      .hb-vf-lbl{color:#94A3B8;font-weight:600}.hb-vf-val{color:#FFF;font-weight:700;text-align:right;word-break:break-word}

      .hn-cd-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px}
      .hn-cd-card{background:#081224;border:1px solid rgba(56,130,246,.26);border-radius:12px;padding:13px}
      .hn-cd-nums{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:9px}
      .hn-cd-c{background:#0D1B30;border:1px solid rgba(148,163,184,.16);border-radius:8px;padding:6px 2px;text-align:center}
      .hn-cd-c b{display:block;font-size:16px;color:#34D399}.hn-cd-c small{font-size:10px;color:#94A3B8}

      .hn-best-2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .hn-best-m{background:#081224;border:1px solid rgba(148,163,184,.18);border-radius:12px;padding:10px;display:flex;align-items:center;gap:10px;min-width:0}
      .hn-best-m.gold{border-color:rgba(224,180,76,.42)}
      .hn-best-ph{width:50px;height:62px;border-radius:8px;object-fit:cover;object-position:top center;border:1.5px solid rgba(224,180,76,.5);flex-shrink:0;background:#0D1B30}

      .hn-lead-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:11px}
      .hn-lead-top{max-width:250px;margin:0 auto 14px;background:#081224;border:1.5px solid rgba(224,180,76,.5);border-radius:14px;padding:11px;text-align:center}
      .hn-lead-c{background:#081224;border:1px solid rgba(148,163,184,.16);border-radius:12px;padding:9px;text-align:center}
      .hn-lead-ph{width:100%;aspect-ratio:4/5;border-radius:9px;overflow:hidden;background:#0D1B30;margin-bottom:8px}
      .hn-lead-ph img{width:100%;height:100%;object-fit:cover;object-position:top center;display:block}

      .hn-gal-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:11px}
      .hn-gal-c{background:#081224;border:1px solid rgba(148,163,184,.16);border-radius:12px;overflow:hidden;cursor:pointer}
      .hn-gal-c img{width:100%;aspect-ratio:4/3;object-fit:cover;object-position:top center;display:block}

      .hn-poster{background:linear-gradient(135deg,#0B1D3B,#0D2D2A);border:1px solid rgba(52,211,153,.28);border-radius:14px;padding:15px;margin-bottom:12px}
      .hn-act-box{background:#081224;border:1px solid rgba(56,130,246,.28);border-left:3.5px solid #159A5C;border-radius:13px;padding:14px;margin-bottom:12px}
      .hn-fb-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px}
      .hn-fb-a{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:10px;background:#081224;border:1px solid rgba(56,130,246,.26);color:#93C5FD;text-decoration:none;font-size:12.5px;font-weight:700}

      .hn-bnav{position:fixed;bottom:0;left:0;right:0;z-index:60;background:rgba(6,14,28,.95);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-top:1px solid rgba(148,163,184,.18);display:grid;grid-template-columns:repeat(5,1fr);padding:6px 4px 8px}
      .hn-bnav a,.hn-bnav button{background:none;border:none;color:#94A3B8;text-decoration:none;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:10px;font-weight:700;cursor:pointer;padding:4px 2px;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif}
      .hn-bnav .on,.hn-bnav a:hover,.hn-bnav button:hover{color:#34D399}
      .hn-bnav i{font-style:normal;font-size:16px;line-height:1}

      #hg-auth-modal,#hg-lb{position:fixed;inset:0;z-index:9998;background:rgba(3,8,18,.86);backdrop-filter:blur(6px);display:none;align-items:center;justify-content:center;padding:12px}
      #hg-auth-modal.open,#hg-lb.open{display:flex}
      .hg-sheet{width:100%;max-width:540px;max-height:90vh;overflow-y:auto;background:#0D1B30;color:#F1F5F9;border:1px solid rgba(148,163,184,.24);border-radius:16px;padding:16px}

      @media(max-width:640px){.hn-best-2{grid-template-columns:1fr}}
      @media(min-width:720px){.hn-dir-4{grid-template-columns:repeat(4,1fr)}.hn-dir-7{grid-template-columns:repeat(auto-fit,minmax(230px,1fr))}.hn-dir-7 > :last-child:nth-child(odd){grid-column:auto}.hn-bnav{display:none}.hn-body{padding-bottom:36px}}
    `;
    document.head.appendChild(st);
  }

  window._HB_UNITS = UNITS;
  window._HGH = { UNITS, CONTACT_NO, CONTACT_EMAIL, mkSvg, _e, _bn, _st, injectCSS };
})();
/* HBAYEF Home — Verify Engine, Midnight Shell, Auth Modal & Bottom Nav (Block 2) */
(function () {
  const H = window._HGH; if (!H) return;
  const { UNITS, _e, _bn, _st } = H;

  H.unitByKey = k => UNITS.find(u => u.key === k) || UNITS[0];
  H.unitLogo = k => {
    const u = H.unitByKey(k);
    return window.HB_ORG_MAP?.[k]?.logo_url || u.icon || window.HB_ORG_MAP?.HBAYEF?.logo_url || './icon.svg';
  };

  window.hbRunCleanVerify = async function (rawCode, outEl) {
    const code = String(rawCode || '').trim(); if (!code || !outEl) return;
    outEl.innerHTML = '<div class="hb-vf-card bn" style="text-align:center;color:#94A3B8">যাচাই করা হচ্ছে...</div>';
    try {
      let data = null;
      try { const r = await sb.rpc('verify_any_code', { p_code: code }); if (!r.error && r.data) data = r.data; } catch (_) {}
      if (!data || data.found === false) { const { data: doc } = await sb.from('official_documents').select('*').ilike('serial_no', code).maybeSingle(); if (doc) data = { found: true, kind: 'document', document: doc }; }
      if (!data || data.found === false) {
        const { data: mem } = await sb.from('members').select('*').ilike('member_code', code).maybeSingle();
        if (mem) { const { data: ds } = await sb.from('member_designations').select('*').eq('member_id', mem.id); data = { found: true, kind: 'member', member_data: { member: mem, designations: ds || [] } }; }
      }
      if (!data || data.found === false) { outEl.innerHTML = `<div class="hb-vf-card bn"><span class="hb-vf-pill err">✕ কোনো বৈধ রেকর্ড পাওয়া যায়নি</span></div>`; return; }
      if (data.kind === 'member' || data.member_data || data.member) {
        const box = data.member_data || data.data || data, m = box.member || box.profile || box, ds = box.designations || data.designations || [];
        const prim = Array.isArray(ds) ? (ds.find(x => x.is_primary) || ds[0]) : null;
        const isF = String(m.status || '').toLowerCase() === 'former';
        outEl.innerHTML = `<div class="hb-vf-card bn"><span class="hb-vf-pill ${isF ? 'err' : ''}">${isF ? '• সাবেক সদস্য' : '✓ বৈধ সদস্য (Verified)'}</span>
          ${m.photo_url ? `<div class="hb-vf-head"><img class="hb-vf-photo" src="${_e(m.photo_url)}"><div><div style="font-size:15.5px;font-weight:800;color:#FFF">${_e(m.full_name_en || '')}</div>${m.full_name_bn ? `<div style="font-size:13px;color:#34D399;font-weight:700">${_e(m.full_name_bn)}</div>` : ''}<div style="font-size:11.5px;color:#94A3B8">${_e(prim?.title_full || 'Board Member')}</div></div></div>` : '<div style="height:8px"></div>'}
          <div class="hb-vf-row"><span class="hb-vf-lbl">পদবী</span><span class="hb-vf-val">${_e(prim?.title_full || 'Board Member')}</span></div>
          <div class="hb-vf-row"><span class="hb-vf-lbl">সংগঠন</span><span class="hb-vf-val">${_e(prim?.organization || 'HBAYEF')}</span></div>
          <div class="hb-vf-row" style="border-bottom:none"><span class="hb-vf-lbl">আইডি কোড</span><span class="hb-vf-val" style="font-family:monospace;color:#93C5FD">${_e(m.member_code || code.toUpperCase())}</span></div></div>`;
        return;
      }
      if (data.kind === 'document' || data.document) {
        const d = data.document || data.data || data, arch = !!d.is_archived_deleted;
        outEl.innerHTML = `<div class="hb-vf-card bn"><span class="hb-vf-pill ${arch ? 'err' : ''}">${arch ? '• আর্কাইভকৃত' : '✓ বৈধ সনদ / ডকুমেন্ট'}</span><div style="height:8px"></div>
          <div class="hb-vf-row"><span class="hb-vf-lbl">নাম</span><span class="hb-vf-val">${_e(d.recipient_name_bn || d.recipient_name)}</span></div>
          <div class="hb-vf-row"><span class="hb-vf-lbl">ডকুমেন্ট</span><span class="hb-vf-val">${_e(d.title || d.doc_subtype || '')}</span></div>
          <div class="hb-vf-row"><span class="hb-vf-lbl">সংগঠন</span><span class="hb-vf-val">${_e(d.organization || 'HBAYEF')}</span></div>
          <div class="hb-vf-row" style="border-bottom:none"><span class="hb-vf-lbl">কোড</span><span class="hb-vf-val" style="font-family:monospace;color:#93C5FD">${_e(d.serial_no || code)}</span></div></div>`;
        return;
      }
      outEl.innerHTML = `<div class="hb-vf-card bn"><span class="hb-vf-pill">✓ বৈধ নির্বাচনী রিসিট</span><div class="hb-vf-row" style="border-bottom:none"><span class="hb-vf-lbl">কোড</span><span class="hb-vf-val" style="font-family:monospace">${_e(code)}</span></div></div>`;
    } catch (e) { outEl.innerHTML = `<div class="hb-vf-card bn"><span class="hb-vf-pill err">✕ ত্রুটি: ${_e(e.message)}</span></div>`; }
  };

  window.hgOpenAuth = (tab = 'login') => { $('hg-auth-modal')?.classList.add('open'); window.hgAuthTab(tab); };
  window.hgAuthTab = t => {
    const isReg = t === 'reg';
    $('hg-tab-login').style.display = isReg ? 'none' : 'block';
    $('hg-tab-reg').style.display = isReg ? 'block' : 'none';
    $('hg-bt-lg').className = 'btn ' + (isReg ? 'btn-ghost' : 'btn-green');
    $('hg-bt-rg').className = 'btn ' + (isReg ? 'btn-royal' : 'btn-ghost');
  };

  window.hgJump = id => {
    if (_st.unit !== 'HBAYEF') window.hgSelectUnit('HBAYEF', false);
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  };

  H.buildShell = function () {
    const optHtml = `
      <optgroup label="মূল ফাউন্ডেশন">${UNITS.filter(u => u.group === 'main').map(u => `<option value="${u.key}">${u.name}</option>`).join('')}</optgroup>
      <optgroup label="৩টি অঙ্গসংগঠন">${UNITS.filter(u => u.group === 'wing').map(u => `<option value="${u.key}">${u.name}</option>`).join('')}</optgroup>
      <optgroup label="৭টি বিশেষায়িত কমিটি">${UNITS.filter(u => u.group === 'comm').map(u => `<option value="${u.key}">${u.name}</option>`).join('')}</optgroup>`;

    const app = document.createElement('div'); app.id = 'hb-home-app';
    app.innerHTML = `
      <header class="hn-hdr">
        <div class="hn-in">
          <div class="hn-row">
            <a href="#" class="hn-brand" onclick="window.hgSelectUnit('HBAYEF',true);return false">
              <img class="hn-logo hb-dynamic-logo" src="${_e(H.unitLogo('HBAYEF'))}" alt="HBAYEF" onerror="this.src='./icon.svg'" />
              <div style="min-width:0">
                <div style="font-size:15px;font-weight:800;line-height:1.15;color:#FFF">HBAYEF <span style="color:#34D399">FOUNDATION</span></div>
                <div style="font-size:10px;color:#94A3B8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Youth &amp; Education Foundation</div>
              </div>
            </a>
            <div style="display:flex;align-items:center;gap:7px">
              <a href="election.html" class="btn btn-ghost bn" style="padding:7px 11px;font-size:12px">🗳️ নির্বাচন</a>
              <button onclick="window.hgOpenAuth('login')" class="btn btn-royal bn" style="padding:7px 12px;font-size:12px">🪪 পোর্টাল</button>
            </div>
          </div>
          <div class="hn-sel-bar">
            <select id="hg-unit-sel" class="hn-sel bn" onchange="window.hgSelectUnit(this.value,true)">${optHtml}</select>
          </div>
        </div>
        <div id="hg-ticker-slot"></div>
      </header>

      <div id="hg-sub-bar" class="hn-in" style="display:none;padding-top:14px"></div>

      <main class="hn-body">
        <section id="hg-hero-sec" class="hn-hero">
          <span class="hn-hero-pill bn">● অফিশিয়াল ফাউন্ডেশন ও গভর্ন্যান্স পোর্টাল</span>
          <h1 class="bn">যেখানে তরুণদের <span>মেধা ও নেতৃত্ব</span><br>গড়ে তোলে আগামীর বাংলাদেশ</h1>
          <p class="bn">Hridoy Barua Akash Youth &amp; Education Foundation (HBAYEF)—শিক্ষা, প্রতিযোগিতা, দক্ষতা বিকাশ এবং মানবিক সমাজসেবায় একীভূত প্ল্যাটফর্ম।</p>
          <div class="hn-hero-cta">
            <button onclick="window.hgOpenAuth('login')" class="btn btn-royal bn" style="padding:11px 20px;font-size:13.5px">মেম্বার লগইন / রেজিস্ট্রেশন</button>
            <button onclick="window.hgJump('hg-units-sec')" class="btn btn-ghost bn" style="padding:11px 18px;font-size:13.5px">সংস্থা ও কমিটিসমূহ</button>
          </div>
          <div class="hn-stats">
            <div><b id="hn-stat-mems">—</b><small class="bn">সক্রিয় সদস্য</small></div>
            <div><b>৩টি</b><small class="bn">অঙ্গসংগঠন</small></div>
            <div><b>৭টি</b><small class="bn">বিশেষায়িত কমিটি</small></div>
          </div>
        </section>

        <section id="hg-bday-sec" class="hn-box" style="display:none"></section>
        <section id="hg-cd-sec" class="hn-box" style="display:none"></section>
        <section id="hg-comm-sec" style="display:none"></section>
        <section id="hb-cq-home-quiz" style="display:none"></section>
        <section id="hg-units-sec" class="hn-box"></section>
        <section id="hg-best-sec" class="hn-box" style="display:none"></section>
        <section id="hg-verify-sec" class="hn-box">
          <div class="hn-sec-h"><b>✓ সদস্য ও সনদ যাচাই</b><a href="verify.html">পূর্ণ পেজ →</a></div>
          <input id="hv-code" class="hb-vf-inp" placeholder="সদস্য আইডি (যেমন: FCC271) বা সনদের কোড লিখুন" onkeydown="if(event.key==='Enter')window.hbRunCleanVerify(this.value,$('hv-res'))" />
          <button onclick="window.hbRunCleanVerify($('hv-code').value,$('hv-res'))" class="hb-vf-btn">যাচাই করুন</button>
          <div id="hv-res"></div>
        </section>
        <section id="hg-lead-sec" class="hn-box"></section>
        <section id="hg-gal-sec" class="hn-box" style="display:none"></section>
        <section id="hg-fb-sec" class="hn-box" style="display:none"></section>
        <section id="hb-cq-home-rank" style="display:none"></section>
      </main>

      <footer class="site-footer" style="padding-bottom:74px">
        <div style="color:#F1F5F9;font-weight:700">Hridoy Barua Akash Youth &amp; Education Foundation (HBAYEF)</div>
        <div style="margin-top:4px;font-size:11.5px">Chattogram, Bangladesh • ${H.CONTACT_EMAIL}</div>
        <div style="margin-top:5px;font-size:11px;color:#64748B">© ${_bn(new Date().getFullYear())} HBAYEF Foundation OS • সর্বস্বত্ব সংরক্ষিত</div>
      </footer>

      <nav class="hn-bnav">
        <button class="on" onclick="window.hgSelectUnit('HBAYEF',true)"><i>🏠</i>হোম</button>
        <button onclick="window.hgJump('hg-units-sec')"><i>🏛️</i>কমিটি</button>
        <button onclick="window.hgJump('hb-cq-home-quiz')"><i>🧠</i>কুইজ</button>
        <button onclick="window.hgJump('hg-verify-sec')"><i>✓</i>যাচাই</button>
        <a href="member.html"><i>🪪</i>অ্যাকাউন্ট</a>
      </nav>

      <div id="hg-lb" onclick="if(event.target===this)this.classList.remove('open')"></div>
      <div id="hg-auth-modal" onclick="if(event.target===this)this.classList.remove('open')">
        <div class="hg-sheet">
          <div class="hn-sec-h"><b>🪪 মেম্বার লগইন ও রেজিস্ট্রেশন</b><button onclick="$('hg-auth-modal').classList.remove('open')" class="btn btn-ghost" style="padding:4px 10px">✕</button></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px">
            <button id="hg-bt-lg" onclick="window.hgAuthTab('login')" class="btn btn-green bn">মেম্বার লগইন</button>
            <button id="hg-bt-rg" onclick="window.hgAuthTab('reg')" class="btn btn-ghost bn">নতুন রেজিস্ট্রেশন</button>
          </div>
          <div id="hg-tab-login" style="text-align:center;padding:8px 4px">
            <div style="font-size:15px;font-weight:800;color:#FFF">HBAYEF মেম্বার পোর্টালে প্রবেশ করুন</div>
            <p class="bn" style="font-size:12.5px;color:#94A3B8;margin:7px 0 14px;line-height:1.55">আপনার এক্সিকিউটিভ আইডি কার্ড, DP মেকার, কুইজ, পয়েন্ট, সনদ ও ছুটির আবেদনের জন্য লগইন করুন।</p>
            <a href="member.html" class="btn btn-green bn" style="width:100%;padding:12px;font-size:14px">মেম্বার লগইন পেজে যান →</a>
          </div>
          <div id="hg-tab-reg" style="display:none"><div id="hg-reg-body"></div></div>
        </div>
      </div>`;

    document.body.insertBefore(app, document.body.firstChild);
    const tk = $('hb-ticker-bar'); if (tk) $('hg-ticker-slot').appendChild(tk);
    const reg = $('register'); if (reg) $('hg-reg-body').appendChild(reg);
  };
})();
/* HBAYEF Home — All Dynamic Sections, 7-Committee Directory & Real Supabase Boot (Block 3) */
(function () {
  const H = window._HGH; if (!H) return;
  const { UNITS, CONTACT_NO, CONTACT_EMAIL, mkSvg, _e, _bn, _st } = H;

  const photoOf = r => r.photo_url || (r.member_id && _st.memPhotos[String(r.member_id)]) || (r.display_name && _st.memPhotos[r.display_name.trim().toLowerCase()]) || (r.display_name_bn && _st.memPhotos[r.display_name_bn.trim()]) || '';

  window.hgCopy = txt => {
    try { navigator.clipboard.writeText(txt); } catch (_) {}
    hbToast('কপি হয়েছে: ' + txt, 'success');
  };

  H.renderSubHeader = function () {
    const bar = $('hg-sub-bar'); if (!bar) return;
    if (_st.unit === 'HBAYEF') { bar.style.display = 'none'; return; }
    const u = H.unitByKey(_st.unit), lg = H.unitLogo(u.key);
    bar.style.display = 'block';
    bar.innerHTML = `<div class="hn-box" style="display:flex;align-items:center;justify-content:space-between;gap:10px;border-left:3.5px solid #159A5C">
      <div style="display:flex;align-items:center;gap:11px;min-width:0">
        <img src="${_e(lg)}" style="width:46px;height:46px;object-fit:contain;border-radius:10px;flex-shrink:0" onerror="this.src='./icon.svg'">
        <div style="min-width:0">
          <div style="font-size:15px;font-weight:800;color:#FFF;line-height:1.25">${_e(u.name)}</div>
          <div style="font-size:11px;color:#34D399;font-weight:700;margin-top:2px">${_e(u.en)}</div>
          <div style="font-size:11.5px;color:#94A3B8;margin-top:2px">${_e(u.slogan)}</div>
        </div>
      </div>
      <button onclick="window.hgSelectUnit('HBAYEF',true)" class="btn btn-ghost bn" style="white-space:nowrap">← হোম</button>
    </div>`;
  };

  H.renderCommitteeArea = function () {
    const sec = $('hg-comm-sec'); if (!sec) return;
    const u = H.unitByKey(_st.unit);
    if (u.group !== 'comm') { sec.style.display = 'none'; sec.innerHTML = ''; return; }
    sec.style.display = 'block';
    const [pTitle, pBody] = u.posters[Math.floor(Date.now() / 864e5) % u.posters.length];
    let html = `<div class="hn-poster">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
        <span style="font-size:11px;font-weight:800;color:#6EE7B7">✨ ${_e(pTitle)}</span>
        <span style="font-size:10.5px;color:#94A3B8">${new Date().toLocaleDateString('bn-BD')}</span>
      </div>
      <div style="font-size:15px;font-weight:700;color:#FFF;line-height:1.5">“${_e(pBody)}”</div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:10px;padding-top:9px;border-top:1px solid rgba(148,163,184,.16)">
        <span style="font-size:11px;color:#94A3B8">${_e(u.en)}</span>
        <button type="button" onclick="window.hgCopy('“${_e(pBody)}” — ${_e(u.name)}, HBAYEF')" class="btn btn-ghost bn" style="padding:4px 10px;font-size:11px">📋 কপি</button>
      </div>
    </div>`;
    if (u.action) {
      const a = u.action;
      html += `<div class="hn-act-box">
        <div style="font-size:11.5px;font-weight:800;color:#34D399">${_e(a.badge)}</div>
        <div style="font-size:15px;font-weight:800;color:#FFF;margin-top:3px">${_e(a.title)}</div>
        <div style="font-size:12.5px;color:#CBD5E1;margin-top:4px;line-height:1.55">${_e(a.note)}</div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:11px">
          ${CONTACT_NO ? `<a class="btn btn-green bn" href="tel:${CONTACT_NO}">📞 কল করুন</a><button type="button" class="btn btn-ghost bn" onclick="window.hgCopy('${CONTACT_NO}')">📋 নম্বর কপি</button>` : ''}
          <a class="btn btn-royal bn" href="mailto:${CONTACT_EMAIL}">✉️ ইমেইল করুন</a>
        </div>
        ${a.showPay && CONTACT_NO ? `<div style="margin-top:10px;padding-top:9px;border-top:1px dashed rgba(148,163,184,.22);font-size:11.5px;color:#94A3B8">উপকরণ ছাড়াও কেউ চাইলে ঐচ্ছিকভাবে আর্থিক সহায়তা পাঠাতে পারেন (bKash / Nagad / Rocket): <b style="color:#F8FAFC;font-family:monospace">${CONTACT_NO}</b></div>` : ''}
      </div>`;
    }
    sec.innerHTML = html;
  };

  H.renderDirectory = function () {
    const el = $('hg-units-sec'); if (!el) return;
    const wings = UNITS.filter(u => u.group === 'wing'), comms = UNITS.filter(u => u.group === 'comm');
    const ecLogo = window.HB_ORG_MAP?.HBAYEF_EC?.logo_url || mkSvg('#0F2A56', '🗳️');
    el.innerHTML = `
      <div class="hn-sec-h"><b>🏛️ অঙ্গসংগঠন ও নির্বাচন</b><span>৪টি শাখা</span></div>
      <div class="hn-dir-4" style="margin-bottom:16px">
        ${wings.map(w => `<button class="hn-tile" onclick="window.hgSelectUnit('${w.key}',true)"><img src="${_e(H.unitLogo(w.key))}" onerror="this.src='./icon.svg'"><div><b>${_e(w.short)}</b><span>পোর্টাল →</span></div></button>`).join('')}
        <a class="hn-tile" href="election.html"><img src="${_e(ecLogo)}" onerror="this.src='./icon.svg'"><div><b>নির্বাচন হাব</b><span>ভোট ও ফল →</span></div></a>
      </div>
      <div class="hn-sec-h"><b>🌿 ৭টি বিশেষায়িত কমিটি</b><span>৭টি কমিটি</span></div>
      <div class="hn-dir-7">
        ${comms.map(c => `<button class="hn-tile" onclick="window.hgSelectUnit('${c.key}',true)"><img src="${_e(H.unitLogo(c.key))}" onerror="this.src='./icon.svg'"><div><b>${_e(c.short)}</b><span>প্রবেশ →</span></div></button>`).join('')}
      </div>`;
  };

  H.renderBirthdays = function () {
    const sec = $('hg-bday-sec'); if (!sec) return;
    if (_st.unit !== 'HBAYEF') { sec.style.display = 'none'; return; }
    const d = new Date(), md = `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const bdays = (_st.mems || []).filter(m => m.status !== 'Former' && m.dob && String(m.dob).slice(5, 10) === md);
    if (!bdays.length) { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    sec.innerHTML = `<div class="hn-sec-h" style="margin-bottom:${_st.bdayMin ? '0;padding-bottom:0;border:none' : '11px'}"><b style="color:#FDE68A">🎂 আজকের জন্মদিন (${_bn(bdays.length)})</b>
      <button onclick="window._hgTogBday()" class="btn btn-ghost" style="padding:3px 9px">${_st.bdayMin ? '+' : '−'}</button></div>` +
      (_st.bdayMin ? '' : bdays.map(b => `<div style="display:flex;align-items:center;gap:11px;padding:10px;border-radius:11px;background:#081224;border:1px solid rgba(224,180,76,.35);margin-bottom:7px">
        ${b.photo_url ? `<img src="${_e(b.photo_url)}" style="width:52px;height:64px;border-radius:8px;object-fit:cover;object-position:top center;flex-shrink:0">` : `<div style="width:52px;height:64px;border-radius:8px;background:#0D1B30;display:flex;align-items:center;justify-content:center;font-size:22px">🎂</div>`}
        <div><div style="font-size:10px;font-weight:800;color:#FDE68A">HAPPY BIRTHDAY</div><div style="font-size:14.5px;font-weight:800;color:#FFF">${_e(b.full_name_bn || b.full_name_en)}</div><div style="font-size:11.5px;color:#94A3B8">HBAYEF পরিবারের পক্ষ থেকে জন্মদিনের শুভেচ্ছা!</div></div>
      </div>`).join(''));
  };
  window._hgTogBday = () => { _st.bdayMin = !_st.bdayMin; H.renderBirthdays(); };

  H.renderDualBest = function () {
    const sec = $('hg-best-sec'); if (!sec) return;
    if (_st.unit !== 'HBAYEF' || (!_st.bestMonth && !_st.bestYear)) { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    const card = (r, tag, sub, isG) => !r ? '' : `<div class="hn-best-m ${isG ? 'gold' : ''}">
      ${r.photo_url ? `<img class="hn-best-ph" src="${_e(r.photo_url)}">` : `<div class="hn-best-ph" style="display:flex;align-items:center;justify-content:center;font-weight:800;color:#93C5FD">${_e((r.full_name_en || 'H')[0])}</div>`}
      <div style="min-width:0"><div style="font-size:10.5px;font-weight:800;color:${isG ? '#FDE68A' : '#34D399'}">${tag}</div><div style="font-size:13.5px;font-weight:800;color:#FFF">${_e(r.full_name_bn || r.full_name_en)}</div><div style="font-size:11px;color:#94A3B8;margin-top:2px">${sub}</div></div>
    </div>`;
    sec.innerHTML = `<div class="hn-sec-h"><b>🏆 বেস্ট বোর্ড মেম্বার</b><span>মাসিক ও বার্ষিক</span></div>
      <div class="hn-best-2">${card(_st.bestMonth, '🥇 মাসিক সেরা', _st.bestMonth ? `${_bn(_st.bestMonth.pts)} PTS` : '', false)}${card(_st.bestYear, '👑 বার্ষিক সেরা', _st.bestYear ? `${_bn(_st.bestYear.pts)} PTS • ${_st.bestYear.lbl}` : '', true)}</div>`;
  };

  H.renderCountdowns = function () {
    const sec = $('hg-cd-sec'); if (!sec) return;
    if (_st.cdTimer) clearInterval(_st.cdTimer);
    const list = (_st.countdowns || []).filter(c => c.organization_key === _st.unit);
    if (!list.length) { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    sec.innerHTML = `<div class="hn-sec-h"><b>⏳ আসন্ন ইভেন্ট</b><span>${_bn(list.length)}টি</span></div>
      <div class="hn-cd-grid">${list.map(c => `<div class="hn-cd-card">
        <div style="font-size:14.5px;font-weight:800;color:#FFF">${_e(c.title)}</div>
        ${c.subtitle ? `<div style="font-size:11.5px;color:#94A3B8;margin-top:2px">${_e(c.subtitle)}</div>` : ''}
        <div class="hn-cd-nums" data-cd-target="${_e(c.target_at)}">
          <div class="hn-cd-c"><b class="cd-d">০০</b><small>দিন</small></div><div class="hn-cd-c"><b class="cd-h">০০</b><small>ঘণ্টা</small></div>
          <div class="hn-cd-c"><b class="cd-m">০০</b><small>মিনিট</small></div><div class="hn-cd-c"><b class="cd-s">০০</b><small>সেকেন্ড</small></div>
        </div>
        ${c.action_url ? `<a href="${_e(c.action_url)}" class="btn btn-green bn" style="margin-top:9px;padding:5px 12px;font-size:11.5px">${_e(c.action_label || 'বিস্তারিত')}</a>` : ''}
      </div>`).join('')}</div>`;
    const tick = () => document.querySelectorAll('[data-cd-target]').forEach(box => {
      const df = Math.max(0, new Date(box.dataset.cdTarget).getTime() - Date.now());
      box.querySelector('.cd-d').textContent = _bn(String(Math.floor(df / 864e5)).padStart(2, '0'));
      box.querySelector('.cd-h').textContent = _bn(String(Math.floor((df % 864e5) / 36e5)).padStart(2, '0'));
      box.querySelector('.cd-m').textContent = _bn(String(Math.floor((df % 36e5) / 6e4)).padStart(2, '0'));
      box.querySelector('.cd-s').textContent = _bn(String(Math.floor((df % 6e4) / 1e3)).padStart(2, '0'));
    });
    tick(); _st.cdTimer = setInterval(tick, 1000);
  };

  H.renderLeadership = function () {
    const sec = $('hg-lead-sec'); if (!sec) return;
    const u = H.unitByKey(_st.unit), items = (_st.team || []).filter(r => r.page_key === u.leadKey);
    const advisors = _st.unit === 'HBAYEF' ? (_st.team || []).filter(r => r.page_key === 'home_advisors') : [];
    const isMain = _st.unit === 'HBAYEF';
    if (!items.length && !advisors.length) {
      sec.innerHTML = `<div class="hn-sec-h"><b>👥 নেতৃত্ব পরিচিতি</b></div><div style="text-align:center;color:#94A3B8;font-size:12.5px;padding:10px">এই শাখার নেতৃত্বের তথ্য এখনো যুক্ত করা হয়নি।</div>`;
      return;
    }
    const card = (r, isTop) => `<div class="${isTop ? 'hn-lead-top' : 'hn-lead-c'}">
      <div class="hn-lead-ph">${photoOf(r) ? `<img src="${_e(photoOf(r))}" alt="${_e(r.display_name)}" loading="lazy">` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:800;color:#93C5FD">${_e((r.display_name || 'H')[0])}</div>`}</div>
      <div style="font-size:${isTop ? '15.5px' : '13px'};font-weight:800;color:#FFF">${_e(r.display_name_bn || r.display_name)}</div>
      ${r.display_name_bn ? `<div style="font-size:11px;color:#34D399;font-weight:700;margin-top:2px">${_e(r.display_name)}</div>` : ''}
      <div style="font-size:11px;color:#94A3B8;margin-top:2px">${_e(r.designation || '')}</div>
    </div>`;
    const first = isMain && items.length ? items[0] : null;
    const rest = first ? items.slice(1) : items;
    sec.innerHTML = `<div class="hn-sec-h"><b>👥 ${isMain ? 'শীর্ষ নেতৃত্ব ও সুপ্রিম অথরিটি' : 'নেতৃত্ব পরিচিতি'}</b><span>${_bn(items.length)} জন</span></div>
      ${first ? card(first, true) : ''}
      ${rest.length ? `<div class="hn-lead-grid">${rest.map(r => card(r, false)).join('')}</div>` : ''}
      ${advisors.length ? `<div class="hn-sec-h" style="margin-top:18px"><b>🎖️ উপদেষ্টা পরিষদ</b><span>${_bn(advisors.length)} জন</span></div><div class="hn-lead-grid">${advisors.map(r => card(r, false)).join('')}</div>` : ''}`;
  };

  window.hgSetGalCat = c => { _st.galCat = c; H.renderGallery(); };
  window.hgOpenLightbox = id => {
    const g = (_st.gallery || []).find(x => String(x.id) === String(id)), lb = $('hg-lb'); if (!g || !lb) return;
    lb.innerHTML = `<div class="hg-sheet" style="padding:0;overflow:hidden"><img src="${_e(g.image_url)}" style="width:100%;max-height:66vh;object-fit:contain;background:#040914;display:block"><div style="padding:14px"><div class="row-between"><b style="font-size:15px;color:#FFF">${_e(g.title)}</b><button onclick="$('hg-lb').classList.remove('open')" class="btn btn-ghost" style="padding:4px 10px">✕</button></div>${g.person_name ? `<div style="font-size:12.5px;color:#34D399;font-weight:700;margin-top:4px">🏆 ${_e(g.person_name)}</div>` : ''}${g.caption ? `<div style="font-size:12px;color:#94A3B8;margin-top:4px">${_e(g.caption)}</div>` : ''}</div></div>`;
    lb.classList.add('open');
  };

  H.renderGallery = function () {
    const sec = $('hg-gal-sec'); if (!sec) return;
    if (_st.unit === 'HBAYEF') { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    const u = H.unitByKey(_st.unit), isComm = u.group === 'comm';
    const cats = [['all','সব'],['winner','🏆 বিজয়ী'],['art','🎨 চিত্রকর্ম'],['photography','📷 ফটোগ্রাফি'],['activity','🌱 কার্যক্রম']];
    const items = (_st.gallery || []).filter(g => g.organization_key === _st.unit && (isComm || _st.galCat === 'all' || g.category === _st.galCat));
    sec.innerHTML = `<div class="hn-sec-h"><b>${isComm ? '📸 কমিটির কার্যক্রম গ্যালারি' : '🖼️ কার্যক্রম ও বিজয়ী গ্যালারি'}</b><span>${_bn(items.length)}টি</span></div>
      ${!isComm ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px">${cats.map(([k, l]) => `<button onclick="window.hgSetGalCat('${k}')" class="btn ${_st.galCat === k ? 'btn-royal' : 'btn-ghost'}" style="padding:5px 11px;font-size:11.5px">${l}</button>`).join('')}</div>` : ''}
      ${items.length ? `<div class="hn-gal-grid">${items.map(g => `<div class="hn-gal-c" onclick="window.hgOpenLightbox('${g.id}')"><img src="${_e(g.image_url)}" loading="lazy"><div style="padding:10px 12px"><div style="font-size:13.5px;font-weight:700;color:#FFF">${_e(g.title)}</div>${g.person_name ? `<div style="font-size:12px;color:#34D399;margin-top:2px">🏆 ${_e(g.person_name)}</div>` : ''}${g.caption ? `<div style="font-size:11.5px;color:#94A3B8;margin-top:3px">${_e(g.caption)}</div>` : ''}</div></div>`).join('')}</div>` : '<div style="text-align:center;color:#94A3B8;font-size:12.5px;padding:10px">এই শাখায় এখনো কোনো ছবি যুক্ত হয়নি।</div>'}`;
  };

  H.renderSocials = function () {
    const sec = $('hg-fb-sec'); if (!sec) return;
    const links = _st.unit === 'HBAYEF' ? _st.socials : _st.socials.filter(s => s.organization_key === _st.unit || s.organization_key === 'HBAYEF');
    if (!links.length) { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    sec.innerHTML = `<div class="hn-sec-h"><b>📘 অফিশিয়াল ফেসবুক পেজসমূহ</b><span>${_bn(links.length)}টি</span></div>
      <div class="hn-fb-grid">${links.map(s => `<a class="hn-fb-a" href="${_e(s.url)}" target="_blank" rel="noopener"><span>📘</span><span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${_e(s.label)}</span><span>↗</span></a>`).join('')}</div>`;
  };

  window.hgSelectUnit = function (k, scrollTop = true) {
    _st.unit = UNITS.some(u => u.key === k) ? k : 'HBAYEF';
    window._hgCurUnit = _st.unit; _st.galCat = 'all';
    const sel = $('hg-unit-sel'); if (sel) sel.value = _st.unit;
    history.replaceState(null, '', _st.unit === 'HBAYEF' ? location.pathname : '#unit=' + encodeURIComponent(_st.unit));
    const isMain = _st.unit === 'HBAYEF', showQ = isMain || _st.unit === 'comm_edu';
    ['hg-hero-sec', 'hg-verify-sec', 'hg-units-sec'].forEach(id => { const el = $(id); if (el) el.style.display = isMain ? 'block' : 'none'; });
    const qBox = $('hb-cq-home-quiz'), rBox = $('hb-cq-home-rank');
    if (qBox) { qBox.style.display = showQ ? 'block' : 'none'; if (showQ && window._HBCQ?.qs?.length) window._HBCQ.renderQuizLauncher('hb-cq-home-quiz', false); }
    if (rBox) { if (showQ && window._HBCQ) window._HBCQ.renderRankCard('hb-cq-home-rank'); else rBox.style.display = 'none'; }
    H.renderSubHeader(); H.renderCommitteeArea(); H.renderBirthdays(); H.renderDualBest(); H.renderCountdowns(); H.renderLeadership(); H.renderGallery(); H.renderSocials();
    if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  async function bootHome() {
    const nowY = new Date().getFullYear(), runYr = nowY >= 2027 ? nowY : 2027, curMo = nowY >= 2027 ? (new Date().getMonth() + 1) : 1;
    const [tR, mR, cR, gR, oR, lbM, lbY, sR] = await Promise.allSettled([
      sb.from('portal_team_showcase').select('*').eq('is_active', true).order('sort_order', { ascending: true }),
      sb.rpc('get_public_member_directory'),
      sb.from('portal_countdowns').select('*').eq('is_active', true).order('sort_order', { ascending: true }),
      sb.from('portal_gallery').select('*').eq('is_active', true).order('event_date', { ascending: false }).limit(80),
      sb.from('organization_settings').select('*'),
      sb.rpc('get_points_leaderboard', { p_year: runYr, p_month: curMo }),
      sb.rpc('get_points_leaderboard', { p_year: runYr, p_month: null }),
      sb.from('portal_social_links').select('*').eq('is_active', true).order('sort_order', { ascending: true }),
      window._HBCQ ? window._HBCQ.loadData() : Promise.resolve()
    ]);
    if (tR.status === 'fulfilled' && Array.isArray(tR.value.data)) _st.team = tR.value.data;
    const memList = (mR.status === 'fulfilled' && Array.isArray(mR.value.data)) ? mR.value.data : [];
    _st.mems = memList;
    const actCount = memList.filter(m => m.status !== 'Former').length;
    if ($('hn-stat-mems')) $('hn-stat-mems').textContent = actCount ? _bn(actCount) + '+' : '—';
    memList.forEach(m => { if (m.photo_url) { _st.memPhotos[String(m.id)] = m.photo_url; if (m.full_name_en) _st.memPhotos[m.full_name_en.trim().toLowerCase()] = m.photo_url; if (m.full_name_bn) _st.memPhotos[m.full_name_bn.trim()] = m.photo_url; } });
    if (cR.status === 'fulfilled' && Array.isArray(cR.value.data)) _st.countdowns = cR.value.data;
    if (gR.status === 'fulfilled' && Array.isArray(gR.value.data)) _st.gallery = gR.value.data;
    if (sR.status === 'fulfilled' && Array.isArray(sR.value.data)) _st.socials = sR.value.data;
    if (oR.status === 'fulfilled' && Array.isArray(oR.value.data)) { window.HB_ORG_MAP = window.HB_ORG_MAP || {}; oR.value.data.forEach(o => { window.HB_ORG_MAP[o.org_key] = o; }); if (typeof hbApplyLogos === 'function') hbApplyLogos(); }

    const mRows = (lbM.status === 'fulfilled' && Array.isArray(lbM.value.data)) ? lbM.value.data : [];
    const yRows = (lbY.status === 'fulfilled' && Array.isArray(lbY.value.data)) ? lbY.value.data : [];
    const topM = mRows.find(r => Number(r.monthly_points || 0) > 0) || yRows.find(r => Number(r.yearly_points || r.total_points || 0) > 0);
    if (topM) _st.bestMonth = Object.assign({}, topM, { pts: Number(topM.monthly_points || topM.yearly_points || topM.total_points || 0) });
    const prevTop = [...yRows].sort((a, b) => Number(b.legacy_points || 0) - Number(a.legacy_points || 0))[0];
    if (prevTop && Number(prevTop.legacy_points || 0) > 0) _st.bestYear = Object.assign({}, prevTop, { pts: Number(prevTop.legacy_points), lbl: '২০২৬ সেরা' });
    else if (yRows[0] && Number(yRows[0].yearly_points || yRows[0].total_points || 0) > 0) _st.bestYear = Object.assign({}, yRows[0], { pts: Number(yRows[0].yearly_points || yRows[0].total_points), lbl: `সেশন ${_bn(runYr)}` });

     H.renderDirectory();
    const initUnit = location.hash.startsWith('#unit=') ? decodeURIComponent(location.hash.slice(6)) : 'HBAYEF';
    window.hgSelectUnit(initUnit, false);
  }

  window.addEventListener('DOMContentLoaded', () => {
    H.injectCSS();
    const p = location.pathname.toLowerCase();
    if (!p.includes('verify') && !p.includes('election') && !p.includes('member') && !p.includes('admin')) {
      H.buildShell();
      H.renderDirectory();
      window.hgSelectUnit('HBAYEF', false);
      setTimeout(bootHome, 150);
    }
  });
})();
