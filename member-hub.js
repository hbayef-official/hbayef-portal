/* HBAYEF Foundation OS — Member Hub Module (member-hub.js) */
window._HUB = {
  data: null, myPoints: null, lbYear: null, lbMonth: null, top3Y: [],
  monthly: [], legacy: [], docs: [], leaves: [], inbox: [], elections: [], receipts: [], picks: {}
};

const _HM = ['জানু','ফেব্রু','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টে','অক্টো','নভে','ডিসে'];
const _HLV = {
  pending_hr:   { l: 'HR পেন্ডিং', bg: '#D97706' },
  hr_approved:  { l: 'HR অনুমোদিত (CEO বাকি)', bg: '#00388C' },
  hr_rejected:  { l: 'HR বাতিল', bg: '#E10600' },
  ceo_approved: { l: 'CEO অনুমোদিত', bg: '#4FA300' },
  ceo_rejected: { l: 'CEO বাতিল', bg: '#E10600' }
};

function hubGPA(pts, maxPts = 500) {
  const p = maxPts > 0 ? Math.min(100, Math.max(0, (Number(pts || 0) / maxPts) * 100)) : 0;
  if (p >= 90) return { gpa: '5.00', grade: 'A+' };
  if (p >= 85) return { gpa: '4.50', grade: 'A' };
  if (p >= 80) return { gpa: '4.00', grade: 'A-' };
  if (p >= 75) return { gpa: '3.50', grade: 'B+' };
  if (p >= 70) return { gpa: '3.00', grade: 'B' };
  if (p >= 65) return { gpa: '2.50', grade: 'B-' };
  if (p >= 60) return { gpa: '2.00', grade: 'C+' };
  if (p >= 55) return { gpa: '1.50', grade: 'C' };
  if (p >= 50) return { gpa: '0.50', grade: 'D' };
  return { gpa: '0.00', grade: 'F' };
}

function _hubRunYear() {
  const y = new Date().getFullYear();
  return y >= 2027 ? y : 2027;
}

function _hubMatchMember(row, mid, code) {
  if (!row) return false;
  if (mid && String(row.member_id) === String(mid)) return true;
  if (code && row.member_code && String(row.member_code).toUpperCase() === String(code).toUpperCase()) return true;
  return false;
}

async function loadHubBundle() {
  const sv = getSavedMemberCreds(), m = _HUB.data?.member || {}, mid = m.id, code = m.member_code || '';
  const runYr = _hubRunYear();
  const realYr = new Date().getFullYear(), realMo = new Date().getMonth() + 1;

  _HUB.myPoints = null; _HUB.lbYear = null; _HUB.lbMonth = null; _HUB.top3Y = [];
  _HUB.monthly = []; _HUB.legacy = []; _HUB.docs = []; _HUB.leaves = []; _HUB.inbox = []; _HUB.elections = []; _HUB.receipts = [];

  if (sv?.identifier && sv?.password) {
    try {
      const { data: b, error } = await sb.rpc('get_member_hub_bundle', { p_identifier: sv.identifier, p_password: sv.password });
      if (!error && b && b.success !== false) {
        _HUB.myPoints = b.my_points || null;
        _HUB.top3Y = Array.isArray(b.top3_yearly) ? b.top3_yearly : [];
        const h = b.my_points?.yearly_history || b.monthly_points || [];
        if (Array.isArray(h)) _HUB.monthly = h;
        if (Array.isArray(b.legacy_points)) _HUB.legacy = b.legacy_points;
        else if (Number(b.my_points?.legacy_points || 0) > 0) {
          _HUB.legacy = [{ legacy_year: b.my_points.legacy_year || 2026, legacy_points: Number(b.my_points.legacy_points), note: '2026 Legacy Archive' }];
        }
        _HUB.docs = Array.isArray(b.documents) ? b.documents : [];
        _HUB.leaves = Array.isArray(b.leaves) ? b.leaves : [];
        _HUB.inbox = Array.isArray(b.ceo_inbox) ? b.ceo_inbox : [];
        _HUB.elections = Array.isArray(b.vip_term) ? b.vip_term : (b.vip_term ? [b.vip_term] : (b.elections || []));
        _HUB.receipts = Array.isArray(b.my_receipts) ? b.my_receipts : [];
      }
    } catch (_) {}
  }

  try {
    let lbY = await sb.rpc('get_points_leaderboard', { p_year: runYr, p_month: null });
    if (lbY.error) lbY = await sb.rpc('get_points_leaderboard', { p_year: runYr });
    if (!lbY.error && Array.isArray(lbY.data)) {
      _HUB.lbYear = lbY.data.find(r => _hubMatchMember(r, mid, code)) || null;
    }
    const targetMo = realYr === runYr ? realMo : 1;
    const lbM = await sb.rpc('get_points_leaderboard', { p_year: runYr, p_month: targetMo });
    if (!lbM.error && Array.isArray(lbM.data)) {
      _HUB.lbMonth = lbM.data.find(r => _hubMatchMember(r, mid, code)) || null;
    }
  } catch (_) {}

  if (mid) {
    const jobs = [];
    if (!_HUB.monthly.length) jobs.push(sb.from('member_monthly_points').select('*').eq('member_id', mid).order('point_year', { ascending: false }).order('point_month', { ascending: false }).then(r => { if (r.data?.length) _HUB.monthly = r.data; }));
    if (!_HUB.legacy.length) jobs.push(sb.from('member_points_legacy').select('*').eq('member_id', mid).then(r => { if (r.data?.length) _HUB.legacy = r.data; }));
    if (!_HUB.docs.length) jobs.push(sb.from('official_documents').select('*').eq('recipient_member_id', mid).eq('is_archived_deleted', false).order('created_at', { ascending: false }).then(r => { if (r.data?.length) _HUB.docs = r.data; }));
    if (!_HUB.leaves.length) jobs.push(sb.from('member_leave_requests').select('*').eq('member_id', mid).order('created_at', { ascending: false }).then(r => { if (r.data?.length) _HUB.leaves = r.data; }));
    if (!_HUB.inbox.length) jobs.push(sb.from('ceo_confidential_inbox').select('*').eq('member_id', mid).order('created_at', { ascending: false }).then(r => { if (r.data?.length) _HUB.inbox = r.data; }));
    await Promise.allSettled(jobs);
  }

  renderHubStatsBar();
  renderPointsPanel();
  renderDocsPanel();
  renderLeavePanel();
  renderInboxPanel();
  renderElectionPanel();
}

function hubMetrics() {
  const runYr = _hubRunYear();
  const realYr = new Date().getFullYear(), realMo = new Date().getMonth() + 1;
  const mp = _HUB.myPoints || {}, lbY = _HUB.lbYear || {}, lbM = _HUB.lbMonth || {};
  const allRows = _HUB.monthly || [];

  // 1. Legacy Points (2026) — NEVER added to running year
  const legRowsSum = (_HUB.legacy || []).reduce((s, r) => s + Number(r.legacy_points || 0), 0);
  const legacyPts = Math.max(Number(mp.legacy_points ?? 0), Number(lbY.legacy_points ?? 0), legRowsSum);

  // 2. Running Year Points (ONLY runYr months, NEVER legacy or other years)
  const runYrRows = allRows.filter(r => Number(r.point_year ?? r.year) === runYr);
  const otherYrPts = allRows.filter(r => Number(r.point_year ?? r.year) !== runYr).reduce((s, r) => s + Number(r.points ?? r.monthly_points ?? 0), 0);
  const histRunYrSum = runYrRows.reduce((s, r) => s + Number(r.points ?? r.monthly_points ?? 0), 0);
  const lbYearlyOnly = (lbY.yearly_points !== undefined && lbY.yearly_points !== null) ? Number(lbY.yearly_points) : 0;
  const mpYearlyOnly = (realYr === runYr && mp.yearly_points !== undefined && mp.yearly_points !== null) ? Number(mp.yearly_points) : 0;
  const yearlyPts = Math.max(histRunYrSum, lbYearlyOnly, mpYearlyOnly);

  // 3. Running Monthly Points (current month or latest active month in runYr)
  let monthNum = realYr === runYr ? realMo : 1;
  let monthlyPts = 0;
  if (runYrRows.length) {
    const exact = runYrRows.find(r => Number(r.point_month ?? r.month) === realMo);
    if (realYr === runYr && exact) {
      monthNum = realMo;
      monthlyPts = Number(exact.points ?? exact.monthly_points ?? 0);
    } else if (realYr < runYr) {
      const sorted = [...runYrRows].sort((a, b) => Number(b.point_month ?? b.month ?? 0) - Number(a.point_month ?? a.month ?? 0));
      monthNum = Number(sorted[0].point_month ?? sorted[0].month ?? 1);
      monthlyPts = Number(sorted[0].points ?? sorted[0].monthly_points ?? 0);
    }
  }
  const lbMoOnly = (lbM.monthly_points !== undefined && lbM.monthly_points !== null) ? Number(lbM.monthly_points) : 0;
  const mpMoOnly = (realYr === runYr && mp.monthly_points !== undefined && mp.monthly_points !== null) ? Number(mp.monthly_points) : 0;
  monthlyPts = Math.max(monthlyPts, lbMoOnly, mpMoOnly);
  const monthLabel = _HM[monthNum - 1] || `মাস ${monthNum}`;

  // 4. All-Time Total Points (Legacy + Running Year + Other Years)
  const calcTotal = legacyPts + yearlyPts + otherYrPts;
  const totalPts = Math.max(calcTotal, Number(mp.total_points ?? 0), Number(lbY.total_points ?? 0));

  // 5. Current Level (150 pts = 1 Level) & Ranks & GPAs
  const level = Math.floor(totalPts / 150) + 1;
  const rem = 150 - (totalPts % 150);
  const pct = Math.round(((totalPts % 150) / 150) * 100);
  const yearlyLevel = Math.floor(yearlyPts / 150) + 1;

  const monthlyGpa = hubGPA(monthlyPts, 500);
  const activeMoCnt = Math.max(1, runYrRows.length);
  const yearlyGpa = yearlyPts > 0 ? hubGPA(yearlyPts, activeMoCnt * 500) : { gpa: '0.00', grade: 'F' };

  const yearlyRank = lbY.yearly_rank || (realYr === runYr ? mp.yearly_rank : '') || '—';
  const totalRank = lbY.total_rank || mp.total_rank || '—';
  const monthlyRank = lbM.monthly_rank || (realYr === runYr ? mp.monthly_rank : '') || '';

  return {
    runYr, monthLabel, monthlyPts, monthlyGpa, monthlyRank,
    yearlyPts, yearlyGpa, yearlyLevel, yearlyRank,
    legacyPts, totalPts, totalRank, level, rem, pct, runYrRows
  };
}

function renderHubStatsBar() {
  const box = $('ov-stats'); if (!box) return;
  const t = hubMetrics();
  box.innerHTML = `
    <div class="mp-stat">
      <small>রানিং মাসিক (${t.monthLabel} ${t.runYr})</small>
      <strong style="color:#6DD400">${t.monthlyPts} / 500</strong>
      <small style="margin-top:3px">GPA: ${t.monthlyGpa.gpa} (${t.monthlyGpa.grade})${t.monthlyRank ? ' • #' + t.monthlyRank : ''}</small>
    </div>
    <div class="mp-stat">
      <small>রানিং বার্ষিক (${t.runYr} সাল)</small>
      <strong>${t.yearlyPts} PTS</strong>
      <small style="margin-top:3px">GPA: ${t.yearlyGpa.gpa} (${t.yearlyGpa.grade}) • Lvl ${t.yearlyLevel}</small>
    </div>
    <div class="mp-stat">
      <small>টোটাল পয়েন্ট (সর্বমোট)</small>
      <strong style="color:#A6F456">${t.totalPts} PTS</strong>
      <small style="margin-top:3px">২০২৬ লেগ্যাসি: ${t.legacyPts} PTS</small>
    </div>
    <div class="mp-stat">
      <small>কারেন্ট লেভেল (১৫০/লেভেল)</small>
      <strong>Level ${t.level}</strong>
      <div class="mp-prog"><i style="width:${t.pct}%"></i></div>
      <small style="margin-top:3px">পরবর্তী লেভেল: +${t.rem} PTS</small>
    </div>
    <div class="mp-stat">
      <small>অফিশিয়াল র‍্যাংক (Rank)</small>
      <strong style="color:#6DD400">#${t.totalRank}</strong>
      <small style="margin-top:3px">${t.runYr} বার্ষিক র‍্যাংক: #${t.yearlyRank}</small>
    </div>`;
}

function renderPointsPanel() {
  const el = $('p-pt'); if (!el) return;
  const t = hubMetrics();
  const rows = (t.runYrRows || []).map(r => {
    const pts = Number(r.points ?? r.monthly_points ?? 0), g = hubGPA(pts, 500);
    const mn = _HM[Number(r.point_month ?? r.month ?? 1) - 1] || r.point_month || '';
    return `<tr><td><b>${mn} ${t.runYr}</b></td><td style="color:#6DD400;font-weight:800">${pts} / 500</td><td><b>${g.gpa}</b> (${g.grade})</td><td>${esc(r.remarks || r.note || '—')}</td></tr>`;
  }).join('');
  const oldRows = (_HUB.monthly || []).filter(r => Number(r.point_year ?? r.year) !== t.runYr).map(r => {
    const pts = Number(r.points ?? r.monthly_points ?? 0);
    const mn = _HM[Number(r.point_month ?? r.month ?? 1) - 1] || r.point_month || '';
    return `<div class="mp-item row-between"><span class="bn"><b>${mn} ${r.point_year ?? r.year}:</b> ${esc(r.remarks || 'পূর্ববর্তী বছর (টোটাল যুক্ত)')}</span><b style="color:#93C5FD">${pts} PTS</b></div>`;
  }).join('');
  const leg = (_HUB.legacy || []).map(l => `<div class="mp-item row-between"><span class="bn"><b>${l.legacy_year} লেগ্যাসি (টোটাল যুক্ত):</b> ${esc(l.note || '2026 Archive')}</span><b style="color:#6DD400">${l.legacy_points} PTS</b></div>`).join('');

  el.innerHTML = `
    <div class="row-between">
      <h2 class="bn" style="font-size:19px;font-weight:800;color:#6DD400">⭐ ${t.runYr} মাসিক পয়েন্ট ও সর্বমোট হিসাব</h2>
      <button onclick="loadHubBundle()" class="btn btn-ghost bn">রিফ্রেশ</button>
    </div>
    <div style="overflow-x:auto"><table class="mp-tbl"><thead><tr><th>মাস (${t.runYr})</th><th>পয়েন্ট (০–৫০০)</th><th>GPA</th><th>মন্তব্য</th></tr></thead><tbody>${rows || `<tr><td colspan="4" class="bn" style="text-align:center;color:#94A3B8">${t.runYr} সালের এখনো কোনো মাসিক পয়েন্ট যুক্ত হয়নি।</td></tr>`}</tbody></table></div>
    ${(leg || oldRows) ? `<div><div class="bn" style="font-size:13px;font-weight:800;color:#A6F456;margin-bottom:6px">পূর্ববর্তী বছর ও ২০২৬ লেগ্যাসি (টোটাল পয়েন্টে যুক্ত)</div>${leg}${oldRows}</div>` : ''}`;
}

function renderDocsPanel() {
  const el = $('p-doc'); if (!el) return;
  const list = (_HUB.docs || []).map(d => `<div class="mp-item row-between"><div><div style="font-size:11px;font-weight:800;color:#6DD400">${esc(d.organization || 'HBAYEF')} • ${esc(d.doc_subtype || '')}</div><div style="font-size:15px;font-weight:800">${esc(d.title || 'Document')}</div><div style="font-size:12px;color:#94A3B8">Serial: <b style="color:#FFF">${esc(d.serial_no)}</b> | ${esc(d.issue_date || '')}</div></div><a target="_blank" href="verify.html?code=${encodeURIComponent(d.serial_no)}" class="btn btn-green bn">ভেরিফাই</a></div>`).join('');
  el.innerHTML = `<div class="row-between"><h2 class="bn" style="font-size:19px;font-weight:800;color:#6DD400">📜 আমার ডকুমেন্টস</h2><a href="verify.html" class="btn btn-ghost bn">Verify Portal</a></div><div>${list || '<div class="bn" style="font-size:13px;color:#94A3B8">কোনো অফিশিয়াল ডকুমেন্ট ইস্যু হয়নি।</div>'}</div>`;
}

function renderLeavePanel() {
  const el = $('p-lv'); if (!el) return;
  const td = new Date().toISOString().slice(0, 10);
  const list = (_HUB.leaves || []).map(r => {
    const st = _HLV[r.status] || { l: r.status || 'pending', bg: '#64748B' };
    return `<div class="mp-item"><div class="row-between"><b style="font-size:13px">${esc(r.leave_type || 'Leave')} (${esc(r.start_date)}→${esc(r.end_date)})</b><span class="mp-pill" style="background:${st.bg}">${st.l}</span></div><div class="bn" style="font-size:12.5px;color:#CBD5E1;margin-top:4px">${esc(r.reason || '')}</div>${r.hr_note ? `<div class="bn" style="font-size:11.5px;color:#93C5FD;margin-top:3px"><b>HR:</b> ${esc(r.hr_note)}</div>` : ''}${r.ceo_note ? `<div class="bn" style="font-size:11.5px;color:#6DD400;margin-top:3px"><b>CEO:</b> ${esc(r.ceo_note)}</div>` : ''}</div>`;
  }).join('');
  el.innerHTML = `<div class="card-3d stack"><h2 class="bn" style="font-size:18px;font-weight:800;color:#6DD400">📅 ছুটির আবেদন</h2><select id="lv-type" class="inp"><option value="Exam / Academic Leave">পরীক্ষা / একাডেমিক</option><option value="Medical Leave">অসুস্থতা</option><option value="Personal / Family Leave">ব্যক্তিগত / পারিবারিক</option><option value="Emergency Leave">জরুরি</option></select><div class="grid-2"><input id="lv-start" type="date" class="inp" value="${td}" /><input id="lv-end" type="date" class="inp" value="${td}" /></div><textarea id="lv-reason" rows="3" class="inp" placeholder="কারণ লিখুন..."></textarea><button onclick="hubSubmitLeave()" class="btn btn-green bn">HR-এ পাঠান</button></div><div class="card-3d stack"><h2 class="bn" style="font-size:18px;font-weight:800;color:#6DD400">আবেদনের অবস্থা</h2><div>${list || '<div class="bn" style="font-size:13px;color:#94A3B8">কোনো আবেদন নেই।</div>'}</div></div>`;
}

async function hubSubmitLeave() {
  const sv = getSavedMemberCreds(), mid = _HUB.data?.member?.id;
  const s = $('lv-start').value, e = $('lv-end').value, t = $('lv-type').value, r = ($('lv-reason').value || '').trim();
  if (!s || !e || !r) return hbToast('তারিখ ও কারণ লিখুন।', 'error');
  let ok = false, err = '';
  if (sv?.identifier && sv?.password) {
    const res = await sb.rpc('submit_leave_request', { p_identifier: sv.identifier, p_password: sv.password, p_start: s, p_end: e, p_type: t, p_reason: r });
    if (!res.error && res.data?.success !== false) ok = true; else err = res.data?.error || res.error?.message || '';
  }
  if (!ok && mid) {
    const res = await sb.from('member_leave_requests').insert({ member_id: mid, start_date: s, end_date: e, leave_type: t, reason: r, status: 'pending_hr' });
    if (!res.error) ok = true; else err = err || res.error.message;
  }
  if (!ok) return hbToast('ব্যর্থ: ' + err, 'error');
  hbToast('ছুটির আবেদন জমা হয়েছে!', 'success'); loadHubBundle();
}

function renderInboxPanel() {
  const el = $('p-ib'); if (!el) return;
  const list = (_HUB.inbox || []).map(m => `<div class="mp-item"><div class="row-between"><b style="font-size:13px;color:#A6F456">[${esc(m.category || '')}] ${esc(m.subject || '')}</b><span style="font-size:11px;color:#94A3B8">${esc(String(m.created_at || '').slice(0, 10))}</span></div><div class="bn" style="font-size:12.5px;color:#E2E8F0;margin-top:4px">${esc(m.message || '')}</div>${m.ceo_reply ? `<div class="bn" style="margin-top:6px;padding:8px;border-radius:8px;background:rgba(79,163,0,0.2);border:1px solid #6DD400;font-size:12px"><b>CEO উত্তর:</b> ${esc(m.ceo_reply)}</div>` : ''}</div>`).join('');
  el.innerHTML = `<div class="card-3d stack"><h2 class="bn" style="font-size:18px;font-weight:800;color:#6DD400">🔒 CEO গোপন ইনবক্স</h2><select id="ib-cat" class="inp"><option value="Suggestion">পরামর্শ</option><option value="Complaint">অভিযোগ</option><option value="Personal Matter">ব্যক্তিগত</option></select><input id="ib-sub" class="inp" placeholder="শিরোনাম *" /><textarea id="ib-msg" rows="3" class="inp" placeholder="গোপন বার্তা..."></textarea><button onclick="hubSendInbox()" class="btn btn-green bn">CEO-কে পাঠান</button></div><div class="card-3d stack"><h2 class="bn" style="font-size:18px;font-weight:800;color:#6DD400">বার্তা ও উত্তর</h2><div>${list || '<div class="bn" style="font-size:13px;color:#94A3B8">কোনো বার্তা নেই।</div>'}</div></div>`;
}

async function hubSendInbox() {
  const sv = getSavedMemberCreds(), mid = _HUB.data?.member?.id;
  const c = $('ib-cat').value, s = ($('ib-sub').value || '').trim(), m = ($('ib-msg').value || '').trim();
  if (!s || !m) return hbToast('শিরোনাম ও বার্তা লিখুন।', 'error');
  let ok = false, err = '';
  if (sv?.identifier && sv?.password) {
    const res = await sb.rpc('submit_ceo_message', { p_identifier: sv.identifier, p_password: sv.password, p_category: c, p_subject: s, p_message: m });
    if (!res.error && res.data?.success !== false) ok = true; else err = res.data?.error || res.error?.message || '';
  }
  if (!ok && mid) {
    const res = await sb.from('ceo_confidential_inbox').insert({ member_id: mid, category: c, subject: s, message: m, is_read: false });
    if (!res.error) ok = true; else err = err || res.error.message;
  }
  if (!ok) return hbToast('ব্যর্থ: ' + err, 'error');
  hbToast('CEO ইনবক্সে পাঠানো হয়েছে!', 'success'); loadHubBundle();
}

function renderElectionPanel() {
  const el = $('p-el'); if (!el) return;
  const els = _HUB.elections || [], recMap = {};
  (_HUB.receipts || []).forEach(r => { if (r.election_id) recMap[r.election_id] = r; });
  const cards = els.map(e => {
    const eid = e.id || e.election_id, maxSel = Number(e.max_votes || 3);
    const rec = e.voter_receipt || recMap[eid] || null, cands = e.candidates || [], picked = _HUB.picks[eid] || [];
    const cHtml = cands.map(c => {
      const cid = c.id || c.candidate_id, sel = picked.includes(cid);
      return `<div class="mp-cand ${sel ? 'sel' : ''}" onclick="hubPick('${eid}','${cid}',${maxSel})"><input type="checkbox" ${sel ? 'checked' : ''} style="pointer-events:none" /><div><b>${esc(c.full_name || c.name || c.candidate_name)}</b><div style="font-size:11px;color:#A6F456">${esc(c.target_position || '')}</div></div></div>`;
    }).join('');
    return `<div class="card-3d stack"><div class="row-between"><h3 style="font-size:16px;font-weight:800;color:#6DD400">${esc(e.title || e.name || 'Election')}</h3><a href="election.html" class="btn btn-ghost bn">নির্বাচন ডেস্ক</a></div>${rec ? `<div class="mp-item" style="border-color:#6DD400"><b class="bn" style="color:#6DD400">ভোট গৃহীত!</b> Receipt: <b>${esc(rec.receipt_code || rec)}</b></div>` : (cands.length ? `${cHtml}<button onclick="hubVote('${eid}')" class="btn btn-green bn">গোপন ভোট দিন (${picked.length}/${maxSel})</button>` : '<div class="bn" style="font-size:12px;color:#94A3B8">ব্যালট চালু হয়নি।</div>')}</div>`;
  }).join('');
  const opts = els.map(e => `<option value="${e.id || e.election_id}">${esc(e.title || e.name || 'Election')}</option>`).join('');
  el.innerHTML = (cards || '<div class="card-3d bn" style="text-align:center;color:#94A3B8">সক্রিয় নির্বাচন নেই।</div>') + `<div class="card-3d stack"><h3 class="bn" style="font-size:16px;font-weight:800;color:#6DD400">📝 মনোনয়ন জমা দিন</h3><div class="grid-2"><select id="nm-el" class="inp">${opts || '<option value="">সক্রিয় নির্বাচন নেই</option>'}</select><select id="nm-pos" class="inp"><option value="Central President">Central President</option><option value="Vice President">Vice President</option><option value="Board Administration, Discipline & Member Affairs Commissioner">Board Administration, Discipline &amp; Member Affairs Commissioner</option></select></div><textarea id="nm-man" rows="2" class="inp" placeholder="ইশতেহার লিখুন..."></textarea><button onclick="hubNom()" class="btn btn-royal bn">জমা দিন</button></div>`;
}

function hubPick(eid, cid, maxSel) {
  const a = _HUB.picks[eid] || [], i = a.indexOf(cid);
  if (i >= 0) a.splice(i, 1); else { if (a.length >= maxSel) return hbToast(`সর্বোচ্চ ${maxSel} জন`, 'error'); a.push(cid); }
  _HUB.picks[eid] = a; renderElectionPanel();
}

async function hubVote(eid) {
  const sv = getSavedMemberCreds(), p = _HUB.picks[eid] || [];
  if (!sv || !p.length || !confirm('ভোট নিশ্চিত করবেন?')) return;
  const { data, error } = await sb.rpc('cast_profile_vote', { p_election_id: eid, p_identifier: sv.identifier, p_password: sv.password, p_target_ids: p });
  if (error || data?.success === false) return hbToast(data?.message || error?.message || 'ব্যর্থ', 'error');
  hbToast('ভোট সফল! Receipt: ' + (data?.receipt_code || 'OK'), 'success'); loadHubBundle();
}

async function hubNom() {
  const sv = getSavedMemberCreds(), election_id = $('nm-el').value, target_position = $('nm-pos').value, manifesto = ($('nm-man').value || '').trim();
  if (!sv || !election_id || !manifesto) return hbToast('সব তথ্য পূরণ করুন।', 'error');
  const { data, error } = await sb.rpc('submit_profile_nomination', { p_identifier: sv.identifier, p_password: sv.password, p_data: { election_id, target_position, manifesto } });
  if (error || data?.success === false) return hbToast(data?.message || error?.message || 'ব্যর্থ', 'error');
  hbToast('মনোনয়ন জমা হয়েছে!', 'success'); loadHubBundle();
}
