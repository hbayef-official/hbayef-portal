/* HBAYEF Points OS v75 — Percentage Engine, Google Sheet View, Multi-Year Marksheet & PDF (Block 1 of 4) */
window._PT = window._PT || {
  subTab: 'entry', // 'entry' | 'sheet' | 'rank' | 'supreme'
  year: new Date().getFullYear() >= 2027 ? new Date().getFullYear() : 2027,
  month: new Date().getFullYear() >= 2027 ? (new Date().getMonth() + 1) : 1,
  search: '',
  allRows: [],
  monthMap: {},
  stats: null
};

const _PT_MON = ['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];
const _PT_MON_SH = ['জানু','ফেব','মার্চ','এপ্রি','মে','জুন','জুলাই','আগ','সেপ্টে','অক্টো','নভে','ডিসে'];

function _ptPct(pts, maxPts) {
  if (!maxPts || maxPts <= 0) return 0;
  return Math.min(100, Math.round((Number(pts || 0) / maxPts) * 1000) / 10);
}

function _ptDes(mid) {
  const raw = Array.isArray(window.A_DES) ? A_DES.filter(d => String(d.member_id) === String(mid)) : ((window.A_DES && A_DES[mid]) || []);
  const p = raw.find(d => d.is_primary) || raw[0];
  return p ? `${p.title_full || p.title || 'Board Member'} • ${p.organization || 'HBAYEF'}` : 'Board Member • HBAYEF';
}

function _ptActiveMembers(includeSupreme = false) {
  return (window.A_MEMS || []).filter(m => m.status !== 'Former' && (includeSupreme || m.is_supreme_authority !== true));
}

function _ptComputeAll() {
  const rows = _PT.allRows || [];
  const mems = _ptActiveMembers(false);
  const yrMonthsSet = {};
  const byMem = {};

  rows.forEach(r => {
    const y = Number(r.point_year), mo = Number(r.point_month), p = Number(r.points || 0);
    if (!y || !mo) return;
    if (p > 0) { (yrMonthsSet[y] = yrMonthsSet[y] || new Set()).add(mo); }
    const b = byMem[r.member_id] || (byMem[r.member_id] = { years: {}, totalPts: 0 });
    const yObj = b.years[y] || (b.years[y] = { months: {}, remarks: {}, sum: 0 });
    yObj.months[mo] = p;
    yObj.remarks[mo] = r.remarks || '';
  });

  const allYears = Object.keys(yrMonthsSet).map(Number).sort((a, b) => a - b);
  if (!allYears.includes(_PT.year)) allYears.push(_PT.year);
  allYears.sort((a, b) => a - b);

  const yrMax = {};
  allYears.forEach(y => {
    const cnt = yrMonthsSet[y] ? yrMonthsSet[y].size : 1;
    yrMax[y] = Math.max(1, cnt) * 500;
  });

  const list = mems.map(m => {
    const b = byMem[m.id] || { years: {} };
    let totalPts = 0, totalMax = 0;
    const yrSummary = {};
    allYears.forEach(y => {
      const yObj = b.years[y] || { months: {}, remarks: {} };
      const sum = Object.values(yObj.months).reduce((a, v) => a + Number(v || 0), 0);
      const max = yrMax[y] || 500;
      yrSummary[y] = { months: yObj.months, remarks: yObj.remarks, sum, max, pct: _ptPct(sum, max) };
      if (yrMonthsSet[y]?.size || sum > 0) { totalPts += sum; totalMax += max; }
    });
    const curY = yrSummary[_PT.year] || { months: {}, sum: 0, max: 500, pct: 0 };
    const curM = Number(curY.months[_PT.month] || 0);
    return {
      member: m,
      monthPts: curM,
      monthPct: _ptPct(curM, 500),
      yearPts: curY.sum,
      yearMax: curY.max,
      yearPct: curY.pct,
      totalPts,
      totalMax: Math.max(500, totalMax),
      totalPct: _ptPct(totalPts, Math.max(500, totalMax)),
      years: yrSummary
    };
  });

  const byYear = [...list].sort((a, b) => b.yearPts - a.yearPts || b.totalPts - a.totalPts);
  byYear.forEach((x, i) => { x.yearRank = i + 1; });

  const byTotal = [...list].sort((a, b) => b.totalPts - a.totalPts || b.yearPts - a.yearPts);
  byTotal.forEach((x, i) => { x.totalRank = i + 1; });

  _PT.stats = { allYears, yrMax, byYear, byTotal, byId: Object.fromEntries(list.map(x => [x.member.id, x])) };
}

window.ptToggleSupreme = async function (mid, nextVal) {
  const { error } = await sb.from('members').update({ is_supreme_authority: !!nextVal }).eq('id', mid);
  if (error) return hbToast('আপডেট ব্যর্থ: ' + error.message, 'error');
  const m = (window.A_MEMS || []).find(x => String(x.id) === String(mid));
  if (m) m.is_supreme_authority = !!nextVal;
  hbToast(nextVal ? 'সুপ্রিম অথরিটি চালু হয়েছে (পয়েন্টমুক্ত)।' : 'স্বাভাবিক মেম্বার (পয়েন্ট চালু)।', 'success');
  if (typeof renderMembers === 'function') renderMembers();
  if (!$('ap-pts')?.classList.contains('hidden')) await mountPointsSheet();
};

window.mountPointsSheet = async function () {
  const host = $('ap-pts'); if (!host) return;
  host.innerHTML = '<div class="card-3d bn" style="text-align:center;color:#006A4E;font-weight:700">পয়েন্ট শিট ও র‍্যাংকিং লোড হচ্ছে...</div>';
  const [fRes, pRes] = await Promise.allSettled([
    sb.from('members').select('id,is_supreme_authority'),
    sb.from('member_monthly_points').select('member_id,point_year,point_month,points,remarks')
  ]);
  if (fRes.status === 'fulfilled' && Array.isArray(fRes.value.data) && Array.isArray(window.A_MEMS)) {
    const fm = {}; fRes.value.data.forEach(f => { fm[f.id] = f.is_supreme_authority === true; });
    window.A_MEMS.forEach(m => { if (m.id in fm) m.is_supreme_authority = fm[m.id]; });
  }
  _PT.allRows = (pRes.status === 'fulfilled' && Array.isArray(pRes.value.data)) ? pRes.value.data : [];
  _PT.monthMap = {};
  _PT.allRows.filter(r => Number(r.point_year) === _PT.year && Number(r.point_month) === _PT.month)
    .forEach(r => { _PT.monthMap[r.member_id] = r; });

  _ptComputeAll();
  ptRenderShell();
};
window.renderPointsSheet = window.mountPointsSheet;
window.ptSwitchSub = function (t) { _PT.subTab = t; ptRenderShell(); };
/* HBAYEF Points OS v75 — Main Shell & Monthly Entry Tab (Block 2 of 4) */
window.ptRenderShell = function () {
  const host = $('ap-pts'); if (!host) return;
  const supCnt = (window.A_MEMS || []).filter(m => m.status !== 'Former' && m.is_supreme_authority === true).length;

  host.innerHTML = `
    <div class="stack">
      <div class="card-3d row-between">
        <div>
          <span class="badge badge-green">Points &amp; Percentage OS</span>
          <h2 class="bn" style="font-size:18px;font-weight:800;color:#061838;margin-top:4px">📊 পয়েন্ট শিট, গুগল শিট PDF ও মার্কশিট</h2>
          <div class="bn" style="font-size:12px;color:#475569">মাসিক পয়েন্ট (০–৫০০) • বার্ষিক মোট • পার্সেন্টেজ (%) • টোটাল র‍্যাংকিং</div>
        </div>
        <button onclick="mountPointsSheet()" class="btn btn-ghost bn">↻ রিফ্রেশ</button>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:7px">
        <button onclick="ptSwitchSub('entry')" class="btn ${_PT.subTab === 'entry' ? 'btn-green' : 'btn-royal'} bn">📝 মাসিক এন্ট্রি</button>
        <button onclick="ptSwitchSub('sheet')" class="btn ${_PT.subTab === 'sheet' ? 'btn-green' : 'btn-royal'} bn">📑 গুগল শিট ও PDF</button>
        <button onclick="ptSwitchSub('rank')" class="btn ${_PT.subTab === 'rank' ? 'btn-green' : 'btn-royal'} bn">🏆 র‍্যাংকিং ও মার্কশিট</button>
        <button onclick="ptSwitchSub('supreme')" class="btn ${_PT.subTab === 'supreme' ? 'btn-green' : 'btn-royal'} bn">🛡️ সুপ্রিম অথরিটি (${supCnt})</button>
      </div>

      <div id="pt-body"></div>
    </div>`;

  if (_PT.subTab === 'entry') ptRenderEntry();
  else if (_PT.subTab === 'sheet') ptRenderGoogleSheet();
  else if (_PT.subTab === 'rank') ptRenderLeaderboard();
  else ptRenderSupremeManager();
};

window.ptRenderEntry = function () {
  const body = $('pt-body'); if (!body) return;
  const q = (_PT.search || '').toLowerCase();
  const mems = _ptActiveMembers(false).filter(m => !q || `${m.full_name_en || ''} ${m.full_name_bn || ''} ${m.member_code || ''}`.toLowerCase().includes(q));

  const rows = mems.map((m, idx) => {
    const rec = _PT.monthMap[m.id] || {};
    const val = rec.points ?? '';
    const pct = _ptPct(val || 0, 500);
    return `<tr>
      <td style="font-weight:800;color:#475569">${idx + 1}</td>
      <td><b style="color:#061838">${esc(m.full_name_en)}</b><div class="bn" style="font-size:11.5px;color:#006A4E;font-weight:700">${esc(m.full_name_bn || '')}</div><div style="font-size:10.5px;color:#64748B">${esc(m.member_code || '')}</div></td>
      <td><input type="number" min="0" max="500" step="1" class="pts-inp pt-in-pts" data-mid="${m.id}" value="${val}" placeholder="0-500" oninput="ptLivePreview(this)" /></td>
      <td class="pt-pct-cell" style="white-space:nowrap;font-weight:800;color:#00388C">${pct}%</td>
      <td><input type="text" class="inp bn pt-in-rem" data-mid="${m.id}" value="${esc(rec.remarks || '')}" placeholder="মন্তব্য..." style="min-width:120px;padding:6px 8px;font-size:12px" /></td>
    </tr>`;
  }).join('');

  body.innerHTML = `<div class="card-3d stack">
    <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
      <select class="inp" style="width:105px" onchange="_PT.year=+this.value;mountPointsSheet()">
        ${[2025, 2026, 2027, 2028, 2029, 2030].map(y => `<option value="${y}" ${_PT.year === y ? 'selected' : ''}>${y}</option>`).join('')}
      </select>
      <select class="inp" style="width:135px" onchange="_PT.month=+this.value;mountPointsSheet()">
        ${_PT_MON.map((mn, i) => `<option value="${i + 1}" ${_PT.month === (i + 1) ? 'selected' : ''}>${mn}</option>`).join('')}
      </select>
      <input class="inp" style="flex:1;min-width:150px" placeholder="নাম বা কোড খুঁজুন..." value="${esc(_PT.search)}" oninput="_PT.search=this.value;ptRenderEntry()" />
      <button onclick="ptSaveMonthlyBatch()" class="btn btn-green bn">💾 সব পয়েন্ট সেভ করুন</button>
    </div>
    <div style="overflow-x:auto">
      <table class="pts-tbl">
        <thead><tr><th>#</th><th>মেম্বার (সুপ্রিম বাদে)</th><th>পয়েন্ট (০–৫০০)</th><th>শতকরা (%)</th><th>মন্তব্য</th></tr></thead>
        <tbody>${rows || '<tr><td colspan="5" class="bn" style="text-align:center;color:#64748B;padding:18px">কোনো মেম্বার পাওয়া যায়নি।</td></tr>'}</tbody>
      </table>
    </div>
  </div>`;
};

window.ptLivePreview = function (inp) {
  let v = Number(inp.value || 0);
  if (v > 500) { v = 500; inp.value = 500; }
  if (v < 0) { v = 0; inp.value = 0; }
  const cell = inp.closest('tr')?.querySelector('.pt-pct-cell');
  if (cell) cell.textContent = `${_ptPct(v, 500)}%`;
};

window.ptSaveMonthlyBatch = async function () {
  const payload = [];
  document.querySelectorAll('.pt-in-pts').forEach(inp => {
    const mid = inp.dataset.mid, raw = String(inp.value ?? '').trim();
    const rem = (document.querySelector(`.pt-in-rem[data-mid="${mid}"]`)?.value || '').trim();
    if (raw === '' && !_PT.monthMap[mid]) return;
    payload.push({ member_id: mid, point_year: _PT.year, point_month: _PT.month, points: Math.min(500, Math.max(0, Number(raw || 0))), remarks: rem || null, updated_at: new Date().toISOString() });
  });
  if (!payload.length) return hbToast('সেভ করার মতো কোনো পরিবর্তন নেই।', 'error');
  const { error } = await sb.from('member_monthly_points').upsert(payload, { onConflict: 'member_id,point_year,point_month' });
  if (error) return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  hbToast(`${payload.length} জন মেম্বারের ${_PT_MON[_PT.month - 1]} ${_PT.year} পয়েন্ট সেভ হয়েছে!`, 'success');
  await mountPointsSheet();
};
/* HBAYEF Points OS v75 — Google Sheet View + PDF/CSV, Leaderboard & Supreme Manager (Block 3 of 4) */
window.ptRenderGoogleSheet = function () {
  const body = $('pt-body'); if (!body || !_PT.stats) return;
  const list = _PT.stats.byYear;
  const rows = list.map((x, idx) => {
    const ym = x.years[_PT.year]?.months || {};
    const mCells = Array.from({ length: 12 }, (_, i) => {
      const v = ym[i + 1];
      return `<td style="text-align:center;color:${v > 0 ? '#061838' : '#94A3B8'};font-weight:${v > 0 ? '700' : '400'}">${v > 0 ? v : '—'}</td>`;
    }).join('');
    return `<tr>
      <td style="text-align:center;font-weight:800">${idx + 1}</td>
      <td style="font-family:monospace;font-weight:800;color:#00388C;white-space:nowrap">${esc(x.member.member_code || '')}</td>
      <td style="white-space:nowrap"><b>${esc(x.member.full_name_en)}</b></td>
      ${mCells}
      <td style="text-align:center;font-weight:800;color:#006A4E;background:#ECFDF5">${x.yearPts}</td>
      <td style="text-align:center;font-weight:800;color:#00388C;background:#EFF6FF">${x.yearPct}%</td>
      <td style="text-align:center;font-weight:900;color:#B45309">#${x.yearRank}</td>
    </tr>`;
  }).join('');

  body.innerHTML = `<div class="card-3d stack">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px">
      <div style="display:flex;align-items:center;gap:8px">
        <select class="inp" style="width:105px" onchange="_PT.year=+this.value;mountPointsSheet()">
          ${[2025, 2026, 2027, 2028, 2029, 2030].map(y => `<option value="${y}" ${_PT.year === y ? 'selected' : ''}>${y}</option>`).join('')}
        </select>
        <b class="bn" style="font-size:14px;color:#061838">গুগল শিট স্টাইল মাস্টার টেবিল (${_PT.year})</b>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        <button onclick="ptPrintGoogleSheet()" class="btn btn-green bn">📄 PDF ডাউনলোড / প্রিন্ট</button>
        <button onclick="ptExportCSV()" class="btn btn-royal bn">⬇️ Excel / CSV</button>
      </div>
    </div>
    <div style="overflow-x:auto;border:1px solid #CBD5E1;border-radius:10px">
      <table class="pts-tbl" style="min-width:960px">
        <thead><tr>
          <th style="text-align:center">#</th><th>ID</th><th>মেম্বারের নাম</th>
          ${_PT_MON_SH.map(m => `<th style="text-align:center">${m}</th>`).join('')}
          <th style="text-align:center">বার্ষিক</th><th style="text-align:center">%</th><th style="text-align:center">র‍্যাংক</th>
        </tr></thead>
        <tbody>${rows || '<tr><td colspan="18" class="bn" style="text-align:center;padding:18px;color:#64748B">কোনো ডাটা নেই।</td></tr>'}</tbody>
      </table>
    </div>
  </div>`;
};

window.ptExportCSV = function () {
  if (!_PT.stats) return;
  const head = ['SL', 'Member Code', 'Full Name', 'Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec', `Yearly (${_PT.year})`, 'Yearly %', 'All-Time Total', 'All-Time %', 'Rank'];
  const lines = [head.join(',')];
  _PT.stats.byYear.forEach((x, i) => {
    const ym = x.years[_PT.year]?.months || {};
    const mArr = Array.from({ length: 12 }, (_, k) => ym[k + 1] || 0);
    lines.push([i + 1, `"${x.member.member_code || ''}"`, `"${(x.member.full_name_en || '').replace(/"/g, '""')}"`, ...mArr, x.yearPts, x.yearPct + '%', x.totalPts, x.totalPct + '%', x.yearRank].join(','));
  });
  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `HBAYEF_Points_Sheet_${_PT.year}.csv`; a.click();
  hbToast('Excel / CSV ফাইল ডাউনলোড হয়েছে!', 'success');
};

window.ptPrintGoogleSheet = function () {
  if (!_PT.stats) return;
  const logo = window.HB_ORG_MAP?.HBAYEF?.logo_url || '';
  const list = _PT.stats.byYear;
  const rows = list.map((x, i) => {
    const ym = x.years[_PT.year]?.months || {};
    return `<tr><td>${i + 1}</td><td style="font-family:monospace;font-weight:700">${esc(x.member.member_code || '')}</td><td style="text-align:left;font-weight:700">${esc(x.member.full_name_en)}</td>${Array.from({ length: 12 }, (_, k) => `<td>${ym[k + 1] || '—'}</td>`).join('')}<td style="font-weight:800;background:#ECFDF5">${x.yearPts}</td><td style="font-weight:800;background:#EFF6FF">${x.yearPct}%</td><td style="font-weight:800">#${x.yearRank}</td></tr>`;
  }).join('');

  const w = window.open('', '_blank');
  if (!w) return hbToast('পপ-আপ ব্লক হয়েছে—অনুমতি দিন।', 'error');
  w.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>HBAYEF Points Sheet ${_PT.year}</title>
    <style>body{font-family:'Plus Jakarta Sans','Hind Siliguri',Arial,sans-serif;margin:12px;color:#061838}@page{size:A4 landscape;margin:8mm}
    .hd{display:flex;align-items:center;justify-content:space-between;border-bottom:3px solid #00388C;padding-bottom:8px;margin-bottom:10px}
    table{width:100%;border-collapse:collapse;font-size:10.5px}th,td{border:1px solid #94A3B8;padding:5px 4px;text-align:center}
    th{background:#061838;color:#FFF}@media print{.noprint{display:none}}</style></head><body>
    <div class="noprint" style="text-align:right;margin-bottom:8px"><button onclick="window.print()" style="background:#006A4E;color:#FFF;border:none;padding:8px 16px;border-radius:8px;font-weight:700;cursor:pointer">🖨️ PDF সেভ / প্রিন্ট করুন</button></div>
    <div class="hd"><div style="display:flex;align-items:center;gap:10px">${logo ? `<img src="${esc(logo)}" style="height:46px">` : ''}<div><div style="font-size:16px;font-weight:900">HRIDOY BARUA AKASH YOUTH &amp; EDUCATION FOUNDATION (HBAYEF)</div><div style="font-size:11.5px;color:#006A4E;font-weight:700">Official Annual Points Master Sheet — Session ${_PT.year}</div></div></div><div style="font-size:11px;text-align:right">Date: ${new Date().toISOString().slice(0, 10)}<br>Total Members: ${list.length}</div></div>
    <table><thead><tr><th>#</th><th>ID</th><th style="text-align:left">Member Name</th><th>Jan</th><th>Feb</th><th>Mar</th><th>Apr</th><th>May</th><th>Jun</th><th>Jul</th><th>Aug</th><th>Sep</th><th>Oct</th><th>Nov</th><th>Dec</th><th>Yearly</th><th>%</th><th>Rank</th></tr></thead><tbody>${rows}</tbody></table>
    </body></html>`);
  w.document.close();
};

window.ptRenderLeaderboard = function () {
  const body = $('pt-body'); if (!body || !_PT.stats) return;
  const list = _PT.stats.byTotal;
  const rows = list.map(x => `<tr>
    <td style="font-weight:900;color:#B45309;font-size:13.5px">#${x.totalRank}</td>
    <td><b style="color:#061838">${esc(x.member.full_name_en)}</b><div class="bn" style="font-size:11px;color:#006A4E">${esc(x.member.full_name_bn || '')}</div><div style="font-size:10.5px;color:#64748B">${esc(x.member.member_code || '')}</div></td>
    <td style="font-weight:700">${x.monthPts} <span style="color:#64748B;font-size:11px">(${x.monthPct}%)</span></td>
    <td style="font-weight:800;color:#006A4E">${x.yearPts} <span style="font-size:11px">(${x.yearPct}%)</span></td>
    <td style="font-weight:900;color:#00388C">${x.totalPts} <span style="font-size:11.5px">(${x.totalPct}%)</span></td>
    <td><button onclick="ptOpenMarksheet('${x.member.id}')" class="btn btn-green bn" style="padding:5px 10px;font-size:11.5px">📄 মার্কশিট PDF</button></td>
  </tr>`).join('');

  body.innerHTML = `<div class="card-3d stack">
    <div class="row-between">
      <div><b class="bn" style="font-size:15px;color:#061838">🏆 সর্বমোট র‍্যাংকিং ও ব্যক্তিগত পয়েন্ট মার্কশিট</b><div class="bn" style="font-size:11.5px;color:#475569">যেকোনো মেম্বারের পাশে ক্লিক করে তার বহু-বছরের পার্সেন্টেজ মার্কশিট PDF ডাউনলোড করুন</div></div>
    </div>
    <div style="overflow-x:auto"><table class="pts-tbl">
      <thead><tr><th>র‍্যাংক</th><th>মেম্বার</th><th>${_PT_MON[_PT.month - 1]}</th><th>${_PT.year} বার্ষিক</th><th>সর্বমোট (%)</th><th>মার্কশিট</th></tr></thead>
      <tbody>${rows || '<tr><td colspan="6" class="bn" style="text-align:center;padding:18px;color:#64748B">কোনো মেম্বার নেই।</td></tr>'}</tbody>
    </table></div>
  </div>`;
};

window.ptRenderSupremeManager = function () {
  const body = $('pt-body'); if (!body) return;
  const all = _ptActiveMembers(true);
  body.innerHTML = `<div class="card-3d stack">
    <div><b class="bn" style="font-size:15px;color:#061838">🛡️ সুপ্রিম অথরিটি নিয়ন্ত্রণ (পয়েন্ট ও র‍্যাংক মুক্ত)</b><div class="bn" style="font-size:12px;color:#475569">যাদের সুপ্রিম অথরিটি চালু থাকবে তারা পয়েন্ট শিট ও র‍্যাংকিং-এ আসবে না।</div></div>
    <div class="grid-2">${all.map(m => {
      const sup = m.is_supreme_authority === true;
      return `<div class="row-between" style="padding:10px 12px;border-radius:11px;background:${sup ? '#ECFDF5' : '#F8FAFC'};border:1.5px solid ${sup ? '#006A4E' : '#CBD5E1'};gap:8px">
        <div style="min-width:0"><b style="font-size:13px;color:#061838">${esc(m.full_name_en)}</b><div style="font-size:11px;color:#475569">${esc(m.member_code || '')} • ${sup ? '🛡️ পয়েন্টমুক্ত' : 'পয়েন্ট চালু'}</div></div>
        <button onclick="ptToggleSupreme('${m.id}',${!sup})" class="btn ${sup ? 'btn-danger' : 'btn-green'} bn" style="padding:5px 10px;font-size:11.5px;flex-shrink:0">${sup ? 'বন্ধ করুন' : 'চালু করুন'}</button>
      </div>`;
    }).join('')}</div>
  </div>`;
};
/* HBAYEF Points OS v75 — Multi-Year Organizational Points Marksheet PDF (No GPA/Grade) (Block 4 of 4) */
window.ptOpenMarksheet = function (mid) {
  if (!_PT.stats) return;
  const x = _PT.stats.byId[mid]; if (!x) return hbToast('মেম্বারের তথ্য পাওয়া যায়নি।', 'error');
  const m = x.member, curY = _PT.year;
  const logo = window.HB_ORG_MAP?.HBAYEF?.logo_url || '';
  const totalMems = _PT.stats.byTotal.length;

  const pastYears = _PT.stats.allYears.filter(y => y < curY && (x.years[y]?.sum > 0));
  const curYearData = x.years[curY] || { months: {}, sum: 0, max: 500, pct: 0 };

  const sigPool = (window.A_VAULT_SIGS || []).filter(s => s.category === 'certificate' && (s.signer_name || s.signature_url));
  const mrkSigs = sigPool.filter(s => String(s.id).startsWith('MRK_SIG_'));
  const usedSigs = (mrkSigs.length ? mrkSigs : sigPool.slice(0, 4));

  const pastHtml = pastYears.length ? `
    <div style="margin-top:12px">
      <div style="font-size:12px;font-weight:800;color:#061838;margin-bottom:5px;border-left:4px solid #00388C;padding-left:7px">PREVIOUS YEARS SUMMARY (অতীত সালসমূহ)</div>
      <table><thead><tr><th>Session Year</th><th>Yearly Points</th><th>Benchmark Max</th><th>Percentage (%)</th></tr></thead>
      <tbody>${pastYears.map(y => {
        const yd = x.years[y];
        return `<tr><td><b>${y}</b></td><td><b>${yd.sum}</b></td><td>${yd.max}</td><td style="font-weight:800;color:#006A4E">${yd.pct}%</td></tr>`;
      }).join('')}</tbody></table>
    </div>` : '';

  const curMonthsRows = Array.from({ length: 6 }, (_, i) => {
    const m1 = i + 1, m2 = i + 7;
    const p1 = curYearData.months[m1], p2 = curYearData.months[m2];
    return `<tr>
      <td style="text-align:left;font-weight:700">${_PT_MON[m1 - 1]}</td><td>${p1 > 0 ? p1 : '—'}</td><td style="font-weight:700;color:#00388C">${p1 > 0 ? _ptPct(p1, 500) + '%' : '—'}</td>
      <td style="text-align:left;font-weight:700">${_PT_MON[m2 - 1]}</td><td>${p2 > 0 ? p2 : '—'}</td><td style="font-weight:700;color:#00388C">${p2 > 0 ? _ptPct(p2, 500) + '%' : '—'}</td>
    </tr>`;
  }).join('');

  const sigHtml = usedSigs.length
    ? `<div style="display:grid;grid-template-columns:repeat(${Math.min(usedSigs.length, 3)},1fr);gap:14px;margin-top:26px;page-break-inside:avoid">${usedSigs.map(s => `<div style="text-align:center">
        <div style="height:44px;display:flex;align-items:flex-end;justify-content:center">${s.signature_url ? `<img src="${esc(s.signature_url)}" style="max-height:42px;max-width:120px;object-fit:contain;mix-blend-mode:multiply">` : ''}</div>
        <div style="border-top:1.2px solid #061838;padding-top:4px;font-size:11px;font-weight:800">${esc(s.signer_name || 'Authorized Signatory')}</div>
        <div style="font-size:9.5px;color:#475569">${esc(s.signer_title || '')}</div>
      </div>`).join('')}</div>`
    : `<div style="display:flex;justify-content:space-between;margin-top:34px;font-size:11px;page-break-inside:avoid"><div style="border-top:1px solid #061838;padding-top:4px;width:180px;text-align:center"><b>Authorized Signatory</b></div><div style="border-top:1px solid #061838;padding-top:4px;width:180px;text-align:center"><b>Hridoy Barua Akash</b><br>Founder Chairman &amp; CEO</div></div>`;

  const w = window.open('', '_blank');
  if (!w) return hbToast('পপ-আপ ব্লক হয়েছে—অনুমতি দিন।', 'error');
  w.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Points Marksheet — ${esc(m.member_code)}</title>
    <style>
      body{font-family:'Plus Jakarta Sans','Hind Siliguri',Arial,sans-serif;margin:0;padding:14px;background:#F1F5F9;color:#061838}
      .sheet{max-width:794px;margin:0 auto;background:#FFFFFF;border:4px double #061838;outline:2px solid #D4AF37;outline-offset:-10px;padding:22px 24px;box-sizing:border-box}
      table{width:100%;border-collapse:collapse;font-size:11.5px;margin-top:4px}
      th,td{border:1px solid #94A3B8;padding:6px 7px;text-align:center}
      th{background:#061838;color:#FFFFFF;font-weight:700}
      .sum-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px;page-break-inside:avoid}
      .sum-box{border:1.5px solid #00388C;border-radius:9px;padding:10px;text-align:center;background:#F8FAFC}
      .sum-box small{display:block;font-size:10px;font-weight:700;color:#475569;text-transform:uppercase}
      .sum-box strong{font-size:18px;font-weight:900;color:#061838}
      @page{size:A4 portrait;margin:8mm}
      @media print{body{background:#FFF;padding:0}.noprint{display:none}.sheet{border-width:3px;max-width:100%}}
    </style></head><body>
    <div class="noprint" style="max-width:794px;margin:0 auto 10px;display:flex;justify-content:flex-end;gap:8px">
      <button onclick="window.print()" style="background:#006A4E;color:#FFF;border:none;padding:9px 16px;border-radius:8px;font-weight:700;cursor:pointer">🖨️ PDF ডাউনলোড / প্রিন্ট</button>
      <button onclick="window.close()" style="background:#DC2626;color:#FFF;border:none;padding:9px 14px;border-radius:8px;font-weight:700;cursor:pointer">বন্ধ</button>
    </div>
    <div class="sheet">
      <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:2.5px solid #00388C;padding-bottom:10px">
        <div style="display:flex;align-items:center;gap:12px">
          ${logo ? `<img src="${esc(logo)}" style="height:56px;object-fit:contain">` : ''}
          <div>
            <div style="font-size:16px;font-weight:900;color:#061838">HRIDOY BARUA AKASH YOUTH &amp; EDUCATION FOUNDATION</div>
            <div style="font-size:11.5px;font-weight:800;color:#006A4E">OFFICIAL ORGANIZATIONAL POINTS MARKSHEET</div>
          </div>
        </div>
        <div style="text-align:right;font-size:10.5px;color:#475569"><b>Date:</b> ${new Date().toISOString().slice(0, 10)}<br><b>Session:</b> ${curY}</div>
      </div>

      <div style="display:flex;gap:14px;align-items:center;margin-top:12px;padding:10px 12px;background:#F8FAFC;border:1px solid #CBD5E1;border-radius:9px">
        ${m.photo_url ? `<img src="${esc(m.photo_url)}" style="width:68px;height:82px;object-fit:cover;object-position:top center;border-radius:7px;border:2px solid #00388C">` : ''}
        <div style="flex:1;font-size:12px;line-height:1.65">
          <div><b>Member Name:</b> <span style="font-size:14px;font-weight:900;color:#061838">${esc(m.full_name_en)}</span> ${m.full_name_bn ? `(${esc(m.full_name_bn)})` : ''}</div>
          <div><b>Member ID:</b> <span style="font-family:monospace;font-weight:800;color:#00388C">${esc(m.member_code || '')}</span> &nbsp;|&nbsp; <b>Joining Date:</b> ${esc(m.joining_date || '—')}</div>
          <div><b>Designation:</b> ${esc(_ptDes(m.id))}</div>
        </div>
      </div>

      ${pastHtml}

      <div style="margin-top:12px">
        <div style="font-size:12px;font-weight:800;color:#061838;margin-bottom:5px;border-left:4px solid #006A4E;padding-left:7px">CURRENT SESSION MONTHLY BREAKDOWN — ${curY} (চলতি সাল)</div>
        <table>
          <thead><tr><th style="text-align:left">মাস</th><th>পয়েন্ট (৫০০)</th><th>%</th><th style="text-align:left">মাস</th><th>পয়েন্ট (৫০০)</th><th>%</th></tr></thead>
          <tbody>${curMonthsRows}</tbody>
          <tfoot><tr style="background:#ECFDF5;font-weight:800"><td colspan="2" style="text-align:right">Yearly Total (${curY}):</td><td colspan="2">${curYearData.sum} / ${curYearData.max}</td><td colspan="2" style="color:#006A4E">${curYearData.pct}%</td></tr></tfoot>
        </table>
      </div>

      <div class="sum-grid">
        <div class="sum-box"><small>Total Points (All Years)</small><strong>${x.totalPts} / ${x.totalMax}</strong></div>
        <div class="sum-box" style="border-color:#006A4E;background:#ECFDF5"><small>Total Percentage</small><strong style="color:#006A4E">${x.totalPct}%</strong></div>
        <div class="sum-box" style="border-color:#D4AF37;background:#FFFBEB"><small>Total Ranking</small><strong style="color:#B45309">#${x.totalRank} of ${totalMems}</strong></div>
      </div>

      ${sigHtml}
      <div style="margin-top:18px;padding-top:7px;border-top:1px dashed #CBD5E1;font-size:9.5px;color:#64748B;text-align:center">HBAYEF Foundation OS • Digital Organizational Performance Record • Verify at verify.html</div>
    </div></body></html>`);
  w.document.close();
};
