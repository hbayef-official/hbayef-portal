/* HBAYEF Super-Fast Home Portal v82 — Uniform 2/3-Col Leadership Grid & Roster Hub (Block 1 of 4) */
(function () {
  const CONTACT_EMAIL = 'hridoybaruaakashyoutheducation@gmail.com';
  const mkSvg = (bg, ico) => 'data:image/svg+xml;utf8,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><circle cx="32" cy="32" r="29" fill="${bg}" stroke="#D4AF37" stroke-width="2.5"/><text x="32" y="41" text-anchor="middle" font-size="27">${ico}</text></svg>`
  );

  const UNITS = [
    { key: 'HBAYEF', name: 'HBAYEF (মূল ফাউন্ডেশন)', short: 'HBAYEF', en: 'Hridoy Barua Akash Youth & Education Foundation', group: 'main', leadKey: 'home_leadership', grad: 'linear-gradient(125deg,#061838 0%,#00388C 58%,#006A4E 100%)', slogan: 'শিক্ষা, নেতৃত্ব, প্রতিভা বিকাশ ও সামাজিক কল্যাণের কেন্দ্রীয় প্ল্যাটফর্ম' },
    { key: 'TALENTOVA', name: 'TALENTOVA', short: 'TALENTOVA', en: 'A New Horizon of Talent', group: 'wing', leadKey: 'talentova', grad: 'linear-gradient(125deg,#1E3A5F 0%,#2C5E5E 65%,#006A4E 100%)', slogan: 'প্রতিভার নতুন দিগন্ত • National Knowledge Quiz & Olympiad' },
    { key: 'GENIUS X', name: 'GENIUS X', short: 'GENIUS X', en: 'Redefining Brilliance', group: 'wing', leadKey: 'genius_x', grad: 'linear-gradient(125deg,#061838 0%,#0F2C59 60%,#1D4ED8 100%)', slogan: 'মেধার নতুন সংজ্ঞা • Genius Challenge & Elite Genius' },
    { key: 'NB EXCELSTAR PLATFORM', name: 'NB EXCELSTAR PLATFORM', short: 'NB EXCELSTAR', en: 'The New Home of Excellence', group: 'wing', leadKey: 'nb_excelstar', grad: 'linear-gradient(125deg,#1E293B 0%,#78350F 62%,#B45309 100%)', slogan: 'উৎকর্ষের নতুন ঠিকানা • Quiznova & National Merit' },
    { key: 'comm_edu', dbKey: 'education', name: 'শিক্ষা, সংস্কৃতি ও প্রতিযোগিতা বিষয়ক কমিটি', short: 'শিক্ষা ও সংস্কৃতি', en: 'Education, Culture & Competition Committee', group: 'comm', leadKey: 'comm_edu', grad: 'linear-gradient(125deg,#061838 0%,#00388C 60%,#006A4E 100%)', icon: mkSvg('#00388C', '🎓'), slogan: 'মেধা বিকাশ, সংস্কৃতি চর্চা ও জাতীয় পর্যায়ের প্রতিযোগিতা' },
    { key: 'comm_blood', dbKey: 'blood', name: 'স্বেচ্ছায় রক্তদান ও মানবিক সহায়তা কমিটি', short: 'স্বেচ্ছায় রক্তদান', en: 'Voluntary Blood Donation & Humanitarian Committee', group: 'comm', leadKey: 'comm_blood', grad: 'linear-gradient(125deg,#450A0A 0%,#991B1B 60%,#DC2626 100%)', icon: mkSvg('#991B1B', '🩸'), slogan: 'মানবতার তরে রক্তদান — একটি জীবন, একটি হাসি' },
    { key: 'comm_env', dbKey: 'environment', name: 'পরিবেশ সুরক্ষা, উন্নয়ন ও বৃক্ষরোপণ কমিটি', short: 'পরিবেশ ও বৃক্ষরোপণ', en: 'Environment & Tree Plantation Committee', group: 'comm', leadKey: 'comm_env', grad: 'linear-gradient(125deg,#022C22 0%,#065F46 60%,#059669 100%)', icon: mkSvg('#006A4E', '🌱'), slogan: 'সবুজ পৃথিবী, নিরাপদ ভবিষ্যৎ — বৃক্ষরোপণে তরুণ সমাজ' },
    { key: 'comm_winter', dbKey: 'street_children', name: 'পথশিশু সহায়তা ও শীতবস্ত্র বিতরণ কমিটি', short: 'পথশিশু ও শীতবস্ত্র', en: 'Street Children & Winter Relief Committee', group: 'comm', leadKey: 'comm_winter', grad: 'linear-gradient(125deg,#0C2D48 0%,#0E7490 60%,#006A4E 100%)', icon: mkSvg('#0E7490', '🧣'), slogan: 'উষ্ণতার বন্ধনে মানবতা — পথশিশু সহায়তা ও শীতবস্ত্র বিতরণ' },
    { key: 'comm_health', dbKey: 'health', name: 'স্বাস্থ্যসেবা ও সচেতনতা কমিটি', short: 'স্বাস্থ্যসেবা ও সচেতনতা', en: 'Healthcare & Awareness Committee', group: 'comm', leadKey: 'comm_health', grad: 'linear-gradient(125deg,#082F49 0%,#0369A1 60%,#0D9488 100%)', icon: mkSvg('#0F766E', '🩺'), slogan: 'সুস্থ দেহ, সুন্দর মন — সবার জন্য স্বাস্থ্য সচেতনতা' },
    { key: 'comm_youth', dbKey: 'skill', name: 'যুব উন্নয়ন ও দক্ষতা বিকাশ কমিটি', short: 'যুব ও দক্ষতা বিকাশ', en: 'Youth Development & Skill Building Committee', group: 'comm', leadKey: 'comm_youth', grad: 'linear-gradient(125deg,#1E1B4B 0%,#3730A3 60%,#1D4ED8 100%)', icon: mkSvg('#1E3A8A', '🚀'), slogan: 'দক্ষ তরুণ, সমৃদ্ধ দেশ — নেতৃত্ব ও ক্যারিয়ার গঠনে এগিয়ে' },
    { key: 'comm_debate', dbKey: 'debate_sports', name: 'যুব নেতৃত্ব, বিতর্ক ও ক্রীড়া উন্নয়ন কমিটি', short: 'যুব নেতৃত্ব, বিতর্ক ও ক্রীড়া', en: 'Youth Leadership, Debate & Sports Development Committee', group: 'comm', leadKey: 'comm_debate', grad: 'linear-gradient(125deg,#061838 0%,#004D40 60%,#B45309 100%)', icon: mkSvg('#312E81', '🎙️'), slogan: 'যুক্তি, নেতৃত্ব, উপস্থিত বক্তৃতা ও ক্রীড়া চর্চায় আলোকিত তরুণ সমাজ' }
  ];

  function getGreeting() {
    const d = new Date(), m = d.getMonth() + 1, day = d.getDate();
    if (m === 12 && day >= 22 && day <= 27) return { badge: '🎄 শুভ বড়দিন • Merry Christmas', ribbon: '🎄 শুভ বড়দিন — শান্তি, ভালোবাসা ও সম্প্রীতির শুভেচ্ছা' };
    if (m === 1 && day <= 2) return { badge: '✨ শুভ ইংরেজি নববর্ষ', ribbon: '✨ শুভ ইংরেজি নববর্ষ — HBAYEF পরিবারের পক্ষ থেকে শুভেচ্ছা' };
    if (m === 2 && day >= 19 && day <= 21) return { badge: '🕊️ অমর একুশে', ribbon: '🕊️ অমর একুশে — শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস' };
    if (m === 3 && day >= 24 && day <= 26) return { badge: '🇧🇩 মহান স্বাধীনতা দিবস', ribbon: '🇧🇩 ২৬শে মার্চ — মহান স্বাধীনতা ও জাতীয় দিবস' };
    if (m === 4 && day >= 12 && day <= 15) return { badge: '🌺 পহেলা বৈশাখ', ribbon: '🌺 পহেলা বৈশাখ — শুভ বাংলা নববর্ষ' };
    if (m === 12 && day >= 14 && day <= 16) return { badge: '🇧🇩 মহান বিজয় দিবস', ribbon: '🇧🇩 ১৬ই ডিসেম্বর — মহান বিজয় দিবস' };
    return { badge: '🏛️ HBAYEF Foundation OS', ribbon: '' };
  }

  const _e = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const _bn = s => String(s ?? '').replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  const _dtBn = d => { if (!d) return ''; try { return new Date(String(d).slice(0, 10) + 'T00:00:00').toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (_) { return d; } };
  const _st = { unit: 'HBAYEF', galCat: 'all', rosterTab: '', team: [], mems: [], memPhotos: {}, countdowns: [], gallery: null, bestMonth: null, bestYear: null, bdayMin: false, cdTimer: null, commCache: {}, curCard: null, quiz: null, qAns: {}, qDone: null, qOpen: false };

  function injectCSS() {
    if (document.getElementById('hb-home82-css')) return;
    const st = document.createElement('style'); st.id = 'hb-home82-css';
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
      .hg-banner{color:#FFF;padding:18px 14px;border-bottom:3px solid #D4AF37}
      .hg-ban-in{max-width:1040px;margin:0 auto;display:flex;align-items:center;gap:14px}
      .hg-ban-logo{width:64px;height:64px;border-radius:14px;background:#FFF;padding:5px;border:2px solid #D4AF37;display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 4px 12px rgba(0,0,0,.22)}
      .hg-ban-logo img{width:100%;height:100%;object-fit:contain;display:block}
      .hg-nav{background:#FFF;border-bottom:2px solid #006A4E;box-shadow:0 3px 10px rgba(6,24,56,.06)}
      .hg-nav-in{max-width:1040px;margin:0 auto;padding:7px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}
      .hg-nav-row{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%}
      .hg-nav-links{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
      .hg-nav a,.hg-nav button{text-decoration:none;font-size:12px;font-weight:800;padding:7px 11px;border-radius:8px;color:#061838;background:#F1F5F9;border:1px solid #CBD5E1;cursor:pointer;white-space:nowrap}
      .hg-auth-pill{background:linear-gradient(125deg,#006A4E,#00388C)!important;color:#FFF!important;border:none!important;padding:7px 13px!important}
      #hg-ticker-slot .ticker-bar{border-radius:10px;background:#061838;border:1px solid #006A4E}
      #hg-ticker-slot .ticker-pill{background:#D91E36;color:#FFF;border:none}
      .hg-body{max-width:1040px;margin:12px auto 34px;padding:0 12px;display:flex;flex-direction:column;gap:14px}
      .hg-box{background:#FFF;border:1px solid #CBD8E6;border-radius:13px;padding:13px;box-shadow:0 3px 10px rgba(6,24,56,.05);color:#0F172A}
      .hg-bar{background:#006A4E;color:#FFF!important;padding:8px 12px;border-radius:9px;font-size:13.5px;font-weight:800;display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:11px;white-space:nowrap;overflow:hidden}
      .hg-bar *{color:#FFF!important}.hg-bar.navy{background:#061838}.hg-bar.gold{background:linear-gradient(90deg,#061838,#9A6B16)}
      .hg-bday-card{border-radius:14px;padding:14px;background:linear-gradient(135deg,#EFF6FF 0%,#FFFFFF 52%,#ECFDF5 100%);border:2px solid #00388C;border-bottom:4px solid #D4AF37;display:flex;align-items:center;gap:13px;margin-bottom:8px}
      .hg-bday-ph{width:68px;height:82px;border-radius:11px;object-fit:cover;object-position:top center;border:2.5px solid #00388C;background:#DBEAFE;flex-shrink:0}
      .hg-msg-card{border-radius:14px;padding:16px;color:#FFF;border:1.5px solid #D4AF37}
      .hg-don-card{border-radius:13px;padding:14px;background:#FFFBEB;border:1.5px solid #D97706;color:#78350F}
      .hb-vf-inp{width:100%;box-sizing:border-box;text-align:center;font-size:14.5px;font-weight:800;letter-spacing:.8px;padding:11px;border:1.5px solid #CBD5E1;border-radius:10px;color:#061838;background:#F8FAFC;font-family:monospace;outline:none}
      .hb-vf-inp:focus{border-color:#006A4E;background:#FFF}
      .hb-vf-btn{width:100%;margin-top:8px;padding:11px;border:none;border-radius:10px;background:#061838;color:#FFF;font-size:14px;font-weight:800;cursor:pointer}
      .hb-vf-card{margin-top:12px;background:#FFF;color:#061838;border-radius:12px;border:1px solid #D6E0EB;border-top:4px solid #006A4E;padding:14px}
      .hb-vf-pill{display:inline-flex;align-items:center;gap:5px;background:#006A4E;color:#FFF;padding:4px 12px;border-radius:99px;font-size:12px;font-weight:800}.hb-vf-pill.err{background:#D91E36}
      .hb-vf-head{display:flex;align-items:center;gap:12px;margin:10px 0 8px;padding-bottom:10px;border-bottom:1px dashed #E2E8F0}
      .hb-vf-photo{width:68px;height:82px;border-radius:9px;object-fit:cover;object-position:top center;border:2px solid #061838;background:#E8EFF9;flex-shrink:0}
      .hb-vf-row{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px dashed #E2E8F0;font-size:12.5px}
      .hb-vf-lbl{color:#475569;font-weight:700}.hb-vf-val{color:#061838;font-weight:800;text-align:right;word-break:break-word}
      .hg-dir-4{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
      .hg-dir-7{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.hg-dir-7 > :last-child:nth-child(3n+1){grid-column:1 / -1}
      .hg-tile{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:4px;padding:9px 6px;background:#F8FAFC;border:1.5px solid #CFDCE8;border-radius:10px;text-decoration:none;color:#061838;cursor:pointer}
      .hg-tile:hover{border-color:#006A4E;background:#ECFDF5}
      .hg-tile img{width:36px;height:36px;object-fit:contain;display:block;border-radius:6px}
      .hg-tile b{font-size:11.5px;font-weight:900;color:#061838;line-height:1.22}.hg-tile span{font-size:9.8px;font-weight:700;color:#006A4E}
      .hg-best-2{display:grid;grid-template-columns:1fr 1fr;gap:9px}
      .hg-best-mini{background:#F8FAFC;border:1.5px solid #CBD8E6;border-radius:11px;padding:9px;display:flex;align-items:center;gap:9px;min-width:0}
      .hg-best-mini.gold{background:linear-gradient(135deg,#FFFBEB,#FFF);border-color:#D4AF37}
      .hg-best-ph{width:52px;height:64px;border-radius:8px;object-fit:cover;object-position:top center;border:2px solid #061838;background:#E8EFF9;flex-shrink:0}
      .hg-cd-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px}
      .hg-cd-card{background:linear-gradient(135deg,#061838,#0B2E6B);color:#FFF;border-radius:12px;padding:12px;border-top:3.5px solid #006A4E}
      .hg-cd-nums{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px}
      .hg-cd-cell{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);border-radius:8px;padding:6px 2px;text-align:center}
      .hg-cd-cell b{display:block;font-size:17px;color:#6EE7B7;line-height:1.1}.hg-cd-cell small{font-size:10px;color:#F1F5F9;font-weight:700}
      .hg-roster-btns{display:grid;grid-template-columns:1fr 1fr;gap:8px}
      .hg-roster-btn{padding:10px 8px;border-radius:10px;border:1.5px solid #CBD5E1;background:#F8FAFC;color:#061838;font-size:12.5px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px}
      .hg-roster-btn.on{background:#006A4E;color:#FFF;border-color:#006A4E}
      .hg-roster-item{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:10px;background:#F8FAFC;border:1px solid #CBD5E1;margin-top:7px}
      .hg-roster-av{width:38px;height:44px;border-radius:7px;object-fit:cover;object-position:top center;border:1.5px solid #00388C;background:#E8EFF9;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-weight:900;color:#00388C}
      .hg-lead-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
      .hg-lead-card{background:#FFF;border:1.5px solid #CBD5E1;border-top:3px solid #006A4E;border-radius:11px;padding:8px;box-sizing:border-box;display:flex;flex-direction:column}
      .hg-lead-frame{width:100%;aspect-ratio:4/5;border-radius:8px;overflow:hidden;background:#E8EFF9;border:1px solid #DCE5F0}
      .hg-lead-frame img{width:100%;height:100%;object-fit:cover;object-position:top center;display:block}
      .hg-gal-stack{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}
      .hg-gal-one{background:#FFF;border:1.5px solid #CBD5E1;border-radius:12px;overflow:hidden;cursor:pointer}
      .hg-gal-one img{width:100%;aspect-ratio:4/3;object-fit:cover;object-position:top center;display:block}
      #hg-auth-modal,#hg-lb,#hg-qmodal{position:fixed;inset:0;z-index:9998;background:rgba(3,10,24,.84);display:none;align-items:center;justify-content:center;padding:12px}
      #hg-auth-modal.open,#hg-lb.open,#hg-qmodal.open{display:flex}
      .hg-sheet{width:100%;max-width:560px;max-height:90vh;overflow-y:auto;background:#FFF;color:#061838;border-radius:16px;padding:15px}
      #hg-reg-body .inp{background:#F8FAFC!important;color:#061838!important;border:1.5px solid #94A3B8!important;font-weight:600}
      #hg-reg-body p,#hg-reg-body label{color:#1E293B!important}
      #hg-top-btn{position:fixed;left:12px;bottom:14px;z-index:35;width:36px;height:36px;border-radius:50%;border:1.5px solid #006A4E;background:#FFF;color:#006A4E;font-size:16px;font-weight:900;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.18);opacity:0;pointer-events:none}
      #hg-top-btn.show{opacity:1;pointer-events:auto}
      @media(max-width:680px){.hg-best-mini{flex-direction:column;text-align:center;gap:5px}.hg-nav-links{display:none;width:100%;padding-top:6px}.hg-nav-links.open{display:flex}}
      @media(min-width:681px){.hg-menu-tog{display:none!important}.hg-nav-row{width:auto}.hg-dir-4{grid-template-columns:repeat(4,1fr)}.hg-dir-7{grid-template-columns:repeat(4,1fr)}.hg-dir-7 > :last-child:nth-child(3n+1){grid-column:auto}.hg-lead-grid{grid-template-columns:repeat(3,1fr);gap:12px}}
    `;
    document.head.appendChild(st);
  }

  window._HB_UNITS = UNITS;
  window._HGH = { UNITS, CONTACT_EMAIL, mkSvg, getGreeting, _e, _bn, _dtBn, _st, injectCSS };
})();
/* HBAYEF Home v82 — Banner, Verify, Shell, Directory, Birthdays, Best & Countdowns (Block 2 of 4) */
(function () {
  const H = window._HGH; if (!H) return;
  const { UNITS, mkSvg, getGreeting, _e, _bn, _st } = H;

  H.unitByKey = k => UNITS.find(u => u.key === k || u.dbKey === k) || UNITS[0];
  H.unitLogo = k => {
    const u = H.unitByKey(k), map = window.HB_ORG_MAP || {};
    return (u.dbKey && map['COMM_' + u.dbKey]?.logo_url) || map[u.key]?.logo_url || u.icon || map.HBAYEF?.logo_url || './icon.svg';
  };

  H.renderBanner = function () {
    const el = $('hg-banner'); if (!el) return;
    const u = H.unitByKey(_st.unit), g = getGreeting();
    el.style.background = u.grad;
    el.innerHTML = `<div class="hg-ban-in">
      <div class="hg-ban-logo"><img class="hb-dynamic-logo" src="${_e(H.unitLogo(u.key))}" alt="${_e(u.short)}" onerror="this.src='./icon.svg'"></div>
      <div style="min-width:0;flex:1">
        <div style="font-size:11px;font-weight:800;color:#FEF08A;letter-spacing:.4px">${_e(u.key === 'HBAYEF' ? g.badge : u.en)}</div>
        <h1 style="margin:2px 0;font-size:clamp(16px,3.8vw,22px);font-weight:900;color:#FFF;line-height:1.22">${_e(u.key === 'HBAYEF' ? 'Hridoy Barua Akash Youth & Education Foundation' : u.name)}</h1>
        <div style="font-size:12px;color:#E2F2EC;line-height:1.35">${_e(u.slogan)}</div>
      </div>
    </div>`;
  };

  window.hbRunCleanVerify = async function (rawCode, outEl) {
    const code = String(rawCode || '').trim(); if (!code || !outEl) return;
    outEl.innerHTML = '<div class="hb-vf-card bn" style="text-align:center;color:#334155">যাচাই করা হচ্ছে...</div>';
    try {
      let data = null;
      try { const r = await sb.rpc('verify_any_code', { p_code: code }); if (!r.error && r.data) data = r.data; } catch (_) {}
      if (!data || data.found === false) {
        const { data: doc } = await sb.from('official_documents').select('*').ilike('serial_no', code).maybeSingle();
        if (doc) data = { found: true, kind: 'document', document: doc };
      }
      if (!data || data.found === false) {
        const { data: mem } = await sb.from('members').select('id,member_code,full_name_en,full_name_bn,photo_url,status').ilike('member_code', code).maybeSingle();
        if (mem) {
          const { data: ds } = await sb.from('member_designations').select('*').eq('member_id', mem.id);
          data = { found: true, kind: 'member', member_data: { member: mem, designations: ds || [] } };
        }
      }
      if (!data || data.found === false) { outEl.innerHTML = '<div class="hb-vf-card bn"><span class="hb-vf-pill err">✕ কোনো বৈধ রেকর্ড পাওয়া যায়নি</span></div>'; return; }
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
      el.innerHTML = `<b>📅 ${days[d.getDay()]}, ${_bn(d.getDate())} ${mons[d.getMonth()]} ${_bn(d.getFullYear())}</b><span>🕒 ${_bn(String(h12).padStart(2, '0'))}:${_bn(String(d.getMinutes()).padStart(2, '0'))} ${per}</span>`;
    };
    tick(); setInterval(tick, 15000);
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
      <section class="hg-banner" id="hg-banner"></section>
      <nav class="hg-nav"><div class="hg-nav-in">
        <div class="hg-nav-row">
          <button class="hg-menu-tog" onclick="$('hg-nav-links').classList.toggle('open')">☰ মেনু</button>
          <button class="hg-auth-pill" onclick="window.hgOpenAuth('login')">🪪 লগইন / রেজিস্ট্রেশন</button>
        </div>
        <div id="hg-nav-links" class="hg-nav-links">
          <a href="#" onclick="window.hgSelectUnit('HBAYEF',true);return false">🏠 হোম</a>
          <a href="#hg-verify-sec" onclick="if(window._hgCurUnit!=='HBAYEF')window.hgSelectUnit('HBAYEF',false)">✓ যাচাই</a>
          <a href="#hg-units-sec" onclick="if(window._hgCurUnit!=='HBAYEF')window.hgSelectUnit('HBAYEF',false)">🏛️ সংস্থা ও কমিটি</a>
          <a href="#hg-roster-sec" onclick="if(window._hgCurUnit!=='HBAYEF')window.hgSelectUnit('HBAYEF',false)">📋 তালিকা</a>
          <a href="#hg-lead-sec">👥 নেতৃত্ব</a>
          <a href="election.html">🗳️ নির্বাচন</a>
        </div>
      </div></nav>
      <div id="hg-ticker-slot" class="hg-in" style="padding:9px 12px 0"></div>
      <div id="hg-sub-bar" class="hg-in" style="display:none;padding:10px 12px 0"></div>
      <div class="hg-body">
        <section id="hg-bday-sec" class="hg-box" style="display:none"></section>
        <section id="hg-comm-msg-sec" style="display:none"></section>
        <section id="hg-comm-don-sec" style="display:none"></section>
        <section id="hg-cd-sec" class="hg-box" style="display:none"></section>
        <section id="hg-quiz-sec" class="hg-box" style="display:none"></section>
        <section id="hg-best-sec" class="hg-box" style="display:none"></section>
        <section id="hg-verify-sec" class="hg-box">
          <div class="hg-bar navy"><span>✓ সদস্য ও সনদ যাচাই</span><a href="verify.html" style="font-size:11.5px;text-decoration:none">পূর্ণ পেজ →</a></div>
          <input id="hv-code" class="hb-vf-inp" placeholder="সদস্য আইডি (যেমন: FCC271) বা সনদের কোড লিখুন" onkeydown="if(event.key==='Enter')window.hbRunCleanVerify(this.value,$('hv-res'))" />
          <button onclick="window.hbRunCleanVerify($('hv-code').value,$('hv-res'))" class="hb-vf-btn">যাচাই করুন</button>
          <div id="hv-res"></div>
        </section>
        <section id="hg-units-sec" class="hg-box"></section>
        <section id="hg-gal-sec" class="hg-box" style="display:none"></section>
        <section id="hg-roster-sec" class="hg-box"></section>
        <section id="hg-lead-sec" class="hg-box"></section>
      </div>
      <footer style="background:#061838;color:#E2E8F0;text-align:center;padding:16px 12px;border-top:4px solid #006A4E;font-size:12px">
        <b style="color:#FFF">Hridoy Barua Akash Youth &amp; Education Foundation (HBAYEF)</b><br>
        Chattogram, Bangladesh • ${H.CONTACT_EMAIL}<br>
        <span style="font-size:11px;color:#94A3B8">© ${_bn(new Date().getFullYear())} HBAYEF Foundation OS • সর্বস্বত্ব সংরক্ষিত</span>
      </footer>
      <button id="hg-top-btn" title="ওপরে যান" onclick="window.scrollTo({top:0,behavior:'smooth'})">^</button>
      <div id="hg-lb" onclick="if(event.target===this)this.classList.remove('open')"></div>
      <div id="hg-qmodal" onclick="if(event.target===this)this.classList.remove('open')"></div>
      <div id="hg-auth-modal" onclick="if(event.target===this)this.classList.remove('open')">
        <div class="hg-sheet">
          <div class="hg-bar"><span>🪪 মেম্বার লগইন ও রেজিস্ট্রেশন</span><button onclick="$('hg-auth-modal').classList.remove('open')" style="background:#D91E36;border:none;border-radius:6px;padding:3px 10px;font-size:12px;font-weight:800;cursor:pointer">বন্ধ</button></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px">
            <button id="hg-bt-lg" onclick="window.hgAuthTab('login')" style="padding:9px;border:none;border-radius:9px;font-weight:800;cursor:pointer">🪪 মেম্বার লগইন</button>
            <button id="hg-bt-rg" onclick="window.hgAuthTab('reg')" style="padding:9px;border:none;border-radius:9px;font-weight:800;cursor:pointer">📝 নতুন রেজিস্ট্রেশন</button>
          </div>
          <div id="hg-tab-login" style="text-align:center;padding:10px 6px">
            <div style="font-size:15px;font-weight:900;color:#061838">HBAYEF মেম্বার পোর্টালে প্রবেশ করুন</div>
            <p style="font-size:12.5px;color:#475569;margin:6px 0 14px;line-height:1.5">আপনার আইডি কার্ড, BLDP পরীক্ষা, কুইজ, পয়েন্ট ও সনদের জন্য লগইন করুন।</p>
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

  H.renderSubHeader = function () {
    const bar = $('hg-sub-bar'); if (!bar) return;
    if (_st.unit === 'HBAYEF') { bar.style.display = 'none'; return; }
    const u = H.unitByKey(_st.unit);
    bar.style.display = 'block';
    bar.innerHTML = `<div class="hg-box" style="display:flex;align-items:center;justify-content:space-between;gap:10px;border-left:4px solid #006A4E">
      <div style="display:flex;align-items:center;gap:10px;min-width:0">
        <img src="${_e(H.unitLogo(u.key))}" style="width:42px;height:42px;object-fit:contain;flex-shrink:0" onerror="this.src='./icon.svg'">
        <div style="min-width:0"><div style="font-size:14.5px;font-weight:900;color:#061838;line-height:1.2">${_e(u.name)}</div><div style="font-size:11.5px;color:#475569;margin-top:2px">${_e(u.slogan)}</div></div>
      </div>
      <button onclick="window.hgSelectUnit('HBAYEF',true)" style="background:#061838;color:#FFF;border:none;border-radius:8px;padding:7px 11px;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap">← হোম</button>
    </div>`;
  };

  H.renderDirectory = function () {
    const el = $('hg-units-sec'); if (!el) return;
    const wings = UNITS.filter(u => u.group === 'wing'), comms = UNITS.filter(u => u.group === 'comm');
    const ecLogo = window.HB_ORG_MAP?.HBAYEF_EC?.logo_url || mkSvg('#061838', '🗳️');
    el.innerHTML = `
      <div class="hg-bar"><span>🏛️ অঙ্গসংগঠন ও নির্বাচন</span><span style="font-size:11px">৪টি শাখা</span></div>
      <div class="hg-dir-4" style="margin-bottom:14px">
        ${wings.map(w => `<button class="hg-tile" onclick="window.hgSelectUnit('${w.key}',true)"><img src="${_e(H.unitLogo(w.key))}" loading="lazy" onerror="this.src='./icon.svg'"><b>${_e(w.short)}</b><span>পোর্টাল →</span></button>`).join('')}
        <a class="hg-tile" href="election.html"><img src="${_e(ecLogo)}" loading="lazy" onerror="this.src='./icon.svg'"><b>নির্বাচন হাব</b><span>ভোট ও ফল →</span></a>
      </div>
      <div class="hg-bar navy"><span>🌿 ৭টি বিশেষায়িত কমিটি</span><span style="font-size:11px">৭টি কমিটি</span></div>
      <div class="hg-dir-7">
        ${comms.map(c => `<button class="hg-tile" onclick="window.hgSelectUnit('${c.key}',true)"><img src="${_e(H.unitLogo(c.key))}" loading="lazy" onerror="this.src='./icon.svg'"><b>${_e(c.short)}</b><span>প্রবেশ →</span></button>`).join('')}
      </div>`;
  };

  H.renderBirthdays = function () {
    const sec = $('hg-bday-sec'); if (!sec) return;
    if (_st.unit !== 'HBAYEF') { sec.style.display = 'none'; return; }
    const d = new Date(), md = `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const bdays = (_st.mems || []).filter(m => m.status !== 'Former' && m.dob && String(m.dob).slice(5, 10) === md);
    if (!bdays.length) { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    sec.innerHTML = `<div class="hg-bar gold" style="margin-bottom:${_st.bdayMin ? '0' : '10px'}">
      <span>🎂 আজকের শুভ জন্মদিন (${_bn(bdays.length)})</span>
      <button onclick="window._hgTogBday()" style="background:rgba(255,255,255,.22);border:none;border-radius:6px;padding:2px 8px;font-size:11px;font-weight:800;cursor:pointer">${_st.bdayMin ? '+' : '−'}</button>
    </div>${_st.bdayMin ? '' : bdays.map(b => `<div class="hg-bday-card">
      ${b.photo_url ? `<img class="hg-bday-ph" src="${_e(b.photo_url)}" loading="lazy">` : `<div class="hg-bday-ph" style="display:flex;align-items:center;justify-content:center;font-size:28px">🎂</div>`}
      <div style="flex:1;min-width:0">
        <div style="font-size:11px;font-weight:900;color:#006A4E;letter-spacing:.6px">👑 HAPPY BIRTHDAY • শুভ জন্মদিন</div>
        <div style="display:inline-block;margin:4px 0 3px;padding:3px 12px;border-radius:99px;background:#00388C;color:#FFF;font-size:14.5px;font-weight:900">${_e(b.full_name_en || b.full_name_bn)}</div>
        ${b.full_name_bn ? `<div style="font-size:12.5px;font-weight:800;color:#B45309">${_e(b.full_name_bn)}</div>` : ''}
        <div style="font-size:11.5px;color:#334155;margin-top:2px">May your life be filled with happiness, success &amp; good health. Best wishes from HBAYEF!</div>
      </div>
    </div>`).join('')}`;
  };
  window._hgTogBday = () => { _st.bdayMin = !_st.bdayMin; H.renderBirthdays(); };

  H.renderDualBest = function () {
    const sec = $('hg-best-sec'); if (!sec) return;
    if (_st.unit !== 'HBAYEF' || (!_st.bestMonth && !_st.bestYear)) { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    const card = (r, tag, sub, isG) => !r ? `<div class="hg-best-mini" style="justify-content:center;color:#64748B;font-size:11.5px">শীঘ্রই প্রকাশিত হবে</div>` : `<div class="hg-best-mini ${isG ? 'gold' : ''}">
      ${r.photo_url ? `<img class="hg-best-ph" src="${_e(r.photo_url)}" loading="lazy">` : `<div class="hg-best-ph" style="display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;color:#00388C">${_e((r.full_name_en || 'H')[0])}</div>`}
      <div style="min-width:0"><div style="font-size:10px;font-weight:800;color:${isG ? '#9A6B16' : '#006A4E'}">${tag}</div><div style="font-size:13px;font-weight:900;color:#061838;line-height:1.2">${_e(r.full_name_bn || r.full_name_en)}</div><div style="font-size:10px;color:#475569;font-weight:700;margin-top:2px">${sub}</div></div>
    </div>`;
    sec.innerHTML = `<div class="hg-bar gold"><span>🏆 বেস্ট বোর্ড মেম্বার</span><span style="font-size:11px">মাসিক ও বার্ষিক</span></div>
      <div class="hg-best-2">${card(_st.bestMonth, '🥇 মাসিক সেরা', _st.bestMonth ? `${_bn(_st.bestMonth.pts)} PTS (${_bn(_st.bestMonth.pct)}%)` : '', false)}${card(_st.bestYear, '👑 বার্ষিক সেরা', _st.bestYear ? `${_bn(_st.bestYear.pts)} PTS (${_bn(_st.bestYear.pct)}%)` : '', true)}</div>`;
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
/* HBAYEF Home v82 — Committee Card, Gallery, Board/Committee Roster & Uniform 2/3-Col Leadership (Block 3 of 4) */
(function () {
  const H = window._HGH; if (!H) return;
  const { _e, _bn, _dtBn, _st } = H;

  const photoOf = r => r.photo_url || (r.member_id && _st.memPhotos[String(r.member_id)]) || (r.display_name && _st.memPhotos[r.display_name.trim().toLowerCase()]) || (r.display_name_bn && _st.memPhotos[r.display_name_bn.trim()]) || '';
  const CARD_PAL = {
    comm_edu: ['#061838','#00388C','#006A4E'], comm_blood: ['#450A0A','#991B1B','#DC2626'],
    comm_env: ['#022C22','#065F46','#059669'], comm_winter: ['#0C2D48','#0E7490','#006A4E'],
    comm_health: ['#082F49','#0369A1','#0D9488'], comm_youth: ['#1E1B4B','#3730A3','#1D4ED8'],
    comm_debate: ['#061838','#004D40','#B45309']
  };

  function renderMsgCardUI(u, bundle) {
    const msgSec = $('hg-comm-msg-sec'); if (!msgSec) return;
    const msg = bundle?.today_message, hasMsg = !!(msg && (msg.message || msg.title));
    const dateStr = _dtBn(bundle?.date || new Date().toISOString().slice(0, 10));
    const serialTag = hasMsg ? `✨ আজকের বার্তা • #${_bn(bundle.day_serial)}/${_bn(bundle.total_messages)}` : '✨ প্রতিদিনের বার্তা কার্ড';
    const titleTxt = hasMsg ? (msg.title || '') : u.name;
    const bodyTxt = hasMsg ? msg.message : `${u.slogan}\n(অ্যাডমিন প্যানেল থেকে বার্তা যুক্ত করলে প্রতিদিন রাত ১২টায় নতুন বার্তা অটো দেখাবে।)`;

    _st.curCard = { unit: u, dateStr, serialTag, title: titleTxt, body: bodyTxt, hasMsg };
    msgSec.style.display = 'block';
    msgSec.innerHTML = `<div class="hg-msg-card" style="background:${u.grad};box-shadow:0 8px 22px rgba(6,24,56,.18)">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;font-size:11.5px;font-weight:800;color:#FEF08A;flex-wrap:wrap">
        <span style="background:rgba(255,255,255,.15);padding:3px 10px;border-radius:99px">${serialTag}</span><span>📅 ${dateStr}</span>
      </div>
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;padding-bottom:9px;border-bottom:1px solid rgba(255,255,255,.18)">
        <img src="${_e(H.unitLogo(u.key))}" style="width:40px;height:40px;object-fit:contain;border-radius:9px;background:#FFF;padding:3px;flex-shrink:0" onerror="this.src='./icon.svg'">
        <div style="min-width:0"><div style="font-size:13.5px;font-weight:900;color:#FFF;line-height:1.2">${_e(u.name)}</div><div style="font-size:10.5px;color:#D1FAE5;font-weight:700">HBAYEF Foundation OS</div></div>
      </div>
      ${titleTxt && hasMsg ? `<div style="font-size:16.5px;font-weight:900;color:#FEF08A;margin-bottom:6px;line-height:1.3">${_e(titleTxt)}</div>` : ''}
      <div style="font-size:14.5px;color:#FFF;line-height:1.75;white-space:pre-line;font-weight:600">${_e(bodyTxt)}</div>
      <div style="margin-top:12px;padding-top:9px;border-top:1px solid rgba(255,255,255,.18);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
        <span style="font-size:11px;color:#E2E8F0">Hridoy Barua Akash Youth &amp; Education Foundation</span>
        <div style="display:flex;gap:6px">
          <button onclick="window.hgCopyCardMsg()" style="background:rgba(255,255,255,.16);color:#FFF;border:1px solid rgba(255,255,255,.35);border-radius:8px;padding:5px 10px;font-size:11.5px;font-weight:800;cursor:pointer">📋 কপি</button>
          <button onclick="window.hgDownloadMsgCard()" style="background:#D4AF37;color:#061838;border:none;border-radius:8px;padding:5px 12px;font-size:11.5px;font-weight:900;cursor:pointer">⬇️ কার্ড ডাউনলোড</button>
        </div>
      </div>
    </div>`;
  }

  window.hgCopyCardMsg = () => {
    const c = _st.curCard; if (!c) return;
    const txt = `${c.title && c.hasMsg ? c.title + '\n' : ''}${c.body}\n— ${c.unit.name}, HBAYEF`;
    navigator.clipboard?.writeText(txt).then(() => hbToast('বার্তা কপি হয়েছে!', 'success')).catch(() => prompt('কপি করুন:', txt));
  };

  window.hgDownloadMsgCard = async () => {
    const c = _st.curCard; if (!c) return;
    const W = 1080, Hh = 1080, cv = document.createElement('canvas'); cv.width = W; cv.height = Hh;
    const ctx = cv.getContext('2d'), pal = CARD_PAL[c.unit.key] || ['#061838','#00388C','#006A4E'];
    const g = ctx.createLinearGradient(0, 0, W, Hh);
    g.addColorStop(0, pal[0]); g.addColorStop(0.55, pal[1]); g.addColorStop(1, pal[2]);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, Hh);
    ctx.strokeStyle = '#D4AF37'; ctx.lineWidth = 10; ctx.strokeRect(34, 34, W - 68, Hh - 68);
    ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 2; ctx.strokeRect(50, 50, W - 100, Hh - 100);
    try {
      const im = await new Promise((res, rej) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => res(i); i.onerror = rej; i.src = H.unitLogo(c.unit.key); });
      ctx.fillStyle = '#FFF'; ctx.beginPath(); ctx.arc(140, 145, 56, 0, Math.PI * 2); ctx.fill();
      ctx.drawImage(im, 98, 103, 84, 84);
    } catch (_) {}
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#FEF08A'; ctx.font = 'bold 26px "Hind Siliguri", sans-serif'; ctx.fillText(c.serialTag, 220, 96);
    ctx.fillStyle = '#FFF'; ctx.font = 'bold 34px "Hind Siliguri", sans-serif'; ctx.fillText(c.unit.name, 220, 134, W - 290);
    ctx.fillStyle = '#D1FAE5'; ctx.font = '600 22px "Hind Siliguri", sans-serif'; ctx.fillText('📅 ' + c.dateStr, 220, 178);
    ctx.strokeStyle = 'rgba(212,175,55,.55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(84, 232); ctx.lineTo(W - 84, 232); ctx.stroke();
    const wrap = (text, maxW, font) => {
      ctx.font = font; const lines = [];
      String(text || '').split('\n').forEach(p => { let cur = ''; p.split(/\s+/).forEach(w => { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }); if (cur) lines.push(cur); });
      return lines;
    };
    let y = 276;
    if (c.title && c.hasMsg) { ctx.fillStyle = '#FEF08A'; wrap(c.title, W - 180, 'bold 42px "Hind Siliguri", sans-serif').slice(0, 3).forEach(l => { ctx.fillText(l, 90, y); y += 54; }); y += 16; }
    const sz = c.body.length > 260 ? 32 : (c.body.length > 140 ? 38 : 44);
    ctx.fillStyle = '#FFF'; wrap(c.body, W - 180, `600 ${sz}px "Hind Siliguri", sans-serif`).slice(0, 12).forEach(l => { ctx.fillText(l, 90, y); y += sz + 18; });
    ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.moveTo(84, Hh - 140); ctx.lineTo(W - 84, Hh - 140); ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FEF08A'; ctx.font = 'bold 26px "Plus Jakarta Sans", sans-serif'; ctx.fillText('HRIDOY BARUA AKASH YOUTH & EDUCATION FOUNDATION (HBAYEF)', W / 2, Hh - 114);
    ctx.fillStyle = '#CBD5E1'; ctx.font = '600 21px "Hind Siliguri", sans-serif'; ctx.fillText('hbayef-official.github.io/hbayef-portal', W / 2, Hh - 76);
    const a = document.createElement('a'); a.download = `HBAYEF_${c.unit.dbKey || 'card'}_${new Date().toISOString().slice(0, 10)}.png`; a.href = cv.toDataURL('image/png'); a.click();
    hbToast('বার্তা কার্ড ডাউনলোড হয়েছে!', 'success');
  };

  H.loadCommitteeExtra = async function (u) {
    const msgSec = $('hg-comm-msg-sec'), donSec = $('hg-comm-don-sec');
    if (!u.dbKey) { msgSec.style.display = 'none'; donSec.style.display = 'none'; return; }
    renderMsgCardUI(u, _st.commCache[u.dbKey]?.bundle || null);
    if (!_st.commCache[u.dbKey]) {
      const [bR, pR] = await Promise.allSettled([
        sb.rpc('get_committee_today_bundle', { p_committee_key: u.dbKey }),
        sb.from('committee_posts').select('*').eq('committee_key', u.dbKey).eq('is_active', true).order('event_date', { ascending: false }).limit(50)
      ]);
      _st.commCache[u.dbKey] = { bundle: bR.status === 'fulfilled' ? bR.value.data : null, posts: pR.status === 'fulfilled' ? (pR.value.data || []) : [] };
    }
    const { bundle } = _st.commCache[u.dbKey];
    renderMsgCardUI(u, bundle);
    const set = bundle?.settings;
    if (set?.donation_enabled) {
      donSec.style.display = 'block';
      donSec.innerHTML = `<div class="hg-don-card">
        <div style="font-size:15.5px;font-weight:900;color:#92400E">🤲 ${_e(set.donation_title || 'মানবিক সহায়তা ও অনুদান')}</div>
        ${set.donation_details ? `<div style="font-size:12.5px;margin-top:5px;line-height:1.6;white-space:pre-line">${_e(set.donation_details)}</div>` : ''}
        ${set.donation_number ? `<div style="margin-top:9px;padding:8px 11px;border-radius:9px;background:#FFF;border:1px solid #F59E0B;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><span style="font-size:13px;color:#061838"><b>নম্বর:</b> <b style="font-family:monospace;color:#B45309">${_e(set.donation_number)}</b></span><button onclick="navigator.clipboard?.writeText('${_e(set.donation_number)}').then(()=>hbToast('নম্বর কপি হয়েছে!','success'))" style="background:#006A4E;color:#FFF;border:none;border-radius:7px;padding:5px 11px;font-size:11.5px;font-weight:800;cursor:pointer">📋 কপি</button></div>` : ''}
      </div>`;
    } else donSec.style.display = 'none';
    H.renderGallery(); H.renderLeadership();
  };

  /* NEW: Board Member List & Committee List right ABOVE Leadership */
  window.hgToggleRoster = tab => {
    _st.rosterTab = (_st.rosterTab === tab) ? '' : tab;
    H.renderRoster();
  };

  H.renderRoster = function () {
    const sec = $('hg-roster-sec'); if (!sec) return;
    if (_st.unit !== 'HBAYEF') { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    const boardList = (_st.team || []).filter(r => r.page_key === 'roster_board');
    const commList = (_st.team || []).filter(r => r.page_key === 'roster_committee');
    const activeList = _st.rosterTab === 'board' ? boardList : (_st.rosterTab === 'comm' ? commList : null);

    sec.innerHTML = `<div class="hg-bar navy"><span>📋 বোর্ড মেম্বার ও কমিটি তালিকা</span><span style="font-size:11px">অফিশিয়াল তালিকা</span></div>
      <div class="hg-roster-btns">
        <button onclick="window.hgToggleRoster('board')" class="hg-roster-btn ${_st.rosterTab === 'board' ? 'on' : ''}">🏛️ বোর্ড মেম্বার (${_bn(boardList.length)})</button>
        <button onclick="window.hgToggleRoster('comm')" class="hg-roster-btn ${_st.rosterTab === 'comm' ? 'on' : ''}">🌿 কমিটি তালিকা (${_bn(commList.length)})</button>
      </div>
      ${activeList !== null ? `<div style="margin-top:8px">${activeList.length ? activeList.map((r, i) => {
        const ph = photoOf(r);
        return `<div class="hg-roster-item">
          <b style="font-size:12px;color:#00388C;min-width:22px">${_bn(i + 1)}.</b>
          ${ph ? `<img class="hg-roster-av" src="${_e(ph)}" loading="lazy">` : `<div class="hg-roster-av">${_e((r.display_name || 'H')[0])}</div>`}
          <div style="min-width:0;flex:1">
            <div style="font-size:13px;font-weight:900;color:#061838;line-height:1.25">${_e(r.display_name_bn || r.display_name)}</div>
            ${r.display_name_bn ? `<div style="font-size:11px;font-weight:700;color:#006A4E">${_e(r.display_name)}</div>` : ''}
            <div style="font-size:11px;font-weight:700;color:#475569;margin-top:1px">${_e(r.designation || '')}</div>
          </div>
        </div>`;
      }).join('') : '<div style="text-align:center;color:#64748B;font-size:12px;padding:12px">অ্যাডমিন প্যানেল (টিম সেকশন) থেকে এই তালিকা যুক্ত করুন।</div>'}</div>` : ''}`;
  };

  /* UNIFORM MEDIUM-SIZE LEADERSHIP GRID (2/row mobile, 3/row desktop — same size for everyone) */
  H.renderLeadership = function () {
    const sec = $('hg-lead-sec'); if (!sec) return;
    const u = H.unitByKey(_st.unit), isMain = _st.unit === 'HBAYEF';
    const extraLeaders = (u.dbKey && _st.commCache[u.dbKey]?.posts || [])
      .filter(p => p.post_type === 'leader')
      .map(p => ({ display_name: p.title, designation: p.subtitle, photo_url: p.image_url }));
    const items = [...(_st.team || []).filter(r => r.page_key === u.leadKey), ...extraLeaders];
    const advisors = isMain ? (_st.team || []).filter(r => r.page_key === 'home_advisors') : [];

    if (!items.length && !advisors.length) {
      sec.innerHTML = `<div class="hg-bar"><span>👥 নেতৃত্ব পরিচিতি</span></div><div style="text-align:center;color:#475569;font-size:12.5px;padding:10px">এই শাখার নেতৃত্বের তথ্য অ্যাডমিন প্যানেল থেকে যুক্ত করুন।</div>`;
      return;
    }
    const card = r => `<div class="hg-lead-card">
      <div class="hg-lead-frame">${photoOf(r) ? `<img src="${_e(photoOf(r))}" alt="${_e(r.display_name)}" loading="lazy">` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:900;color:#00388C">${_e((r.display_name || 'H')[0])}</div>`}</div>
      <div style="text-align:center;margin-top:7px;flex:1;display:flex;flex-direction:column;justify-content:center">
        <div style="font-size:13px;font-weight:900;color:#061838;line-height:1.22">${_e(r.display_name_bn || r.display_name)}</div>
        ${r.display_name_bn ? `<div style="font-size:10.5px;font-weight:700;color:#006A4E;margin-top:2px;line-height:1.2">${_e(r.display_name)}</div>` : ''}
        <div style="margin-top:4px"><span style="display:inline-block;padding:2px 8px;border-radius:99px;background:#F1F5F9;border:1px solid #CBD5E1;font-size:10px;font-weight:800;color:#00388C;line-height:1.3">${_e(r.designation || 'নেতৃত্ব')}</span></div>
      </div>
    </div>`;

    sec.innerHTML = `<div class="hg-bar"><span>👥 ${isMain ? 'শীর্ষ নেতৃত্ব ও সুপ্রিম অথরিটি' : 'নেতৃত্ব পরিচিতি'}</span><span style="font-size:11px">${_bn(items.length)} জন</span></div>
      <div class="hg-lead-grid">${items.map(card).join('')}</div>
      ${advisors.length ? `<div class="hg-bar navy" style="margin-top:16px"><span>🎖️ উপদেষ্টা পরিষদ</span><span style="font-size:11px">${_bn(advisors.length)} জন</span></div><div class="hg-lead-grid">${advisors.map(card).join('')}</div>` : ''}`;
  };

  window.hgSetGalCat = c => { _st.galCat = c; H.renderGallery(); };
  window.hgOpenLightbox = (src, title, sub, dt) => {
    const lb = $('hg-lb'); if (!lb) return;
    lb.innerHTML = `<div style="max-width:540px;width:100%;background:#FFF;border-radius:14px;overflow:hidden;color:#061838"><img src="${_e(src)}" style="width:100%;max-height:66vh;object-fit:contain;background:#0F172A;display:block"><div style="padding:13px 15px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:15px">${_e(title)}</b><button onclick="$('hg-lb').classList.remove('open')" style="background:#D91E36;color:#FFF;border:none;border-radius:6px;padding:4px 10px;font-weight:800;cursor:pointer">বন্ধ</button></div>${dt ? `<div style="font-size:12px;font-weight:800;color:#006A4E;margin-top:3px">📅 ${_dtBn(dt)}</div>` : ''}${sub ? `<div style="font-size:12.5px;color:#334155;margin-top:4px">${_e(sub)}</div>` : ''}</div></div>`;
    lb.classList.add('open');
  };

  H.renderGallery = async function () {
    const sec = $('hg-gal-sec'); if (!sec) return;
    if (_st.unit === 'HBAYEF') { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    const u = H.unitByKey(_st.unit), isWinter = u.key === 'comm_winter';
    if (_st.gallery === null) {
      try { const { data } = await sb.from('portal_gallery').select('*').eq('is_active', true).order('event_date', { ascending: false }).limit(60); _st.gallery = data || []; }
      catch (_) { _st.gallery = []; }
    }
    const extraActs = (u.dbKey && _st.commCache[u.dbKey]?.posts || [])
      .filter(p => p.post_type === 'activity')
      .map(p => ({ title: p.title, caption: p.details, image_url: p.image_url, event_date: p.event_date, category: p.sub_category || 'কার্যক্রম' }));
    const merged = [...extraActs, ...(_st.gallery || []).filter(g => g.organization_key === u.key)];
    const cats = isWinter
      ? [['all','সব'],['পথশিশু সহায়তা','👶 পথশিশু সহায়তা'],['শীতবস্ত্র বিতরণ','🧥 শীতবস্ত্র বিতরণ']]
      : [['all','সব'],['act','🌱 কার্যক্রম'],['win','🏆 বিজয়ী ও অর্জন']];
    const items = _st.galCat === 'all' ? merged : merged.filter(g => isWinter ? g.category === _st.galCat : (_st.galCat === 'win' ? (g.category === 'বিজয়ী' || g.category === 'winner') : (g.category !== 'বিজয়ী' && g.category !== 'winner')));

    sec.innerHTML = `<div class="hg-bar"><span>${isWinter ? '🤝 পথশিশু সহায়তা ও শীতবস্ত্র বিতরণ' : '🖼️ কার্যক্রম ও অর্জন গ্যালারি'}</span><span style="font-size:11px">${_bn(items.length)}টি</span></div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px">${cats.map(([k, l]) => `<button onclick="window.hgSetGalCat('${k}')" style="padding:5px 11px;border-radius:99px;border:1.5px solid ${_st.galCat === k ? '#006A4E' : '#CBD5E1'};font-size:11.5px;font-weight:800;cursor:pointer;background:${_st.galCat === k ? '#006A4E' : '#F8FAFC'};color:${_st.galCat === k ? '#FFF' : '#061838'}">${l}</button>`).join('')}</div>
      ${items.length ? `<div class="hg-gal-stack">${items.map(g => `<div class="hg-gal-one" onclick="window.hgOpenLightbox('${_e(g.image_url || '')}','${_e(g.title || '').replace(/'/g, "\\'")}','${_e(g.caption || g.person_name || '').replace(/'/g, "\\'")}','${_e(g.event_date || '')}')">
        ${g.image_url ? `<img src="${_e(g.image_url)}" loading="lazy">` : ''}
        <div style="padding:10px 12px">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:11px;font-weight:800;color:#006A4E;margin-bottom:3px"><span>${_e(g.category || 'কার্যক্রম')}</span>${g.event_date ? `<span>📅 ${_dtBn(g.event_date)}</span>` : ''}</div>
          <div style="font-size:14px;font-weight:900;color:#061838">${_e(g.title)}</div>
          ${g.caption ? `<div style="font-size:11.5px;color:#475569;margin-top:3px">${_e(g.caption)}</div>` : ''}
        </div></div>`).join('')}</div>` : '<div style="text-align:center;color:#64748B;font-size:12.5px;padding:10px">এখনো কোনো কার্যক্রম যুক্ত হয়নি।</div>'}`;
  };
})();
/* HBAYEF Home v82 — Zero-Repeat Daily Quiz & Instant-Cache Boot (Block 4 of 4) */
(function () {
  const H = window._HGH; if (!H) return;
  const { _e, _bn, _dtBn, _st } = H;

  H.renderHomeQuiz = function () {
    const sec = $('hg-quiz-sec'); if (!sec) return;
    const show = _st.unit === 'HBAYEF' || _st.unit === 'comm_edu';
    if (!show || !_st.quiz?.questions?.length) { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    const sv = typeof getSavedMemberCreds === 'function' ? getSavedMemberCreds() : null;
    const savedId = (sv?.identifier && !sv.identifier.includes('@')) ? sv.identifier : (localStorage.getItem('hb_dq_code') || '');
    const done = _st.qDone;

    sec.innerHTML = `<div class="hg-bar"><span>🧠 আজকের দৈনিক কুইজ (৫ নম্বর)</span><span style="font-size:11px">${_dtBn(_st.quiz.date)}</span></div>
      <div style="font-size:11.5px;color:#475569;margin-bottom:9px">আয়োজনে: <b style="color:#061838">${_e(_st.quiz.host_committee_name || 'HBAYEF')}</b> • জিরো-রিপিট প্রশ্ন ব্যাংক</div>
      ${done ? `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;border-radius:10px;background:#ECFDF5;border:1px solid #006A4E;color:#006A4E;font-weight:800;font-size:13px"><span>✓ আজকের স্কোর: ${_bn(done.score)} / ${_bn(done.total)}</span><button onclick="window.hgOpenQuiz()" style="background:#00388C;color:#FFF;border:none;border-radius:8px;padding:6px 12px;font-size:12px;font-weight:800;cursor:pointer">উত্তর দেখুন</button></div>`
        : `<div style="display:flex;gap:8px"><input id="hg-qid" value="${_e(savedId)}" placeholder="সদস্য আইডি (যেমন: FCC271)" class="hb-vf-inp" style="text-align:left;padding:9px 11px;font-size:13px;flex:1" /><button onclick="window.hgOpenQuiz()" style="background:#006A4E;color:#FFF;border:none;border-radius:10px;padding:9px 15px;font-size:13px;font-weight:800;cursor:pointer;white-space:nowrap">▶ কুইজ শুরু</button></div>`}`;
  };

  window.hgOpenQuiz = () => {
    const typed = ($('hg-qid')?.value || '').trim().toUpperCase();
    if (typed) localStorage.setItem('hb_dq_code', typed);
    _st.qOpen = true; H.renderQuizModal();
  };

  H.renderQuizModal = function () {
    const m = $('hg-qmodal'), qs = _st.quiz?.questions || []; if (!m || !qs.length) return;
    const lt = ['ক','খ','গ','ঘ'], done = _st.qDone, picks = done ? done.picks : _st.qAns;
    m.innerHTML = `<div class="hg-sheet">
      <div class="hg-bar"><span>🧠 আজকের কুইজ (${_bn(qs.length)} প্রশ্ন)</span><button onclick="window._HGH._st.qOpen=false;$('hg-qmodal').classList.remove('open')" style="background:#D91E36;border:none;border-radius:6px;padding:3px 10px;font-size:12px;font-weight:800;cursor:pointer">বন্ধ</button></div>
      ${done ? `<div style="padding:10px 12px;border-radius:10px;background:#ECFDF5;border:1px solid #006A4E;color:#006A4E;font-weight:800;font-size:13px;margin-bottom:10px">✓ আজকের স্কোর: ${_bn(done.score)} / ${_bn(done.total)}<div style="font-size:11.5px;color:#334155;font-weight:600;margin-top:2px">${_e(done.msg || '')}</div></div>` : ''}
      ${qs.map((q, qi) => `<div style="padding:11px;border-radius:11px;background:#F8FAFC;border:1px solid #CBD5E1;margin-bottom:9px">
        <div style="font-size:13.5px;font-weight:800;color:#061838;margin-bottom:8px">${_bn(qi + 1)}. ${_e(q.question_text)}</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">${[q.option_a,q.option_b,q.option_c,q.option_d].map((o, oi) => {
          let bg = '#FFF', bd = '#CBD5E1', col = '#061838';
          if (done) { if (oi === Number(q.correct_index)) { bg = '#ECFDF5'; bd = '#006A4E'; col = '#006A4E'; } else if (Number(picks[q.id]) === oi) { bg = '#FEF2F2'; bd = '#DC2626'; col = '#991B1B'; } }
          else if (Number(picks[q.id]) === oi) { bg = '#EFF6FF'; bd = '#00388C'; col = '#00388C'; }
          return `<button type="button" onclick="window.hgPickQ('${q.id}',${oi})" style="text-align:left;padding:8px 9px;border-radius:8px;border:1.5px solid ${bd};background:${bg};color:${col};font-size:12px;font-weight:700;cursor:pointer">${lt[oi]}) ${_e(o || '')}</button>`;
        }).join('')}</div></div>`).join('')}
      ${!done ? `<button id="hg-qsub-btn" onclick="window.hgSubmitQ()" class="hb-vf-btn" style="background:#006A4E">✓ উত্তর সাবমিট করুন</button>` : ''}
    </div>`;
    m.classList.add('open');
  };

  window.hgPickQ = (qid, oi) => { if (!_st.qDone) { _st.qAns[qid] = oi; H.renderQuizModal(); } };

  window.hgSubmitQ = async function () {
    const qs = _st.quiz?.questions || []; if (!qs.length || _st.qDone) return;
    if (Object.keys(_st.qAns).length < qs.length) return hbToast('সব প্রশ্নের উত্তর দিন।', 'error');
    const btn = $('hg-qsub-btn'); if (btn) { btn.disabled = true; btn.textContent = 'জমা হচ্ছে...'; }
    let score = 0; qs.forEach(q => { if (Number(_st.qAns[q.id]) === Number(q.correct_index)) score++; });
    const code = (localStorage.getItem('hb_dq_code') || '').trim().toUpperCase();
    let msg = 'অনুশীলন সম্পন্ন! আইডি কোড দিয়ে খেললে মাসিক রেকর্ডে যুক্ত হবে।';
    if (code) {
      try {
        const { data: mr } = await sb.from('members').select('id,member_code,full_name_en').ilike('member_code', code).maybeSingle();
        if (mr?.id) {
          const { error } = await sb.from('daily_quiz_attempts').insert({
            quiz_date: _st.quiz.date, year_month: String(_st.quiz.date).slice(0, 7),
            member_id: mr.id, member_code: mr.member_code, member_name: mr.full_name_en || code,
            score, total_questions: qs.length, answers_json: _st.qAns
          });
          msg = !error ? `✓ ${mr.member_code}-এর মাসিক রেকর্ডে +${_bn(score)} যুক্ত হয়েছে!` : 'আপনি আজকের কুইজ ইতিমধ্যেই জমা দিয়েছেন।';
        }
      } catch (_) {}
    }
    _st.qDone = { score, total: qs.length, picks: { ..._st.qAns }, msg };
    try { localStorage.setItem('hb_hq_done_' + _st.quiz.date, JSON.stringify(_st.qDone)); } catch (_) {}
    H.renderQuizModal(); H.renderHomeQuiz();
  };

  window.hgSelectUnit = function (k, scrollTop = true) {
    const u = H.unitByKey(k);
    _st.unit = u.key; window._hgCurUnit = u.key; _st.galCat = 'all';
    const sel = $('hg-unit-sel'); if (sel) sel.value = u.key;
    history.replaceState(null, '', u.key === 'HBAYEF' ? location.pathname : '#unit=' + encodeURIComponent(u.key));
    const isMain = u.key === 'HBAYEF';
    ['hg-verify-sec', 'hg-units-sec'].forEach(id => { const el = $(id); if (el) el.style.display = isMain ? 'block' : 'none'; });
    H.renderBanner(); H.renderSubHeader(); H.renderBirthdays(); H.renderDualBest(); H.renderCountdowns(); H.renderHomeQuiz(); H.renderGallery(); H.renderRoster(); H.renderLeadership();
    if (u.dbKey) H.loadCommitteeExtra(u);
    else { $('hg-comm-msg-sec').style.display = 'none'; $('hg-comm-don-sec').style.display = 'none'; }
    if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  function applyHomeSnap(snap) {
    if (!snap) return;
    _st.team = snap.team || [];
    _st.mems = snap.mems || [];
    _st.memPhotos = {};
    _st.mems.forEach(m => {
      if (m.photo_url) {
        _st.memPhotos[String(m.id)] = m.photo_url;
        if (m.full_name_en) _st.memPhotos[m.full_name_en.trim().toLowerCase()] = m.photo_url;
        if (m.full_name_bn) _st.memPhotos[m.full_name_bn.trim()] = m.photo_url;
      }
    });
    _st.countdowns = snap.countdowns || [];
    _st.quiz = snap.quiz || null;
    if (_st.quiz?.date) { try { const sv = JSON.parse(localStorage.getItem('hb_hq_done_' + _st.quiz.date) || 'null'); if (sv) _st.qDone = sv; } catch (_) {} }
    _st.bestMonth = snap.bestMonth || null;
    _st.bestYear = snap.bestYear || null;
  }

  async function bootHome() {
    if (typeof sb === 'undefined') return;
    const initUnit = location.hash.startsWith('#unit=') ? decodeURIComponent(location.hash.slice(6)) : 'HBAYEF';
    try {
      const cached = JSON.parse(localStorage.getItem('hb_home_snap_v1') || 'null');
      if (cached) { applyHomeSnap(cached); H.renderDirectory(); window.hgSelectUnit(initUnit, false); }
    } catch (_) {}

    const nowY = new Date().getFullYear(), runYr = nowY >= 2027 ? nowY : 2027, curMo = nowY >= 2027 ? (new Date().getMonth() + 1) : 1;
    const [tR, mR, cR, qR, lbM, lbY] = await Promise.allSettled([
      sb.from('portal_team_showcase').select('id,page_key,member_id,display_name,display_name_bn,designation,photo_url,sort_order').eq('is_active', true).order('sort_order', { ascending: true }),
      sb.rpc('get_public_member_directory'),
      sb.from('portal_countdowns').select('*').eq('is_active', true).order('sort_order', { ascending: true }),
      sb.rpc('get_daily_quiz_today'),
      sb.rpc('get_points_leaderboard', { p_year: runYr, p_month: curMo }),
      sb.rpc('get_points_leaderboard', { p_year: runYr, p_month: null })
    ]);

    const mems = (mR.status === 'fulfilled' && Array.isArray(mR.value.data) ? mR.value.data : []).map(m => ({ id: m.id, full_name_en: m.full_name_en, full_name_bn: m.full_name_bn, dob: m.dob, status: m.status, photo_url: m.photo_url }));
    const mRows = (lbM.status === 'fulfilled' && Array.isArray(lbM.value.data)) ? lbM.value.data : [];
    const yRows = (lbY.status === 'fulfilled' && Array.isArray(lbY.value.data)) ? lbY.value.data : [];
    const topM = mRows.find(r => Number(r.monthly_points || 0) > 0);
    const topY = yRows.find(r => Number(r.yearly_points || r.total_points || 0) > 0);

    const snap = {
      team: tR.status === 'fulfilled' && Array.isArray(tR.value.data) ? tR.value.data : _st.team,
      mems,
      countdowns: cR.status === 'fulfilled' && Array.isArray(cR.value.data) ? cR.value.data : [],
      quiz: qR.status === 'fulfilled' ? qR.value.data : null,
      bestMonth: topM ? { ...topM, pts: Number(topM.monthly_points || 0), pct: Math.min(100, Math.round((Number(topM.monthly_points || 0) / 500) * 100)) } : null,
      bestYear: topY ? { ...topY, pts: Number(topY.yearly_points || topY.total_points || 0), pct: Math.min(100, Math.round((Number(topY.yearly_points || topY.total_points || 0) / 6000) * 100)) } : null
    };
    applyHomeSnap(snap);
    try { localStorage.setItem('hb_home_snap_v1', JSON.stringify(snap)); } catch (_) {}
    H.renderDirectory();
    window.hgSelectUnit(_st.unit || initUnit, false);
  }

  window.addEventListener('DOMContentLoaded', () => {
    H.injectCSS();
    const p = location.pathname.toLowerCase();
    if (!p.includes('verify') && !p.includes('election') && !p.includes('member') && !p.includes('admin')) {
      H.buildShell(); H.renderBanner(); H.renderDirectory();
      window.hgSelectUnit('HBAYEF', false);
      bootHome();
    }
  });
})();
/* HBAYEF Home — Official Document Pages Viewer for Board & Committee Lists (Lazy-Loaded) */
(function () {
  const H = window._HGH; if (!H) return;
  const { _e, _bn, _st } = H;
  _st.rosterCache = _st.rosterCache || {};
  _st.rosterLoading = false;

  window.hgToggleRoster = async function (tab) {
    if (_st.rosterTab === tab) { _st.rosterTab = ''; H.renderRoster(); return; }
    _st.rosterTab = tab;
    const key = tab === 'board' ? 'roster_board' : 'roster_committee';
    if (!_st.rosterCache[key]) {
      _st.rosterLoading = true;
      H.renderRoster();
      try {
        const { data } = await sb.from('portal_gallery').select('id,title,image_url,event_date')
          .eq('organization_key', key).eq('is_active', true)
          .order('created_at', { ascending: true }).limit(40);
        _st.rosterCache[key] = (data || []).sort((a, b) => String(a.title || '').localeCompare(String(b.title || ''), undefined, { numeric: true }));
      } catch (_) { _st.rosterCache[key] = []; }
      _st.rosterLoading = false;
    }
    H.renderRoster();
  };

  H.renderRoster = function () {
    const sec = $('hg-roster-sec'); if (!sec) return;
    if (_st.unit !== 'HBAYEF') { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    const key = _st.rosterTab === 'board' ? 'roster_board' : (_st.rosterTab === 'comm' ? 'roster_committee' : '');
    const pages = key ? (_st.rosterCache[key] || []) : null;

    let bodyHtml = '';
    if (key) {
      if (_st.rosterLoading) {
        bodyHtml = '<div style="text-align:center;color:#006A4E;font-size:13px;font-weight:700;padding:16px">তালিকার পৃষ্ঠাগুলো লোড হচ্ছে...</div>';
      } else if (!pages.length) {
        bodyHtml = '<div style="text-align:center;color:#64748B;font-size:12.5px;padding:14px">অ্যাডমিন প্যানেল থেকে তালিকার পৃষ্ঠা আপলোড করলে এখানে দেখাবে।</div>';
      } else {
        bodyHtml = `<div style="margin-top:12px;display:flex;flex-direction:column;gap:12px">
          ${pages.map((p, i) => `<div style="border:1.5px solid #CBD5E1;border-radius:11px;overflow:hidden;background:#F8FAFC">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 11px;background:#061838;color:#FFF;font-size:11.5px;font-weight:800">
              <span>📄 ${_e(p.title || ('পৃষ্ঠা ' + _bn(i + 1)))} (${_bn(i + 1)}/${_bn(pages.length)})</span>
              <a href="${_e(p.image_url)}" target="_blank" style="background:#006A4E;color:#FFF;text-decoration:none;padding:3px 9px;border-radius:6px;font-size:11px;white-space:nowrap">🔍 জুম করে পড়ুন</a>
            </div>
            <img src="${_e(p.image_url)}" loading="lazy" onclick="window.hgOpenLightbox('${_e(p.image_url)}','${_e(p.title || '').replace(/'/g, "\\'")}','','')" style="width:100%;height:auto;display:block;background:#FFF;cursor:pointer" />
          </div>`).join('')}
        </div>`;
      }
    }

    sec.innerHTML = `<div class="hg-bar navy"><span>📋 অফিশিয়াল বোর্ড ও কমিটি তালিকা (২০২৭)</span><span style="font-size:11px">ক্লিক করে দেখুন</span></div>
      <div class="hg-roster-btns">
        <button onclick="window.hgToggleRoster('board')" class="hg-roster-btn ${_st.rosterTab === 'board' ? 'on' : ''}">🏛️ বোর্ড মেম্বার তালিকা</button>
        <button onclick="window.hgToggleRoster('comm')" class="hg-roster-btn ${_st.rosterTab === 'comm' ? 'on' : ''}">🌿 কমিটি তালিকা</button>
      </div>
      ${bodyHtml}`;
  };
})();
/* HBAYEF Floating PWA App Download Button (Auto-hides once installed) */
(function () {
  let deferredPrompt = null;
  const isStandalone = () =>
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredPrompt = e;
    try { localStorage.removeItem('hb_pwa_done'); } catch (_) {}
    renderInstallFab();
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    try { localStorage.setItem('hb_pwa_done', '1'); } catch (_) {}
    document.getElementById('hb-pwa-fab')?.remove();
    if (typeof hbToast === 'function') hbToast('HBAYEF অ্যাপ সফলভাবে ইনস্টল হয়েছে!', 'success');
  });

  function showInstallHelp() {
    let m = document.getElementById('hb-pwa-guide');
    if (!m) {
      m = document.createElement('div');
      m.id = 'hb-pwa-guide';
      m.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(3,10,24,.82);display:flex;align-items:center;justify-content:center;padding:14px';
      m.onclick = e => { if (e.target === m) m.style.display = 'none'; };
      document.body.appendChild(m);
    }
    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
    m.style.display = 'flex';
    m.innerHTML = `<div style="width:100%;max-width:400px;background:#FFF;color:#061838;border-radius:15px;padding:16px;font-family:'Hind Siliguri',sans-serif;box-shadow:0 12px 30px rgba(0,0,0,.3)">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
        <b style="font-size:15px;color:#006A4E">📲 HBAYEF অ্যাপ ইনস্টল করুন</b>
        <button onclick="document.getElementById('hb-pwa-guide').style.display='none'" style="background:#D91E36;color:#FFF;border:none;border-radius:6px;padding:3px 9px;font-size:12px;font-weight:800;cursor:pointer">বন্ধ</button>
      </div>
      <div style="font-size:13px;line-height:1.7;color:#1E293B">
        ${isIOS
          ? '১. নিচের <b>Share (⬆️)</b> বাটনে চাপুন।<br>২. <b>“Add to Home Screen”</b> সিলেক্ট করে <b>Add</b> চাপুন।'
          : '১. মেসেঞ্জার/ফেসবুক থেকে খুললে আগে ওপরের <b>⋮</b> থেকে <b>Open in Chrome</b> দিন।<br>২. Chrome-এর ওপরে ডানপাশে <b>⋮ (তিন ডট)</b> চাপুন।<br>৩. <b>“Install app”</b> বা <b>“Add to Home screen”</b> ক্লিক করুন।'}
      </div>
      <button onclick="document.getElementById('hb-pwa-guide').style.display='none'" style="width:100%;margin-top:12px;padding:9px;border:none;border-radius:9px;background:#006A4E;color:#FFF;font-size:13px;font-weight:800;cursor:pointer">বুঝেছি</button>
    </div>`;
  }

  function renderInstallFab() {
    if (isStandalone()) return;
    try { if (!deferredPrompt && localStorage.getItem('hb_pwa_done') === '1') return; } catch (_) {}
    if (document.getElementById('hb-pwa-fab')) return;

    const btn = document.createElement('button');
    btn.id = 'hb-pwa-fab';
    btn.type = 'button';
    btn.title = 'HBAYEF অ্যাপ ডাউনলোড করুন';
    btn.style.cssText = 'position:fixed;right:12px;bottom:14px;z-index:45;display:inline-flex;align-items:center;gap:6px;padding:9px 13px;border-radius:99px;border:1.5px solid #D4AF37;background:linear-gradient(135deg,#006A4E,#00388C);color:#FFF;font-family:"Hind Siliguri",sans-serif;font-size:12.5px;font-weight:800;cursor:pointer;box-shadow:0 6px 16px rgba(6,24,56,.28)';
    btn.innerHTML = '<span style="font-size:15px">📲</span><span>অ্যাপ ডাউনলোড</span>';
    btn.onclick = async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        try {
          const choice = await deferredPrompt.userChoice;
          if (choice?.outcome === 'accepted') {
            deferredPrompt = null;
            btn.remove();
          }
        } catch (_) {}
      } else {
        showInstallHelp();
      }
    };
    document.body.appendChild(btn);
  }

  window.addEventListener('DOMContentLoaded', () => {
    const p = location.pathname.toLowerCase();
    if (!p.includes('admin') && !p.includes('exam-admin')) renderInstallFab();
  });
})();
