/* HBAYEF Clean Top/Bottom Festival Borders + 56-Event Calendar + Cinematic Gold Flyer (hb-festival-fix.js v41 — Block 1) */
(function () {
  if (window.__HB_FX_V41) return;
  window.__HB_FX_V41 = true;

  const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));

  const P = {
    xmas:     { mode:'santa',  icon:'🎄', grad:'linear-gradient(90deg,#3D0A10 0%,#0A3B2E 50%,#3D0A10 100%)', acc:'#E8BA4E', lights:['#EF4444','#FACC15','#22C55E','#FFF3C4'] },
    eid:      { mode:'eid',    icon:'🌙', grad:'linear-gradient(90deg,#042A20 0%,#064E3B 50%,#061838 100%)', acc:'#E8BA4E', lights:['#FACC15','#34D399','#FFFFFF','#38BDF8'] },
    fanush:   { mode:'fanush', icon:'🏮', grad:'linear-gradient(90deg,#081A38 0%,#6B3A0A 50%,#081A38 100%)', acc:'#F5C85B', lights:['#FACC15','#FB923C','#FEF08A','#FFFFFF'] },
    diya:     { mode:'diya',   icon:'🪔', grad:'linear-gradient(90deg,#4A120A 0%,#7C2D12 50%,#081A38 100%)', acc:'#F5C85B', lights:['#F97316','#FACC15','#EF4444','#FFFFFF'] },
    love:     { mode:'rise',   icon:'❤️', grad:'linear-gradient(90deg,#4C0519 0%,#881337 50%,#3B0764 100%)', acc:'#FBCFE8', lights:['#FB7185','#FACC15','#FFFFFF','#F43F5E'] },
    spring:   { mode:'rise',   icon:'🌺', grad:'linear-gradient(90deg,#5B1111 0%,#9A3412 50%,#14532D 100%)', acc:'#FDE047', lights:['#FACC15','#EF4444','#FB923C','#4ADE80'] },
    national: { mode:'rise',   icon:'🇧🇩', grad:'linear-gradient(90deg,#043D2D 0%,#006A4E 50%,#6B0F1A 100%)', acc:'#E8BA4E', lights:['#22C55E','#EF4444','#FACC15','#FFFFFF'] },
    joy:      { mode:'rise',   icon:'✨', grad:'linear-gradient(90deg,#061838 0%,#00388C 50%,#061838 100%)', acc:'#E8BA4E', lights:['#FACC15','#38BDF8','#4ADE80','#FFFFFF'] },
    solemn:   { mode:'solemn', icon:'🕯️', grad:'linear-gradient(90deg,#0F172A 0%,#1E293B 50%,#0F172A 100%)', acc:'#94A3B8', lights:[] }
  };

  const FIXED_DAYS = [
    { m:1,  d:1,  b:1, a:1, p:'joy',      k:'newyear',  t:'শুভ ইংরেজি নববর্ষ — Happy New Year' },
    { m:1,  d:24, b:0, a:0, p:'joy',      k:'edu_day',  t:'আন্তর্জাতিক শিক্ষা দিবস — সবার জন্য মানসম্মত শিক্ষা' },
    { m:2,  d:9,  b:0, a:0, p:'love',     k:'choc',     t:'শুভ চকলেট ডে — Happy Chocolate Day', fl:['🍫','✨','💛'] },
    { m:2,  d:10, b:0, a:0, p:'love',     k:'teddy',    t:'শুভ টেডি ডে — Happy Teddy Day', fl:['🧸','✨','💛'] },
    { m:2,  d:13, b:1, a:0, p:'spring',   k:'falgun',   t:'পহেলা ফাল্গুন — বসন্ত উৎসবের শুভেচ্ছা' },
    { m:2,  d:14, b:1, a:0, p:'love',     k:'val',      t:'শুভ ভালোবাসা দিবস — Happy Valentine\'s Day' },
    { m:2,  d:21, b:2, a:0, p:'solemn',   k:'ekushey',  t:'অমর একুশে — শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস' },
    { m:3,  d:8,  b:0, a:0, p:'love',     k:'women',    t:'আন্তর্জাতিক নারী দিবস — শ্রদ্ধা ও সমতার প্রত্যয়', fl:['🌸','💐','✨'] },
    { m:3,  d:17, b:0, a:0, p:'joy',      k:'children', t:'জাতীয় শিশু দিবস — শিশুদের সুন্দর ভবিষ্যৎ', fl:['🎈','✨','⭐'] },
    { m:3,  d:25, b:0, a:0, p:'solemn',   k:'genocide', t:'২৫ মার্চ — গণহত্যা দিবস (বিনম্র শ্রদ্ধাঞ্জলি)' },
    { m:3,  d:26, b:2, a:0, p:'national', k:'indep',    t:'২৬ মার্চ — মহান স্বাধীনতা ও জাতীয় দিবস' },
    { m:4,  d:14, b:2, a:1, p:'spring',   k:'boishakh', t:'পহেলা বৈশাখ — শুভ বাংলা নববর্ষ' },
    { m:4,  d:23, b:0, a:0, p:'joy',      k:'book',     t:'বিশ্ব বই দিবস — বই হোক নিত্যদিনের সঙ্গী', fl:['📚','✨','✒️'] },
    { m:5,  d:1,  b:0, a:0, p:'national', k:'mayday',   t:'মহান মে দিবস — শ্রমজীবী মানুষের প্রতি সম্মান' },
    { m:5,  d:9,  b:0, a:0, p:'spring',   k:'rabindra', t:'রবীন্দ্রজয়ন্তী ও বিশ্ব মা দিবস — শ্রদ্ধা ও ভালোবাসা', fl:['💐','🌸','✨'] },
    { m:5,  d:25, b:0, a:0, p:'spring',   k:'nazrul',   t:'জাতীয় কবি কাজী নজরুল ইসলামের জন্মবার্ষিকী' },
    { m:6,  d:5,  b:1, a:0, p:'national', k:'env',      t:'বিশ্ব পরিবেশ দিবস — গাছ লাগান, পরিবেশ বাঁচান', fl:['🌱','🍃','🌿'] },
    { m:6,  d:14, b:1, a:0, p:'love',     k:'blood',    t:'বিশ্ব রক্তদাতা দিবস — রক্তদান, জীবনদান', fl:['🩸','❤️','✨'] },
    { m:6,  d:20, b:0, a:0, p:'joy',      k:'father',   t:'বিশ্ব বাবা দিবস — Happy Father\'s Day' },
    { m:7,  d:25, b:0, a:0, p:'joy',      k:'parents',  t:'বিশ্ব পিতামাতা দিবস — Happy Parents\' Day' },
    { m:7,  d:30, b:0, a:0, p:'love',     k:'ifriend',  t:'আন্তর্জাতিক বন্ধুত্ব দিবস' },
    { m:8,  d:1,  b:0, a:0, p:'joy',      k:'friend',   t:'বন্ধুত্ব দিবস — Happy Friendship Day' },
    { m:8,  d:5,  b:1, a:0, p:'national', k:'july',     t:'৫ আগস্ট — জুলাই গণ-অভ্যুত্থান দিবস' },
    { m:8,  d:12, b:1, a:0, p:'joy',      k:'iyouth',   t:'আন্তর্জাতিক যুব দিবস — তারুণ্যের জয়গান' },
    { m:10, d:5,  b:0, a:0, p:'joy',      k:'teacher',  t:'বিশ্ব শিক্ষক দিবস — সকল শিক্ষকের প্রতি শ্রদ্ধা' },
    { m:11, d:1,  b:0, a:0, p:'national', k:'nyouth',   t:'জাতীয় যুব দিবস — দক্ষ তরুণ, সমৃদ্ধ দেশ' },
    { m:12, d:5,  b:0, a:0, p:'national', k:'vol',      t:'আন্তর্জাতিক স্বেচ্ছাসেবক দিবস' },
    { m:12, d:14, b:0, a:0, p:'solemn',   k:'intel',    t:'১৪ ডিসেম্বর — শহীদ বুদ্ধিজীবী দিবস (বিনম্র শ্রদ্ধা)' },
    { m:12, d:16, b:2, a:0, p:'national', k:'victory',  t:'১৬ ডিসেম্বর — মহান বিজয় দিবস' },
    { m:12, d:25, b:3, a:2, p:'xmas',     k:'xmas',     t:'শুভ বড়দিন — শান্তি, ভালোবাসা ও সম্প্রীতির শুভেচ্ছা' }
  ];

  // Tentative 2027 moon-sighting & panjika dates (±1 day adjustable anytime)
  const MOVABLE_DATES = [
    { s:'2027-01-06', b:1, a:0, p:'eid',    k:'meraj',     t:'পবিত্র শবে মেরাজ (সম্ভাব্য)' },
    { s:'2027-01-24', b:1, a:0, p:'eid',    k:'barat',     t:'পবিত্র শবে বরাত (সম্ভাব্য)' },
    { s:'2027-02-08', e:'2027-03-09', p:'eid', k:'ramadan', t:'পবিত্র রমজানুল মোবারক (সম্ভাব্য)', range:true },
    { s:'2027-03-05', b:0, a:0, p:'eid',    k:'juma',      t:'পবিত্র জুমাতুল বিদা (সম্ভাব্য)' },
    { s:'2027-03-06', b:0, a:0, p:'eid',    k:'qadr',      t:'পবিত্র শবে কদর (সম্ভাব্য)' },
    { s:'2027-03-10', b:2, a:2, p:'eid',    k:'eidfitr',   t:'পবিত্র ঈদুল ফিতর — ঈদ মোবারক (সম্ভাব্য)' },
    { s:'2027-05-14', b:0, a:0, p:'eid',    k:'hajj',      t:'পবিত্র হজ পালনের দিনসমূহ (সম্ভাব্য)' },
    { s:'2027-05-15', b:0, a:0, p:'eid',    k:'arafah',    t:'পবিত্র আরাফাতের দিন (সম্ভাব্য)' },
    { s:'2027-05-16', b:2, a:2, p:'eid',    k:'eidazha',   t:'পবিত্র ঈদুল আজহা — ঈদ মোবারক (সম্ভাব্য)' },
    { s:'2027-06-06', b:1, a:0, p:'eid',    k:'hijri',     t:'হিজরি নববর্ষ (সম্ভাব্য)' },
    { s:'2027-06-15', b:0, a:0, p:'solemn', k:'ashura',    t:'পবিত্র আশুরা — শ্রদ্ধা ও আত্মশুদ্ধির দিন (সম্ভাব্য)' },
    { s:'2027-08-15', b:1, a:0, p:'eid',    k:'milad',     t:'পবিত্র ঈদে মিলাদুন্নবী (সা.) (সম্ভাব্য)' },
    { s:'2027-05-20', b:2, a:1, p:'fanush', k:'vaishakh',  t:'শুভ বুদ্ধ পূর্ণিমা (বৈশাখী পূর্ণিমা) (সম্ভাব্য)' },
    { s:'2027-07-18', b:1, a:0, p:'fanush', k:'ashadhi',   t:'শুভ আষাঢ়ী পূর্ণিমা (সম্ভাব্য)' },
    { s:'2027-09-15', b:1, a:0, p:'fanush', k:'madhu',     t:'শুভ মধু পূর্ণিমা (সম্ভাব্য)' },
    { s:'2027-10-15', b:2, a:1, p:'fanush', k:'proborona', t:'শুভ প্রবারণা পূর্ণিমা — শান্তির ফানুস (সম্ভাব্য)' },
    { s:'2027-02-11', b:1, a:0, p:'diya',   k:'saraswati', t:'শুভ সরস্বতী পূজা (সম্ভাব্য)' },
    { s:'2027-03-22', b:1, a:0, p:'spring', k:'dol',       t:'শুভ দোলযাত্রা ও রঙের উৎসব (সম্ভাব্য)', fl:['🌸','✨','💛','❤️'] },
    { s:'2027-07-05', b:1, a:0, p:'diya',   k:'rath',      t:'শুভ রথযাত্রা (সম্ভাব্য)' },
    { s:'2027-08-17', b:0, a:0, p:'diya',   k:'rakhi',     t:'শুভ রাখিবন্ধন (সম্ভাব্য)' },
    { s:'2027-08-25', b:1, a:0, p:'diya',   k:'janmasht',  t:'শুভ জন্মাষ্টমী (সম্ভাব্য)' },
    { s:'2027-10-06', e:'2027-10-10', p:'diya', k:'durga', t:'শারদীয় দুর্গোৎসব — শুভ বিজয়া (সম্ভাব্য)' },
    { s:'2027-10-29', b:1, a:1, p:'diya',   k:'diwali',    t:'শুভ দীপাবলি ও আলোর উৎসব (সম্ভাব্য)' },
    { s:'2027-03-21', b:0, a:0, p:'joy',    k:'palm',      t:'পাম সানডে — Palm Sunday' },
    { s:'2027-03-26', b:0, a:0, p:'solemn', k:'gfriday',   t:'গুড ফ্রাইডে — Good Friday' },
    { s:'2027-03-28', b:1, a:0, p:'joy',    k:'easter',    t:'শুভ ইস্টার সানডে — Happy Easter' }
  ];

  function getFestival() {
    const now = new Date(), y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate();
    const tMs = new Date(y, m - 1, d).getTime();
    const dMs = s => { const [Y, M, D] = s.split('-').map(Number); return new Date(Y, M - 1, D).getTime(); };
    const hits = [];
    FIXED_DAYS.forEach(x => {
      const df = Math.round((new Date(y, x.m - 1, x.d).getTime() - tMs) / 864e5);
      if (df <= (x.b || 0) && df >= -(x.a || 0)) hits.push(Object.assign({ prio: df === 0 ? 1 : 2 }, x));
    });
    const extra = Array.isArray(window.HB_FESTIVAL_OVERRIDES) ? window.HB_FESTIVAL_OVERRIDES : [];
    [...extra, ...MOVABLE_DATES].forEach(x => {
      const s = dMs(x.s), e = x.e ? dMs(x.e) : s;
      if (tMs >= s - (x.b || 0) * 864e5 && tMs <= e + (x.a || 0) * 864e5) {
        hits.push(Object.assign({ prio: x.range ? 3 : ((tMs >= s && tMs <= e) ? 1 : 2) }, x));
      }
    });
    if (!hits.length) return null;
    hits.sort((a, b) => a.prio - b.prio);
    const main = hits[0], pre = P[main.p] || P.joy;
    const titles = [...new Set(hits.filter(h => !h.range || h === main).map(h => h.t))];
    return { key: main.k, mode: pre.mode, icon: pre.icon, grad: pre.grad, acc: pre.acc, lights: pre.lights, flakes: main.fl || [], text: titles.slice(0, 2).join('  •  '), solemn: pre.mode === 'solemn' };
  }

  if (!document.getElementById('hb-fx41-css')) {
    const st = document.createElement('style'); st.id = 'hb-fx41-css';
    st.textContent = `
      #hb-day-ribbon,#hfx-ambient,.hfx-tv-overlay{display:none!important}
      /* Dedicated Top Border Bar with Circular Medallion Crest (Zero TV Interference!) */
      #hfx-top-frame{position:relative;z-index:80;width:100%;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif;box-shadow:0 3px 12px rgba(0,0,0,.2)}
      .hfx-top-inner{display:flex;align-items:center;justify-content:center;gap:10px;padding:6px 12px;color:#FFF;cursor:pointer;user-select:none;border-bottom:1.5px solid var(--hfx-acc,#E8BA4E)}
      .hfx-top-inner.solemn{cursor:default}
      .hfx-medallion{width:30px;height:30px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:15px;background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.28),rgba(0,0,0,.35));border:1.8px solid var(--hfx-acc,#E8BA4E);box-shadow:0 0 10px rgba(232,186,78,.45)}
      .hfx-top-txt{font-size:12px;font-weight:800;line-height:1.25;letter-spacing:.2px;text-align:center}
      .hfx-top-sub{display:block;font-size:9.5px;font-weight:600;color:#FEF08A;opacity:.86}
      /* Ultra-delicate micro fairy-wire strictly hugging the border edge */
      .hfx-wire{position:relative;height:10px;width:100%;display:flex;justify-content:space-around;align-items:flex-start;pointer-events:none;background:linear-gradient(180deg,rgba(6,24,56,.18),transparent);overflow:hidden}
      .hfx-wire::before{content:"";position:absolute;top:1px;left:0;right:0;height:1px;background:rgba(232,186,78,.45)}
      @keyframes hfxTwinkle{0%,100%{opacity:.95;transform:scale(1)}50%{opacity:.35;transform:scale(.75)}}
      .hfx-dot{width:4.5px;height:6px;border-radius:50%;margin-top:1.5px;box-shadow:0 0 5px currentColor;animation:hfxTwinkle 2.2s ease-in-out infinite}
      /* Subtle Bottom Footer Festive Trim */
      #hfx-foot-trim{width:100%;position:relative;padding:5px 10px;text-align:center;font-size:10.5px;font-weight:700;letter-spacing:.35px;border-top:1.5px solid var(--hfx-acc,#E8BA4E);font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif}
      /* Sleek Cinematic Golden Silhouette Flight (Once per entry / tap medallion) */
      @keyframes hfxGlide{0%{transform:translate3d(-520px,38px,0) rotate(-3deg) scale(.92);opacity:0}9%{opacity:1}50%{transform:translate3d(32vw,4px,0) rotate(1.5deg) scale(1);opacity:1}90%{opacity:.95}100%{transform:translate3d(114vw,-18px,0) rotate(-2deg) scale(.96);opacity:0}}
      @keyframes hfxFloatUp{0%{transform:translate3d(0,104vh,0) scale(.86);opacity:0}16%{opacity:.9}84%{opacity:.85}100%{transform:translate3d(14px,-16vh,0) scale(1.06);opacity:0}}
      #hfx-flyer{position:fixed;top:9vh;left:0;width:430px;max-width:86vw;z-index:9600;pointer-events:none;animation:hfxGlide 7.8s cubic-bezier(.32,.08,.56,.96) 1 forwards}
      @media print{#hfx-top-frame,#hfx-foot-trim,#hfx-flyer{display:none!important}}
    `;
    document.head.appendChild(st);
  }

  window._HFX = { esc, getFestival };
})();
/* HBAYEF Cinematic Gold-Silhouette Santa Sleigh, Eid Crescent & Festival Trim (Block 2) */
(function () {
  const F = window._HFX; if (!F) return;

  // Sleek Editorial Gold-Silhouette Santa Sleigh + 4 Leaping Reindeer + Stardust Comet Trail
  const SANTA_GOLD_SVG = `<svg viewBox="0 0 560 128" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block">
    <defs>
      <linearGradient id="hfxGoldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#B57F16"/>
        <stop offset="45%" stop-color="#F5D77F"/>
        <stop offset="100%" stop-color="#FFF7D1"/>
      </linearGradient>
      <linearGradient id="hfxTrail" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#F5D77F" stop-opacity="0"/>
        <stop offset="70%" stop-color="#F5D77F" stop-opacity="0.48"/>
        <stop offset="100%" stop-color="#FFF7D1" stop-opacity="0.85"/>
      </linearGradient>
      <filter id="hfxGlow" x="-15%" y="-30%" width="130%" height="160%">
        <feGaussianBlur stdDeviation="2.6" result="b"/>
        <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>
    <!-- Sweeping golden stardust tail -->
    <path d="M0 98 Q85 96 156 80 L156 86 Q88 105 0 104 Z" fill="url(#hfxTrail)"/>
    <g fill="#FFF5C0" opacity="0.9">
      <path d="M36 86 l2 5 l5 2 l-5 2 l-2 5 l-2-5 l-5-2 l5-2 z"/>
      <path d="M78 78 l1.5 4 l4 1.5 l-4 1.5 l-1.5 4 l-1.5-4 l-4-1.5 l4-1.5 z"/>
      <circle cx="56" cy="94" r="1.7"/><circle cx="104" cy="91" r="2.1"/><circle cx="128" cy="79" r="1.5"/>
    </g>
    <g filter="url(#hfxGlow)" fill="url(#hfxGoldGrad)">
      <!-- Ornate Victorian sleigh & runners -->
      <path d="M126 95 C130 104 148 107 166 107 L224 107 C242 107 254 99 258 88" fill="none" stroke="url(#hfxGoldGrad)" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M148 92 L152 106 M216 91 L218 106" stroke="url(#hfxGoldGrad)" stroke-width="3" stroke-linecap="round"/>
      <path d="M129 67 C134 86 146 93 166 93 L220 93 C234 93 243 85 245 73 C246 67 241 64 236 69 C232 73 224 76 212 76 L176 76 C164 76 156 69 152 57 C148 48 135 50 129 67 Z"/>
      <!-- Velvet gift sack & Santa silhouette -->
      <path d="M150 58 C154 38 176 34 185 48 C189 55 186 68 182 74 L160 74 Z" fill="#8B1120" stroke="#F5D77F" stroke-width="1.3"/>
      <path d="M188 73 C188 55 196 47 205 47 C215 47 221 55 220 73 Z"/>
      <circle cx="204" cy="39" r="7.2"/>
      <path d="M196 36 C198 25 212 24 218 33 L223 36 L213 36 Z" fill="#A61426"/>
      <circle cx="224" cy="36" r="2.6" fill="#FFF7D1"/>
      <path d="M198 43 Q207 52 214 43" fill="#FFF7D1"/>
      <path d="M214 54 L234 59" stroke="#F5D77F" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Flowing reins -->
      <path d="M235 59 Q276 62 310 53 Q352 46 392 48 Q440 50 486 44" fill="none" stroke="#F5D77F" stroke-width="1.4" opacity="0.88"/>
      <!-- 4 Sleek Leaping Reindeer in Perspective -->
      <g transform="translate(268,38) scale(0.84)">
        <path d="M10 34 C18 22 36 20 50 26 C57 29 63 23 68 13 C71 8 78 9 79 14 L84 16 C86 18 84 22 79 22 L72 24 C66 36 52 42 36 42 C24 42 15 39 10 34 Z"/>
        <path d="M17 38 L5 52 M24 40 L18 54 M44 39 L56 50 M51 37 L64 46" stroke="url(#hfxGoldGrad)" stroke-width="3.1" stroke-linecap="round"/>
        <path d="M71 11 L68 0 M71 6 L64 3 M74 11 L79 1 M76 6 L83 4" fill="none" stroke="url(#hfxGoldGrad)" stroke-width="1.7" stroke-linecap="round"/>
      </g>
      <g transform="translate(334,26) scale(0.90)">
        <path d="M10 34 C18 22 36 20 50 26 C57 29 63 23 68 13 C71 8 78 9 79 14 L84 16 C86 18 84 22 79 22 L72 24 C66 36 52 42 36 42 C24 42 15 39 10 34 Z"/>
        <path d="M17 38 L4 52 M24 40 L18 55 M44 39 L57 50 M51 37 L66 46" stroke="url(#hfxGoldGrad)" stroke-width="3.1" stroke-linecap="round"/>
        <path d="M71 11 L67 -1 M70 6 L63 2 M74 11 L79 0 M76 6 L84 3" fill="none" stroke="url(#hfxGoldGrad)" stroke-width="1.7" stroke-linecap="round"/>
      </g>
      <g transform="translate(404,31) scale(0.95)">
        <path d="M10 34 C18 22 36 20 50 26 C57 29 63 23 68 13 C71 8 78 9 79 14 L84 16 C86 18 84 22 79 22 L72 24 C66 36 52 42 36 42 C24 42 15 39 10 34 Z"/>
        <path d="M17 38 L3 53 M24 40 L17 55 M44 39 L58 51 M51 37 L66 45" stroke="url(#hfxGoldGrad)" stroke-width="3.1" stroke-linecap="round"/>
        <path d="M71 11 L67 -1 M70 6 L63 2 M74 11 L80 0 M76 6 L85 3" fill="none" stroke="url(#hfxGoldGrad)" stroke-width="1.7" stroke-linecap="round"/>
      </g>
      <g transform="translate(472,18)">
        <path d="M10 34 C18 22 36 20 50 26 C57 29 63 23 68 13 C71 8 78 9 79 14 L84 16 C86 18 84 22 79 22 L72 24 C66 36 52 42 36 42 C24 42 15 39 10 34 Z"/>
        <path d="M17 38 L3 54 M24 40 L17 56 M44 39 L58 52 M51 37 L67 45" stroke="url(#hfxGoldGrad)" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M71 11 L66 -2 M70 6 L62 1 M74 11 L80 -1 M76 6 L85 2" fill="none" stroke="url(#hfxGoldGrad)" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="85" cy="18" r="2.9" fill="#EF4444"/><circle cx="85" cy="18" r="6" fill="rgba(239,68,68,.35)"/>
      </g>
    </g>
  </svg>`;

  const EID_GOLD_SVG = `<svg viewBox="0 0 220 90" xmlns="http://www.w3.org/2000/svg" style="width:200px;height:auto;display:block;filter:drop-shadow(0 0 12px rgba(245,215,127,.75))">
    <path d="M76 12 A32 32 0 1 0 104 66 A25 25 0 1 1 76 12 Z" fill="#F5D77F"/>
    <path d="M118 26 l3 8 l8 3 l-8 3 l-3 8 l-3-8 l-8-3 l8-3 z" fill="#FFF7D1"/>
    <text x="142" y="58" font-size="28">🏮</text>
  </svg>`;

  function makeWire(colors, count = 20) {
    const w = document.createElement('div'); w.className = 'hfx-wire';
    w.innerHTML = Array.from({ length: count }, (_, i) => {
      const c = colors[i % colors.length];
      return `<span class="hfx-dot" style="background:${c};color:${c};animation-delay:${(i * 0.21).toFixed(2)}s"></span>`;
    }).join('');
    return w;
  }

  F.playFlyer = function (force = false) {
    const fest = F.getFestival(); if (!fest || fest.solemn) return;
    const sk = `hfx_v41_fly_${fest.key}_${new Date().toISOString().slice(0, 10)}`;
    if (!force && sessionStorage.getItem(sk)) return;
    sessionStorage.setItem(sk, '1');
    document.getElementById('hfx-flyer')?.remove();

    if (fest.mode === 'santa' || fest.mode === 'eid') {
      const f = document.createElement('div'); f.id = 'hfx-flyer';
      f.innerHTML = fest.mode === 'santa' ? SANTA_GOLD_SVG : EID_GOLD_SVG;
      document.body.appendChild(f);
      setTimeout(() => f.remove(), 8100);
    } else {
      const wrap = document.createElement('div'); wrap.id = 'hfx-flyer';
      wrap.style.cssText = 'position:fixed;inset:0;width:auto;max-width:none;animation:none;pointer-events:none;z-index:9600;overflow:hidden';
      const syms = fest.mode === 'fanush' ? ['🏮','🪷','✨'] : (fest.mode === 'diya' ? ['🪔','🌺','✨'] : (fest.flakes.length ? fest.flakes : ['✨','🌸']));
      wrap.innerHTML = Array.from({ length: 10 }, (_, i) =>
        `<span style="position:absolute;bottom:-30px;left:${8 + (i * 9) % 84}%;font-size:${20 + (i % 3) * 6}px;animation:hfxFloatUp ${(4.8 + (i % 3) * 0.9).toFixed(1)}s ease-out ${(i * 0.28).toFixed(2)}s 1 forwards">${syms[i % syms.length]}</span>`
      ).join('');
      document.body.appendChild(wrap);
      setTimeout(() => wrap.remove(), 7500);
    }
  };

  F.mountDecor = function () {
    const fest = F.getFestival(); if (!fest) return;
    // Ensure TV stage stays 100% clean (remove any old overlay if cached)
    document.querySelectorAll('.hfx-tv-overlay').forEach(el => el.remove());
    document.getElementById('hfx-ambient')?.remove();
    document.getElementById('hb-day-ribbon')?.remove();

    // 1. Dedicated Top Border Bar + Circular Festival Medallion
    if (!document.getElementById('hfx-top-frame')) {
      const frame = document.createElement('div');
      frame.id = 'hfx-top-frame'; frame.className = 'hb-dark-keep';
      frame.style.setProperty('--hfx-acc', fest.acc);
      frame.innerHTML = `<div class="hfx-top-inner ${fest.solemn ? 'solemn' : ''}" style="background:${fest.grad}">
        <span class="hfx-medallion" title="${fest.solemn ? '' : 'উৎসবের অ্যানিমেশন দেখতে ট্যাপ করুন'}">${fest.icon}</span>
        <div class="hfx-top-txt">${F.esc(fest.text)}${fest.solemn ? '' : '<span class="hfx-top-sub">মেডালিয়নে ট্যাপ করলে উৎসবের শুভেচ্ছা উড়ে যাবে</span>'}</div>
      </div>`;
      if (!fest.solemn) frame.querySelector('.hfx-top-inner').onclick = () => F.playFlyer(true);
      if (fest.lights?.length) frame.appendChild(makeWire(fest.lights, 24));
      document.body.insertBefore(frame, document.body.firstChild);
    }

    // 2. Subtle Bottom Footer Trim (Light & Classy)
    if (!document.getElementById('hfx-foot-trim')) {
      const ft = document.querySelector('footer');
      const trim = document.createElement('div');
      trim.id = 'hfx-foot-trim'; trim.className = 'hb-dark-keep';
      trim.style.setProperty('--hfx-acc', fest.acc);
      trim.style.cssText += `background:${fest.grad};color:${fest.solemn ? '#CBD5E1' : '#FEF08A'}`;
      trim.innerHTML = `${fest.icon}  ${F.esc(fest.text)}  ${fest.icon}`;
      if (fest.lights?.length) trim.prepend(makeWire(fest.lights, 22));
      if (ft && ft.parentNode) ft.parentNode.insertBefore(trim, ft);
      else document.body.appendChild(trim);
    }
  };
})();
/* HBAYEF Festival Engine — Safe Boot (Zero Click Hijack on Member/Admin/TV, Block 3) */
(function () {
  const F = window._HFX; if (!F) return;
  function start() {
    F.mountDecor();
    F.playFlyer(false);
    setTimeout(F.mountDecor, 1200);
  }
  if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', () => setTimeout(start, 200));
  else setTimeout(start, 200);
})();
