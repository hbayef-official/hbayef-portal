/* HBAYEF Foundation OS — Member Hub v3 (3-Rank Points, Supreme Exemption, Own Birthday Card, Open Elections) */
window._HUB = {
  data: null, isSupreme: false, myPoints: null, lbRow: null,
  monthly: [], legacy: [], docs: [], leaves: [], inbox: [], elections: [], noms: [], receipts: [], picks: {}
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

function _hubRunYear() { const y = new Date().getFullYear(); return y >= 2027 ? y : 2027; }

async function loadHubBundle() {
  const sv = getSavedMemberCreds(), m = _HUB.data?.member || {}, mid = m.id, code = m.member_code || '';
  const runYr = _hubRunYear(), realYr = new Date().getFullYear(), realMo = new Date().getMonth() + 1;
  const targetMo = realYr === runYr ? realMo : 1;

  _HUB.isSupreme = m.is_supreme_authority === true;
  _HUB.myPoints = null; _HUB.lbRow = null;
  _HUB.monthly = []; _HUB.legacy = []; _HUB.docs = []; _HUB.leaves = []; _HUB.inbox = [];
  _HUB.elections = []; _HUB.noms = []; _HUB.receipts = [];

  // Silent Auto-Cleanup of expired leaves & 7-day-old inbox
  try { sb.rpc('cleanup_expired_hr_records').catch(() => {}); } catch (_) {}

  // Check Supreme Authority flag directly (never displays any VIP/VVIP label)
  if (mid) {
    try {
      const { data: mf } = await sb.from('members').select('is_supreme_authority').eq('id', mid).maybeSingle();
      if (mf && mf.is_supreme_authority === true) _HUB.isSupreme = true;
    } catch (_) {}
  }

  // 1. Member Hub Bundle RPC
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

  // 2. Public Elections Bundle (ensures ALL created elections appear immediately)
  try {
    const { data: pubEl } = await sb.rpc('get_public_elections_bundle');
    if (pubEl && pubEl.success !== false) {
      _HUB.elections = Array.isArray(pubEl.elections) ? pubEl.elections : [];
      _HUB.noms = Array.isArray(pubEl.nominations) ? pubEl.nominations : [];
    }
  } catch (_) {}
  if (!_HUB.elections.length) {
    try {
      const { data } = await sb.from('elections').select('*').order('created_at', { ascending: false });
      if (Array.isArray(data)) _HUB.elections = data;
    } catch (_) {}
  }

  // 3. Points Leaderboard (3-tier ranks, only for non-Supreme members)
  if (!_HUB.isSupreme) {
    try {
      const { data: lb } = await sb.rpc('get_points_leaderboard', { p_year: runYr, p_month: targetMo });
      if (Array.isArray(lb)) {
        _HUB.lbRow = lb.find(r => (mid && String(r.member_id) === String(mid)) || (code && String(r.member_code || '').toUpperCase() === code.toUpperCase())) || null;
      }
    } catch (_) {}
  }

  // 4. Direct table fallbacks
  if (mid) {
    const jobs = [];
    if (!_HUB.isSupreme && !_HUB.monthly.length) jobs.push(sb.from('member_monthly_points').select('*').eq('member_id', mid).order('point_year', { ascending: false }).order('point_month', { ascending: false }).then(r => { if (r.data?.length) _HUB.monthly = r.data; }));
    if (!_HUB.isSupreme && !_HUB.legacy.length) jobs.push(sb.from('member_points_legacy').select('*').eq('member_id', mid).then(r => { if (r.data?.length) _HUB.legacy = r.data; }));
    if (!_HUB.docs.length) jobs.push(sb.from('official_documents').select('*').eq('recipient_member_id', mid).eq('is_archived_deleted', false).order('created_at', { ascending: false }).then(r => { if (r.data?.length) _HUB.docs = r.data; }));
    if (!_HUB.leaves.length) jobs.push(sb.from('member_leave_requests').select('*').eq('member_id', mid).order('created_at', { ascending: false }).then(r => { if (r.data?.length) _HUB.leaves = r.data; }));
    if (!_HUB.inbox.length) jobs.push(sb.from('ceo_confidential_inbox').select('*').eq('member_id', mid).order('created_at', { ascending: false }).then(r => { if (r.data?.length) _HUB.inbox = r.data; }));
    await Promise.allSettled(jobs);
  }

  renderOwnBirthdayCard();
  renderHubStatsBar();
  renderPointsPanel();
  renderDocsPanel();
  renderLeavePanel();
  renderInboxPanel();
  renderElectionPanel();
}

function renderOwnBirthdayCard() {
  const m = _HUB.data?.member || {}, statsBox = $('ov-stats');
  let bdayHost = $('hb-my-bday-banner');
  const todayMD = new Date().toISOString().slice(5, 10);
  const isMyBday = !!(m.dob && String(m.dob).slice(5, 10) === todayMD);

  if (!isMyBday) { if (bdayHost) bdayHost.remove(); return; }
  if (!bdayHost && statsBox) {
    bdayHost = document.createElement('div');
    bdayHost.id = 'hb-my-bday-banner';
    bdayHost.style.marginTop = '12px';
    statsBox.parentNode.insertBefore(bdayHost, statsBox);
  }
  if (!bdayHost) return;
  bdayHost.innerHTML = `
    <div style="padding:14px 16px;border-radius:14px;background:linear-gradient(125deg,#061838 0%,#00388C 65%,#2E6B00 100%);border:1.5px solid #6DD400;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px">
      <div>
        <span class="badge badge-green">🎂 HAPPY BIRTHDAY</span>
        <div class="bn" style="font-size:15.5px;font-weight:800;color:#FFF;margin-top:4px">শুভ জন্মদিন, ${esc(m.full_name_bn || m.full_name_en)}!</div>
        <div class="bn" style="font-size:12px;color:#E2E8F0">HBAYEF পরিবারের পক্ষ থেকে আপনার জন্য বিশেষ ডিজিটাল জন্মদিন কার্ড প্রস্তুত আছে।</div>
      </div>
      <button onclick="hubDownloadMyBirthdayCard()" class="btn btn-green bn">🎁 আমার জন্মদিন কার্ড ডাউনলোড</button>
    </div>`;
}

window.hubDownloadMyBirthdayCard = async function () {
  const m = _HUB.data?.member || {};
  if (typeof html2canvas !== 'function') return hbToast('ডাউনলোড ইঞ্জিন প্রস্তুত নয়।', 'error');
  const logo = window.HB_ORG_MAP?.HBAYEF?.logo_url || '';
  const ds = _HUB.data?.designations || [];
  const prim = ds.find(d => d.is_primary) || ds[0];
  const desig = prim ? `${prim.title_full} • ${prim.organization}` : 'HBAYEF Family';
  const wrap = document.createElement('div');
  wrap.style.cssText = 'position:fixed;left:-9999px;top:0';
  wrap.innerHTML = `<div id="hb-self-bday" style="width:540px;height:675px;background:linear-gradient(155deg,#FFFFFF 0%,#F1F5FB 58%,#E8F5E9 100%);border:8px solid #061838;box-sizing:border-box;padding:24px;display:flex;flex-direction:column;justify-content:space-between;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif;color:#061838;position:relative">
    <div style="position:absolute;top:0;left:0;right:0;height:6px;background:linear-gradient(90deg,#00388C,#4FA300,#C8A24A)"></div>
    <div style="display:flex;justify-content:space-between;align-items:center">
      <div style="display:flex;align-items:center;gap:10px">${logo ? `<img src="${esc(logo)}" crossorigin="anonymous" style="width:44px;height:44px;object-fit:contain">` : ''}<div><div style="font-size:13px;font-weight:800;color:#061838">HBAYEF</div><div style="font-size:9.5px;color:#475569">Hridoy Barua Akash Youth &amp; Education Foundation</div></div></div>
      <span style="background:#00388C;color:#FFF;padding:4px 10px;border-radius:99px;font-size:9.5px;font-weight:800">${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
    </div>
    <div style="text-align:center">
      <div style="font-size:11px;font-weight:800;letter-spacing:1.4px;color:#4FA300">WARMEST BIRTHDAY WISHES</div>
      <div class="bn" style="font-size:32px;font-weight:900;color:#061838;margin-top:2px">শুভ জন্মদিন!</div>
      <div style="width:162px;height:186px;margin:14px auto;border-radius:16px;border:3px solid #00388C;outline:2px solid #C8A24A;outline-offset:3px;overflow:hidden;background:#071A3E"><img src="${esc(m.photo_url || '')}" crossorigin="anonymous" style="width:100%;height:100%;object-fit:cover;object-position:top center"></div>
      <div style="font-size:22px;font-weight:900;color:#061838">${esc(m.full_name_en || '')}</div>
      <div class="bn" style="font-size:16px;font-weight:700;color:#4FA300">${esc(m.full_name_bn || '')}</div>
      <div style="display:inline-block;margin-top:6px;padding:4px 12px;background:#061838;color:#FFF;border-radius:6px;font-size:10.5px;font-weight:700">${esc(desig)}</div>
    </div>
    <div class="bn" style="background:#FFFFFF;border-left:4px solid #4FA300;border-radius:8px;padding:10px 14px;font-size:12px;color:#334155;text-align:center;line-height:1.55">HBAYEF পরিবারের পক্ষ থেকে আপনার জন্মদিনে জানাই আন্তরিক শুভেচ্ছা ও ভালোবাসা। আপনার আগামীর প্রতিটি দিন হোক আনন্দময় ও সাফল্যমণ্ডিত।</div>
    <div style="text-align:center;font-size:9.5px;color:#64748B;border-top:1px solid #CBD5E1;padding-top:8px">Official Birthday Edition • Hridoy Barua Akash Youth &amp; Education Foundation</div>
  </div>`;
  document.body.appendChild(wrap);
  try {
    hbToast('জন্মদিন কার্ড তৈরি হচ্ছে...');
    const c = await html2canvas(wrap.firstChild, { scale: 2, useCORS: true, allowTaint: true, backgroundColor: '#FFFFFF' });
    const a = document.createElement('a');
    a.download = `HBAYEF_Birthday_${(m.full_name_en || 'Member').replace(/\s+/g, '_')}.png`;
    a.href = c.toDataURL('image/png', 1.0);
    a.click();
    hbToast('জন্মদিন কার্ড ডাউনলোড হয়েছে!', 'success');
  } catch (e) { hbToast('ডাউনলোড ব্যর্থ: ' + e.message, 'error'); }
  finally { wrap.remove(); }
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
  const monthlyGpa = hubGPA(monthlyPts, 500);
  const yearlyGpa = yearlyPts > 0 ? hubGPA(yearlyPts, Math.max(1, runYrRows.length) * 500) : { gpa: '0.00', grade: 'F' };

  return {
    runYr, monthLabel: _HM[monthNum - 1] || `মাস ${monthNum}`,
    monthlyPts, monthlyGpa, monthlyRank: lb.monthly_rank || '—',
    yearlyPts, yearlyGpa, yearlyRank: lb.yearly_rank || '—',
    legacyPts, totalPts, totalRank: lb.total_rank || '—',
    level, rem, pct, runYrRows
  };
}

function renderHubStatsBar() {
  const box = $('ov-stats'), ptTab = $('t-pt'), ptPanel = $('p-pt');
  if (_HUB.isSupreme) {
    if (box) { box.innerHTML = ''; box.classList.add('hidden'); }
    if (ptTab) ptTab.classList.add('hidden');
    if (ptPanel) ptPanel.classList.add('hidden');
    return;
  }
  if (box) box.classList.remove('hidden');
  if (ptTab) ptTab.classList.remove('hidden');
  if (!box) return;
  const t = hubMetrics();
  box.innerHTML = `
    <div class="mp-stat"><small>রানিং মাসিক (${t.monthLabel} ${t.runYr})</small><strong style="color:#6DD400">${t.monthlyPts} / 500</strong><small style="margin-top:3px">GPA: ${t.monthlyGpa.gpa} (${t.monthlyGpa.grade}) • র‍্যাংক: <b>#${t.monthlyRank}</b></small></div>
    <div class="mp-stat"><small>রানিং বার্ষিক (${t.runYr})</small><strong>${t.yearlyPts} PTS</strong><small style="margin-top:3px">GPA: ${t.yearlyGpa.gpa} (${t.yearlyGpa.grade}) • র‍্যাংক: <b>#${t.yearlyRank}</b></small></div>
    <div class="mp-stat"><small>টোটাল পয়েন্ট (সর্বমোট)</small><strong style="color:#A6F456">${t.totalPts} PTS</strong><small style="margin-top:3px">লেগ্যাসি: ${t.legacyPts} • র‍্যাংক: <b>#${t.totalRank}</b></small></div>
    <div class="mp-stat"><small>কারেন্ট লেভেল (১৫০/লেভেল)</small><strong>Level ${t.level}</strong><div class="mp-prog"><i style="width:${t.pct}%"></i></div><small style="margin-top:3px">পরবর্তী: +${t.rem} PTS</small></div>`;
}

function renderPointsPanel() {
  const el = $('p-pt'); if (!el || _HUB.isSupreme) return;
  const t = hubMetrics();
  const rows = (t.runYrRows || []).map(r => {
    const pts = Number(r.points ?? r.monthly_points ?? 0), g = hubGPA(pts, 500);
    const mn = _HM[Number(r.point_month ?? r.month ?? 1) - 1] || r.point_month || '';
    return `<tr><td><b>${mn} ${t.runYr}</b></td><td style="color:#6DD400;font-weight:800">${pts} / 500</td><td><b>${g.gpa}</b> (${g.grade})</td><td>${esc(r.remarks || r.note || '—')}</td></tr>`;
  }).join('');
  const leg = (_HUB.legacy || []).map(l => `<div class="mp-item row-between"><span class="bn"><b>${l.legacy_year} লেগ্যাসি (টোটালে যুক্ত):</b> ${esc(l.note || '')}</span><b style="color:#6DD400">${l.legacy_points} PTS</b></div>`).join('');
  el.innerHTML = `<div class="row-between"><h2 class="bn" style="font-size:19px;font-weight:800;color:#6DD400">⭐ ${t.runYr} মাসিক পয়েন্ট ও ৩-র‍্যাংক</h2><button onclick="loadHubBundle()" class="btn btn-ghost bn">রিফ্রেশ</button></div>
    <div class="mp-stats" style="margin-top:0"><div class="mp-stat"><small>মাসিক র‍্যাংক</small><strong style="color:#6DD400">#${t.monthlyRank}</strong></div><div class="mp-stat"><small>বার্ষিক র‍্যাংক (${t.runYr})</small><strong>#${t.yearlyRank}</strong></div><div class="mp-stat"><small>টোটাল র‍্যাংক</small><strong style="color:#A6F456">#${t.totalRank}</strong></div></div>
    <div style="overflow-x:auto"><table class="mp-tbl"><thead><tr><th>মাস (${t.runYr})</th><th>পয়েন্ট (০–৫০০)</th><th>GPA</th><th>মন্তব্য</th></tr></thead><tbody>${rows || `<tr><td colspan="4" class="bn" style="text-align:center;color:#94A3B8">${t.runYr} সালের এখনো কোনো মাসিক পয়েন্ট যুক্ত হয়নি।</td></tr>`}</tbody></table></div>${leg}`;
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
    return `<div class="mp-item"><div class="row-between"><b style="font-size:13px">${esc(r.leave_type || 'Leave')} (${esc(r.start_date)}→${esc(r.end_date)})</b><div style="display:flex;gap:5px;align-items:center"><span class="mp-pill" style="background:${st.bg}">${st.l}</span><button onclick="hubDeleteLeave('${r.id}')" class="btn btn-danger bn" style="padding:2px 8px;font-size:10.5px">মুছুন</button></div></div><div class="bn" style="font-size:12.5px;color:#CBD5E1;margin-top:4px">${esc(r.reason || '')}</div>${r.hr_note ? `<div class="bn" style="font-size:11.5px;color:#93C5FD;margin-top:3px"><b>HR:</b> ${esc(r.hr_note)}</div>` : ''}${r.ceo_note ? `<div class="bn" style="font-size:11.5px;color:#6DD400;margin-top:3px"><b>CEO:</b> ${esc(r.ceo_note)}</div>` : ''}</div>`;
  }).join('');
  el.innerHTML = `<div class="card-3d stack"><h2 class="bn" style="font-size:18px;font-weight:800;color:#6DD400">📅 ছুটির আবেদন</h2><div class="bn" style="font-size:11.5px;color:#94A3B8">ছুটির মেয়াদ শেষ হলে আবেদনটি অটোমেটিক মুছে যাবে।</div><select id="lv-type" class="inp"><option value="Exam / Academic Leave">পরীক্ষা / একাডেমিক</option><option value="Medical Leave">অসুস্থতা</option><option value="Personal / Family Leave">ব্যক্তিগত / পারিবারিক</option><option value="Emergency Leave">জরুরি</option></select><div class="grid-2"><input id="lv-start" type="date" class="inp" value="${td}" /><input id="lv-end" type="date" class="inp" value="${td}" /></div><textarea id="lv-reason" rows="3" class="inp" placeholder="কারণ লিখুন..."></textarea><button onclick="hubSubmitLeave()" class="btn btn-green bn">HR-এ পাঠান</button></div><div class="card-3d stack"><h2 class="bn" style="font-size:18px;font-weight:800;color:#6DD400">আবেদনের অবস্থা</h2><div>${list || '<div class="bn" style="font-size:13px;color:#94A3B8">কোনো আবেদন নেই।</div>'}</div></div>`;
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

window.hubDeleteLeave = async function (id) {
  if (!confirm('এই ছুটির আবেদনটি মুছে ফেলবেন?')) return;
  const { error } = await sb.from('member_leave_requests').delete().eq('id', id);
  if (error) return hbToast('মুছতে ব্যর্থ: ' + error.message, 'error');
  hbToast('আবেদন মুছে ফেলা হয়েছে।', 'success'); loadHubBundle();
};

function renderInboxPanel() {
  const el = $('p-ib'); if (!el) return;
  const list = (_HUB.inbox || []).map(m => `<div class="mp-item"><div class="row-between"><b style="font-size:13px;color:#A6F456">[${esc(m.category || '')}] ${esc(m.subject || '')}</b><button onclick="hubDeleteInbox('${m.id}')" class="btn btn-danger bn" style="padding:2px 8px;font-size:10.5px">মুছুন</button></div><div class="bn" style="font-size:12.5px;color:#E2E8F0;margin-top:4px">${esc(m.message || '')}</div>${m.ceo_reply ? `<div class="bn" style="margin-top:6px;padding:8px;border-radius:8px;background:rgba(79,163,0,0.2);border:1px solid #6DD400;font-size:12px"><b>CEO উত্তর:</b> ${esc(m.ceo_reply)}</div>` : ''}</div>`).join('');
  el.innerHTML = `<div class="card-3d stack"><h2 class="bn" style="font-size:18px;font-weight:800;color:#6DD400">🔒 CEO গোপন ইনবক্স</h2><div class="bn" style="font-size:11.5px;color:#94A3B8">অভিযোগ/বার্তা ৭ দিন পর অটোমেটিক ডিলিট হয়ে যাবে।</div><select id="ib-cat" class="inp"><option value="Suggestion">পরামর্শ</option><option value="Complaint">অভিযোগ</option><option value="Personal Matter">ব্যক্তিগত</option></select><input id="ib-sub" class="inp" placeholder="শিরোনাম *" /><textarea id="ib-msg" rows="3" class="inp" placeholder="গোপন বার্তা..."></textarea><button onclick="hubSendInbox()" class="btn btn-green bn">CEO-কে পাঠান</button></div><div class="card-3d stack"><h2 class="bn" style="font-size:18px;font-weight:800;color:#6DD400">বার্তা ও উত্তর</h2><div>${list || '<div class="bn" style="font-size:13px;color:#94A3B8">কোনো বার্তা নেই।</div>'}</div></div>`;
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

window.hubDeleteInbox = async function (id) {
  if (!confirm('এই বার্তাটি মুছে ফেলবেন?')) return;
  const { error } = await sb.from('ceo_confidential_inbox').delete().eq('id', id);
  if (error) return hbToast('মুছতে ব্যর্থ: ' + error.message, 'error');
  hbToast('বার্তা মুছে ফেলা হয়েছে।', 'success'); loadHubBundle();
};

function renderElectionPanel() {
  const el = $('p-el'); if (!el) return;
  const els = _HUB.elections || [], recMap = {};
  (_HUB.receipts || []).forEach(r => { if (r.election_id) recMap[r.election_id] = r; });

  const cards = els.map(e => {
    const eid = e.id, maxSel = Number(e.max_votes || 3), rec = recMap[eid] || null;
    const cands = (_HUB.noms || []).filter(n => String(n.election_id) === String(eid));
    const picked = _HUB.picks[eid] || [], canVote = ['voting_open', 'active', 'open'].includes(String(e.status || '').toLowerCase());
    const cHtml = cands.map(c => {
      const sel = picked.includes(c.id);
      return `<div class="mp-cand ${sel ? 'sel' : ''}" onclick="${canVote ? `hubPick('${eid}','${c.id}',${maxSel})` : ''}">${canVote ? `<input type="checkbox" ${sel ? 'checked' : ''} style="pointer-events:none" />` : ''}<div><b>${esc(c.full_name || 'Candidate')}</b><div style="font-size:11px;color:#A6F456">${esc(c.target_position || 'Central Leadership')}${c.symbol_name ? ' • প্রতীক: ' + esc(c.symbol_name) : ''}</div></div></div>`;
    }).join('');
    return `<div class="card-3d stack"><div class="row-between"><div><h3 style="font-size:16px;font-weight:800;color:#6DD400">${esc(e.title || 'HBAYEF Election')}</h3><div style="font-size:11.5px;color:#CBD5E1">স্ট্যাটাস: <b>${esc(e.status || 'active')}</b> • প্রার্থী: ${cands.length} জন</div></div><a href="election.html" class="btn btn-ghost bn">নির্বাচন ডেস্ক</a></div>${rec ? `<div class="mp-item" style="border-color:#6DD400"><b class="bn" style="color:#6DD400">ভোট গৃহীত!</b> Receipt: <b>${esc(rec.receipt_code || rec)}</b></div>` : (cands.length ? `${cHtml}${canVote ? `<button onclick="hubVote('${eid}')" class="btn btn-green bn">গোপন ভোট দিন (${picked.length}/${maxSel})</button>` : ''}` : '<div class="bn" style="font-size:12px;color:#94A3B8">নিচ থেকে এই নির্বাচনে মনোনয়ন জমা দিন।</div>')}</div>`;
  }).join('');

  const opts = els.map(e => `<option value="${e.id}">${esc(e.title || 'Election')} (${esc(e.status || '')})</option>`).join('');
  el.innerHTML = (cards || '<div class="card-3d bn" style="text-align:center;color:#94A3B8">কোনো নির্বাচন পাওয়া যায়নি।</div>') + `<div class="card-3d stack"><h3 class="bn" style="font-size:16px;font-weight:800;color:#6DD400">📝 প্রোফাইল থেকে মনোনয়ন জমা দিন</h3><div class="grid-2"><select id="nm-el" class="inp">${opts || '<option value="">নির্বাচন নেই</option>'}</select><select id="nm-pos" class="inp"><option value="Central President">Central President</option><option value="Vice President">Vice President</option><option value="Board Administration, Discipline & Member Affairs Commissioner">Board Administration, Discipline &amp; Member Affairs Commissioner</option></select></div><textarea id="nm-man" rows="2" class="inp bn" placeholder="ইশতেহার লিখুন..."></textarea><button onclick="hubNom()" class="btn btn-royal bn">মনোনয়ন জমা দিন</button></div>`;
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
  const sv = getSavedMemberCreds(), m = _HUB.data?.member || {};
  const election_id = $('nm-el').value, target_position = $('nm-pos').value, manifesto = ($('nm-man').value || '').trim();
  if (!sv || !election_id || !manifesto) return hbToast('সব তথ্য পূরণ করুন।', 'error');
  let ok = false, err = '';
  const r1 = await sb.rpc('submit_profile_nomination', { p_identifier: sv.identifier, p_password: sv.password, p_data: { election_id, full_name: m.full_name_en, target_position, manifesto } });
  if (!r1.error && r1.data?.success !== false) ok = true; else err = r1.data?.message || r1.error?.message || '';
  if (!ok) {
    const r2 = await sb.from('election_nominations').insert({ election_id, member_id: m.id || null, member_code: m.member_code || null, email: m.email || null, full_name: m.full_name_en || sv.identifier, target_position, manifesto, status: 'pending' });
    if (!r2.error) ok = true; else err = err || r2.error.message;
  }
  if (!ok) return hbToast('ব্যর্থ: ' + err, 'error');
  hbToast('মনোনয়ন জমা হয়েছে!', 'success'); loadHubBundle();
}
