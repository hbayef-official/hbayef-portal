/* HBAYEF Daily 5-Q Non-Repeating Auto Quiz + 13-Tier GPA + Month-End Profile Top-3 Cert (hb-quiz.js v24 — Block 1) */
(function () {
  if (window.__HB_QUIZ_V24) return;
  window.__HB_QUIZ_V24 = true;

  // Exact 13-Tier Grading Scale out of 150 Marks + Max 30 Board Points (Marks / 5)
  window.hbQuizGrade150 = function (raw) {
    const m = Math.max(0, Math.min(150, Number(raw || 0)));
    const bp = Number((m / 5).toFixed(2));
    const table = [
      [140, 'A+', '5.00'], [130, 'A', '4.50'], [120, 'A−', '4.00'],
      [110, 'B+', '3.50'], [100, 'B', '3.25'], [90,  'B−', '3.00'],
      [80,  'C+', '2.75'], [70,  'C', '2.50'], [60,  'C−', '2.00'],
      [40,  'D+', '1.50'], [20,  'D', '1.00'], [5,   'D−', '0.50'], [0, 'F', '0.00']
    ];
    const row = table.find(r => m >= r[0]) || [0, 'F', '0.00'];
    return { marks: m, grade: row[1], gpa: row[2], boardPoints: bp };
  };

  // Procedural Daily Math/IQ Generator (100% Unique Every Single Day — Never Repeats!)
  function makeDailyMathQ(daySeed) {
    const type = daySeed % 3;
    const a = 12 + (daySeed * 7) % 35, b = 6 + (daySeed * 11) % 24, c = 3 + (daySeed * 5) % 9;
    let q = '', ans = 0;
    if (type === 0) { ans = a * c + b; q = `সরল করুন: (${a} × ${c}) + ${b} = কত?`; }
    else if (type === 1) { const pct = [10, 20, 25, 50][daySeed % 4], base = (10 + (daySeed % 18)) * 20; ans = (base * pct) / 100; q = `${base} এর ${pct}% = কত?`; }
    else { const d1 = 4 + (daySeed % 7); ans = a + d1 * 4; q = `ধারাটির পরবর্তী সংখ্যা কত? ${a}, ${a + d1}, ${a + d1 * 2}, ${a + d1 * 3}, ?`; }
    const bn = s => String(s).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
    const rawOpts = [ans, ans + 4, Math.max(1, ans - 3), ans + 9];
    const pos = daySeed % 4;
    const opts = rawOpts.map((_, i) => bn(rawOpts[(i + 4 - pos) % 4]));
    return { c: 'গণিত ও যুক্তি', q: bn(q), o: opts, a: pos };
  }

  const FALLBACK_BANK = [
    { c:'সাম্প্রতিক', q:'২০২৬ সালের ফিফা ফুটবল বিশ্বকাপ যৌথভাবে কোন তিনটি দেশে অনুষ্ঠিত হয়?', o:['যুক্তরাষ্ট্র, কানাডা ও মেক্সিকো','ব্রাজিল, আর্জেন্টিনা ও উরুগুয়ে','ফ্রান্স, জার্মানি ও স্পেন','জাপান, কোরিয়া ও অস্ট্রেলিয়া'], a:0 },
    { c:'বাংলা', q:'বাংলা সাহিত্যের প্রথম সার্থক উপন্যাস ‘দুর্গেশনন্দিনী’-এর রচয়িতা কে?', o:['রবীন্দ্রনাথ ঠাকুর','বঙ্কিমচন্দ্র চট্টোপাধ্যায়','শরৎচন্দ্র চট্টোপাধ্যায়','মাইকেল মধুসূদন দত্ত'], a:1 },
    { c:'ইংরেজি', q:'Choose the correct synonym of the word "Benevolent":', o:['Cruel','Kind','Lazy','Strict'], a:1 },
    { c:'বিজ্ঞান', q:'মানবদেহের সবচেয়ে বড় অঙ্গ (Organ) কোনটি?', o:['হৃৎপিণ্ড','যকৃত','ত্বক','ফুসফুস'], a:2 },
    { c:'ভূগোল', q:'পৃথিবীর বৃহত্তম মহাসাগর কোনটি?', o:['আটলান্টিক','ভারত','প্রশান্ত','আর্কটিক'], a:2 },
    { c:'জাতীয়', q:'বাংলাদেশের প্রথম মেট্রোরেল (MRT Line-6) কোন দুটি স্থানের মধ্যে চলে?', o:['উত্তরা উত্তর থেকে মতিঝিল','গাজীপুর থেকে সায়েদাবাদ','মিরপুর থেকে নারায়ণগঞ্জ','এয়ারপোর্ট থেকে কমলাপুর'], a:0 },
    { c:'আন্তর্জাতিক', q:'জাতিসংঘের (UN) সদর দপ্তর কোথায় অবস্থিত?', o:['জেনেভা','প্যারিস','নিউইয়র্ক','লন্ডন'], a:2 },
    { c:'সমাজ', q:'আন্তর্জাতিক যুব দিবস (International Youth Day) পালিত হয় কবে?', o:['১২ আগস্ট','২১ ফেব্রুয়ারি','৫ জুন','১০ ডিসেম্বর'], a:0 },
    { c:'বিজ্ঞান', q:'রক্তের কোন গ্রুপকে ‘সর্বজনীন দাতা’ (Universal Donor) বলা হয়?', o:['AB+','A+','O-','B-'], a:2 },
    { c:'ইংরেজি', q:'Identify the correct spelling:', o:['Accomodation','Accommodation','Acommodation','Accommodetion'], a:1 },
    { c:'জাতীয়', q:'পদ্মা বহুমুখী সেতুর মূল দৈর্ঘ্য কত কিলোমিটার?', o:['৫.১৫ কিমি','৬.১৫ কিমি','৭.২৫ কিমি','৪.৮০ কিমি'], a:1 },
    { c:'সাম্প্রতিক', q:'২০২৮ সালের গ্রীষ্মকালীন অলিম্পিক কোন শহরে অনুষ্ঠিত হবে?', o:['টোকিও','লস অ্যাঞ্জেলেস','প্যারিস','দোহা'], a:1 },
    { c:'বাংলা', q:'‘নকশী কাঁথার মাঠ’ কাব্যগ্রন্থের কবি কে?', o:['জীবনানন্দ দাশ','জসীমউদ্দীন','শামসুর রাহমান','সুকান্ত ভট্টাচার্য'], a:1 },
    { c:'ভূগোল', q:'সুন্দরবন কত সালে ইউনেস্কো বিশ্ব ঐতিহ্যের স্বীকৃতি পায়?', o:['১৯৯৫','১৯৯৭','২০০০','১৯৯১'], a:1 },
    { c:'বিজ্ঞান', q:'সূর্যের আলো থেকে মানবদেহে কোন ভিটামিন তৈরি হয়?', o:['ভিটামিন এ','ভিটামিন বি','ভিটামিন সি','ভিটামিন ডি'], a:3 },
    { c:'আন্তর্জাতিক', q:'আন্তর্জাতিক মাতৃভাষা দিবসের স্বীকৃতি দেয় কোন সংস্থা?', o:['UNICEF','WHO','UNESCO','UNDP'], a:2 },
    { c:'সমাজ', q:'বাংলাদেশের সংবিধান কার্যকর হয় কোন তারিখে?', o:['২৬ মার্চ ১৯৭২','১৬ ডিসেম্বর ১৯৭২','৪ নভেম্বর ১৯৭২','১৭ এপ্রিল ১৯৭১'], a:1 },
    { c:'ইংরেজি', q:'"A piece of cake" idiom-টির অর্থ কী?', o:['খুব কঠিন কাজ','খুব সহজ কাজ','সুস্বাদু খাবার','সময় নষ্ট করা'], a:1 },
    { c:'বিজ্ঞান', q:'বায়ুমণ্ডলের কোন স্তর সূর্যের ক্ষতিকর অতিবেগুনি রশ্মি শোষণ করে?', o:['ওজোন স্তর','ট্রপোস্ফিয়ার','আয়নোস্ফিয়ার','থার্মোস্ফিয়ার'], a:0 },
    { c:'জাতীয়', q:'চট্টগ্রাম সমুদ্রবন্দর কোন নদীর তীরে অবস্থিত?', o:['মেঘনা','কর্ণফুলী','হালদা','সাঙ্গু'], a:1 }
  ];

  if (!document.getElementById('hb-qz-css')) {
    const st = document.createElement('style'); st.id = 'hb-qz-css';
    st.textContent = `
      .hq-card{background:#FFF;border:1.5px solid #CBD8E6;border-top:4px solid #00388C;border-radius:13px;padding:13px;color:#0F172A;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif}
      .hq-head{background:linear-gradient(90deg,#061838,#00388C 58%,#006A4E);color:#FFF;padding:9px 12px;border-radius:9px;margin-bottom:10px}
      .hq-stat-strip{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}
      .hq-stat{background:#F0FDF4;border:1px solid #86EFAC;border-radius:8px;padding:6px 4px;text-align:center}
      .hq-stat b{display:block;font-size:13.5px;color:#061838;font-weight:900}.hq-stat small{font-size:10px;color:#006A4E;font-weight:700}
      .hq-q{background:#F8FAFC;border:1px solid #DCE4EE;border-radius:10px;padding:10px;margin-bottom:8px}
      .hq-opts{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:7px}
      @media(max-width:520px){.hq-opts{grid-template-columns:1fr}}
      .hq-opt{display:flex;align-items:center;gap:7px;padding:7px 9px;border-radius:8px;border:1.5px solid #CBD5E1;background:#FFF;color:#061838;font-size:12px;font-weight:700;cursor:pointer;text-align:left}
      .hq-opt.sel{border-color:#00388C;background:#DBEAFE}.hq-opt.ok{border-color:#006A4E;background:#DCFCE7;color:#14532D}.hq-opt.bad{border-color:#D91E36;background:#FEE2E2;color:#991B1B}
      .hq-sub{width:100%;padding:11px;border:none;border-radius:9px;background:#006A4E;color:#FFF;font-size:13.5px;font-weight:800;cursor:pointer;margin-top:4px}
      .hq-lb-row{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-radius:9px;background:#F8FAFC;border:1px solid #CBD5E1;margin-bottom:6px;font-size:12px}
      .hq-lb-row.top3{background:linear-gradient(90deg,#FFFBEB,#FFF);border-color:#D4AF37}
      #hq-cert-modal{position:fixed;inset:0;z-index:9999;background:rgba(3,10,24,.88);display:none;align-items:center;justify-content:center;padding:10px}
      #hq-cert-modal.open{display:flex}
    `;
    document.head.appendChild(st);
  }

  const now = new Date();
  const prevD = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevMonthKey = `${prevD.getFullYear()}-${String(prevD.getMonth() + 1).padStart(2, '0')}`;
  window._HBQ = { FALLBACK_BANK, makeDailyMathQ, qs: [], picks: {}, done: null, board: [], prevBoard: [], dateKey: now.toISOString().slice(0, 10), monthKey: now.toISOString().slice(0, 7), prevMonthKey };
})();
/* HBAYEF Daily Quiz — Permanent Non-Repeating DB Lock & Score Submit (Block 2) */
(function () {
  const Q = window._HBQ; if (!Q) return;
  const _e = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
  const _bn = s => String(s ?? '').replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  const lsKey = () => `hb_dq_done_${Q.dateKey}`;

  function getSavedMember() {
    if (window._HUB?.data?.member) {
      const m = window._HUB.data.member;
      return { code: m.member_code || '', name: m.full_name_en || m.full_name_bn || '' };
    }
    try {
      const raw = localStorage.getItem('hb_member_session') || localStorage.getItem('hb_member_creds');
      if (raw) { const j = JSON.parse(raw); return { code: j.member_code || j.code || j.id || '', name: j.full_name_en || j.name || '' }; }
    } catch (_) {}
    return { code: localStorage.getItem('hb_dq_code') || '', name: localStorage.getItem('hb_dq_name') || '' };
  }

  async function loadQuizAndBoard() {
    if (Q.qs.length !== 5) {
      const picked = [];
      const daySeed = Math.floor(Date.now() / 864e5);

      // 1. Fetch today's already-locked DB questions; if < 4, lock fresh unused ones permanently to today!
      if (typeof sb !== 'undefined') {
        try {
          const { data: locked } = await sb.from('portal_daily_quiz_bank').select('*').eq('is_active', true).eq('used_on_date', Q.dateKey).limit(5);
          (locked || []).forEach(r => picked.push({ c: r.category || 'সাম্প্রতিক', q: r.question, o: [r.option_a, r.option_b, r.option_c, r.option_d], a: Number(r.correct_idx || 0) }));
          if (picked.length < 4) {
            const { data: fresh } = await sb.from('portal_daily_quiz_bank').select('*').eq('is_active', true).is('used_on_date', null).order('created_at', { ascending: true }).limit(4 - picked.length);
            if (Array.isArray(fresh) && fresh.length) {
              const ids = fresh.map(r => r.id);
              sb.from('portal_daily_quiz_bank').update({ used_on_date: Q.dateKey }).in('id', ids).then(() => {}).catch(() => {});
              fresh.forEach(r => picked.push({ c: r.category || 'সাম্প্রতিক', q: r.question, o: [r.option_a, r.option_b, r.option_c, r.option_d], a: Number(r.correct_idx || 0) }));
            }
          }
        } catch (_) {}
      }

      // 2. Always include 1 freshly generated daily Math/IQ question (Never repeats!)
      if (picked.length < 5) picked.push(Q.makeDailyMathQ(daySeed));

      // 3. Fill any remaining slots from diverse fallback bank using daily offset
      const start = (daySeed * 4) % Q.FALLBACK_BANK.length;
      for (let i = 0; picked.length < 5 && i < Q.FALLBACK_BANK.length; i++) {
        const it = Q.FALLBACK_BANK[(start + i) % Q.FALLBACK_BANK.length];
        if (!picked.some(p => p.q === it.q)) picked.push(it);
      }
      Q.qs = picked.slice(0, 5);
      try { const sv = JSON.parse(localStorage.getItem(lsKey()) || 'null'); if (sv) Q.done = sv; } catch (_) {}
    }

    if (typeof sb !== 'undefined') {
      const [curR, prvR] = await Promise.allSettled([
        sb.rpc('get_monthly_daily_quiz_board', { p_month: Q.monthKey }),
        sb.rpc('get_monthly_daily_quiz_board', { p_month: Q.prevMonthKey })
      ]);
      if (curR.status === 'fulfilled' && Array.isArray(curR.value.data)) Q.board = curR.value.data;
      if (prvR.status === 'fulfilled' && Array.isArray(prvR.value.data)) Q.prevBoard = prvR.value.data;
    }
  }

  window.hbQuizPick = (slotId, qi, oi) => { if (!Q.done) { Q.picks[qi] = oi; window.hbRenderQuizBox(slotId); } };

  window.hbQuizSubmit = async function (slotId) {
    if (Q.done) return;
    if (Object.keys(Q.picks).length < Q.qs.length) {
      return typeof hbToast === 'function' ? hbToast('৫টি প্রশ্নেরই উত্তর নির্বাচন করুন।', 'error') : alert('৫টি প্রশ্নেরই উত্তর দিন।');
    }
    const mem = getSavedMember();
    const inpCode = (document.getElementById(`hq-code-${slotId}`)?.value || mem.code || '').trim().toUpperCase();
    let score = 0;
    Q.qs.forEach((q, i) => { if (Number(Q.picks[i]) === Number(q.a)) score++; });

    let savedMsg = 'অনুশীলন সম্পন্ন! মেম্বার আইডি দিলে ১৫০-নম্বরের মাসিক তালিকা ও ৩০ বোর্ড পয়েন্টে যুক্ত হবে।';
    if (inpCode) {
      localStorage.setItem('hb_dq_code', inpCode);
      if (typeof sb !== 'undefined') {
        try {
          let mName = mem.name;
          if (!mName) {
            const { data: mr } = await sb.from('members').select('full_name_en,full_name_bn').ilike('member_code', inpCode).maybeSingle();
            if (mr) mName = mr.full_name_en || mr.full_name_bn || inpCode;
          }
          const { error } = await sb.from('portal_daily_quiz_attempts').insert({
            quiz_date: Q.dateKey, member_code: inpCode, member_name: mName || inpCode, score, total_q: 5
          });
          if (!error) savedMsg = `✅ ${inpCode}: আজকের ${_bn(score)}/৫ নম্বর সেভ হয়েছে (+${(score / 5).toFixed(1)} বোর্ড পয়েন্ট)!`;
          else if (error.code === '23505') savedMsg = `ℹ️ ${inpCode} আজকের কুইজ ইতিমধ্যে দিয়েছেন।`;
        } catch (_) {}
      }
    }
    Q.done = { score, picks: Object.assign({}, Q.picks), msg: savedMsg };
    try { localStorage.setItem(lsKey(), JSON.stringify(Q.done)); } catch (_) {}
    await loadQuizAndBoard();
    document.querySelectorAll('[data-hb-quiz-slot]').forEach(el => window.hbRenderQuizBox(el.id));
  };

  Q.getSavedMember = getSavedMember;
  Q.loadQuizAndBoard = loadQuizAndBoard;
})();
/* HBAYEF Daily Quiz — UI Renderer & Month-End Profile-Only Top-3 Certificate (Block 3) */
(function () {
  const Q = window._HBQ; if (!Q) return;
  const _e = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
  const _bn = s => String(s ?? '').replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);

  window.hbRenderQuizBox = function (slotId) {
    const el = document.getElementById(slotId); if (!el || !Q.qs.length) return;
    const isProfile = el.getAttribute('data-quiz-mode') === 'profile';
    const mem = Q.getSavedMember(), done = Q.done, picks = done ? done.picks : Q.picks;
    const myCode = (mem.code || '').toUpperCase();
    const myRow = myCode ? Q.board.find(r => r.member_code === myCode) : null;
    const myG = myRow ? window.hbQuizGrade150(myRow.total_marks) : null;

    // Month-End Certificate unlocks ONLY inside Member Profile for Previous Completed Month's Top 3!
    const myPrevWin = (isProfile && myCode) ? Q.prevBoard.find(r => r.member_code === myCode && Number(r.rank_no) <= 3) : null;
    const letters = ['ক', 'খ', 'গ', 'ঘ'];

    el.innerHTML = `<div class="hq-card">
      <div class="hq-head">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
          <b style="font-size:14px">🧠 দৈনিক ৫ প্রশ্নের অটো কুইজ</b>
          <span style="font-size:10px;background:rgba(255,255,255,.18);padding:2px 8px;border-radius:99px">মাসিক ১৫০ নম্বর • ৩০ বোর্ড পয়েন্ট</span>
        </div>
        <div style="font-size:10.5px;color:#D1FAE5;margin-top:2px">Education, Culture &amp; Competition Committee • মাস শেষে সেরা ৩ জনের প্রোফাইলে সার্টিফিকেট</div>
      </div>

      ${myPrevWin ? `<div style="background:linear-gradient(125deg,#061838,#9A6B16);color:#FFF;border:2px solid #D4AF37;border-radius:11px;padding:11px 12px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:8px">
        <div>
          <div style="font-size:10px;font-weight:800;color:#F5DC7B">🏆 COMPLETED MONTH TOP-3 CERTIFICATE UNLOCKED (${Q.prevMonthKey})</div>
          <div style="font-size:13.5px;font-weight:900;margin-top:2px">অভিনন্দন! আপনি গত মাসে #${_bn(myPrevWin.rank_no)} স্থান অর্জন করেছেন (${myPrevWin.total_marks}/150)</div>
        </div>
        <button type="button" onclick="window.hbOpenQuizCert('${_e(myPrevWin.member_code)}','${Q.prevMonthKey}')" style="background:#FFF;color:#061838;border:none;border-radius:8px;padding:7px 11px;font-size:11.5px;font-weight:900;cursor:pointer;white-space:nowrap">📜 সার্টিফিকেট</button>
      </div>` : ''}

      ${myRow ? `<div class="hq-stat-strip">
        <div class="hq-stat"><b>${_bn(myRow.total_marks)} / ১৫০</b><small>চলতি মাস (#${_bn(myRow.rank_no)})</small></div>
        <div class="hq-stat"><b>${myG.grade} (${myG.gpa})</b><small>গ্রেড ও জিপিএ</small></div>
        <div class="hq-stat"><b>${_bn(myG.boardPoints)} / ৩০</b><small>বোর্ড পয়েন্ট</small></div>
      </div>` : ''}

      ${!done ? `<div style="margin-bottom:9px"><input id="hq-code-${slotId}" style="width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1.5px solid #94A3B8;font-size:12px;font-weight:700;background:#F8FAFC;color:#061838" placeholder="আপনার মেম্বার আইডি (যেমন: FCC271)" value="${_e(mem.code)}" ${isProfile && mem.code ? 'readonly' : ''} /></div>` : `<div style="background:#DCFCE7;border:1.5px solid #006A4E;border-radius:9px;padding:9px 11px;margin-bottom:10px;color:#14532D;font-size:12.5px;font-weight:800">🎉 আজকের স্কোর: ${_bn(done.score)} / ৫<div style="font-size:11px;font-weight:700;margin-top:3px">${_e(done.msg)}</div></div>`}

      ${Q.qs.map((q, qi) => `<div class="hq-q">
        <div style="font-size:12.5px;font-weight:800;color:#061838"><span style="color:#006A4E">[${_e(q.c)}]</span> ${_bn(qi + 1)}. ${_e(q.q)}</div>
        <div class="hq-opts">${q.o.map((opt, oi) => {
          let cls = 'hq-opt';
          if (done) { if (oi === q.a) cls += ' ok'; else if (Number(picks[qi]) === oi) cls += ' bad'; }
          else if (Number(picks[qi]) === oi) cls += ' sel';
          return `<button type="button" class="${cls}" onclick="window.hbQuizPick('${slotId}',${qi},${oi})"><span>${letters[oi]}.</span><span>${_e(opt)}</span></button>`;
        }).join('')}</div>
      </div>`).join('')}

      ${!done ? `<button type="button" class="hq-sub" onclick="window.hbQuizSubmit('${slotId}')">✓ উত্তর সাবমিট করুন (৫ নম্বর)</button>` : ''}

      <div style="margin-top:11px;padding-top:10px;border-top:1.5px dashed #CBD5E1">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px"><b style="font-size:12px;color:#061838">🏆 চলতি মাসের সেরা ৩ (লাইভ র‍্যাংক)</b><span style="font-size:10.5px;color:#006A4E;font-weight:800">${Q.monthKey}</span></div>
        ${Q.board.length ? Q.board.slice(0, 3).map((r, i) => {
          const g = window.hbQuizGrade150(r.total_marks);
          return `<div class="hq-lb-row top3"><div><b>${['🥇','🥈','🥉'][i]} ${_e(r.full_name_en)}</b> <small style="color:#475569">(${_e(r.member_code)})</small><div style="font-size:10.5px;color:#006A4E;font-weight:700">${r.total_marks}/150 • Grade ${g.grade} (GPA ${g.gpa}) • +${g.boardPoints} Board Pts</div></div></div>`;
        }).join('') : '<div style="font-size:11.5px;color:#64748B;text-align:center;padding:5px">এই মাসে এখনো কেউ কুইজ জমা দেয়নি।</div>'}
      </div>
    </div>`;
  };

  window.hbOpenQuizCert = async function (code, ymKey, customRow) {
    const src = ymKey === Q.monthKey ? Q.board : Q.prevBoard;
    const r = customRow || src.find(x => x.member_code === String(code || '').toUpperCase());
    if (!r || Number(r.rank_no) > 3) return alert('শুধুমাত্র মাসিক সেরা ৩ জন এই সার্টিফিকেট পাবেন।');
    const g = window.hbQuizGrade150(r.total_marks);
    const rankTxt = Number(r.rank_no) === 1 ? '1ST PLACE (CHAMPION)' : (Number(r.rank_no) === 2 ? '2ND PLACE (1ST RUNNER-UP)' : '3RD PLACE (2ND RUNNER-UP)');
    const rawLogo = window.HB_ORG_MAP?.HBAYEF?.logo_url || './icon.svg';
    const logo = (typeof window.hbStripWhiteBg === 'function') ? await window.hbStripWhiteBg(rawLogo, 228) : rawLogo;
    const commLogo = window.HB_ORG_MAP?.comm_edu?.logo_url ? ((typeof window.hbStripWhiteBg === 'function') ? await window.hbStripWhiteBg(window.HB_ORG_MAP.comm_edu.logo_url, 228) : window.HB_ORG_MAP.comm_edu.logo_url) : '';
    const mLbl = new Date((ymKey || Q.prevMonthKey) + '-01').toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    let modal = document.getElementById('hq-cert-modal');
    if (!modal) { modal = document.createElement('div'); modal.id = 'hq-cert-modal'; modal.onclick = e => { if (e.target === modal) modal.classList.remove('open'); }; document.body.appendChild(modal); }
    modal.innerHTML = `<div style="max-width:640px;width:100%;background:#FFF;border-radius:14px;padding:12px;max-height:92vh;overflow-y:auto">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <b style="color:#061838;font-size:13.5px">📜 Monthly Quiz Top-3 Certificate (${mLbl})</b>
        <div style="display:flex;gap:6px"><button onclick="window.print()" style="background:#006A4E;color:#FFF;border:none;border-radius:7px;padding:5px 11px;font-size:11.5px;font-weight:800;cursor:pointer">🖨️ Print / PDF</button><button onclick="document.getElementById('hq-cert-modal').classList.remove('open')" style="background:#D91E36;color:#FFF;border:none;border-radius:7px;padding:5px 10px;font-size:11.5px;font-weight:800;cursor:pointer">Close</button></div>
      </div>
      <div id="doc-sheet" style="background:#FFFDF7;border:6px double #061838;outline:2px solid #D4AF37;outline-offset:-12px;padding:24px 18px;text-align:center;color:#061838;font-family:'Plus Jakarta Sans',Georgia,serif">
        <div style="display:flex;justify-content:center;align-items:center;gap:14px;margin-bottom:8px"><img src="${_e(logo)}" style="height:52px;object-fit:contain">${commLogo ? `<span style="width:1.5px;height:36px;background:#D4AF37"></span><img src="${_e(commLogo)}" style="height:48px;object-fit:contain">` : ''}</div>
        <div style="font-size:10.5px;font-weight:800;letter-spacing:1.3px;color:#006A4E">HRIDOY BARUA AKASH YOUTH &amp; EDUCATION FOUNDATION (HBAYEF)</div>
        <div style="font-size:12px;font-weight:800;color:#00388C;margin-top:2px">Education, Culture &amp; Competition Committee</div>
        <div style="font-size:23px;font-weight:900;letter-spacing:1.4px;color:#061838;margin:10px 0 4px">CERTIFICATE OF EXCELLENCE</div>
        <div style="display:inline-block;background:#061838;color:#F5DC7B;padding:4px 14px;border-radius:99px;font-size:11px;font-weight:800">${rankTxt} • ${mLbl.toUpperCase()}</div>
        <div style="font-size:12px;color:#475569;margin-top:13px">This prestigious certificate is proudly awarded to</div>
        <div style="font-size:27px;font-weight:900;color:#061838;margin:6px 0 2px;text-transform:uppercase">${_e(r.full_name_en)}</div>
        <div style="font-size:11.5px;font-weight:700;color:#006A4E">Member ID: ${_e(r.member_code)} • Address: ${_e(r.address || 'Bangladesh')}</div>
        <div style="font-size:12px;color:#334155;margin:10px auto;max-width:480px;line-height:1.5">for securing a <b>Top 3 Position</b> in the <b>Monthly Daily Current Affairs &amp; General Knowledge Quiz</b> (${mLbl}).</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:450px;margin:12px auto">
          <div style="background:#F8FAFC;border:1.5px solid #CBD5E1;border-radius:8px;padding:7px"><div style="font-size:9.5px;color:#64748B;font-weight:700">OBTAINED MARKS</div><div style="font-size:16px;font-weight:900">${g.marks} / 150</div></div>
          <div style="background:#FFFBEB;border:1.5px solid #D4AF37;border-radius:8px;padding:7px"><div style="font-size:9.5px;color:#9A6B16;font-weight:700">GRADE &amp; GPA</div><div style="font-size:16px;font-weight:900">${g.grade} (${g.gpa})</div></div>
          <div style="background:#F0FDF4;border:1.5px solid #006A4E;border-radius:8px;padding:7px"><div style="font-size:9.5px;color:#006A4E;font-weight:700">BOARD POINTS</div><div style="font-size:16px;font-weight:900;color:#006A4E">+${g.boardPoints} / 30</div></div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:20px;padding-top:10px;border-top:1px solid #E2E8F0;font-size:10.5px;color:#475569">
          <div style="text-align:left"><b style="color:#061838">Convener</b><br>Education, Culture &amp; Competition Committee</div>
          <div>Issued: ${new Date().toLocaleDateString('en-GB')}</div>
          <div style="text-align:right"><b style="color:#061838">Hridoy Barua Akash</b><br>Founder, Chairman &amp; CEO, HBAYEF</div>
        </div>
      </div>
    </div>`;
    modal.classList.add('open');
  };

  window.hbMountDailyQuiz = async function (slotId, mode = 'public') {
    const el = document.getElementById(slotId); if (!el) return;
    el.setAttribute('data-hb-quiz-slot', '1');
    el.setAttribute('data-quiz-mode', mode);
    await Q.loadQuizAndBoard();
    window.hbRenderQuizBox(slotId);
  };

  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
      document.querySelectorAll('[data-hb-quiz-slot]').forEach(el => {
        if (el.id) window.hbMountDailyQuiz(el.id, el.getAttribute('data-quiz-mode') || 'public');
      });
    }, 600);
  });
})();
