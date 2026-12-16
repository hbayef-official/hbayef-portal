/* HBAYEF Master Admin — Points Sheet, 150-Pt Level System, 85/15 Award Calculator & 5.00 GPA Marksheet */
let P_PERIOD = new Date().toISOString().slice(0, 7);
let P_DATA = {};
let P_SEARCH = '';

function calcGpa5(pct) {
  const p = Number(pct) || 0;
  if (p >= 90) return { grade: 'A+', gpa: '5.00', color: '#6DD400' };
  if (p >= 80) return { grade: 'A',  gpa: '4.00', color: '#A6F456' };
  if (p >= 70) return { grade: 'A-', gpa: '3.50', color: '#38BDF8' };
  if (p >= 60) return { grade: 'B',  gpa: '3.00', color: '#FACC15' };
  if (p >= 55) return { grade: 'C',  gpa: '2.00', color: '#FB923C' };
  if (p >= 50) return { grade: 'D',  gpa: '0.50', color: '#F87171' };
  return { grade: 'F', gpa: '0.00', color: '#EF4444' };
}

function calcLevel150(totalPts) {
  const pts = Math.max(0, Number(totalPts) || 0);
  const level = Math.floor(pts / 150) + 1;
  const rem = pts % 150;
  const pct = Math.round((rem / 150) * 100);
  const titles = ['Rising Star', 'Active Contributor', 'Dedicated Leader', 'Senior Performer', 'Elite Executive', 'Supreme Pillar'];
  const badge = titles[Math.min(level - 1, titles.length - 1)];
  return { level, rem, pct, badge };
}

function getMemberPrimaryDes(mid) {
  const list = A_DES[mid] || [];
  const prim = list.find(d => d.is_primary) || list[0];
  return prim ? `${prim.title_full} (${prim.organization})` : 'Board Member — HBAYEF';
}

function getLocalPtsKey(period) {
  return 'hbayef_points_' + period;
}

async function loadPeriodPoints(period) {
  P_PERIOD = period || P_PERIOD;
  P_DATA = {};
  try {
    const localRaw = localStorage.getItem(getLocalPtsKey(P_PERIOD));
    if (localRaw) P_DATA = JSON.parse(localRaw) || {};
  } catch (_) {}

  try {
    const { data, error } = await sb.from('member_points').select('*').eq('period_key', P_PERIOD);
    if (!error && Array.isArray(data)) {
      data.forEach(r => {
        P_DATA[r.member_id] = {
          legacy_pts: Number(r.legacy_pts) || 0,
          activity_pts: Number(r.activity_pts) || 0,
          event_pts: Number(r.event_pts) || 0,
          bonus_pts: Number(r.bonus_pts) || 0,
          exam_pct: r.exam_pct !== null && r.exam_pct !== undefined ? Number(r.exam_pct) : null,
          votes: Number(r.votes) || 0
        };
      });
      localStorage.setItem(getLocalPtsKey(P_PERIOD), JSON.stringify(P_DATA));
    }
  } catch (_) {}
}

function getRowComputed(m) {
  const r = P_DATA[m.id] || { legacy_pts: 0, activity_pts: 0, event_pts: 0, bonus_pts: 0, exam_pct: null, votes: 0 };
  const totalPts = (Number(r.legacy_pts) || 0) + (Number(r.activity_pts) || 0) + (Number(r.event_pts) || 0) + (Number(r.bonus_pts) || 0);
  const lvl = calcLevel150(totalPts);
  const autoPct = totalPts > 0 ? Math.min(100, Math.round(((totalPts % 150 === 0 ? 150 : totalPts % 150) / 150) * 100)) : 0;
  const effPct = r.exam_pct !== null && r.exam_pct !== '' ? Number(r.exam_pct) : autoPct;
  const gpaInfo = calcGpa5(effPct);
  return { ...r, totalPts, lvl, effPct, gpaInfo };
}

async function mountPointsSheet() {
  const host = $('ap-pts');
  if (!host) return;
  host.innerHTML = `<div class="card-3d bn" style="text-align:center;color:#A6F456">📊 পয়েন্ট শিট ও ৫.০০ GPA ডেটা লোড হচ্ছে...</div>`;
  await loadPeriodPoints(P_PERIOD);
  renderPointsSheetUI();
}

function renderPointsSheetUI() {
  const host = $('ap-pts');
  if (!host) return;

  const activeMems = A_MEMS.filter(m => m.status !== 'Former');
  const computedList = activeMems.map(m => ({ m, c: getRowComputed(m) }));

  const maxOrgPts = Math.max(1, ...computedList.map(x => x.c.totalPts));
  const totalVotesAll = computedList.reduce((acc, x) => acc + (Number(x.c.votes) || 0), 0);

  computedList.forEach(item => {
    const orgShare = (item.c.totalPts / maxOrgPts) * 85;
    const voteShare = totalVotesAll > 0 ? ((Number(item.c.votes) || 0) / totalVotesAll) * 15 : 0;
    item.c.awardScore = Number((orgShare + voteShare).toFixed(2));
  });

  computedList.sort((a, b) => b.c.awardScore - a.c.awardScore || b.c.totalPts - a.c.totalPts);

  const q = P_SEARCH.toLowerCase();
  const filtered = computedList.filter(({ m }) =>
    !q || [m.full_name_en, m.full_name_bn, m.member_code, m.district].some(v => (v || '').toLowerCase().includes(q))
  );

  const topPerformer = computedList[0];
  const avgPts = computedList.length ? Math.round(computedList.reduce((s, x) => s + x.c.totalPts, 0) / computedList.length) : 0;

  host.innerHTML = `
    <div class="grid-3">
      <div class="stat-card">
        <div style="font-size:11px;color:#CBD5E1">ACTIVE BOARD MEMBERS</div>
        <div class="stat-num">${computedList.length}</div>
        <div class="bn" style="font-size:11px;color:#A6F456;margin-top:3px">প্রতি ১৫০ পয়েন্ট = ১ লেভেল</div>
      </div>
      <div class="stat-card">
        <div style="font-size:11px;color:#CBD5E1">TOP AWARD SCORE (85% + 15%)</div>
        <div class="stat-num" style="color:#F5DC7B">${topPerformer ? esc(topPerformer.m.full_name_en.split(' ')[0]) : 'N/A'} (${topPerformer ? topPerformer.c.awardScore : 0})</div>
        <div class="bn" style="font-size:11px;color:#CBD5E1;margin-top:3px">সর্বোচ্চ পয়েন্ট: ${maxOrgPts === 1 && (!topPerformer || topPerformer.c.totalPts === 0) ? 0 : maxOrgPts}</div>
      </div>
      <div class="stat-card">
        <div style="font-size:11px;color:#CBD5E1">AVERAGE MEMBER POINTS</div>
        <div class="stat-num">${avgPts}</div>
        <div class="bn" style="font-size:11px;color:#93C5FD;margin-top:3px">৫.০০ GPA স্কেল (৫০% = ০.৫০, ৯০%+ = ৫.০০)</div>
      </div>
    </div>

    <div class="card-3d stack">
      <div class="row-between" style="flex-wrap:wrap;gap:10px">
        <div>
          <h2 class="bn" style="font-size:18px;font-weight:800;color:#6DD400">📊 পয়েন্ট শিট, লেভেল ও ৫.০০ GPA মার্কশিট ইঞ্জিন</h2>
          <p class="bn" style="font-size:12px;color:#CBD5E1">ফর্মুলা: <b>৮৫%</b> সাংগঠনিক পয়েন্ট (সর্বোচ্চ অর্জনকারীর সাপেক্ষে) + <b>১৫%</b> বোর্ড মেম্বার ভোট • GPA স্কেল: <b>৫.০০</b></p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
          <select id="pts-period-sel" onchange="changePtsPeriod(this.value)" class="inp" style="width:175px">
            <option value="2026-ANNUAL" ${P_PERIOD === '2026-ANNUAL' ? 'selected' : ''}>🏆 Annual 2026 Final</option>
            <option value="2026-12" ${P_PERIOD === '2026-12' ? 'selected' : ''}>📅 December 2026</option>
            <option value="2027-01" ${P_PERIOD === '2027-01' ? 'selected' : ''}>📅 January 2027</option>
            <option value="2027-02" ${P_PERIOD === '2027-02' ? 'selected' : ''}>📅 February 2027</option>
            <option value="2027-03" ${P_PERIOD === '2027-03' ? 'selected' : ''}>📅 March 2027</option>
            <option value="2027-04" ${P_PERIOD === '2027-04' ? 'selected' : ''}>📅 April 2027</option>
          </select>
          <input value="${esc(P_SEARCH)}" oninput="P_SEARCH=this.value;renderPointsSheetUI()" placeholder="Search member..." class="inp" style="width:180px" />
          <button onclick="saveAllPeriodPoints()" class="btn btn-green bn">💾 সব পয়েন্ট সেভ করুন</button>
        </div>
      </div>

      <div style="overflow-x:auto;border-radius:12px;border:1px solid rgba(109,212,0,.3)">
        <table class="pts-tbl">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Member &amp; ID</th>
              <th>Legacy 2026</th>
              <th>Activity</th>
              <th>Event/Quiz</th>
              <th>Bonus</th>
              <th>Total Pts</th>
              <th>Level (150/Lvl)</th>
              <th>Score %</th>
              <th>5.00 GPA</th>
              <th>Votes</th>
              <th>85/15 Score</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.length ? filtered.map(({ m, c }, idx) => `
              <tr>
                <td><span class="badge ${idx === 0 ? 'el-gold' : 'badge-blue'}">#${idx + 1}</span></td>
                <td>
                  <div style="display:flex;align-items:center;gap:8px;min-width:170px">
                    <img src="${esc(m.photo_url)}" style="width:34px;height:40px;border-radius:7px;object-fit:contain;background:#041026;border:1px solid #4FA300">
                    <div>
                      <div style="font-weight:700;font-size:12.5px">${esc(m.full_name_en)}</div>
                      <div style="font-size:10.5px;color:#A6F456;font-family:monospace">${esc(m.member_code || 'NO-ID')}</div>
                    </div>
                  </div>
                </td>
                <td><input type="number" class="pts-inp" value="${c.legacy_pts}" onchange="updateMemberPtField('${m.id}','legacy_pts',this.value)"></td>
                <td><input type="number" class="pts-inp" value="${c.activity_pts}" onchange="updateMemberPtField('${m.id}','activity_pts',this.value)"></td>
                <td><input type="number" class="pts-inp" value="${c.event_pts}" onchange="updateMemberPtField('${m.id}','event_pts',this.value)"></td>
                <td><input type="number" class="pts-inp" value="${c.bonus_pts}" onchange="updateMemberPtField('${m.id}','bonus_pts',this.value)"></td>
                <td><b style="font-size:14px;color:#6DD400">${c.totalPts}</b></td>
                <td style="min-width:115px">
                  <div style="font-weight:800;color:#F5DC7B;font-size:12px">Level ${c.lvl.level}</div>
                  <div style="height:5px;background:#041026;border-radius:99px;overflow:hidden;margin:3px 0"><div style="width:${c.lvl.pct}%;height:100%;background:#6DD400"></div></div>
                  <div style="font-size:10px;color:#94A3B8">${c.lvl.rem}/150 pts</div>
                </td>
                <td><input type="number" min="0" max="100" step="0.5" class="pts-inp" style="width:66px" placeholder="Auto" value="${c.exam_pct !== null ? c.exam_pct : ''}" onchange="updateMemberPtField('${m.id}','exam_pct',this.value)"></td>
                <td>
                  <span style="font-weight:800;font-size:13px;color:${c.gpaInfo.color}">${c.gpaInfo.gpa}</span>
                  <span class="badge badge-green" style="font-size:10px;margin-left:3px">${c.gpaInfo.grade}</span>
                </td>
                <td><input type="number" min="0" class="pts-inp" style="width:62px" value="${c.votes}" onchange="updateMemberPtField('${m.id}','votes',this.value)"></td>
                <td><b style="color:#F5DC7B;font-size:13px">${c.awardScore}</b><span style="font-size:10px;color:#94A3B8">/100</span></td>
                <td>
                  <div style="display:flex;gap:5px">
                    <button onclick="openGpaMarksheet('${m.id}', ${c.awardScore}, ${idx + 1})" class="btn btn-royal" style="padding:5px 9px;font-size:11px;white-space:nowrap">🎓 Marksheet</button>
                  </div>
                </td>
              </tr>
            `).join('') : '<tr><td colspan="13" class="bn" style="text-align:center;padding:18px;color:#94A3B8">কোনো মেম্বার পাওয়া যায়নি।</td></tr>'}
          </tbody>
        </table>
      </div>

      <details style="padding:10px 12px;border-radius:10px;background:rgba(3,12,28,.75);border:1px solid rgba(148,163,184,.25)">
        <summary class="bn" style="cursor:pointer;font-size:12px;color:#A6F456;font-weight:700">🛠️ Supabase ক্লাউড সিঙ্ক SQL (যদি member_points টেবিল তৈরি করা না থাকে)</summary>
        <pre style="margin-top:8px;font-size:11px;color:#CBD5E1;overflow-x:auto;background:#020817;padding:10px;border-radius:8px">CREATE TABLE IF NOT EXISTS public.member_points (
  period_key text NOT NULL,
  member_id uuid NOT NULL REFERENCES public.members(id) ON DELETE CASCADE,
  legacy_pts numeric DEFAULT 0,
  activity_pts numeric DEFAULT 0,
  event_pts numeric DEFAULT 0,
  bonus_pts numeric DEFAULT 0,
  exam_pct numeric,
  votes integer DEFAULT 0,
  updated_at timestamptz DEFAULT now(),
  PRIMARY KEY (period_key, member_id)
);
ALTER TABLE public.member_points ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read points" ON public.member_points FOR SELECT USING (true);
CREATE POLICY "Admin write points" ON public.member_points FOR ALL USING (public.is_master_admin());</pre>
      </details>
    </div>
    <div id="el-doc-modal" class="modal-backdrop hidden"></div>
  `;
}
async function changePtsPeriod(val) {
  await mountPointsSheet();
  P_PERIOD = val;
  await loadPeriodPoints(P_PERIOD);
  renderPointsSheetUI();
}

function updateMemberPtField(mid, field, rawVal) {
  if (!P_DATA[mid]) P_DATA[mid] = { legacy_pts: 0, activity_pts: 0, event_pts: 0, bonus_pts: 0, exam_pct: null, votes: 0 };
  if (field === 'exam_pct') {
    P_DATA[mid].exam_pct = rawVal === '' ? null : Math.max(0, Math.min(100, Number(rawVal)));
  } else {
    P_DATA[mid][field] = Number(rawVal) || 0;
  }
  localStorage.setItem(getLocalPtsKey(P_PERIOD), JSON.stringify(P_DATA));
  renderPointsSheetUI();
}

async function saveAllPeriodPoints() {
  localStorage.setItem(getLocalPtsKey(P_PERIOD), JSON.stringify(P_DATA));
  const rows = Object.entries(P_DATA).map(([member_id, v]) => ({
    period_key: P_PERIOD,
    member_id,
    legacy_pts: Number(v.legacy_pts) || 0,
    activity_pts: Number(v.activity_pts) || 0,
    event_pts: Number(v.event_pts) || 0,
    bonus_pts: Number(v.bonus_pts) || 0,
    exam_pct: v.exam_pct !== null && v.exam_pct !== '' ? Number(v.exam_pct) : null,
    votes: Number(v.votes) || 0,
    updated_at: new Date().toISOString()
  }));
  if (!rows.length) return hbToast('সেভ করার মতো কোনো পরিবর্তন নেই।');
  const { error } = await sb.from('member_points').upsert(rows, { onConflict: 'period_key,member_id' });
  if (error) {
    hbToast('লোকাল স্টোরেজে সেভ হয়েছে (Supabase টেবিল SQL রান করলে ক্লাউডেও সিঙ্ক হবে)।', 'success');
  } else {
    await hbLogActivity('Master Admin', 'CEO', 'master_admin', 'POINTS', 'SAVE_POINTS', `Updated ${rows.length} records for ${P_PERIOD}`);
    hbToast(`সফলভাবে ${rows.length} জন মেম্বারের পয়েন্ট সেভ হয়েছে!`, 'success');
  }
}

function openGpaMarksheet(mid, awardScore, rank) {
  const m = A_MEMS.find(x => x.id === mid);
  if (!m) return;
  const c = getRowComputed(m);
  const hbayefLogo = (A_ORGLIST.find(o => o.org_key === 'HBAYEF') || {}).logo_url || '';
  const certSigs = (A_VAULT_SIGS || []).filter(s => s.category === 'certificate').slice(0, 3);
  const verifyId = `HBAYEF-MS-${P_PERIOD.replace(/[^A-Z0-9]/gi, '')}-${(m.member_code || m.id.slice(0, 6)).toUpperCase()}`;

  const modal = $('el-doc-modal');
  modal.innerHTML = `
    <div class="el-modal-shell card-3d stack" style="max-width:820px;width:100%;margin:auto;background:#071B3E">
      <div class="row-between no-print">
        <b class="bn" style="color:#6DD400;font-size:15px">🎓 অফিশিয়াল ৫.০০ GPA একাডেমিক ও সাংগঠনিক মার্কশিট</b>
        <div style="display:flex;gap:8px">
          <button onclick="downloadMarksheetPng('${esc(m.member_code || m.full_name_en)}')" class="btn btn-green">⬇️ Download PNG</button>
          <button onclick="window.print()" class="btn btn-royal">🖨️ Print A4</button>
          <button onclick="$('el-doc-modal').classList.add('hidden')" class="btn btn-danger">✕</button>
        </div>
      </div>

      <div id="el-print-area" style="background:#ffffff;color:#041026;padding:26px 30px;border-radius:12px;border:4px double #00388C;position:relative;font-family:'Plus Jakarta Sans','Hind Siliguri',sans-serif">
        <div style="border:2px solid #D4AF37;padding:20px;border-radius:8px">
          <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:2px solid #00388C;padding-bottom:12px;margin-bottom:14px">
            <div style="display:flex;align-items:center;gap:12px">
              ${hbayefLogo ? `<img src="${esc(hbayefLogo)}" crossorigin="anonymous" style="width:58px;height:58px;object-fit:contain">` : ''}
              <div>
                <div style="font-size:18px;font-weight:800;color:#00388C;letter-spacing:.3px">HRIDOY BARUA AKASH YOUTH &amp; EDUCATION FOUNDATION</div>
                <div style="font-size:12px;font-weight:700;color:#4FA300">HBAYEF CENTRAL EVALUATION &amp; MERIT BOARD • OFFICIAL TRANSCRIPT</div>
              </div>
            </div>
            <div style="text-align:right;font-size:11px">
              <div style="font-weight:800;color:#00388C">Serial: ${esc(verifyId)}</div>
              <div>Session: <b>${esc(P_PERIOD)}</b></div>
              <div>Date: ${new Date().toLocaleDateString('en-GB')}</div>
            </div>
          </div>

          <div style="text-align:center;margin-bottom:14px">
            <span style="background:#00388C;color:#fff;padding:5px 18px;border-radius:99px;font-size:13px;font-weight:800;letter-spacing:.5px">PERFORMANCE &amp; 5.00 GPA MARKSHEET</span>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;background:#F8FAFC;border:1px solid #CBD5E1;border-radius:10px;padding:12px 15px;margin-bottom:14px">
            <div style="font-size:12.5px;line-height:1.65">
              <div>Name (English): <b>${esc(m.full_name_en)}</b></div>
              <div class="bn">নাম (বাংলা): <b>${esc(m.full_name_bn)}</b></div>
              <div>Member ID: <b style="color:#00388C;font-family:monospace">${esc(m.member_code || 'N/A')}</b> &nbsp;|&nbsp; District: <b>${esc(m.district)}</b></div>
              <div>Designation: <b>${esc(getMemberPrimaryDes(m.id))}</b></div>
            </div>
            <img src="${esc(m.photo_url)}" crossorigin="anonymous" style="width:72px;height:86px;border-radius:8px;border:2px solid #00388C;object-fit:contain;background:#fff">
          </div>

          <table style="width:100%;border-collapse:collapse;font-size:12.5px;margin-bottom:14px">
            <thead>
              <tr style="background:#00388C;color:#fff">
                <th style="padding:8px;text-align:left;border:1px solid #00388C">Evaluation Component</th>
                <th style="padding:8px;text-align:center;border:1px solid #00388C">Obtained Score</th>
                <th style="padding:8px;text-align:left;border:1px solid #00388C">Remarks</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style="padding:7px 8px;border:1px solid #CBD5E1">Legacy / Base Carry-Forward Points</td><td style="padding:7px 8px;border:1px solid #CBD5E1;text-align:center;font-weight:700">${c.legacy_pts}</td><td style="padding:7px 8px;border:1px solid #CBD5E1">Verified Ledger</td></tr>
              <tr><td style="padding:7px 8px;border:1px solid #CBD5E1">Organizational Activity &amp; Discipline</td><td style="padding:7px 8px;border:1px solid #CBD5E1;text-align:center;font-weight:700">${c.activity_pts}</td><td style="padding:7px 8px;border:1px solid #CBD5E1">Board Participation</td></tr>
              <tr><td style="padding:7px 8px;border:1px solid #CBD5E1">Events, Quiz &amp; Olympiad Execution</td><td style="padding:7px 8px;border:1px solid #CBD5E1;text-align:center;font-weight:700">${c.event_pts}</td><td style="padding:7px 8px;border:1px solid #CBD5E1">Event Performance</td></tr>
              <tr><td style="padding:7px 8px;border:1px solid #CBD5E1">Leadership &amp; Special Bonus Points</td><td style="padding:7px 8px;border:1px solid #CBD5E1;text-align:center;font-weight:700">${c.bonus_pts}</td><td style="padding:7px 8px;border:1px solid #CBD5E1">Authority Evaluation</td></tr>
              <tr style="background:#EFF6FF;font-weight:800">
                <td style="padding:8px;border:1px solid #00388C;color:#00388C">TOTAL ORGANIZATIONAL POINTS &amp; LEVEL</td>
                <td style="padding:8px;border:1px solid #00388C;text-align:center;color:#00388C;font-size:14px">${c.totalPts} Pts (Level ${c.lvl.level})</td>
                <td style="padding:8px;border:1px solid #00388C;color:#4FA300">${esc(c.lvl.badge)} • Rank #${rank}</td>
              </tr>
            </tbody>
          </table>

          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center;margin-bottom:14px">
            <div style="padding:8px;border-radius:8px;background:#041026;color:#fff"><div style="font-size:10px;color:#94A3B8">PERCENTAGE</div><div style="font-size:17px;font-weight:800;color:#A6F456">${c.effPct}%</div></div>
            <div style="padding:8px;border-radius:8px;background:#00388C;color:#fff"><div style="font-size:10px;color:#CBD5E1">LETTER GRADE</div><div style="font-size:17px;font-weight:800;color:#F5DC7B">${c.gpaInfo.grade}</div></div>
            <div style="padding:8px;border-radius:8px;background:#4FA300;color:#fff"><div style="font-size:10px;color:#ECFCCB">GPA (OUT OF 5.00)</div><div style="font-size:17px;font-weight:800">${c.gpaInfo.gpa}</div></div>
            <div style="padding:8px;border-radius:8px;background:#1E293B;color:#fff"><div style="font-size:10px;color:#CBD5E1">85/15 AWARD INDEX</div><div style="font-size:17px;font-weight:800;color:#F5DC7B">${awardScore}</div></div>
          </div>

          <div style="font-size:10px;color:#475569;text-align:center;background:#F1F5F9;padding:6px;border-radius:6px;margin-bottom:22px">
            <b>5.00 GPA Grading Scale:</b> 90–100% = A+ (5.00) | 80–89% = A (4.00) | 70–79% = A- (3.50) | 60–69% = B (3.00) | 55–59% = C (2.00) | 50–54% = D (0.50) | Below 50% = F (0.00)
          </div>

          <div style="display:grid;grid-template-columns:repeat(${Math.max(1, certSigs.length)},1fr);gap:14px;text-align:center;padding-top:8px">
            ${certSigs.length ? certSigs.map(s => `
              <div>
                <div style="height:44px;display:flex;align-items:flex-end;justify-content:center">
                  ${s.signature_url ? `<img src="${esc(s.signature_url)}" crossorigin="anonymous" style="max-height:42px;object-fit:contain">` : ''}
                </div>
                <div style="border-top:1.5px solid #041026;padding-top:4px;font-size:11px">
                  <b>${esc(s.signer_name || 'Authorized Signatory')}</b>
                  <div style="color:#475569;font-size:10px">${esc(s.signer_title || s.slot_label)}</div>
                </div>
              </div>
            `).join('') : `
              <div>
                <div style="height:44px;display:flex;align-items:flex-end;justify-content:center">
                  ${A_SIG.signature_url ? `<img src="${esc(A_SIG.signature_url)}" crossorigin="anonymous" style="max-height:42px;object-fit:contain">` : ''}
                </div>
                <div style="border-top:1.5px solid #041026;padding-top:4px;font-size:11px">
                  <b>Hridoy Barua Akash</b>
                  <div style="color:#475569;font-size:10px">Founder Chairman &amp; CEO, HBAYEF</div>
                </div>
              </div>
            `}
          </div>
        </div>
      </div>
    </div>
  `;
  modal.classList.remove('hidden');
}

async function downloadMarksheetPng(tag) {
  const area = $('el-print-area');
  if (!area || typeof html2canvas !== 'function') return hbToast('PNG জেনারেটর লোড হচ্ছে, একটু পর চেষ্টা করুন।', 'error');
  try {
    hbToast('HD মার্কশিট তৈরি হচ্ছে...');
    const canvas = await html2canvas(area, { scale: 2, useCORS: true, allowTaint: true, backgroundColor: '#ffffff' });
    const link = document.createElement('a');
    link.download = `HBAYEF_Marksheet_${String(tag).replace(/\s+/g, '_')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    hbToast('মার্কশিট PNG ডাউনলোড সম্পন্ন!', 'success');
  } catch (err) {
    hbToast('ডাউনলোড সমস্যা: ' + err.message, 'error');
  }
}
