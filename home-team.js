/* HBAYEF Foundation OS — Original Clean Box Portal + 7 Committees (home-team.js v51 — Block 1 of 4) */
(function () {
  const CONTACT_NO = '01864957209';
  const CONTACT_EMAIL = 'hridoybaruaakashyoutheducation@gmail.com';

  const mkSvg = (bg, ico) => 'data:image/svg+xml;utf8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" fill="${bg}" stroke="#D4AF37" stroke-width="2.5"/><text x="32" y="41" text-anchor="middle" font-size="27">${ico}</text></svg>`
  );

  const UNITS = [
    { key: 'HBAYEF', name: 'HBAYEF (মূল ফাউন্ডেশন)', short: 'HBAYEF', en: 'Hridoy Barua Akash Youth & Education Foundation', group: 'main', leadKey: 'home_leadership', slogan: 'শিক্ষা, নেতৃত্ব, প্রতিভা বিকাশ ও সামাজিক কল্যাণের কেন্দ্রীয় প্ল্যাটফর্ম' },
    { key: 'TALENTOVA', name: 'TALENTOVA', short: 'TALENTOVA', en: 'A New Horizon of Talent', group: 'wing', leadKey: 'talentova', slogan: 'প্রতিভার নতুন দিগন্ত • National Knowledge Quiz & Olympiad' },
    { key: 'GENIUS X', name: 'GENIUS X', short: 'GENIUS X', en: 'Redefining Brilliance', group: 'wing', leadKey: 'genius_x', slogan: 'মেধার নতুন সংজ্ঞা • Genius Challenge & Elite Genius' },
    { key: 'NB EXCELSTAR PLATFORM', name: 'NB EXCELSTAR PLATFORM', short: 'NB EXCELSTAR', en: 'The New Home of Excellence', group: 'wing', leadKey: 'nb_excelstar', slogan: 'উৎকর্ষের নতুন ঠিকানা • Quiznova & National Merit' },
    { key: 'comm_edu', name: 'শিক্ষা, সংস্কৃতি ও প্রতিযোগিতা বিষয়ক কমিটি', short: 'শিক্ষা ও সংস্কৃতি', en: 'Education, Culture & Competition Committee', group: 'comm', leadKey: 'comm_edu', icon: mkSvg('#00388C', '🎓'), slogan: 'মেধা বিকাশ, সংস্কৃতি চর্চা ও জাতীয় পর্যায়ের প্রতিযোগিতা' },
    { key: 'comm_blood', name: 'স্বেচ্ছায় রক্তদান কমিটি', short: 'স্বেচ্ছায় রক্তদান', en: 'Voluntary Blood Donation Committee', group: 'comm', leadKey: 'comm_blood', icon: mkSvg('#991B1B', '🩸'), slogan: 'মানবতার তরে রক্তদান — একটি জীবন, একটি হাসি' },
    { key: 'comm_env', name: 'পরিবেশ সুরক্ষা, উন্নয়ন ও বৃক্ষরোপণ কমিটি', short: 'পরিবেশ ও বৃক্ষরোপণ', en: 'Environment & Tree Plantation Committee', group: 'comm', leadKey: 'comm_env', icon: mkSvg('#006A4E', '🌱'), slogan: 'সবুজ পৃথিবী, নিরাপদ ভবিষ্যৎ — বৃক্ষরোপণে তরুণ সমাজ' },
    { key: 'comm_winter', name: 'পথশিশু সহায়তা ও শীতবস্ত্র বিতরণ কমিটি', short: 'পথশিশু ও শীতবস্ত্র', en: 'Street Children & Winter Relief Committee', group: 'comm', leadKey: 'comm_winter', icon: mkSvg('#0E7490', '🧣'), slogan: 'উষ্ণতার বন্ধনে মানবতা — অসহায় শিশুদের পাশে আমরা' },
    { key: 'comm_health', name: 'স্বাস্থ্যসেবা ও সচেতনতা কমিটি', short: 'স্বাস্থ্যসেবা ও সচেতনতা', en: 'Healthcare & Awareness Committee', group: 'comm', leadKey: 'comm_health', icon: mkSvg('#0F766E', '🩺'), slogan: 'সুস্থ দেহ, সুন্দর মন — সবার জন্য স্বাস্থ্য সচেতনতা' },
    { key: 'comm_youth', name: 'যুব উন্নয়ন ও দক্ষতা বিকাশ কমিটি', short: 'যুব ও দক্ষতা বিকাশ', en: 'Youth Development & Skill Building Committee', group: 'comm', leadKey: 'comm_youth', icon: mkSvg('#1E3A8A', '🚀'), slogan: 'দক্ষ তরুণ, সমৃদ্ধ দেশ — নেতৃত্ব ও ক্যারিয়ার গঠনে এগিয়ে' },
    { key: 'comm_debate', name: 'যুব নেতৃত্ব, বিতর্ক ও ক্রীড়া উন্নয়ন কমিটি', short: 'যুব নেতৃত্ব, বিতর্ক ও ক্রীড়া', en: 'Youth Leadership, Debate & Sports Development Committee', group: 'comm', leadKey: 'comm_debate', icon: mkSvg('#312E81', '🎙️'), slogan: 'যুক্তি, নেতৃত্ব, উপস্থিত বক্তৃতা ও ক্রীড়া চর্চায় আলোকিত তরুণ সমাজ' }
  ];

  const GOV_HOTLINES = [
    ['সরকারি তথ্য ও সেবা', '৩৩৩', '333'], ['জাতীয় জরুরি সেবা', '৯৯৯', '999'], ['ফায়ার সার্ভিস', '১০২', '102'],
    ['নারী ও শিশু নির্যাতন', '১০৯', '109'], ['শিশু সহায়তা লাইন', '১০৯৮', '1098'], ['দুদক হটলাইন', '১০৬', '106'],
    ['সুপ্রীম কোর্ট হেল্পলাইন', '১০৩', '103'], ['দুর্যোগের আগাম বার্তা', '১০৯০', '1090'], ['স্মার্ট ভূমি সেবা', '১৬১২২', '16122'],
    ['বিআরটিএ (বিএসপি)', '১৬১০৭', '16107'], ['কর্মচারী কল্যাণ বোর্ড', '১৬১০৯', '16109'], ['মাদকদ্রব্য নিয়ন্ত্রণ', '০১৯০৮৮৮৮৮৮৮', '01908888888'],
    ['অভ্যন্তরীণ নৌ-পরিবহন', '১৬১১৩', '16113'], ['পাসপোর্ট বাতায়ন', '১৬৪৪৫', '16445'], ['মুক্তিযোদ্ধা কল্যাণ ট্রাস্ট', '১৬১৭১', '16171'],
    ['প্রবাসী কল সেন্টার', '১৬১৩৫', '16135'], ['ই-জিপি ইমার্জেন্সি', '১৬৫৭৫', '16575'], ['টেলিযোগাযোগ সেবা', '১০০', '100'],
    ['বিদ্যুৎ বিভাগ সেবা', '১৬৯৯৯', '16999'], ['লিগ্যাল এইড হেল্পলাইন', '১৬৬৯৯', '16699'], ['শ্রমিক হেল্পলাইন', '১৬৩৫৭', '16357'],
    ['সর্বজনীন পেনশন স্কিম', '১৬১৩১', '16131'], ['কোস্ট গার্ড হটলাইন', '১৬১১১', '16111']
  ];

  function getGreeting() {
    const d = new Date(), m = d.getMonth() + 1, day = d.getDate();
    if (m === 12 && day >= 22 && day <= 27) return { badge: '🎄 Merry Christmas • শুভ বড়দিন', ribbon: '🎄 শুভ বড়দিন — শান্তি, ভালোবাসা ও সম্প্রীতির শুভেচ্ছা' };
    if (m === 1 && day <= 2) return { badge: '✨ Happy New Year', ribbon: '✨ শুভ ইংরেজি নববর্ষ — HBAYEF পরিবারের পক্ষ থেকে শুভেচ্ছা' };
    if (m === 2 && day >= 19 && day <= 21) return { badge: '🕊️ অমর একুশে', ribbon: '🕊️ অমর একুশে — শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস' };
    if (m === 3 && day >= 24 && day <= 26) return { badge: '🇧🇩 মহান স্বাধীনতা দিবস', ribbon: '🇧🇩 ২৬শে মার্চ — মহান স্বাধীনতা ও জাতীয় দিবস' };
    if (m === 4 && day >= 12 && day <= 15) return { badge: '🌺 পহেলা বৈশাখ', ribbon: '🌺 পহেলা বৈশাখ — শুভ বাংলা নববর্ষ' };
    if (m === 12 && day >= 14 && day <= 16) return { badge: '🇧🇩 মহান বিজয় দিবস', ribbon: '🇧🇩 ১৬ই ডিসেম্বর — মহান বিজয় দিবস' };
    return { badge: '🏛️ HBAYEF Foundation OS', ribbon: '' };
  }

  const _e = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const _bn = s => String(s ?? '').replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  const _st = { unit: 'HBAYEF', galCat: 'all', team: [], mems: [], memPhotos: {}, countdowns: [], gallery: [], bestMonth: null, bestYear: null, bdayMin: false, hotMore: false, cdTimer: null, tvTimer: null, tvIdx: 0 };

  function injectCSS() {
    if (document.getElementById('hb-home51-css')) return;
    const st = document.createElement('style'); st.id = 'hb-home51-css';
    st.textContent = `
      body.hb-gov-home{background:#EAF0F6!important;background-image:none!important;color:#0F172A!important;margin:0;padding:0;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif}
      body.hb-gov-home > header.site-header,body.hb-gov-home > main,body.hb-gov-home > footer.site-footer{display:none!important}
      .hg-greet{background:linear-gradient(90deg,#061838,#006A4E,#061838);color:#FEF08A;text-align:center;padding:6px 10px;font-size:12px;font-weight:800;border-bottom:1.5px solid #D4AF37}
      .hg-topbar{background:#006A4E;color:#FFF;padding:8px 12px;border-bottom:2.5px solid #D4AF37}
      .hg-in{max-width:1040px;margin:0 auto}
      .hg-top-flex{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px}
      .hg-clock{font-size:11.5px;line-height:1.3}.hg-clock b{display:block;font-size:12.5px;color:#FFF;font-weight:800}.hg-clock span{color:#D1FAE5;font-weight:700}
      .hg-sel{flex:1;max-width:420px;padding:7px 10px;border-radius:8px;border:1.5px solid rgba(255,255,255,.45);background:rgba(0,0,0,.25);color:#FFF;font-size:12.5px;font-weight:700;outline:none;min-width:170px}
      .hg-sel option,.hg-sel optgroup{background:#061838;color:#FFF}
      .hg-hero{background:#041229;height:215px;position:relative;overflow:hidden;border-bottom:2px solid #061838}
      @media(min-width:680px){.hg-hero{height:270px}}
      .hg-tv-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity 1.1s ease}
      .hg-tv-img.on{opacity:1}
      .hg-tv-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,16,38,.18) 0%,rgba(4,16,38,.55) 100%);pointer-events:none}
      .hg-tv-wm{position:absolute;top:12px;right:14px;width:54px;height:54px;object-fit:contain;filter:drop-shadow(0 2px 8px rgba(0,0,0,.65));z-index:2;border-radius:50%;background:rgba(255,255,255,.92);padding:3px}
      .hg-tv-pill{position:absolute;left:12px;bottom:12px;z-index:2;background:rgba(6,24,56,.82);color:#FEF08A;border:1.5px solid rgba(212,175,55,.7);padding:5px 12px;border-radius:99px;font-size:12px;font-weight:800;backdrop-filter:blur(6px)}
      .hg-nav{background:#FFF;border-bottom:2px solid #006A4E;box-shadow:0 3px 10px rgba(6,24,56,.06)}
      .hg-nav-in{max-width:1040px;margin:0 auto;padding:7px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}
      .hg-nav-row{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%}
      .hg-nav-links{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
      .hg-nav a,.hg-nav button{text-decoration:none;font-size:12px;font-weight:800;padding:7px 11px;border-radius:8px;color:#061838;background:#F1F5F9;border:1px solid #CBD5E1;cursor:pointer;white-space:nowrap}
      .hg-auth-pill{background:linear-gradient(125deg,#006A4E,#00388C)!important;color:#FFF!important;border:none!important;padding:7px 13px!important;box-shadow:0 3px 10px rgba(6,24,56,.18)}
      #hg-ticker-slot .ticker-bar{border-radius:10px;background:#061838;border:1px solid #006A4E}
      #hg-ticker-slot .ticker-pill{background:#D91E36;color:#FFF;border:none}
      .hg-body{max-width:1040px;margin:12px auto 34px;padding:0 12px;display:flex;flex-direction:column;gap:14px}
      .hg-box{background:#FFF;border:1px solid #CBD8E6;border-radius:13px;padding:13px;box-shadow:0 4px 14px rgba(6,24,56,.05);color:#0F172A}
      .hg-bar{background:#006A4E;color:#FFF!important;padding:8px 12px;border-radius:9px;font-size:13.5px;font-weight:800;display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:11px;white-space:nowrap;overflow:hidden}
      .hg-bar *{color:#FFF!important}.hg-bar.navy{background:#061838}.hg-bar.gold{background:linear-gradient(90deg,#061838,#9A6B16)}
      #hb-cq-home-quiz .hqz-card,#hb-cq-home-rank .hqz-card{background:#FFF;border:1px solid #CBD8E6;border-top:3.5px solid #006A4E;color:#0F172A;box-shadow:0 4px 14px rgba(6,24,56,.05)}
      #hb-cq-home-quiz .hqz-head{background:linear-gradient(90deg,#061838,#006A4E);margin:-16px -16px 12px;padding:10px 14px;border-radius:12px 12px 0 0;border-bottom:none}
      #hb-cq-home-quiz .hqz-st{background:#F8FAFC;border-color:#CBD5E1}#hb-cq-home-quiz .hqz-st b{color:#061838}#hb-cq-home-quiz .hqz-st small{color:#475569}
      #hb-cq-home-quiz .hqz-inp{background:#F8FAFC;color:#061838;border-color:#94A3B8}
      #hb-cq-home-quiz .hqz-done{background:#F0FDF4;border-color:#86EFAC;color:#006A4E}
      #hb-cq-home-rank .hqz-lb{background:#F8FAFC;border-color:#D4AF37;color:#061838}#hb-cq-home-rank .hqz-lb b{color:#061838}
      .hb-vf-inp{width:100%;box-sizing:border-box;text-align:center;font-size:14.5px;font-weight:800;letter-spacing:.8px;padding:11px;border:1.5px solid #CBD5E1;border-radius:10px;color:#061838;background:#F8FAFC;font-family:monospace;outline:none}
      .hb-vf-inp:focus{border-color:#006A4E;background:#FFF}
      .hb-vf-btn{width:100%;margin-top:8px;padding:11px;border:none;border-radius:10px;background:#061838;color:#FFF;font-size:14px;font-weight:800;cursor:pointer}
      .hb-vf-card{margin-top:12px;background:#FFF;color:#061838;border-radius:12px;border:1px solid #D6E0EB;border-top:4px solid #006A4E;padding:15px}
      .hb-vf-pill{display:inline-flex;align-items:center;gap:5px;background:#006A4E;color:#FFF;padding:4px 12px;border-radius:99px;font-size:12px;font-weight:800}
      .hb-vf-pill.err{background:#D91E36}
      .hb-vf-head{display:flex;align-items:center;gap:12px;margin:12px 0 8px;padding-bottom:10px;border-bottom:1px dashed #E2E8F0}
      .hb-vf-photo{width:70px;height:86px;border-radius:9px;object-fit:cover;object-position:top center;border:2px solid #061838;background:#E8EFF9;flex-shrink:0}
      .hb-vf-row{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px dashed #E2E8F0;font-size:12.5px}
      .hb-vf-lbl{color:#475569;font-weight:700}.hb-vf-val{color:#061838;font-weight:800;text-align:right;word-break:break-word}
      .hg-dir-4{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
      .hg-dir-7{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
      .hg-dir-7 > :last-child:nth-child(3n+1){grid-column:1 / -1}
      .hg-tile{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:4px;padding:9px 6px;background:#F8FAFC;border:1.5px solid #CFDCE8;border-radius:10px;text-decoration:none;color:#061838;cursor:pointer;transition:all .15s}
      .hg-tile:hover{border-color:#006A4E;background:#ECFDF5;transform:translateY(-1px)}
      .hg-tile img{width:34px;height:34px;object-fit:contain;display:block}
      .hg-tile b{font-size:11.5px;font-weight:900;color:#061838;line-height:1.22}
      .hg-tile span{font-size:9.8px;font-weight:700;color:#006A4E}
      .hg-best-2{display:grid;grid-template-columns:1fr 1fr;gap:9px}
      .hg-best-mini{background:#F8FAFC;border:1.5px solid #CBD8E6;border-radius:11px;padding:9px;display:flex;align-items:center;gap:9px;min-width:0}
      .hg-best-mini.gold{background:linear-gradient(135deg,#FFFBEB,#FFF);border-color:#D4AF37}
      .hg-best-ph{width:52px;height:64px;border-radius:8px;object-fit:cover;object-position:top center;border:2px solid #061838;background:#E8EFF9;flex-shrink:0}
      .hg-cd-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px}
      .hg-cd-card{background:linear-gradient(135deg,#061838,#0B2E6B);color:#FFF;border-radius:12px;padding:12px;border-top:3.5px solid #006A4E}
      .hg-cd-nums{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px}
      .hg-cd-cell{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);border-radius:8px;padding:6px 2px;text-align:center}
      .hg-cd-cell b{display:block;font-size:17px;color:#6EE7B7;line-height:1.1}.hg-cd-cell small{font-size:10px;color:#F1F5F9;font-weight:700}
      .hg-lead-stack{display:flex;flex-direction:column;align-items:center;gap:13px}
      .hg-lead-founder{width:100%;max-width:330px;background:#FFF;border:2px solid #D4AF37;border-radius:13px;padding:11px;box-sizing:border-box;box-shadow:0 7px 20px rgba(6,24,56,.1)}
      .hg-lead-one{width:100%;max-width:265px;background:#FFF;border:1.5px solid #CBD5E1;border-radius:12px;padding:10px;box-sizing:border-box}
      .hg-lead-sub{width:100%;max-width:305px;background:#FFF;border:1.5px solid #CBD5E1;border-radius:12px;padding:11px;box-sizing:border-box}
      .hg-lead-frame{width:100%;aspect-ratio:4/5;border-radius:8px;overflow:hidden;background:#E8EFF9;border:1px solid #CBD5E1}
      .hg-lead-frame img{width:100%;height:100%;object-fit:cover;object-position:top center;display:block}
      .hg-gal-stack{display:flex;flex-direction:column;align-items:center;gap:13px}
      .hg-gal-one{width:100%;max-width:380px;background:#FFF;border:1.5px solid #CBD5E1;border-radius:12px;overflow:hidden;cursor:pointer}
      .hg-gal-one img{width:100%;aspect-ratio:4/3;object-fit:cover;object-position:top center;display:block}
      .hg-hot-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
      .hg-hot-mini{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:7px 4px;background:#F8FAFC;border:1px solid #CFDCE8;border-radius:9px;text-decoration:none;color:#0F172A;gap:2px}
      .hg-hot-mini b{color:#D91E36;font-size:13.5px;font-weight:900;line-height:1.1;word-break:break-all}.hg-hot-mini span{font-size:10px;font-weight:700;color:#1E293B;line-height:1.2}
      .hg-hot-tog{width:100%;margin-top:9px;padding:8px;border-radius:8px;border:1.5px solid #CBD5E1;background:#F8FAFC;color:#061838;font-size:12.5px;font-weight:800;cursor:pointer}
      #hg-auth-modal,#hg-lb{position:fixed;inset:0;z-index:9998;background:rgba(3,10,24,.84);display:none;align-items:center;justify-content:center;padding:12px}
      #hg-auth-modal.open,#hg-lb.open{display:flex}
      .hg-sheet{width:100%;max-width:560px;max-height:90vh;overflow-y:auto;background:#FFF;color:#061838;border-radius:16px;padding:15px}
      #hg-reg-body .inp{background:#F8FAFC!important;color:#061838!important;border:1.5px solid #94A3B8!important;font-weight:600}
      #hg-reg-body p,#hg-reg-body label{color:#1E293B!important}
      #hg-top-btn{position:fixed;left:12px;bottom:14px;z-index:35;width:36px;height:36px;border-radius:50%;border:1.5px solid #006A4E;background:rgba(255,255,255,.95);color:#006A4E;font-size:16px;font-weight:900;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.18);opacity:0;pointer-events:none;transition:opacity .2s}
      #hg-top-btn.show{opacity:1;pointer-events:auto}
      @media(max-width:680px){.hg-best-mini{flex-direction:column;text-align:center;gap:5px}.hg-nav-links{display:none;width:100%;padding-top:6px}.hg-nav-links.open{display:flex}}
      @media(min-width:681px){.hg-menu-tog{display:none!important}.hg-nav-row{width:auto}.hg-dir-4{grid-template-columns:repeat(4,1fr)}.hg-dir-7{grid-template-columns:repeat(4,1fr)}.hg-dir-7 > :last-child:nth-child(3n+1){grid-column:auto}.hg-hot-grid{grid-template-columns:repeat(6,1fr)}}
    `;
    document.head.appendChild(st);
  }

  window._HB_UNITS = UNITS;
  window._HGH = { UNITS, GOV_HOTLINES, CONTACT_NO, CONTACT_EMAIL, mkSvg, getGreeting, _e, _bn, _st, injectCSS };
})();
/* HBAYEF Home — TV Slider, Verify, Clock & Shell (Block 2 of 4) */
(function () {
  const H = window._HGH; if (!H) return;
  const { UNITS, getGreeting, _e, _bn, _st } = H;

  const TV_SLIDES = [
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1100&q=75',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1100&q=75',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1100&q=75'
  ];

  H.unitByKey = k => UNITS.find(u => u.key === k) || UNITS[0];
  H.unitLogo = k => {
    const u = H.unitByKey(k);
    return window.HB_ORG_MAP?.[k]?.logo_url || u.icon || window.HB_ORG_MAP?.HBAYEF?.logo_url || './icon.svg';
  };

  H.renderTV = function () {
    const hero = $('hg-hero'); if (!hero) return;
    const g = getGreeting(), u = H.unitByKey(_st.unit);
    const unitImgs = (_st.gallery || []).filter(x => x.organization_key === _st.unit && x.image_url).slice(0, 4).map(x => x.image_url);
    const imgs = unitImgs.length ? unitImgs : TV_SLIDES;
    const badge = _st.unit === 'HBAYEF' ? g.badge : u.name;
    hero.innerHTML = imgs.map((src, i) => `<img class="hg-tv-img ${i === 0 ? 'on' : ''}" src="${_e(src)}" alt="HBAYEF">`).join('') +
      `<div class="hg-tv-shade"></div>
       <img class="hg-tv-wm hb-dynamic-logo" src="${_e(H.unitLogo(_st.unit))}" alt="HBAYEF" onerror="this.src='./icon.svg'">
       <div class="hg-tv-pill">${_e(badge)}</div>`;
        const wm = hero.querySelector('.hg-tv-wm'); if (wm && window.hbStripWhiteBg) window.hbStripWhiteBg(wm.src, 228).then(u => { if (u) wm.src = u; });
    if (_st.tvTimer) clearInterval(_st.tvTimer);
    _st.tvIdx = 0;
    if (imgs.length > 1) {
      _st.tvTimer = setInterval(() => {
        const list = hero.querySelectorAll('.hg-tv-img'); if (!list.length) return;
        list[_st.tvIdx % list.length]?.classList.remove('on');
        _st.tvIdx = (_st.tvIdx + 1) % list.length;
        list[_st.tvIdx]?.classList.add('on');
      }, 4800);
    }
  };

  window.hbRunCleanVerify = async function (rawCode, outEl) {
    const code = String(rawCode || '').trim(); if (!code || !outEl) return;
    outEl.innerHTML = '<div class="hb-vf-card bn" style="text-align:center;color:#334155">যাচাই করা হচ্ছে...</div>';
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
          ${m.photo_url ? `<div class="hb-vf-head"><img class="hb-vf-photo" src="${_e(m.photo_url)}"><div><div style="font-size:16px;font-weight:900">${_e(m.full_name_en || '')}</div>${m.full_name_bn ? `<div style="font-size:13.5px;font-weight:700;color:#006A4E">${_e(m.full_name_bn)}</div>` : ''}<div style="font-size:11.5px;color:#334155">${_e(prim?.title_full || 'Board Member')}</div></div></div>` : '<div style="height:8px"></div>'}
          <div class="hb-vf-row"><span class="hb-vf-lbl">পদবী</span><span class="hb-vf-val">${_e(prim?.title_full || 'Board Member')}</span></div>
          <div class="hb-vf-row"><span class="hb-vf-lbl">সংগঠন</span><span class="hb-vf-val">${_e(prim?.organization || 'HBAYEF')}</span></div>
          <div class="hb-vf-row" style="border-bottom:none"><span class="hb-vf-lbl">আইডি কোড</span><span class="hb-vf-val" style="font-family:monospace;color:#00388C">${_e(m.member_code || code.toUpperCase())}</span></div></div>`;
        return;
      }
      if (data.kind === 'document' || data.document) {
        const d = data.document || data.data || data, arch = !!d.is_archived_deleted;
        outEl.innerHTML = `<div class="hb-vf-card bn"><span class="hb-vf-pill ${arch ? 'err' : ''}">${arch ? '• আর্কাইভকৃত' : '✓ বৈধ সনদ / ডকুমেন্ট'}</span><div style="height:8px"></div>
          <div class="hb-vf-row"><span class="hb-vf-lbl">নাম</span><span class="hb-vf-val">${_e(d.recipient_name_bn || d.recipient_name)}</span></div>
          <div class="hb-vf-row"><span class="hb-vf-lbl">ডকুমেন্ট</span><span class="hb-vf-val">${_e(d.title || d.doc_subtype || '')}</span></div>
          <div class="hb-vf-row"><span class="hb-vf-lbl">সংগঠন</span><span class="hb-vf-val">${_e(d.organization || 'HBAYEF')}</span></div>
          <div class="hb-vf-row" style="border-bottom:none"><span class="hb-vf-lbl">কোড</span><span class="hb-vf-val" style="font-family:monospace;color:#00388C">${_e(d.serial_no || code)}</span></div></div>`;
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
    $('hg-bt-lg').style.background = isReg ? '#F1F5F9' : '#006A4E';
    $('hg-bt-lg').style.color = isReg ? '#061838' : '#FFF';
    $('hg-bt-rg').style.background = isReg ? '#00388C' : '#F1F5F9';
    $('hg-bt-rg').style.color = isReg ? '#FFF' : '#061838';
  };

  function startClock() {
    const days = ['রবিবার','সোমবার','মঙ্গলবার','বুধবার','বৃহস্পতিবার','শুক্রবার','শনিবার'];
    const mons = ['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
    const tick = () => {
      const el = $('hg-clock'); if (!el) return;
      const d = new Date(), h24 = d.getHours(), h12 = (h24 % 12) || 12;
      const per = h24 < 5 ? 'রাত' : (h24 < 12 ? 'সকাল' : (h24 < 15 ? 'দুপুর' : (h24 < 18 ? 'বিকাল' : (h24 < 20 ? 'সন্ধ্যা' : 'রাত'))));
      el.innerHTML = `<b>📅 ${days[d.getDay()]}, ${_bn(d.getDate())} ${mons[d.getMonth()]} ${_bn(d.getFullYear())}</b><span>🕒 ${_bn(String(h12).padStart(2, '0'))}:${_bn(String(d.getMinutes()).padStart(2, '0'))}:${_bn(String(d.getSeconds()).padStart(2, '0'))} ${per}</span>`;
    };
    tick(); setInterval(tick, 1000);
  }

  H.buildShell = function () {
    document.body.classList.add('hb-gov-home');
    const g = getGreeting();
    const optHtml = `
      <optgroup label="মূল ফাউন্ডেশন">${UNITS.filter(u => u.group === 'main').map(u => `<option value="${u.key}">${u.name}</option>`).join('')}</optgroup>
      <optgroup label="৩টি অঙ্গসংগঠন">${UNITS.filter(u => u.group === 'wing').map(u => `<option value="${u.key}">${u.name}</option>`).join('')}</optgroup>
      <optgroup label="৭টি বিশেষায়িত কমিটি">${UNITS.filter(u => u.group === 'comm').map(u => `<option value="${u.key}">${u.name}</option>`).join('')}</optgroup>`;

    const app = document.createElement('div'); app.id = 'hb-ministry-app';
    app.innerHTML = `
      ${g.ribbon ? `<div class="hg-greet">${_e(g.ribbon)}</div>` : ''}
      <div class="hg-topbar"><div class="hg-in hg-top-flex">
        <div id="hg-clock" class="hg-clock"></div>
        <select id="hg-unit-sel" class="hg-sel" onchange="window.hgSelectUnit(this.value,true)">${optHtml}</select>
      </div></div>
      <section class="hg-hero" id="hg-hero"></section>
      <nav class="hg-nav"><div class="hg-nav-in">
        <div class="hg-nav-row">
          <button class="hg-menu-tog" onclick="$('hg-nav-links').classList.toggle('open')">☰ মেনু</button>
          <button class="hg-auth-pill" onclick="window.hgOpenAuth('login')">🪪 লগইন / রেজিস্ট্রেশন</button>
        </div>
        <div id="hg-nav-links" class="hg-nav-links">
          <a href="#" onclick="window.hgSelectUnit('HBAYEF',true);return false">🏠 হোম</a>
          <a href="#hg-verify-sec" onclick="if(window._hgCurUnit!=='HBAYEF')window.hgSelectUnit('HBAYEF',false)">✓ যাচাই</a>
          <a href="#hg-units-sec" onclick="if(window._hgCurUnit!=='HBAYEF')window.hgSelectUnit('HBAYEF',false)">🏛️ সংস্থা ও কমিটি</a>
          <a href="#hg-lead-sec">👥 নেতৃত্ব</a>
          <a href="election.html">🗳️ নির্বাচন</a>
        </div>
      </div></nav>
      <div id="hg-ticker-slot" class="hg-in" style="padding:9px 12px 0"></div>
      <div id="hg-sub-bar" class="hg-in" style="display:none;padding:10px 12px 0"></div>
      <div class="hg-body">
        <section id="hg-bday-sec" class="hg-box" style="display:none"></section>
        <section id="hg-cd-sec" class="hg-box" style="display:none"></section>
        <section id="hb-cq-home-quiz" style="display:none"></section>
        <section id="hg-best-sec" class="hg-box" style="display:none"></section>
        <section id="hg-verify-sec" class="hg-box">
          <div class="hg-bar navy"><span>✓ সদস্য ও সনদ যাচাই</span><a href="verify.html" style="font-size:11.5px;text-decoration:none">পূর্ণ পেজ →</a></div>
          <input id="hv-code" class="hb-vf-inp" placeholder="সদস্য আইডি (যেমন: FCC271) বা সনদের কোড লিখুন" onkeydown="if(event.key==='Enter')window.hbRunCleanVerify(this.value,$('hv-res'))" />
          <button onclick="window.hbRunCleanVerify($('hv-code').value,$('hv-res'))" class="hb-vf-btn">যাচাই করুন</button>
          <div id="hv-res"></div>
        </section>
        <section id="hg-units-sec" class="hg-box"></section>
        <section id="hg-lead-sec" class="hg-box"></section>
        <section id="hg-gal-sec" class="hg-box" style="display:none"></section>
        <section id="hb-cq-home-rank" style="display:none"></section>
        <section id="hg-hotline-sec" class="hg-box"></section>
      </div>
      <footer style="background:#061838;color:#E2E8F0;text-align:center;padding:16px 12px;border-top:4px solid #006A4E;font-size:12px">
        <b style="color:#FFF">Hridoy Barua Akash Youth &amp; Education Foundation (HBAYEF)</b><br>
        Chattogram, Bangladesh • ${H.CONTACT_EMAIL}<br>
        <span style="font-size:11px;color:#94A3B8">© ${_bn(new Date().getFullYear())} HBAYEF Foundation OS • সর্বস্বত্ব সংরক্ষিত</span>
      </footer>
      <button id="hg-top-btn" title="ওপরে যান" onclick="window.scrollTo({top:0,behavior:'smooth'})">^</button>
      <div id="hg-lb" onclick="if(event.target===this)this.classList.remove('open')"></div>
      <div id="hg-auth-modal" onclick="if(event.target===this)this.classList.remove('open')">
        <div class="hg-sheet">
          <div class="hg-bar"><span>🪪 মেম্বার লগইন ও রেজিস্ট্রেশন</span><button onclick="$('hg-auth-modal').classList.remove('open')" style="background:#D91E36;border:none;border-radius:6px;padding:3px 10px;font-size:12px;font-weight:800;cursor:pointer">বন্ধ</button></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px">
            <button id="hg-bt-lg" onclick="window.hgAuthTab('login')" style="padding:9px;border:none;border-radius:9px;font-weight:800;cursor:pointer">🪪 মেম্বার লগইন</button>
            <button id="hg-bt-rg" onclick="window.hgAuthTab('reg')" style="padding:9px;border:none;border-radius:9px;font-weight:800;cursor:pointer">📝 নতুন রেজিস্ট্রেশন</button>
          </div>
          <div id="hg-tab-login" style="text-align:center;padding:10px 6px">
            <div style="font-size:15px;font-weight:900;color:#061838">HBAYEF মেম্বার পোর্টালে প্রবেশ করুন</div>
            <p style="font-size:12.5px;color:#475569;margin:6px 0 14px;line-height:1.5">আপনার আইডি কার্ড, DP মেকার, কুইজ, পয়েন্ট, সনদ ও ছুটির আবেদনের জন্য লগইন করুন।</p>
            <a href="member.html" style="display:block;padding:12px;border-radius:10px;background:#006A4E;color:#FFF;text-decoration:none;font-size:14.5px;font-weight:800">🪪 মেম্বার লগইন পেজে যান →</a>
          </div>
          <div id="hg-tab-reg" style="display:none"><div id="hg-reg-body"></div></div>
        </div>
      </div>`;

    document.body.insertBefore(app, document.body.firstChild);
    const tk = $('hb-ticker-bar'); if (tk) $('hg-ticker-slot').appendChild(tk);
    const reg = $('register'); if (reg) $('hg-reg-body').appendChild(reg);
    window.addEventListener('scroll', () => { $('hg-top-btn')?.classList.toggle('show', window.scrollY > 320); }, { passive: true });
    startClock();
  };
})();
/* HBAYEF Home — Directory (7 Committees), Birthdays, Best & Countdowns (Block 3 of 4) */
(function () {
  const H = window._HGH; if (!H) return;
  const { UNITS, mkSvg, _e, _bn, _st } = H;

  function cleanTileLogos(root) {
    if (!root || typeof window.hbStripWhiteBg !== 'function') return;
    root.querySelectorAll('img[data-strip="1"]').forEach(im => {
      if (im.src && !im.src.startsWith('data:')) window.hbStripWhiteBg(im.src, 232).then(u => { if (u) im.src = u; });
    });
  }

  H.renderSubHeader = function () {
    const bar = $('hg-sub-bar'); if (!bar) return;
    if (_st.unit === 'HBAYEF') { bar.style.display = 'none'; return; }
    const u = H.unitByKey(_st.unit), lg = H.unitLogo(u.key);
    bar.style.display = 'block';
    bar.innerHTML = `<div class="hg-box" style="display:flex;align-items:center;justify-content:space-between;gap:10px;border-left:4px solid #006A4E">
      <div style="display:flex;align-items:center;gap:10px;min-width:0">
        <img data-strip="1" src="${_e(lg)}" style="width:46px;height:46px;object-fit:contain;flex-shrink:0" onerror="this.src='./icon.svg'">
        <div style="min-width:0"><div style="font-size:15px;font-weight:900;color:#061838;line-height:1.2">${_e(u.name)}</div><div style="font-size:11.5px;color:#475569;margin-top:2px">${_e(u.slogan)}</div></div>
      </div>
      <button onclick="window.hgSelectUnit('HBAYEF',true)" style="background:#061838;color:#FFF;border:none;border-radius:8px;padding:7px 11px;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap">← হোম</button>
    </div>`;
    cleanTileLogos(bar);
  };

  H.renderDirectory = function () {
    const el = $('hg-units-sec'); if (!el) return;
    const wings = UNITS.filter(u => u.group === 'wing'), comms = UNITS.filter(u => u.group === 'comm');
    const ecLogo = window.HB_ORG_MAP?.HBAYEF_EC?.logo_url || mkSvg('#061838', '🗳️');
    el.innerHTML = `
      <div class="hg-bar"><span>🏛️ অঙ্গসংগঠন ও নির্বাচন</span><span style="font-size:11px">৪টি শাখা</span></div>
      <div class="hg-dir-4" style="margin-bottom:14px">
        ${wings.map(w => `<button class="hg-tile" onclick="window.hgSelectUnit('${w.key}',true)"><img data-strip="1" src="${_e(H.unitLogo(w.key))}" onerror="this.src='./icon.svg'"><b>${_e(w.short)}</b><span>পোর্টাল →</span></button>`).join('')}
        <a class="hg-tile" href="election.html"><img data-strip="1" src="${_e(ecLogo)}" onerror="this.src='./icon.svg'"><b>নির্বাচন হাব</b><span>ভোট ও ফল →</span></a>
      </div>
      <div class="hg-bar navy"><span>🌿 ৭টি বিশেষায়িত কমিটি</span><span style="font-size:11px">৭টি কমিটি</span></div>
      <div class="hg-dir-7">
        ${comms.map(c => `<button class="hg-tile" onclick="window.hgSelectUnit('${c.key}',true)"><img data-strip="1" src="${_e(H.unitLogo(c.key))}" onerror="this.src='./icon.svg'"><b>${_e(c.short)}</b><span>প্রবেশ →</span></button>`).join('')}
      </div>`;
    cleanTileLogos(el);
  };

  H.renderBirthdays = function () {
    const sec = $('hg-bday-sec'); if (!sec) return;
    if (_st.unit !== 'HBAYEF') { sec.style.display = 'none'; return; }
    const d = new Date(), md = `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const bdays = (_st.mems || []).filter(m => m.status !== 'Former' && m.dob && String(m.dob).slice(5, 10) === md);
    if (!bdays.length) { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    sec.innerHTML = `<div class="hg-bar gold" style="margin-bottom:${_st.bdayMin ? '0' : '9px'}">
      <span>🎂 আজকের জন্মদিন (${_bn(bdays.length)})</span>
      <button onclick="window._hgTogBday()" style="background:rgba(255,255,255,.22);border:none;border-radius:6px;padding:2px 8px;font-size:11px;font-weight:800;cursor:pointer">${_st.bdayMin ? '+' : '−'}</button>
    </div>${_st.bdayMin ? '' : bdays.map(b => `<div style="background:linear-gradient(130deg,#061838,#00388C 62%,#006A4E);color:#FFF;border-radius:11px;padding:11px;display:flex;align-items:center;gap:11px;border:1.5px solid #D4AF37;margin-bottom:7px">
      ${b.photo_url ? `<img src="${_e(b.photo_url)}" style="width:56px;height:68px;border-radius:9px;object-fit:cover;object-position:top center;border:2px solid #F5DC7B;flex-shrink:0">` : `<div style="width:56px;height:68px;border-radius:9px;background:#071A3E;display:flex;align-items:center;justify-content:center;font-size:24px">🎂</div>`}
      <div><div style="font-size:10px;font-weight:800;color:#F5DC7B">HAPPY BIRTHDAY</div><div style="font-size:15px;font-weight:900">${_e(b.full_name_bn || b.full_name_en)}</div><div style="font-size:11px;color:#E2E8F0">HBAYEF পরিবারের পক্ষ থেকে জন্মদিনের শুভেচ্ছা!</div></div>
    </div>`).join('')}`;
  };
  window._hgTogBday = () => { _st.bdayMin = !_st.bdayMin; H.renderBirthdays(); };

  H.renderDualBest = function () {
    const sec = $('hg-best-sec'); if (!sec) return;
    if (_st.unit !== 'HBAYEF' || (!_st.bestMonth && !_st.bestYear)) { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    const card = (r, tag, sub, isG) => !r ? `<div class="hg-best-mini" style="justify-content:center;color:#64748B;font-size:11.5px">শীঘ্রই প্রকাশিত হবে</div>` : `<div class="hg-best-mini ${isG ? 'gold' : ''}">
      ${r.photo_url ? `<img class="hg-best-ph" src="${_e(r.photo_url)}">` : `<div class="hg-best-ph" style="display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;color:#00388C">${_e((r.full_name_en || 'H')[0])}</div>`}
      <div style="min-width:0"><div style="font-size:10px;font-weight:800;color:${isG ? '#9A6B16' : '#006A4E'}">${tag}</div><div style="font-size:13px;font-weight:900;color:#061838;line-height:1.2">${_e(r.full_name_bn || r.full_name_en)}</div><div style="font-size:10px;color:#475569;font-weight:700;margin-top:2px">${sub}</div></div>
    </div>`;
    sec.innerHTML = `<div class="hg-bar gold"><span>🏆 বেস্ট বোর্ড মেম্বার</span><span style="font-size:11px">মাসিক ও বার্ষিক</span></div>
      <div class="hg-best-2">${card(_st.bestMonth, '🥇 মাসিক সেরা', _st.bestMonth ? `${_bn(_st.bestMonth.pts)} PTS` : '', false)}${card(_st.bestYear, '👑 বার্ষিক সেরা', _st.bestYear ? `${_bn(_st.bestYear.pts)} PTS • ${_st.bestYear.lbl}` : '', true)}</div>`;
  };

  H.renderCountdowns = function () {
    const sec = $('hg-cd-sec'); if (!sec) return;
    if (_st.cdTimer) clearInterval(_st.cdTimer);
    const list = (_st.countdowns || []).filter(c => c.organization_key === _st.unit);
    if (!list.length) { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    sec.innerHTML = `<div class="hg-bar navy"><span>⏳ আসন্ন ইভেন্ট</span><span style="font-size:11px">${_bn(list.length)}টি</span></div>
      <div class="hg-cd-grid">${list.map(c => `<div class="hg-cd-card">
        <div style="font-size:15px;font-weight:900;color:#FFF">${_e(c.title)}</div>
        ${c.subtitle ? `<div style="font-size:11px;color:#E2E8F0;margin-top:2px">${_e(c.subtitle)}</div>` : ''}
        <div class="hg-cd-nums" data-cd-target="${_e(c.target_at)}">
          <div class="hg-cd-cell"><b class="cd-d">০০</b><small>দিন</small></div><div class="hg-cd-cell"><b class="cd-h">০০</b><small>ঘণ্টা</small></div>
          <div class="hg-cd-cell"><b class="cd-m">০০</b><small>মিনিট</small></div><div class="hg-cd-cell"><b class="cd-s">০০</b><small>সেকেন্ড</small></div>
        </div>
        ${c.action_url ? `<a href="${_e(c.action_url)}" style="display:inline-block;margin-top:8px;background:#006A4E;color:#FFF;padding:4px 11px;border-radius:7px;font-size:11px;font-weight:800;text-decoration:none">${_e(c.action_label || 'বিস্তারিত')}</a>` : ''}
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
})();
/* HBAYEF Home — Leadership, Gallery, Hotlines & Supabase Boot (Block 4 of 4) */
(function () {
  const H = window._HGH; if (!H) return;
  const { UNITS, GOV_HOTLINES, _e, _bn, _st } = H;

  const photoOf = r => r.photo_url || (r.member_id && _st.memPhotos[String(r.member_id)]) || (r.display_name && _st.memPhotos[r.display_name.trim().toLowerCase()]) || (r.display_name_bn && _st.memPhotos[r.display_name_bn.trim()]) || '';

  H.renderLeadership = function () {
    const sec = $('hg-lead-sec'); if (!sec) return;
    const u = H.unitByKey(_st.unit), items = (_st.team || []).filter(r => r.page_key === u.leadKey);
    const advisors = _st.unit === 'HBAYEF' ? (_st.team || []).filter(r => r.page_key === 'home_advisors') : [];
    const isMain = _st.unit === 'HBAYEF';
    if (!items.length && !advisors.length) {
      sec.innerHTML = `<div class="hg-bar"><span>👥 নেতৃত্ব পরিচিতি</span></div><div style="text-align:center;color:#475569;font-size:12.5px;padding:10px">এই শাখার নেতৃত্বের ছবি অ্যাডমিন প্যানেল থেকে যুক্ত করুন।</div>`;
      return;
    }
    const card = (r, cls, top) => `<div class="${cls}">
      <div class="hg-bar ${top ? 'navy' : ''}" style="margin-bottom:8px;font-size:${top ? '12.5px' : '11.5px'}"><span>${_e(r.designation || 'নেতৃত্ব')}</span></div>
      <div class="hg-lead-frame">${photoOf(r) ? `<img src="${_e(photoOf(r))}" alt="${_e(r.display_name)}" loading="lazy">` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:900;color:#00388C">${_e((r.display_name || 'H')[0])}</div>`}</div>
      <div style="text-align:center;margin-top:9px">
        <div style="font-size:${top ? '17px' : '14.5px'};font-weight:900;color:#061838">${_e(r.display_name_bn || r.display_name)}</div>
        ${r.display_name_bn ? `<div style="font-size:12px;font-weight:800;color:#006A4E;margin-top:2px">${_e(r.display_name)}</div>` : ''}
        <div style="font-size:11.5px;font-weight:700;color:#1E293B;margin-top:2px">${_e(r.designation || '')}</div>
      </div>
    </div>`;
    sec.innerHTML = `<div class="hg-bar"><span>👥 ${isMain ? 'শীর্ষ নেতৃত্ব ও সুপ্রিম অথরিটি' : 'নেতৃত্ব পরিচিতি'}</span><span style="font-size:11px">${_bn(items.length)} জন</span></div>
      <div class="hg-lead-stack">${items.map((r, i) => card(r, isMain ? (i === 0 ? 'hg-lead-founder' : 'hg-lead-one') : 'hg-lead-sub', i === 0)).join('')}</div>
      ${advisors.length ? `<div class="hg-bar navy" style="margin-top:16px"><span>🎖️ উপদেষ্টা পরিষদ</span><span style="font-size:11px">${_bn(advisors.length)} জন</span></div><div class="hg-lead-stack">${advisors.map(r => card(r, 'hg-lead-one', false)).join('')}</div>` : ''}`;
  };

  window.hgSetGalCat = c => { _st.galCat = c; H.renderGallery(); };
  window.hgOpenLightbox = id => {
    const g = (_st.gallery || []).find(x => String(x.id) === String(id)), lb = $('hg-lb'); if (!g || !lb) return;
    lb.innerHTML = `<div style="max-width:540px;width:100%;background:#FFF;border-radius:14px;overflow:hidden;color:#061838"><img src="${_e(g.image_url)}" style="width:100%;max-height:66vh;object-fit:contain;background:#0F172A;display:block"><div style="padding:13px 15px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:15px">${_e(g.title)}</b><button onclick="$('hg-lb').classList.remove('open')" style="background:#D91E36;color:#FFF;border:none;border-radius:6px;padding:4px 10px;font-weight:800;cursor:pointer">বন্ধ</button></div>${g.person_name ? `<div style="font-size:13px;font-weight:800;color:#006A4E;margin-top:3px">🏆 ${_e(g.person_name)}</div>` : ''}${g.caption ? `<div style="font-size:12px;color:#334155;margin-top:4px">${_e(g.caption)}</div>` : ''}</div></div>`;
    lb.classList.add('open');
  };

  H.renderGallery = function () {
    const sec = $('hg-gal-sec'); if (!sec) return;
    if (_st.unit === 'HBAYEF') { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    const cats = [['all','সব'],['winner','🏆 বিজয়ী'],['art','🎨 চিত্রকর্ম'],['photography','📷 ফটোগ্রাফি'],['activity','🌱 কার্যক্রম']];
    const items = (_st.gallery || []).filter(g => g.organization_key === _st.unit && (_st.galCat === 'all' || g.category === _st.galCat));
    sec.innerHTML = `<div class="hg-bar"><span>🖼️ কার্যক্রম ও বিজয়ী গ্যালারি</span><span style="font-size:11px">${_bn(items.length)}টি</span></div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px">${cats.map(([k, l]) => `<button onclick="window.hgSetGalCat('${k}')" style="padding:5px 11px;border-radius:99px;border:1.5px solid ${_st.galCat === k ? '#006A4E' : '#CBD5E1'};font-size:11.5px;font-weight:800;cursor:pointer;background:${_st.galCat === k ? '#006A4E' : '#F8FAFC'};color:${_st.galCat === k ? '#FFF' : '#061838'}">${l}</button>`).join('')}</div>
      ${items.length ? `<div class="hg-gal-stack">${items.map(g => `<div class="hg-gal-one" onclick="window.hgOpenLightbox('${g.id}')"><img src="${_e(g.image_url)}" loading="lazy"><div style="padding:10px 12px"><div style="font-size:14.5px;font-weight:900;color:#061838">${_e(g.title)}</div>${g.person_name ? `<div style="font-size:12.5px;font-weight:800;color:#006A4E;margin-top:2px">🏆 ${_e(g.person_name)}</div>` : ''}${g.caption ? `<div style="font-size:11.5px;color:#334155;margin-top:3px">${_e(g.caption)}</div>` : ''}</div></div>`).join('')}</div>` : '<div style="text-align:center;color:#475569;font-size:12.5px;padding:10px">এই শাখায় এখনো কোনো ছবি যুক্ত হয়নি।</div>'}`;
  };

  H.renderHotlines = function () {
    const el = $('hg-hotline-sec'); if (!el) return;
    const shown = _st.hotMore ? GOV_HOTLINES : GOV_HOTLINES.slice(0, 9);
    el.innerHTML = `<div class="hg-bar" style="margin-bottom:9px"><span>📞 জরুরি সরকারি হেল্পলাইন</span><span style="font-size:11px">ট্যাপে কল</span></div>
      <div class="hg-hot-grid">${shown.map(([lbl, bn, tel]) => `<a class="hg-hot-mini" href="tel:${tel}"><b>${bn}</b><span>${lbl}</span></a>`).join('')}</div>
      <button class="hg-hot-tog" onclick="window._hgTogHot()">${_st.hotMore ? 'সংক্ষিপ্ত ^' : `আরও দেখুন ⌄ (সব ${_bn(GOV_HOTLINES.length)}টি)`}</button>`;
  };
  window._hgTogHot = () => { _st.hotMore = !_st.hotMore; H.renderHotlines(); };

  window.hgSelectUnit = function (k, scrollTop = true) {
    _st.unit = UNITS.some(u => u.key === k) ? k : 'HBAYEF';
    window._hgCurUnit = _st.unit; _st.galCat = 'all';
    const sel = $('hg-unit-sel'); if (sel) sel.value = _st.unit;
    history.replaceState(null, '', _st.unit === 'HBAYEF' ? location.pathname : '#unit=' + encodeURIComponent(_st.unit));
    const isMain = _st.unit === 'HBAYEF', showQ = isMain || _st.unit === 'comm_edu';
    ['hg-verify-sec', 'hg-units-sec', 'hg-hotline-sec'].forEach(id => { const el = $(id); if (el) el.style.display = isMain ? 'block' : 'none'; });
    const qBox = $('hb-cq-home-quiz'), rBox = $('hb-cq-home-rank');
    if (qBox) { qBox.style.display = showQ ? 'block' : 'none'; if (showQ && window._HBCQ?.qs?.length) window._HBCQ.renderQuizLauncher('hb-cq-home-quiz', false); }
    if (rBox) { if (showQ && window._HBCQ) window._HBCQ.renderRankCard('hb-cq-home-rank'); else rBox.style.display = 'none'; }
    H.renderTV(); H.renderSubHeader(); H.renderBirthdays(); H.renderDualBest(); H.renderCountdowns(); H.renderLeadership(); H.renderGallery();
    if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  async function bootHome() {
    if (typeof sb === 'undefined') return;
    const nowY = new Date().getFullYear(), runYr = nowY >= 2027 ? nowY : 2027, curMo = nowY >= 2027 ? (new Date().getMonth() + 1) : 1;
    const [tR, mR, cR, gR, oR, lbM, lbY] = await Promise.allSettled([
      sb.from('portal_team_showcase').select('*').eq('is_active', true).order('sort_order', { ascending: true }),
      sb.rpc('get_public_member_directory'),
      sb.from('portal_countdowns').select('*').eq('is_active', true).order('sort_order', { ascending: true }),
      sb.from('portal_gallery').select('*').eq('is_active', true).order('event_date', { ascending: false }).limit(80),
      sb.from('organization_settings').select('*'),
      sb.rpc('get_points_leaderboard', { p_year: runYr, p_month: curMo }),
      sb.rpc('get_points_leaderboard', { p_year: runYr, p_month: null }),
      window._HBCQ ? window._HBCQ.loadData() : Promise.resolve()
    ]);
    if (tR.status === 'fulfilled' && Array.isArray(tR.value.data)) _st.team = tR.value.data;
    const memList = (mR.status === 'fulfilled' && Array.isArray(mR.value.data)) ? mR.value.data : [];
    _st.mems = memList;
    memList.forEach(m => { if (m.photo_url) { _st.memPhotos[String(m.id)] = m.photo_url; if (m.full_name_en) _st.memPhotos[m.full_name_en.trim().toLowerCase()] = m.photo_url; if (m.full_name_bn) _st.memPhotos[m.full_name_bn.trim()] = m.photo_url; } });
    if (cR.status === 'fulfilled' && Array.isArray(cR.value.data)) _st.countdowns = cR.value.data;
    if (gR.status === 'fulfilled' && Array.isArray(gR.value.data)) _st.gallery = gR.value.data;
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
      H.renderHotlines();
      window.hgSelectUnit('HBAYEF', false);
      setTimeout(bootHome, 160);
    }
  });
})();
