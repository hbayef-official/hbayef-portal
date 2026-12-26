/* HBAYEF Member Portal — Lightweight Zero-Repeat Daily Quiz v67 (Block 1 of 3) */
window._MQ = { quiz: null, atts: [], today: null, open: false, review: false, ans: {} };

const _mqEl = id => document.getElementById(id);
const _mqEsc = s => typeof esc === 'function' ? esc(s) : String(s ?? '').replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));

function mqGrade(pts) {
  const p = Math.min(100, Math.round((Number(pts || 0) / 150) * 1000) / 10);
  if (p >= 90) return 'A+ (5.00)';
  if (p >= 80) return 'A (4.50)';
  if (p >= 70) return 'A- (4.00)';
  if (p >= 60) return 'B+ (3.50)';
  if (p >= 50) return 'B (3.00)';
  if (p >= 30) return 'C (2.00)';
  return 'D (1.00)';
}

function mqDateBn(d) {
  if (!d) return '';
  try { return new Date(d + 'T00:00:00').toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' }); }
  catch (_) { return d; }
}

window._HBCQ = {
  async loadData() {
    try {
      const { data } = await sb.rpc('get_daily_quiz_today');
      _MQ.quiz = data || null;
    } catch (_) {}
    const mid = window._HUB?.data?.member?.id;
    if (mid && _MQ.quiz?.date) {
      const ym = String(_MQ.quiz.date).slice(0, 7);
      const { data } = await sb.from('daily_quiz_attempts').select('*').eq('member_id', mid).eq('year_month', ym);
      _MQ.atts = data || [];
      _MQ.today = _MQ.atts.find(a => a.quiz_date === _MQ.quiz.date) || null;
    }
  },
  renderRankCard(elId) { mqRenderOverviewCard(elId); },
  renderQuizLauncher(elId) { mqRenderQuizBox(elId); }
};
/* HBAYEF Member Portal — Daily Quiz UI & Overview Card (Block 2 of 3) */
function mqRenderOverviewCard(elId) {
  const box = _mqEl(elId); if (!box) return;
  if (elId === 'hb-cq-mem-panel-rank') { box.innerHTML = ''; return; }
  const qz = _MQ.quiz; if (!qz) { box.innerHTML = ''; return; }
  const pts = _MQ.atts.reduce((a, b) => a + Number(b.score || 0), 0);
  const bPts = Math.round((pts / 150) * 30 * 10) / 10;

  box.innerHTML = `<div class="card-3d row-between" style="border-left:4px solid #006A4E">
    <div>
      <span class="badge badge-green bn">🧠 দৈনিক কুইজ (${mqDateBn(qz.date)})</span>
      <div class="bn" style="font-size:14.5px;font-weight:800;color:#061838;margin-top:4px">${_MQ.today ? `✓ আজকের স্কোর: ${_MQ.today.score}/${_MQ.today.total_questions} • মাসিক: ${pts}/150` : 'আজকের নতুন ৫ নম্বরের কুইজ প্রস্তুত!'}</div>
      <div style="font-size:11.5px;color:#475569">${_mqEsc(qz.host_committee_name || 'HBAYEF')} • বোর্ড পয়েন্ট: <b>+${bPts}/30</b></div>
    </div>
    <button onclick="swTab('qz')" class="btn btn-royal bn">${_MQ.today ? 'উত্তর দেখুন' : '▶ কুইজ দিন'}</button>
  </div>`;
}

function mqRenderQuizBox(elId = 'hb-cq-mem-qcard') {
  const box = _mqEl(elId); if (!box) return;
  const qz = _MQ.quiz;
  if (!qz) { box.innerHTML = '<div class="card-3d bn" style="text-align:center;color:#64748B">দৈনিক কুইজ লোড হচ্ছে...</div>'; return; }
  const qs = Array.isArray(qz.questions) ? qz.questions : [];
  const pts = _MQ.atts.reduce((a, b) => a + Number(b.score || 0), 0);
  const bPts = Math.round((pts / 150) * 30 * 10) / 10;
  const lt = ['A', 'B', 'C', 'D'];

  let body = '';
  if (!qs.length) {
    body = '<div class="bn" style="text-align:center;font-size:13px;color:#64748B">আজকের জন্য এখনো প্রশ্ন ব্যাংকে প্রশ্ন যুক্ত হয়নি।</div>';
  } else if (_MQ.today) {
    body = `<div class="row-between" style="background:#ECFDF5;border:1px solid #006A4E;border-radius:11px;padding:11px 14px">
      <b class="bn" style="font-size:13.5px;color:#006A4E">✓ আজকের স্কোর: ${_MQ.today.score} / ${_MQ.today.total_questions}</b>
      <button onclick="_MQ.review=!_MQ.review;mqRenderQuizBox()" class="btn btn-royal bn" style="padding:5px 12px;font-size:12px">${_MQ.review ? 'উত্তর লুকান' : 'উত্তর দেখুন'}</button>
    </div>`;
    if (_MQ.review) {
      const myA = _MQ.today.answers_json || {};
      body += `<div class="stack" style="margin-top:8px">${qs.map((q, i) => {
        const opts = [q.option_a, q.option_b, q.option_c, q.option_d], pk = myA[q.id];
        return `<div class="mp-item"><div class="bn" style="font-size:13px;font-weight:800;color:#061838">${i + 1}. ${_mqEsc(q.question_text)}</div>
          <div class="bn" style="font-size:12px;color:#006A4E;font-weight:700;margin-top:3px">✓ সঠিক উত্তর: ${_mqEsc(opts[q.correct_index] || '')}</div>
          ${pk !== undefined && pk !== q.correct_index ? `<div class="bn" style="font-size:11.5px;color:#DC2626">✗ আপনার উত্তর: ${_mqEsc(opts[pk] || '')}</div>` : ''}</div>`;
      }).join('')}</div>`;
    }
  } else if (!_MQ.open) {
    body = `<button onclick="_MQ.open=true;mqRenderQuizBox()" class="btn btn-green bn" style="width:100%;padding:11px">▶ আজকের দৈনিক কুইজ শুরু করুন (${qs.length} প্রশ্ন • ৫ নম্বর)</button>`;
  } else {
    body = `<div class="stack">${qs.map((q, i) => {
      const opts = [q.option_a, q.option_b, q.option_c, q.option_d];
      return `<div class="mp-item"><div class="bn" style="font-size:13.5px;font-weight:800;color:#061838;margin-bottom:8px">${i + 1}. ${_mqEsc(q.question_text)}</div>
        <div class="grid-2">${opts.map((o, idx) => {
          const sel = _MQ.ans[q.id] === idx;
          return `<button type="button" onclick="_MQ.ans['${q.id}']=${idx};mqRenderQuizBox()" class="bn" style="text-align:left;padding:8px 10px;border-radius:9px;border:1.6px solid ${sel ? '#006A4E' : '#CBD5E1'};background:${sel ? '#ECFDF5' : '#FFF'};color:#061838;font-size:12.5px;font-weight:${sel ? '800' : '600'};cursor:pointer">${lt[idx]}) ${_mqEsc(o)}</button>`;
        }).join('')}</div></div>`;
    }).join('')}<button id="mq-sub-btn" onclick="mqSubmit()" class="btn btn-green bn" style="padding:11px">✓ কুইজ জমা দিন</button></div>`;
  }

  box.innerHTML = `<div class="card-3d stack">
    <div class="hb-dark-keep row-between" style="background:linear-gradient(125deg,#061838 0%,#006A4E 100%);padding:13px 16px;border-radius:12px;color:#FFF">
      <div><div class="bn" style="font-size:15.5px;font-weight:800">🧠 আজকের দৈনিক কুইজ (৫ নম্বর)</div><div style="font-size:11px;color:#CBD5E1;margin-top:2px">${_mqEsc(qz.host_committee_name || 'HBAYEF')} • ${mqDateBn(qz.date)}</div></div>
      <span class="badge badge-gold bn">মাসিক ১৫০ নম্বর</span>
    </div>
    <div class="mp-stats" style="margin-top:0">
      <div class="mp-stat"><small>চলতি মাসের নম্বর</small><strong>${pts} / 150</strong></div>
      <div class="mp-stat"><small>গ্রেড ও জিপিএ</small><strong style="color:#006A4E">${mqGrade(pts)}</strong></div>
      <div class="mp-stat"><small>বোর্ড পয়েন্ট</small><strong style="color:#00388C">+${bPts} / 30</strong></div>
    </div>
    ${body}
  </div>`;
}
/* HBAYEF Member Portal — Daily Quiz Submission (Block 3 of 3) */
async function mqSubmit() {
  const qz = _MQ.quiz, m = window._HUB?.data?.member;
  if (!qz?.questions?.length || !m?.id) return;
  const btn = _mqEl('mq-sub-btn'); if (btn) { btn.disabled = true; btn.textContent = 'জমা হচ্ছে...'; }

  let score = 0;
  qz.questions.forEach(q => { if (_MQ.ans[q.id] === Number(q.correct_index)) score++; });

  const row = {
    quiz_date: qz.date, year_month: String(qz.date).slice(0, 7),
    member_id: m.id, member_code: m.member_code || '', member_name: m.full_name_en || '',
    score, total_questions: qz.questions.length, answers_json: _MQ.ans
  };

  const { error } = await sb.from('daily_quiz_attempts').insert(row);
  if (error && !String(error.message || '').toLowerCase().includes('duplicate')) {
    if (btn) { btn.disabled = false; btn.textContent = '✓ কুইজ জমা দিন'; }
    return hbToast('জমা ব্যর্থ: ' + error.message, 'error');
  }
  _MQ.today = row;
  _MQ.atts = [..._MQ.atts.filter(a => a.quiz_date !== qz.date), row];
  _MQ.open = false;
  hbToast(`দৈনিক কুইজ সম্পন্ন! আজকের স্কোর: ${score}/${qz.questions.length}`, 'success');
  mqRenderQuizBox();
  mqRenderOverviewCard('hb-cq-mem-rank');
}
