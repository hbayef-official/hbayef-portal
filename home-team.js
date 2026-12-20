/* HBAYEF Foundation OS — Home Clean Verify Portal + Ministry Leadership Directory (home-team.js) */
(function () {
  const SECTIONS = [
    { key: 'home_leadership', title: 'কেন্দ্রীয় নেতৃত্ব (Central Leadership)', sub: 'Hridoy Barua Akash Youth & Education Foundation' },
    { key: 'home_advisors',   title: 'উপদেষ্টা পরিষদ (Advisory Board)', sub: 'HBAYEF Central Advisory Council' },
    { key: 'talentova',       title: 'TALENTOVA নেতৃত্ব', sub: 'Official Wing Leadership' },
    { key: 'genius_x',        title: 'GENIUS X নেতৃত্ব', sub: 'Official Wing Leadership' },
    { key: 'nb_excelstar',    title: 'NB EXCELSTAR PLATFORM নেতৃত্ব', sub: 'Official Wing Leadership' }
  ];

  const _e = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  function injectCSS() {
    if (document.getElementById('hb-home-os-css')) return;
    const st = document.createElement('style');
    st.id = 'hb-home-os-css';
    st.textContent = `
      .hb-vf-sec{margin-top:24px;background:rgba(6,24,56,.82);border:1.5px solid rgba(109,212,0,.35);border-radius:18px;padding:18px;box-shadow:0 14px 34px rgba(2,10,28,.45)}
      .hb-vf-box{background:#FFFFFF;color:#061838;border-radius:14px;padding:18px;box-shadow:0 10px 26px rgba(0,0,0,.22)}
      .hb-vf-inp{width:100%;box-sizing:border-box;text-align:center;font-size:16px;font-weight:800;letter-spacing:1.2px;padding:13px 14px;border:1.5px solid #CBD5E1;border-radius:10px;color:#061838;background:#F8FAFC;font-family:monospace;outline:none}
      .hb-vf-inp:focus{border-color:#00388C;background:#FFF}
      .hb-vf-btn{width:100%;margin-top:10px;padding:13px;border:none;border-radius:10px;background:#0B2142;color:#FFF;font-size:15px;font-weight:800;cursor:pointer}
      .hb-vf-card{margin-top:16px;background:#FFFFFF;color:#061838;border-radius:14px;border-top:4px solid #15803D;padding:20px 18px;box-shadow:0 10px 28px rgba(0,0,0,.2)}
      .hb-vf-pill{display:inline-flex;align-items:center;gap:6px;background:#E8F7EE;color:#15803D;padding:6px 14px;border-radius:999px;font-size:13px;font-weight:800}
      .hb-vf-pill.err{background:#FEE2E2;color:#B91C1C}
      .hb-vf-head{display:flex;align-items:center;gap:14px;margin:16px 0 12px;padding-bottom:14px;border-bottom:1.5px dashed #E2E8F0}
      .hb-vf-photo{width:76px;height:92px;border-radius:10px;object-fit:cover;object-position:top center;border:2px solid #0B2142;background:#E8EFF9;flex-shrink:0}
      .hb-vf-row{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:10px 0;border-bottom:1px dashed #E2E8F0;font-size:13.5px}
      .hb-vf-lbl{color:#64748B;font-weight:600;min-width:96px;flex-shrink:0}
      .hb-vf-val{color:#061838;font-weight:800;text-align:right;word-break:break-word}
      .hb-vf-foot{margin-top:14px;font-size:12px;color:#64748B;line-height:1.6}
      .hb-dir-wrap{margin-top:24px;display:flex;flex-direction:column;gap:20px}
      .hb-dir-sec{background:rgba(6,24,56,.78);border:1.5px solid rgba(109,212,0,.32);border-top:4px solid #4FA300;border-radius:16px;padding:18px}
      .hb-dir-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding-bottom:12px;margin-bottom:15px;border-bottom:1.5px solid rgba(255,255,255,.14)}
      .hb-dir-head h2{margin:0;font-size:18px;font-weight:800;color:#6DD400}
      .hb-dir-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:13px}
      .hb-dir-card{background:#FFFFFF;color:#061838;border-radius:12px;overflow:hidden;border:1.5px solid #CBD5E1;border-top:4px solid #00388C;display:flex;flex-direction:column;box-shadow:0 8px 20px rgba(0,0,0,.28)}
      .hb-dir-frame{width:100%;aspect-ratio:4/5;background:#E8EFF9;overflow:hidden;position:relative;border-bottom:2.5px solid #4FA300}
      .hb-dir-frame img{width:100%;height:100%;object-fit:cover;object-position:top center;display:block}
      .hb-dir-empty{width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:38px;font-weight:900;color:#00388C;background:linear-gradient(145deg,#E2ECF8,#F8FAFC)}
      .hb-dir-sl{position:absolute;top:7px;left:7px;background:rgba(6,24,56,.88);color:#6DD400;font-size:10px;font-weight:800;padding:2px 7px;border-radius:99px;font-family:monospace}
      .hb-dir-info{padding:10px 8px 12px;text-align:center;flex:1;display:flex;flex-direction:column;justify-content:center}
      .hb-dir-en{font-size:13px;font-weight:800;color:#061838;line-height:1.25}
      .hb-dir-bn{font-size:12px;font-weight:700;color:#2E7D32;margin-top:2px}
      .hb-dir-des{margin-top:6px;display:inline-block;background:#F1F5FB;border:1px solid #CBD5E1;color:#00388C;font-size:10.5px;font-weight:700;padding:3px 7px;border-radius:6px;line-height:1.35}
      @media(max-width:480px){.hb-dir-grid{grid-template-columns:repeat(2,1fr);gap:10px}}
    `;
    document.head.appendChild(st);
  }

  /* SHARED CLEAN VERIFIER ENGINE (Handles nested & flat RPC responses + direct fallback) */
  window.hbRunCleanVerify = async function (rawCode, outEl) {
    const code = String(rawCode || '').trim();
    if (!code) { outEl.innerHTML = ''; return; }
    outEl.innerHTML = '<div class="hb-vf-card bn" style="text-align:center;color:#475569">যাচাই করা হচ্ছে...</div>';

    try {
      let data = null;
      try {
        const res = await sb.rpc('verify_any_code', { p_code: code });
        if (!res.error && res.data) data = res.data;
      } catch (_) {}

      // Fallback 1: Direct official_documents check
      if (!data || data.found === false) {
        const { data: doc } = await sb.from('official_documents').select('*').ilike('serial_no', code).maybeSingle();
        if (doc) data = { found: true, kind: 'document', document: doc };
      }

      // Fallback 2: Direct members table check
      if (!data || data.found === false) {
        const { data: mem } = await sb.from('members').select('*').ilike('member_code', code).maybeSingle();
        if (mem) {
          const { data: ds } = await sb.from('member_designations').select('*').eq('member_id', mem.id);
          data = { found: true, kind: 'member', member_data: { member: mem, designations: ds || [] } };
        }
      }

      if (!data || data.found === false) {
        outEl.innerHTML = `<div class="hb-vf-card bn"><span class="hb-vf-pill err">✕ কোনো বৈধ রেকর্ড পাওয়া যায়নি</span><div class="hb-vf-foot">কোড <b>${_e(code)}</b>-এর বিপরীতে HBAYEF রেজিস্ট্রিতে কোনো তথ্য পাওয়া যায়নি। সঠিক কোড দিয়ে পুনরায় চেষ্টা করুন।</div></div>`;
        return;
      }

      if (data.kind === 'member' || data.member_data || data.member) {
        const box = data.member_data || data.data || data;
        let m = box.member || box.profile || box;
        let ds = box.designations || data.designations || m.designations || [];

        // If RPC returned sparse object without full_name_en, fetch exact member row
        if ((!m.full_name_en && !m.full_name_bn) || !m.member_code) {
          try {
            const { data: m2 } = await sb.from('members').select('*').ilike('member_code', code).maybeSingle();
            if (m2) {
              m = Object.assign({}, m, m2);
              if (!ds.length) {
                const { data: d2 } = await sb.from('member_designations').select('*').eq('member_id', m2.id);
                if (d2) ds = d2;
              }
            }
          } catch (_) {}
        }

        const prim = Array.isArray(ds) ? (ds.find(x => x.is_primary) || ds[0]) : null;
        const nameEn = m.full_name_en || m.full_name || m.name || '—';
        const nameBn = m.full_name_bn || m.name_bn || '';
        const idCode = m.member_code || code.toUpperCase();
        const desig = prim ? (prim.title_full || prim.title || 'Board Member') : (m.designation || 'Board Member');
        const org = prim ? (prim.organization || 'HBAYEF') : (m.organization || 'Hridoy Barua Akash Youth & Education Foundation (HBAYEF)');
        const photo = m.photo_url || m.avatar_url || '';
        const isFormer = String(m.status || '').toLowerCase() === 'former';

        outEl.innerHTML = `<div class="hb-vf-card bn">
          <span class="hb-vf-pill ${isFormer ? 'err' : ''}">${isFormer ? '• সাবেক সদস্য (Former)' : '✓ বৈধ সদস্য (Verified Member)'}</span>
          ${photo ? `<div class="hb-vf-head"><img class="hb-vf-photo" src="${_e(photo)}" alt="${_e(nameEn)}"><div><div style="font-size:17px;font-weight:900;color:#061838">${_e(nameEn)}</div>${nameBn ? `<div style="font-size:14px;font-weight:700;color:#15803D;margin-top:2px">${_e(nameBn)}</div>` : ''}<div style="font-size:12px;color:#475569;margin-top:3px">${_e(desig)}</div></div></div>` : '<div style="height:12px"></div>'}
          <div class="hb-vf-row"><span class="hb-vf-lbl">নাম</span><span class="hb-vf-val">${_e(nameBn || nameEn)}${nameBn && nameEn ? '<br><small style="color:#475569;font-weight:600">' + _e(nameEn) + '</small>' : ''}</span></div>
          <div class="hb-vf-row"><span class="hb-vf-lbl">পদবী</span><span class="hb-vf-val">${_e(desig)}</span></div>
          <div class="hb-vf-row"><span class="hb-vf-lbl">সংগঠন</span><span class="hb-vf-val">${_e(org)}</span></div>
          <div class="hb-vf-row"><span class="hb-vf-lbl">আইডি কোড</span><span class="hb-vf-val" style="font-family:monospace;color:#00388C">${_e(idCode)}</span></div>
          <div class="hb-vf-row" style="border-bottom:none"><span class="hb-vf-lbl">স্ট্যাটাস</span><span class="hb-vf-val" style="color:${isFormer ? '#B91C1C' : '#15803D'}">${isFormer ? 'Former Member' : 'Active & Verified'}</span></div>
          <div class="hb-vf-foot">এই সদস্য পরিচয়টি <b>Hridoy Barua Akash Youth &amp; Education Foundation (HBAYEF)</b>-এর অফিশিয়াল ডিজিটাল রেজিস্ট্রি থেকে যাচাইকৃত।</div>
        </div>`;
        return;
      }

      if (data.kind === 'document' || data.document) {
        const d = data.document || data.data || data;
        const arch = !!d.is_archived_deleted;
        const meta = d.meta_json || {};
        outEl.innerHTML = `<div class="hb-vf-card bn">
          <span class="hb-vf-pill ${arch ? 'err' : ''}">${arch ? '• আর্কাইভকৃত ডকুমেন্ট' : '✓ বৈধ সনদ / ডকুমেন্ট'}</span>
          <div style="height:10px"></div>
          <div class="hb-vf-row"><span class="hb-vf-lbl">নাম</span><span class="hb-vf-val">${_e(d.recipient_name_bn || d.recipient_name)}${d.recipient_name_bn && d.recipient_name ? '<br><small style="color:#475569">' + _e(d.recipient_name) + '</small>' : ''}</span></div>
          ${d.recipient_designation ? `<div class="hb-vf-row"><span class="hb-vf-lbl">পদবী</span><span class="hb-vf-val">${_e(d.recipient_designation)}</span></div>` : ''}
          <div class="hb-vf-row"><span class="hb-vf-lbl">সংগঠন</span><span class="hb-vf-val">${_e(d.organization || 'HBAYEF')}</span></div>
          <div class="hb-vf-row"><span class="hb-vf-lbl">ডকুমেন্ট</span><span class="hb-vf-val">${_e(d.title || d.doc_subtype || 'Official Document')}</span></div>
          <div class="hb-vf-row"><span class="hb-vf-lbl">ইস্যু তারিখ</span><span class="hb-vf-val">${_e(d.issue_date || '—')}</span></div>
          ${meta.marks_obtained != null ? `<div class="hb-vf-row"><span class="hb-vf-lbl">প্রাপ্ত নম্বর</span><span class="hb-vf-val">${_e(meta.marks_obtained)} / ${_e(meta.marks_total || 100)} ${meta.gpa_info ? '(GPA ' + _e(meta.gpa_info.gpa) + ')' : ''}</span></div>` : ''}
          <div class="hb-vf-row" style="border-bottom:none"><span class="hb-vf-lbl">যাচাই কোড</span><span class="hb-vf-val" style="font-family:monospace;color:#00388C">${_e(d.serial_no || code)}</span></div>
          <div class="hb-vf-foot">এই ডকুমেন্টটি <b>Hridoy Barua Akash Youth &amp; Education Foundation (HBAYEF)</b>-এর অফিশিয়াল রেজিস্ট্রি থেকে ইস্যু করা হয়েছে।</div>
        </div>`;
        return;
      }

      // Election Receipt
      const rec = data.receipt || data;
      outEl.innerHTML = `<div class="hb-vf-card bn">
        <span class="hb-vf-pill">✓ বৈধ নির্বাচনী ভোট রিসিট</span>
        <div class="hb-vf-row"><span class="hb-vf-lbl">রিসিট কোড</span><span class="hb-vf-val" style="font-family:monospace;color:#00388C">${_e(rec.receipt_code || code)}</span></div>
        <div class="hb-vf-row" style="border-bottom:none"><span class="hb-vf-lbl">অবস্থা</span><span class="hb-vf-val" style="color:#15803D">গোপন ভোট সফলভাবে নথিভুক্ত হয়েছে</span></div>
        <div class="hb-vf-foot">HBAYEF Central Election Commission — Tamper-Proof Digital Audit.</div>
      </div>`;
    } catch (err) {
      outEl.innerHTML = `<div class="hb-vf-card bn"><span class="hb-vf-pill err">✕ যাচাইয়ে ত্রুটি</span><div class="hb-vf-foot">${_e(err.message)}</div></div>`;
    }
  };

  function mountHomeVerifySection() {
    if (location.pathname.includes('verify') || location.pathname.includes('election')) return;
    if (document.getElementById('hb-home-verify')) return;
    const main = document.querySelector('main') || document.body;

    // Add Verify quick button to Hero if present
    const nav = document.querySelector('.nav-actions, header nav, .top-nav');
    if (nav && !nav.querySelector('[href="#hb-home-verify"]')) {
      const a = document.createElement('a');
      a.href = '#hb-home-verify';
      a.className = 'btn btn-ghost bn';
      a.textContent = '✓ যাচাই করুন';
      nav.insertBefore(a, nav.firstChild);
    }

    const sec = document.createElement('section');
    sec.id = 'hb-home-verify';
    sec.className = 'hb-vf-sec';
    sec.innerHTML = `
      <div style="text-align:center;margin-bottom:14px">
        <span class="badge badge-green">OFFICIAL VERIFICATION PORTAL</span>
        <h2 class="bn" style="font-size:20px;font-weight:800;color:#6DD400;margin:6px 0 3px">সদস্য ও ডকুমেন্ট যাচাই করুন</h2>
        <div class="bn" style="font-size:12.5px;color:#CBD5E1">সদস্য আইডি কোড (যেমন: FCC271) অথবা সনদের সিরিয়াল নম্বর লিখে যাচাই করুন</div>
      </div>
      <div class="hb-vf-box">
        <input id="hv-code" class="hb-vf-inp" placeholder="আইডি বা সনদ কোড লিখুন (যেমন: FCC271)" onkeydown="if(event.key==='Enter')window.hbHomeVerifySubmit()" />
        <button onclick="window.hbHomeVerifySubmit()" class="hb-vf-btn bn">যাচাই করুন</button>
      </div>
      <div id="hv-result"></div>`;

    const wings = document.getElementById('wings');
    if (wings && wings.parentNode === main) main.insertBefore(sec, wings);
    else main.insertBefore(sec, main.children[1] || null);
  }

  window.hbHomeVerifySubmit = () => window.hbRunCleanVerify($('hv-code')?.value, $('hv-result'));

  async function renderMinistryDirectory() {
    if (typeof sb === 'undefined') return;
    const { data, error } = await sb.from('portal_team_showcase').select('*').eq('is_active', true).order('sort_order', { ascending: true });
    if (error || !Array.isArray(data) || !data.length) return;

    // Auto-fill missing photos from members table so leadership photos always display!
    const needPhoto = data.some(r => !r.photo_url);
    let memMapById = {}, memMapByName = {};
    if (needPhoto) {
      try {
        const { data: mems } = await sb.from('members').select('id,full_name_en,full_name_bn,photo_url');
        (mems || []).forEach(m => {
          if (m.photo_url) {
            memMapById[String(m.id)] = m.photo_url;
            if (m.full_name_en) memMapByName[m.full_name_en.trim().toLowerCase()] = m.photo_url;
            if (m.full_name_bn) memMapByName[m.full_name_bn.trim()] = m.photo_url;
          }
        });
      } catch (_) {}
    }

    const isEl = location.pathname.includes('election');
    const secList = isEl ? [{ key: 'election_commission', title: 'নির্বাচন কমিশন (Election Commission)', sub: 'HBAYEF Central Election Commission' }] : SECTIONS;

    const blocks = secList.map(sec => {
      const items = data.filter(r => r.page_key === sec.key);
      if (!items.length) return '';
      return `<section class="hb-dir-sec">
        <div class="hb-dir-head"><div><h2 class="bn">${sec.title}</h2><span style="font-size:11.5px;color:#CBD5E1">${sec.sub}</span></div><span class="badge badge-green">${items.length} জন</span></div>
        <div class="hb-dir-grid">
          ${items.map((r, i) => {
            const pUrl = r.photo_url
              || (r.member_id && memMapById[String(r.member_id)])
              || (r.display_name && memMapByName[r.display_name.trim().toLowerCase()])
              || (r.display_name_bn && memMapByName[r.display_name_bn.trim()])
              || '';
            return `<div class="hb-dir-card">
              <div class="hb-dir-frame">
                <span class="hb-dir-sl">#${r.sort_order || (i + 1)}</span>
                ${pUrl ? `<img src="${_e(pUrl)}" alt="${_e(r.display_name)}" loading="lazy">` : `<div class="hb-dir-empty">${_e((r.display_name || 'H')[0].toUpperCase())}</div>`}
              </div>
              <div class="hb-dir-info">
                <div class="hb-dir-en">${_e(r.display_name)}</div>
                ${r.display_name_bn ? `<div class="hb-dir-bn bn">${_e(r.display_name_bn)}</div>` : ''}
                <div class="hb-dir-des">${_e(r.designation || 'Executive Member')}</div>
              </div>
            </div>`;
          }).join('')}
        </div>
      </section>`;
    }).filter(Boolean).join('');

    if (!blocks) return;
    let host = document.getElementById('hb-team-directory');
    if (!host) {
      host = document.createElement('div');
      host.id = 'hb-team-directory';
      host.className = 'hb-dir-wrap';
      const main = document.querySelector('main') || document.body;
      const reg = document.getElementById('register');
      if (reg && reg.parentNode === main) main.insertBefore(host, reg);
      else main.appendChild(host);
    }
    host.innerHTML = blocks;
  }

  window.addEventListener('DOMContentLoaded', () => {
    injectCSS();
    mountHomeVerifySection();
    setTimeout(renderMinistryDirectory, 300);
  });
})();
