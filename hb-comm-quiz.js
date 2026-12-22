/* HBAYEF Committees + 2-Strike Anti-Cheat Quiz + Auto-Hide Member Button + FB Bar (hb-comm-quiz.js v31 — Block 1) */
(function () {
  if (window.__HB_CQ_V31) return;
  window.__HB_CQ_V31 = true;

  const DONATE_NO = '01864957209';

  const COMMS = {
    comm_edu: {
      bn: 'শিক্ষা, সংস্কৃতি ও প্রতিযোগিতা বিষয়ক কমিটি', en: 'Education, Culture & Competition Committee',
      bg: 'linear-gradient(130deg,#061838,#00388C)', hasQuiz: true,
      posters: [
        ['আজকের জ্ঞানবার্তা', 'প্রতিদিন মাত্র ২০ মিনিট নতুন কিছু পড়ার অভ্যাস এক বছরে আপনাকে হাজারো মানুষের চেয়ে এগিয়ে রাখবে।'],
        ['সংস্কৃতি ও শিক্ষা', 'শিক্ষা শুধু পরীক্ষার নম্বর নয়—সুস্থ সংস্কৃতি, নৈতিকতা ও যুক্তিবোধই প্রকৃত মানুষ গড়ে তোলে।'],
        ['প্রতিযোগিতার প্রস্তুতি', 'দৈনিক ৫টি সাম্প্রতিক কুইজ চর্চা করলে মাস শেষে ১৫০টি নতুন সাধারণ জ্ঞান আপনার ঝুলিতে জমা হয়।']
      ]
    },
    comm_blood: {
      bn: 'স্বেচ্ছায় রক্তদান কমিটি', en: 'Voluntary Blood Donation Committee',
      bg: 'linear-gradient(130deg,#450A0A,#991B1B)',
      dTitle: 'জরুরি রক্তদান ও রোগী সহায়তা তহবিল',
      dNote: 'জরুরি রক্তের ব্যাগ, ক্রস-ম্যাচিং ও অসহায় রোগীর চিকিৎসায় আপনার ক্ষুদ্র অনুদান একটি প্রাণ বাঁচাতে পারে।',
      posters: [
        ['রক্তদান সচেতনতা', '১৮ থেকে ৬০ বছর বয়সী যেকোনো সুস্থ মানুষ প্রতি ৪ মাস পরপর নিরাপদে রক্তদান করতে পারেন।'],
        ['মানবিক আহ্বান', 'আপনার এক ব্যাগ রক্তদান একজন মুমূর্ষু রোগীর পরিবারে নতুন জীবনের আলো ফিরিয়ে দিতে পারে।'],
        ['রক্তদানের উপকারিতা', 'নিয়মিত রক্তদানে শরীরের নতুন রক্তকণিকা তৈরি হয় এবং হৃদরোগের ঝুঁকি কমে।']
      ]
    },
    comm_env: {
      bn: 'পরিবেশ সুরক্ষা, উন্নয়ন ও বৃক্ষরোপণ কমিটি', en: 'Environment Protection, Development & Tree Plantation Committee',
      bg: 'linear-gradient(130deg,#052E16,#006A4E)',
      dTitle: 'সবুজায়ন ও চারাগাছ বিতরণ তহবিল',
      dNote: 'প্রতিটি অনুদানে যুক্ত হবে নতুন বৃক্ষচারা — আগামী প্রজন্মের জন্য গড়ে তুলুন সবুজ বাংলাদেশ।',
      posters: [
        ['সবুজ পৃথিবী বার্তা', 'একটি পূর্ণবয়স্ক গাছ বছরে গড়ে ৪ জন মানুষের সারা বছরের অক্সিজেনের জোগান দেয়।'],
        ['প্লাস্টিক বর্জন করুন', 'একবার ব্যবহারযোগ্য পলিথিনের বদলে কাপড়ের ব্যাগ ব্যবহার করে নদী ও মাটিকে বাঁচান।'],
        ['বৃক্ষরোপণ অভিযান', 'প্রতিটি জন্মদিন বা বিশেষ দিনে অন্তত একটি ফলদ বা বনজ চারা রোপণ করুন।']
      ]
    },
    comm_winter: {
      bn: 'পথশিশু সহায়তা ও শীতবস্ত্র বিতরণ কমিটি', en: 'Street Children Support & Winter Clothing Distribution Committee',
      bg: 'linear-gradient(130deg,#061838,#0E7490)',
      dTitle: 'উষ্ণতার বন্ধন — পথশিশু ও শীতবস্ত্র অনুদান',
      dNote: 'আপনার একটি ছোট সহায়তাই শীতার্ত মানুষ ও পথশিশুদের মুখে ফোটাতে পারে উষ্ণ হাসি।',
      posters: [
        ['মানবতার উষ্ণতা', 'শীতের রাতে খোলা আকাশের নিচে থাকা একটি শিশুর গায়ে কম্বল জড়িয়ে দেওয়াই শ্রেষ্ঠ মানবতা।'],
        ['পথশিশুর অধিকার', 'পথশিশুদের হাতে একটি খাতা-কলম ও একবেলা পুষ্টিকর খাবার তুলে দেওয়া আমাদের সামাজিক দায়িত্ব।'],
        ['সহমর্মিতার ডাক', 'আপনার অব্যবহৃত পরিষ্কার শীতবস্ত্র কিংবা সামান্য অনুদান একজন অসহায়ের শীতের ঢাল হতে পারে।']
      ]
    },
    comm_health: {
      bn: 'স্বাস্থ্যসেবা ও সচেতনতা কমিটি', en: 'Healthcare & Awareness Committee',
      bg: 'linear-gradient(130deg,#064E3B,#0F766E)',
      dTitle: 'প্রাথমিক স্বাস্থ্যক্যাম্প ও ওষুধ সহায়তা তহবিল',
      dNote: 'দরিদ্র ও অসহায় মানুষের ফ্রি মেডিকেল ক্যাম্প ও জরুরি ওষুধ সহায়তায় হাত বাড়ান।',
      posters: [
        ['দৈনিক স্বাস্থ্য টিপস', 'প্রতিদিন পর্যাপ্ত বিশুদ্ধ পানি পান এবং অন্তত ৩০ মিনিট হাঁটা অধিকাংশ রোগ প্রতিরোধ করে।'],
        ['মৌসুমি সতর্কতা', 'বাড়ির ছাদ, ফুলের টব বা আঙিনায় ৩ দিনের বেশি পরিষ্কার পানি জমে থাকতে দেবেন না।'],
        ['মানসিক স্বাস্থ্য যত্ন', 'রাত ১১টার মধ্যে ঘুমানোর অভ্যাস স্মৃতিশক্তি বাড়ায় এবং মানসিক চাপ কমায়।']
      ]
    },
    comm_youth: {
      bn: 'যুব উন্নয়ন ও দক্ষতা বিকাশ কমিটি', en: 'Youth Development & Skill Building Committee',
      bg: 'linear-gradient(130deg,#061838,#1E3A8A)',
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
    const tbl = [[140,'A+','5.00'],[130,'A','4.50'],[120,'A−','4.00'],[110,'B+','3.50'],[100,'B','3.25'],[90,'B−','3.00'],[80,'C+','2.75'],[70,'C','2.50'],[60,'C−','2.00'],[40,'D+','1.50'],[20,'D','1.00'],[5,'D−','0.50'],[0,'F','0.00']];
    const r = tbl.find(x => m >= x[0]) || [0,'F','0.00'];
    return { marks: m, grade: r[1], gpa: r[2], bp };
  }

  function dailyMathQ(seed) {
    const bn = s => String(s).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
    const a = 11 + (seed * 7) % 33, b = 5 + (seed * 11) % 21, c = 3 + (seed * 5) % 8;
    let q = '', ans = 0;
    if (seed % 3 === 0) { ans = a * c + b; q = `সরল করুন: (${a} × ${c}) + ${b} = কত?`; }
    else if (seed % 3 === 1) { const p = [10,20,25,50][seed % 4], v = (8 + seed % 16) * 20; ans = (v * p) / 100; q = `${v}-এর ${p}% = কত?`; }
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
      .hcq-poster{border-radius:13px;padding:15px;color:#FFF;border:2px solid #D4AF37;box-shadow:0 7px 18px rgba(6,24,56,.15);margin-bottom:12px}
      .hcq-donate{background:linear-gradient(130deg,#FFFBEB,#FFF);border:2px solid #D4AF37;border-radius:13px;padding:14px;color:#061838;margin-bottom:12px}
      .hcq-pay{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.hcq-ptag{padding:3px 10px;border-radius:99px;font-size:11px;font-weight:900;color:#FFF}
      .hcq-card{background:#FFF;border:1.5px solid #CBD8E6;border-top:4px solid #00388C;border-radius:13px;padding:13px;color:#0F172A;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif}
      .hcq-qhead{background:linear-gradient(90deg,#061838,#00388C 58%,#006A4E);color:#FFF;padding:9px 12px;border-radius:9px;margin-bottom:10px}
      .hcq-enter-row{display:flex;gap:7px;flex-wrap:wrap}
      .hcq-inp{flex:1;min-width:155px;padding:9px 11px;border-radius:9px;border:1.5px solid #94A3B8;background:#F8FAFC;color:#061838;font-size:13px;font-weight:800;font-family:monospace}
      .hcq-go{padding:9px 15px;border:none;border-radius:9px;background:#006A4E;color:#FFF;font-size:13px;font-weight:800;cursor:pointer;white-space:nowrap}
      .hcq-mem-cta{background:linear-gradient(125deg,#061838,#00388C 56%,#006A4E);color:#FFF;border:2px solid #D4AF37;border-radius:13px;padding:12px 14px;margin:12px 0;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
      .hcq-mem-cta *{color:#FFF!important}
      .hcq-mem-btn{background:#F5DC7B!important;color:#061838!important;border:none;border-radius:9px;padding:9px 14px;font-size:12.5px;font-weight:900;cursor:pointer;white-space:nowrap}
      .hcq-lb{display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-radius:9px;background:linear-gradient(90deg,#FFFBEB,#FFF);border:1px solid #D4AF37;margin-bottom:6px;font-size:12px}
      .hcq-fb-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}@media(max-width:600px){.hcq-fb-grid{grid-template-columns:1fr}}
      .hcq-fb-btn{display:flex;align-items:center;gap:8px;padding:9px 11px;border-radius:10px;background:#F0F6FF;border:1.5px solid #93C5FD;color:#00388C;text-decoration:none;font-size:12px;font-weight:800}

      /* Full-Screen 2-Strike Anti-Cheat Exam Modal */
      #hcq-exam-modal,#hcq-cert-modal{position:fixed;inset:0;z-index:9999;background:rgba(3,10,24,.92);display:none;align-items:center;justify-content:center;padding:10px;user-select:none;-webkit-user-select:none}
      #hcq-exam-modal.open,#hcq-cert-modal.open{display:flex}
      .hcq-ex-box{width:100%;max-width:600px;max-height:92vh;overflow-y:auto;background:#FFF;border-radius:15px;padding:14px;color:#061838;border:2px solid #D4AF37;position:relative;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif}
      .hcq-q{background:#F8FAFC;border:1px solid #DCE4EE;border-radius:10px;padding:10px;margin-bottom:8px}
      .hcq-opts{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:7px}@media(max-width:520px){.hcq-opts{grid-template-columns:1fr}}
      .hcq-opt{display:flex;align-items:center;gap:7px;padding:8px 10px;border-radius:8px;border:1.5px solid #CBD5E1;background:#FFF;color:#061838;font-size:12.5px;font-weight:700;cursor:pointer;text-align:left}
      .hcq-opt.sel{border-color:#00388C;background:#DBEAFE}
      .hcq-warn-ov{position:fixed;inset:0;z-index:10005;background:rgba(127,29,29,.92);display:flex;align-items:center;justify-content:center;padding:16px}
      .hcq-warn-card{max-width:390px;width:100%;background:#FFF;border-radius:14px;padding:18px;text-align:center;color:#061838;border:3px solid #D91E36}
    `;
    document.head.appendChild(st);
  }

  const now = new Date(), prevD = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  window._HBCQ = {
    DONATE_NO, COMMS, BANK, grade150, dailyMathQ,
    qs: [], board: [], prevBoard: [], socials: [], todaySubmitted: {}, loaded: false,
    exam: { active: false, code: '', name: '', picks: {}, strikes: 0, lastStrike: 0, submitting: false },
    dateKey: now.toISOString().slice(0, 10),
    monthKey: now.toISOString().slice(0, 7),
    prevMonthKey: `${prevD.getFullYear()}-${String(prevD.getMonth() + 1).padStart(2, '0')}`
  };
})();
/* HBAYEF 2-Strike Anti-Cheat Exam Room, Auto-Submit & Month-End Top-3 Certificate (Block 2) */
(function () {
  const C = window._HBCQ; if (!C) return;
  const _e = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
  const _bn = s => String(s ?? '').replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  const lsDoneKey = code => `hb_cq31_done_${C.dateKey}_${String(code || '').toUpperCase()}`;

  C.hasDoneToday = function (code) {
    const k = String(code || '').trim().toUpperCase();
    if (!k) return false;
    return !!(C.todaySubmitted[k] || localStorage.getItem(lsDoneKey(k)));
  };

  C.getLoggedMember = function () {
    if (window._HUB?.data?.member) {
      const m = window._HUB.data.member;
      return { code: (m.member_code || '').toUpperCase(), name: m.full_name_en || m.full_name_bn || '' };
    }
    try {
      const raw = localStorage.getItem('hb_member_session') || localStorage.getItem('hb_member_creds');
      if (raw) { const j = JSON.parse(raw); return { code: String(j.member_code || j.code || '').toUpperCase(), name: j.full_name_en || j.name || '' }; }
    } catch (_) {}
    return { code: '', name: '' };
  };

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
      const [cR, pR, sR, tR] = await Promise.allSettled([
        sb.rpc('get_monthly_daily_quiz_board', { p_month: C.monthKey }),
        sb.rpc('get_monthly_daily_quiz_board', { p_month: C.prevMonthKey }),
        sb.from('portal_social_links').select('*').eq('is_active', true).order('sort_order', { ascending: true }),
        sb.from('portal_daily_quiz_attempts').select('member_code,score').eq('quiz_date', C.dateKey)
      ]);
      if (cR.status === 'fulfilled' && Array.isArray(cR.value.data)) C.board = cR.value.data;
      if (pR.status === 'fulfilled' && Array.isArray(pR.value.data)) C.prevBoard = pR.value.data;
      if (sR.status === 'fulfilled' && Array.isArray(sR.value.data)) C.socials = sR.value.data;
      if (tR.status === 'fulfilled' && Array.isArray(tR.value.data)) {
        tR.value.data.forEach(a => { if (a.member_code) C.todaySubmitted[String(a.member_code).toUpperCase()] = Number(a.score || 0); });
      }
    }

    if (picked.length < 5) picked.push(C.dailyMathQ(daySeed));
    const start = (daySeed * 4) % C.BANK.length;
    for (let i = 0; picked.length < 5 && i < C.BANK.length; i++) {
      const it = C.BANK[(start + i) % C.BANK.length];
      if (!picked.some(p => p.q === it.q)) picked.push(it);
    }
    C.qs = picked.slice(0, 5);
  };

  function getExamModal() {
    let m = document.getElementById('hcq-exam-modal');
    if (!m) {
      m = document.createElement('div'); m.id = 'hcq-exam-modal';
      m.oncontextmenu = e => { e.preventDefault(); return false; };
      m.oncopy = e => { e.preventDefault(); return false; };
      document.body.appendChild(m);
    }
    return m;
  }

  function renderExamRoom() {
    const m = getExamModal(), ex = C.exam, lts = ['ক','খ','গ','ঘ'];
    const answered = Object.keys(ex.picks).length;
    m.innerHTML = `<div class="hcq-ex-box">
      <div style="background:linear-gradient(90deg,#061838,#00388C,#006A4E);color:#FFF;padding:10px 12px;border-radius:10px;margin-bottom:10px">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <b style="font-size:14px">🛡️ লাইভ কুইজ রুম (অ্যান্টি-চিট চালু)</b>
          <span style="background:${ex.strikes ? '#D91E36' : 'rgba(255,255,255,.2)'};padding:2px 9px;border-radius:99px;font-size:11px;font-weight:900">স্ট্রাইক: ${_bn(ex.strikes)}/২</span>
        </div>
        <div style="font-size:11px;color:#D1FAE5;margin-top:3px">সদস্য: <b>${_e(ex.name)} (${_e(ex.code)})</b> • উত্তর দাগানো হয়েছে: ${_bn(answered)}/৫ • ট্যাব পাল্টালে অটো সাবমিট হবে!</div>
      </div>
      ${C.qs.map((q, qi) => `<div class="hcq-q">
        <div style="font-size:13px;font-weight:800;color:#061838"><span style="color:#006A4E">[${_e(q.c)}]</span> ${_bn(qi + 1)}. ${_e(q.q)}</div>
        <div class="hcq-opts">${q.o.map((opt, oi) => `<button type="button" class="hcq-opt ${Number(ex.picks[qi]) === oi ? 'sel' : ''}" onclick="window.hbExPick(${qi},${oi})"><span>${lts[oi]}.</span><span>${_e(opt)}</span></button>`).join('')}</div>
      </div>`).join('')}
      <button type="button" onclick="window.hbExSubmit(false)" style="width:100%;padding:12px;border:none;border-radius:10px;background:#006A4E;color:#FFF;font-size:14px;font-weight:900;cursor:pointer;margin-top:4px">✓ চূড়ান্ত সাবমিট করুন (${_bn(answered)}/৫)</button>
    </div>`;
    m.classList.add('open');
  }

  function showStrikeWarning() {
    document.getElementById('hcq-warn-ov')?.remove();
    const w = document.createElement('div'); w.id = 'hcq-warn-ov'; w.className = 'hcq-warn-ov';
    w.innerHTML = `<div class="hcq-warn-card">
      <div style="font-size:34px">⚠️</div>
      <div style="font-size:17px;font-weight:900;color:#D91E36;margin-top:4px">অ্যান্টি-চিট সতর্কতা! (স্ট্রাইক ১/২)</div>
      <p style="font-size:13px;color:#334155;margin:8px 0 14px;line-height:1.55">আপনি কুইজ চলাকালীন ট্যাব বা স্ক্রিন পরিবর্তন করেছেন। <b>আর একবার করলে (স্ট্রাইক ২/২)</b> যতগুলো উত্তর দিয়েছেন তা নিয়েই সরাসরি বের করে দেওয়া হবে!</p>
      <button type="button" onclick="document.getElementById('hcq-warn-ov').remove()" style="width:100%;padding:10px;border:none;border-radius:9px;background:#061838;color:#FFF;font-size:13.5px;font-weight:800;cursor:pointer">বুঝেছি — কুইজ চালিয়ে যান</button>
    </div>`;
    document.body.appendChild(w);
  }

  function onCheatViolation() {
    const ex = C.exam;
    if (!ex.active || ex.submitting) return;
    if (Date.now() - ex.lastStrike < 1500) return; // Debounce dual blur+visibility events
    ex.lastStrike = Date.now();
    ex.strikes += 1;
    if (ex.strikes >= 2) {
      document.getElementById('hcq-warn-ov')?.remove();
      window.hbExSubmit(true); // 2nd Strike -> Immediate Auto-Submit & Exit!
    } else {
      renderExamRoom();
      showStrikeWarning();
    }
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) onCheatViolation(); });
  window.addEventListener('blur', () => { onCheatViolation(); });

  window.hbExPick = (qi, oi) => { if (C.exam.active && !C.exam.submitting) { C.exam.picks[qi] = oi; renderExamRoom(); } };

  window.hbStartQuiz = async function (rawCode) {
    await C.loadData();
    const code = String(rawCode || C.getLoggedMember().code || '').trim().toUpperCase();
    if (!code) {
      return typeof hbToast === 'function' ? hbToast('প্রথমে আপনার মেম্বার আইডি (যেমন: FCC271) লিখুন।', 'error') : alert('আপনার মেম্বার আইডি লিখুন।');
    }
    if (C.hasDoneToday(code)) {
      const sc = C.todaySubmitted[code];
      const msg = sc !== undefined ? `${code} আজকের কুইজ ইতিমধ্যে দিয়েছেন! আজকের স্কোর: ${_bn(sc)}/৫।` : `${code} আজকের কুইজ ইতিমধ্যে জমা দিয়েছেন।`;
      return typeof hbToast === 'function' ? hbToast(msg, 'info') : alert(msg);
    }
    let mName = C.getLoggedMember().code === code ? C.getLoggedMember().name : '';
    if (typeof sb !== 'undefined') {
      const [mR, aR] = await Promise.allSettled([
        sb.from('members').select('full_name_en,full_name_bn,status').ilike('member_code', code).maybeSingle(),
        sb.from('portal_daily_quiz_attempts').select('score').eq('quiz_date', C.dateKey).ilike('member_code', code).maybeSingle()
      ]);
      if (aR.status === 'fulfilled' && aR.value.data) {
        C.todaySubmitted[code] = Number(aR.value.data.score || 0);
        localStorage.setItem(lsDoneKey(code), '1');
        if (typeof C.refreshAll === 'function') C.refreshAll();
        return alert(`${code} আজকের কুইজ ইতিমধ্যে দিয়ে ফেলেছেন! স্কোর: ${_bn(aR.value.data.score)}/৫।`);
      }
      if (mR.status === 'fulfilled' && mR.value.data) mName = mR.value.data.full_name_en || mR.value.data.full_name_bn || code;
      else if (mR.status === 'fulfilled' && !mR.value.data) return alert(`আইডি "${code}" পাওয়া যায়নি। সঠিক মেম্বার আইডি দিন।`);
    }
    C.exam = { active: true, code, name: mName || code, picks: {}, strikes: 0, lastStrike: Date.now(), submitting: false };
    renderExamRoom();
  };

  window.hbExSubmit = async function (forced = false) {
    const ex = C.exam;
    if (!ex.active || ex.submitting) return;
    ex.submitting = true;
    ex.active = false;

    let score = 0, answered = 0;
    C.qs.forEach((q, i) => {
      if (ex.picks[i] !== undefined) {
        answered++;
        if (Number(ex.picks[i]) === Number(q.a)) score++;
      }
    });

    if (typeof sb !== 'undefined') {
      try {
        await sb.from('portal_daily_quiz_attempts').insert({
          quiz_date: C.dateKey, member_code: ex.code, member_name: ex.name, score, total_q: C.qs.length
        });
      } catch (_) {}
    }
    C.todaySubmitted[ex.code] = score;
    try { localStorage.setItem(lsDoneKey(ex.code), String(score)); } catch (_) {}

    // Show Final Result Receipt Inside Modal (Then Clean Exit)
    const m = getExamModal();
    m.innerHTML = `<div class="hcq-ex-box" style="text-align:center">
      <div style="font-size:38px">${forced ? '🚨' : '🎉'}</div>
      <div style="font-size:18px;font-weight:900;color:${forced ? '#D91E36' : '#006A4E'};margin-top:4px">${forced ? 'স্ট্রাইক ২/২ — অটো সাবমিট সম্পন্ন!' : 'আজকের কুইজ সাবমিট হয়েছে!'}</div>
      <div style="font-size:12.5px;color:#475569;margin-top:4px">${_e(ex.name)} (${_e(ex.code)}) • উত্তর দিয়েছেন: ${_bn(answered)}/৫</div>
      <div style="background:#F0FDF4;border:2px solid #006A4E;border-radius:12px;padding:12px;margin:12px 0">
        <div style="font-size:11px;font-weight:800;color:#006A4E">সঠিক উত্তর ও প্রাপ্ত নম্বর</div>
        <div style="font-size:28px;font-weight:900;color:#061838">${_bn(score)} / ৫</div>
        <div style="font-size:11.5px;font-weight:700;color:#00388C">+${(score / 5).toFixed(1)} বোর্ড পয়েন্ট (মাসিক ১৫০ নম্বরে যুক্ত হয়েছে)</div>
      </div>
      <button type="button" onclick="document.getElementById('hcq-exam-modal').classList.remove('open')" style="width:100%;padding:11px;border:none;border-radius:9px;background:#061838;color:#FFF;font-size:13.5px;font-weight:800;cursor:pointer">বন্ধ করুন</button>
    </div>`;
    await C.loadData(true);
    if (typeof C.refreshAll === 'function') C.refreshAll();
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
/* HBAYEF Compact Home Entry, Committee Big Quiz + Posters + Donation, Auto-Hide Member Button & FB Bar (Block 3) */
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

  function getCurUnit() {
    if (window._hgCurUnit) return window._hgCurUnit;
    const sel = document.getElementById('hg-unit-sel');
    if (sel && sel.value) return sel.value;
    if (location.hash.startsWith('#unit=')) return decodeURIComponent(location.hash.slice(6));
    return 'HBAYEF';
  }

  function syncHomePage() {
    const body = document.querySelector('.hg-body'); if (!body) return;
    const unit = getCurUnit(), comm = C.COMMS[unit] || null;

    // 1. Show English Committee Name inside #hg-sub-bar
    if (comm) {
      const titleDiv = document.querySelector('#hg-sub-bar div[style*="font-weight:900"]');
      if (titleDiv && !document.getElementById('hcq-en-title')) {
        const enEl = document.createElement('div'); enEl.id = 'hcq-en-title';
        enEl.style.cssText = 'font-size:11px;font-weight:800;color:#006A4E;margin-top:2px';
        enEl.textContent = comm.en; titleDiv.insertAdjacentElement('afterend', enEl);
      }
    }

    // 2. Committee Auto Daily Poster + Separate Donation Poster (01864957209)
    let commBox = document.getElementById('hb-cq-comm-box');
    if (!commBox) {
      commBox = document.createElement('section'); commBox.id = 'hb-cq-comm-box';
      const lead = document.getElementById('hg-lead-sec');
      if (lead) body.insertBefore(commBox, lead); else body.prepend(commBox);
    }
    if (comm) {
      commBox.style.display = 'block';
      const [pt, pb] = comm.posters[Math.floor(Date.now() / 864e5) % comm.posters.length];
      commBox.innerHTML = `<div class="hcq-poster" style="background:${comm.bg}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
          <span style="background:rgba(255,255,255,.18);border:1px solid #F5DC7B;color:#F5DC7B;padding:2px 9px;border-radius:99px;font-size:10.5px;font-weight:800">✨ ${_e(pt)} • দৈনিক পোস্টার</span>
          <span style="font-size:10.5px;color:#D1FAE5;font-weight:700">${new Date().toLocaleDateString('bn-BD')}</span>
        </div>
        <div style="font-size:16px;font-weight:900;line-height:1.45;margin:11px 0;color:#FFF">“${_e(pb)}”</div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,.2);font-size:11px;color:#E2E8F0">
          <b>${_e(comm.en)}</b>
          <button type="button" onclick="window.hbCQCopy('${_e(pb)} — ${_e(comm.bn)}, HBAYEF')" style="background:#FFF;color:#061838;border:none;border-radius:7px;padding:4px 10px;font-size:11px;font-weight:800;cursor:pointer">📋 কপি</button>
        </div>
      </div>${comm.dTitle ? `<div class="hcq-donate">
        <div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:11px;font-weight:900;color:#9A6B16">🤝 মানবিক সহায়তা ও অনুদান পোস্টার</span><span style="font-size:10px;font-weight:800;color:#006A4E">HBAYEF Official Fund</span></div>
        <div style="font-size:15.5px;font-weight:900;color:#061838;margin-top:4px">${_e(comm.dTitle)}</div>
        <div style="font-size:12px;color:#334155;margin-top:3px;line-height:1.5">${_e(comm.dNote)}</div>
        <div class="hcq-pay"><span class="hcq-ptag" style="background:#E2136E">bKash</span><span class="hcq-ptag" style="background:#F7941D">Nagad</span><span class="hcq-ptag" style="background:#8C3494">Rocket</span></div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:#061838;color:#FFF;padding:10px 12px;border-radius:10px">
          <div><div style="font-size:10px;color:#F5DC7B;font-weight:700">অফিশিয়াল ডোনেশন নম্বর (Send Money)</div><div style="font-size:18px;font-weight:900;letter-spacing:1px;font-family:monospace">${C.DONATE_NO}</div></div>
          <button type="button" onclick="window.hbCQCopy('${C.DONATE_NO}')" style="background:#4FA300;color:#FFF;border:none;border-radius:8px;padding:8px 13px;font-size:12px;font-weight:800;cursor:pointer">📋 কপি করুন</button>
        </div>
      </div>` : ''}`;
    } else commBox.style.display = 'none';

    // 3. Clean Committee Gallery (Activities ONLY, remove Winner/Art/Photo tabs)
    const gal = document.getElementById('hg-gal-sec');
    if (gal && comm) {
      const hSpan = gal.querySelector('.hg-bar span:first-child');
      if (hSpan) hSpan.textContent = '📸 কমিটির কার্যক্রম ও সচেতনতা গ্যালারি';
      const fBtn = gal.querySelector('button[onclick*="hgSetGalCat"]');
      if (fBtn && fBtn.parentElement) fBtn.parentElement.style.display = 'none';
    }

    // 4. Compact Quiz Entry Card on Home (Big Featured Card on Education Committee!)
    let qBox = document.getElementById('hb-cq-home-quiz');
    if (!qBox) {
      qBox = document.createElement('section'); qBox.id = 'hb-cq-home-quiz';
      const vf = document.getElementById('hg-verify-sec');
      if (vf) body.insertBefore(qBox, vf); else body.insertBefore(qBox, document.getElementById('hg-lead-sec'));
    }
    const isEdu = unit === 'comm_edu' || unit === 'comm_exam';
    const showQ = unit === 'HBAYEF' || isEdu;
    qBox.style.display = showQ ? 'block' : 'none';
    if (showQ) {
      const svCode = C.getLoggedMember().code || localStorage.getItem('hb_dq_code') || '';
      qBox.innerHTML = `<div class="hcq-card">
        <div class="hcq-qhead">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
            <b style="font-size:14px">🧠 আজকের কুইজ (৫ নম্বর • অ্যান্টি-চিট)</b>
            <span style="font-size:10px;background:rgba(255,255,255,.2);padding:2px 8px;border-radius:99px">মাসিক ১৫০ নম্বর</span>
          </div>
          <div style="font-size:10.5px;color:#D1FAE5;margin-top:2px">Education, Culture &amp; Competition Committee • ২ স্ট্রাইকে অটো-সাবমিট • সর্বোচ্চ ৩০ বোর্ড পয়েন্ট</div>
        </div>
        <div class="hcq-enter-row">
          <input id="hcq-home-id" class="hcq-inp" placeholder="মেম্বার আইডি লিখুন (যেমন: FCC271)" value="${_e(svCode)}" onkeydown="if(event.key==='Enter')window.hbStartQuiz(this.value)" />
          <button type="button" class="hcq-go" onclick="window.hbStartQuiz(document.getElementById('hcq-home-id').value)">🚀 কুইজে ঢুকুন</button>
        </div>
        ${isEdu ? `<div style="margin-top:11px;padding-top:10px;border-top:1.5px dashed #CBD5E1">
          <div style="display:flex;justify-content:space-between;margin-bottom:6px"><b style="font-size:12.5px;color:#061838">🏆 চলতি মাসের সেরা ৩ (Top 3 — মাস শেষে প্রোফাইলে সার্টিফিকেট)</b><span style="font-size:10.5px;color:#006A4E;font-weight:800">${C.monthKey}</span></div>
          ${C.board.length ? C.board.slice(0, 3).map((r, i) => {
            const g = C.grade150(r.total_marks);
            return `<div class="hcq-lb"><div><b>${['🥇','🥈','🥉'][i]} ${_e(r.full_name_en)}</b> <small style="color:#475569">(${_e(r.member_code)})</small><div style="font-size:10.5px;color:#006A4E;font-weight:700">${r.total_marks}/150 • Grade ${g.grade} (GPA ${g.gpa}) • +${g.bp} Board Pts</div></div></div>`;
          }).join('') : '<div style="font-size:11.5px;color:#64748B;text-align:center;padding:4px">এই মাসে এখনো কেউ কুইজ জমা দেয়নি।</div>'}
        </div>` : ''}
      </div>`;
    }

    // 5. Official Facebook Pages Bar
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
  }

  // Member Profile: Clean Auto-Hide "আজকের কুইজ সাবমিট করুন" Button + Month-End Top-3 Cert Banner ONLY
  function syncMemberPage() {
    if (!location.pathname.toLowerCase().includes('member')) return;
    const lgForm = document.getElementById('login-form');
    if (lgForm && lgForm.offsetParent !== null) return;
    const mem = C.getLoggedMember(); if (!mem.code) return;
    const host = document.getElementById('tab-overview') || document.querySelector('main');
    if (!host) return;

    let slot = document.getElementById('hb-cq-mem-slot');
    if (!slot) { slot = document.createElement('div'); slot.id = 'hb-cq-mem-slot'; host.prepend(slot); }

    const done = C.hasDoneToday(mem.code);
    const prevWin = C.prevBoard.find(r => r.member_code === mem.code && Number(r.rank_no) <= 3);
    let html = '';
    if (prevWin) {
      html += `<div class="hcq-mem-cta" style="background:linear-gradient(125deg,#061838,#9A6B16)">
        <div><div style="font-size:10px;font-weight:800;color:#F5DC7B!important">🏆 TOP-3 QUIZ CERTIFICATE (${C.prevMonthKey})</div><div style="font-size:13.5px;font-weight:900">গত মাসে আপনি #${_bn(prevWin.rank_no)} হয়েছেন (${prevWin.total_marks}/150)!</div></div>
        <button type="button" class="hcq-mem-btn" onclick="window.hbCQCert('${_e(prevWin.member_code)}')">📜 সার্টিফিকেট দেখুন</button>
      </div>`;
    }
    // Auto-Hides Completely Once Submitted Today!
    if (!done) {
      html += `<div class="hcq-mem-cta">
        <div><div style="font-size:10.5px;font-weight:800;color:#F5DC7B!important">🧠 DAILY AUTO QUIZ • ২-স্ট্রাইক অ্যান্টি-চিট</div><div style="font-size:14px;font-weight:900">আজকের ৫ প্রশ্নের কুইজ এখনো দেওয়া হয়নি!</div></div>
        <button type="button" class="hcq-mem-btn" onclick="window.hbStartQuiz('${_e(mem.code)}')">🚀 আজকের কুইজ সাবমিট করুন</button>
      </div>`;
    }
    slot.innerHTML = html;
  }

  C.refreshAll = () => { syncHomePage(); syncMemberPage(); };

  async function boot() {
    await C.loadData();
    C.refreshAll();
    const orig = window.hgSelectUnit;
    if (typeof orig === 'function' && !orig.__cq31) {
      window.hgSelectUnit = function () { const r = orig.apply(this, arguments); setTimeout(syncHomePage, 50); return r; };
      window.hgSelectUnit.__cq31 = true;
    }
    document.addEventListener('change', e => { if (e.target?.id === 'hg-unit-sel') setTimeout(syncHomePage, 80); });
    window.addEventListener('hashchange', () => setTimeout(syncHomePage, 80));
    setTimeout(C.refreshAll, 1200);
    if (location.pathname.toLowerCase().includes('member')) setInterval(syncMemberPage, 2500);
  }

  if (document.readyState === 'loading') window.addEventListener('DOMContentLoaded', () => setTimeout(boot, 350));
  else setTimeout(boot, 350);
})();
