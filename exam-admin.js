/* HBAYEF BLDP Exam, Quiz Bank, 7-Committee & Document Studio v83 (Block 1 of 6) */
const EA_SUBJECTS = [
  'General Knowledge, History, Geography & Global Studies',
  'Leadership, Management & Human Relations',
  'Mathematics, IQ, Logic & Analytical Reasoning',
  'Organizational Administration, Governance & Public Relations',
  'Science, Environment, Health & Technology',
  'Personal Development, Psychology & Lifestyle',
  'Language, Literature & Communication Studies',
  'Economics, Finance, Business & Entrepreneurship',
  'ICT, Computer Science & Digital Innovation',
  'Civics, Law, Ethics & Social Responsibility',
  'Project Management, Research & Event Development',
  'Career Development, Professional Excellence & Future Readiness'
];

const EA_COMMITTEES = [
  { key: 'education',       bn: 'শিক্ষা, সংস্কৃতি ও প্রতিযোগিতা বিষয়ক কমিটি',     en: 'Education, Culture & Competition Committee' },
  { key: 'blood',           bn: 'স্বেচ্ছায় রক্তদান ও মানবিক সহায়তা কমিটি',       en: 'Voluntary Blood Donation & Humanitarian Committee' },
  { key: 'environment',     bn: 'পরিবেশ সুরক্ষা ও বৃক্ষরোপণ কমিটি',             en: 'Environment Protection & Tree Plantation Committee' },
  { key: 'street_children', bn: 'পথশিশু সহায়তা ও শীতবস্ত্র বিতরণ কমিটি',        en: 'Street Children Support & Winter Clothing Committee' },
  { key: 'health',          bn: 'স্বাস্থ্যসেবা ও সচেতনতা কমিটি',                 en: 'Healthcare & Awareness Committee' },
  { key: 'skill',           bn: 'যুব দক্ষতা উন্নয়ন ও ক্যারিয়ার কমিটি',           en: 'Youth Skill Development & Career Committee' },
  { key: 'debate_sports',   bn: 'যুব নেতৃত্ব, বিতর্ক ও ক্রীড়া উন্নয়ন কমিটি',      en: 'Youth Leadership, Debate & Sports Development Committee' }
];

const EA_MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const EA_MONTHS_BN = ['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];

window._EA = {
  exams: [], subs: [], qCounts: {}, examQs: {}, showExamQs: false, selExamId: '',
  members: [], desigs: [], orgs: [], monthlyPts: [], legacyPts: [],
  bank: [], bankSearch: '', bankComm: 'ALL', hostCfg: [],
  commSets: [], commMsgs: [], sigs: [], selComm: 'education', selSigScope: 'GLOBAL'
};

function eaNoFailGrade(score, total) {
  const pct = total > 0 ? Math.min(100, Math.round((Number(score || 0) / Number(total)) * 1000) / 10) : 0;
  if (pct >= 90) return { pct, gpa: 5.00, grade: 'A+' };
  if (pct >= 80) return { pct, gpa: 4.50, grade: 'A' };
  if (pct >= 70) return { pct, gpa: 4.00, grade: 'A-' };
  if (pct >= 60) return { pct, gpa: 3.50, grade: 'B+' };
  if (pct >= 50) return { pct, gpa: 3.00, grade: 'B' };
  if (pct >= 40) return { pct, gpa: 2.50, grade: 'B-' };
  if (pct >= 30) return { pct, gpa: 2.00, grade: 'C+' };
  if (pct >= 20) return { pct, gpa: 1.50, grade: 'C' };
  if (pct > 0)   return { pct, gpa: 1.00, grade: 'D' };
  return { pct: 0, gpa: 1.00, grade: 'P' };
}

function eaFormatSession(years) {
  const ys = [...new Set((years || []).map(Number).filter(Boolean))].sort((a, b) => a - b);
  if (!ys.length) return String(new Date().getFullYear());
  return ys.length === 1 ? String(ys[0]) : `${ys[0]}-${String(ys[ys.length - 1]).slice(-2)}`;
}

function eaGetOrgLogo(key) {
  if (key === 'BLDP') return _EA.commSets.find(x => x.committee_key === '_BLDP_LOGO')?.donation_details || window.HB_ORG_MAP?.BLDP?.logo_url || '';
  const o = _EA.orgs.find(x => String(x.org_key || '').toUpperCase() === String(key || '').toUpperCase());
  return o?.logo_url || window.HB_ORG_MAP?.[key]?.logo_url || window.HB_ORG_MAP?.HBAYEF?.logo_url || './icon.svg';
}

function eaOpenModal(title, bodyHtml) {
  let m = $('ea-modal');
  if (!m) {
    m = document.createElement('div');
    m.id = 'ea-modal'; m.className = 'no-print';
    m.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(4,16,38,.72);display:flex;align-items:center;justify-content:center;padding:14px;overflow-y:auto';
    m.onclick = e => { if (e.target === m) eaCloseModal(); };
    document.body.appendChild(m);
  }
  m.style.display = 'flex';
  m.innerHTML = `<div class="card-3d stack" style="width:100%;max-width:560px;max-height:88vh;overflow-y:auto;background:#FFFFFF;color:#0F172A">
    <div class="row-between" style="border-bottom:1px solid #CBD5E1;padding-bottom:8px">
      <h3 class="bn" style="font-size:16px;font-weight:800;color:#061838">${title}</h3>
      <button onclick="eaCloseModal()" class="btn btn-ghost bn" style="padding:3px 10px;font-size:12px">✕ বন্ধ</button>
    </div>${bodyHtml}</div>`;
}
function eaCloseModal() { const m = $('ea-modal'); if (m) m.style.display = 'none'; }

function eaShow(id) {
  ['ea-load', 'ea-login', 'ea-app'].forEach(v => $(v)?.classList.toggle('hidden', v !== id));
  $('ea-logout-btn')?.classList.toggle('hidden', id !== 'ea-app');
}

function eaSwTab(t) {
  ['ex', 'qz', 'cm', 'sg', 'st'].forEach(x => {
    $('ep-' + x)?.classList.toggle('hidden', x !== t);
    const b = $('et-' + x); if (b) b.className = 'btn bn ' + (x === t ? 'btn-green' : 'btn-royal');
  });
  if (t === 'ex') eaRenderExams();
  if (t === 'qz') eaRenderQuizBank();
  if (t === 'cm') eaRenderCommittees();
  if (t === 'sg') eaRenderSignatures();
  if (t === 'st') eaRenderStudio();
}

async function eaLogout() {
  try { await sb.auth.signOut(); } catch (_) {}
  eaShow('ea-login'); hbToast('লগআউট হয়েছে।');
}

async function eaLoadAll() {
  const jobs = [
    sb.from('monthly_exams').select('*').order('created_at', { ascending: false }).then(r => { _EA.exams = r.data || []; }),
    sb.from('monthly_exam_questions').select('exam_id').then(r => {
      const mp = {}; (r.data || []).forEach(q => { mp[q.exam_id] = (mp[q.exam_id] || 0) + 1; }); _EA.qCounts = mp;
    }),
    sb.from('monthly_exam_submissions').select('*').order('submitted_at', { ascending: false }).then(r => { _EA.subs = r.data || []; }),
    sb.from('members').select('id,member_code,full_name_en,full_name_bn,email,dob,photo_url,status,district,joining_date,is_supreme_authority').order('full_name_en').then(r => { _EA.members = r.data || []; }),
    sb.from('member_designations').select('*').then(async r => {
      if (r.data?.length) _EA.desigs = r.data;
      else { const fb = await sb.from('designations').select('*'); _EA.desigs = fb.data || []; }
    }),
    sb.from('organization_settings').select('*').then(async r => {
      if (r.data?.length) _EA.orgs = r.data;
      else { const fb = await sb.from('organizations').select('*'); _EA.orgs = fb.data || []; }
    }),
    sb.from('member_monthly_points').select('*').order('point_year', { ascending: false }).order('point_month', { ascending: false }).then(r => { _EA.monthlyPts = r.data || []; }),
    sb.from('member_points_legacy').select('*').then(r => { _EA.legacyPts = r.data || []; }),
    sb.from('quiz_question_bank').select('id,committee_key,category,question_text,option_a,option_b,option_c,option_d,correct_index,used_date,is_active').order('created_at', { ascending: false }).limit(800).then(r => { _EA.bank = r.data || []; }),
    sb.from('quiz_monthly_config').select('*').order('year_month', { ascending: false }).then(r => { _EA.hostCfg = r.data || []; }),
    sb.from('committee_settings').select('*').then(r => { _EA.commSets = r.data || []; }),
    sb.from('committee_daily_messages').select('*').order('day_order', { ascending: true }).then(r => { _EA.commMsgs = r.data || []; }),
    sb.from('portal_signatures').select('*').order('slot_no', { ascending: true }).then(r => { _EA.sigs = r.data || []; })
  ];
  await Promise.allSettled(jobs);
  if (!_EA.selExamId && _EA.exams.length) _EA.selExamId = _EA.exams[0].id;
  if (_EA.selExamId && _EA.showExamQs) await eaFetchExamQs(_EA.selExamId);
  eaRenderExams(); eaRenderQuizBank(); eaRenderCommittees(); eaRenderSignatures(); eaRenderStudio();
}
/* HBAYEF Exam Admin v83 — Bulletproof Bengali/English Bulk Parser & Boot (Block 2 of 6) */
function eaParseBulk(raw, mode = 'mcq') {
  const txt = String(raw || '').replace(/\r/g, '').trim();
  if (!txt) return [];

  const mapChar = ch => {
    const c = String(ch || '').trim().toUpperCase();
    if (c === 'A' || c === '1' || c === 'ক' || c === '১') return 0;
    if (c === 'B' || c === '2' || c === 'খ' || c === '২') return 1;
    if (c === 'C' || c === '3' || c === 'গ' || c === '৩') return 2;
    if (c === 'D' || c === '4' || c === 'ঘ' || c === '৪') return 3;
    return -1;
  };

  const normOpt = v => String(v || '').replace(/\*\*/g, '').replace(/^(?:\(?[A-Da-d1-4১-৪ক-ঘ][\)\.\:\-।]\s*)/, '').trim().toLowerCase();

  const resolveAns = (ansRaw, opts) => {
    const s = String(ansRaw || '').replace(/\*\*/g, '').replace(/[\*✓✔`"]/g, '').trim();
    if (!s) return -1;
    const ns = normOpt(s);
    if (ns) {
      const exact = opts.findIndex(o => normOpt(o) === ns);
      if (exact >= 0) return exact;
    }
    const lead = s.match(/^\(?([A-Da-d1-4১-৪ক-ঘ])(?:\)|\.|:|ঃ|-|।|\s|$)/);
    if (lead) {
      const idx = mapChar(lead[1]);
      if (idx >= 0) return idx;
    }
    if (ns.length >= 2) {
      const part = opts.findIndex(o => { const no = normOpt(o); return no && (no.includes(ns) || ns.includes(no)); });
      if (part >= 0) return part;
    }
    return -1;
  };

  if (mode === 'qa') {
    const pairs = txt.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
      const p = l.split(/\s*(?:\||::|=>|–|—|\t)\s*/);
      return p.length >= 2 ? { q: p[0].replace(/^[\d০-৯]+[\.\)\-।]\s*/, '').trim(), a: p.slice(1).join(' ').trim() } : null;
    }).filter(x => x && x.q && x.a);
    const pool = [...new Set(pairs.map(x => x.a))];
    const extra = ['উপরের কোনোটিই নয়', 'সবগুলো সঠিক', 'তথ্য অপ্রতুল', 'অন্যান্য'];
    return pairs.map(item => {
      const wrongs = pool.filter(x => x !== item.a).sort(() => Math.random() - 0.5).slice(0, 3);
      while (wrongs.length < 3) wrongs.push(extra[wrongs.length] || ('অপশন ' + (wrongs.length + 1)));
      const opts = [item.a, ...wrongs].sort(() => Math.random() - 0.5);
      return { question_text: item.q, option_a: opts[0], option_b: opts[1], option_c: opts[2], option_d: opts[3], correct_index: opts.indexOf(item.a), _matched: true };
    });
  }

  const rawLines = txt.split('\n').map(l => l.trim()).filter(Boolean);
  const pipeLines = rawLines.filter(l => l.split('|').length >= 6);
  if (pipeLines.length >= Math.max(1, rawLines.length * 0.6)) {
    return pipeLines.map(l => {
      const p = l.split('|').map(x => x.trim());
      const opts = [p[1], p[2], p[3], p[4]];
      const ci = resolveAns(p[5], opts);
      return { question_text: p[0].replace(/^[\d০-৯]+[\.\)\-।]\s*/, ''), option_a: opts[0], option_b: opts[1], option_c: opts[2], option_d: opts[3], correct_index: ci >= 0 ? ci : 0, _matched: ci >= 0 };
    });
  }

  const lines = [];
  rawLines.forEach(l => {
    if (!l.includes('|') && /(?:^|\s)\(?[কA][\)\.]\s+/.test(l) && /\s\(?[খB][\)\.]\s+/.test(l)) {
      l.split(/(?=\s\(?[A-Da-dক-ঘ][\)\.]\s+)/).forEach(p => { if (p.trim()) lines.push(p.trim()); });
    } else lines.push(l);
  });

  const out = []; let cur = null;
  const pushCur = () => {
    if (cur && cur.q && cur.opts.length >= 2) {
      while (cur.opts.length < 4) cur.opts.push('—');
      const ci = cur.ci >= 0 && cur.ci < 4 ? cur.ci : (cur.pendingAns ? resolveAns(cur.pendingAns, cur.opts) : -1);
      out.push({ question_text: cur.q, option_a: cur.opts[0], option_b: cur.opts[1], option_c: cur.opts[2], option_d: cur.opts[3], correct_index: ci >= 0 ? ci : 0, _matched: ci >= 0 });
    }
    cur = null;
  };

  for (const ln of lines) {
    const cl = ln.replace(/\*\*/g, '').replace(/^[•\-–—✓✔✅👉\s]+/, '').trim();
    const ansM = cl.match(/^(?:ans(?:wer)?|correct(?:\s*ans(?:wer)?)?|উত্তর|উ|সঠিক\s*উত্তর)\s*[:ঃ=\-–—।]\s*(.+)$/i);
    if (ansM && cur) {
      cur.pendingAns = ansM[1].trim();
      const ci = resolveAns(cur.pendingAns, cur.opts);
      if (ci >= 0) cur.ci = ci;
      continue;
    }
    const optM = cl.match(/^(?:\(?([A-Da-dক-ঘ])[\)\.\:\-।]\s*)(.+)$/);
    if (optM && cur) {
      let val = optM[2].trim();
      const idx = mapChar(optM[1]);
      if (/(\*|✓|✔|✅|\(সঠিক\)|\(correct\))$/i.test(val)) {
        val = val.replace(/(\*|✓|✔|✅|\(সঠিক\)|\(correct\))+$/gi, '').trim();
        cur.ci = idx >= 0 ? idx : cur.opts.length;
      }
      if (idx >= 0) cur.opts[idx] = val; else cur.opts.push(val);
      continue;
    }
    pushCur();
    cur = { q: cl.replace(/^(?:Q\.?\s*)?[\d০-৯]+[\.\)\:\-।]\s*/i, '').trim(), opts: [], ci: -1, pendingAns: '' };
  }
  pushCur();
  return out;
}

function eaPreviewBulk(areaId, modeId) {
  const qs = eaParseBulk($(areaId)?.value, modeId ? $(modeId)?.value : 'mcq');
  if (!qs.length) return hbToast('কোনো প্রশ্ন শনাক্ত হয়নি—ফরম্যাট চেক করুন।', 'error');
  const cnt = [0, 0, 0, 0];
  let unmatched = 0;
  qs.forEach(q => { cnt[q.correct_index]++; if (!q._matched) unmatched++; });
  const lt = ['ক/A', 'খ/B', 'গ/C', 'ঘ/D'];
  eaOpenModal(`🔍 প্রিভিউ — মোট ${qs.length}টি প্রশ্ন`, `
    <div class="stack">
      <div class="ea-box bn" style="font-size:12.5px">
        <b>উত্তরের বণ্টন:</b> ক/A: <b>${cnt[0]}</b> • খ/B: <b>${cnt[1]}</b> • গ/C: <b>${cnt[2]}</b> • ঘ/D: <b>${cnt[3]}</b>
        ${unmatched > 0 ? `<div style="color:#DC2626;font-weight:800;margin-top:4px">⚠️ ${unmatched}টি প্রশ্নের উত্তর শনাক্ত হয়নি (ডিফল্ট 'ক' ধরা হয়েছে)—ফরম্যাট ঠিক করুন!</div>` : '<div style="color:#006A4E;font-weight:800;margin-top:4px">✅ সব প্রশ্নের সঠিক উত্তর নির্ভুলভাবে শনাক্ত হয়েছে!</div>'}
      </div>
      ${qs.slice(0, 6).map((q, i) => `<div class="ea-box bn" style="font-size:12px">
        <b>${i + 1}. ${esc(q.question_text)}</b>
        <div style="color:#006A4E;font-weight:800;margin-top:3px">✓ উত্তর: ${lt[q.correct_index]}) ${esc([q.option_a,q.option_b,q.option_c,q.option_d][q.correct_index])}</div>
      </div>`).join('')}
    </div>`);
}

window.addEventListener('DOMContentLoaded', async () => {
  try { await hbBootCommon(); } catch (_) {}
  $('ea-login-form').onsubmit = async e => {
    e.preventDefault();
    const b = $('ea-lbtn'); b.disabled = true; b.textContent = 'Checking...';
    const { error } = await sb.auth.signInWithPassword({ email: $('ea-email').value.trim(), password: $('ea-pass').value });
    b.disabled = false; b.textContent = 'Unlock Studio';
    if (error) return hbToast('লগইন ব্যর্থ: ' + error.message, 'error');
    eaShow('ea-app'); await eaLoadAll(); hbToast('অ্যাডমিন স্টুডিও চালু হয়েছে!', 'success');
  };
  const { data } = await sb.auth.getSession();
  if (data?.session) { eaShow('ea-app'); await eaLoadAll(); } else eaShow('ea-login');
});
/* HBAYEF Exam Admin v83 — BLDP Exam UI & Question Edit/Delete (Block 3 of 6) */
async function eaFetchExamQs(examId) {
  const { data } = await sb.from('monthly_exam_questions').select('*').eq('exam_id', examId).order('sort_order', { ascending: true });
  _EA.examQs[examId] = data || [];
}

async function eaToggleExamQs(examId) {
  _EA.showExamQs = !_EA.showExamQs;
  if (_EA.showExamQs) await eaFetchExamQs(examId);
  eaRenderExams();
}

function eaRenderExams() {
  const el = $('ep-ex'); if (!el) return;
  const nowY = new Date().getFullYear(), nowM = new Date().getMonth() + 1;
  const selEx = _EA.exams.find(x => x.id === _EA.selExamId) || _EA.exams[0];
  const selSubs = selEx ? _EA.subs.filter(s => s.exam_id === selEx.id) : [];
  const selQs = selEx ? (_EA.examQs[selEx.id] || []) : [];

  const subOpts = EA_SUBJECTS.map((s, i) => `<option value="${esc(s)}">${i + 1}. ${esc(s)}</option>`).join('');
  const commOpts = EA_COMMITTEES.map(c => `<option value="${c.key}">${esc(c.bn)}</option>`).join('');
  const moOpts = EA_MONTHS.map((m, i) => `<option value="${i + 1}" ${i + 1 === nowM ? 'selected' : ''}>${m} (${EA_MONTHS_BN[i]})</option>`).join('');

  const exRows = _EA.exams.map(ex => {
    const qc = _EA.qCounts[ex.id] || 0, sc = _EA.subs.filter(s => s.exam_id === ex.id).length;
    const link = `${location.origin}${location.pathname.replace('exam-admin.html', 'member.html')}?exam=${encodeURIComponent(ex.exam_code)}`;
    const stCol = ex.status === 'open' ? 'badge-green' : (ex.status === 'published' ? 'badge-blue' : 'badge-gold');
    return `<tr style="${selEx?.id === ex.id ? 'background:#ECFDF5' : ''}">
      <td><b>${esc(ex.title)}</b><div style="font-size:11px;color:#475569">${esc(ex.subject_name)}</div><div style="font-size:10.5px;color:#00388C;font-family:monospace">${esc(ex.exam_code)} • ${EA_MONTHS[ex.exam_month - 1]} ${ex.exam_year} • ${ex.duration_minutes}m / ${ex.total_marks}pt</div></td>
      <td><b>${qc}</b> প্রশ্ন • <b>${sc}</b> জমা</td>
      <td><span class="badge ${stCol}">${esc(ex.status)}</span></td>
      <td><div style="display:flex;flex-wrap:wrap;gap:4px">
        <button onclick="_EA.selExamId='${ex.id}';_EA.showExamQs=false;eaRenderExams()" class="btn btn-royal bn" style="padding:4px 8px;font-size:11px">ম্যানেজ</button>
        <button onclick="eaEditExam('${ex.id}')" class="btn btn-ghost bn" style="padding:4px 8px;font-size:11px">✏️ এডিট</button>
        <button onclick="eaCopyText('${esc(link)}')" class="btn btn-ghost bn" style="padding:4px 8px;font-size:11px">🔗 লিংক</button>
        <button onclick="eaDelExam('${ex.id}')" class="btn btn-danger bn" style="padding:4px 8px;font-size:11px">🗑️ মুছুন</button>
      </div></td>
    </tr>`;
  }).join('');

  el.innerHTML = `
    <div class="card-3d stack">
      <h2 class="bn" style="font-size:17px;font-weight:800;color:#061838">➕ নতুন BLDP মাসিক পরীক্ষা তৈরি (১০ মিনিট • ২০ MCQ • ২-স্ট্রাইক)</h2>
      <div class="grid-2">
        <div><label class="bn" style="font-size:11.5px;font-weight:700;color:#475569">BLDP বিষয় (১২টি তালিকা) *</label><select id="ex-sub" class="inp" style="margin-top:3px">${subOpts}</select></div>
        <div><label class="bn" style="font-size:11.5px;font-weight:700;color:#475569">পরীক্ষার শিরোনাম *</label><input id="ex-title" class="inp" style="margin-top:3px" value="HBAYEF BLDP Exam — ${EA_MONTHS[nowM - 1]} ${nowY}" /></div>
      </div>
      <div class="grid-4">
        <div><label class="bn" style="font-size:11.5px;font-weight:700;color:#475569">সাল</label><input id="ex-yr" type="number" class="inp" value="${nowY}" /></div>
        <div><label class="bn" style="font-size:11.5px;font-weight:700;color:#475569">মাস</label><select id="ex-mo" class="inp">${moOpts}</select></div>
        <div><label class="bn" style="font-size:11.5px;font-weight:700;color:#475569">সময় / পূর্ণমান</label><div style="display:flex;gap:5px"><input id="ex-dur" type="number" class="inp" value="10" /><input id="ex-mrk" type="number" class="inp" value="20" /></div></div>
        <div><label class="bn" style="font-size:11.5px;font-weight:700;color:#475569">আয়োজক কমিটি</label><select id="ex-com" class="inp">${commOpts}</select></div>
      </div>
      <button onclick="eaCreateExam()" class="btn btn-green bn">✓ পরীক্ষা তৈরি করুন (ড্রাফট)</button>
    </div>

    <div class="card-3d stack">
      <h2 class="bn" style="font-size:17px;font-weight:800;color:#061838">📋 তৈরি করা BLDP পরীক্ষাসমূহ (${_EA.exams.length}টি)</h2>
      <div style="overflow-x:auto"><table class="ea-tbl"><thead><tr><th>পরীক্ষা ও বিষয়</th><th>প্রশ্ন / অংশগ্রহণ</th><th>অবস্থা</th><th>অ্যাকশন</th></tr></thead><tbody>${exRows || '<tr><td colspan="4" class="bn" style="text-align:center;color:#64748B">এখনো কোনো BLDP পরীক্ষা তৈরি হয়নি।</td></tr>'}</tbody></table></div>
    </div>

    ${selEx ? `<div class="card-3d stack">
      <div class="row-between">
        <div><span class="badge badge-blue">${esc(selEx.exam_code)}</span><h2 class="bn" style="font-size:17px;font-weight:800;color:#061838;margin-top:4px">${esc(selEx.title)}</h2><div style="font-size:12px;color:#006A4E;font-weight:700">${esc(selEx.subject_name)} • বর্তমান প্রশ্ন: ${_EA.qCounts[selEx.id] || 0}টি</div></div>
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          <button onclick="eaSetExamStatus('${selEx.id}','open')" class="btn btn-green bn">▶ চালু করুন</button>
          <button onclick="eaSetExamStatus('${selEx.id}','closed')" class="btn btn-ghost bn">⏹ বন্ধ</button>
          <button onclick="eaPublishAndSync('${selEx.id}')" class="btn btn-royal bn">📢 পাবলিশ ও ৫০০ পয়েন্টে যুক্ত</button>
        </div>
      </div>
      <div class="ea-box stack">
        <div class="row-between"><b class="bn" style="font-size:13.5px;color:#061838">📥 একবারে বাল্ক প্রশ্ন পেস্ট করুন</b><button onclick="eaToggleExamQs('${selEx.id}')" class="btn btn-royal bn" style="padding:5px 10px;font-size:11.5px">${_EA.showExamQs ? '▲ তালিকা লুকান' : `👁️ প্রশ্ন দেখুন/এডিট (${_EA.qCounts[selEx.id] || 0}টি)`}</button></div>
        <textarea id="ex-bulk" rows="5" class="inp bn" placeholder="১. বাংলাদেশের স্বাধীনতা দিবস কবে?&#10;ক) ১৬ ডিসেম্বর&#10;খ) ২৬ মার্চ&#10;গ) ২১ ফেব্রুয়ারি&#10;ঘ) ৭ মার্চ&#10;উত্তরঃ খ"></textarea>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <button onclick="eaPreviewBulk('ex-bulk')" class="btn btn-royal bn">🔍 প্রিভিউ</button>
          <button onclick="eaSaveExamBulk('${selEx.id}',false)" class="btn btn-green bn">➕ যুক্ত করুন</button>
          <button onclick="eaSaveExamBulk('${selEx.id}',true)" class="btn btn-danger bn">♻️ পুরোনো মুছে নতুন বসান</button>
          ${(_EA.qCounts[selEx.id] || 0) > 0 ? `<button onclick="eaClearExamQs('${selEx.id}')" class="btn btn-danger bn">🗑️ সব প্রশ্ন মুছুন</button>` : ''}
        </div>
      </div>
      ${_EA.showExamQs ? `<div class="stack"><b class="bn" style="font-size:14px;color:#061838">📝 প্রশ্নসমূহ (${selQs.length}টি):</b>
        ${selQs.map((q, i) => `<div class="ea-box stack" style="gap:5px"><div class="row-between"><b class="bn" style="font-size:13px;color:#061838">${i + 1}. ${esc(q.question_text)}</b><div style="display:flex;gap:5px;flex-shrink:0"><button onclick="eaEditExamQ('${selEx.id}','${q.id}')" class="btn btn-ghost bn" style="padding:3px 8px;font-size:11px">✏️ এডিট</button><button onclick="eaDelExamQ('${selEx.id}','${q.id}')" class="btn btn-danger bn" style="padding:3px 8px;font-size:11px">🗑️ মুছুন</button></div></div>
        <div class="bn" style="font-size:11.5px;color:#334155">${['A','B','C','D'].map((lt, idx) => `<span style="margin-right:10px;${q.correct_index === idx ? 'color:#006A4E;font-weight:800' : ''}">${lt}) ${esc([q.option_a,q.option_b,q.option_c,q.option_d][idx])}${q.correct_index === idx ? ' ✓' : ''}</span>`).join('')}</div></div>`).join('') || '<div class="bn" style="font-size:12.5px;color:#64748B">কোনো প্রশ্ন যুক্ত নেই।</div>'}</div>` : ''}
      <div class="stack"><h3 class="bn" style="font-size:15px;font-weight:800;color:#061838">📊 পরীক্ষার্থীদের ফলাফল (${selSubs.length} জন)</h3>
        <div style="overflow-x:auto"><table class="ea-tbl"><thead><tr><th>সদস্য</th><th>নম্বর</th><th>% • গ্রেড (GPA)</th><th>স্ট্রাইক</th><th>পয়েন্ট</th><th>এডিট / রিসেট</th></tr></thead><tbody>
          ${selSubs.map(s => `<tr><td><b>${esc(s.member_name)}</b> <span style="font-size:11px;color:#00388C;font-family:monospace">(${esc(s.member_code)})</span></td><td><b>${s.score} / ${s.total_marks}</b></td><td>${s.percentage}% • <b>${esc(s.grade)}</b> (${Number(s.gpa).toFixed(2)})</td><td>${s.strikes_used || 0}/2 ${s.auto_submitted ? '<span class="badge badge-red">Auto</span>' : ''}</td><td>${s.synced_to_board ? '<span class="badge badge-green">✓ যুক্ত</span>' : '<span class="badge badge-gold">বাকি</span>'}</td><td><div style="display:flex;gap:4px"><button onclick="eaEditSub('${s.id}')" class="btn btn-ghost bn" style="padding:3px 7px;font-size:11px">✏️ এডিট</button><button onclick="eaDelSub('${s.id}')" class="btn btn-danger bn" style="padding:3px 7px;font-size:11px">🗑️ রিসেট</button></div></td></tr>`).join('') || '<tr><td colspan="6" class="bn" style="text-align:center;color:#64748B">এখনো কেউ পরীক্ষা দেয়নি।</td></tr>'}
        </tbody></table></div></div>
    </div>` : ''}`;
}

async function eaCreateExam() {
  const subject_name = $('ex-sub').value, title = ($('ex-title').value || '').trim();
  const exam_year = Number($('ex-yr').value), exam_month = Number($('ex-mo').value);
  const duration_minutes = Math.max(1, Number($('ex-dur').value || 10));
  const total_marks = Math.max(1, Number($('ex-mrk').value || 20));
  const host_committee_key = $('ex-com').value;
  if (!title || !subject_name) return hbToast('শিরোনাম ও বিষয় দিন।', 'error');
  const subIdx = String(EA_SUBJECTS.indexOf(subject_name) + 1).padStart(2, '0');
  const exam_code = `BLDP-${exam_year}-${String(exam_month).padStart(2, '0')}-S${subIdx}-${Math.floor(100 + Math.random() * 899)}`;
  const { data, error } = await sb.from('monthly_exams').insert({
    exam_code, title, subject_name, exam_year, exam_month, host_committee_key,
    duration_minutes, total_marks, max_strikes: 2, status: 'draft'
  }).select().single();
  if (error) return hbToast('তৈরি ব্যর্থ: ' + error.message, 'error');
  _EA.selExamId = data.id;
  hbToast('পরীক্ষা তৈরি হয়েছে!', 'success'); await eaLoadAll();
}

function eaEditExam(id) {
  const ex = _EA.exams.find(x => x.id === id); if (!ex) return;
  eaOpenModal('✏️ BLDP পরীক্ষা এডিট করুন', `<div class="stack">
    <input id="ee-title" class="inp" value="${esc(ex.title)}" placeholder="পরীক্ষার শিরোনাম" />
    <select id="ee-sub" class="inp">${EA_SUBJECTS.map((s, i) => `<option value="${esc(s)}" ${s === ex.subject_name ? 'selected' : ''}>${i + 1}. ${esc(s)}</option>`).join('')}</select>
    <div class="grid-2"><input id="ee-yr" type="number" class="inp" value="${ex.exam_year}" /><select id="ee-mo" class="inp">${EA_MONTHS.map((m, i) => `<option value="${i + 1}" ${i + 1 === ex.exam_month ? 'selected' : ''}>${m}</option>`).join('')}</select></div>
    <div class="grid-3"><input id="ee-dur" type="number" class="inp" value="${ex.duration_minutes}" /><input id="ee-mrk" type="number" class="inp" value="${ex.total_marks}" /><select id="ee-st" class="inp">${['draft','open','closed','published'].map(s => `<option value="${s}" ${ex.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
    <select id="ee-com" class="inp">${EA_COMMITTEES.map(c => `<option value="${c.key}" ${c.key === ex.host_committee_key ? 'selected' : ''}>${esc(c.bn)}</option>`).join('')}</select>
    <button onclick="eaSaveExamEdit('${ex.id}')" class="btn btn-green bn">✓ পরিবর্তন সেভ করুন</button>
  </div>`);
}

async function eaSaveExamEdit(id) {
  const { error } = await sb.from('monthly_exams').update({
    title: $('ee-title').value.trim(), subject_name: $('ee-sub').value,
    exam_year: Number($('ee-yr').value), exam_month: Number($('ee-mo').value),
    duration_minutes: Math.max(1, Number($('ee-dur').value || 10)),
    total_marks: Math.max(1, Number($('ee-mrk').value || 20)),
    status: $('ee-st').value, host_committee_key: $('ee-com').value
  }).eq('id', id);
  if (error) return hbToast('আপডেট ব্যর্থ: ' + error.message, 'error');
  eaCloseModal(); hbToast('পরীক্ষা আপডেট হয়েছে!', 'success'); await eaLoadAll();
}

function eaEditExamQ(examId, qid) {
  const q = (_EA.examQs[examId] || []).find(x => x.id === qid); if (!q) return;
  eaOpenModal('✏️ পরীক্ষার প্রশ্ন এডিট করুন', `<div class="stack">
    <textarea id="eq-txt" rows="3" class="inp bn">${esc(q.question_text)}</textarea>
    <input id="eq-a" class="inp bn" value="${esc(q.option_a)}" placeholder="অপশন A" />
    <input id="eq-b" class="inp bn" value="${esc(q.option_b)}" placeholder="অপশন B" />
    <input id="eq-c" class="inp bn" value="${esc(q.option_c)}" placeholder="অপশন C" />
    <input id="eq-d" class="inp bn" value="${esc(q.option_d)}" placeholder="অপশন D" />
    <select id="eq-ans" class="inp bn">${['A (১ম অপশন)','B (২য় অপশন)','C (৩য় অপশন)','D (৪র্থ অপশন)'].map((l, i) => `<option value="${i}" ${q.correct_index === i ? 'selected' : ''}>সঠিক উত্তর: ${l}</option>`).join('')}</select>
    <button onclick="eaSaveExamQ('${examId}','${qid}')" class="btn btn-green bn">✓ প্রশ্ন সেভ করুন</button>
  </div>`);
}

async function eaSaveExamQ(examId, qid) {
  const { error } = await sb.from('monthly_exam_questions').update({
    question_text: $('eq-txt').value.trim(), option_a: $('eq-a').value.trim(),
    option_b: $('eq-b').value.trim(), option_c: $('eq-c').value.trim(),
    option_d: $('eq-d').value.trim(), correct_index: Number($('eq-ans').value)
  }).eq('id', qid);
  if (error) return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  eaCloseModal(); await eaFetchExamQs(examId); hbToast('প্রশ্ন আপডেট হয়েছে!', 'success'); eaRenderExams();
}

async function eaDelExamQ(examId, qid) {
  if (!confirm('এই প্রশ্নটি মুছে ফেলবেন?')) return;
  const { error } = await sb.from('monthly_exam_questions').delete().eq('id', qid);
  if (error) return hbToast('মুছতে ব্যর্থ: ' + error.message, 'error');
  hbToast('প্রশ্ন মুছে ফেলা হয়েছে।', 'success'); await eaLoadAll();
}

async function eaClearExamQs(examId) {
  if (!confirm('এই পরীক্ষার সব প্রশ্ন একসাথে মুছে ফেলবেন?')) return;
  const { error } = await sb.from('monthly_exam_questions').delete().eq('exam_id', examId);
  if (error) return hbToast('মুছতে ব্যর্থ: ' + error.message, 'error');
  _EA.examQs[examId] = []; hbToast('সব প্রশ্ন মুছে ফেলা হয়েছে।', 'success'); await eaLoadAll();
}
/* HBAYEF Exam Admin v83 — Submissions Sync & Full Daily Quiz Bank (Block 4 of 6) */
function eaEditSub(subId) {
  const s = _EA.subs.find(x => x.id === subId); if (!s) return;
  eaOpenModal(`✏️ ফলাফল এডিট — ${esc(s.member_name)}`, `<div class="stack">
    <div class="grid-2">
      <div><label class="bn" style="font-size:11.5px;font-weight:700">প্রাপ্ত নম্বর</label><input id="es-sc" type="number" step="0.5" class="inp" value="${s.score}" /></div>
      <div><label class="bn" style="font-size:11.5px;font-weight:700">পূর্ণমান</label><input id="es-tm" type="number" class="inp" value="${s.total_marks}" /></div>
    </div>
    <div class="grid-2">
      <div><label class="bn" style="font-size:11.5px;font-weight:700">স্ট্রাইক (০–২)</label><input id="es-st" type="number" min="0" max="2" class="inp" value="${s.strikes_used || 0}" /></div>
      <label style="display:flex;align-items:center;gap:8px;padding-top:18px;cursor:pointer"><input id="es-sy" type="checkbox" ${s.synced_to_board ? 'checked' : ''} /> <span class="bn" style="font-size:12px;font-weight:700">বোর্ডে সিংকড</span></label>
    </div>
    <button onclick="eaSaveSubEdit('${subId}')" class="btn btn-green bn">✓ নম্বর ও গ্রেড আপডেট করুন</button>
  </div>`);
}

async function eaSaveSubEdit(subId) {
  const sc = Number($('es-sc').value || 0), tm = Math.max(1, Number($('es-tm').value || 20));
  const g = eaNoFailGrade(sc, tm);
  const { error } = await sb.from('monthly_exam_submissions').update({
    score: sc, total_marks: tm, percentage: g.pct, gpa: g.gpa, grade: g.grade,
    strikes_used: Number($('es-st').value || 0), synced_to_board: $('es-sy').checked
  }).eq('id', subId);
  if (error) return hbToast('আপডেট ব্যর্থ: ' + error.message, 'error');
  eaCloseModal(); hbToast('ফলাফল আপডেট হয়েছে!', 'success'); await eaLoadAll();
}

async function eaDelSub(subId) {
  if (!confirm('এই পরীক্ষার্থীর জমা রিসেট/মুছে ফেলবেন?')) return;
  const { error } = await sb.from('monthly_exam_submissions').delete().eq('id', subId);
  if (error) return hbToast('মুছতে ব্যর্থ: ' + error.message, 'error');
  hbToast('সাবমিশন রিসেট হয়েছে।', 'success'); await eaLoadAll();
}

async function eaSaveExamBulk(examId, replaceAll) {
  const qs = eaParseBulk($('ex-bulk')?.value, 'mcq');
  if (!qs.length) return hbToast('কোনো সঠিক প্রশ্ন শনাক্ত হয়নি—ফরম্যাট চেক করুন।', 'error');
  const unm = qs.filter(q => !q._matched).length;
  if (unm > 0 && !confirm(`সতর্কতা: ${qs.length}টির মধ্যে ${unm}টি প্রশ্নের উত্তর শনাক্ত হয়নি (স্বয়ংক্রিয়ভাবে 'ক' ধরা হয়েছে)। তবুও সেভ করবেন?`)) return;
  if (replaceAll) await sb.from('monthly_exam_questions').delete().eq('exam_id', examId);
  const start = replaceAll ? 0 : (_EA.qCounts[examId] || 0);
  const rows = qs.map(({ _matched, ...q }, i) => ({ exam_id: examId, ...q, sort_order: start + i + 1 }));
  const { error } = await sb.from('monthly_exam_questions').insert(rows);
  if (error) return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  hbToast(`${rows.length}টি প্রশ্ন সফলভাবে যুক্ত হয়েছে!`, 'success'); await eaLoadAll();
}

async function eaSetExamStatus(examId, status) {
  const { error } = await sb.from('monthly_exams').update({ status }).eq('id', examId);
  if (error) return hbToast('আপডেট ব্যর্থ: ' + error.message, 'error');
  hbToast('পরীক্ষার অবস্থা আপডেট হয়েছে: ' + status, 'success'); await eaLoadAll();
}

async function eaPublishAndSync(examId) {
  const ex = _EA.exams.find(x => x.id === examId); if (!ex) return;
  if (!confirm('ফলাফল পাবলিশ করবেন এবং সবার নম্বর (০–২০) স্বয়ংক্রিয়ভাবে ৫০০ মাসিক বোর্ড পয়েন্টে যুক্ত করবেন?')) return;
  await sb.from('monthly_exams').update({ status: 'published' }).eq('id', examId);
  const pending = _EA.subs.filter(s => s.exam_id === examId && !s.synced_to_board);
  let synced = 0;
  for (const s of pending) {
    try {
      const { data: exRow } = await sb.from('member_monthly_points')
        .select('*').eq('member_id', s.member_id).eq('point_year', ex.exam_year).eq('point_month', ex.exam_month).maybeSingle();
      const addPts = Number(s.score || 0), tag = `BLDP (${ex.exam_code}): +${addPts}`;
      if (exRow) {
        await sb.from('member_monthly_points').update({
          points: Math.min(500, Number(exRow.points || 0) + addPts),
          remarks: exRow.remarks ? `${exRow.remarks} | ${tag}` : tag
        }).eq('id', exRow.id);
      } else {
        await sb.from('member_monthly_points').insert({ member_id: s.member_id, point_year: ex.exam_year, point_month: ex.exam_month, points: Math.min(500, addPts), remarks: tag });
      }
      await sb.from('monthly_exam_submissions').update({ synced_to_board: true }).eq('id', s.id);
      synced++;
    } catch (_) {}
  }
  hbToast(`পাবলিশ হয়েছে! ${synced} জনের নম্বর ৫০০ পয়েন্টে যুক্ত হয়েছে।`, 'success'); await eaLoadAll();
}

async function eaDelExam(id) {
  if (!confirm('এই পরীক্ষা ও এর সব প্রশ্ন-ফলাফল মুছে ফেলবেন?')) return;
  const { error } = await sb.from('monthly_exams').delete().eq('id', id);
  if (error) return hbToast('মুছতে ব্যর্থ: ' + error.message, 'error');
  _EA.selExamId = ''; hbToast('পরীক্ষা মুছে ফেলা হয়েছে।', 'success'); await eaLoadAll();
}

function eaCopyText(t) {
  navigator.clipboard?.writeText(t).then(() => hbToast('অটো-লিংক কপি হয়েছে!', 'success')).catch(() => prompt('লিংকটি কপি করুন:', t));
}

function eaRenderQuizBank() {
  const el = $('ep-qz'); if (!el) return;
  const ym = new Date().toISOString().slice(0, 7);
  const curHost = _EA.hostCfg.find(x => x.year_month === ym);
  const total = _EA.bank.length, unused = _EA.bank.filter(q => !q.used_date).length;
  const commOpts = EA_COMMITTEES.map(c => `<option value="${c.key}" ${curHost?.host_committee_key === c.key ? 'selected' : ''}>${esc(c.bn)}</option>`).join('');
  const qStr = (_EA.bankSearch || '').toLowerCase();
  const filtered = _EA.bank.filter(q => (_EA.bankComm === 'ALL' || q.committee_key === _EA.bankComm) && (!qStr || String(q.question_text || '').toLowerCase().includes(qStr) || String(q.category || '').toLowerCase().includes(qStr)));

  el.innerHTML = `
    <div class="card-3d stack">
      <h2 class="bn" style="font-size:17px;font-weight:800;color:#061838">🏛️ মাসিক ডেইলি কুইজ আয়োজক কমিটি</h2>
      <div class="grid-3"><input id="qz-ym" type="month" class="inp" value="${ym}" /><select id="qz-host" class="inp">${commOpts}</select><button onclick="eaSaveQuizHost()" class="btn btn-green bn">✓ হোস্ট সেভ</button></div>
      ${_EA.hostCfg.length ? `<div style="display:flex;flex-wrap:wrap;gap:6px">${_EA.hostCfg.map(h => `<span class="ea-box" style="padding:5px 10px;font-size:11.5px;display:inline-flex;align-items:center;gap:6px"><b>${esc(h.year_month)}:</b> ${esc(h.host_committee_name)} <button onclick="eaDelQuizHost('${esc(h.year_month)}')" class="btn btn-danger" style="padding:1px 6px;font-size:10px">✕</button></span>`).join('')}</div>` : ''}
      <div class="bn" style="font-size:12px;color:#475569">মোট প্রশ্ন: <b>${total}টি</b> • অব্যবহৃত: <b style="color:#006A4E">${unused}টি</b> • ব্যবহৃত: <b>${total - unused}টি</b></div>
    </div>
    <div class="card-3d stack">
      <div class="row-between">
        <h2 class="bn" style="font-size:17px;font-weight:800;color:#061838">📥 হাজারো কুইজ প্রশ্ন একবারে আপলোড</h2>
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button onclick="eaResetBankUsed()" class="btn btn-ghost bn" style="font-size:11.5px">↻ তারিখ রিসেট</button>
          <button onclick="eaClearAllBank()" class="btn btn-danger bn" style="font-size:11.5px">🗑️ সব প্রশ্ন মুছুন</button>
        </div>
      </div>
      <div class="grid-3">
        <select id="qb-mode" class="inp bn"><option value="mcq">মোড ১: পূর্ণ MCQ (ক/খ/গ/ঘ + উত্তরঃ)</option><option value="qa">মোড ২: প্রশ্ন | সঠিক উত্তর</option></select>
        <select id="qb-com" class="inp">${commOpts}</select><input id="qb-cat" class="inp" value="General Knowledge" placeholder="ক্যাটাগরি" />
      </div>
      <textarea id="qb-raw" rows="5" class="inp bn" placeholder="একবারে ৩০০ বা ১,০০০ প্রশ্ন পেস্ট করুন...\nপ্রশ্ন | অপশন ১ | অপশন ২ | অপশন ৩ | অপশন ৪ | উত্তর\nঅথবা ক/খ/গ/ঘ + উত্তরঃ ..."></textarea>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button onclick="eaPreviewBulk('qb-raw','qb-mode')" class="btn btn-royal bn">🔍 উত্তর প্রিভিউ চেক করুন</button>
        <button onclick="eaImportQuizBank()" class="btn btn-green bn">⬆️ প্রশ্ন ব্যাংকে সেভ করুন</button>
      </div>
    </div>
    <div class="card-3d stack">
      <h2 class="bn" style="font-size:16.5px;font-weight:800;color:#061838">🔎 প্রশ্ন ব্যাংক দেখুন, এডিট ও ডিলিট করুন (${filtered.length}টি)</h2>
      <div class="grid-2">
        <input id="qb-search" oninput="_EA.bankSearch=this.value;eaRenderQuizBank()" value="${esc(_EA.bankSearch)}" class="inp bn" placeholder="প্রশ্ন বা ক্যাটাগরি খুঁজুন..." />
        <select onchange="_EA.bankComm=this.value;eaRenderQuizBank()" class="inp"><option value="ALL" ${_EA.bankComm === 'ALL' ? 'selected' : ''}>সব কমিটি</option>${EA_COMMITTEES.map(c => `<option value="${c.key}" ${_EA.bankComm === c.key ? 'selected' : ''}>${esc(c.bn)}</option>`).join('')}</select>
      </div>
      <div class="stack">
        ${filtered.slice(0, 40).map((q, i) => `<div class="ea-box stack" style="gap:5px"><div class="row-between"><div class="bn" style="font-size:13px;font-weight:700;color:#061838">${i + 1}. ${esc(q.question_text)} ${q.used_date ? `<span class="badge badge-gold" style="font-size:10px">${esc(q.used_date)}</span>` : '<span class="badge badge-green" style="font-size:10px">নতুন</span>'}</div>
          <div style="display:flex;gap:5px;flex-shrink:0"><button onclick="eaEditBankQ('${q.id}')" class="btn btn-ghost bn" style="padding:3px 8px;font-size:11px">✏️ এডিট</button><button onclick="eaDelBankQ('${q.id}')" class="btn btn-danger bn" style="padding:3px 8px;font-size:11px">🗑️ মুছুন</button></div></div>
          <div class="bn" style="font-size:11.5px;color:#334155">${['ক','খ','গ','ঘ'].map((lt, idx) => `<span style="margin-right:10px;${q.correct_index === idx ? 'color:#006A4E;font-weight:800' : ''}">${lt}) ${esc([q.option_a,q.option_b,q.option_c,q.option_d][idx] || '')}${q.correct_index === idx ? ' ✓' : ''}</span>`).join('')}</div></div>`).join('') || '<div class="bn" style="font-size:12.5px;color:#64748B">কোনো প্রশ্ন পাওয়া যায়নি।</div>'}
      </div>
    </div>`;
}

function eaEditBankQ(qid) {
  const q = _EA.bank.find(x => x.id === qid); if (!q) return;
  eaOpenModal('✏️ কুইজ ব্যাংকের প্রশ্ন এডিট করুন', `<div class="stack">
    <textarea id="eb-txt" rows="3" class="inp bn">${esc(q.question_text)}</textarea>
    <div class="grid-2"><input id="eb-a" class="inp bn" value="${esc(q.option_a || '')}" /><input id="eb-b" class="inp bn" value="${esc(q.option_b || '')}" /><input id="eb-c" class="inp bn" value="${esc(q.option_c || '')}" /><input id="eb-d" class="inp bn" value="${esc(q.option_d || '')}" /></div>
    <div class="grid-2"><select id="eb-ans" class="inp bn">${['ক / A','খ / B','গ / C','ঘ / D'].map((l, i) => `<option value="${i}" ${q.correct_index === i ? 'selected' : ''}>সঠিক উত্তর: ${l}</option>`).join('')}</select><input id="eb-cat" class="inp" value="${esc(q.category || 'General Knowledge')}" /></div>
    <div class="grid-2"><select id="eb-com" class="inp">${EA_COMMITTEES.map(c => `<option value="${c.key}" ${c.key === q.committee_key ? 'selected' : ''}>${esc(c.bn)}</option>`).join('')}</select><label style="display:flex;align-items:center;gap:7px;cursor:pointer"><input id="eb-rst" type="checkbox" /> <span class="bn" style="font-size:12px;font-weight:700">ব্যবহৃত তারিখ রিসেট</span></label></div>
    <button onclick="eaSaveBankQ('${qid}')" class="btn btn-green bn">✓ পরিবর্তন সেভ করুন</button></div>`);
}

async function eaSaveBankQ(qid) {
  const upd = { question_text: $('eb-txt').value.trim(), option_a: $('eb-a').value.trim(), option_b: $('eb-b').value.trim(), option_c: $('eb-c').value.trim(), option_d: $('eb-d').value.trim(), correct_index: Number($('eb-ans').value), category: $('eb-cat').value.trim() || 'General Knowledge', committee_key: $('eb-com').value };
  if ($('eb-rst')?.checked) upd.used_date = null;
  const { error } = await sb.from('quiz_question_bank').update(upd).eq('id', qid);
  if (error) return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  eaCloseModal(); hbToast('প্রশ্ন আপডেট হয়েছে!', 'success'); await eaLoadAll();
}

async function eaDelBankQ(qid) {
  if (!confirm('এই কুইজ প্রশ্নটি মুছে ফেলবেন?')) return;
  const { error } = await sb.from('quiz_question_bank').delete().eq('id', qid);
  if (error) return hbToast('মুছতে ব্যর্থ: ' + error.message, 'error');
  hbToast('প্রশ্ন মুছে ফেলা হয়েছে।', 'success'); await eaLoadAll();
}

async function eaClearAllBank() {
  if (!confirm('পুরো কুইজ ব্যাংকের সব প্রশ্ন মুছে ফেলবেন?')) return;
  const { error } = await sb.from('quiz_question_bank').delete().neq('id', '00000000-0000-0000-0000-000000000000');
  if (error) return hbToast('মুছতে ব্যর্থ: ' + error.message, 'error');
  hbToast('সব পুরোনো প্রশ্ন মুছে ফেলা হয়েছে!', 'success'); await eaLoadAll();
}

async function eaSaveQuizHost() {
  const ym = $('qz-ym').value, ck = $('qz-host').value, cm = EA_COMMITTEES.find(c => c.key === ck) || EA_COMMITTEES[0];
  const { error } = await sb.from('quiz_monthly_config').upsert({ year_month: ym, host_committee_key: cm.key, host_committee_name: cm.en, updated_at: new Date().toISOString() });
  if (error) return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  hbToast(`${ym} মাসের হোস্ট সেভ হয়েছে!`, 'success'); await eaLoadAll();
}

async function eaDelQuizHost(ym) {
  if (!confirm(`${ym} মাসের হোস্ট সেটিংস মুছে ফেলবেন?`)) return;
  await sb.from('quiz_monthly_config').delete().eq('year_month', ym);
  hbToast('হোস্ট মুছে ফেলা হয়েছে।', 'success'); await eaLoadAll();
}

async function eaImportQuizBank() {
  const mode = $('qb-mode').value, ck = $('qb-com').value, cat = ($('qb-cat').value || 'General Knowledge').trim();
  const qs = eaParseBulk($('qb-raw')?.value, mode);
  if (!qs.length) return hbToast('কোনো সঠিক প্রশ্ন পাওয়া যায়নি।', 'error');
  const unm = qs.filter(q => !q._matched).length;
  const allZero = qs.length >= 5 && qs.every(q => q.correct_index === 0);
  if ((unm > 0 || allZero) && !confirm(`⚠️ সতর্কতা: ${qs.length}টি প্রশ্নের মধ্যে ${unm}টির উত্তর শনাক্ত হয়নি${allZero ? ' (সবগুলোর উত্তর ক/A ধরা পড়েছে!)' : ''}। আগে "🔍 উত্তর প্রিভিউ" দেখে নিন। তবুও সেভ করবেন?`)) return;
  const rows = qs.map(({ _matched, ...q }) => ({ committee_key: ck, category: cat, ...q, is_active: true }));
  let saved = 0;
  for (let i = 0; i < rows.length; i += 200) {
    const { error } = await sb.from('quiz_question_bank').insert(rows.slice(i, i + 200));
    if (error) return hbToast(`আপলোড থেমেছে (${saved}টি সেভ): ` + error.message, 'error');
    saved += Math.min(200, rows.length - i);
  }
  $('qb-raw').value = ''; hbToast(`${saved}টি নতুন প্রশ্ন নির্ভুলভাবে কুইজ ব্যাংকে যুক্ত হয়েছে!`, 'success'); await eaLoadAll();
}

async function eaResetBankUsed() {
  if (!confirm('সব প্রশ্নের ব্যবহৃত তারিখ রিসেট করবেন?')) return;
  const { error } = await sb.from('quiz_question_bank').update({ used_date: null }).not('used_date', 'is', null);
  if (error) return hbToast('ব্যর্থ: ' + error.message, 'error');
  hbToast('প্রশ্ন ব্যাংক রিসেট হয়েছে!', 'success'); await eaLoadAll();
}
/* HBAYEF Exam Admin v83 — 7-Committees Daily Messages & Signatures Manager (Block 5 of 6) */
function eaRenderCommittees() {
  const el = $('ep-cm'); if (!el) return;
  const ck = _EA.selComm;
  const cm = EA_COMMITTEES.find(c => c.key === ck) || EA_COMMITTEES[0];
  const st = _EA.commSets.find(x => x.committee_key === ck) || { committee_key: ck, committee_name_bn: cm.bn, committee_name_en: cm.en, donation_enabled: false };
  const msgs = _EA.commMsgs.filter(m => m.committee_key === ck);

  el.innerHTML = `<div class="card-3d stack">
    <div class="row-between">
      <h2 class="bn" style="font-size:17px;font-weight:800;color:#061838">🏛️ ৭ কমিটির ডেইলি বার্তা ও ডোনেশন</h2>
      <select onchange="_EA.selComm=this.value;eaRenderCommittees()" class="inp" style="max-width:340px">${EA_COMMITTEES.map(c => `<option value="${c.key}" ${c.key === ck ? 'selected' : ''}>${esc(c.bn)}</option>`).join('')}</select>
    </div>
    <div class="ea-box stack">
      <label style="display:flex;align-items:center;gap:10px;cursor:pointer"><input id="cm-don-on" type="checkbox" ${st.donation_enabled ? 'checked' : ''} style="width:19px;height:19px;accent-color:#006A4E" /><span class="bn" style="font-size:13.5px;font-weight:800;color:#061838">এই কমিটিতে “সহায়তা / ডোনেশন” বক্স চালু রাখুন</span></label>
      <div class="grid-2"><input id="cm-don-t" class="inp bn" placeholder="ডোনেশন শিরোনাম" value="${esc(st.donation_title || 'মানবিক সহায়তা ও অনুদান')}" /><input id="cm-don-n" class="inp" placeholder="বিকাশ / নগদ / যোগাযোগ নম্বর" value="${esc(st.donation_number || '')}" /></div>
      <textarea id="cm-don-d" rows="2" class="inp bn" placeholder="সহায়তার বিবরণ...">${esc(st.donation_details || '')}</textarea>
      <button onclick="eaSaveCommSet('${ck}')" class="btn btn-green bn">✓ ডোনেশন সেটিংস সেভ</button>
    </div>
    <div class="ea-box stack">
      <div class="bn" style="font-size:14px;font-weight:800;color:#061838">💬 প্রতিদিনের অটো-রোটেটিং বার্তা (প্রতি লাইনে ১টি, শিরোনাম চাইলে <code>শিরোনাম | বার্তা</code>)</div>
      <textarea id="cm-bulk-msg" rows="4" class="inp bn" placeholder="রক্তদানের গুরুত্ব | এক ব্যাগ রক্ত বাঁচাতে পারে তিনটি প্রাণ।"></textarea>
      <button onclick="eaAddCommMsgs('${ck}')" class="btn btn-royal bn">➕ বার্তাগুলো যুক্ত করুন</button>
    </div>
    <div class="stack">
      <div class="row-between"><b class="bn" style="font-size:13.5px;color:#061838">বর্তমান বার্তাসমূহ (${msgs.length}টি):</b>${msgs.length ? `<button onclick="eaClearCommMsgs('${ck}')" class="btn btn-danger bn" style="padding:4px 9px;font-size:11px">🗑️ সব মুছুন</button>` : ''}</div>
      ${msgs.map((m, i) => `<div class="ea-box row-between"><div class="bn" style="font-size:12.5px"><b>দিন ${m.day_order || (i + 1)}:</b> ${m.title ? `<b>${esc(m.title)}</b> — ` : ''}${esc(m.message)}</div><div style="display:flex;gap:5px;flex-shrink:0"><button onclick="eaEditCommMsg('${m.id}')" class="btn btn-ghost bn" style="padding:3px 8px;font-size:11px">✏️ এডিট</button><button onclick="eaDelCommMsg('${m.id}')" class="btn btn-danger bn" style="padding:3px 8px;font-size:11px">🗑️ মুছুন</button></div></div>`).join('') || '<div class="bn" style="font-size:12.5px;color:#64748B">এখনো কোনো ডেইলি বার্তা যুক্ত হয়নি।</div>'}
    </div>
  </div>`;
}

function eaEditCommMsg(id) {
  const m = _EA.commMsgs.find(x => x.id === id); if (!m) return;
  eaOpenModal('✏️ ডেইলি বার্তা এডিট করুন', `<div class="stack"><div class="grid-2"><input id="em-day" type="number" min="1" class="inp" value="${m.day_order || 1}" /><input id="em-ttl" class="inp bn" value="${esc(m.title || '')}" placeholder="শিরোনাম (ঐচ্ছিক)" /></div><textarea id="em-msg" rows="4" class="inp bn">${esc(m.message || '')}</textarea><button onclick="eaSaveCommMsgEdit('${id}')" class="btn btn-green bn">✓ বার্তা আপডেট করুন</button></div>`);
}

async function eaSaveCommMsgEdit(id) {
  const { error } = await sb.from('committee_daily_messages').update({ day_order: Math.max(1, Number($('em-day').value || 1)), title: $('em-ttl').value.trim(), message: $('em-msg').value.trim() }).eq('id', id);
  if (error) return hbToast('আপডেট ব্যর্থ: ' + error.message, 'error');
  eaCloseModal(); hbToast('বার্তা আপডেট হয়েছে!', 'success'); await eaLoadAll();
}

async function eaSaveCommSet(ck) {
  const cm = EA_COMMITTEES.find(c => c.key === ck) || EA_COMMITTEES[0];
  const { error } = await sb.from('committee_settings').upsert({ committee_key: ck, committee_name_bn: cm.bn, committee_name_en: cm.en, donation_enabled: $('cm-don-on').checked, donation_title: $('cm-don-t').value.trim(), donation_number: $('cm-don-n').value.trim(), donation_details: $('cm-don-d').value.trim(), updated_at: new Date().toISOString() });
  if (error) return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  hbToast('কমিটি সেটিংস সেভ হয়েছে!', 'success'); await eaLoadAll();
}

async function eaAddCommMsgs(ck) {
  const lines = ($('cm-bulk-msg').value || '').split('\n').map(l => l.trim()).filter(Boolean);
  if (!lines.length) return hbToast('অন্তত একটি বার্তা লিখুন।', 'error');
  const base = _EA.commMsgs.filter(m => m.committee_key === ck).length;
  const rows = lines.map((l, i) => { const p = l.split('|').map(x => x.trim()); return { committee_key: ck, day_order: base + i + 1, title: p.length >= 2 ? p[0] : '', message: p.length >= 2 ? p.slice(1).join(' | ') : p[0], is_active: true }; });
  const { error } = await sb.from('committee_daily_messages').insert(rows);
  if (error) return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  hbToast(`${rows.length}টি ডেইলি বার্তা যুক্ত হয়েছে!`, 'success'); await eaLoadAll();
}

async function eaDelCommMsg(id) { if (!confirm('এই বার্তাটি মুছে ফেলবেন?')) return; await sb.from('committee_daily_messages').delete().eq('id', id); hbToast('বার্তা মুছে ফেলা হয়েছে।', 'success'); await eaLoadAll(); }
async function eaClearCommMsgs(ck) { if (!confirm('এই কমিটির সব ডেইলি বার্তা একসাথে মুছে ফেলবেন?')) return; await sb.from('committee_daily_messages').delete().eq('committee_key', ck); hbToast('সব বার্তা মুছে ফেলা হয়েছে।', 'success'); await eaLoadAll(); }

function eaRenderSignatures() {
  const el = $('ep-sg'); if (!el) return;
  const sc = _EA.selSigScope, bldpLogo = eaGetOrgLogo('BLDP');
  const scopeOpts = `<option value="GLOBAL" ${sc === 'GLOBAL' ? 'selected' : ''}>গ্লোবাল (সব সার্টিফিকেট, মার্কশিট ও লেটার)</option>` + EA_COMMITTEES.map(c => `<option value="${c.key}" ${sc === c.key ? 'selected' : ''}>কমিটি: ${esc(c.bn)}</option>`).join('');
  const buildSlots = (docType, count) => {
    let h = '';
    for (let i = 1; i <= count; i++) {
      const r = _EA.sigs.find(x => x.doc_type === docType && x.scope === sc && x.slot_no === i) || {};
      const key = `${docType}-${i}`;
      h += `<div class="ea-box stack" style="gap:8px">
        <div class="row-between"><b class="bn" style="font-size:13px;color:#061838">স্বাক্ষর স্লট #${i}</b>${r.signer_name ? `<button onclick="eaClearSig('${docType}',${i})" class="btn btn-danger bn" style="padding:2px 8px;font-size:10.5px">খালি করুন</button>` : '<span class="badge badge-blue">খালি</span>'}</div>
        <input id="sg-n-${key}" class="inp" placeholder="স্বাক্ষরকারীর পূর্ণ নাম" value="${esc(r.signer_name || '')}" />
        <input id="sg-d-${key}" class="inp" placeholder="পদবী" value="${esc(r.signer_designation || r.signer_title || '')}" />
        <input id="sg-f-${key}" type="file" accept="image/*" class="inp" />
        ${r.signature_url ? `<div style="background:#FFF;border:1px solid #CBD5E1;border-radius:8px;padding:6px;text-align:center"><img src="${esc(r.signature_url)}" class="ea-sig-img" alt="Sig" /></div>` : ''}
        <button onclick="eaSaveSig('${docType}',${i})" class="btn btn-green bn" style="padding:7px 12px;font-size:12px">✓ স্লট #${i} সেভ</button>
      </div>`;
    }
    return h;
  };
  el.innerHTML = `<div class="card-3d stack">
    <div class="row-between">
      <div><h2 class="bn" style="font-size:17px;font-weight:800;color:#061838">🎓 BLDP পরীক্ষার নিজস্ব লোগো</h2><div class="bn" style="font-size:12px;color:#475569">সব BLDP মার্কশিট ও সার্টিফিকেটের ডান পাশে বসবে।</div></div>
      <div style="display:flex;align-items:center;gap:8px">${bldpLogo ? `<img src="${esc(bldpLogo)}" style="width:52px;height:52px;object-fit:contain;border-radius:10px;border:1px solid #CBD5E1;background:#FFF;padding:3px" /><button onclick="eaDelBldpLogo()" class="btn btn-danger bn" style="padding:5px 9px;font-size:11px">🗑️ মুছুন</button>` : '<span class="badge badge-gold">লোগো নেই</span>'}</div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><input id="bldp-lg-file" type="file" accept="image/*" class="inp" style="flex:1;min-width:220px" /><button onclick="eaSaveBldpLogo()" class="btn btn-green bn">⬆️ BLDP লোগো সেভ</button></div>
  </div>
  <div class="card-3d stack">
    <div class="row-between"><h2 class="bn" style="font-size:17px;font-weight:800;color:#061838">✍️ ডায়নামিক স্বাক্ষর ম্যানেজার</h2><select onchange="_EA.selSigScope=this.value;eaRenderSignatures()" class="inp" style="max-width:300px">${scopeOpts}</select></div>
    <h3 class="bn" style="font-size:15px;font-weight:800;color:#006A4E">🏅 সার্টিফিকেট ও লেটার (সর্বোচ্চ ৫টি)</h3><div class="grid-3">${buildSlots('certificate', 5)}</div>
    <h3 class="bn" style="font-size:15px;font-weight:800;color:#00388C;margin-top:8px">📊 মার্কশিট ও পারফরম্যান্স কার্ড (সর্বোচ্চ ৬টি)</h3><div class="grid-3">${buildSlots('marksheet', 6)}</div>
  </div>`;
}

function eaImgToCleanPng(file, maxW = 360, stripWhite = true) {
  return new Promise(res => {
    const im = new Image();
    im.onload = () => {
      const sc = Math.min(1, maxW / im.width), w = Math.round(im.width * sc), h = Math.round(im.height * sc);
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const x = c.getContext('2d'); x.drawImage(im, 0, 0, w, h);
      if (stripWhite) { const imgd = x.getImageData(0, 0, w, h), d = imgd.data; for (let i = 0; i < d.length; i += 4) if (d[i] > 218 && d[i + 1] > 218 && d[i + 2] > 218) d[i + 3] = 0; x.putImageData(imgd, 0, 0); }
      res(c.toDataURL('image/png'));
    };
    im.onerror = () => res(''); im.src = URL.createObjectURL(file);
  });
}

async function eaSaveBldpLogo() {
  const f = $('bldp-lg-file')?.files?.[0]; if (!f) return hbToast('আগে লোগো সিলেক্ট করুন।', 'error');
  const url = await eaImgToCleanPng(f, 320, false);
  const { error } = await sb.from('committee_settings').upsert({ committee_key: '_BLDP_LOGO', committee_name_bn: 'BLDP Logo', committee_name_en: 'BLDP Logo', donation_enabled: false, donation_details: url, updated_at: new Date().toISOString() });
  if (error) return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  hbToast('BLDP লোগো সেভ হয়েছে!', 'success'); await eaLoadAll();
}

async function eaDelBldpLogo() { if (!confirm('BLDP লোগোটি মুছে ফেলবেন?')) return; await sb.from('committee_settings').delete().eq('committee_key', '_BLDP_LOGO'); hbToast('BLDP লোগো মুছে ফেলা হয়েছে।', 'success'); await eaLoadAll(); }

async function eaSaveSig(docType, slotNo) {
  const sc = _EA.selSigScope, key = `${docType}-${slotNo}`;
  const name = ($('sg-n-' + key)?.value || '').trim(), desig = ($('sg-d-' + key)?.value || '').trim();
  const file = $('sg-f-' + key)?.files?.[0];
  const old = _EA.sigs.find(x => x.doc_type === docType && x.scope === sc && x.slot_no === slotNo);
  const url = file ? await eaImgToCleanPng(file, 360, true) : (old?.signature_url || '');
  const { error } = await sb.from('portal_signatures').upsert({ doc_type: docType, scope: sc, slot_no: slotNo, signer_name: name, signer_designation: desig, signature_url: url, is_active: !!name, updated_at: new Date().toISOString() }, { onConflict: 'doc_type,scope,slot_no' });
  if (error) return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  hbToast(`স্লট #${slotNo} সেভ হয়েছে!`, 'success'); await eaLoadAll();
}

async function eaClearSig(docType, slotNo) {
  if (!confirm(`স্লট #${slotNo} খালি করবেন?`)) return;
  await sb.from('portal_signatures').delete().eq('doc_type', docType).eq('scope', _EA.selSigScope).eq('slot_no', slotNo);
  hbToast(`স্লট #${slotNo} খালি করা হয়েছে।`, 'success'); await eaLoadAll();
}

function eaGetActiveSigs(docType, scopeKey = 'GLOBAL') {
  const max = docType === 'certificate' ? 5 : 6;
  const scoped = _EA.sigs.filter(x => x.doc_type === docType && x.scope === scopeKey && x.signer_name && x.is_active !== false);
  const list = scoped.length ? scoped : _EA.sigs.filter(x => x.doc_type === docType && x.scope === 'GLOBAL' && x.signer_name && x.is_active !== false);
  return list.sort((a, b) => a.slot_no - b.slot_no).slice(0, max);
}

function eaSigBarHtml(sigs, isMarksheet = false, lineCol = '#061838', nameCol = '#061838') {
  if (!sigs.length) return '';
  const cols = isMarksheet && sigs.length > 3 ? 3 : sigs.length;
  return `<div style="display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));gap:14px 20px;width:100%;margin-top:16px;align-items:end">${sigs.map(s => `<div style="text-align:center">${s.signature_url ? `<img src="${esc(s.signature_url)}" class="ea-sig-img" alt="Signature" />` : '<div style="height:34px"></div>'}<div style="border-top:1.3px solid ${lineCol};padding-top:4px;font-size:11px;font-weight:800;color:${nameCol};line-height:1.25">${esc(s.signer_name)}</div><div style="font-size:9.3px;font-weight:600;color:#475569;line-height:1.25;margin-top:1px">${esc(s.signer_designation || s.signer_title || '')}</div></div>`).join('')}</div>`;
}
/* HBAYEF Exam Admin v83 — Document Studio: Marksheet, 4-Org Certs & Letters (Block 6 of 6) */
function eaRenderStudio() {
  const el = $('ep-st'); if (!el) return;
  const memOpts = _EA.members.map(m => `<option value="${m.id}">${esc(m.full_name_en)} (${esc(m.member_code)})</option>`).join('');
  const yrs = [...new Set([new Date().getFullYear(), ..._EA.monthlyPts.map(r => Number(r.point_year)), ..._EA.exams.map(e => Number(e.exam_year))])].sort((a, b) => b - a);
  const yrOpts = `<option value="ALL">সম্মিলিত সব বছর (২০/৪০/৬০/৮০)</option>` + yrs.map(y => `<option value="${y}">শুধু ${y} (২০ নম্বর)</option>`).join('');
  el.innerHTML = `<div class="card-3d stack no-print">
    <h2 class="bn" style="font-size:17px;font-weight:800;color:#061838">📜 বোর্ড মার্কশিট, ৪ সংস্থার সার্টিফিকেট ও অফিশিয়াল লেটার স্টুডিও</h2>
    <div class="grid-4">
      <div><label class="bn" style="font-size:11px;font-weight:700;color:#475569">ডকুমেন্ট ধরন</label><select id="st-type" onchange="eaSyncStudioInputs();eaBuildDoc()" class="inp"><option value="marksheet">📊 BLDP বোর্ড মার্কশিট</option><option value="performance">📈 মাসিক পারফরম্যান্স রিপোর্ট</option><option value="certificate">🏅 সার্টিফিকেট (৪ সংস্থা)</option><option value="appreciation">💌 প্রশংসাপত্র / সুপারিশপত্র</option><option value="appointment">📑 ২-পৃষ্ঠার নিয়োগ ও দায়িত্বপত্র</option></select></div>
      <div><label class="bn" style="font-size:11px;font-weight:700;color:#475569">সদস্য</label><select id="st-mem" onchange="eaBuildDoc()" class="inp">${memOpts}</select></div>
      <div><label class="bn" style="font-size:11px;font-weight:700;color:#475569">সংস্থা</label><select id="st-org" onchange="eaBuildDoc()" class="inp"><option value="HBAYEF">HBAYEF</option><option value="TALENTOVA">TALENTOVA</option><option value="GENIUS X">GENIUS X</option><option value="NB EXCELSTAR PLATFORM">NB EXCELSTAR PLATFORM</option></select></div>
      <div><label class="bn" style="font-size:11px;font-weight:700;color:#475569">বছর / সেশন</label><select id="st-yr" onchange="eaBuildDoc()" class="inp">${yrOpts}</select></div>
    </div>
    <div id="st-extra" class="ea-box stack hidden"></div>
    <div style="display:flex;flex-wrap:wrap;gap:8px"><button onclick="eaBuildDoc()" class="btn btn-royal bn">🔄 প্রিভিউ আপডেট</button><button onclick="eaDownloadDocPng()" class="btn btn-green bn">⬇️ HD PNG ডাউনলোড</button><button onclick="window.print()" class="btn btn-ghost bn">🖨️ প্রিন্ট / Save A4 PDF</button></div>
  </div><div class="ea-prev-wrap"><div id="ea-print-host" class="ea-prev-inner"></div></div>`;
  eaSyncStudioInputs(); eaBuildDoc();
}

function eaSyncStudioInputs() {
  const t = $('st-type')?.value, box = $('st-extra'); if (!box) return;
  if (t === 'certificate') {
    box.classList.remove('hidden');
    box.innerHTML = `<div class="grid-2"><input id="st-ctitle" oninput="eaBuildDoc()" class="inp" value="OF ACHIEVEMENT" /><input id="st-csub" oninput="eaBuildDoc()" class="inp" value="HBAYEF Board Learning & Development Program (BLDP)" /></div><textarea id="st-cbody" oninput="eaBuildDoc()" rows="2" class="inp" placeholder="কাস্টম বিবরণ (ফাঁকা রাখলে অটো টেক্সট বসবে)..."></textarea>`;
  } else if (t === 'appreciation') {
    box.classList.remove('hidden');
    box.innerHTML = `<input id="st-ltitle" oninput="eaBuildDoc()" class="inp" value="LETTER OF APPRECIATION" /><textarea id="st-lbody" oninput="eaBuildDoc()" rows="4" class="inp bn">It is our great honor to formally appreciate your outstanding dedication, leadership, and active contribution to Hridoy Barua Akash Youth & Education Foundation (HBAYEF).&#10;Your professionalism, teamwork, and sincere commitment have significantly strengthened our youth and educational initiatives.&#10;We wholeheartedly wish you continued excellence and success in all future endeavors.</textarea>`;
  } else if (t === 'appointment') {
    box.classList.remove('hidden');
    box.innerHTML = `<div class="grid-3"><input id="st-ap-role" oninput="eaBuildDoc()" class="inp bn" placeholder="কাস্টম পদবী (ঐচ্ছিক)" /><input id="st-ap-hr" oninput="eaBuildDoc()" class="inp" value="Head of Human Resources" /><input id="st-ap-md" oninput="eaBuildDoc()" class="inp" value="Managing Director" /></div><textarea id="st-ap-intro" oninput="eaBuildDoc()" rows="2" class="inp bn">আপনার মেধা, দক্ষতা ও নেতৃত্বের প্রতি পূর্ণ আস্থা রেখে আপনাকে আনুষ্ঠানিকভাবে এই পদে নিয়োগ প্রদান করা হলো। প্রতিষ্ঠানের নীতিমালা অনুসরণ করে সংশ্লিষ্ট সাংগঠনিক কার্যক্রম পরিচালনা, সমন্বয় ও উন্নয়নে আপনার সক্রিয় ভূমিকা একান্তভাবে কাম্য।</textarea><textarea id="st-ap-resp" oninput="eaBuildDoc()" rows="4" class="inp bn">সাংগঠনিক কার্যক্রমে নিয়মিত অংশগ্রহণ ও নেতৃত্ব প্রদান করা।&#10;নির্ধারিত সাংগঠনিক টাস্ক ও রিপোর্ট যথাসময়ে জমা দেওয়া।&#10;প্রতিষ্ঠানের শিক্ষা, কুইজ, প্রজেক্ট ও মানবিক উদ্যোগে সক্রিয় সহযোগিতা করা।&#10;সদস্যদের সাথে পেশাদার ও সৌহার্দ্যপূর্ণ আচরণ বজায় রাখা।&#10;প্রতিষ্ঠানের নীতিমালা, শৃঙ্খলা, গোপনীয়তা ও সাংগঠনিক মর্যাদা রক্ষা করা।&#10;মাসিক মূল্যায়ন ও BLDP কার্যক্রমে নিয়মিত অংশগ্রহণ নিশ্চিত করা।</textarea>`;
  } else { box.classList.add('hidden'); box.innerHTML = ''; }
}

function eaTplMarksheet(m, mSubs, yrFilter, hbLogo, bldpLogo, issueDate) {
  const allYears = [...new Set(mSubs.map(x => Number(x.ex.exam_year)))].sort((a, b) => a - b);
  const fullPerSub = 20 * (yrFilter === 'ALL' ? Math.max(1, allYears.length) : 1);
  const sessionStr = yrFilter === 'ALL' ? eaFormatSession(allYears) : yrFilter;
  const bySub = {};
  mSubs.forEach(x => { const k = x.ex.subject_name; if (!bySub[k]) bySub[k] = { subject: k, obt: 0, codeIdx: EA_SUBJECTS.indexOf(k) + 1 }; bySub[k].obt += Number(x.score || 0); });
  const rowsArr = Object.values(bySub).sort((a, b) => (a.codeIdx || 99) - (b.codeIdx || 99));
  const sumObt = rowsArr.reduce((a, b) => a + b.obt, 0), sumFull = rowsArr.length * fullPerSub;
  const overall = eaNoFailGrade(sumObt, sumFull);
  const avgGpa = rowsArr.length ? (rowsArr.reduce((a, r) => a + eaNoFailGrade(r.obt, fullPerSub).gpa, 0) / rowsArr.length).toFixed(2) : '0.00';
  return `<div class="ea-a4-page" style="width:794px;min-height:1120px;font-family:'Plus Jakarta Sans',sans-serif;color:#0F172A;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;border:1px solid #CBD5E1">
    <div>
      <div style="background:linear-gradient(125deg,#00388C 0%,#005477 52%,#006A4E 100%);padding:16px 26px;display:flex;align-items:center;justify-content:space-between;gap:14px;border-bottom:3.5px solid #D4AF37;color:#FFF">
        <div style="width:62px;height:62px;border-radius:10px;background:#FFF;padding:4px;display:flex;align-items:center;justify-content:center;flex-shrink:0"><img src="${esc(hbLogo)}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:contain" /></div>
        <div style="text-align:center;flex:1"><div style="font-size:15.5px;font-weight:800">HBAYEF Board Learning &amp; Development Program (BLDP)</div><div style="font-size:11px;color:#E2F2EC;margin-top:3px">Hridoy Barua Akash Youth &amp; Education Foundation • Chattogram, Bangladesh</div></div>
        <div style="width:62px;height:62px;border-radius:10px;background:#FFF;padding:4px;display:flex;align-items:center;justify-content:center;flex-shrink:0">${bldpLogo ? `<img src="${esc(bldpLogo)}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:contain" />` : `<span style="font-size:12px;font-weight:800;color:#00388C">BLDP</span>`}</div>
      </div>
      <div style="padding:18px 28px 14px">
        <div style="text-align:center;font-size:16px;font-weight:800;color:#061838;padding-bottom:8px;border-bottom:2px solid #061838">BLDP Official Marksheet — ${esc(sessionStr)}</div>
        <table class="bd-info">
          <tr><td class="lbl">Name</td><td class="val">${esc(m.full_name_en)}</td><td class="lbl">Member ID</td><td class="val" style="font-family:monospace;color:#00388C">${esc(m.member_code)}</td></tr>
          <tr><td class="lbl">District</td><td class="val">${esc(m.district || 'Chattogram')}</td><td class="lbl">Email</td><td class="val" style="font-size:10.5px">${esc(m.email || '—')}</td></tr>
          <tr><td class="lbl">Date of Birth</td><td class="val">${esc(m.dob || '—')}</td><td class="lbl">Session</td><td class="val">${esc(sessionStr)}</td></tr>
          <tr><td class="lbl">Result</td><td class="val" style="color:#006A4E">PASSED</td><td class="lbl">GPA</td><td class="val" style="color:#00388C">${avgGpa} &nbsp;|&nbsp; ${overall.pct}% (${overall.grade})</td></tr>
        </table>
        <div style="text-align:center;font-size:13.5px;font-weight:800;color:#061838;margin-top:16px">Subject-Wise Marks (Full Marks: ${fullPerSub} per Subject)</div>
        <table class="bd-marks"><thead><tr><th style="width:82px">Code</th><th>Subject Name</th><th style="width:110px;text-align:center">Obtain Marks</th><th style="width:74px;text-align:center">%</th><th style="width:104px;text-align:center">Grade (GPA)</th></tr></thead><tbody>
          ${rowsArr.map(r => { const g = eaNoFailGrade(r.obt, fullPerSub); return `<tr><td style="font-family:monospace;font-weight:700;color:#00388C">${r.codeIdx > 0 ? 'BLDP-' + String(r.codeIdx).padStart(2, '0') : 'BLDP'}</td><td style="font-weight:600">${esc(r.subject)}</td><td style="text-align:center;font-weight:800">${r.obt} / ${fullPerSub}</td><td style="text-align:center">${g.pct}%</td><td style="text-align:center;font-weight:800;color:#006A4E">${g.grade} (${g.gpa.toFixed(2)})</td></tr>`; }).join('') || '<tr><td colspan="5" style="text-align:center;color:#64748B;padding:20px">No attempted BLDP examinations recorded.</td></tr>'}
        </tbody></table>
        ${rowsArr.length ? `<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-top:10px;padding:9px 14px;background:#F1F5F9;border:1px solid #CBD5E1;font-size:11.5px;font-weight:700;color:#061838"><span>Total: <b style="color:#00388C">${sumObt} / ${sumFull}</b></span><span>Percentage: <b style="color:#006A4E">${overall.pct}%</b></span><span>Grade: <b style="color:#006A4E">${overall.grade}</b></span><span>GPA: <b style="color:#00388C">${avgGpa} / 5.00</b></span></div>` : ''}
      </div>
    </div>
    <div style="padding:0 28px 18px">${eaSigBarHtml(eaGetActiveSigs('marksheet', 'GLOBAL'), true)}<div style="margin-top:14px;padding-top:8px;border-top:2px solid #006A4E;display:flex;justify-content:space-between;font-size:9.5px;color:#475569"><span>Issue Date: ${issueDate}</span><span>© ${new Date().getFullYear()} HBAYEF. All rights reserved.</span></div></div>
  </div>`;
}

function eaTplPerformance(m, yrFilter, hbLogo, bldpLogo, issueDate) {
  const mpRows = _EA.monthlyPts.filter(r => r.member_id === m.id && (yrFilter === 'ALL' || String(r.point_year) === yrFilter)).sort((a, b) => (a.point_year - b.point_year) || (a.point_month - b.point_month));
  const legPts = _EA.legacyPts.filter(l => l.member_id === m.id).reduce((a, b) => a + Number(b.legacy_points || 0), 0);
  const sumPts = mpRows.reduce((a, b) => a + Number(b.points || 0), 0), ov = eaNoFailGrade(sumPts, mpRows.length * 500);
  const sessionStr = yrFilter === 'ALL' ? eaFormatSession(mpRows.map(r => r.point_year)) : yrFilter;
  return `<div class="ea-a4-page" style="width:794px;min-height:1120px;font-family:'Plus Jakarta Sans',sans-serif;color:#0F172A;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;border:1px solid #CBD5E1">
    <div>
      <div style="background:linear-gradient(125deg,#00388C 0%,#005477 52%,#006A4E 100%);padding:16px 26px;display:flex;align-items:center;justify-content:space-between;gap:14px;border-bottom:3.5px solid #D4AF37;color:#FFF">
        <div style="width:62px;height:62px;border-radius:10px;background:#FFF;padding:4px;display:flex;align-items:center;justify-content:center;flex-shrink:0"><img src="${esc(hbLogo)}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:contain" /></div>
        <div style="text-align:center;flex:1"><div style="font-size:15.5px;font-weight:800">Hridoy Barua Akash Youth &amp; Education Foundation (HBAYEF)</div><div style="font-size:11px;color:#E2F2EC;margin-top:3px">Central Board Monthly Performance &amp; Point Evaluation Sheet</div></div>
        <div style="width:62px;height:62px;border-radius:10px;background:#FFF;padding:4px;display:flex;align-items:center;justify-content:center;flex-shrink:0">${bldpLogo ? `<img src="${esc(bldpLogo)}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:contain" />` : `<span style="font-size:11px;font-weight:800;color:#006A4E">HBAYEF</span>`}</div>
      </div>
      <div style="padding:18px 28px 14px">
        <div style="text-align:center;font-size:16px;font-weight:800;color:#061838;padding-bottom:8px;border-bottom:2px solid #061838">Official Monthly Performance Report — ${esc(sessionStr)}</div>
        <table class="bd-info">
          <tr><td class="lbl">Name</td><td class="val">${esc(m.full_name_en)}</td><td class="lbl">Member ID</td><td class="val" style="font-family:monospace;color:#00388C">${esc(m.member_code)}</td></tr>
          <tr><td class="lbl">District</td><td class="val">${esc(m.district || 'Chattogram')}</td><td class="lbl">Email</td><td class="val" style="font-size:10.5px">${esc(m.email || '—')}</td></tr>
          <tr><td class="lbl">Date of Birth</td><td class="val">${esc(m.dob || '—')}</td><td class="lbl">Session</td><td class="val">${esc(sessionStr)}</td></tr>
          <tr><td class="lbl">Total Points</td><td class="val" style="color:#006A4E">${sumPts + legPts} PTS (Level ${Math.floor((sumPts + legPts) / 150) + 1})</td><td class="lbl">GPA</td><td class="val" style="color:#00388C">${ov.gpa.toFixed(2)} &nbsp;|&nbsp; ${ov.pct}% (${ov.grade})</td></tr>
        </table>
        <div style="text-align:center;font-size:13.5px;font-weight:800;color:#061838;margin-top:16px">Month-Wise Organizational Points (Out of 500)</div>
        <table class="bd-marks"><thead><tr><th>Month &amp; Year</th><th style="text-align:center">Points</th><th style="text-align:center">%</th><th style="text-align:center">Grade (GPA)</th><th>Remarks</th></tr></thead><tbody>
          ${mpRows.map(r => { const g = eaNoFailGrade(r.points, 500); return `<tr><td style="font-weight:700">${EA_MONTHS[(r.point_month || 1) - 1]} ${r.point_year}</td><td style="text-align:center;font-weight:800;color:#00388C">${r.points} / 500</td><td style="text-align:center">${g.pct}%</td><td style="text-align:center;font-weight:800;color:#006A4E">${g.grade} (${g.gpa.toFixed(2)})</td><td style="font-size:10.5px;color:#475569">${esc(r.remarks || '—')}</td></tr>`; }).join('') || '<tr><td colspan="5" style="text-align:center;color:#64748B;padding:20px">No monthly points recorded yet.</td></tr>'}
        </tbody></table>
      </div>
    </div>
    <div style="padding:0 28px 18px">${eaSigBarHtml(eaGetActiveSigs('marksheet', 'GLOBAL'), true)}<div style="margin-top:14px;padding-top:8px;border-top:2px solid #006A4E;display:flex;justify-content:space-between;font-size:9.5px;color:#475569"><span>Issue Date: ${issueDate}</span><span>© ${new Date().getFullYear()} HBAYEF</span></div></div>
  </div>`;
}

function eaTplCert(m, prim, mSubs, orgKey, hbLogo, bldpLogo, orgLogo, issueDate) {
  const cTitle = ($('st-ctitle')?.value || 'OF ACHIEVEMENT').trim().toUpperCase();
  const cSub = ($('st-csub')?.value || 'HBAYEF Board Learning & Development Program (BLDP)').trim();
  const customBody = ($('st-cbody')?.value || '').trim();
  const sumObt = mSubs.reduce((a, b) => a + Number(b.score || 0), 0), sumFull = mSubs.reduce((a, b) => a + Number(b.total_marks || 20), 0);
  const g = eaNoFailGrade(sumObt, sumFull || 20);
  const bodyText = customBody || `In recognition of commendable dedication, knowledge, and successful completion of ${cSub}${sumFull > 0 ? ` with ${g.pct}% marks, Grade ${g.grade} (GPA ${g.gpa.toFixed(2)})` : ''}. Your excellence serves as a true inspiration for aspiring minds.`;
  const sigs = eaGetActiveSigs('certificate', 'GLOBAL');
  const orgTitle = orgKey === 'HBAYEF' ? 'Hridoy Barua Akash Youth & Education Foundation' : orgKey;

  if (orgKey === 'HBAYEF') {
    return `<div class="ea-a4-page" style="width:1050px;height:742px;background:#FFFFFF;position:relative;overflow:hidden;font-family:'Plus Jakarta Sans',sans-serif;box-sizing:border-box;padding:24px">
      <div style="position:absolute;inset:18px;border:1.5px solid #1E293B;pointer-events:none;z-index:2"></div>
      <div style="position:absolute;top:-40px;right:-40px;width:260px;height:260px;background:#E2E8F0;transform:rotate(45deg);opacity:.65"></div>
      <div style="position:absolute;bottom:-90px;right:60px;width:280px;height:280px;background:#E2E8F0;transform:rotate(45deg);opacity:.7"></div>
      <div style="position:relative;z-index:3;height:100%;padding:34px 54px 26px;display:flex;flex-direction:column;justify-content:space-between">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <div><div style="font-size:52px;font-weight:800;color:#1D2E54;letter-spacing:2px;line-height:1">CERTIFICATE</div><div style="font-size:21px;font-weight:800;color:#006A4E;letter-spacing:1.4px;margin-top:4px">${esc(cTitle)}</div></div>
          <div style="display:flex;align-items:center;gap:12px"><img src="${esc(hbLogo)}" crossorigin="anonymous" style="height:82px;object-fit:contain" />${bldpLogo ? `<img src="${esc(bldpLogo)}" crossorigin="anonymous" style="height:68px;object-fit:contain" />` : ''}</div>
        </div>
        <div style="max-width:740px">
          <div style="font-size:13px;font-weight:700;color:#475569;letter-spacing:1.6px">THIS CERTIFICATE IS PROUDLY PRESENTED TO</div>
          <div style="font-family:'Playfair Display',serif;font-size:44px;font-weight:800;color:#1D2E54;margin:10px 0 8px;line-height:1.15">${esc(m.full_name_en)}</div>
          <div style="font-size:13px;font-weight:700;color:#006A4E;margin-bottom:14px">${esc(prim?.title_full || 'Board Member')} • ID: ${esc(m.member_code)}</div>
          <div style="font-size:15.5px;color:#1E293B;line-height:1.7">${esc(bodyText)}</div>
        </div>
        <div style="display:flex;align-items:flex-end;gap:28px">
          <div style="min-width:130px;text-align:center"><div style="font-size:13px;font-weight:700;color:#1D2E54;padding-bottom:5px;border-bottom:1.5px dotted #1D2E54">${issueDate}</div><div style="font-size:11px;color:#475569;margin-top:4px">Date</div></div>
          <div style="flex:1">${eaSigBarHtml(sigs, false, '#1D2E54', '#1D2E54')}</div>
        </div>
      </div>
    </div>`;
  }
  if (orgKey === 'TALENTOVA') {
    return `<div class="ea-a4-page" style="width:1050px;height:742px;background:#2C3E50;position:relative;overflow:hidden;font-family:'Plus Jakarta Sans',sans-serif;box-sizing:border-box;padding:28px">
      <div style="position:absolute;top:0;left:0;width:240px;height:140px;background:linear-gradient(135deg,#4B8282 55%,transparent 55%)"></div>
      <div style="position:absolute;bottom:0;right:0;width:260px;height:150px;background:linear-gradient(315deg,#4B8282 55%,transparent 55%)"></div>
      <div style="position:relative;z-index:2;width:100%;height:100%;background:#FFFFFF;padding:28px 50px 24px;display:flex;flex-direction:column;justify-content:space-between;text-align:center;box-sizing:border-box">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <img src="${esc(orgLogo)}" crossorigin="anonymous" style="width:86px;height:86px;object-fit:contain" />
          <div><div style="font-size:26px;font-weight:800;color:#4B8282;letter-spacing:.8px">${esc(orgTitle)}</div><div style="font-size:38px;font-weight:800;color:#3D7373;letter-spacing:3px;line-height:1.05;margin-top:2px">CERTIFICATE</div><div style="font-size:17px;font-weight:600;color:#1E293B;letter-spacing:4px;margin-top:2px">${esc(cTitle)}</div></div>
          <img src="${esc(hbLogo)}" crossorigin="anonymous" style="width:76px;height:76px;object-fit:contain" />
        </div>
        <div><div style="font-size:14px;color:#475569">This certificate is proudly presented to</div><div style="font-size:46px;font-weight:800;color:#467A7A;margin:10px 0 8px">${esc(m.full_name_en)}</div><div style="width:240px;height:2px;background:#C5D9D9;margin:0 auto 14px"></div><div style="font-size:15px;color:#1E293B;line-height:1.68;max-width:780px;margin:0 auto">${esc(bodyText)}</div><div style="font-size:12.5px;font-weight:800;color:#2C3E50;margin-top:12px">Date: ${issueDate} &nbsp;•&nbsp; ID: ${esc(m.member_code)}</div></div>
        <div>${eaSigBarHtml(sigs, false, '#94A3B8', '#467A7A')}</div>
      </div>
    </div>`;
  }
  if (orgKey === 'GENIUS X') {
    return `<div class="ea-a4-page" style="width:1050px;height:742px;background:#FFFFFF;position:relative;overflow:hidden;font-family:'Plus Jakarta Sans',sans-serif;box-sizing:border-box;padding:24px">
      <div style="position:absolute;top:-110px;left:-90px;width:440px;height:240px;background:linear-gradient(135deg,#0B2351,#163875);border-bottom:8px solid #D4AF37;border-radius:0 0 80% 0;transform:rotate(-8deg)"></div>
      <div style="position:absolute;bottom:-110px;right:-90px;width:460px;height:240px;background:linear-gradient(315deg,#0B2351,#163875);border-top:8px solid #D4AF37;border-radius:80% 0 0 0;transform:rotate(-8deg)"></div>
      <div style="position:absolute;inset:24px;border:1.5px solid #CBD5E1;pointer-events:none;z-index:2"></div>
      <div style="position:relative;z-index:3;height:100%;padding:28px 54px 26px;display:flex;flex-direction:column;justify-content:space-between;text-align:center">
        <div style="display:flex;justify-content:space-between;align-items:center"><div style="width:92px"></div><div><div style="font-family:'Cinzel',serif;font-size:48px;font-weight:800;color:#0F2C59;letter-spacing:3px;line-height:1">CERTIFICATE</div><div style="font-family:'Cinzel',serif;font-size:20px;font-weight:700;color:#0F2C59;letter-spacing:4px;margin-top:6px">${esc(cTitle)}</div></div><img src="${esc(orgLogo)}" crossorigin="anonymous" style="width:92px;height:92px;object-fit:contain" /></div>
        <div><div style="font-size:12.5px;font-weight:800;color:#9A6E1C;letter-spacing:2.2px">THIS CERTIFICATE IS PRESENTED TO</div><div style="font-family:'Playfair Display',serif;font-size:46px;font-weight:800;color:#0F2C59;margin:10px 0 14px">${esc(m.full_name_en)}</div><div style="font-size:15px;color:#1E293B;line-height:1.72;max-width:780px;margin:0 auto">${esc(bodyText)}</div><div style="font-size:12.5px;font-weight:800;color:#0F2C59;margin-top:14px">Issue Date: ${issueDate} &nbsp;•&nbsp; ID: ${esc(m.member_code)}</div></div>
        <div>${eaSigBarHtml(sigs, false, '#0F2C59', '#0F2C59')}</div>
      </div>
    </div>`;
  }
  return `<div class="ea-a4-page" style="width:1050px;height:742px;background:#FFFFFF;position:relative;overflow:hidden;font-family:'Plus Jakarta Sans',sans-serif;box-sizing:border-box;padding:28px">
    <div style="position:absolute;top:18px;left:220px;right:26px;border-top:3px dashed #1E293B"></div>
    <div style="position:absolute;bottom:18px;left:26px;right:220px;border-bottom:3px dashed #1E293B"></div>
    <div style="position:absolute;top:-80px;left:-80px;width:290px;height:290px;border-radius:50%;border:18px solid #B58A35;opacity:.85"></div>
    <div style="position:absolute;bottom:-80px;right:-80px;width:290px;height:290px;border-radius:50%;border:18px solid #B58A35;opacity:.85"></div>
    <div style="position:relative;z-index:2;height:100%;padding:22px 54px 20px;display:flex;flex-direction:column;justify-content:space-between;text-align:center">
      <div style="display:flex;justify-content:space-between;align-items:center"><div style="width:92px"></div><div><div style="font-family:'Playfair Display',serif;font-size:50px;font-weight:800;color:#1E293B;line-height:1">Certificate</div><div style="font-family:'Playfair Display',serif;font-size:26px;font-weight:700;color:#A87D28;margin-top:4px">${esc(cTitle)}</div></div><img src="${esc(orgLogo)}" crossorigin="anonymous" style="width:92px;height:92px;object-fit:contain" /></div>
      <div><div style="font-size:12.5px;font-weight:700;color:#334155;letter-spacing:2px">THIS CERTIFICATE IS PROUDLY PRESENTED TO</div><div style="font-family:'Great Vibes',cursive;font-size:64px;color:#A87D28;margin:4px 0;line-height:1.15">${esc(m.full_name_en)}</div><div style="width:520px;height:1.5px;background:#D4AF37;margin:0 auto 10px"></div><div style="font-size:13.5px;font-weight:700;color:#1E293B;margin-bottom:10px">${esc(prim?.title_full || 'Board Member')} • ${esc(orgTitle)}</div><div style="font-size:14.5px;color:#334155;line-height:1.7;max-width:760px;margin:0 auto">${esc(bodyText)}</div><div style="font-size:12px;font-weight:800;color:#1E293B;margin-top:10px">Date: ${issueDate}</div></div>
      <div>${eaSigBarHtml(sigs, false, '#D4AF37', '#A87D28')}</div>
    </div>
  </div>`;
}

function eaTplAppreciation(m, hbLogo, issueDate) {
  const lTitle = ($('st-ltitle')?.value || 'LETTER OF APPRECIATION').trim();
  const paras = ($('st-lbody')?.value || '').split('\n').map(x => x.trim()).filter(Boolean);
  const sigs = eaGetActiveSigs('certificate', 'GLOBAL').slice(0, 3);
  return `<div class="ea-a4-page" style="width:794px;min-height:1120px;background:#FFFFFF;position:relative;overflow:hidden;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;box-sizing:border-box;padding:34px">
    <div style="position:absolute;top:-90px;left:-90px;width:280px;height:360px;background:#0F2248;border-right:16px solid #C5A167;transform:rotate(24deg)"></div>
    <div style="position:absolute;bottom:-90px;right:-90px;width:280px;height:360px;background:#0F2248;border-left:16px solid #C5A167;transform:rotate(24deg)"></div>
    <div style="position:relative;z-index:2;background:#FFFFFF;border-radius:18px;padding:36px 46px;min-height:1052px;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box">
      <div>
        <div style="text-align:center"><img src="${esc(hbLogo)}" crossorigin="anonymous" style="height:68px;object-fit:contain;margin-bottom:8px" /><div style="font-family:'Cinzel',serif;font-size:17px;font-weight:800;color:#0F2248">HRIDOY BARUA AKASH YOUTH &amp; EDUCATION FOUNDATION</div><div style="font-size:11px;font-weight:700;color:#006A4E;margin-top:2px">CHATTOGRAM, BANGLADESH • OFFICIAL SECRETARIAT</div><div style="font-size:26px;font-weight:800;color:#1E293B;letter-spacing:2px;margin:22px 0 8px">${esc(lTitle)}</div><div style="width:90px;height:2.5px;background:#C5A167;margin:0 auto 22px"></div></div>
        <div style="display:flex;justify-content:space-between;font-size:12px;color:#475569;margin-bottom:18px"><span><b>Recipient:</b> ${esc(m.full_name_en)} (${esc(m.member_code)})</span><span><b>Date:</b> ${issueDate}</span></div>
        <div style="font-size:13.5px;font-weight:800;color:#0F2248;margin-bottom:12px">To Whom It May Concern,</div>
        ${paras.map(p => `<p style="font-size:13.5px;color:#334155;line-height:1.8;margin-bottom:14px;text-align:justify">${esc(p)}</p>`).join('')}
      </div>
      <div>
        <div style="font-size:13px;font-weight:700;color:#0F2248;margin-bottom:6px">Sincerely,</div>
        ${eaSigBarHtml(sigs, false, '#0F2248', '#0F2248')}
        <div style="margin-top:24px;padding-top:12px;border-top:1px solid #CBD5E1;display:flex;align-items:center;gap:14px"><img src="${esc(hbLogo)}" crossorigin="anonymous" style="width:42px;height:42px;object-fit:contain" /><div style="border-left:1.5px solid #0F2248;padding-left:12px;font-size:10.5px;color:#475569;line-height:1.45"><b style="color:#0F2248">Hridoy Barua Akash Youth &amp; Education Foundation (HBAYEF)</b><br>Chattogram, Bangladesh • hridoybaruaakashyoutheducation@gmail.com</div></div>
      </div>
    </div>
  </div>`;
}

function eaTplAppointment(m, prim, orgKey, hbLogo, orgLogo, issueDate) {
  const roleTxt = ($('st-ap-role')?.value || '').trim() || prim?.title_full || 'Board Member';
  const introTxt = ($('st-ap-intro')?.value || '').trim();
  const respLines = ($('st-ap-resp')?.value || '').split('\n').map(x => x.trim()).filter(Boolean);
  const sigPool = eaGetActiveSigs('certificate', 'GLOBAL');
  const findSig = rx => sigPool.find(s => rx.test(`${s.signer_name} ${s.signer_designation || s.signer_title || ''}`));
  const hrSig = findSig(/hr|human/i) || { signer_name: $('st-ap-hr')?.value || 'Head of HR', signer_designation: 'Human Resources, HBAYEF', signature_url: '' };
  const fdSig = findSig(/founder|chairman|ceo/i) || { signer_name: 'Hridoy Barua Akash', signer_designation: 'Founder Chairman & CEO', signature_url: '' };
  const mdSig = findSig(/managing|director|\bmd\b/i) || { signer_name: $('st-ap-md')?.value || 'Managing Director', signer_designation: 'Managing Director, HBAYEF', signature_url: '' };
  const recSig = { signer_name: m.full_name_en, signer_designation: 'গ্রহণকারীর স্বাক্ষর (Appointee)', signature_url: '' };
  const refNo = `HBAYEF/APPT/${new Date().getFullYear()}/${m.member_code || '001'}`;
  const orgFull = orgKey === 'HBAYEF' ? 'Hridoy Barua Akash Youth & Education Foundation (HBAYEF)' : `${orgKey} — HBAYEF`;

  return `<div class="ea-a4-page" style="width:794px;height:1120px;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif;color:#0F172A;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;border:1px solid #CBD5E1;overflow:hidden">
      <div>
        <div style="background:linear-gradient(125deg,#061838 0%,#00388C 62%,#006A4E 100%);padding:18px 34px;border-bottom:3.5px solid #D4AF37;display:flex;align-items:center;justify-content:space-between;gap:14px;color:#FFF">
          <div style="display:flex;align-items:center;gap:12px"><div style="width:58px;height:58px;border-radius:10px;background:#FFF;padding:4px;display:flex;align-items:center;justify-content:center"><img src="${esc(hbLogo)}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:contain" /></div><div><div style="font-size:15px;font-weight:800">HRIDOY BARUA AKASH YOUTH &amp; EDUCATION FOUNDATION</div><div style="font-size:11px;color:#DCE8F7">HBAYEF Central Secretariat • Chattogram, Bangladesh</div></div></div>
          ${orgKey !== 'HBAYEF' ? `<div style="width:52px;height:52px;border-radius:10px;background:#FFF;padding:4px;display:flex;align-items:center;justify-content:center"><img src="${esc(orgLogo)}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:contain" /></div>` : ''}
        </div>
        <div style="padding:22px 42px">
          <div style="display:flex;justify-content:space-between;font-size:11.5px;color:#475569;padding-bottom:10px;border-bottom:1px solid #E2E8F0"><span><b>স্মারক নং:</b> <span style="font-family:monospace;color:#00388C">${esc(refNo)}</span></span><span><b>ইস্যু তারিখ:</b> ${issueDate}</span></div>
          <div style="text-align:center;margin:20px 0 18px"><div style="font-size:23px;font-weight:800;color:#061838">নিয়োগ ও দায়িত্বপত্র</div><div style="font-size:11.5px;font-weight:700;color:#006A4E;letter-spacing:1.2px">OFFICIAL APPOINTMENT &amp; RESPONSIBILITIES LETTER</div></div>
          <div style="background:#F8FAFD;border:1px solid #CBD5E1;border-left:4px solid #00388C;border-radius:10px;padding:15px 18px;font-size:13px;line-height:1.85">
            <div><b>নাম:</b> ${esc(m.full_name_en)} ${m.full_name_bn ? `(${esc(m.full_name_bn)})` : ''}</div>
            <div><b>পদবী:</b> <span style="color:#006A4E;font-weight:800">${esc(roleTxt)}</span></div>
            <div><b>আইডি কোড:</b> <span style="font-family:monospace;color:#00388C;font-weight:800">${esc(m.member_code)}</span></div>
            <div><b>প্রতিষ্ঠান:</b> ${esc(orgFull)}</div><div><b>যোগদানের তারিখ:</b> ${esc(m.joining_date || issueDate)}</div>
          </div>
          <p style="font-size:13.5px;line-height:1.85;color:#1E293B;margin-top:20px;text-align:justify">আপনাকে <b>${esc(orgFull)}</b>-এ আন্তরিকভাবে স্বাগত জানাই। ${esc(introTxt)}</p>
          <div style="margin-top:20px"><div style="font-size:15px;font-weight:800;color:#061838;padding-bottom:5px;border-bottom:2px solid #D4AF37;display:inline-block">পদবী ও ভূমিকা (Position &amp; Role)</div>
          <p style="font-size:13.5px;line-height:1.85;color:#334155;margin-top:10px;text-align:justify"><b>${esc(roleTxt)}</b> হিসেবে আপনি প্রতিষ্ঠানের কেন্দ্রীয় লক্ষ্য ও আদর্শ বাস্তবায়নে দায়িত্বশীল ভূমিকা পালন করবেন।</p></div>
        </div>
      </div>
      <div style="padding:12px 42px;background:#F8FAFC;border-top:1.5px solid #CBD5E1;display:flex;justify-content:space-between;font-size:10.5px;color:#475569"><span>Hridoy Barua Akash Youth &amp; Education Foundation (HBAYEF)</span><span><b>পৃষ্ঠা ১ / ২</b></span></div>
    </div>
    <div class="ea-a4-page" style="width:794px;height:1120px;font-family:'Hind Siliguri','Plus Jakarta Sans',sans-serif;color:#0F172A;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;border:1px solid #CBD5E1;overflow:hidden">
      <div>
        <div style="background:#061838;padding:12px 34px;border-bottom:2.5px solid #D4AF37;display:flex;justify-content:space-between;align-items:center;color:#FFF;font-size:11.5px"><b>নিয়োগ ও দায়িত্বপত্র • ${esc(m.full_name_en)} (${esc(m.member_code)})</b><span style="color:#F5DC7B">${esc(refNo)}</span></div>
        <div style="padding:26px 42px">
          <div style="font-size:16px;font-weight:800;color:#061838;padding-bottom:6px;border-bottom:2px solid #006A4E;display:inline-block">দায়িত্বসমূহ (Key Responsibilities)</div>
          <ul style="margin:14px 0 0 18px;font-size:13.5px;line-height:1.95;color:#1E293B">${respLines.map(r => `<li style="margin-bottom:6px">${esc(r)}</li>`).join('')}</ul>
          <div style="margin-top:24px;padding:14px 18px;background:#ECFDF5;border:1px solid #A7F3D0;border-radius:10px;font-size:12.5px;color:#065F46;line-height:1.75"><b>অঙ্গীকারনামা (Acceptance &amp; Declaration):</b> আমি স্বেচ্ছায় ও সজ্ঞানে উপরিউক্ত পদবী ও দায়িত্বসমূহ গ্রহণ করছি এবং HBAYEF-এর সংবিধান, শৃঙ্খলা ও নৈতিক মানদণ্ড সম্পূর্ণভাবে মেনে চলতে অঙ্গীকারবদ্ধ।</div>
        </div>
      </div>
      <div style="padding:0 42px 18px">
        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:24px 36px;margin-bottom:20px">${[hrSig, fdSig, mdSig, recSig].map(s => `<div style="text-align:center">${s.signature_url ? `<img src="${esc(s.signature_url)}" class="ea-sig-img" alt="Sig" />` : '<div style="height:44px"></div>'}<div style="border-top:1.4px solid #061838;padding-top:5px;font-size:12px;font-weight:800;color:#061838">${esc(s.signer_name)}</div><div style="font-size:10.5px;font-weight:600;color:#475569">${esc(s.signer_designation || s.signer_title || '')}</div></div>`).join('')}</div>
        <div style="padding-top:10px;border-top:1.5px solid #CBD5E1;display:flex;justify-content:space-between;font-size:10.5px;color:#475569"><span>hridoybaruaakashyoutheducation@gmail.com • Chattogram, Bangladesh</span><span><b>পৃষ্ঠা ২ / ২</b></span></div>
      </div>
    </div>`;
}

function eaBuildDoc() {
  const host = $('ea-print-host'), mid = $('st-mem')?.value; if (!host || !mid) return;
  const type = $('st-type').value, orgKey = $('st-org').value, yrFilter = $('st-yr').value;
  const m = _EA.members.find(x => x.id === mid); if (!m) return;
  const ds = _EA.desigs.filter(d => d.member_id === mid), prim = ds.find(d => d.is_primary) || ds[0];
  const hbLogo = eaGetOrgLogo('HBAYEF'), bldpLogo = eaGetOrgLogo('BLDP'), orgLogo = eaGetOrgLogo(orgKey);
  const issueDate = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' });
  const mSubs = _EA.subs.filter(s => s.member_id === mid).map(s => { const ex = _EA.exams.find(e => e.id === s.exam_id); return ex ? { ...s, ex } : null; }).filter(x => x && (yrFilter === 'ALL' || String(x.ex.exam_year) === yrFilter));

  $('ea-page-style').textContent = type === 'certificate' ? '@page { size: A4 landscape; margin: 4mm; }' : '@page { size: A4 portrait; margin: 5mm; }';
  if (type === 'marksheet') host.innerHTML = eaTplMarksheet(m, mSubs, yrFilter, hbLogo, bldpLogo, issueDate);
  else if (type === 'performance') host.innerHTML = eaTplPerformance(m, yrFilter, hbLogo, bldpLogo, issueDate);
  else if (type === 'certificate') host.innerHTML = eaTplCert(m, prim, mSubs, orgKey, hbLogo, bldpLogo, orgLogo, issueDate);
  else if (type === 'appreciation') host.innerHTML = eaTplAppreciation(m, hbLogo, issueDate);
  else host.innerHTML = eaTplAppointment(m, prim, orgKey, hbLogo, orgLogo, issueDate);
}

async function eaDownloadDocPng() {
  const pages = [...document.querySelectorAll('#ea-print-host .ea-a4-page')];
  if (!pages.length || typeof html2canvas !== 'function') return hbToast('ডাউনলোড প্রস্তুত নয়।', 'error');
  hbToast('HD ডকুমেন্ট তৈরি হচ্ছে...');
  try {
    for (let i = 0; i < pages.length; i++) {
      const c = await html2canvas(pages[i], { scale: 2, useCORS: true, allowTaint: true, backgroundColor: '#FFFFFF' });
      const a = document.createElement('a');
      a.download = `HBAYEF_${$('st-type').value}${pages.length > 1 ? '_Page' + (i + 1) : ''}_${Date.now()}.png`;
      a.href = c.toDataURL('image/png', 1.0); a.click();
    }
    hbToast('HD PNG ডাউনলোড সম্পন্ন হয়েছে!', 'success');
  } catch (e) { hbToast('ব্যর্থ: ' + e.message, 'error'); }
}
