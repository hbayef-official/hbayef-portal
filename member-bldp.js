/* HBAYEF Member Portal — High-Concurrency BLDP Exam Engine v81 (Block 1 of 3) */
window._BLDP = {
  exams: [], mySubs: [], pendingCode: '', loadedMid: '',
  live: null, confirmStep: false
};

const _bEl = id => document.getElementById(id);
const _bEsc = s => typeof esc === 'function' ? esc(s) : String(s ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
const _bToast = (m, t) => typeof hbToast === 'function' ? hbToast(m, t) : alert(m);
const _bMonths = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const _bSleep = ms => new Promise(r => setTimeout(r, ms));
const _bPendKey = mid => `hb_bldp_pending_${mid}`;
const _bLiveKey = (eid, mid) => `hb_bldp_live_${eid}_${mid}`;
const _bQsKey = eid => `hb_bldp_qs_${eid}`;

function bldpGrade(score, total) {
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

function bldpShuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function bldpGetPending(mid) {
  try { const arr = JSON.parse(localStorage.getItem(_bPendKey(mid)) || '[]'); return Array.isArray(arr) ? arr : []; }
  catch (_) { return []; }
}

function bldpSavePending(mid, list) {
  try {
    if (list.length) localStorage.setItem(_bPendKey(mid), JSON.stringify(list));
    else localStorage.removeItem(_bPendKey(mid));
  } catch (_) {}
}

function bldpQueuePending(payload) {
  const list = bldpGetPending(payload.member_id).filter(x => x.exam_id !== payload.exam_id);
  list.push(payload);
  bldpSavePending(payload.member_id, list);
}

async function bldpInsertWithRetry(payload, maxTries = 4) {
  let lastErr = null;
  for (let i = 0; i < maxTries; i++) {
    try {
      const { error } = await sb.from('monthly_exam_submissions').insert(payload);
      if (!error) return { ok: true, dup: false };
      const msg = String(error.message || '').toLowerCase();
      if (error.code === '23505' || msg.includes('duplicate')) return { ok: true, dup: true };
      lastErr = error;
    } catch (e) { lastErr = e; }
    if (i < maxTries - 1) await _bSleep(1200 * (i + 1) + Math.floor(Math.random() * 800));
  }
  return { ok: false, error: lastErr };
}

async function bldpFlushPending(mid, notify = false) {
  if (!mid || typeof sb === 'undefined') return 0;
  const list = bldpGetPending(mid);
  if (!list.length) return 0;
  const remain = [];
  let synced = 0;
  for (const item of list) {
    const res = await bldpInsertWithRetry(item, 2);
    if (res.ok) synced++;
    else remain.push(item);
  }
  bldpSavePending(mid, remain);
  if (synced > 0 && notify) _bToast(`অফলাইনে সেভ থাকা ${synced}টি উত্তরপত্র সফলভাবে জমা হয়েছে!`, 'success');
  return synced;
}

(function bldpInitBoot() {
  const urlCode = new URLSearchParams(location.search).get('exam');
  if (urlCode) {
    _BLDP.pendingCode = urlCode.trim();
    try { sessionStorage.setItem('hb_bldp_code', _BLDP.pendingCode); } catch (_) {}
  } else {
    try { _BLDP.pendingCode = sessionStorage.getItem('hb_bldp_code') || ''; } catch (_) {}
  }

  window.addEventListener('online', () => {
    const mid = window._HUB?.data?.member?.id;
    if (mid) bldpFlushPending(mid, true).then(n => { if (n > 0) bldpLoad(); });
  });

  window.addEventListener('DOMContentLoaded', () => {
    if (_BLDP.pendingCode) {
      const mainEl = document.querySelector('main');
      if (mainEl && !_bEl('bldp-pre-banner')) {
        const b = document.createElement('div');
        b.id = 'bldp-pre-banner';
        b.className = 'card-3d';
        b.style.cssText = 'max-width:460px;width:100%;margin:0 auto 12px;background:#ECFDF5;border:1.5px solid #006A4E;text-align:center;padding:12px 14px';
        b.innerHTML = `<div class="bn" style="font-size:13.5px;font-weight:800;color:#006A4E">🎓 BLDP পরীক্ষার অটো-লিংক শনাক্ত হয়েছে (${_bEsc(_BLDP.pendingCode)})</div><div class="bn" style="font-size:12px;color:#334155;margin-top:3px">লগইন করলেই আপনার নাম ও আইডি অটো-ফিল হয়ে পরীক্ষা শুরু হবে।</div>`;
        mainEl.prepend(b);
      }
    }

    if (typeof window.loadHubBundle === 'function' && !window._BLDP_HOOKED) {
      window._BLDP_HOOKED = true;
      const _orig = window.loadHubBundle;
      window.loadHubBundle = async function () {
        const res = await _orig.apply(this, arguments);
        bldpLoad();
        return res;
      };
    }

    let tries = 0;
    const iv = setInterval(() => {
      tries++;
      const mid = window._HUB?.data?.member?.id;
      if (mid && _BLDP.loadedMid !== mid) { clearInterval(iv); bldpLoad(); }
      if (tries > 25) clearInterval(iv);
    }, 600);
  });
})();
/* HBAYEF Member BLDP v81 — Lightweight Loader, Dashboard Panel & Cached Question Start (Block 2 of 3) */
async function bldpLoad() {
  const m = window._HUB?.data?.member;
  if (!m?.id || typeof sb === 'undefined') return;
  _BLDP.loadedMid = m.id;
  _bEl('bldp-pre-banner')?.remove();

  await bldpFlushPending(m.id, true);

  const [exR, subR] = await Promise.allSettled([
    sb.from('monthly_exams').select('id,exam_code,title,subject_name,exam_year,exam_month,duration_minutes,total_marks,max_strikes,status').in('status', ['open', 'closed', 'published']).order('exam_year', { ascending: false }).order('exam_month', { ascending: false }),
    sb.from('monthly_exam_submissions').select('id,exam_id,score,total_marks,percentage,gpa,grade,submitted_at').eq('member_id', m.id).order('submitted_at', { ascending: false })
  ]);
  _BLDP.exams = exR.status === 'fulfilled' ? (exR.value.data || []) : [];
  _BLDP.mySubs = subR.status === 'fulfilled' ? (subR.value.data || []) : [];

  bldpRenderBanner();
  bldpRenderPanel();

  // Check if any unfinished live exam session exists in browser memory (crash/refresh recovery)
  const openEx = _BLDP.exams.find(e => e.status === 'open' && !_BLDP.mySubs.some(s => s.exam_id === e.id) && localStorage.getItem(_bLiveKey(e.id, m.id)));
  if (openEx) {
    bldpStartExam(openEx.id);
    return;
  }

  if (_BLDP.pendingCode) {
    const code = _BLDP.pendingCode;
    _BLDP.pendingCode = '';
    try { sessionStorage.removeItem('hb_bldp_code'); } catch (_) {}
    const target = _BLDP.exams.find(e => String(e.exam_code || '').toUpperCase() === code.toUpperCase());
    if (!target) return _bToast('এই লিংকের BLDP পরীক্ষাটি বর্তমানে চালু নেই।', 'error');
    if (_BLDP.mySubs.some(s => s.exam_id === target.id)) return _bToast('আপনি এই BLDP পরীক্ষাটি ইতিমধ্যেই সম্পন্ন করেছেন।', 'success');
    if (target.status === 'open') bldpOpenPrep(target.id);
    else _bToast('এই পরীক্ষাটির সময় শেষ হয়ে গেছে।', 'error');
  }
}

function bldpRenderBanner() {
  const openExams = _BLDP.exams.filter(e => e.status === 'open' && !_BLDP.mySubs.some(s => s.exam_id === e.id));
  let host = _bEl('bldp-ov-banner');
  if (!openExams.length) { host?.remove(); return; }
  const anchor = _bEl('ov-stats') || _bEl('hmp-cd-slot');
  if (!host && anchor?.parentNode) {
    host = document.createElement('div');
    host.id = 'bldp-ov-banner';
    host.style.marginTop = '12px';
    anchor.parentNode.insertBefore(host, anchor);
  }
  if (!host) return;
  const ex = openExams[0];
  host.innerHTML = `<div class="hb-dark-keep" style="padding:14px 16px;border-radius:14px;background:linear-gradient(125deg,#061838 0%,#00388C 62%,#006A4E 100%);border:1.5px solid #D4AF37;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px">
    <div>
      <span class="badge badge-gold">🎓 BLDP LIVE EXAM</span>
      <div style="font-size:15px;font-weight:800;color:#FFF;margin-top:4px">${_bEsc(ex.title)}</div>
      <div class="bn" style="font-size:12px;color:#E2E8F0">${_bEsc(ex.subject_name)} • ${ex.duration_minutes} মিনিট • ${ex.total_marks} নম্বর • ২-স্ট্রাইক</div>
    </div>
    <button onclick="bldpOpenPrep('${ex.id}')" class="btn btn-green bn">▶ পরীক্ষায় অংশ নিন</button>
  </div>`;
}

function bldpRenderPanel() {
  const qzPanel = _bEl('p-qz');
  if (!qzPanel) return;
  let host = _bEl('bldp-qz-box');
  if (!host) {
    host = document.createElement('div');
    host.id = 'bldp-qz-box';
    host.className = 'stack';
    host.style.marginBottom = '14px';
    qzPanel.prepend(host);
  }

  const mid = window._HUB?.data?.member?.id || '';
  const pendingList = mid ? bldpGetPending(mid) : [];
  const openList = _BLDP.exams.filter(e => e.status === 'open');
  const attempted = _BLDP.mySubs.map(s => {
    const ex = _BLDP.exams.find(e => e.id === s.exam_id);
    return ex ? { ...s, ex } : null;
  }).filter(Boolean);

  const published = attempted.filter(x => x.ex.status === 'published');
  const waiting = attempted.filter(x => x.ex.status !== 'published');

  const sumObt = published.reduce((a, b) => a + Number(b.score || 0), 0);
  const sumFull = published.reduce((a, b) => a + Number(b.total_marks || 20), 0);
  const ov = bldpGrade(sumObt, sumFull);
  const avgGpa = published.length ? (published.reduce((a, b) => a + Number(b.gpa || 1), 0) / published.length).toFixed(2) : '0.00';

  host.innerHTML = `
    <div class="card-3d stack">
      <div class="row-between">
        <div>
          <span class="badge badge-blue">HBAYEF BLDP</span>
          <h2 class="bn" style="font-size:17px;font-weight:800;color:#061838;margin-top:4px">🎓 মাসিক আনুষ্ঠানিক পরীক্ষা (BLDP) ও ফলাফল</h2>
        </div>
        <button onclick="bldpLoad()" class="btn btn-ghost bn" style="padding:5px 10px;font-size:11.5px">↻ রিফ্রেশ</button>
      </div>

      ${pendingList.length ? `<div class="mp-item row-between" style="background:#FEF2F2;border:1.5px solid #DC2626">
        <div class="bn" style="font-size:12.5px;color:#991B1B;font-weight:700">⚠️ আপনার ${pendingList.length}টি উত্তরপত্র ফোনে সেভ আছে (নেটওয়ার্কের কারণে জমা বাকি)।</div>
        <button onclick="bldpLoad()" class="btn btn-green bn" style="padding:5px 12px;font-size:12px">🔄 এখনই জমা দিন</button>
      </div>` : ''}

      ${openList.length ? openList.map(ex => {
        const done = _BLDP.mySubs.find(s => s.exam_id === ex.id) || pendingList.find(p => p.exam_id === ex.id);
        return `<div class="mp-item row-between" style="border-left:4px solid #006A4E">
          <div>
            <b style="font-size:13.5px;color:#061838">${_bEsc(ex.title)}</b>
            <div style="font-size:12px;color:#006A4E;font-weight:700">${_bEsc(ex.subject_name)}</div>
            <div class="bn" style="font-size:11.5px;color:#475569">${ex.duration_minutes} মিনিট • ${ex.total_marks} নম্বর • সর্বোচ্চ ২ স্ট্রাইক</div>
          </div>
          ${done
            ? '<span class="badge badge-green bn">✓ পরীক্ষা জমা হয়েছে</span>'
            : `<button onclick="bldpOpenPrep('${ex.id}')" class="btn btn-green bn">▶ শুরু করুন</button>`}
        </div>`;
      }).join('') : '<div class="bn" style="font-size:12.5px;color:#64748B">বর্তমানে কোনো BLDP মাসিক পরীক্ষা চালু নেই।</div>'}

      ${waiting.length ? waiting.map(w => `<div class="mp-item" style="background:#FFFBEB;border-color:#F59E0B">
        <div class="bn" style="font-size:12.5px;color:#92400E">⏳ <b>${_bEsc(w.ex.title)}</b> — আপনার উত্তরপত্র জমা আছে। অ্যাডমিন ফলাফল প্রকাশ করলে এখানে নম্বর দেখতে পারবেন।</div>
      </div>`).join('') : ''}

      ${published.length ? `
        <div class="mp-stats" style="margin-top:4px">
          <div class="mp-stat"><small>অংশগ্রহণকৃত পরীক্ষা</small><strong>${published.length}টি</strong></div>
          <div class="mp-stat"><small>সর্বমোট নম্বর</small><strong style="color:#00388C">${sumObt} / ${sumFull}</strong></div>
          <div class="mp-stat"><small>গড় শতকরা ও গ্রেড</small><strong style="color:#006A4E">${ov.pct}% (${ov.grade})</strong></div>
          <div class="mp-stat"><small>BLDP GPA (ফেল নেই)</small><strong style="color:#006A4E">${avgGpa} / 5.00</strong></div>
        </div>
        <div style="overflow-x:auto"><table class="mp-tbl">
          <thead><tr><th>বিষয় ও সেশন</th><th>নম্বর</th><th>শতকরা</th><th>গ্রেড (GPA)</th><th>অবস্থা</th></tr></thead>
          <tbody>${published.map(r => `<tr>
            <td><b>${_bEsc(r.ex.subject_name)}</b><div style="font-size:10.5px;color:#64748B">${_bMonths[(r.ex.exam_month || 1) - 1]} ${r.ex.exam_year}</div></td>
            <td style="font-weight:800;color:#00388C">${r.score} / ${r.total_marks}</td>
            <td>${r.percentage}%</td>
            <td style="font-weight:800;color:#006A4E">${_bEsc(r.grade)} (${Number(r.gpa).toFixed(2)})</td>
            <td><span class="badge badge-green">PASSED</span></td>
          </tr>`).join('')}</tbody>
        </table></div>
        <div class="bn" style="font-size:11px;color:#64748B">* অফিশিয়াল মার্কশিট ও সার্টিফিকেট HBAYEF কেন্দ্রীয় সচিবালয় থেকে প্রদান করা হবে।</div>
      ` : ''}
    </div>`;
}

function bldpGetOverlay() {
  let ov = _bEl('bldp-overlay');
  if (!ov) {
    ov = document.createElement('div');
    ov.id = 'bldp-overlay';
    ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(6,24,56,.92);display:flex;align-items:flex-start;justify-content:center;padding:12px;overflow-y:auto;-webkit-user-select:none;user-select:none';
    ov.oncontextmenu = e => e.preventDefault();
    ov.oncopy = e => e.preventDefault();
    document.body.appendChild(ov);
  }
  ov.style.display = 'flex';
  return ov;
}

function bldpCloseOverlay() {
  bldpCleanupListeners();
  _BLDP.live = null;
  _BLDP.confirmStep = false;
  const ov = _bEl('bldp-overlay');
  if (ov) ov.style.display = 'none';
}

function bldpOpenPrep(examId) {
  const m = window._HUB?.data?.member;
  const ex = _BLDP.exams.find(x => x.id === examId);
  if (!m || !ex) return;
  if (_BLDP.mySubs.some(s => s.exam_id === examId)) return _bToast('আপনি এই পরীক্ষাটি ইতিমধ্যেই দিয়েছেন।', 'error');

  const ov = bldpGetOverlay();
  ov.innerHTML = `<div class="card-3d stack" style="width:100%;max-width:520px;margin:auto;background:#FFFFFF;color:#0F172A">
    <div class="row-between" style="border-bottom:1px solid #CBD5E1;padding-bottom:10px">
      <div>
        <span class="badge badge-blue">HBAYEF BLDP OFFICIAL EXAM</span>
        <h2 style="font-size:17px;font-weight:800;color:#061838;margin-top:4px">${_bEsc(ex.title)}</h2>
      </div>
      <button onclick="bldpCloseOverlay()" class="btn btn-ghost bn" style="padding:4px 10px;font-size:12px">✕</button>
    </div>

    <div style="background:#F8FAFD;border:1px solid #CBD5E1;border-radius:10px;padding:12px;font-size:12.5px;line-height:1.8">
      <div><b>পরীক্ষার্থী (Auto-filled):</b> ${_bEsc(m.full_name_en)}</div>
      <div><b>Member ID:</b> <span style="font-family:monospace;color:#00388C;font-weight:800">${_bEsc(m.member_code)}</span> &nbsp;•&nbsp; <b>Email:</b> ${_bEsc(m.email || '—')}</div>
      <div><b>বিষয়:</b> <span style="color:#006A4E;font-weight:700">${_bEsc(ex.subject_name)}</span></div>
      <div><b>সময়:</b> ${ex.duration_minutes} মিনিট &nbsp;•&nbsp; <b>পূর্ণমান:</b> ${ex.total_marks} নম্বর</div>
    </div>

    <div class="bn" style="background:#FEF2F2;border:1.5px solid #DC2626;border-radius:10px;padding:12px;font-size:12.5px;color:#991B1B;line-height:1.65">
      <b>⚠️ ২-স্ট্রাইক অ্যান্টি-চিট নিয়মাবলি:</b><br>
      ১. পরীক্ষা চলাকালে ট্যাব পরিবর্তন, মিনিমাইজ বা অন্য অ্যাপে গেলে <b>১ম বার সতর্কবার্তা</b> পাবেন।<br>
      ২. <b>২য় বার</b> স্ক্রিন ছাড়লেই আপনার পরীক্ষা স্বয়ংক্রিয়ভাবে জমা হয়ে বন্ধ হয়ে যাবে।<br>
      ৩. নেট ধীর হলেও ভয় নেই—আপনার উত্তর ফোনে অটো-ব্যাকআপ থাকবে।
    </div>

    <div style="display:flex;gap:8px;justify-content:flex-end">
      <button onclick="bldpCloseOverlay()" class="btn btn-ghost bn">পরে দেব</button>
      <button id="bldp-go-btn" onclick="bldpStartExam('${ex.id}')" class="btn btn-green bn">▶ পরীক্ষা শুরু করুন</button>
    </div>
  </div>`;
}

function bldpSaveLiveSnap() {
  const L = _BLDP.live; if (!L) return;
  try {
    localStorage.setItem(_bLiveKey(L.ex.id, L.member.id), JSON.stringify({
      qs: L.qs, answers: L.answers, strikes: L.strikes, endAt: L.endAt
    }));
  } catch (_) {}
}

async function bldpStartExam(examId) {
  const m = window._HUB?.data?.member;
  const ex = _BLDP.exams.find(x => x.id === examId);
  if (!m || !ex) return;
  const btn = _bEl('bldp-go-btn');
  if (btn) { btn.disabled = true; btn.textContent = 'প্রশ্ন লোড হচ্ছে...'; }

  // 1. Resume unfinished session if exists in localStorage
  let savedLive = null;
  try { savedLive = JSON.parse(localStorage.getItem(_bLiveKey(examId, m.id)) || 'null'); } catch (_) {}

  let qs = null, answers = {}, strikes = 0, endAt = 0;
  if (savedLive?.qs?.length && savedLive.endAt) {
    qs = savedLive.qs;
    answers = savedLive.answers || {};
    strikes = Number(savedLive.strikes || 0);
    endAt = Number(savedLive.endAt);
  } else {
    // 2. Check cached questions (2-hour TTL) before calling DB
    let rawQs = null;
    try {
      const c = JSON.parse(localStorage.getItem(_bQsKey(examId)) || 'null');
      if (c?.qs?.length && (Date.now() - c.ts < 7200000)) rawQs = c.qs;
    } catch (_) {}

    if (!rawQs) {
      const { data, error } = await sb.from('monthly_exam_questions')
        .select('id,question_text,option_a,option_b,option_c,option_d,correct_index,sort_order')
        .eq('exam_id', examId).order('sort_order', { ascending: true });
      if (error || !data?.length) {
        if (btn) { btn.disabled = false; btn.textContent = '▶ পরীক্ষা শুরু করুন'; }
        return _bToast('এই পরীক্ষায় এখনো কোনো প্রশ্ন যুক্ত হয়নি।', 'error');
      }
      rawQs = data;
      try { localStorage.setItem(_bQsKey(examId), JSON.stringify({ ts: Date.now(), qs: rawQs })); } catch (_) {}
    }

    qs = bldpShuffle(rawQs).map(q => {
      const opts = bldpShuffle([
        { text: q.option_a, origIdx: 0 },
        { text: q.option_b, origIdx: 1 },
        { text: q.option_c, origIdx: 2 },
        { text: q.option_d, origIdx: 3 }
      ]);
      return { id: q.id, text: q.question_text, opts, correctIdx: opts.findIndex(o => o.origIdx === Number(q.correct_index)) };
    });
    endAt = Date.now() + Number(ex.duration_minutes || 10) * 60 * 1000;
  }

  _BLDP.confirmStep = false;
  _BLDP.live = {
    ex, member: m, qs, answers, strikes, maxStrikes: Number(ex.max_strikes || 2),
    lastStrikeAt: 0, submitting: false, endAt, strikeBanner: '',
    timerId: null, onVis: null, onBlur: null, onUnload: null
  };
  bldpSaveLiveSnap();

  if (Date.now() >= endAt) {
    bldpSubmit(true, 'নির্ধারিত সময় শেষ হওয়ায় পূর্বের উত্তরপত্র অটো-সাবমিট হয়েছে।');
    return;
  }

  const L = _BLDP.live;
  L.onVis = () => { if (document.hidden) bldpStrike(); };
  L.onBlur = () => { bldpStrike(); };
  L.onUnload = e => { e.preventDefault(); e.returnValue = ''; };
  document.addEventListener('visibilitychange', L.onVis);
  window.addEventListener('blur', L.onBlur);
  window.addEventListener('beforeunload', L.onUnload);
  L.timerId = setInterval(bldpTick, 1000);

  bldpRenderLive();
}
/* HBAYEF Member BLDP v81 — Live Exam, Anti-Cheat & Jitter + Auto-Retry Submit (Block 3 of 3) */
function bldpCleanupListeners() {
  const L = _BLDP.live; if (!L) return;
  if (L.timerId) clearInterval(L.timerId);
  if (L.onVis) document.removeEventListener('visibilitychange', L.onVis);
  if (L.onBlur) window.removeEventListener('blur', L.onBlur);
  if (L.onUnload) window.removeEventListener('beforeunload', L.onUnload);
}

function bldpFmtTime(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

function bldpTick() {
  const L = _BLDP.live; if (!L || L.submitting) return;
  const rem = L.endAt - Date.now();
  const tEl = _bEl('bldp-timer');
  if (tEl) {
    tEl.textContent = bldpFmtTime(rem);
    if (rem <= 60000) tEl.style.background = '#DC2626';
  }
  if (rem <= 0) bldpSubmit(true, 'সময় শেষ হওয়ায় পরীক্ষা অটো-সাবমিট হয়েছে।');
}

function bldpStrike() {
  const L = _BLDP.live; if (!L || L.submitting) return;
  const now = Date.now();
  if (now - L.lastStrikeAt < 2500) return;
  L.lastStrikeAt = now;
  L.strikes += 1;
  bldpSaveLiveSnap();

  if (L.strikes >= L.maxStrikes) {
    bldpSubmit(true, `২-স্ট্রাইক পূর্ণ হওয়ায় (${L.strikes}/${L.maxStrikes}) পরীক্ষা স্বয়ংক্রিয়ভাবে জমা হয়েছে।`);
  } else {
    L.strikeBanner = `⚠️ সতর্কতা (${L.strikes}/${L.maxStrikes}): আপনি পরীক্ষার স্ক্রিন ছেড়েছিলেন! আরেকবার স্ক্রিন ছাড়লে পরীক্ষা অটো-সাবমিট হয়ে যাবে।`;
    bldpRenderLive();
  }
}

function bldpPickOpt(qid, optIdx) {
  const L = _BLDP.live; if (!L || L.submitting) return;
  L.answers[qid] = optIdx;
  _BLDP.confirmStep = false;
  bldpSaveLiveSnap();
  bldpRenderLive();
}

function bldpRenderLive() {
  const L = _BLDP.live; if (!L) return;
  const ov = bldpGetOverlay();
  const answered = Object.keys(L.answers).length;
  const labels = ['A', 'B', 'C', 'D'];

  ov.innerHTML = `<div style="width:100%;max-width:740px;margin:0 auto;display:flex;flex-direction:column;gap:12px;padding-bottom:36px">
    <div style="position:sticky;top:0;z-index:5;background:#061838;color:#FFF;border-radius:14px;padding:12px 15px;border-bottom:3px solid #D4AF37;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;box-shadow:0 6px 18px rgba(0,0,0,.35)">
      <div>
        <div style="font-size:13.5px;font-weight:800">${_bEsc(L.ex.title)}</div>
        <div style="font-size:11px;color:#CBD5E1">${_bEsc(L.member.full_name_en)} (${_bEsc(L.member.member_code)}) • উত্তর: <b>${answered}/${L.qs.length}</b></div>
      </div>
      <div style="display:flex;align-items:center;gap:8px">
        <span style="padding:4px 10px;border-radius:99px;font-size:11.5px;font-weight:800;background:${L.strikes > 0 ? '#DC2626' : '#1E3A5F'};color:#FFF">স্ট্রাইক: ${L.strikes}/${L.maxStrikes}</span>
        <span id="bldp-timer" style="padding:5px 12px;border-radius:99px;font-size:13.5px;font-weight:800;font-family:monospace;background:#006A4E;color:#FFF">${bldpFmtTime(L.endAt - Date.now())}</span>
      </div>
    </div>

    ${L.strikeBanner ? `<div class="bn" style="background:#FEE2E2;border:2px solid #DC2626;color:#991B1B;border-radius:12px;padding:11px 14px;font-size:13px;font-weight:800;display:flex;justify-content:space-between;align-items:center;gap:10px">
      <span>${_bEsc(L.strikeBanner)}</span>
      <button type="button" onclick="_BLDP.live.strikeBanner='';bldpRenderLive()" class="btn btn-green bn" style="padding:4px 12px;font-size:11.5px;flex-shrink:0">চালিয়ে যান</button>
    </div>` : ''}

    ${L.qs.map((q, i) => `
      <div style="background:#FFFFFF;border-radius:13px;padding:15px 16px;border:1px solid #CBD5E1;color:#0F172A">
        <div class="bn" style="font-size:14px;font-weight:800;color:#061838;margin-bottom:10px;line-height:1.5">${i + 1}. ${_bEsc(q.text)}</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px">
          ${q.opts.map((o, idx) => {
            const sel = L.answers[q.id] === idx;
            return `<button type="button" onclick="bldpPickOpt('${q.id}',${idx})" class="bn" style="text-align:left;padding:10px 12px;border-radius:10px;border:1.8px solid ${sel ? '#006A4E' : '#CBD5E1'};background:${sel ? '#ECFDF5' : '#F8FAFC'};color:#061838;font-size:13px;font-weight:${sel ? '800' : '600'};cursor:pointer;display:flex;align-items:center;gap:8px">
              <span style="width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;flex-shrink:0;background:${sel ? '#006A4E' : '#E2E8F0'};color:${sel ? '#FFF' : '#334155'}">${labels[idx]}</span>
              <span>${_bEsc(o.text)}</span>
            </button>`;
          }).join('')}
        </div>
      </div>`).join('')}

    <div style="background:#FFFFFF;border-radius:14px;padding:14px 16px;text-align:center;border:1.5px solid #00388C">
      <div class="bn" style="font-size:12.5px;color:#475569;margin-bottom:10px">মোট উত্তর দিয়েছেন: <b>${answered} / ${L.qs.length}</b>টি প্রশ্ন</div>
      ${_BLDP.confirmStep
        ? `<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap">
            <button type="button" onclick="_BLDP.confirmStep=false;bldpRenderLive()" class="btn btn-ghost bn">ফিরে যান</button>
            <button type="button" id="bldp-sub-btn" onclick="bldpSubmit(false)" class="btn btn-green bn">✓ নিশ্চিত, উত্তরপত্র জমা দিন</button>
          </div>`
        : `<button type="button" onclick="_BLDP.confirmStep=true;bldpRenderLive()" class="btn btn-royal bn" style="width:100%;max-width:340px;padding:11px">📤 পরীক্ষা জমা দিন</button>`}
    </div>
  </div>`;
}

async function bldpSubmit(isAuto = false, reasonMsg = '') {
  const L = _BLDP.live; if (!L || L.submitting) return;
  L.submitting = true;
  bldpCleanupListeners();

  const ov = bldpGetOverlay();
  ov.innerHTML = `<div class="card-3d stack" style="width:100%;max-width:440px;margin:auto;background:#FFFFFF;color:#0F172A;text-align:center;padding:24px 20px">
    <div style="font-size:36px">⏳</div>
    <h3 class="bn" style="font-size:17px;font-weight:800;color:#061838">উত্তরপত্র নিরাপদে জমা হচ্ছে...</h3>
    <div class="bn" style="font-size:12.5px;color:#475569">দয়া করে কয়েক সেকেন্ড অপেক্ষা করুন, পেজ বন্ধ করবেন না।</div>
  </div>`;

  let correct = 0;
  const ansMap = {};
  L.qs.forEach(q => {
    const picked = L.answers[q.id];
    if (picked !== undefined) {
      ansMap[q.id] = q.opts[picked].origIdx;
      if (picked === q.correctIdx) correct++;
    }
  });

  const totalMarks = Number(L.ex.total_marks || 20);
  const score = Math.round(((L.qs.length ? (correct / L.qs.length) : 0) * totalMarks) * 10) / 10;
  const g = bldpGrade(score, totalMarks);

  const payload = {
    exam_id: L.ex.id,
    member_id: L.member.id,
    member_code: L.member.member_code || '',
    member_name: L.member.full_name_en || '',
    score, total_marks: totalMarks,
    percentage: g.pct, gpa: g.gpa, grade: g.grade,
    strikes_used: L.strikes, auto_submitted: !!isAuto,
    answers_json: ansMap, synced_to_board: false
  };

  // Save to local backup queue FIRST so answers can never be lost
  bldpQueuePending(payload);
  try { localStorage.removeItem(_bLiveKey(L.ex.id, L.member.id)); } catch (_) {}

  // Random jitter (0.4s–4.2s) on auto-submit to prevent 1,000-user spike at exact same second
  if (isAuto) await _bSleep(400 + Math.floor(Math.random() * 3800));

  const res = await bldpInsertWithRetry(payload, 4);

  if (res.ok) {
    const rest = bldpGetPending(L.member.id).filter(x => x.exam_id !== L.ex.id);
    bldpSavePending(L.member.id, rest);

    ov.innerHTML = `<div class="card-3d stack" style="width:100%;max-width:480px;margin:auto;background:#FFFFFF;color:#0F172A;text-align:center;padding:24px 20px">
      <div style="font-size:42px;line-height:1">${isAuto ? '⏱️' : '✅'}</div>
      <h2 class="bn" style="font-size:19px;font-weight:800;color:#006A4E">পরীক্ষা সফলভাবে জমা হয়েছে!</h2>
      ${reasonMsg ? `<div class="bn" style="font-size:12.5px;color:#B45309;font-weight:700">${_bEsc(reasonMsg)}</div>` : ''}
      <div style="background:#F8FAFD;border:1px solid #CBD5E1;border-radius:10px;padding:12px;font-size:12.5px;color:#334155;line-height:1.7">
        <b>${_bEsc(L.ex.title)}</b><br>
        পরীক্ষার্থী: <b>${_bEsc(L.member.full_name_en)}</b> (${_bEsc(L.member.member_code)})<br>
        উত্তর প্রদান: <b>${Object.keys(L.answers).length} / ${L.qs.length}</b>টি • স্ট্রাইক: <b>${L.strikes}/${L.maxStrikes}</b>
      </div>
      <div class="bn" style="font-size:12.5px;color:#475569">অ্যাডমিন ফলাফল প্রকাশ করলে আপনার পোর্টালের <b>🧠 কুইজ ও পরীক্ষা → BLDP ফলাফল</b> অংশে নম্বর, শতকরা ও GPA দেখতে পারবেন।</div>
      <button onclick="bldpCloseOverlay();bldpLoad()" class="btn btn-green bn">✓ ড্যাশবোর্ডে ফিরে যান</button>
    </div>`;
  } else {
    ov.innerHTML = `<div class="card-3d stack" style="width:100%;max-width:480px;margin:auto;background:#FFFFFF;color:#0F172A;text-align:center;padding:24px 20px;border:2px solid #D97706">
      <div style="font-size:40px;line-height:1">💾</div>
      <h2 class="bn" style="font-size:18px;font-weight:800;color:#B45309">উত্তরপত্র ফোনে নিরাপদে সেভ আছে!</h2>
      <div class="bn" style="font-size:12.5px;color:#334155;line-height:1.65">ইন্টারনেট সংযোগ বা সার্ভারের ব্যস্ততার কারণে এই মুহূর্তে সার্ভারে পৌঁছানো যায়নি। আপনার কোনো উত্তর হারায়নি—নেট ঠিক হলে নিচের বাটনে চাপলেই জমা হয়ে যাবে।</div>
      <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
        <button onclick="bldpRetryNow('${L.member.id}')" class="btn btn-green bn">🔄 এখনই আবার জমা দিন</button>
        <button onclick="bldpCloseOverlay();bldpLoad()" class="btn btn-ghost bn">ড্যাশবোর্ডে যান</button>
      </div>
    </div>`;
  }
}

window.bldpRetryNow = async function (mid) {
  const n = await bldpFlushPending(mid, true);
  if (n > 0) { bldpCloseOverlay(); bldpLoad(); }
  else _bToast('এখনো নেটওয়ার্ক পাওয়া যাচ্ছে না—একটু পর আবার চেষ্টা করুন।', 'error');
};
