/* HBAYEF Complete 56-Event Festival Calendar (2026–2027 BD + All 4 Religions) + Safe Member Quiz/DP Fix (hb-festival-fix.js v1 — Block 1) */
(function () {
  if (window.__HB_FX_V1) return;
  window.__HB_FX_V1 = true;

  const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
  const bn = s => String(s ?? '').replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  const stripBg = (u, t = 228) => (u && typeof window.hbStripWhiteBg === 'function') ? window.hbStripWhiteBg(u, t) : Promise.resolve(u || '');

  // Quick presets by mood (joy, fanush, eid, diya, spring, love, national, solemn)
  const P = {
    xmas:     { mode:'santa',  icon:'🎄', bulbs:['#EF4444','#FACC15','#22C55E','#38BDF8'], flakes:['❄','✦','·'], border:'#B91C1C', tint:'linear-gradient(125deg,rgba(127,29,29,.42),rgba(6,24,56,.44),rgba(0,106,78,.36))' },
    eid:      { mode:'eid',    icon:'🌙', bulbs:['#FACC15','#10B981','#FFFFFF','#38BDF8'], flakes:['✦','✨','·'], border:'#006A4E', tint:'linear-gradient(125deg,rgba(0,106,78,.42),rgba(6,24,56,.48))' },
    fanush:   { mode:'fanush', icon:'🏮', bulbs:['#FACC15','#FB923C','#FDE047','#FFFFFF'], flakes:['🏮','🪷','✦'], border:'#D4AF37', tint:'linear-gradient(125deg,rgba(6,24,56,.54),rgba(180,83,9,.36))' },
    diya:     { mode:'diya',   icon:'🪔', bulbs:['#F97316','#FACC15','#EF4444','#FFFFFF'], flakes:['🪔','🌺','✦'], border:'#EA580C', tint:'linear-gradient(125deg,rgba(154,52,18,.40),rgba(6,24,56,.38))' },
    love:     { mode:'rise',   icon:'❤️', bulbs:['#F43F5E','#FACC15','#FB7185','#FFFFFF'], flakes:['❤','🌹','✨'], border:'#E11D48', tint:'linear-gradient(125deg,rgba(159,18,57,.38),rgba(6,24,56,.30))' },
    spring:   { mode:'rise',   icon:'🌺', bulbs:['#FACC15','#EF4444','#F97316','#22C55E'], flakes:['🌺','🌼','🪁'], border:'#DC2626', tint:'linear-gradient(125deg,rgba(185,28,28,.34),rgba(202,138,4,.30))' },
    national: { mode:'rise',   icon:'🇧🇩', bulbs:['#006A4E','#EF4444','#FACC15','#006A4E'], flakes:['🌺','✦','·'], border:'#006A4E', tint:'linear-gradient(125deg,rgba(0,106,78,.42),rgba(185,28,28,.30))' },
    joy:      { mode:'rise',   icon:'✨', bulbs:['#FACC15','#38BDF8','#22C55E','#FFFFFF'], flakes:['✨','🎉','✦'], border:'#00388C', tint:'linear-gradient(125deg,rgba(6,24,56,.42),rgba(0,56,140,.35))' },
    solemn:   { mode:'solemn', icon:'🕯️', bulbs:[], flakes:['🕯️','🌺','·'], border:'#334155', tint:'linear-gradient(125deg,rgba(15,23,42,.62),rgba(51,65,85,.46))' }
  };

  // All 29 Fixed / Annual Observances (Month, Day, DaysBefore, DaysAfter, Preset, Title)
  const FIXED_DAYS = [
    { m:1,  d:1,  b:1, a:1, p:'joy',      k:'newyear',  t:'শুভ ইংরেজি নববর্ষ — Happy New Year', tv:'✨ Happy New Year' },
    { m:1,  d:24, b:0, a:0, p:'joy',      k:'edu_day',  t:'আন্তর্জাতিক শিক্ষা দিবস — সবার জন্য মানসম্মত শিক্ষা', tv:'📚 International Day of Education' },
    { m:2,  d:9,  b:0, a:0, p:'love',     k:'choc',     t:'শুভ চকলেট ডে — Happy Chocolate Day', tv:'🍫 Happy Chocolate Day', fl:['🍫','✨','💛'] },
    { m:2,  d:10, b:0, a:0, p:'love',     k:'teddy',    t:'শুভ টেডি ডে — Happy Teddy Day', tv:'🧸 Happy Teddy Day', fl:['🧸','💛','✨'] },
    { m:2,  d:13, b:1, a:0, p:'spring',   k:'falgun',   t:'পহেলা ফাল্গুন — বসন্ত উৎসবের শুভেচ্ছা', tv:'🌼 পহেলা ফাল্গুন / বসন্ত উৎসব' },
    { m:2,  d:14, b:1, a:0, p:'love',     k:'val',      t:'শুভ ভালোবাসা দিবস — Happy Valentine\'s Day', tv:'❤️ Valentine\'s Day' },
    { m:2,  d:21, b:2, a:0, p:'solemn',   k:'ekushey',  t:'অমর একুশে — শহীদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস', tv:'🕊️ অমর একুশে ফেব্রুয়ারি', fl:['অ','আ','ক','খ','🌺'] },
    { m:3,  d:8,  b:0, a:0, p:'love',     k:'women',    t:'আন্তর্জাতিক নারী দিবস — শ্রদ্ধা ও সমতার প্রত্যয়', tv:'💐 আন্তর্জাতিক নারী দিবস', fl:['🌸','💐','✨'] },
    { m:3,  d:17, b:0, a:0, p:'joy',      k:'children', t:'জাতীয় শিশু দিবস — শিশুদের সুন্দর ভবিষ্যৎ', tv:'🎈 জাতীয় শিশু দিবস', fl:['🎈','✨','⭐'] },
    { m:3,  d:25, b:0, a:0, p:'solemn',   k:'genocide', t:'২৫ মার্চ — গণহত্যা দিবস (বিনম্র শ্রদ্ধাঞ্জলি)', tv:'🕯️ গণহত্যা দিবস' },
    { m:3,  d:26, b:2, a:0, p:'national', k:'indep',    t:'২৬ মার্চ — মহান স্বাধীনতা ও জাতীয় দিবস', tv:'🇧🇩 মহান স্বাধীনতা দিবস' },
    { m:4,  d:14, b:2, a:1, p:'spring',   k:'boishakh', t:'পহেলা বৈশাখ — শুভ বাংলা নববর্ষ', tv:'🌺 শুভ বাংলা নববর্ষ' },
    { m:4,  d:23, b:0, a:0, p:'joy',      k:'book',     t:'বিশ্ব বই দিবস — বই হোক নিত্যদিনের সঙ্গী', tv:'📖 বিশ্ব বই দিবস', fl:['📚','✨','✒️'] },
    { m:5,  d:1,  b:0, a:0, p:'national', k:'mayday',   t:'মহান মে দিবস — শ্রমজীবী মানুষের প্রতি সম্মান', tv:'✊ মহান মে দিবস' },
    { m:5,  d:9,  b:0, a:0, p:'spring',   k:'rabindra', t:'রবীন্দ্রজয়ন্তী ও বিশ্ব মা দিবস — শ্রদ্ধা ও ভালোবাসা', tv:'💐 রবীন্দ্রজয়ন্তী ও মা দিবস', fl:['💐','🌸','✨'] },
    { m:5,  d:25, b:0, a:0, p:'spring',   k:'nazrul',   t:'জাতীয় কবি কাজী নজরুল ইসলামের জন্মবার্ষিকী', tv:'✒️ বিদ্রোহী কবি নজরুল জয়ন্তী' },
    { m:6,  d:5,  b:1, a:0, p:'national', k:'env',      t:'বিশ্ব পরিবেশ দিবস — গাছ লাগান, পরিবেশ বাঁচান', tv:'🌱 বিশ্ব পরিবেশ দিবস', fl:['🌱','🍃','🌿'] },
    { m:6,  d:14, b:1, a:0, p:'love',     k:'blood',    t:'বিশ্ব রক্তদাতা দিবস — রক্তদান, জীবনদান', tv:'🩸 বিশ্ব রক্তদাতা দিবস', fl:['🩸','❤️','✨'] },
    { m:6,  d:20, b:0, a:0, p:'joy',      k:'father',   t:'বিশ্ব বাবা দিবস — Happy Father\'s Day', tv:'💙 Happy Father\'s Day' },
    { m:7,  d:25, b:0, a:0, p:'joy',      k:'parents',  t:'বিশ্ব পিতামাতা দিবস — Happy Parents\' Day', tv:'💖 Happy Parents\' Day' },
    { m:7,  d:30, b:0, a:0, p:'love',     k:'ifriend',  t:'আন্তর্জাতিক বন্ধুত্ব দিবস', tv:'🤝 আন্তর্জাতিক বন্ধুত্ব দিবস' },
    { m:8,  d:1,  b:0, a:0, p:'joy',      k:'friend',   t:'বন্ধুত্ব দিবস — Happy Friendship Day', tv:'💛 Happy Friendship Day' },
    { m:8,  d:5,  b:1, a:0, p:'national', k:'july',     t:'৫ আগস্ট — জুলাই গণ-অভ্যুত্থান দিবস', tv:'🇧🇩 জুলাই গণ-অভ্যুত্থান দিবস' },
    { m:8,  d:12, b:1, a:0, p:'joy',      k:'iyouth',   t:'আন্তর্জাতিক যুব দিবস — তারুণ্যের জয়গান', tv:'🚀 আন্তর্জাতিক যুব দিবস', fl:['🌟','🎈','✨'] },
    { m:10, d:5,  b:0, a:0, p:'joy',      k:'teacher',  t:'বিশ্ব শিক্ষক দিবস — সকল শিক্ষকের প্রতি শ্রদ্ধা', tv:'🎓 বিশ্ব শিক্ষক দিবস', fl:['📚','🌸','✨'] },
    { m:11, d:1,  b:0, a:0, p:'national', k:'nyouth',   t:'জাতীয় যুব দিবস — দক্ষ তরুণ, সমৃদ্ধ দেশ', tv:'🌟 জাতীয় যুব দিবস' },
    { m:12, d:5,  b:0, a:0, p:'national', k:'vol',      t:'আন্তর্জাতিক স্বেচ্ছাসেবক দিবস', tv:'🤝 আন্তর্জাতিক স্বেচ্ছাসেবক দিবস' },
    { m:12, d:14, b:0, a:0, p:'solemn',   k:'intel',    t:'১৪ ডিসেম্বর — শহীদ বুদ্ধিজীবী দিবস (বিনম্র শ্রদ্ধা)', tv:'🕯️ শহীদ বুদ্ধিজীবী দিবস' },
    { m:12, d:16, b:2, a:0, p:'national', k:'victory',  t:'১৬ ডিসেম্বর — মহান বিজয় দিবস', tv:'🇧🇩 মহান বিজয় দিবস' },
    { m:12, d:25, b:3, a:2, p:'xmas',     k:'xmas',     t:'শুভ বড়দিন — শান্তি, ভালোবাসা ও সম্প্রীতির শুভেচ্ছা', tv:'🎄 Merry Christmas • শুভ বড়দিন' }
  ];

  // Movable Religious Festivals (2027 tentative panjika/moon-sighting dates — editable anytime!)
  const MOVABLE_DATES = [
    // ইসলাম ধর্ম (১২টি — চাঁদ দেখার ওপর নির্ভরশীল ±১ দিন)
    { s:'2027-01-06', b:1, a:0, p:'eid',    k:'meraj',   t:'পবিত্র শবে মেরাজ (সম্ভাব্য)', tv:'🌙 পবিত্র শবে মেরাজ' },
    { s:'2027-01-24', b:1, a:0, p:'eid',    k:'barat',   t:'পবিত্র শবে বরাত (সম্ভাব্য)', tv:'🌙 পবিত্র শবে বরাত' },
    { s:'2027-02-08', e:'2027-03-09', p:'eid', k:'ramadan', t:'পবিত্র রমজানুল মোবারক (সম্ভাব্য)', tv:'🌙 পবিত্র রমজান মাস', range:true },
    { s:'2027-03-05', b:0, a:0, p:'eid',    k:'juma',    t:'পবিত্র জুমাতুল বিদা (সম্ভাব্য)', tv:'🕌 পবিত্র জুমাতুল বিদা' },
    { s:'2027-03-06', b:0, a:0, p:'eid',    k:'qadr',    t:'পবিত্র শবে কদর (সম্ভাব্য)', tv:'🌙 পবিত্র শবে কদর' },
    { s:'2027-03-10', b:2, a:2, p:'eid',    k:'eidfitr', t:'পবিত্র ঈদুল ফিতর — ঈদ মোবারক (সম্ভাব্য)', tv:'🌙 Eid-ul-Fitr • ঈদ মোবারক' },
    { s:'2027-05-14', b:0, a:0, p:'eid',    k:'hajj',    t:'পবিত্র হজ পালনের দিনসমূহ (সম্ভাব্য)', tv:'🕋 পবিত্র হজ' },
    { s:'2027-05-15', b:0, a:0, p:'eid',    k:'arafah',  t:'পবিত্র আরাফাতের দিন (সম্ভাব্য)', tv:'🕋 আরাফাতের দিন' },
    { s:'2027-05-16', b:2, a:2, p:'eid',    k:'eidazha', t:'পবিত্র ঈদুল আজহা — ঈদ মোবারক (সম্ভাব্য)', tv:'🌙 Eid-ul-Adha • ঈদ মোবারক' },
    { s:'2027-06-06', b:1, a:0, p:'eid',    k:'hijri',   t:'হিজরি নববর্ষ — শুভ নববর্ষ (সম্ভাব্য)', tv:'🌙 হিজরি নববর্ষ' },
    { s:'2027-06-15', b:0, a:0, p:'solemn', k:'ashura',  t:'পবিত্র আশুরা — শ্রদ্ধা ও আত্মশুদ্ধির দিন (সম্ভাব্য)', tv:'🕯️ পবিত্র আশুরা' },
    { s:'2027-08-15', b:1, a:0, p:'eid',    k:'milad',   t:'পবিত্র ঈদে মিলাদুন্নবী (সা.) (সম্ভাব্য)', tv:'🌙 ঈদে মিলাদুন্নবী (সা.)' },
    // বৌদ্ধ ধর্ম (৪টি পূর্ণিমা — পঞ্জিকা অনুযায়ী ±১ দিন)
    { s:'2027-05-20', b:2, a:1, p:'fanush', k:'vaishakh',  t:'শুভ বুদ্ধ পূর্ণিমা (বৈশাখী পূর্ণিমা) — মৈত্রী ও শান্তি (সম্ভাব্য)', tv:'🪷 শুভ বৈশাখী / বুদ্ধ পূর্ণিমা' },
    { s:'2027-07-18', b:1, a:0, p:'fanush', k:'ashadhi',   t:'শুভ আষাঢ়ী পূর্ণিমা — বর্ষাবাস ও শান্তির বার্তা (সম্ভাব্য)', tv:'🏮 শুভ আষাঢ়ী পূর্ণিমা' },
    { s:'2027-09-15', b:1, a:0, p:'fanush', k:'madhu',     t:'শুভ মধু পূর্ণিমা — দান ও সম্প্রীতির উৎসব (সম্ভাব্য)', tv:'🏮 শুভ মধু পূর্ণিমা' },
    { s:'2027-10-15', b:2, a:1, p:'fanush', k:'proborona', t:'শুভ প্রবারণা পূর্ণিমা — আকাশে শান্তির ফানুস (সম্ভাব্য)', tv:'🏮 শুভ প্রবারণা পূর্ণিমা' },
    // হিন্দু ধর্ম (৭টি — পঞ্জিকা অনুযায়ী ±১ দিন)
    { s:'2027-02-11', b:1, a:0, p:'diya',   k:'saraswati', t:'শুভ সরস্বতী পূজা — বিদ্যার আশীর্বাদ (সম্ভাব্য)', tv:'🪷 শুভ সরস্বতী পূজা' },
    { s:'2027-03-22', b:1, a:0, p:'spring', k:'dol',       t:'শুভ দোলযাত্রা ও রঙের উৎসব (সম্ভাব্য)', tv:'🎨 শুভ দোলযাত্রা', fl:['🌸','✨','💛','❤️'] },
    { s:'2027-07-05', b:1, a:0, p:'diya',   k:'rath',      t:'শুভ রথযাত্রা — আনন্দ ও সম্প্রীতি (সম্ভাব্য)', tv:'🪔 শুভ রথযাত্রা' },
    { s:'2027-08-17', b:0, a:0, p:'diya',   k:'rakhi',     t:'শুভ রাখিবন্ধন — ভ্রাতৃত্বের বন্ধন (সম্ভাব্য)', tv:'🎀 শুভ রাখিবন্ধন' },
    { s:'2027-08-25', b:1, a:0, p:'diya',   k:'janmasht',  t:'শুভ জন্মাষ্টমী — ধর্ম ও শান্তির বার্তা (সম্ভাব্য)', tv:'🪷 শুভ জন্মাষ্টমী' },
    { s:'2027-10-06', e:'2027-10-10', p:'diya', k:'durga', t:'শারদীয় দুর্গোৎসব — শুভ বিজয়া (সম্ভাব্য)', tv:'🪔 শারদীয় দুর্গোৎসব' },
    { s:'2027-10-29', b:1, a:1, p:'diya',   k:'diwali',    t:'শুভ দীপাবলি ও আলোর উৎসব (সম্ভাব্য)', tv:'🪔 শুভ দীপাবলি' },
    // খ্রিষ্টান ধর্ম (বড়দিন FIXED_DAYS-এ; বাকি ৩টি ২০২৭-এর নির্ভুল ইস্টার গণনা অনুযায়ী)
    { s:'2027-03-21', b:0, a:0, p:'joy',    k:'palm',      t:'পাম সানডে — Palm Sunday', tv:'🌿 Palm Sunday' },
    { s:'2027-03-26', b:0, a:0, p:'solemn', k:'gfriday',   t:'গুড ফ্রাইডে — Good Friday', tv:'🕯️ Good Friday' },
    { s:'2027-03-28', b:1, a:0, p:'joy',    k:'easter',    t:'শুভ ইস্টার সানডে — Happy Easter', tv:'✨ Happy Easter Sunday' }
  ];

  function getFestival() {
    const now = new Date(), y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate();
    const tMs = new Date(y, m - 1, d).getTime();
    const dMs = str => { const [Y, M, D] = str.split('-').map(Number); return new Date(Y, M - 1, D).getTime(); };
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
    const sameDayTitles = [...new Set(hits.filter(h => !h.range || h === main).map(h => h.t))];
    return {
      key: main.k, mode: pre.mode, icon: pre.icon, bulbs: pre.bulbs,
      flakes: main.fl || pre.flakes, border: pre.border, tint: pre.tint,
      ribbon: `${pre.icon} ${sameDayTitles.slice(0, 2).join('  •  ')}${pre.mode === 'solemn' ? '' : '  (আবার দেখতে ট্যাপ করুন)'}`,
      tvTag: main.tv || `${pre.icon}${main.t}`,
      solemn: pre.mode === 'solemn'
    };
  }

  const DP_THEMES = {
    crimson:  { name:'Crimson',  c1:'#7A0D1E', c2:'#32020B', nameCol:'#6B0A19', acc:'#F5DC7B' },
    navy:     { name:'Navy',     c1:'#0D367D', c2:'#04122B', nameCol:'#061838', acc:'#F5DC7B' },
    emerald:  { name:'Emerald',  c1:'#007A59', c2:'#022C21', nameCol:'#005740', acc:'#D4AF37' },
    charcoal: { name:'Charcoal', c1:'#33302A', c2:'#11141B', nameCol:'#1E293B', acc:'#F5DC7B' }
  };

  if (!document.getElementById('hb-fx1-css')) {
    const st = document.createElement('style'); st.id = 'hb-fx1-css';
    st.textContent = `
      .hfx-hidden{display:none!important}
      .hfx-tab-on{background:#4FA300!important;color:#FFFFFF!important;border-color:#4FA300!important}
      .hfx-orig-dim{background:#1E4E9C!important;color:#FFFFFF!important;border-color:#1E4E9C!important}
      #hfx-ribbon{position:relative;z-index:80;background:linear-gradient(90deg,#7F1D1D,#006A4E,#7F1D1D);color:#FEF08A;text-align:center;padding:5px 10px;font-size:11.5px;font-weight:800;font-family:'Hind Siliguri',sans-serif;border-bottom:1.5px solid #D4AF37;cursor:pointer;user-select:none}
      #hfx-ribbon.solemn{background:linear-gradient(90deg,#0F172A,#334155,#0F172A);color:#F1F5F9;border-bottom-color:#94A3B8;cursor:default}
      #hb-day-ribbon{display:none!important}
      .hfx-garland{position:relative;width:100%;height:17px;pointer-events:none;overflow:hidden;display:flex;justify-content:space-around;align-items:flex-start;z-index:42}
      .hfx-garland::before{content:"";position:absolute;top:2px;left:0;right:0;height:2px;background:rgba(212,175,55,.55)}
      @keyframes hfxBlink{0%,100%{opacity:1;transform:scale(1.06)}50%{opacity:.45;transform:scale(.88)}}
      .hfx-bulb{width:8px;height:11px;border-radius:50% 50% 60% 60%;margin-top:3px;box-shadow:0 0 8px currentColor;animation:hfxBlink 1.8s ease-in-out infinite}
      @keyframes hfxFlyLR{0%{transform:translate3d(-340px,42px,0) rotate(-4deg);opacity:0}8%{opacity:1}50%{transform:translate3d(42vw,8px,0) rotate(2deg);opacity:1}92%{opacity:1}100%{transform:translate3d(115vw,-14px,0) rotate(-3deg);opacity:0}}
      @keyframes hfxRise{0%{transform:translate3d(0,104vh,0) scale(.85);opacity:0}15%{opacity:.95}85%{opacity:.9}100%{transform:translate3d(18px,-18vh,0) scale(1.08);opacity:0}}
      @keyframes hfxSnow{0%{transform:translate3d(0,-16px,0)}100%{transform:translate3d(var(--dx,18px),102vh,0)}}
      @keyframes hfxTvFly{0%{transform:translate3d(-150px,10px,0);opacity:0}12%{opacity:.95}88%{opacity:.95}100%{transform:translate3d(1100px,-4px,0);opacity:0}}
      #hfx-flyer{position:fixed;top:14vh;left:0;width:270px;max-width:74vw;z-index:9600;pointer-events:none;animation:hfxFlyLR 7.2s cubic-bezier(.32,.08,.58,.96) 1 forwards}
      #hfx-ambient{position:fixed;inset:0;pointer-events:none;z-index:30;overflow:hidden}
      .hfx-flake{position:absolute;top:-20px;color:#FFF;opacity:.55;text-shadow:0 0 4px rgba(255,255,255,.6);animation:hfxSnow var(--dur,11s) linear var(--del,0s) infinite}
      .hfx-tv-overlay{position:absolute;inset:0;z-index:5;pointer-events:none;overflow:hidden}
      .hfx-tv-tint{position:absolute;inset:0}
      .hfx-tv-mini-santa{position:absolute;top:24px;left:0;width:116px;z-index:5;animation:hfxTvFly 16s linear infinite}
      .hfx-tv-tag{position:absolute;left:10px;bottom:10px;background:rgba(6,24,56,.82);border:1.5px solid #F5DC7B;color:#FEF08A!important;padding:4px 10px;border-radius:99px;font-size:11px;font-weight:800;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif}
      .hfx-tv-corner{position:absolute;bottom:3px;right:9px;font-size:26px;filter:drop-shadow(0 2px 6px rgba(0,0,0,.7))}
      .hb-tv-screen .hb-tv-wm img{filter:drop-shadow(0 0 4px rgba(255,255,255,.98)) drop-shadow(0 2px 9px rgba(0,0,0,.95))!important}
      .hb-tv-layer img{filter:brightness(.93) contrast(1.05)}
      #hfx-dp-panel{margin-top:12px}
      .hfx-card{background:#FFF;border:1.5px solid #CBD8E6;border-top:4px solid #006A4E;border-radius:14px;padding:13px;color:#0F172A;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif}
      .hfx-head{background:linear-gradient(90deg,#061838,#00388C 55%,#006A4E);color:#FFF;padding:9px 12px;border-radius:9px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px}
      .hfx-prev{width:100%;max-width:340px;aspect-ratio:1/1;margin:8px auto 11px;border-radius:10px;border:1.5px solid #CBD5E1;box-shadow:0 8px 22px rgba(6,24,56,.16);display:block;background:#FFF}
      .hfx-g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.hfx-lbl{display:block;font-size:11px;font-weight:800;color:#334155;margin:8px 0 3px}
      .hfx-inp{width:100%;box-sizing:border-box;padding:8px 9px;border-radius:8px;border:1.5px solid #94A3B8;background:#F8FAFC;color:#061838;font-size:12px;font-weight:700}
      .hfx-ths{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:5px}
      .hfx-th{padding:7px 4px;border-radius:8px;border:2px solid #CBD5E1;color:#FFF!important;font-size:10.5px;font-weight:800;cursor:pointer;text-align:center}.hfx-th.on{border-color:#D4AF37;box-shadow:0 0 0 2px #061838}
      .hfx-btn{width:100%;padding:10px;border:none;border-radius:9px;background:#006A4E;color:#FFF!important;font-size:13px;font-weight:800;cursor:pointer;margin-top:9px}
      .hfx-btn.navy{background:#061838}.hfx-btn.ghost{background:#E2E8F0;color:#061838!important}
      @media print{#hfx-ribbon,#hfx-flyer,#hfx-ambient,.hfx-garland,.hfx-tv-overlay{display:none!important}}
    `;
    document.head.appendChild(st);
  }

  window._HFX = { esc, bn, stripBg, getFestival, DP_THEMES };
})();
/* HBAYEF Festival Animations & Safe All-Panel/TV Decorator (Block 2) */
(function () {
  const F = window._HFX; if (!F) return;

  const SANTA_SVG = `<svg viewBox="0 0 320 96" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;filter:drop-shadow(0 4px 12px rgba(250,204,21,.65))">
    <path d="M18 68 Q62 76 112 64" stroke="#F5DC7B" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M22 44 L98 44 Q112 44 114 60 L26 60 Z" fill="#B91C1C" stroke="#F5DC7B" stroke-width="2.2"/>
    <rect x="30" y="28" width="26" height="22" rx="9" fill="#92400E" stroke="#F5DC7B" stroke-width="1.5"/>
    <circle cx="72" cy="30" r="10" fill="#B91C1C"/><circle cx="72" cy="18" r="8" fill="#FDE68A"/>
    <path d="M63 14 Q72 2 83 12 L86 17 L64 17 Z" fill="#DC2626"/><circle cx="87" cy="17" r="3" fill="#FFF"/>
    <path d="M66 22 Q72 30 79 22" fill="#FFF"/><path d="M114 48 L186 44 M186 44 L244 40" stroke="#F5DC7B" stroke-width="1.6" stroke-dasharray="3 2" fill="none"/>
    <g transform="translate(152,18)"><ellipse cx="32" cy="36" rx="18" ry="10" fill="#78350F"/><circle cx="48" cy="24" r="6" fill="#78350F"/><path d="M46 18 L42 6 M48 18 L54 7" stroke="#F5DC7B" stroke-width="2" fill="none"/><path d="M20 44 L16 58 M28 45 L30 58 M42 44 L48 56 M46 42 L54 52" stroke="#78350F" stroke-width="3" stroke-linecap="round"/></g>
    <g transform="translate(222,12)"><ellipse cx="34" cy="36" rx="19" ry="10" fill="#92400E"/><circle cx="51" cy="24" r="6.5" fill="#92400E"/><path d="M49 18 L44 5 M52 18 L58 6" stroke="#FDE047" stroke-width="2.1" fill="none"/><path d="M21 44 L15 58 M31 45 L33 58 M44 44 L51 56 M48 42 L58 51" stroke="#92400E" stroke-width="3" stroke-linecap="round"/><circle cx="58" cy="24" r="3.4" fill="#EF4444"/></g>
    <text x="6" y="42" font-size="14" fill="#FEF08A">✨</text>
  </svg>`;

  const EID_SVG = `<svg viewBox="0 0 180 80" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;display:block;filter:drop-shadow(0 0 12px rgba(250,204,21,.75))">
    <path d="M52 14 A26 26 0 1 0 74 58 A20 20 0 1 1 52 14 Z" fill="#FACC15"/><text x="86" y="34" font-size="22" fill="#FEF08A">✦</text><text x="116" y="54" font-size="28">🏮</text><text x="14" y="46" font-size="16" fill="#D1FAE5">✨</text>
  </svg>`;

  function makeGarland(bulbs, count = 20) {
    const el = document.createElement('div');
    el.className = 'hfx-garland';
    el.innerHTML = Array.from({ length: count }, (_, i) => {
      const c = bulbs[i % bulbs.length];
      return `<span class="hfx-bulb" style="background:${c};color:${c};animation-delay:${(i * 0.16).toFixed(2)}s"></span>`;
    }).join('');
    return el;
  }

  F.playFlyer = function (force = false) {
    const fest = F.getFestival(); if (!fest || fest.solemn) return;
    const sk = `hfx_fly_${fest.key}_${new Date().toISOString().slice(0, 10)}`;
    if (!force && sessionStorage.getItem(sk)) return;
    sessionStorage.setItem(sk, '1');
    document.getElementById('hfx-flyer')?.remove();

    if (fest.mode === 'santa' || fest.mode === 'eid') {
      const f = document.createElement('div'); f.id = 'hfx-flyer';
      f.innerHTML = fest.mode === 'santa' ? SANTA_SVG : EID_SVG;
      document.body.appendChild(f);
      setTimeout(() => f.remove(), 7500);
    } else {
      const wrap = document.createElement('div');
      wrap.id = 'hfx-flyer';
      wrap.style.cssText = 'position:fixed;inset:0;width:auto;max-width:none;animation:none;pointer-events:none;z-index:9600;overflow:hidden';
      const syms = fest.mode === 'fanush' ? ['🏮','🏮','🪷','✨'] : (fest.mode === 'diya' ? ['🪔','🌺','✨'] : (fest.flakes || ['✨','🎉']));
      wrap.innerHTML = Array.from({ length: 14 }, (_, i) =>
        `<span style="position:absolute;bottom:-30px;left:${6 + (i * 7) % 88}%;font-size:${22 + (i % 3) * 8}px;animation:hfxRise ${(4.2 + (i % 4) * 0.7).toFixed(1)}s ease-out ${(i * 0.22).toFixed(2)}s 1 forwards">${syms[i % syms.length]}</span>`
      ).join('');
      document.body.appendChild(wrap);
      setTimeout(() => wrap.remove(), 7200);
    }
  };

  F.mountDecor = function () {
    const fest = F.getFestival(); if (!fest) return;

    if (!document.getElementById('hfx-ribbon')) {
      const rb = document.createElement('div');
      rb.id = 'hfx-ribbon'; rb.className = 'hb-dark-keep' + (fest.solemn ? ' solemn' : '');
      rb.textContent = fest.ribbon;
      if (!fest.solemn) rb.onclick = () => F.playFlyer(true);
      document.body.insertBefore(rb, document.body.firstChild);
      if (fest.bulbs?.length) rb.insertAdjacentElement('afterend', makeGarland(fest.bulbs, 22));
    }

    document.querySelectorAll('.hg-box,.card-3d').forEach(el => {
      if (!el.dataset.hfxBdr) { el.dataset.hfxBdr = '1'; el.style.borderTopColor = fest.border; }
    });

    // Soft ambient particles (never blocks clicks; skipped on admin forms for speed)
    const isAdmin = location.pathname.toLowerCase().includes('admin');
    if (!isAdmin && !document.getElementById('hfx-ambient') && fest.flakes?.length) {
      const amb = document.createElement('div'); amb.id = 'hfx-ambient';
      const cnt = fest.solemn ? 7 : 12;
      amb.innerHTML = Array.from({ length: cnt }, (_, i) =>
        `<span class="hfx-flake" style="left:${(i * 8 + 4) % 94}%;font-size:${10 + (i % 3) * 4}px;--dx:${i % 2 ? 20 : -20}px;--dur:${10 + (i % 5) * 2}s;--del:${(i * 0.7).toFixed(1)}s">${fest.flakes[i % fest.flakes.length]}</span>`
      ).join('');
      document.body.appendChild(amb);
    }

    const stage = document.getElementById('hb-tv-stage');
    const scr = stage?.querySelector('.hb-tv-screen');
    if (stage && scr && !scr.querySelector('.hfx-tv-overlay')) {
      const ov = document.createElement('div');
      ov.className = 'hfx-tv-overlay hb-dark-keep';
      ov.innerHTML = `<div class="hfx-tv-tint" style="background:${fest.tint}"></div>
        ${fest.mode === 'santa' ? `<div class="hfx-tv-mini-santa">${SANTA_SVG}</div>` : ''}
        <div class="hfx-tv-corner">${fest.icon}</div>
        <div class="hfx-tv-tag">${F.esc(fest.tvTag)}</div>`;
      if (fest.bulbs?.length) ov.prepend(makeGarland(fest.bulbs, 18));
      scr.appendChild(ov);
    }
  };
})();
/* HBAYEF Member-Only Safe Tab Router (Zero Impact on Home, Admin, Election or Verify! — Block 3) */
(function () {
  const F = window._HFX; if (!F) return;
  const isMember = () => location.pathname.toLowerCase().includes('member');

  function findTabLayout() {
    const btns = Array.from(document.querySelectorAll('button'));
    const ref = btns.find(b => b.id !== 'hb-mp-dp-tab' && b.id !== 'hb-cq-mem-tab' && /^Overview$/i.test((b.textContent || '').trim()))
             || btns.find(b => b.id !== 'hb-mp-dp-tab' && b.id !== 'hb-cq-mem-tab' && /আইডি কার্ড/.test((b.textContent || '').trim()));
    if (!ref) return null;
    const bar = ref.parentElement;
    let anchor = bar;
    for (let i = 0; i < 3; i++) {
      if (!anchor.parentElement || anchor.parentElement.tagName === 'BODY' || anchor.parentElement.tagName === 'MAIN') break;
      const nxt = anchor.nextElementSibling;
      if (nxt && nxt.tagName !== 'SCRIPT' && nxt.tagName !== 'STYLE') break;
      anchor = anchor.parentElement;
    }
    return { bar, anchor, container: anchor.parentElement };
  }

  function isProtected(el) {
    if (!el || !el.tagName) return true;
    if (/^(SCRIPT|STYLE|FOOTER|HEADER|NAV)$/.test(el.tagName)) return true;
    if (/^(hfx-dp-panel|hb-cq-mem-panel|hb-tv-stage|hb-tv-scrollbar|hb-pwa-dock|hb-ntf-modal|hcq-exam-modal|hcq-cert-modal|hmp-print-stage|hfx-flyer|hfx-ambient)$/.test(el.id || '')) return true;
    return getComputedStyle(el).position === 'fixed';
  }

  function hideNative(layout) {
    if (!layout?.container) return;
    let cur = layout.anchor.nextElementSibling;
    while (cur) { if (!isProtected(cur)) cur.classList.add('hfx-hidden'); cur = cur.nextElementSibling; }
    Array.from(layout.bar.querySelectorAll('button')).forEach(b => {
      if (b.id !== 'hb-mp-dp-tab' && b.id !== 'hb-cq-mem-tab' && (b.classList.contains('btn-green') || b.classList.contains('active'))) b.classList.add('hfx-orig-dim');
    });
  }

  function restoreNative() {
    document.querySelectorAll('.hfx-hidden').forEach(el => {
      if (el.id !== 'hfx-dp-panel' && el.id !== 'hb-cq-mem-panel') el.classList.remove('hfx-hidden');
    });
    document.getElementById('hfx-dp-panel')?.classList.add('hfx-hidden');
    const qp = document.getElementById('hb-cq-mem-panel');
    if (qp) { qp.classList.add('hfx-hidden'); qp.style.display = 'none'; }
    document.getElementById('hb-mp-dp-tab')?.classList.remove('hfx-tab-on', 'hmp-btn-on');
    document.getElementById('hb-cq-mem-tab')?.classList.remove('hfx-tab-on', 'hcq-tab-on');
    document.querySelectorAll('.hfx-orig-dim').forEach(b => b.classList.remove('hfx-orig-dim'));
  }

  F.fixDarkButtons = function () {
    document.querySelectorAll('#hb-cq-mem-panel,#hb-cq-mem-qcard,#hb-cq-home-quiz,#hfx-dp-panel,#hcq-exam-modal,#hcq-cert-modal,.hcq-card,.hfx-card').forEach(box => {
      box.classList.add('hb-dark-keep');
      box.querySelectorAll('button,a').forEach(el => {
        const bg = (el.getAttribute('style') || '') + ' ' + el.className;
        if (/#061838|#006A4E|#D91E36|#1E4E9C|#4FA300|hfx-btn(?!.*ghost)|hcq-enter|hcq-sub/.test(bg)) {
          el.classList.add('hb-dark-keep'); el.style.setProperty('color', '#FFFFFF', 'important');
        }
      });
    });
    document.querySelectorAll('.hcq-st small').forEach(sm => { if (/\(#/.test(sm.textContent || '')) sm.textContent = 'চলতি মাসের নম্বর'; });
  };

  F.openDpTab = function () {
    const layout = findTabLayout(); if (!layout) return;
    hideNative(layout);
    const qp = document.getElementById('hb-cq-mem-panel'); if (qp) { qp.classList.add('hfx-hidden'); qp.style.display = 'none'; }
    document.getElementById('hb-cq-mem-tab')?.classList.remove('hfx-tab-on', 'hcq-tab-on');
    let dp = document.getElementById('hfx-dp-panel');
    if (!dp) { dp = document.createElement('div'); dp.id = 'hfx-dp-panel'; dp.className = 'hb-dark-keep'; }
    if (layout.anchor.nextElementSibling !== dp) layout.container.insertBefore(dp, layout.anchor.nextSibling);
    dp.classList.remove('hfx-hidden'); dp.style.display = 'block';
    document.getElementById('hb-mp-dp-tab')?.classList.add('hfx-tab-on');
    F.renderDPStudio();
  };

  F.openQuizTab = async function () {
    const layout = findTabLayout(); if (!layout) return;
    hideNative(layout);
    document.getElementById('hfx-dp-panel')?.classList.add('hfx-hidden');
    document.getElementById('hb-mp-dp-tab')?.classList.remove('hfx-tab-on', 'hmp-btn-on');
    let qp = document.getElementById('hb-cq-mem-panel');
    if (!qp) {
      qp = document.createElement('div'); qp.id = 'hb-cq-mem-panel';
      qp.innerHTML = `<div id="hb-cq-mem-qcard"></div><div id="hb-cq-mem-panel-rank" style="margin-top:12px"></div>`;
    }
    qp.className = 'hb-dark-keep';
    if (layout.anchor.nextElementSibling !== qp) layout.container.insertBefore(qp, layout.anchor.nextSibling);
    qp.classList.remove('hfx-hidden'); qp.style.display = 'block';
    document.getElementById('hb-cq-mem-tab')?.classList.add('hfx-tab-on');
    if (window._HBCQ) {
      if (!window._HBCQ.qs?.length) await window._HBCQ.loadData();
      window._HBCQ.renderQuizLauncher?.('hb-cq-mem-qcard', true);
      window._HBCQ.renderRankCard?.('hb-cq-mem-panel-rank');
    }
    F.fixDarkButtons();
  };

  F.bindMemberRouter = function () {
    if (!isMember() || window.__hfxBound) return;
    window.__hfxBound = true;
    document.addEventListener('click', e => {
      const btn = e.target.closest('button'); if (!btn) return;
      const layout = findTabLayout(); if (!layout || !layout.bar.contains(btn)) return;
      if (btn.id === 'hb-mp-dp-tab' || /DP\s*মেকার/i.test(btn.textContent || '')) {
        e.preventDefault(); e.stopImmediatePropagation(); F.openDpTab(); return;
      }
      if (btn.id === 'hb-cq-mem-tab') {
        e.preventDefault(); e.stopImmediatePropagation(); F.openQuizTab(); return;
      }
      restoreNative();
    }, true);
  };

  F.ensureDpTabButton = function () {
    if (!isMember()) return;
    const lg = document.getElementById('login-form'); if (lg && lg.offsetParent !== null) return;
    const layout = findTabLayout(); if (!layout || document.getElementById('hb-mp-dp-tab')) return;
    const sample = Array.from(layout.bar.querySelectorAll('button')).find(b => /আইডি কার্ড/.test(b.textContent || '')) || layout.bar.querySelector('button');
    const b = document.createElement('button');
    b.type = 'button'; b.id = 'hb-mp-dp-tab';
    b.className = (sample?.className || 'btn btn-royal').replace(/\b(active|btn-green|hcq-tab-on|hfx-tab-on)\b/g, '').trim();
    b.textContent = '🎨 DP মেকার';
    const qTab = document.getElementById('hb-cq-mem-tab');
    if (qTab) layout.bar.insertBefore(b, qTab); else layout.bar.appendChild(b);
  };
})();
/* HBAYEF Standalone 1080x1080 HD Facebook & 3D Pop-Out DP Maker Studio + Boot (Block 4) */
(function () {
  const F = window._HFX; if (!F) return;
  const DP = { theme:'crimson', mode:'studio', zoom:1.05, yOff:0, name:'', role:'', photo:'', localImg:'' };

  function readInfo() {
    const h = window._HMP?.mem || window._HUB?.data?.member || {};
    const des = window._HMP?.mem?.designations || window._HUB?.data?.designations || [];
    const txt = document.body.innerText || '';
    const pick = rx => (txt.match(rx)?.[1] || '').trim();
    const img = document.querySelector('#tab-overview img[src*="http"], main img[src*="supabase"]');
    if (!DP.name) DP.name = h.full_name_en || pick(/([A-Z][a-z]+(?:\s+[A-Z][a-z]+){1,4})\s*\([A-Z0-9-]{4,14}\)/) || 'HBAYEF MEMBER';
    if (!DP.role) DP.role = (des[0]?.title_full) || 'BOARD MEMBER';
    if (!DP.photo) DP.photo = h.dp_cutout_url || h.photo_url || img?.src || '';
  }

  function loadImg(src, tryCors = true) {
    return new Promise(res => {
      if (!src) return res(null);
      const im = new Image();
      if (tryCors && !src.startsWith('data:')) im.crossOrigin = 'anonymous';
      im.onload = () => res(im);
      im.onerror = () => (tryCors && !src.startsWith('data:')) ? loadImg(src, false).then(res) : res(null);
      im.src = src;
    });
  }

  F.drawDP = async function () {
    const cv = document.getElementById('hfx-dp-cv'); if (!cv) return;
    const ctx = cv.getContext('2d'), th = F.DP_THEMES[DP.theme] || F.DP_THEMES.crimson;
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, 1080, 1080);

    const bx = 56, by = 128, bw = 968, bh = 812;
    const g = ctx.createRadialGradient(540, 440, 80, 540, 540, 620);
    g.addColorStop(0, th.c1); g.addColorStop(1, th.c2);
    ctx.fillStyle = g; ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    for (let i = 0; i < 360; i++) ctx.fillRect(bx + (i * 79) % bw, by + (i * 43) % bh, 4, 4);

    const pImg = await loadImg(DP.localImg || DP.photo, true);
    if (pImg) {
      ctx.save(); ctx.beginPath();
      ctx.rect(DP.mode === 'popout' ? bx - 16 : bx, DP.mode === 'popout' ? 0 : by, DP.mode === 'popout' ? bw + 32 : bw, DP.mode === 'popout' ? by + bh : bh);
      ctx.clip();
      const base = Math.max(bw / pImg.naturalWidth, (DP.mode === 'popout' ? 910 : bh) / pImg.naturalHeight);
      const dw = pImg.naturalWidth * base * DP.zoom, dh = pImg.naturalHeight * base * DP.zoom;
      ctx.drawImage(pImg, (1080 - dw) / 2, (DP.mode === 'popout' ? 28 : by) + DP.yOff * 2.4, dw, dh);
      ctx.restore();
    }

    const fg = ctx.createLinearGradient(0, 610, 0, by + bh);
    fg.addColorStop(0, 'rgba(0,0,0,0)'); fg.addColorStop(0.65, 'rgba(0,0,0,0.68)'); fg.addColorStop(1, th.c2);
    ctx.fillStyle = fg; ctx.fillRect(bx, 610, bw, (by + bh) - 610);

    const rawLg = window.HB_ORG_MAP?.HBAYEF?.logo_url || document.querySelector('.hb-dynamic-logo')?.src || './icon.svg';
    const l1 = await loadImg(await F.stripBg(rawLg, 228), true);
    if (l1) { const lh = 68, lw = Math.min((l1.naturalWidth / l1.naturalHeight) * lh, 160); ctx.drawImage(l1, (1080 - lw) / 2, 768, lw, lh); }

    const roleTxt = String(DP.role || 'BOARD MEMBER').toUpperCase(), nameTxt = String(DP.name || 'HBAYEF MEMBER').toUpperCase();
    ctx.textAlign = 'center';
    let rs = 52; do { ctx.font = `900 ${rs}px "Plus Jakarta Sans",Arial,sans-serif`; rs -= 2; } while (ctx.measureText(roleTxt).width > 940 && rs > 24);
    ctx.lineJoin = 'round'; ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(0,0,0,.88)';
    ctx.strokeText(roleTxt, 540, 922); ctx.fillStyle = '#FFFFFF'; ctx.fillText(roleTxt, 540, 922);

    let ns = 78; do { ctx.font = `900 ${ns}px "Plus Jakarta Sans",Arial,sans-serif`; ns -= 2; } while (ctx.measureText(nameTxt).width > 970 && ns > 32);
    ctx.fillStyle = th.nameCol; ctx.fillText(nameTxt, 540, 1024);
  };

  window.hfxDpSet = (k, v) => { DP[k] = v; if (k === 'theme' || k === 'mode') F.renderDPStudio(); else F.drawDP(); };
  window.hfxDpFile = inp => { const f = inp.files?.[0]; if (!f) return; const r = new FileReader(); r.onload = () => { DP.localImg = r.result; F.drawDP(); }; r.readAsDataURL(f); };
  window.hfxDpDownload = () => {
    const cv = document.getElementById('hfx-dp-cv'); if (!cv) return;
    try { const a = document.createElement('a'); a.download = `HBAYEF-DP-${Date.now()}.png`; a.href = cv.toDataURL('image/png'); a.click(); }
    catch (_) { alert('নিরাপত্তার কারণে বাইরের ছবি সরাসরি ডাউনলোড হয়নি। অনুগ্রহ করে নিচ থেকে নিজের গ্যালারির ছবিটি আপলোড করে আবার ডাউনলোড চাপুন।'); }
  };

  F.renderDPStudio = function () {
    const box = document.getElementById('hfx-dp-panel'); if (!box) return;
    readInfo();
    box.innerHTML = `<div class="hfx-card hb-dark-keep">
      <div class="hfx-head hb-dark-keep"><b style="font-size:13.5px;color:#FFF">🎨 Create Your Profile Picture</b><span style="font-size:10px;background:rgba(255,255,255,.18);padding:2px 8px;border-radius:99px;color:#FFF">1080×1080 HD</span></div>
      <canvas id="hfx-dp-cv" class="hfx-prev" width="1080" height="1080"></canvas>
      <div class="hfx-g2">
        <button type="button" class="hfx-btn hb-dark-keep ${DP.mode === 'studio' ? '' : 'ghost'}" style="margin-top:0" onclick="window.hfxDpSet('mode','studio')">🖼️ অটো স্টুডিও</button>
        <button type="button" class="hfx-btn hb-dark-keep ${DP.mode === 'popout' ? 'navy' : 'ghost'}" style="margin-top:0" onclick="window.hfxDpSet('mode','popout')">✨ 3D পপ-আউট</button>
      </div>
      <label class="hfx-lbl">থিম বেছে নিন</label>
      <div class="hfx-ths">${Object.entries(F.DP_THEMES).map(([k, t]) => `<button type="button" class="hfx-th hb-dark-keep ${DP.theme === k ? 'on' : ''}" style="background:${t.c1}" onclick="window.hfxDpSet('theme','${k}')">${t.name}</button>`).join('')}</div>
      <div class="hfx-g2">
        <div><label class="hfx-lbl">নাম (English)</label><input class="hfx-inp" value="${F.esc(DP.name)}" oninput="window.hfxDpSet('name',this.value)" /></div>
        <div><label class="hfx-lbl">পদবী</label><input class="hfx-inp" value="${F.esc(DP.role)}" oninput="window.hfxDpSet('role',this.value)" /></div>
      </div>
      <label class="hfx-lbl">নিজের ছবি / 3D PNG কাটআউট <a href="https://www.remove.bg/upload" target="_blank" style="color:#00388C;margin-left:4px">(ব্যাকগ্রাউন্ড মুছুন ↗)</a></label>
      <input type="file" accept="image/*" class="hfx-inp" onchange="window.hfxDpFile(this)" />
      <div class="hfx-g2">
        <div><label class="hfx-lbl">জুম (${Math.round(DP.zoom * 100)}%)</label><input type="range" class="hfx-inp" min="0.8" max="1.9" step="0.05" value="${DP.zoom}" oninput="window.hfxDpSet('zoom',Number(this.value))" /></div>
        <div><label class="hfx-lbl">ওপর-নিচ</label><input type="range" class="hfx-inp" min="-90" max="90" step="2" value="${DP.yOff}" oninput="window.hfxDpSet('yOff',Number(this.value))" /></div>
      </div>
      <button type="button" class="hfx-btn hb-dark-keep" onclick="window.hfxDpDownload()">⬇️ HD প্রোফাইল পিকচার ডাউনলোড করুন</button>
    </div>`;
    F.fixDarkButtons(); F.drawDP();
  };

  function bootAll() {
    F.mountDecor(); F.playFlyer(false); F.bindMemberRouter(); F.ensureDpTabButton(); F.fixDarkButtons();
    setTimeout(() => { F.mountDecor(); F.ensureDpTabButton(); F.fixDarkButtons(); }, 900);
    setTimeout(() => { F.mountDecor(); F.ensureDpTabButton(); F.fixDarkButtons(); }, 2200);
    setInterval(() => { F.mountDecor(); F.ensureDpTabButton(); F.fixDarkButtons(); }, 2600);
  }

  if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', () => setTimeout(bootAll, 200));
  else setTimeout(bootAll, 200);
})();
