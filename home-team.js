/* HBAYEF Foundation OS — Final Ministry Portal, Dedicated Sub-Portals & Dignified Single-Column Showcase (home-team.js) */
(function () {
  const UNITS = [
    { key: 'HBAYEF', name: 'HBAYEF (মূল ফাউন্ডেশন)', en: 'Hridoy Barua Akash Youth & Education Foundation', group: 'main', leadKey: 'home_leadership', slogan: 'শিক্ষা, নেতৃত্ব, প্রতিভা বিকাশ ও সামাজিক কল্যাণের কেন্দ্রীয় প্ল্যাটফর্ম', highlights: ['৩টি অঙ্গসংগঠন', '৬টি বিশেষায়িত কমিটি', '৯টি বার্ষিক ইভেন্ট', 'ডিজিটাল সনদ যাচাই'] },
    { key: 'TALENTOVA', name: 'TALENTOVA', en: 'Official Wing of HBAYEF', group: 'wing', leadKey: 'talentova', slogan: 'প্রতিভার নতুন দিগন্ত • A New Horizon of Talent', highlights: ['National Knowledge Quiz', 'Battle of Knowledge', 'General Knowledge Examination'] },
    { key: 'GENIUS X', name: 'GENIUS X', en: 'Official Wing of HBAYEF', group: 'wing', leadKey: 'genius_x', slogan: 'মেধার নতুন সংজ্ঞা • Redefining Brilliance', highlights: ['Genius Challenge', 'Elite Genius', 'Ultimate Genius Challenge'] },
    { key: 'NB EXCELSTAR PLATFORM', name: 'NB EXCELSTAR PLATFORM', en: 'Official Wing of HBAYEF', group: 'wing', leadKey: 'nb_excelstar', slogan: 'উৎকর্ষের নতুন ঠিকানা • The New Home of Excellence', highlights: ['Quiznova', 'Knowledge Masters', 'National Merit Examination'] },
    { key: 'comm_exam', name: 'পরীক্ষা ও মূল্যায়ন কমিটি', en: 'Examination & Evaluation Committee', group: 'comm', leadKey: 'comm_exam', slogan: 'স্বচ্ছ পরীক্ষা, মেধা যাচাই ও নির্ভুল ৫.০০ GPA মূল্যায়ন', highlights: ['অলিম্পিয়াড ও কুইজ', 'প্রশ্নব্যাংক প্রণয়ন', 'স্বচ্ছ ফলাফল ও সনদ'] },
    { key: 'comm_blood', name: 'স্বেচ্ছায় রক্তদান কমিটি', en: 'Voluntary Blood Donation Committee', group: 'comm', leadKey: 'comm_blood', slogan: 'মানবতার তরে রক্তদান — একটি জীবন, একটি হাসি', highlights: ['জরুরি রক্তদাতা সমন্বয়', 'রক্তদান সচেতনতা', 'ডোনার ডাটাবেজ'] },
    { key: 'comm_env', name: 'পরিবেশ সুরক্ষা, উন্নয়ন ও বৃক্ষরোপণ কমিটি', en: 'Environment & Tree Plantation Committee', group: 'comm', leadKey: 'comm_env', slogan: 'সবুজ পৃথিবী, নিরাপদ ভবিষ্যৎ — বৃক্ষরোপণে তরুণ সমাজ', highlights: ['বৃক্ষরোপণ অভিযান', 'প্লাস্টিক বর্জন', 'জলবায়ু সচেতনতা'] },
    { key: 'comm_winter', name: 'পথশিশু সহায়তা ও শীতবস্ত্র বিতরণ কমিটি', en: 'Street Children & Winter Relief Committee', group: 'comm', leadKey: 'comm_winter', slogan: 'উষ্ণতার বন্ধনে মানবতা — অসহায় শিশুদের পাশে আমরা', highlights: ['শীতবস্ত্র বিতরণ', 'শিক্ষা উপকরণ', 'মানবিক সহায়তা'] },
    { key: 'comm_health', name: 'স্বাস্থ্যসেবা ও সচেতনতা কমিটি', en: 'Healthcare & Awareness Committee', group: 'comm', leadKey: 'comm_health', slogan: 'সুস্থ দেহ, সুন্দর মন — সবার জন্য স্বাস্থ্য সচেতনতা', highlights: ['স্বাস্থ্য ক্যাম্পেইন', 'মৌসুমি রোগ প্রতিরোধ', 'মানসিক স্বাস্থ্য'] },
    { key: 'comm_youth', name: 'যুব উন্নয়ন ও দক্ষতা বিকাশ কমিটি', en: 'Youth Development & Skill Building Committee', group: 'comm', leadKey: 'comm_youth', slogan: 'দক্ষ তরুণ, সমৃদ্ধ দেশ — নেতৃত্ব ও ক্যারিয়ার গঠনে এগিয়ে', highlights: ['স্পোকেন ইংলিশ', 'নেতৃত্ব প্রশিক্ষণ', 'আইটি ও সৃজনশীল দক্ষতা'] }
  ];

  const GOV_HOTLINES = [
    ['সরকারি তথ্য', '৩৩৩', '333'], ['জরুরি সেবা', '৯৯৯', '999'], ['ফায়ার সার্ভিস', '১০২', '102'],
    ['নারী ও শিশু', '১০৯', '109'], ['দুদক', '১০৬', '106'], ['সুপ্রীম কোর্ট', '১০৩', '103'],
    ['বিআরটিএ', '১৬১০৭', '16107'], ['দুর্যোগ বার্তা', '১০৯০', '1090'], ['স্মার্ট ভূমি', '১৬১২২', '16122']
  ];

  const _e = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const _bn = s => String(s ?? '').replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
  const _st = { unit: 'HBAYEF', galCat: 'all', team: [], mems: [], memPhotos: {}, countdowns: [], gallery: [], bestMonth: null, bestYear: null, bdayMin: false, cdTimer: null };
  window._HB_UNITS = UNITS;

  function injectCSS() {
    if (document.getElementById('hb-portal-css')) return;
    const st = document.createElement('style');
    st.id = 'hb-portal-css';
    st.textContent = `
      .hb-vf-inp{width:100%;box-sizing:border-box;text-align:center;font-size:15px;font-weight:800;letter-spacing:.9px;padding:12px;border:1.5px solid #CBD5E1;border-radius:10px;color:#061838;background:#F8FAFC;font-family:monospace;outline:none}
      .hb-vf-inp:focus{border-color:#006A4E;background:#FFF}
      .hb-vf-btn{width:100%;margin-top:9px;padding:12px;border:none;border-radius:10px;background:#0B2142;color:#FFF;font-size:14.5px;font-weight:800;cursor:pointer}
      .hb-vf-card{margin-top:14px;background:#FFF;color:#061838;border-radius:12px;border:1px solid #D6E0EB;border-top:4px solid #006A4E;padding:18px 16px;box-shadow:0 8px 22px rgba(6,24,56,.08)}
      .hb-vf-pill{display:inline-flex;align-items:center;gap:6px;background:#DCFCE7;color:#14532D;padding:5px 13px;border-radius:99px;font-size:12.5px;font-weight:800}
      .hb-vf-pill.err{background:#FEE2E2;color:#991B1B}
      .hb-vf-head{display:flex;align-items:center;gap:12px;margin:14px 0 10px;padding-bottom:12px;border-bottom:1.5px dashed #E2E8F0}
      .hb-vf-photo{width:74px;height:90px;border-radius:9px;object-fit:cover;object-position:top center;border:2px solid #0B2142;background:#E8EFF9;flex-shrink:0}
      .hb-vf-row{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding:9px 0;border-bottom:1px dashed #E2E8F0;font-size:13px}
      .hb-vf-lbl{color:#475569;font-weight:700;min-width:86px;flex-shrink:0}
      .hb-vf-val{color:#061838;font-weight:800;text-align:right;word-break:break-word}
      .hb-vf-foot{margin-top:12px;font-size:11.5px;color:#475569;line-height:1.55}

      body.hb-gov-home{background:#EAF0F6!important;background-image:none!important;color:#0F172A!important;margin:0;padding:0;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif}
      body.hb-gov-home > header.site-header,body.hb-gov-home > main,body.hb-gov-home > footer.site-footer{display:none!important}
      .hg-topbar{background:var(--hb-bar,#006A4E);color:#FFF;padding:9px 14px;border-bottom:3px solid #D4AF37}
      .hg-in{max-width:1040px;margin:0 auto}
      .hg-top-flex{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px}
      .hg-clock{font-size:12px;line-height:1.35}
      .hg-clock b{display:block;font-size:13px;color:#FFF;font-weight:800}
      .hg-clock span{color:#D1FAE5;font-size:11.5px;font-weight:700}
      .hg-switch{display:flex;align-items:center;gap:6px;flex:1;max-width:440px}
      .hg-sel{flex:1;padding:8px 10px;border-radius:7px;border:1.5px solid rgba(255,255,255,.45);background:rgba(0,0,0,.24);color:#FFF;font-size:12.5px;font-weight:700;outline:none;min-width:0}
      .hg-sel option,.hg-sel optgroup{background:#061838;color:#FFF}
      .hg-go{padding:8px 14px;border-radius:7px;border:none;background:#D91E36;color:#FFF;font-size:12.5px;font-weight:800;cursor:pointer}

      @keyframes hgSpin{to{transform:rotate(360deg)}}
      .hg-hero{color:#FFF;padding:24px 16px;position:relative;overflow:hidden;border-bottom:3px solid #D4AF37}
      .hg-hero-in{max-width:1040px;margin:0 auto;display:flex;align-items:center;gap:18px;position:relative;z-index:2}
      .hg-logo-orbit{position:relative;width:90px;height:90px;border-radius:22px;padding:4px;display:flex;align-items:center;justify-content:center;flex-shrink:0;overflow:hidden;box-shadow:0 10px 26px rgba(0,0,0,.35)}
      .hg-logo-orbit::before{content:'';position:absolute;inset:-50%;background:conic-gradient(#6DD400,#D4AF37,#38BDF8,#4FA300,#F5DC7B,#6DD400);animation:hgSpin 4.5s linear infinite}
      .hg-logo-inner{position:relative;z-index:2;width:100%;height:100%;border-radius:18px;background:#FFF;padding:6px;box-sizing:border-box;display:flex;align-items:center;justify-content:center}
      .hg-logo-inner img{width:100%;height:100%;object-fit:contain;display:block}

      #hg-mini-sticky{position:fixed;top:0;left:0;right:0;z-index:45;overflow:hidden;border-bottom:2.5px solid #D4AF37;box-shadow:0 6px 20px rgba(6,24,56,.26);transform:translateY(-110%);transition:transform .28s cubic-bezier(.22,1,.36,1)}
      #hg-mini-sticky.show{transform:translateY(0)}
      .hg-mini-in{max-width:1040px;margin:0 auto;padding:7px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;position:relative;z-index:2;color:#FFF}

      .hg-nav{background:#FFF;border-bottom:2px solid var(--hb-bar,#006A4E);box-shadow:0 3px 12px rgba(6,24,56,.07)}
      .hg-nav-in{max-width:1040px;margin:0 auto;padding:8px 12px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}
      .hg-nav-links{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
      .hg-nav a,.hg-nav button{text-decoration:none;font-size:12.5px;font-weight:800;padding:7px 12px;border-radius:8px;color:#061838;background:#F1F5F9;border:1px solid #CBD5E1;cursor:pointer}
      .hg-nav a.pri{background:#006A4E;color:#FFF;border-color:#006A4E}
      .hg-nav a.nav-blue{background:#00388C;color:#FFF;border-color:#00388C}

      .hg-body{max-width:1040px;margin:14px auto 34px;padding:0 12px;display:flex;flex-direction:column;gap:15px}
      .hg-box{background:#FFF;border:1px solid #CBD8E6;border-radius:14px;padding:14px;box-shadow:0 4px 16px rgba(6,24,56,.05);color:#0F172A}
      .hg-bar{background:var(--hb-bar,#006A4E);color:#FFF!important;padding:8px 13px;border-radius:9px;font-size:14px;font-weight:800;display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
      .hg-bar *{color:#FFF!important}
      .hg-bar.navy{background:#061838}
      .hg-bar.gold{background:linear-gradient(90deg,#061838,#9A6B16)}

      .hg-auth-grid{display:grid;grid-template-columns:1fr 1fr;gap:11px}
      .hg-auth-card{border-radius:13px;padding:15px;text-decoration:none;color:#FFF;display:flex;flex-direction:column;gap:4px;cursor:pointer;border:none;text-align:left;box-shadow:0 6px 18px rgba(6,24,56,.14)}
      .hg-auth-card.login{background:linear-gradient(135deg,#006A4E,#2E7D32);border-bottom:4px solid #6DD400}
      .hg-auth-card.reg{background:linear-gradient(135deg,#061838,#00388C);border-bottom:4px solid #D4AF37}

      .hg-best-2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .hg-best-mini{background:#F8FAFC;border:1.5px solid #CBD8E6;border-radius:12px;padding:10px;display:flex;align-items:center;gap:10px;min-width:0}
      .hg-best-mini.gold{background:linear-gradient(135deg,#FFFBEB,#FFFFFF);border-color:#D4AF37}
      .hg-best-ph{width:54px;height:66px;border-radius:9px;object-fit:cover;object-position:top center;border:2px solid #061838;background:#E8EFF9;flex-shrink:0}

      .hg-bday-card{background:linear-gradient(130deg,#061838 0%,#00388C 62%,#006A4E 100%);color:#FFF;border-radius:12px;padding:12px;display:flex;align-items:center;gap:12px;border:1.5px solid #D4AF37;margin-bottom:8px}
      .hg-bday-img{width:62px;height:74px;border-radius:10px;object-fit:cover;object-position:top center;border:2px solid #F5DC7B;background:#071A3E;flex-shrink:0}

      .hg-cd-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:11px}
      .hg-cd-card{background:linear-gradient(135deg,#061838,#0B2E6B);color:#FFF;border-radius:12px;padding:13px;border-top:4px solid #6DD400}
      .hg-cd-nums{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:9px}
      .hg-cd-cell{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);border-radius:8px;padding:6px 3px;text-align:center}
      .hg-cd-cell b{display:block;font-size:18px;color:#6DD400;line-height:1.1}
      .hg-cd-cell small{font-size:10px;color:#F1F5F9;font-weight:700}

      .hg-unit-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(152px,1fr));gap:9px}
      .hg-unit-btn{background:#F8FAFC;border:1.5px solid #CBD8E6;border-radius:11px;padding:11px 9px;text-align:center;cursor:pointer;color:#061838;transition:all .15s}
      .hg-unit-btn:hover{border-color:#006A4E;background:#ECFDF5;transform:translateY(-2px)}
      .hg-pill-row{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}
      .hg-pill{background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.32);color:#FFF;padding:3px 10px;border-radius:99px;font-size:11px;font-weight:700}

      /* Dignified Single-Column One-by-One Leadership Cards (Founder Slightly Bigger, Rest Equal Medium) */
      .hg-lead-stack{display:flex;flex-direction:column;align-items:center;gap:14px}
      .hg-lead-founder{width:100%;max-width:340px;background:#FFF;border:2px solid #D4AF37;border-radius:13px;padding:12px;box-sizing:border-box;box-shadow:0 8px 22px rgba(6,24,56,.1)}
      .hg-lead-one{width:100%;max-width:270px;background:#FFF;border:1.5px solid #CBD5E1;border-radius:12px;padding:11px;box-sizing:border-box;box-shadow:0 5px 15px rgba(6,24,56,.07)}
      .hg-lead-sub{width:100%;max-width:315px;background:#FFF;border:1.5px solid #CBD5E1;border-radius:12px;padding:12px;box-sizing:border-box;box-shadow:0 6px 18px rgba(6,24,56,.08)}
      .hg-lead-frame{width:100%;aspect-ratio:4/5;border-radius:8px;overflow:hidden;background:#E8EFF9;border:1px solid #CBD5E1}
      .hg-lead-frame img{width:100%;height:100%;object-fit:cover;object-position:top center;display:block}

      /* Single-Column Medium Gallery Cards Inside Dedicated Sub-Portals */
      .hg-gal-stack{display:flex;flex-direction:column;align-items:center;gap:14px}
      .hg-gal-one{width:100%;max-width:390px;background:#FFF;border:1.5px solid #CBD5E1;border-radius:12px;overflow:hidden;cursor:pointer;box-shadow:0 5px 16px rgba(6,24,56,.07)}
      .hg-gal-one img{width:100%;aspect-ratio:4/3;object-fit:cover;object-position:top center;display:block;background:#E8EFF9}

      .hg-hot-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}
      .hg-hot-mini{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:8px 5px;background:#F8FAFC;border:1px solid #CFDCE8;border-radius:9px;text-decoration:none;color:#0F172A;gap:2px}
      .hg-hot-mini b{color:#D91E36;font-size:15px;font-weight:900;line-height:1.1}
      .hg-hot-mini span{font-size:10.5px;font-weight:700;color:#1E293B;line-height:1.2}

      #hg-reg-modal,#hg-lb{position:fixed;inset:0;z-index:9998;background:rgba(3,10,24,.84);display:none;align-items:center;justify-content:center;padding:12px}
      #hg-reg-modal.open,#hg-lb.open{display:flex}
      .hg-reg-sheet{width:100%;max-width:600px;max-height:90vh;overflow-y:auto;background:#FFF;color:#061838;border-radius:16px;padding:16px}
      #hg-reg-body .card-3d{background:#FFF!important;color:#061838!important;border:none!important;box-shadow:none!important;padding:0!important}
      #hg-reg-body p,#hg-reg-body label,#hg-reg-body small{color:#1E293B!important;opacity:1!important}
      #hg-reg-body h1,#hg-reg-body h2,#hg-reg-body h3{color:#061838!important}
      #hg-reg-body .inp{background:#F8FAFC!important;color:#061838!important;border:1.5px solid #94A3B8!important;font-weight:600}
      #hg-top-btn{position:fixed;left:12px;bottom:14px;z-index:35;width:36px;height:36px;border-radius:50%;border:1.5px solid #006A4E;background:rgba(255,255,255,.94);color:#006A4E;font-size:16px;font-weight:900;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.18)}

      @media(max-width:680px){.hg-hero-in{flex-direction:column;text-align:center}.hg-auth-grid{grid-template-columns:1fr}.hg-best-mini{flex-direction:column;text-align:center;gap:6px}.hg-nav-links{display:none;width:100%;padding-top:6px}.hg-nav-links.open{display:flex}}
      @media(min-width:681px){.hg-menu-tog{display:none!important}.hg-hot-grid{grid-template-columns:repeat(9,1fr)}}
    `;
    document.head.appendChild(st);
  }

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
      if (!data || data.found === false) { outEl.innerHTML = `<div class="hb-vf-card bn"><span class="hb-vf-pill err">✕ কোনো বৈধ রেকর্ড পাওয়া যায়নি</span><div class="hb-vf-foot">কোড <b>${_e(code)}</b>-এর বিপরীতে কোনো তথ্য পাওয়া যায়নি।</div></div>`; return; }
      if (data.kind === 'member' || data.member_data || data.member) {
        const box = data.member_data || data.data || data; let m = box.member || box.profile || box; let ds = box.designations || data.designations || m.designations || [];
        if ((!m.full_name_en && !m.full_name_bn) || !m.member_code) {
          try { const { data: m2 } = await sb.from('members').select('*').ilike('member_code', code).maybeSingle(); if (m2) { m = Object.assign({}, m, m2); if (!ds.length) { const { data: d2 } = await sb.from('member_designations').select('*').eq('member_id', m2.id); if (d2) ds = d2; } } } catch (_) {}
        }
        const prim = Array.isArray(ds) ? (ds.find(x => x.is_primary) || ds[0]) : null;
        const nameEn = m.full_name_en || m.full_name || '—', nameBn = m.full_name_bn || '';
        const desig = prim ? (prim.title_full || prim.title || 'Board Member') : (m.designation || 'Board Member');
        const org = prim ? (prim.organization || 'HBAYEF') : (m.organization || 'HBAYEF');
        const photo = m.photo_url || '', isFormer = String(m.status || '').toLowerCase() === 'former';
        outEl.innerHTML = `<div class="hb-vf-card bn"><span class="hb-vf-pill ${isFormer ? 'err' : ''}">${isFormer ? '• সাবেক সদস্য' : '✓ বৈধ সদস্য (Verified)'}</span>
          ${photo ? `<div class="hb-vf-head"><img class="hb-vf-photo" src="${_e(photo)}"><div><div style="font-size:16.5px;font-weight:900;color:#061838">${_e(nameEn)}</div>${nameBn ? `<div style="font-size:14px;font-weight:700;color:#006A4E">${_e(nameBn)}</div>` : ''}<div style="font-size:12px;color:#334155">${_e(desig)}</div></div></div>` : '<div style="height:10px"></div>'}
          <div class="hb-vf-row"><span class="hb-vf-lbl">নাম</span><span class="hb-vf-val">${_e(nameBn || nameEn)}${nameBn && nameEn ? '<br><small style="color:#475569">' + _e(nameEn) + '</small>' : ''}</span></div>
          <div class="hb-vf-row"><span class="hb-vf-lbl">পদবী</span><span class="hb-vf-val">${_e(desig)}</span></div>
          <div class="hb-vf-row"><span class="hb-vf-lbl">সংগঠন</span><span class="hb-vf-val">${_e(org)}</span></div>
          <div class="hb-vf-row"><span class="hb-vf-lbl">আইডি কোড</span><span class="hb-vf-val" style="font-family:monospace;color:#00388C">${_e(m.member_code || code.toUpperCase())}</span></div>
          <div class="hb-vf-row" style="border-bottom:none"><span class="hb-vf-lbl">অবস্থা</span><span class="hb-vf-val" style="color:${isFormer ? '#B91C1C' : '#006A4E'}">${isFormer ? 'Former Member' : 'Active & Verified'}</span></div>
          <div class="hb-vf-foot">এই সদস্য পরিচয়টি <b>HBAYEF</b>-এর অফিশিয়াল রেজিস্ট্রি থেকে যাচাইকৃত।</div></div>`;
        return;
      }
      if (data.kind === 'document' || data.document) {
        const d = data.document || data.data || data, arch = !!d.is_archived_deleted, meta = d.meta_json || {};
        outEl.innerHTML = `<div class="hb-vf-card bn"><span class="hb-vf-pill ${arch ? 'err' : ''}">${arch ? '• আর্কাইভকৃত ডকুমেন্ট' : '✓ বৈধ সনদ / ডকুমেন্ট'}</span><div style="height:8px"></div>
          <div class="hb-vf-row"><span class="hb-vf-lbl">নাম</span><span class="hb-vf-val">${_e(d.recipient_name_bn || d.recipient_name)}</span></div>
          ${d.recipient_designation ? `<div class="hb-vf-row"><span class="hb-vf-lbl">পদবী</span><span class="hb-vf-val">${_e(d.recipient_designation)}</span></div>` : ''}
          <div class="hb-vf-row"><span class="hb-vf-lbl">সংগঠন</span><span class="hb-vf-val">${_e(d.organization || 'HBAYEF')}</span></div>
          <div class="hb-vf-row"><span class="hb-vf-lbl">ডকুমেন্ট</span><span class="hb-vf-val">${_e(d.title || d.doc_subtype || '')}</span></div>
          <div class="hb-vf-row"><span class="hb-vf-lbl">তারিখ</span><span class="hb-vf-val">${_e(d.issue_date || '—')}</span></div>
          ${meta.marks_obtained != null ? `<div class="hb-vf-row"><span class="hb-vf-lbl">নম্বর</span><span class="hb-vf-val">${_e(meta.marks_obtained)} / ${_e(meta.marks_total || 100)}</span></div>` : ''}
          <div class="hb-vf-row" style="border-bottom:none"><span class="hb-vf-lbl">যাচাই কোড</span><span class="hb-vf-val" style="font-family:monospace;color:#00388C">${_e(d.serial_no || code)}</span></div></div>`;
        return;
      }
      outEl.innerHTML = `<div class="hb-vf-card bn"><span class="hb-vf-pill">✓ বৈধ নির্বাচনী ভোট রিসিট</span><div class="hb-vf-row" style="border-bottom:none"><span class="hb-vf-lbl">কোড</span><span class="hb-vf-val" style="font-family:monospace">${_e(code)}</span></div></div>`;
    } catch (e) { outEl.innerHTML = `<div class="hb-vf-card bn"><span class="hb-vf-pill err">✕ ত্রুটি: ${_e(e.message)}</span></div>`; }
  };
    const unitByKey = k => UNITS.find(u => u.key === k) || UNITS[0];
  const unitLogo = k => (window.HB_ORG_MAP?.[k]?.logo_url) || (window.HB_ORG_MAP?.HBAYEF?.logo_url) || './icon.svg';

  function startBanglaClock() {
    const days = ['রবিবার','সোমবার','মঙ্গলবার','বুধবার','বৃহস্পতিবার','শুক্রবার','শনিবার'];
    const mons = ['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
    const tick = () => {
      const el = document.getElementById('hg-clock'); if (!el) return;
      const d = new Date(), h24 = d.getHours(), h12 = (h24 % 12) || 12;
      const per = h24 < 5 ? 'রাত' : (h24 < 12 ? 'সকাল' : (h24 < 15 ? 'দুপুর' : (h24 < 18 ? 'বিকাল' : (h24 < 20 ? 'সন্ধ্যা' : 'রাত'))));
      el.innerHTML = `<b>📅 ${days[d.getDay()]}, ${_bn(d.getDate())} ${mons[d.getMonth()]} ${_bn(d.getFullYear())}</b><span>🕒 ${_bn(String(h12).padStart(2, '0'))}:${_bn(String(d.getMinutes()).padStart(2, '0'))}:${_bn(String(d.getSeconds()).padStart(2, '0'))} ${per}</span>`;
    };
    tick(); setInterval(tick, 1000);
  }

  window.hgOpenRegModal = () => document.getElementById('hg-reg-modal')?.classList.add('open');

  window.hgSelectUnit = function (k, scrollTop = true) {
    _st.unit = UNITS.some(u => u.key === k) ? k : 'HBAYEF';
    _st.galCat = 'all';
    const sel = document.getElementById('hg-unit-sel'); if (sel) sel.value = _st.unit;
    history.replaceState(null, '', _st.unit === 'HBAYEF' ? location.pathname : '#unit=' + encodeURIComponent(_st.unit));
    const isMain = _st.unit === 'HBAYEF';
    ['hg-auth-sec', 'hg-verify-sec', 'hg-units-sec', 'hg-hotline-sec'].forEach(id => {
      const el = document.getElementById(id); if (el) el.style.display = isMain ? 'block' : 'none';
    });
    const backBar = document.getElementById('hg-sub-bar');
    if (backBar) {
      backBar.style.display = isMain ? 'none' : 'flex';
      if (!isMain) backBar.querySelector('#hg-sub-name').textContent = unitByKey(_st.unit).name;
    }
    renderHero(); renderAutoBirthdays(); renderDualBest(); renderCountdowns(); renderLeadership(); renderGallery();
    if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  function buildMinistryShell() {
    document.body.classList.add('hb-gov-home');
    const optHtml = `
      <optgroup label="মূল ফাউন্ডেশন">${UNITS.filter(u => u.group === 'main').map(u => `<option value="${u.key}">${u.name}</option>`).join('')}</optgroup>
      <optgroup label="৩টি অঙ্গসংগঠন (Organizations)">${UNITS.filter(u => u.group === 'wing').map(u => `<option value="${u.key}">${u.name}</option>`).join('')}</optgroup>
      <optgroup label="৬টি বিশেষায়িত কমিটি">${UNITS.filter(u => u.group === 'comm').map(u => `<option value="${u.key}">${u.name}</option>`).join('')}</optgroup>`;

    const app = document.createElement('div');
    app.id = 'hb-ministry-app';
    app.innerHTML = `
      <div id="hg-mini-sticky"></div>
      <div class="hg-topbar">
        <div class="hg-in hg-top-flex">
          <div id="hg-clock" class="hg-clock"></div>
          <div class="hg-switch">
            <select id="hg-unit-sel" class="hg-sel" onchange="window.hgSelectUnit(this.value,true)">${optHtml}</select>
            <button class="hg-go" onclick="window.hgSelectUnit(document.getElementById('hg-unit-sel').value,true)">যান</button>
          </div>
        </div>
      </div>

      <section class="hg-hero" id="hg-hero"></section>

      <nav class="hg-nav">
        <div class="hg-nav-in">
          <button class="hg-menu-tog" onclick="document.getElementById('hg-nav-links').classList.toggle('open')">☰ মেনু নির্বাচন করুন</button>
          <div id="hg-nav-links" class="hg-nav-links">
            <a href="#" onclick="window.hgSelectUnit('HBAYEF',true);return false">🏠 হোম</a>
            <a href="#hg-verify-sec" onclick="if(window._hgCurUnit!=='HBAYEF')window.hgSelectUnit('HBAYEF',false)">✓ যাচাই</a>
            <a href="#hg-units-sec" onclick="if(window._hgCurUnit!=='HBAYEF')window.hgSelectUnit('HBAYEF',false)">🏛️ সংস্থা ও ৬ কমিটি</a>
            <a href="#hg-lead-sec">👥 নেতৃত্ব</a>
            <a href="member.html" class="pri">🪪 মেম্বার লগইন</a>
            <button type="button" onclick="window.hgOpenRegModal()">📝 রেজিস্ট্রেশন</button>
            <a href="election.html" class="nav-blue">🗳️ নির্বাচন</a>
          </div>
        </div>
      </nav>

      <div id="hg-sub-bar" class="hg-in" style="display:none;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px 0">
        <button onclick="window.hgSelectUnit('HBAYEF',true)" style="background:#061838;color:#FFF;border:none;border-radius:8px;padding:8px 14px;font-size:12.5px;font-weight:800;cursor:pointer">← মূল ফাউন্ডেশনে ফিরুন</button>
        <span id="hg-sub-name" style="font-size:12.5px;font-weight:800;color:#006A4E"></span>
      </div>

      <div id="hg-ticker-slot" class="hg-in" style="padding:10px 12px 0"></div>

      <div class="hg-body">
        <section id="hg-bday-sec" class="hg-box" style="display:none"></section>

        <section id="hg-auth-sec">
          <div class="hg-auth-grid">
            <a href="member.html" class="hg-auth-card login">
              <div style="font-size:10.5px;font-weight:800;color:#D1FAE5;letter-spacing:.8px">MEMBER PORTAL &amp; 3D ID</div>
              <div style="font-size:18px;font-weight:900;color:#FFF">🪪 মেম্বার লগইন করুন</div>
              <div style="font-size:12px;color:#ECFDF5">3D আইডি কার্ড, পয়েন্ট, র‍্যাংক ও সনদ দেখতে প্রবেশ করুন →</div>
            </a>
            <button type="button" onclick="window.hgOpenRegModal()" class="hg-auth-card reg">
              <div style="font-size:10.5px;font-weight:800;color:#F5DC7B;letter-spacing:.8px">NEW MEMBERSHIP APPLICATION</div>
              <div style="font-size:18px;font-weight:900;color:#FFF">📝 নতুন মেম্বার রেজিস্ট্রেশন</div>
              <div style="font-size:12px;color:#E2E8F0">বোর্ড, অঙ্গসংগঠন বা ৬টি কমিটিতে যুক্ত হতে আবেদন করুন →</div>
            </button>
          </div>
        </section>

        <section id="hg-cd-sec" class="hg-box" style="display:none"></section>
        <section id="hg-best-sec" class="hg-box" style="display:none"></section>

        <section id="hg-verify-sec" class="hg-box">
          <div class="hg-bar navy"><span>✓ অফিশিয়াল সদস্য ও সনদ যাচাই পোর্টাল</span><a href="verify.html" style="font-size:12px;text-decoration:none">পূর্ণ পেজ →</a></div>
          <input id="hv-code" class="hb-vf-inp" placeholder="সদস্য আইডি (যেমন: FCC271) বা সনদের কোড লিখুন" onkeydown="if(event.key==='Enter')window.hbRunCleanVerify(this.value,document.getElementById('hv-res'))" />
          <button onclick="window.hbRunCleanVerify(document.getElementById('hv-code').value,document.getElementById('hv-res'))" class="hb-vf-btn">যাচাই করুন</button>
          <div id="hv-res"></div>
        </section>

        <section id="hg-units-sec" class="hg-box"></section>
        <section id="hg-lead-sec" class="hg-box"></section>
        <section id="hg-gal-sec" class="hg-box" style="display:none"></section>
        <section id="hg-hotline-sec" class="hg-box"></section>
      </div>

      <footer style="background:#061838;color:#E2E8F0;text-align:center;padding:18px 14px;border-top:4px solid var(--hb-bar,#006A4E);font-size:12.5px">
        <b style="color:#FFF">Hridoy Barua Akash Youth &amp; Education Foundation (HBAYEF)</b><br>
        Chittagong, Bangladesh • Email: hridoybaruaakashyoutheducation@gmail.com<br>
        <span style="font-size:11px;color:#94A3B8">© ${_bn(new Date().getFullYear())} HBAYEF Foundation OS • সর্বস্বত্ব সংরক্ষিত</span>
      </footer>

      <button id="hg-top-btn" title="ওপরে যান" onclick="window.scrollTo({top:0,behavior:'smooth'})">^</button>
      <div id="hg-lb" onclick="if(event.target===this)this.classList.remove('open')"></div>
      <div id="hg-reg-modal" onclick="if(event.target===this)this.classList.remove('open')">
        <div class="hg-reg-sheet">
          <div class="hg-bar"><span>📝 নতুন সদস্য রেজিস্ট্রেশন ফর্ম</span><button onclick="document.getElementById('hg-reg-modal').classList.remove('open')" style="background:#D91E36;border:none;border-radius:6px;padding:4px 10px;font-size:12px;font-weight:800;cursor:pointer">বন্ধ</button></div>
          <div id="hg-reg-body"></div>
        </div>
      </div>`;

    document.body.insertBefore(app, document.body.firstChild);
    const tk = document.getElementById('hb-ticker-bar'); if (tk) document.getElementById('hg-ticker-slot').appendChild(tk);
    const reg = document.getElementById('register'); if (reg) document.getElementById('hg-reg-body').appendChild(reg);

    window.addEventListener('scroll', () => {
      const hero = document.getElementById('hg-hero'), mini = document.getElementById('hg-mini-sticky');
      if (hero && mini) mini.classList.toggle('show', hero.getBoundingClientRect().bottom < 20);
    }, { passive: true });

    startBanglaClock();
    renderUnitDirectory();
    renderHotlines();
  }

  function renderAutoBirthdays() {
    const sec = document.getElementById('hg-bday-sec'); if (!sec) return;
    if (_st.unit !== 'HBAYEF') { sec.style.display = 'none'; return; }
    const d = new Date(), md = `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const bdays = (_st.mems || []).filter(m => m.status !== 'Former' && m.dob && String(m.dob).slice(5, 10) === md);
    if (!bdays.length) { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    sec.innerHTML = `<div class="hg-bar gold" style="margin-bottom:${_st.bdayMin ? '0' : '10px'}">
        <span>🎂 আজকের জন্মদিন (${_bn(bdays.length)} জন)</span>
        <button onclick="window._hgTogBday()" style="background:rgba(255,255,255,.2);border:none;border-radius:6px;padding:2px 9px;font-size:11.5px;font-weight:800;cursor:pointer">${_st.bdayMin ? 'দেখুন +' : 'ছোট করুন −'}</button>
      </div>
      ${_st.bdayMin ? '' : bdays.map(b => `<div class="hg-bday-card">
        ${b.photo_url ? `<img class="hg-bday-img" src="${_e(b.photo_url)}">` : `<div class="hg-bday-img" style="display:flex;align-items:center;justify-content:center;font-size:26px">🎂</div>`}
        <div>
          <div style="font-size:10px;font-weight:800;color:#F5DC7B">HAPPY BIRTHDAY • VIP HONOUR</div>
          <div style="font-size:15.5px;font-weight:900;color:#FFF">${_e(b.full_name_bn || b.full_name_en)}</div>
          <div style="font-size:11.5px;color:#E2E8F0;margin-top:2px">HBAYEF পরিবারের পক্ষ থেকে জন্মদিনের আন্তরিক শুভেচ্ছা!</div>
        </div>
      </div>`).join('')}`;
  }
  window._hgTogBday = () => { _st.bdayMin = !_st.bdayMin; renderAutoBirthdays(); };

  function renderDualBest() {
    const sec = document.getElementById('hg-best-sec'); if (!sec) return;
    if (_st.unit !== 'HBAYEF' || (!_st.bestMonth && !_st.bestYear)) { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    const card = (r, tag, sub, isGold) => {
      if (!r) return `<div class="hg-best-mini" style="justify-content:center;color:#64748B;font-size:12px">শীঘ্রই প্রকাশিত হবে</div>`;
      return `<div class="hg-best-mini ${isGold ? 'gold' : ''}">
        ${r.photo_url ? `<img class="hg-best-ph" src="${_e(r.photo_url)}" alt="${_e(r.full_name_en)}">` : `<div class="hg-best-ph" style="display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:900;color:#00388C">${_e((r.full_name_en || 'H')[0])}</div>`}
        <div style="min-width:0">
          <div style="font-size:10.5px;font-weight:800;color:${isGold ? '#9A6B16' : '#006A4E'}">${tag}</div>
          <div style="font-size:13.5px;font-weight:900;color:#061838;line-height:1.25;margin-top:1px">${_e(r.full_name_bn || r.full_name_en)}</div>
          <div style="font-size:10.5px;color:#475569;font-weight:700;margin-top:2px">${sub}</div>
        </div>
      </div>`;
    };
    sec.innerHTML = `<div class="hg-bar gold"><span>🏆 বেস্ট বোর্ড মেম্বার (মাসিক ও বার্ষিক)</span><span style="font-size:11px">অটো-আপডেট</span></div>
      <div class="hg-best-2">
        ${card(_st.bestMonth, '🥇 মাসিক সেরা', _st.bestMonth ? `${_bn(_st.bestMonth.pts)} PTS • রানিং মাস` : '', false)}
        ${card(_st.bestYear, '👑 বার্ষিক সেরা', _st.bestYear ? `${_bn(_st.bestYear.pts)} PTS • ${_st.bestYear.lbl}` : '', true)}
      </div>`;
  }
    function renderHero() {
    window._hgCurUnit = _st.unit;
    const u = unitByKey(_st.unit), lg = unitLogo(u.key);
    const theme = window.hbGetSeasonTheme ? window.hbGetSeasonTheme() : { bg: 'linear-gradient(128deg,#061838,#00388C 55%,#006A4E)', label: 'HBAYEF OS' };
    const el = document.getElementById('hg-hero');
    if (el) {
      el.style.background = theme.bg;
      const badge = theme.isFestival ? theme.label : (u.group === 'main' ? `${theme.label} • OFFICIAL PORTAL` : (u.group === 'wing' ? 'OFFICIAL ORGANIZATION PORTAL • HBAYEF' : 'SPECIALIZED COMMITTEE PORTAL • HBAYEF'));
      el.innerHTML = `<div class="hg-hero-in">
        <div class="hg-logo-orbit"><div class="hg-logo-inner"><img src="${_e(lg)}" alt="${_e(u.name)}" onerror="this.src='./icon.svg'"></div></div>
        <div style="flex:1">
          <div style="display:inline-block;background:rgba(0,0,0,.28);border:1px solid ${theme.accent || '#6DD400'};color:${theme.accent || '#D9F99D'};padding:3px 11px;border-radius:99px;font-size:10.5px;font-weight:800;margin-bottom:5px">${_e(badge)}</div>
          <h1 style="margin:0;font-size:22px;font-weight:900;line-height:1.2;color:#FFF">${_e(u.name)}</h1>
          <div style="font-size:12.5px;color:#F8FAFC;margin-top:3px;font-weight:700">${_e(u.en)}</div>
          <div style="font-size:12px;color:#E2E8F0;margin-top:3px">${_e(u.slogan)}</div>
          <div class="hg-pill-row">${(u.highlights || []).map(h => `<span class="hg-pill">✦ ${_e(h)}</span>`).join('')}</div>
        </div>
      </div>`;
      if (typeof window.hbRender3DBannerFX === 'function') window.hbRender3DBannerFX(el, theme);
    }

    const mini = document.getElementById('hg-mini-sticky');
    if (mini) {
      mini.style.background = theme.bg;
      mini.innerHTML = `<div class="hg-mini-in">
        <div style="display:flex;align-items:center;gap:9px;min-width:0">
          <img src="${_e(lg)}" style="width:34px;height:34px;border-radius:9px;background:#FFF;padding:3px;border:1.5px solid #D4AF37;object-fit:contain" onerror="this.src='./icon.svg'">
          <div style="min-width:0"><div style="font-size:13px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${_e(u.name)}</div><div style="font-size:10px;color:${theme.accent || '#D9F99D'};font-weight:700">${_e(theme.label)}</div></div>
        </div>
        <div style="display:flex;gap:6px;flex-shrink:0">
          ${_st.unit !== 'HBAYEF' ? `<button onclick="window.hgSelectUnit('HBAYEF',true)" style="background:#D91E36;color:#FFF;border:none;border-radius:7px;padding:6px 10px;font-size:11.5px;font-weight:800;cursor:pointer">← হোম</button>` : `<a href="member.html" style="background:#4FA300;color:#FFF;text-decoration:none;border-radius:7px;padding:6px 11px;font-size:11.5px;font-weight:800">লগইন</a>`}
        </div>
      </div>`;
      if (typeof window.hbRender3DBannerFX === 'function') window.hbRender3DBannerFX(mini, theme);
    }
  }

  function renderUnitDirectory() {
    const el = document.getElementById('hg-units-sec'); if (!el) return;
    const wings = UNITS.filter(u => u.group === 'wing'), comms = UNITS.filter(u => u.group === 'comm');
    const galCount = k => (_st.gallery || []).filter(g => g.organization_key === k).length;
    el.innerHTML = `<div class="hg-bar"><span>🏛️ অঙ্গসংগঠন (৩টি) ও বিশেষায়িত কমিটি (৬টি)</span></div>
      <div style="font-size:12.5px;font-weight:800;color:#061838;margin-bottom:8px">অঙ্গসংগঠন সমূহ (ভেতরে ঢুকলে নিজস্ব হোম পেজ, গ্যালারি, বিজয়ী ও নেতৃত্ব দেখবেন)</div>
      <div class="hg-unit-grid" style="margin-bottom:14px">${wings.map(w => `<button class="hg-unit-btn" onclick="window.hgSelectUnit('${w.key}',true)"><img src="${_e(unitLogo(w.key))}" style="width:44px;height:44px;object-fit:contain;margin-bottom:4px" onerror="this.src='./icon.svg'"><div style="font-size:13px;font-weight:900;color:#00388C">${_e(w.name)}</div><div style="font-size:10.5px;color:#006A4E;margin-top:4px;font-weight:800">পোর্টাল ও গ্যালারি (${_bn(galCount(w.key))}) →</div></button>`).join('')}</div>
      <div style="font-size:12.5px;font-weight:800;color:#006A4E;margin-bottom:8px">৬টি বিশেষায়িত কমিটি (কমিটির নিজস্ব পেজে নেতৃত্ব ও কার্যক্রম দেখুন)</div>
      <div class="hg-unit-grid">${comms.map((c, i) => `<button class="hg-unit-btn" onclick="window.hgSelectUnit('${c.key}',true)"><div style="font-size:10.5px;font-weight:800;color:#006A4E;margin-bottom:3px">কমিটি ০${_bn(i + 1)}</div><div style="font-size:12px;font-weight:800;color:#061838;line-height:1.3">${_e(c.name)}</div><div style="font-size:10px;color:#475569;margin-top:4px;font-weight:700">প্রবেশ করুন (${_bn(galCount(c.key))}) →</div></button>`).join('')}</div>`;
  }

  // Strict Separation: Each Portal Shows ONLY Its Own Countdowns!
  function renderCountdowns() {
    const sec = document.getElementById('hg-cd-sec'); if (!sec) return;
    if (_st.cdTimer) clearInterval(_st.cdTimer);
    const list = (_st.countdowns || []).filter(c => c.organization_key === _st.unit);
    if (!list.length) { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    sec.innerHTML = `<div class="hg-bar navy"><span>⏳ ${_e(unitByKey(_st.unit).name)} — আসন্ন ইভেন্ট</span><span style="font-size:11.5px">${_bn(list.length)}টি</span></div>
      <div class="hg-cd-grid">${list.map(c => `<div class="hg-cd-card">
        <div style="font-size:15.5px;font-weight:900;color:#FFF">${_e(c.title)}</div>
        ${c.subtitle ? `<div style="font-size:11.5px;color:#E2E8F0;margin-top:2px">${_e(c.subtitle)}</div>` : ''}
        <div class="hg-cd-nums" data-cd-target="${_e(c.target_at)}">
          <div class="hg-cd-cell"><b class="cd-d">০০</b><small>দিন</small></div><div class="hg-cd-cell"><b class="cd-h">০০</b><small>ঘণ্টা</small></div>
          <div class="hg-cd-cell"><b class="cd-m">০০</b><small>মিনিট</small></div><div class="hg-cd-cell"><b class="cd-s">০০</b><small>সেকেন্ড</small></div>
        </div>
        ${c.action_url ? `<a href="${_e(c.action_url)}" style="display:inline-block;margin-top:9px;background:#4FA300;color:#FFF;padding:5px 12px;border-radius:7px;font-size:11.5px;font-weight:800;text-decoration:none">${_e(c.action_label || 'বিস্তারিত')}</a>` : ''}
      </div>`).join('')}</div>`;
    const tickCD = () => {
      document.querySelectorAll('[data-cd-target]').forEach(box => {
        const diff = Math.max(0, new Date(box.dataset.cdTarget).getTime() - Date.now());
        box.querySelector('.cd-d').textContent = _bn(String(Math.floor(diff / 864e5)).padStart(2, '0'));
        box.querySelector('.cd-h').textContent = _bn(String(Math.floor((diff % 864e5) / 36e5)).padStart(2, '0'));
        box.querySelector('.cd-m').textContent = _bn(String(Math.floor((diff % 36e5) / 6e4)).padStart(2, '0'));
        box.querySelector('.cd-s').textContent = _bn(String(Math.floor((diff % 6e4) / 1e3)).padStart(2, '0'));
      });
    };
    tickCD(); _st.cdTimer = setInterval(tickCD, 1000);
  }

  function photoOf(r) {
    const mp = _st.memPhotos;
    return r.photo_url || (r.member_id && mp[String(r.member_id)]) || (r.display_name && mp[r.display_name.trim().toLowerCase()]) || (r.display_name_bn && mp[r.display_name_bn.trim()]) || '';
  }

  // One-by-One Dignified Leadership Layout: Main = Founder Bigger + Rest Medium One-by-One; Sub-Portals = Large One-by-One
  function renderLeadership() {
    const sec = document.getElementById('hg-lead-sec'); if (!sec) return;
    const u = unitByKey(_st.unit), items = (_st.team || []).filter(r => r.page_key === u.leadKey);
    const advisors = _st.unit === 'HBAYEF' ? (_st.team || []).filter(r => r.page_key === 'home_advisors') : [];
    if (!items.length && !advisors.length) {
      sec.innerHTML = `<div class="hg-bar"><span>👥 ${_e(u.name)} — নেতৃত্ব পরিচিতি</span></div><div style="text-align:center;color:#475569;font-size:13px;padding:12px">এই শাখার নেতৃত্বের ছবি অ্যাডমিন প্যানেলের "টিম শোকেস" থেকে যুক্ত করুন।</div>`;
      return;
    }

    const oneCard = (r, cls, isTop) => `<div class="${cls}">
      <div class="hg-bar ${isTop ? 'navy' : ''}" style="margin-bottom:9px;font-size:${isTop ? '13px' : '12px'}"><span>${_e(r.designation || 'নেতৃত্ব')}</span></div>
      <div class="hg-lead-frame">${photoOf(r) ? `<img src="${_e(photoOf(r))}" alt="${_e(r.display_name)}" loading="lazy">` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:44px;font-weight:900;color:#00388C">${_e((r.display_name || 'H')[0])}</div>`}</div>
      <div style="text-align:center;margin-top:10px">
        <div style="font-size:${isTop ? '17.5px' : '15px'};font-weight:900;color:#061838;line-height:1.25">${_e(r.display_name_bn || r.display_name)}</div>
        ${r.display_name_bn ? `<div style="font-size:${isTop ? '13px' : '12px'};font-weight:800;color:#006A4E;margin-top:2px">${_e(r.display_name)}</div>` : ''}
        <div style="font-size:12px;font-weight:700;color:#1E293B;margin-top:3px">${_e(r.designation || '')}</div>
        <div style="font-size:11px;color:#475569;margin-top:2px">${_e(u.en)}</div>
      </div>
    </div>`;

    const isMain = _st.unit === 'HBAYEF';
    const listHtml = items.map((r, i) => {
      if (isMain) return oneCard(r, i === 0 ? 'hg-lead-founder' : 'hg-lead-one', i === 0);
      return oneCard(r, 'hg-lead-sub', i === 0);
    }).join('');

    sec.innerHTML = `<div class="hg-bar"><span>👥 ${_e(u.name)} — ${isMain ? 'সুপ্রিম অথরিটি ও শীর্ষ নেতৃত্ব' : 'নেতৃত্ব পরিচিতি'}</span><span style="font-size:11.5px">${_bn(items.length)} জন</span></div>
      <div class="hg-lead-stack">${listHtml}</div>
      ${advisors.length ? `<div class="hg-bar navy" style="margin-top:18px"><span>🎖️ উপদেষ্টা পরিষদ</span><span>${_bn(advisors.length)} জন</span></div><div class="hg-lead-stack">${advisors.map(r => oneCard(r, 'hg-lead-one', false)).join('')}</div>` : ''}`;
  }

  window.hgSetGalCat = c => { _st.galCat = c; renderGallery(); };
  window.hgOpenLightbox = id => {
    const g = (_st.gallery || []).find(x => String(x.id) === String(id)), lb = document.getElementById('hg-lb');
    if (!g || !lb) return;
    lb.innerHTML = `<div style="max-width:560px;width:100%;background:#FFF;border-radius:14px;overflow:hidden;color:#061838"><img src="${_e(g.image_url)}" style="width:100%;max-height:66vh;object-fit:contain;background:#0F172A;display:block"><div style="padding:14px 16px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b style="font-size:16px">${_e(g.title)}</b><button onclick="document.getElementById('hg-lb').classList.remove('open')" style="background:#D91E36;color:#FFF;border:none;border-radius:6px;padding:4px 10px;font-weight:800;cursor:pointer">বন্ধ</button></div>${g.person_name ? `<div style="font-size:13px;font-weight:800;color:#006A4E;margin-top:3px">🏆 ${_e(g.person_name)}</div>` : ''}${g.caption ? `<div style="font-size:12.5px;color:#334155;margin-top:5px">${_e(g.caption)}</div>` : ''}<div style="font-size:11px;color:#475569;margin-top:6px">${_e(unitByKey(g.organization_key).name)} • ${_e(g.event_date || '')}</div></div></div>`;
    lb.classList.add('open');
  };

  // Dedicated Sub-Portal Medium One-by-One Gallery (Hidden on Main HBAYEF Homepage)
  function renderGallery() {
    const sec = document.getElementById('hg-gal-sec'); if (!sec) return;
    if (_st.unit === 'HBAYEF') { sec.style.display = 'none'; return; }
    sec.style.display = 'block';
    const cats = [['all', 'সব'], ['winner', '🏆 বিজয়ী'], ['art', '🎨 চিত্রকর্ম'], ['photography', '📷 ফটোগ্রাফি'], ['activity', '🌱 কার্যক্রম']];
    const catLbl = { winner: '🏆 বিজয়ী', art: '🎨 চিত্রকর্ম', photography: '📷 ফটোগ্রাফি', activity: '🌱 কার্যক্রম' };
    const items = (_st.gallery || []).filter(g => g.organization_key === _st.unit && (_st.galCat === 'all' || g.category === _st.galCat));
    sec.innerHTML = `<div class="hg-bar"><span>🖼️ ${_e(unitByKey(_st.unit).name)} — কার্যক্রম ও বিজয়ী</span><span style="font-size:11.5px">${_bn(items.length)}টি</span></div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">${cats.map(([k, l]) => `<button onclick="window.hgSetGalCat('${k}')" style="padding:6px 12px;border-radius:99px;border:1.5px solid ${_st.galCat === k ? '#006A4E' : '#CBD5E1'};font-size:12px;font-weight:800;cursor:pointer;background:${_st.galCat === k ? '#006A4E' : '#F8FAFC'};color:${_st.galCat === k ? '#FFF' : '#061838'}">${l}</button>`).join('')}</div>
      ${items.length ? `<div class="hg-gal-stack">${items.map(g => `<div class="hg-gal-one" onclick="window.hgOpenLightbox('${g.id}')">
        <img src="${_e(g.image_url)}" alt="${_e(g.title)}" loading="lazy">
        <div style="padding:11px 13px">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:11px;font-weight:800;color:#006A4E"><span>${catLbl[g.category] || '📌 গ্যালারি'}</span><span style="color:#64748B">${_e(g.event_date || '')}</span></div>
          <div style="font-size:15px;font-weight:900;color:#061838;margin-top:4px;line-height:1.3">${_e(g.title)}</div>
          ${g.person_name ? `<div style="font-size:13px;font-weight:800;color:#00388C;margin-top:3px">🏆 ${_e(g.person_name)}</div>` : ''}
          ${g.caption ? `<div style="font-size:12px;color:#334155;margin-top:4px;line-height:1.5">${_e(g.caption)}</div>` : ''}
        </div>
      </div>`).join('')}</div>` : '<div style="text-align:center;color:#475569;font-size:12.5px;padding:12px;font-weight:600">এই শাখায় এখনো কোনো ছবি যুক্ত হয়নি — অ্যাডমিন প্যানেল থেকে যুক্ত করুন।</div>'}`;
  }

  function renderHotlines() {
    const hEl = document.getElementById('hg-hotline-sec'); if (!hEl) return;
    hEl.innerHTML = `<div class="hg-bar" style="margin-bottom:10px"><span>📞 জরুরি সরকারি হেল্পলাইন</span><span style="font-size:11px">ট্যাপ করলেই কল হবে</span></div>
      <div class="hg-hot-grid">${GOV_HOTLINES.map(([lbl, bn, tel]) => `<a class="hg-hot-mini" href="tel:${tel}"><b>${bn}</b><span>${lbl}</span></a>`).join('')}</div>`;
  }

  async function bootHomeData() {
    if (typeof sb === 'undefined') return;
    const nowY = new Date().getFullYear(), runYr = nowY >= 2027 ? nowY : 2027, curMo = nowY >= 2027 ? (new Date().getMonth() + 1) : 1;
    const [tR, mR, cR, gR, oR, lbM, lbY] = await Promise.allSettled([
      sb.from('portal_team_showcase').select('*').eq('is_active', true).order('sort_order', { ascending: true }),
      sb.from('members').select('id,full_name_en,full_name_bn,photo_url,dob,status'),
      sb.from('portal_countdowns').select('*').eq('is_active', true).order('sort_order', { ascending: true }),
      sb.from('portal_gallery').select('*').eq('is_active', true).order('event_date', { ascending: false }).limit(80),
      sb.from('organization_settings').select('*'),
      sb.rpc('get_points_leaderboard', { p_year: runYr, p_month: curMo }),
      sb.rpc('get_points_leaderboard', { p_year: runYr, p_month: null })
    ]);
    if (tR.status === 'fulfilled' && Array.isArray(tR.value.data)) _st.team = tR.value.data;
    if (mR.status === 'fulfilled' && Array.isArray(mR.value.data)) {
      _st.mems = mR.value.data;
      mR.value.data.forEach(m => { if (m.photo_url) { _st.memPhotos[String(m.id)] = m.photo_url; if (m.full_name_en) _st.memPhotos[m.full_name_en.trim().toLowerCase()] = m.photo_url; if (m.full_name_bn) _st.memPhotos[m.full_name_bn.trim()] = m.photo_url; } });
    }
    if (cR.status === 'fulfilled' && Array.isArray(cR.value.data)) _st.countdowns = cR.value.data;
    if (gR.status === 'fulfilled' && Array.isArray(gR.value.data)) _st.gallery = gR.value.data;
    if (oR.status === 'fulfilled' && Array.isArray(oR.value.data)) { window.HB_ORG_MAP = window.HB_ORG_MAP || {}; oR.value.data.forEach(o => { window.HB_ORG_MAP[o.org_key] = o; }); }

    const mRows = (lbM.status === 'fulfilled' && Array.isArray(lbM.value.data)) ? lbM.value.data : [];
    const yRows = (lbY.status === 'fulfilled' && Array.isArray(lbY.value.data)) ? lbY.value.data : [];
    const topM = mRows.find(r => Number(r.monthly_points || 0) > 0) || yRows.find(r => Number(r.yearly_points || r.total_points || 0) > 0);
    if (topM) _st.bestMonth = Object.assign({}, topM, { pts: Number(topM.monthly_points || topM.yearly_points || topM.total_points || 0) });
    const prevTop = [...yRows].sort((a, b) => Number(b.legacy_points || 0) - Number(a.legacy_points || 0))[0];
    if (prevTop && Number(prevTop.legacy_points || 0) > 0) _st.bestYear = Object.assign({}, prevTop, { pts: Number(prevTop.legacy_points), lbl: '২০২৬ সেরা' });
    else if (yRows[0] && Number(yRows[0].yearly_points || yRows[0].total_points || 0) > 0) _st.bestYear = Object.assign({}, yRows[0], { pts: Number(yRows[0].yearly_points || yRows[0].total_points), lbl: `সেশন ${_bn(runYr)}` });

    const initUnit = location.hash.startsWith('#unit=') ? decodeURIComponent(location.hash.slice(6)) : 'HBAYEF';
    renderUnitDirectory();
    window.hgSelectUnit(initUnit, false);
  }

  window.addEventListener('DOMContentLoaded', () => {
    injectCSS();
    const p = location.pathname.toLowerCase();
    if (!p.includes('verify') && !p.includes('election') && !p.includes('member') && !p.includes('admin')) {
      buildMinistryShell();
      window.hgSelectUnit('HBAYEF', false);
      setTimeout(bootHomeData, 220);
    }
  });
})();
