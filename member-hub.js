/* HBAYEF Foundation OS — Complete Member Hub v56 (Block 1 of 6) */
window._HUB = {
  data: null, isSupreme: false, myPoints: null, lbRow: null,
  monthly: [], legacy: [], docs: [], leaves: [], inbox: [],
  elections: [], noms: [], receipts: [], picks: {}, countdowns: []
};

const _HM = ['জানু','ফেব্রু','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টে','অক্টো','নভে','ডিসে'];
const _HLV = {
  pending_hr:   { l: 'HR পেন্ডিং', bg: '#B45309' },
  hr_approved:  { l: 'HR অনুমোদিত (CEO বাকি)', bg: '#00388C' },
  hr_rejected:  { l: 'HR বাতিল', bg: '#D91E36' },
  ceo_approved: { l: 'CEO অনুমোদিত', bg: '#006A4E' },
  ceo_rejected: { l: 'CEO বাতিল', bg: '#D91E36' }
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

function _hubRunYear() { const y = new Date().getFullYear(); return y >= 2027 ? y : 2027; }

async function loadHubBundle() {
  const sv = getSavedMemberCreds(), m = _HUB.data?.member || {}, mid = m.id, code = m.member_code || '';
  const runYr = _hubRunYear(), realYr = new Date().getFullYear(), realMo = new Date().getMonth() + 1;
  const targetMo = realYr === runYr ? realMo : 1;

  _HUB.isSupreme = m.is_supreme_authority === true;
  _HUB.myPoints = null; _HUB.lbRow = null;
  _HUB.monthly = []; _HUB.legacy = []; _HUB.docs = []; _HUB.leaves = []; _HUB.inbox = [];
  _HUB.elections = []; _HUB.noms = []; _HUB.receipts = []; _HUB.countdowns = [];

  try { sb.rpc('cleanup_expired_hr_records').catch(() => {}); } catch (_) {}

  if (mid) {
    try {
      const { data: mf } = await sb.from('members').select('is_supreme_authority').eq('id', mid).maybeSingle();
      if (mf?.is_supreme_authority === true) _HUB.isSupreme = true;
    } catch (_) {}
  }

  if (sv?.identifier && sv?.password) {
    try {
      const { data: b, error } = await sb.rpc('get_member_hub_bundle', { p_identifier: sv.identifier, p_password: sv.password });
      if (!error && b && b.success !== false) {
        _HUB.myPoints = b.my_points || null;
        const h = b.my_points?.yearly_history || b.monthly_points || [];
        if (Array.isArray(h)) _HUB.monthly = h;
        if (Array.isArray(b.legacy_points)) _HUB.legacy = b.legacy_points;
        else if (Number(b.my_points?.legacy_points || 0) > 0) {
          _HUB.legacy = [{ legacy_year: b.my_points.legacy_year || 2026, legacy_points: Number(b.my_points.legacy_points), note: '2026 Legacy Archive' }];
        }
        _HUB.docs = Array.isArray(b.documents) ? b.documents : [];
        _HUB.leaves = Array.isArray(b.leaves) ? b.leaves : [];
        _HUB.inbox = Array.isArray(b.ceo_inbox) ? b.ceo_inbox : [];
        _HUB.receipts = Array.isArray(b.my_receipts) ? b.my_receipts : [];
      }
    } catch (_) {}
  }

  try {
    const { data: pubEl } = await sb.rpc('get_public_elections_bundle');
    if (pubEl && pubEl.success !== false) {
      _HUB.elections = Array.isArray(pubEl.elections) ? pubEl.elections : [];
      _HUB.noms = Array.isArray(pubEl.nominations) ? pubEl.nominations : [];
    }
  } catch (_) {}
  if (!_HUB.elections.length) {
    try { const { data } = await sb.from('elections').select('*').order('created_at', { ascending: false }); if (Array.isArray(data)) _HUB.elections = data; } catch (_) {}
  }

  if (!_HUB.isSupreme) {
    try {
      const { data: lb } = await sb.rpc('get_points_leaderboard', { p_year: runYr, p_month: targetMo });
      if (Array.isArray(lb)) {
        _HUB.lbRow = lb.find(r => (mid && String(r.member_id) === String(mid)) || (code && String(r.member_code || '').toUpperCase() === code.toUpperCase())) || null;
      }
    } catch (_) {}
  }

  const jobs = [
    sb.from('portal_countdowns').select('*').eq('is_active', true).order('sort_order', { ascending: true }).then(r => { if (r.data?.length) _HUB.countdowns = r.data; })
  ];
  if (mid) {
    if (!_HUB.isSupreme && !_HUB.monthly.length) jobs.push(sb.from('member_monthly_points').select('*').eq('member_id', mid).order('point_year', { ascending: false }).order('point_month', { ascending: false }).then(r => { if (r.data?.length) _HUB.monthly = r.data; }));
    if (!_HUB.isSupreme && !_HUB.legacy.length) jobs.push(sb.from('member_points_legacy').select('*').eq('member_id', mid).then(r => { if (r.data?.length) _HUB.legacy = r.data; }));
    if (!_HUB.docs.length) jobs.push(sb.from('official_documents').select('*').eq('recipient_member_id', mid).eq('is_archived_deleted', false).order('created_at', { ascending: false }).then(r => { if (r.data?.length) _HUB.docs = r.data; }));
    if (!_HUB.leaves.length) jobs.push(sb.from('member_leave_requests').select('*').eq('member_id', mid).order('created_at', { ascending: false }).then(r => { if (r.data?.length) _HUB.leaves = r.data; }));
    if (!_HUB.inbox.length) jobs.push(sb.from('ceo_confidential_inbox').select('*').eq('member_id', mid).order('created_at', { ascending: false }).then(r => { if (r.data?.length) _HUB.inbox = r.data; }));
  }
  await Promise.allSettled(jobs);

  renderOwnBirthdayCard();
  renderHubStatsBar();
  renderOverviewCountdown();
  renderPointsPanel();
  renderDocsPanel();
  renderLeavePanel();
  renderInboxPanel();
  renderElectionPanel();
  if (window._HBCQ?.loadData) {
    window._HBCQ.loadData().then(() => {
      window._HBCQ.renderRankCard('hb-cq-mem-rank');
      if (!$('p-qz')?.classList.contains('hidden')) {
        window._HBCQ.renderQuizLauncher('hb-cq-mem-qcard', true);
        window._HBCQ.renderRankCard('hb-cq-mem-panel-rank');
      }
    });
  }
}
/* HBAYEF Member Hub — Birthday Card, Points & Docs (Block 2 of 6) */
function renderOwnBirthdayCard() {
  const m = _HUB.data?.member || {}, statsBox = $('ov-stats');
  let host = $('hb-my-bday-banner');
  const isMyBday = !!(m.dob && String(m.dob).slice(5, 10) === new Date().toISOString().slice(5, 10));
  if (!isMyBday) { if (host) host.remove(); return; }
  if (!host && statsBox) { host = document.createElement('div'); host.id = 'hb-my-bday-banner'; host.style.marginTop = '12px'; statsBox.parentNode.insertBefore(host, statsBox); }
  if (!host) return;
  host.innerHTML = `<div class="hb-dark-keep" style="padding:14px 16px;border-radius:14px;background:linear-gradient(125deg,#061838 0%,#00388C 60%,#006A4E 100%);border:1.5px solid #D4AF37;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px">
    <div><span class="badge badge-gold">🎂 HAPPY BIRTHDAY</span><div class="bn" style="font-size:15.5px;font-weight:800;color:#FFF;margin-top:4px">শুভ জন্মদিন, ${esc(m.full_name_bn || m.full_name_en)}!</div><div class="bn" style="font-size:12px;color:#E2E8F0">HBAYEF পরিবারের পক্ষ থেকে আপনার জন্য বিশেষ জন্মদিন কার্ড প্রস্তুত আছে।</div></div>
    <button onclick="hubDownloadMyBirthdayCard()" class="btn btn-green bn">🎁 জন্মদিন কার্ড ডাউনলোড</button></div>`;
}

window.hubDownloadMyBirthdayCard = async function () {
  const m = _HUB.data?.member || {};
  if (typeof html2canvas !== 'function') return hbToast('ডাউনলোড ইঞ্জিন প্রস্তুত নয়।', 'error');
  const logo = window.HB_ORG_MAP?.HBAYEF?.logo_url || '', ds = _HUB.data?.designations || [], prim = ds.find(d => d.is_primary) || ds[0];
  const desig = prim ? `${prim.title_full} • ${prim.organization}` : 'HBAYEF Family';
  const wrap = document.createElement('div'); wrap.style.cssText = 'position:fixed;left:-9999px;top:0';
  wrap.innerHTML = `<div style="width:540px;height:675px;background:linear-gradient(155deg,#FFF 0%,#F1F5FB 58%,#ECFDF5 100%);border:8px solid #061838;box-sizing:border-box;padding:24px;display:flex;flex-direction:column;justify-content:space-between;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;color:#061838;position:relative">
    <div style="position:absolute;top:0;left:0;right:0;height:6px;background:linear-gradient(90deg,#00388C,#006A4E,#D4AF37)"></div>
    <div style="display:flex;justify-content:space-between;align-items:center"><div style="display:flex;align-items:center;gap:10px">${logo ? `<img src="${esc(logo)}" crossorigin="anonymous" style="width:44px;height:44px;object-fit:contain">` : ''}<div><div style="font-size:13px;font-weight:800;color:#061838">HBAYEF</div><div style="font-size:9.5px;color:#475569">Hridoy Barua Akash Youth &amp; Education Foundation</div></div></div><span style="background:#00388C;color:#FFF;padding:4px 10px;border-radius:99px;font-size:9.5px;font-weight:800">${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span></div>
    <div style="text-align:center"><div style="font-size:11px;font-weight:800;letter-spacing:1.4px;color:#006A4E">WARMEST BIRTHDAY WISHES</div><div class="bn" style="font-size:32px;font-weight:900;color:#061838;margin-top:2px">শুভ জন্মদিন!</div><div style="width:162px;height:186px;margin:14px auto;border-radius:16px;border:3px solid #00388C;outline:2px solid #D4AF37;outline-offset:3px;overflow:hidden;background:#071A3E"><img src="${esc(m.photo_url || '')}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:cover;object-position:top center"></div><div style="font-size:22px;font-weight:900;color:#061838">${esc(m.full_name_en || '')}</div><div class="bn" style="font-size:16px;font-weight:700;color:#006A4E">${esc(m.full_name_bn || '')}</div><div style="display:inline-block;margin-top:6px;padding:4px 12px;background:#061838;color:#FFF;border-radius:6px;font-size:10.5px;font-weight:700">${esc(desig)}</div></div>
    <div class="bn" style="background:#FFF;border-left:4px solid #006A4E;border-radius:8px;padding:10px 14px;font-size:12px;color:#334155;text-align:center;line-height:1.55">HBAYEF পরিবারের পক্ষ থেকে আপনার জন্মদিনে জানাই আন্তরিক শুভেচ্ছা ও ভালোবাসা।</div>
    <div style="text-align:center;font-size:9.5px;color:#64748B;border-top:1px solid #CBD5E1;padding-top:8px">Official Birthday Edition • Hridoy Barua Akash Youth &amp; Education Foundation</div></div>`;
  document.body.appendChild(wrap);
  try {
    hbToast('জন্মদিন কার্ড তৈরি হচ্ছে...');
    const c = await html2canvas(wrap.firstChild, { scale: 2, useCORS: true, allowTaint: true, backgroundColor: '#FFFFFF' });
    const a = document.createElement('a'); a.download = `HBAYEF_Birthday_${(m.full_name_en || 'Member').replace(/\s+/g, '_')}.png`; a.href = c.toDataURL('image/png', 1.0); a.click();
    hbToast('জন্মদিন কার্ড ডাউনলোড হয়েছে!', 'success');
  } catch (e) { hbToast('ডাউনলোড ব্যর্থ: ' + e.message, 'error'); } finally { wrap.remove(); }
};

function hubMetrics() {
  const runYr = _hubRunYear(), realYr = new Date().getFullYear(), realMo = new Date().getMonth() + 1;
  const lb = _HUB.lbRow || {}, mp = _HUB.myPoints || {}, allRows = _HUB.monthly || [];
  const legRows = (_HUB.legacy || []).reduce((s, r) => s + Number(r.legacy_points || 0), 0);
  const legacyPts = Math.max(Number(lb.legacy_points ?? 0), Number(mp.legacy_points ?? 0), legRows);
  const runYrRows = allRows.filter(r => Number(r.point_year ?? r.year) === runYr);
  const otherYrPts = allRows.filter(r => Number(r.point_year ?? r.year) !== runYr).reduce((s, r) => s + Number(r.points ?? r.monthly_points ?? 0), 0);
  const histRunYr = runYrRows.reduce((s, r) => s + Number(r.points ?? r.monthly_points ?? 0), 0);
  const yearlyPts = Math.max(histRunYr, Number(lb.yearly_points ?? 0));
  let monthNum = realYr === runYr ? realMo : 1, monthlyPts = Number(lb.monthly_points ?? 0);
  if (runYrRows.length) {
    const exact = runYrRows.find(r => Number(r.point_month ?? r.month) === realMo);
    if (realYr === runYr && exact) monthlyPts = Math.max(monthlyPts, Number(exact.points ?? exact.monthly_points ?? 0));
    else if (realYr < runYr) {
      const sorted = [...runYrRows].sort((a, b) => Number(b.point_month ?? b.month ?? 0) - Number(a.point_month ?? a.month ?? 0));
      monthNum = Number(sorted[0].point_month ?? sorted[0].month ?? 1);
      monthlyPts = Math.max(monthlyPts, Number(sorted[0].points ?? sorted[0].monthly_points ?? 0));
    }
  }
  const totalPts = Math.max(legacyPts + yearlyPts + otherYrPts, Number(lb.total_points ?? 0));
  const level = Math.floor(totalPts / 150) + 1, rem = 150 - (totalPts % 150), pct = Math.round(((totalPts % 150) / 150) * 100);
  return {
    runYr, monthLabel: _HM[monthNum - 1] || `মাস ${monthNum}`,
    monthlyPts, monthlyGpa: hubGPA(monthlyPts, 500), monthlyRank: lb.monthly_rank || '—',
    yearlyPts, yearlyGpa: yearlyPts > 0 ? hubGPA(yearlyPts, Math.max(1, runYrRows.length) * 500) : { gpa: '0.00', grade: 'F' }, yearlyRank: lb.yearly_rank || '—',
    legacyPts, totalPts, totalRank: lb.total_rank || '—', level, rem, pct, runYrRows
  };
}

function renderHubStatsBar() {
  const box = $('ov-stats'), ptTab = $('t-pt'), ptPanel = $('p-pt');
  if (_HUB.isSupreme) {
    if (box) { box.innerHTML = ''; box.classList.add('hidden'); }
    if (ptTab) ptTab.classList.add('hidden'); if (ptPanel) ptPanel.classList.add('hidden'); return;
  }
  if (box) box.classList.remove('hidden'); if (ptTab) ptTab.classList.remove('hidden'); if (!box) return;
  const t = hubMetrics();
  box.innerHTML = `
    <div class="mp-stat"><small>রানিং মাসিক (${t.monthLabel} ${t.runYr})</small><strong style="color:#006A4E">${t.monthlyPts} / 500</strong><small style="margin-top:3px">GPA: ${t.monthlyGpa.gpa} (${t.monthlyGpa.grade}) • র‍্যাংক: <b>#${t.monthlyRank}</b></small></div>
    <div class="mp-stat"><small>রানিং বার্ষিক (${t.runYr})</small><strong>${t.yearlyPts} PTS</strong><small style="margin-top:3px">GPA: ${t.yearlyGpa.gpa} (${t.yearlyGpa.grade}) • র‍্যাংক: <b>#${t.yearlyRank}</b></small></div>
    <div class="mp-stat"><small>টোটাল পয়েন্ট (সর্বমোট)</small><strong style="color:#00388C">${t.totalPts} PTS</strong><small style="margin-top:3px">লেগ্যাসি: ${t.legacyPts} • র‍্যাংক: <b>#${t.totalRank}</b></small></div>
    <div class="mp-stat"><small>কারেন্ট লেভেল (১৫০/লেভেল)</small><strong>Level ${t.level}</strong><div class="mp-prog"><i style="width:${t.pct}%"></i></div><small style="margin-top:3px">পরবর্তী: +${t.rem} PTS</small></div>`;
}

function renderPointsPanel() {
  const el = $('p-pt'); if (!el || _HUB.isSupreme) return;
  const t = hubMetrics();
  const rows = (t.runYrRows || []).map(r => {
    const pts = Number(r.points ?? r.monthly_points ?? 0), g = hubGPA(pts, 500);
    const mn = _HM[Number(r.point_month ?? r.month ?? 1) - 1] || r.point_month || '';
    return `<tr><td><b>${mn} ${t.runYr}</b></td><td style="color:#006A4E;font-weight:800">${pts} / 500</td><td><b>${g.gpa}</b> (${g.grade})</td><td>${esc(r.remarks || r.note || '—')}</td></tr>`;
  }).join('');
  const leg = (_HUB.legacy || []).map(l => `<div class="mp-item row-between"><span class="bn"><b>${l.legacy_year} লেগ্যাসি (টোটালে যুক্ত):</b> ${esc(l.note || '')}</span><b style="color:#006A4E">${l.legacy_points} PTS</b></div>`).join('');
  el.innerHTML = `<div class="row-between"><h2 class="bn" style="font-size:18px;font-weight:800;color:#061838">⭐ ${t.runYr} মাসিক পয়েন্ট ও ৩-র‍্যাংক</h2><button onclick="loadHubBundle()" class="btn btn-ghost bn">রিফ্রেশ</button></div>
    <div class="mp-stats" style="margin-top:0"><div class="mp-stat"><small>মাসিক র‍্যাংক</small><strong style="color:#006A4E">#${t.monthlyRank}</strong></div><div class="mp-stat"><small>বার্ষিক র‍্যাংক (${t.runYr})</small><strong>#${t.yearlyRank}</strong></div><div class="mp-stat"><small>টোটাল র‍্যাংক</small><strong style="color:#00388C">#${t.totalRank}</strong></div></div>
    <div style="overflow-x:auto"><table class="mp-tbl"><thead><tr><th>মাস (${t.runYr})</th><th>পয়েন্ট (০–৫০০)</th><th>GPA</th><th>মন্তব্য</th></tr></thead><tbody>${rows || `<tr><td colspan="4" class="bn" style="text-align:center;color:#64748B">${t.runYr} সালের এখনো কোনো মাসিক পয়েন্ট যুক্ত হয়নি।</td></tr>`}</tbody></table></div>${leg}`;
}

function renderDocsPanel() {
  const el = $('p-doc'); if (!el) return;
  const list = (_HUB.docs || []).map(d => `<div class="mp-item row-between"><div><div style="font-size:11px;font-weight:800;color:#006A4E">${esc(d.organization || 'HBAYEF')} • ${esc(d.doc_subtype || '')}</div><div style="font-size:15px;font-weight:800;color:#061838">${esc(d.title || 'Document')}</div><div style="font-size:12px;color:#475569">Serial: <b style="color:#00388C">${esc(d.serial_no)}</b> | ${esc(d.issue_date || '')}</div></div><a target="_blank" href="verify.html?code=${encodeURIComponent(d.serial_no)}" class="btn btn-green bn">ভেরিফাই</a></div>`).join('');
  el.innerHTML = `<div class="row-between"><h2 class="bn" style="font-size:18px;font-weight:800;color:#061838">📜 আমার ডকুমেন্টস</h2><a href="verify.html" class="btn btn-ghost bn">Verify Portal</a></div><div>${list || '<div class="bn" style="font-size:13px;color:#64748B">কোনো অফিশিয়াল ডকুমেন্ট ইস্যু হয়নি।</div>'}</div>`;
}
/* HBAYEF Member Hub — Leave, CEO Inbox, Countdown & Elections (Block 3 of 6) */
function renderLeavePanel() {
  const el = $('p-lv'); if (!el) return;
  const td = new Date().toISOString().slice(0, 10);
  const list = (_HUB.leaves || []).map(r => {
    const st = _HLV[r.status] || { l: r.status || 'pending', bg: '#64748B' };
    return `<div class="mp-item"><div class="row-between"><b style="font-size:13px;color:#061838">${esc(r.leave_type || 'Leave')} (${esc(r.start_date)} → ${esc(r.end_date)})</b><div style="display:flex;gap:5px;align-items:center"><span class="mp-pill" style="background:${st.bg}">${st.l}</span><button onclick="hubDeleteLeave('${r.id}')" class="btn btn-danger bn" style="padding:2px 8px;font-size:10.5px">মুছুন</button></div></div><div class="bn" style="font-size:12.5px;color:#334155;margin-top:4px">${esc(r.reason || '')}</div>${r.hr_note ? `<div class="bn" style="font-size:11.5px;color:#00388C;margin-top:3px"><b>HR:</b> ${esc(r.hr_note)}</div>` : ''}${r.ceo_note ? `<div class="bn" style="font-size:11.5px;color:#006A4E;margin-top:3px"><b>CEO:</b> ${esc(r.ceo_note)}</div>` : ''}</div>`;
  }).join('');
  el.innerHTML = `<div class="card-3d stack"><h2 class="bn" style="font-size:17px;font-weight:800;color:#061838">📅 ছুটির আবেদন</h2><div class="bn" style="font-size:11.5px;color:#475569">ছুটির মেয়াদ শেষ হলে আবেদনটি অটোমেটিক মুছে যাবে।</div><select id="lv-type" class="inp"><option value="Exam / Academic Leave">পরীক্ষা / একাডেমিক</option><option value="Medical Leave">অসুস্থতা</option><option value="Personal / Family Leave">ব্যক্তিগত / পারিবারিক</option><option value="Emergency Leave">জরুরি</option></select><div class="grid-2"><input id="lv-start" type="date" class="inp" value="${td}" /><input id="lv-end" type="date" class="inp" value="${td}" /></div><textarea id="lv-reason" rows="3" class="inp" placeholder="কারণ লিখুন..."></textarea><button onclick="hubSubmitLeave()" class="btn btn-green bn">HR-এ পাঠান</button></div><div class="card-3d stack"><h2 class="bn" style="font-size:17px;font-weight:800;color:#061838">আবেদনের অবস্থা</h2><div>${list || '<div class="bn" style="font-size:13px;color:#64748B">কোনো আবেদন নেই।</div>'}</div></div>`;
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
    const r2 = await sb.from('member_leave_requests').insert({ member_id: mid, leave_type: t, start_date: s, end_date: e, reason: r, status: 'pending_hr' });
    if (!r2.error) ok = true; else err = err || r2.error.message;
  }
  if (!ok) return hbToast('ব্যর্থ: ' + err, 'error');
  hbToast('ছুটির আবেদন পাঠানো হয়েছে!', 'success'); loadHubBundle();
}

async function hubDeleteLeave(id) {
  if (!confirm('এই ছুটির আবেদনটি মুছে ফেলবেন?')) return;
  const mid = _HUB.data?.member?.id;
  const { error } = await sb.from('member_leave_requests').delete().eq('id', id).eq('member_id', mid);
  if (error) return hbToast('মুছতে ব্যর্থ: ' + error.message, 'error');
  hbToast('আবেদন মুছে ফেলা হয়েছে।', 'success'); loadHubBundle();
}

function renderInboxPanel() {
  const el = $('p-ib'); if (!el) return;
  const list = (_HUB.inbox || []).map(r => `<div class="mp-item"><div class="row-between"><b style="font-size:13px;color:#061838">${esc(r.subject || 'বার্তা')}</b><button onclick="hubDeleteInbox('${r.id}')" class="btn btn-danger bn" style="padding:2px 8px;font-size:10.5px">মুছুন</button></div><div class="bn" style="font-size:12.5px;color:#334155;margin-top:4px;white-space:pre-line">${esc(r.message || '')}</div>${r.ceo_reply ? `<div class="bn" style="font-size:12px;color:#006A4E;margin-top:6px;padding-top:6px;border-top:1px dashed #CBD5E1"><b>CEO উত্তর:</b> ${esc(r.ceo_reply)}</div>` : '<div class="bn" style="font-size:11px;color:#64748B;margin-top:4px">উত্তরের অপেক্ষায়...</div>'}</div>`).join('');
  el.innerHTML = `<div class="card-3d stack"><h2 class="bn" style="font-size:17px;font-weight:800;color:#061838">🔒 CEO কনফিডেনশিয়াল ইনবক্স</h2><div class="bn" style="font-size:11.5px;color:#475569">যেকোনো গোপন অভিযোগ বা পরামর্শ সরাসরি ফাউন্ডার ও CEO-কে পাঠান।</div><input id="ib-sub" class="inp bn" placeholder="বিষয় *" /><textarea id="ib-msg" rows="3" class="inp bn" placeholder="আপনার বার্তা লিখুন..."></textarea><button onclick="hubSendInbox()" class="btn btn-green bn">CEO-কে পাঠান</button></div><div class="card-3d stack"><h2 class="bn" style="font-size:17px;font-weight:800;color:#061838">পাঠানো বার্তাসমূহ</h2><div>${list || '<div class="bn" style="font-size:13px;color:#64748B">কোনো বার্তা নেই।</div>'}</div></div>`;
}

async function hubSendInbox() {
  const sv = getSavedMemberCreds(), mid = _HUB.data?.member?.id;
  const sub = ($('ib-sub').value || '').trim(), msg = ($('ib-msg').value || '').trim();
  if (!sub || !msg) return hbToast('বিষয় ও বার্তা লিখুন।', 'error');
  let ok = false, err = '';
  if (sv?.identifier && sv?.password) {
    const r1 = await sb.rpc('submit_ceo_inbox_message', { p_identifier: sv.identifier, p_password: sv.password, p_subject: sub, p_message: msg });
    if (!r1.error && r1.data?.success !== false) ok = true; else err = r1.data?.error || r1.error?.message || '';
  }
  if (!ok && mid) {
    const r2 = await sb.from('ceo_confidential_inbox').insert({ member_id: mid, subject: sub, message: msg });
    if (!r2.error) ok = true; else err = err || r2.error.message;
  }
  if (!ok) return hbToast('পাঠাতে ব্যর্থ: ' + err, 'error');
  hbToast('গোপন বার্তা CEO-র কাছে পাঠানো হয়েছে!', 'success'); loadHubBundle();
}

async function hubDeleteInbox(id) {
  if (!confirm('এই বার্তাটি মুছে ফেলবেন?')) return;
  const mid = _HUB.data?.member?.id;
  const { error } = await sb.from('ceo_confidential_inbox').delete().eq('id', id).eq('member_id', mid);
  if (error) return hbToast('মুছতে ব্যর্থ: ' + error.message, 'error');
  hbToast('বার্তা মুছে ফেলা হয়েছে।', 'success'); loadHubBundle();
}

function renderOverviewCountdown() {
  const slot = $('hmp-cd-slot'); if (!slot) return;
  const list = (_HUB.countdowns || []).filter(c => c.organization_key === 'HBAYEF').slice(0, 2);
  if (!list.length) { slot.innerHTML = ''; return; }
  slot.innerHTML = `<div class="card-3d stack"><div class="row-between"><b class="bn" style="font-size:15px;color:#061838">⏳ আসন্ন ইভেন্ট</b><span class="badge badge-blue">${hbBn(list.length)}টি</span></div>
    <div class="grid-2">${list.map(c => `<div class="hb-dark-keep" style="background:linear-gradient(135deg,#061838,#0D2B63);color:#FFF;border-radius:12px;padding:13px;border-top:3px solid #D4AF37">
      <div class="bn" style="font-size:14.5px;font-weight:800;color:#FFF">${esc(c.title)}</div>
      ${c.subtitle ? `<div class="bn" style="font-size:11.5px;color:#CBD5E1;margin-top:2px">${esc(c.subtitle)}</div>` : ''}
      <div style="font-size:12px;color:#F5DC7B;font-weight:700;margin-top:6px">📅 ${new Date(c.target_at).toLocaleDateString('bn-BD', { day:'numeric', month:'long', year:'numeric' })}</div>
    </div>`).join('')}</div></div>`;
}

function renderElectionPanel() {
  const el = $('p-el'); if (!el) return;
  const els = _HUB.elections || [], noms = _HUB.noms || [], recs = _HUB.receipts || [];
  const cards = els.map(e => {
    const cands = noms.filter(n => String(n.election_id) === String(e.id) && String(n.status || '').toLowerCase() === 'approved');
    const rec = recs.find(r => String(r.election_id) === String(e.id));
    const maxSel = Number(e.max_votes_per_voter || 1), picked = _HUB.picks[e.id] || [];
    const isVote = String(e.status || '').toLowerCase() === 'voting_open', isNom = String(e.status || '').toLowerCase() === 'nomination_open';
    return `<div class="card-3d stack">
      <div class="row-between">
        <div><h3 style="font-size:16px;font-weight:800;color:#006A4E">${esc(e.title || 'Election')}</h3><div class="bn" style="font-size:12px;color:#475569">স্ট্যাটাস: <b>${esc(e.status || '')}</b> • প্রার্থী: ${cands.length} জন</div></div>
        <a href="election.html" class="btn btn-ghost bn">নির্বাচন ডেস্ক</a>
      </div>
      ${rec ? `<div class="mp-item" style="background:#ECFDF5;border-color:#006A4E"><b style="color:#006A4E">✓ আপনি ইতিমধ্যেই ভোট দিয়েছেন</b> • Receipt: <b style="font-family:monospace">${esc(rec.receipt_code || '')}</b></div>`
        : (isVote ? (cands.length ? `<div>${cands.map(c => `<div onclick="hubPick('${e.id}','${c.id}',${maxSel})" class="mp-cand ${picked.includes(c.id) ? 'sel' : ''}"><div style="font-size:18px">${picked.includes(c.id) ? '☑️' : '⬜'}</div><div style="flex:1"><b>${esc(c.full_name)}</b> <span class="badge badge-blue" style="font-size:10px">${esc(c.target_position || '')}</span>${c.symbol_name ? `<div style="font-size:11.5px;color:#006A4E">প্রতীক: ${esc(c.symbol_name)}</div>` : ''}</div></div>`).join('')}<button onclick="hubVote('${e.id}')" class="btn btn-green bn" style="width:100%">🗳️ ভোট নিশ্চিত করুন (${picked.length}/${maxSel})</button></div>` : '<div class="bn" style="font-size:12.5px;color:#64748B">এখনো কোনো অনুমোদিত প্রার্থী নেই।</div>')
        : `<div class="bn" style="font-size:12.5px;color:#475569">${isNom ? 'নিচ থেকে এই নির্বাচনে মনোনয়ন জমা দিন।' : 'নির্বাচনের বিস্তারিত নির্বাচন ডেস্কে দেখুন।'}</div>`)}
    </div>`;
  }).join('');
  const opts = els.map(e => `<option value="${e.id}">${esc(e.title || 'Election')} (${esc(e.status || '')})</option>`).join('');
  el.innerHTML = (cards || '<div class="card-3d bn" style="text-align:center;color:#64748B">কোনো নির্বাচন পাওয়া যায়নি।</div>') +
    `<div class="card-3d stack"><h3 class="bn" style="font-size:16px;font-weight:800;color:#061838">📝 প্রোফাইল থেকে মনোনয়ন জমা দিন</h3>
      <div class="grid-2"><select id="nm-el" class="inp">${opts || '<option value="">নির্বাচন নেই</option>'}</select>
      <select id="nm-pos" class="inp"><option value="Central President">Central President</option><option value="Vice President">Vice President</option><option value="Board Administration, Discipline & Member Affairs Commissioner">Board Administration, Discipline &amp; Member Affairs Commissioner</option></select></div>
      <textarea id="nm-man" rows="2" class="inp bn" placeholder="ইশতেহার লিখুন..."></textarea>
      <button onclick="hubNom()" class="btn btn-royal bn">মনোনয়ন জমা দিন</button></div>`;
}

function hubPick(eid, cid, maxSel) {
  const a = _HUB.picks[eid] || [], i = a.indexOf(cid);
  if (i >= 0) a.splice(i, 1); else { if (a.length >= maxSel) return hbToast(`সর্বোচ্চ ${maxSel} জন নির্বাচন করা যাবে।`, 'error'); a.push(cid); }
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
  const sv = getSavedMemberCreds(), m = _HUB.data?.member || {}, ds = _HUB.data?.designations || [];
  const prim = ds.find(d => d.is_primary) || ds[0];
  const current_position = prim?.title_full || 'Board Member';
  const election_id = $('nm-el').value, target_position = $('nm-pos').value, manifesto = ($('nm-man').value || '').trim();
  if (!sv || !election_id || !manifesto) return hbToast('সব তথ্য পূরণ করুন।', 'error');
  let ok = false, err = '';
  const r1 = await sb.rpc('submit_profile_nomination', {
    p_identifier: sv.identifier, p_password: sv.password,
    p_data: { election_id, full_name: m.full_name_en || sv.identifier, current_position, target_position, manifesto }
  });
  if (!r1.error && r1.data?.success !== false) ok = true; else err = r1.data?.message || r1.error?.message || '';
  if (!ok) {
    const r2 = await sb.from('election_nominations').insert({
      election_id, member_id: m.id || null, member_code: m.member_code || null,
      email: m.email || null, full_name: m.full_name_en || sv.identifier,
      current_position, target_position, manifesto, status: 'pending'
    });
    if (!r2.error) ok = true; else err = err || r2.error.message;
  }
  if (!ok) return hbToast('ব্যর্থ: ' + err, 'error');
  hbToast('মনোনয়ন সফলভাবে জমা হয়েছে!', 'success'); loadHubBundle();
}
/* HBAYEF Member Hub — Executive 3D ID Card & Export (Block 4 of 6) */
function hbBuildIDCard(data, pfx) {
  const m = data.member || {}, ds = data.designations || [];
  const prim = ds.find(d => d.is_primary) || ds[0];
  const { main, wings } = hbResolveOrgs(ds, data.organizations);
  const logo = main?.logo_url || window.HB_ORG_MAP?.HBAYEF?.logo_url || './icon.svg';
  const wingBadges = wings.map(w => w.org_name).join(' • ');

  const front = `<div class="id-card-shell hb-dark-keep" style="font-family:'Plus Jakarta Sans',sans-serif;text-align:center">
    <div style="background:linear-gradient(135deg,#061838,#00388C 60%,#006A4E);padding:14px 12px 12px;border-bottom:3px solid #D4AF37;color:#FFF">
      <div style="display:flex;align-items:center;justify-content:center;gap:8px">
        <img src="${esc(logo)}" crossorigin="anonymous" style="width:42px;height:42px;border-radius:50%;background:#FFF;padding:3px;object-fit:contain;border:1.5px solid #D4AF37">
        <div style="text-align:left"><div style="font-size:13px;font-weight:800;letter-spacing:.4px">HBAYEF</div><div style="font-size:8.5px;color:#E2E8F0;line-height:1.25">Hridoy Barua Akash Youth &amp;<br>Education Foundation</div></div>
      </div>
    </div>
    <div style="flex:1;padding:14px 16px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;background:#FFF">
      <span style="background:#ECFDF5;color:#006A4E;border:1px solid #006A4E;padding:2px 12px;border-radius:99px;font-size:9.5px;font-weight:800;letter-spacing:.8px">OFFICIAL IDENTITY CARD</span>
      <div style="width:118px;height:138px;border-radius:12px;border:3px solid #061838;outline:2px solid #D4AF37;outline-offset:2px;overflow:hidden;background:#E2E8F0;margin:8px 0">
        <img src="${esc(m.photo_url || '')}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:cover;object-position:top center">
      </div>
      <div>
        <div style="font-size:17px;font-weight:800;color:#061838;line-height:1.2">${esc(m.full_name_en || '')}</div>
        <div style="font-size:11.5px;font-weight:700;color:#006A4E;margin-top:4px">${esc(prim?.title_full || 'Board Member')}</div>
        <div style="font-size:10px;color:#475569;margin-top:2px">${esc(prim?.organization || 'HBAYEF')}</div>
      </div>
      <div style="width:100%;background:#F8FAFC;border:1px solid #CBD5E1;border-radius:10px;padding:8px 10px;font-size:10.5px;color:#0F172A;display:grid;grid-template-columns:1fr 1fr;gap:5px;text-align:left">
        <div><span style="color:#64748B">ID Code:</span><br><b style="color:#00388C;font-family:monospace">${esc(m.member_code || '')}</b></div>
        <div><span style="color:#64748B">Blood Group:</span><br><b style="color:#D91E36">${esc(m.blood_group || '—')}</b></div>
        <div><span style="color:#64748B">Joining:</span><br><b>${esc(m.joining_date || '—')}</b></div>
        <div><span style="color:#64748B">District:</span><br><b>${esc(m.district || 'Bangladesh')}</b></div>
      </div>
    </div>
    <div style="background:#061838;color:#F5DC7B;padding:7px 10px;font-size:9px;font-weight:700;letter-spacing:.5px;border-top:2px solid #006A4E">${esc(wingBadges || 'Chattogram, Bangladesh • Verified Member')}</div>
  </div>`;

  const back = `<div class="id-card-shell hb-dark-keep" style="font-family:'Plus Jakarta Sans',sans-serif;text-align:center">
    <div style="background:#061838;color:#F5DC7B;padding:12px;font-size:11px;font-weight:800;letter-spacing:.9px;border-bottom:2.5px solid #D4AF37">VERIFICATION &amp; AUTHORITY</div>
    <div style="flex:1;padding:18px 16px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;background:#FFF;color:#0F172A">
      <div style="font-size:11px;color:#334155;line-height:1.55">This card is the official property of <b>Hridoy Barua Akash Youth &amp; Education Foundation (HBAYEF)</b>. Scan the QR code below to verify live membership status.</div>
      <div style="padding:10px;border:2px solid #061838;border-radius:12px;background:#FFF"><div id="${pfx}-qr"></div></div>
      <div style="font-size:10.5px;color:#475569;line-height:1.55">
        <div><b>ID:</b> ${esc(m.member_code || '')} • <b>Status:</b> <span style="color:#006A4E;font-weight:800">${esc(m.status || 'Active')}</span></div>
        <div><b>Email:</b> hridoybaruaakashyoutheducation@gmail.com</div>
        <div><b>HQ:</b> Chattogram, Bangladesh</div>
      </div>
      <div style="width:100%;border-top:1px dashed #CBD5E1;padding-top:10px;font-size:10px;color:#475569">
        <b style="color:#061838">Hridoy Barua Akash</b><br>Founder Chairman &amp; CEO, HBAYEF
      </div>
    </div>
    <div style="background:#006A4E;color:#FFF;padding:7px;font-size:9px;font-weight:700">If found, please return to HBAYEF Central Secretariat</div>
  </div>`;
  return { front, back };
}

function hbMountIDCard(data) {
  const m = data.member || {};
  const lc = hbBuildIDCard(data, 'lv'), ec = hbBuildIDCard(data, 'ex');
  $('live-f').innerHTML = lc.front; $('live-b').innerHTML = lc.back;
  $('exp-front').innerHTML = ec.front; $('exp-back').innerHTML = ec.back;
  const qrUrl = `${location.origin}${location.pathname}?card=${encodeURIComponent(m.member_code || '')}`;
  ['lv-qr', 'ex-qr'].forEach(id => {
    const q = $(id); if (q && typeof QRCode === 'function') { q.innerHTML = ''; new QRCode(q, { text: qrUrl, width: 108, height: 108, colorDark: '#061838', colorLight: '#FFFFFF' }); }
  });
}

window.hbDownloadID = async function (code, fmt = 'png') {
  if (typeof html2canvas !== 'function') return hbToast('ডাউনলোড ইঞ্জিন লোড হয়নি।', 'error');
  hbToast('আইডি কার্ড তৈরি হচ্ছে...');
  try {
    const f = await html2canvas($('exp-front').firstChild, { scale: 2.5, useCORS: true, allowTaint: true, backgroundColor: '#FFFFFF' });
    const b = await html2canvas($('exp-back').firstChild, { scale: 2.5, useCORS: true, allowTaint: true, backgroundColor: '#FFFFFF' });
    if (fmt === 'pdf' && window.jspdf?.jsPDF) {
      const pdf = new window.jspdf.jsPDF({ orientation: 'portrait', unit: 'mm', format: [64, 104] });
      pdf.addImage(f.toDataURL('image/png'), 'PNG', 0, 0, 64, 104);
      pdf.addPage([64, 104], 'portrait');
      pdf.addImage(b.toDataURL('image/png'), 'PNG', 0, 0, 64, 104);
      pdf.save(`HBAYEF_ID_${code}.pdf`);
    } else {
      const comb = document.createElement('canvas');
      comb.width = f.width + b.width + 40; comb.height = Math.max(f.height, b.height) + 40;
      const ctx = comb.getContext('2d'); ctx.fillStyle = '#EAF0F6'; ctx.fillRect(0, 0, comb.width, comb.height);
      ctx.drawImage(f, 15, 20); ctx.drawImage(b, f.width + 25, 20);
      const a = document.createElement('a'); a.download = `HBAYEF_ID_${code}.png`; a.href = comb.toDataURL('image/png', 1.0); a.click();
    }
    hbToast('আইডি কার্ড ডাউনলোড হয়েছে!', 'success');
  } catch (e) { hbToast('ডাউনলোড ব্যর্থ: ' + e.message, 'error'); }
};
/* HBAYEF Signature Pop-Out DP & Poster Studio v57 — Solid AI Cutout & Auto-Trim (Block 5 of 6) */
window._DP = {
  mode: 'poster', theme: 'navy', lang: 'en', desigIdx: 0,
  useCutout: true, showId: false, circleGuide: true,
  zoom: 1.0, offX: 0, offY: 0,
  origImg: null, cutImg: null, logo: null, wingLogo: null, busy: false
};

const _DP_THEMES = {
  navy:   { outer: '#F6F4EF', bg1: '#0C2D6B', bg2: '#041028', glow: 'rgba(37,99,235,0.34)', gold: '#D4AF37', goldL: '#F5DC7B', nameInk: '#061838', subInk: '#475569' },
  green:  { outer: '#F4F7F4', bg1: '#006A4E', bg2: '#02261C', glow: 'rgba(16,185,129,0.30)', gold: '#D4AF37', goldL: '#F5DC7B', nameInk: '#024634', subInk: '#475569' },
  maroon: { outer: '#F8F4F1', bg1: '#751123', bg2: '#2B040C', glow: 'rgba(220,38,38,0.28)',  gold: '#D4AF37', goldL: '#F5DC7B', nameInk: '#6E1020', subInk: '#57534E' }
};

function _dpLoadImg(src) {
  return new Promise(res => {
    if (!src) return res(null);
    const im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = () => res(im); im.onerror = () => res(null); im.src = src;
  });
}

function _dpHasAlpha(im) {
  try {
    const c = document.createElement('canvas'); c.width = 40; c.height = 40;
    const x = c.getContext('2d'); x.drawImage(im, 0, 0, 40, 40);
    const d = x.getImageData(0, 0, 40, 40).data;
    return d[3] < 25 || d[(39 * 4) + 3] < 25;
  } catch (_) { return false; }
}

function _dpTrimTransparent(src) {
  try {
    const w = src.naturalWidth || src.width, h = src.naturalHeight || src.height;
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d'); x.drawImage(src, 0, 0, w, h);
    const d = x.getImageData(0, 0, w, h).data;
    let minX = w, minY = h, maxX = 0, maxY = 0;
    for (let y = 0; y < h; y += 2) {
      for (let px = 0; px < w; px += 2) {
        if (d[(y * w + px) * 4 + 3] > 55) {
          if (px < minX) minX = px; if (px > maxX) maxX = px;
          if (y < minY) minY = y; if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX <= minX + 30 || maxY <= minY + 30) return src;
    const padX = Math.round((maxX - minX) * 0.03), padTop = Math.round((maxY - minY) * 0.015);
    const sx = Math.max(0, minX - padX), sy = Math.max(0, minY - padTop);
    const sw = Math.min(w - sx, (maxX - minX) + padX * 2), sh = Math.min(h - sy, (maxY - minY) + padTop);
    const out = document.createElement('canvas'); out.width = sw; out.height = sh;
    out.getContext('2d').drawImage(c, sx, sy, sw, sh, 0, 0, sw, sh);
    return out;
  } catch (_) { return src; }
}

function _dpLoadMP() {
  if (window.SelfieSegmentation) return Promise.resolve(true);
  if (window._dpMpP) return window._dpMpP;
  window._dpMpP = new Promise(res => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation/selfie_segmentation.js';
    s.crossOrigin = 'anonymous';
    s.onload = () => res(!!window.SelfieSegmentation);
    s.onerror = () => res(false);
    document.head.appendChild(s);
  });
  return window._dpMpP;
}

async function hmpRunCutout(im) {
  const st = $('dp-ai-st');
  if (!im) return;
  if (_dpHasAlpha(im)) {
    window._DP.cutImg = _dpTrimTransparent(im);
    if (st) st.textContent = '✓ ট্রান্সপারেন্ট PNG শনাক্ত হয়েছে (3D পপ-আউট প্রস্তুত)';
    hmpDrawDP(); return;
  }
  if (window._DP.busy) return;
  window._DP.busy = true;
  if (st) st.textContent = '⏳ শুধু ব্যাকগ্রাউন্ড সরিয়ে বডি সেট করা হচ্ছে...';
  try {
    const ok = await _dpLoadMP();
    if (!ok) throw new Error('AI মডিউল লোড হয়নি');
    const seg = window._dpSeg || new window.SelfieSegmentation({
      locateFile: f => `https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation/${f}`
    });
    if (!window._dpSeg) { seg.setOptions({ modelSelection: 0 }); window._dpSeg = seg; }
    const nw = im.naturalWidth || im.width || 900, nh = im.naturalHeight || im.height || 900;
    const w = Math.min(nw, 1200), h = Math.round(nh * (w / nw));
    const out = await new Promise((resolve, reject) => {
      const tm = setTimeout(() => reject(new Error('সময় বেশি লাগছে')), 15000);
      seg.onResults(res => {
        clearTimeout(tm);
        try {
          const mc = document.createElement('canvas'); mc.width = w; mc.height = h;
          const mx = mc.getContext('2d');
          mx.drawImage(res.segmentationMask, 0, 0, w, h);
          const id = mx.getImageData(0, 0, w, h), d = id.data;
          const useRed = d[3] > 240 && d[0] < 30;
          for (let i = 0; i < d.length; i += 4) {
            const v = useRed ? d[i] : d[i + 3];
            const a = v < 75 ? 0 : (v > 155 ? 255 : Math.round(((v - 75) / 80) * 255));
            d[i] = 255; d[i + 1] = 255; d[i + 2] = 255; d[i + 3] = a;
          }
          mx.putImageData(id, 0, 0);
          const fc = document.createElement('canvas'); fc.width = w; fc.height = h;
          const fx = fc.getContext('2d');
          fx.save(); fx.filter = 'blur(0.8px)'; fx.drawImage(mc, 0, 0, w, h); fx.restore();
          fx.globalCompositeOperation = 'source-in';
          fx.drawImage(im, 0, 0, w, h);
          resolve(_dpTrimTransparent(fc));
        } catch (err) { reject(err); }
      });
      seg.send({ image: im }).catch(reject);
    });
    window._DP.cutImg = out;
    if (st) st.textContent = '✓ ব্যাকগ্রাউন্ড সরানো হয়েছে — সম্পূর্ণ বডি ও 3D পপ-আউট প্রস্তুত!';
  } catch (_) {
    window._DP.cutImg = null;
    if (st) st.textContent = 'ℹ️ অরিজিনাল ছবি দেখানো হচ্ছে (চাইলে পরিষ্কার ছবি আপলোড দিন)';
  } finally {
    window._DP.busy = false;
    hmpDrawDP();
  }
}

window.hmpRenderDP = async function () {
  const slot = $('hmp-dp-slot'), m = _HUB.data?.member || {}, ds = _HUB.data?.designations || [];
  if (!slot) return;
  if (!$('hb-dp-canvas')) {
    const dOpts = (ds.length ? ds : [{ title_full: 'Board Member', organization: 'HBAYEF' }])
      .map((d, i) => `<option value="${i}">${esc(d.title_full)} (${esc(d.organization || 'HBAYEF')})</option>`).join('');
    slot.innerHTML = `<div class="stack">
      <div class="row-between">
        <div>
          <h2 class="bn" style="font-size:18px;font-weight:800;color:#061838">🎨 HBAYEF সিগনেচার DP ও পোস্টার স্টুডিও</h2>
          <div id="dp-ai-st" class="bn" style="font-size:12px;color:#006A4E;font-weight:700;margin-top:2px">ছবি প্রস্তুত করা হচ্ছে...</div>
        </div>
        <span class="badge badge-green">3D Pop-Out</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <button id="dp-m-poster" onclick="hmpSetDPMode('poster')" class="btn btn-green bn">🖼️ পপ-আউট ফ্রেম (1:1)</button>
        <button id="dp-m-dp" onclick="hmpSetDPMode('dp')" class="btn btn-ghost bn">⭕ সার্কেল DP (1:1)</button>
      </div>
      <canvas id="hb-dp-canvas" width="1080" height="1080" style="width:100%;max-width:360px;height:auto;border-radius:14px;border:1.5px solid #CBD5E1;display:block;margin:0 auto;box-shadow:0 10px 26px rgba(6,24,56,.14)"></canvas>
      <div class="grid-2">
        <div><label class="bn" style="font-size:11.5px;font-weight:700;color:#475569">নতুন ছবি আপলোড (অথবা PNG)</label><input id="dp-file" type="file" accept="image/*" class="inp" style="margin-top:3px" /></div>
        <div><label class="bn" style="font-size:11.5px;font-weight:700;color:#475569">ব্যাকগ্রাউন্ড থিম</label><select id="dp-theme" class="inp" style="margin-top:3px"><option value="navy">রয়্যাল নেভি ও গোল্ড</option><option value="green">এমারেল্ড গ্রিন ও গোল্ড</option><option value="maroon">ক্লাসিক মেরুন ও গোল্ড</option></select></div>
      </div>
      <div class="grid-2">
        <div><label class="bn" style="font-size:11.5px;font-weight:700;color:#475569">কোন পদবী দেখাবে</label><select id="dp-desig" class="inp" style="margin-top:3px">${dOpts}</select></div>
        <div><label class="bn" style="font-size:11.5px;font-weight:700;color:#475569">নামের ভাষা</label><select id="dp-lang" class="inp" style="margin-top:3px"><option value="en">English Name</option><option value="bn">বাংলা নাম</option></select></div>
      </div>
      <div class="grid-3">
        <div><label class="bn" style="font-size:11.5px;font-weight:700;color:#475569">জুম (সাইজ)</label><input id="dp-zoom" type="range" min="0.7" max="1.6" step="0.02" value="1.0" style="width:100%"></div>
        <div><label class="bn" style="font-size:11.5px;font-weight:700;color:#475569">ওপর-নিচ</label><input id="dp-offy" type="range" min="-200" max="200" step="4" value="0" style="width:100%"></div>
        <div><label class="bn" style="font-size:11.5px;font-weight:700;color:#475569">ডান-বাম</label><input id="dp-offx" type="range" min="-160" max="160" step="4" value="0" style="width:100%"></div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:7px;justify-content:center">
        <button id="dp-cut-btn" onclick="window._DP.useCutout=!window._DP.useCutout;hmpSyncDPBtns();hmpDrawDP()" class="btn btn-royal bn">✂️ AI কাটআউট: চালু</button>
        <button id="dp-id-btn" onclick="window._DP.showId=!window._DP.showId;hmpSyncDPBtns();hmpDrawDP()" class="btn btn-ghost bn">🆔 আইডি: বন্ধ</button>
        <button id="dp-cg-btn" onclick="window._DP.circleGuide=!window._DP.circleGuide;hmpSyncDPBtns();hmpDrawDP()" class="btn btn-ghost bn hidden">⭕ সার্কেল গাইড: চালু</button>
        <button onclick="hmpResetDP()" class="btn btn-ghost bn">↺ রিসেট</button>
        <button onclick="hmpDownloadDP()" class="btn btn-green bn" style="padding:10px 18px">⬇️ HD ডাউনলোড (PNG)</button>
      </div>
    </div>`;
    $('dp-theme').onchange = e => { window._DP.theme = e.target.value; hmpDrawDP(); };
    $('dp-desig').onchange = e => { window._DP.desigIdx = Number(e.target.value); hmpDrawDP(); };
    $('dp-lang').onchange = e => { window._DP.lang = e.target.value; hmpDrawDP(); };
    $('dp-zoom').oninput = e => { window._DP.zoom = Number(e.target.value); hmpDrawDP(); };
    $('dp-offy').oninput = e => { window._DP.offY = Number(e.target.value); hmpDrawDP(); };
    $('dp-offx').oninput = e => { window._DP.offX = Number(e.target.value); hmpDrawDP(); };
    $('dp-file').onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      const im = await _dpLoadImg(URL.createObjectURL(f));
      if (!im) return;
      window._DP.origImg = im; window._DP.cutImg = null;
      hmpResetDP(); hmpRunCutout(im);
    };
  }
  if (!window._DP.logo) {
    const { main, wings } = hbResolveOrgs(ds, _HUB.data?.organizations);
    const rawLg = main?.logo_url || window.HB_ORG_MAP?.HBAYEF?.logo_url || './icon.svg';
    const cln = window.hbStripWhiteBg ? await window.hbStripWhiteBg(rawLg, 228) : rawLg;
    window._DP.logo = await _dpLoadImg(cln);
    const wUrl = wings?.[0]?.logo_url;
    if (wUrl) {
      const wCln = window.hbStripWhiteBg ? await window.hbStripWhiteBg(wUrl, 228) : wUrl;
      window._DP.wingLogo = await _dpLoadImg(wCln);
    }
  }
  if (!window._DP.origImg && m.photo_url) {
    window._DP.origImg = await _dpLoadImg(m.photo_url);
    hmpDrawDP();
    if (window._DP.origImg) hmpRunCutout(window._DP.origImg);
  } else {
    hmpDrawDP();
  }
};
/* HBAYEF Signature Pop-Out DP & Poster Studio v57 — Full-Body Pop-Out Renderer (Block 6 of 6) */
function hmpResetDP() {
  window._DP.zoom = 1.0; window._DP.offX = 0; window._DP.offY = 0;
  if ($('dp-zoom')) $('dp-zoom').value = '1.0';
  if ($('dp-offy')) $('dp-offy').value = '0';
  if ($('dp-offx')) $('dp-offx').value = '0';
  hmpDrawDP();
}

function hmpSyncDPBtns() {
  const D = window._DP;
  if ($('dp-m-poster')) $('dp-m-poster').className = 'btn bn ' + (D.mode === 'poster' ? 'btn-green' : 'btn-ghost');
  if ($('dp-m-dp')) $('dp-m-dp').className = 'btn bn ' + (D.mode === 'dp' ? 'btn-green' : 'btn-ghost');
  if ($('dp-cut-btn')) {
    $('dp-cut-btn').textContent = D.useCutout ? '✂️ AI কাটআউট: চালু' : '🖼️ অরিজিনাল ছবি';
    $('dp-cut-btn').className = 'btn bn ' + (D.useCutout ? 'btn-royal' : 'btn-ghost');
  }
  if ($('dp-id-btn')) $('dp-id-btn').textContent = D.showId ? '🆔 আইডি: চালু' : '🆔 আইডি: বন্ধ';
  if ($('dp-cg-btn')) {
    $('dp-cg-btn').classList.toggle('hidden', D.mode !== 'dp');
    $('dp-cg-btn').textContent = D.circleGuide ? '⭕ সার্কেল গাইড: চালু' : '⭕ সার্কেল গাইড: বন্ধ';
  }
}

window.hmpSetDPMode = function (md) {
  window._DP.mode = md;
  hmpSyncDPBtns(); hmpDrawDP();
};

function _dpFit(ctx, text, maxW, maxSz, minSz, weight, fam) {
  let sz = maxSz;
  while (sz > minSz) {
    ctx.font = `${weight} ${sz}px ${fam}`;
    if (ctx.measureText(text).width <= maxW) break;
    sz -= 2;
  }
  ctx.font = `${weight} ${sz}px ${fam}`;
  return sz;
}

function _dpDrawCleanLogo(ctx, img, cx, cy, sz) {
  ctx.save();
  const rg = ctx.createRadialGradient(cx, cy, 4, cx, cy, sz * 0.72);
  rg.addColorStop(0, 'rgba(255,255,255,0.92)');
  rg.addColorStop(0.65, 'rgba(255,255,255,0.45)');
  rg.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = rg;
  ctx.beginPath(); ctx.arc(cx, cy, sz * 0.72, 0, Math.PI * 2); ctx.fill();
  ctx.drawImage(img, cx - sz / 2, cy - sz / 2, sz, sz);
  ctx.restore();
}

function _dpDrawLogoPair(ctx, W, y, P, D) {
  const sz = D.mode === 'dp' ? 62 : 70;
  ctx.save();
  if (D.logo && D.wingLogo) {
    _dpDrawCleanLogo(ctx, D.logo, W / 2 - 58, y, sz);
    ctx.strokeStyle = P.gold; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(W / 2, y - 30); ctx.lineTo(W / 2, y + 30); ctx.stroke();
    _dpDrawCleanLogo(ctx, D.wingLogo, W / 2 + 58, y, sz);
  } else if (D.logo) {
    _dpDrawCleanLogo(ctx, D.logo, W / 2 - 72, y, sz);
    ctx.strokeStyle = P.gold; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(W / 2 - 20, y - 26); ctx.lineTo(W / 2 - 20, y + 26); ctx.stroke();
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillStyle = P.goldL; ctx.font = '800 22px "Plus Jakarta Sans",sans-serif';
    ctx.fillText('HBAYEF', W / 2 - 4, y - 9);
    ctx.fillStyle = 'rgba(255,255,255,0.88)'; ctx.font = '700 13.5px "Plus Jakarta Sans",sans-serif';
    ctx.fillText('FOUNDATION', W / 2 - 4, y + 13);
  }
  ctx.restore();
}

function hmpDrawDP(forExport = false) {
  const c = $('hb-dp-canvas'); if (!c) return;
  const D = window._DP, P = _DP_THEMES[D.theme] || _DP_THEMES.navy;
  const W = 1080, H = 1080;
  if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
  const ctx = c.getContext('2d');
  const m = _HUB.data?.member || {}, ds = _HUB.data?.designations || [];
  const chosen = ds[D.desigIdx] || ds.find(x => x.is_primary) || ds[0];
  const desigTxt = (chosen?.title_full || 'Board Member').toUpperCase();
  const isBn = D.lang === 'bn' && !!m.full_name_bn;
  const nameTxt = isBn ? m.full_name_bn : (m.full_name_en || 'HBAYEF Member').toUpperCase();
  const fam = isBn ? '"Hind Siliguri","Plus Jakarta Sans",sans-serif' : '"Plus Jakarta Sans","Hind Siliguri",sans-serif';
  const hasCut = !!(D.useCutout && D.cutImg);
  const subj = hasCut ? D.cutImg : D.origImg;

  ctx.clearRect(0, 0, W, H);

  if (D.mode === 'poster') {
    // 1. Clean warm pearl-cream outer canvas (generous breathing margins)
    ctx.fillStyle = P.outer; ctx.fillRect(0, 0, W, H);

    // 2. Centered HBAYEF studio backdrop panel (head rises cleanly ABOVE by=195)
    const bx = 128, by = 195, bw = 824, bh = 695;
    ctx.save();
    ctx.shadowColor = 'rgba(6,24,56,0.22)'; ctx.shadowBlur = 32; ctx.shadowOffsetY = 10;
    const bg = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
    bg.addColorStop(0, P.bg1); bg.addColorStop(1, P.bg2);
    ctx.fillStyle = bg; ctx.fillRect(bx, by, bw, bh);
    ctx.restore();

    // Subtle studio spotlight + institutional sheen inside backdrop
    ctx.save();
    ctx.beginPath(); ctx.rect(bx, by, bw, bh); ctx.clip();
    const rad = ctx.createRadialGradient(W / 2, by + 220, 40, W / 2, by + 260, 440);
    rad.addColorStop(0, P.glow); rad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rad; ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = 'rgba(245,220,123,0.05)';
    ctx.beginPath(); ctx.moveTo(bx + bw - 210, by); ctx.lineTo(bx + bw - 100, by); ctx.lineTo(bx + 150, by + bh); ctx.lineTo(bx + 40, by + bh); ctx.closePath(); ctx.fill();
    // Subtle gold top corner accents (HBAYEF signature)
    ctx.strokeStyle = P.gold; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(bx + 18, by + 54); ctx.lineTo(bx + 18, by + 18); ctx.lineTo(bx + 54, by + 18); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(bx + bw - 54, by + 18); ctx.lineTo(bx + bw - 18, by + 18); ctx.lineTo(bx + bw - 18, by + 54); ctx.stroke();
    ctx.restore();

    // 3. Full Upper-Body 3D Pop-Out (Contain-fit so ZERO body/arms get cropped!)
    if (subj) {
      ctx.save();
      ctx.beginPath();
      if (hasCut) {
        ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, by + 140);
        ctx.lineTo(bx + bw + 14, by + 140); ctx.lineTo(bx + bw + 14, by + bh);
        ctx.lineTo(bx - 14, by + bh); ctx.lineTo(bx - 14, by + 140); ctx.lineTo(0, by + 140);
      } else {
        ctx.rect(bx, by, bw, bh);
      }
      ctx.closePath(); ctx.clip();
      const sw = subj.naturalWidth || subj.width, sh = subj.naturalHeight || subj.height;
      const maxH = hasCut ? 830 : bh, maxW = hasCut ? bw * 0.98 : bw;
      const sc = (hasCut ? Math.min(maxW / sw, maxH / sh) : Math.max(maxW / sw, maxH / sh)) * D.zoom;
      const dw = sw * sc, dh = sh * sc;
      const dx = (W - dw) / 2 + D.offX;
      const dy = hasCut ? (by + bh - dh) + D.offY : by + D.offY;
      if (hasCut) { ctx.shadowColor = 'rgba(0,0,0,0.34)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 6; }
      ctx.drawImage(subj, dx, dy, dw, dh);
      ctx.restore();
    }

    // 4. Soft bottom dissolve into pearl-cream outer canvas (no harsh dark cutoff!)
    const fade = ctx.createLinearGradient(0, by + bh - 165, 0, by + bh + 10);
    fade.addColorStop(0, 'rgba(246,244,239,0)');
    fade.addColorStop(0.55, 'rgba(246,244,239,0.58)');
    fade.addColorStop(0.86, P.outer);
    fade.addColorStop(1, P.outer);
    ctx.fillStyle = fade;
    ctx.fillRect(bx - 24, by + bh - 165, bw + 48, 178);

    // 5. Transparent Dual Logo Lockup + Crisp Designation + Big Editorial Name
    _dpDrawLogoPair(ctx, W, 720, P, D);

    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    _dpFit(ctx, desigTxt, bw - 36, 40, 20, '900', fam);
    ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(4,16,40,0.92)';
    ctx.strokeText(desigTxt, W / 2, 792);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(desigTxt, W / 2, 792);

    _dpFit(ctx, nameTxt, W - 130, isBn ? 76 : 74, 34, '900', fam);
    ctx.lineWidth = 10; ctx.strokeStyle = P.outer;
    ctx.strokeText(nameTxt, W / 2, 874);
    ctx.fillStyle = P.nameInk;
    ctx.fillText(nameTxt, W / 2, 874);

    // Thin gold accent + clean foundation line
    ctx.fillStyle = P.gold; ctx.fillRect(W / 2 - 48, 926, 96, 3);
    const foot = `HRIDOY BARUA AKASH YOUTH & EDUCATION FOUNDATION${D.showId && m.member_code ? '  •  ' + m.member_code : ''}`;
    _dpFit(ctx, foot, W - 150, 20, 13, '700', '"Plus Jakarta Sans",sans-serif');
    ctx.fillStyle = P.subInk;
    ctx.fillText(foot, W / 2, 958);

  } else {
    // 1:1 FACEBOOK CIRCLE-SAFE PROFILE DP (Full upper body, never over-zoomed!)
    const bg = ctx.createRadialGradient(W / 2, H * 0.36, 50, W / 2, H / 2, 620);
    bg.addColorStop(0, P.bg1); bg.addColorStop(1, P.bg2);
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    const rad = ctx.createRadialGradient(W / 2, H * 0.34, 30, W / 2, H * 0.38, 420);
    rad.addColorStop(0, P.glow); rad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rad; ctx.fillRect(0, 0, W, H);

    if (subj) {
      ctx.save();
      const sw = subj.naturalWidth || subj.width, sh = subj.naturalHeight || subj.height;
      const sc = Math.min((W * 0.78) / sw, (H * 0.80) / sh) * D.zoom;
      const dw = sw * sc, dh = sh * sc;
      const dx = (W - dw) / 2 + D.offX, dy = (H * 0.88 - dh) + D.offY;
      ctx.shadowColor = 'rgba(0,0,0,0.42)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 6;
      ctx.drawImage(subj, dx, dy, dw, dh);
      ctx.restore();
    }

    const fd = ctx.createLinearGradient(0, H - 360, 0, H);
    fd.addColorStop(0, 'rgba(4,16,40,0)'); fd.addColorStop(0.45, 'rgba(4,16,40,0.82)'); fd.addColorStop(1, P.bg2);
    ctx.fillStyle = fd; ctx.fillRect(0, H - 360, W, 360);

    ctx.strokeStyle = P.gold; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(W / 2, H / 2, 514, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(245,220,123,0.42)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(W / 2, H / 2, 498, 0, Math.PI * 2); ctx.stroke();

    _dpDrawLogoPair(ctx, W, 760, P, D);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    _dpFit(ctx, nameTxt, 640, isBn ? 56 : 52, 28, '900', fam);
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 10;
    ctx.fillText(nameTxt, W / 2, 846);
    ctx.shadowBlur = 0;

    const subD = `${desigTxt}${D.showId && m.member_code ? ' • ' + m.member_code : ''}`;
    _dpFit(ctx, subD, 500, 26, 15, '700', fam);
    ctx.fillStyle = P.goldL;
    ctx.fillText(subD, W / 2, 906);

    if (!forExport && D.circleGuide) {
      ctx.save(); ctx.setLineDash([14, 10]); ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(W / 2, H / 2, 536, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
  }
}

window.hmpDownloadDP = function () {
  const c = $('hb-dp-canvas'), m = _HUB.data?.member || {}, D = window._DP;
  if (!c) return;
  try {
    hmpDrawDP(true);
    const a = document.createElement('a');
    a.download = `HBAYEF_${D.mode === 'dp' ? 'DP' : 'PopOut'}_${m.member_code || 'Member'}.png`;
    a.href = c.toDataURL('image/png', 1.0); a.click();
    hmpDrawDP(false);
    hbToast('HD ছবি ডাউনলোড হয়েছে!', 'success');
  } catch (_) {
    hmpDrawDP(false);
    hbToast('নিরাপত্তার কারণে ছবিটি একবার গ্যালারি থেকে আপলোড করে ডাউনলোড দিন।', 'error');
  }
};
