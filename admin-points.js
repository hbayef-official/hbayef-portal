/* HBAYEF Foundation OS — Points Sheet & Leaderboard (admin-points.js) */
window._PT = window._PT || {
  subTab: 'monthly',
  year: 2027,
  month: new Date().getMonth() + 1,
  lbMonth: '',
  legacyYear: 2026,
  search: '',
  monthlyMap: {},
  legacyMap: {},
  lbRows: [],
  dirtyIds: new Set()
};

const _PT_M = [
  'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
  'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
];

function _ptEsc(s) {
  if (typeof window.esc === 'function') return window.esc(s);
  return String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

function _ptToast(msg, type = 'success') {
  if (typeof window.hbToast === 'function') return window.hbToast(msg, type === 'err' ? 'error' : type);
  alert(msg);
}

window.ptCalcGPA = function(pts, maxPts = 500) {
  const pct = maxPts > 0 ? Math.min(100, Math.max(0, (Number(pts || 0) / maxPts) * 100)) : 0;
  if (pct >= 90) return { gpa: '5.00', grade: 'A+', pct };
  if (pct >= 85) return { gpa: '4.50', grade: 'A', pct };
  if (pct >= 80) return { gpa: '4.00', grade: 'A-', pct };
  if (pct >= 75) return { gpa: '3.50', grade: 'B+', pct };
  if (pct >= 70) return { gpa: '3.00', grade: 'B', pct };
  if (pct >= 65) return { gpa: '2.50', grade: 'B-', pct };
  if (pct >= 60) return { gpa: '2.00', grade: 'C+', pct };
  if (pct >= 55) return { gpa: '1.50', grade: 'C', pct };
  if (pct >= 50) return { gpa: '0.50', grade: 'D', pct };
  return { gpa: '0.00', grade: 'F', pct };
};

window.ptTierBadge = function(pts) {
  const n = Number(pts || 0);
  const lvl = Math.floor(n / 150) + 1;
  let bg = '#00388C', lbl = `LVL ${lvl}`;
  if (n >= 450) { bg = '#4FA300'; lbl = `ELITE · LVL ${lvl}`; }
  else if (n >= 300) { bg = '#00388C'; lbl = `PRO · LVL ${lvl}`; }
  else if (n < 150) { bg = '#E10600'; lbl = `STARTER · LVL ${lvl}`; }
  return `<span style="display:inline-block;padding:2px 8px;border-radius:999px;font-size:10.5px;font-weight:800;color:#FFF;background:${bg};white-space:nowrap">${lbl}</span>`;
};

function _ptMemName(m) {
  return m?.full_name_en || m?.full_name || m?.name || 'Unnamed Member';
}

function _ptDesigText(memberId) {
  const list = (window.A_DES || []).filter(d => String(d.member_id) === String(memberId) && d.is_active !== false);
  if (!list.length) return 'General Member';
  return list.slice(0, 2).map(d => d.title_full || d.title || d.designation_title || '').filter(Boolean).join(' • ') || 'Board Member';
}

window.mountPointsSheet = async function() {
  const host = document.getElementById('ap-pts');
  if (!host) return;

  if (!document.getElementById('pt-os-css')) {
    const st = document.createElement('style');
    st.id = 'pt-os-css';
    st.textContent = `
      .pt-tbl{width:100%;border-collapse:collapse;font-size:12.5px}
      .pt-tbl th{text-align:left;padding:10px;color:#6DD400;background:rgba(0,56,140,0.45);border-bottom:1px solid rgba(109,212,0,0.3);white-space:nowrap}
      .pt-tbl td{padding:9px 10px;border-bottom:1px solid rgba(255,255,255,0.08);color:#E2E8F0;vertical-align:middle}
      .pt-dirty{background:rgba(79,163,0,0.16)}
      .pt-prog{height:6px;width:95px;background:rgba(255,255,255,0.14);border-radius:999px;overflow:hidden;margin-top:4px}
      .pt-prog i{display:block;height:100%;background:#6DD400}
    `;
    document.head.appendChild(st);
  }

  if (!Array.isArray(window.A_MEMS) || !window.A_MEMS.length) {
    const { data } = await sb.from('members').select('*').order('full_name_en', { ascending: true });
    window.A_MEMS = data || [];
  }

  host.innerHTML = `
    <div class="stack">
      <div class="card-3d row-between">
        <div>
          <h2 class="bn" style="font-size:19px;font-weight:800;color:#6DD400;margin:0">⭐ HBAYEF পয়েন্ট শিট ও লিডারবোর্ড</h2>
          <div class="bn" style="font-size:12px;color:#CBD5E1;margin-top:3px">মাসিক স্কেল: ০–৫০০ | ১৫০ পয়েন্ট = ১ লেভেল | ৫.০০ GPA সিস্টেম</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <button class="btn btn-green bn" onclick="ptBulkSave()">💾 সব পরিবর্তন সেভ</button>
          <button class="btn btn-ghost bn" onclick="ptExportCSV()">⬇️ CSV ডাউনলোড</button>
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:8px">
        <button class="btn bn ${_PT.subTab === 'monthly' ? 'btn-green' : 'btn-royal'}" onclick="ptSwitchSubTab('monthly')">মাসিক পয়েন্ট এন্ট্রি</button>
        <button class="btn bn ${_PT.subTab === 'leaderboard' ? 'btn-green' : 'btn-royal'}" onclick="ptSwitchSubTab('leaderboard')">লিডারবোর্ড ও ৮৫% অ্যাওয়ার্ড</button>
        <button class="btn bn ${_PT.subTab === 'legacy' ? 'btn-green' : 'btn-royal'}" onclick="ptSwitchSubTab('legacy')">২০২৬ লেগ্যাসি পয়েন্ট</button>
      </div>

      <div id="pt-controls" class="card-3d" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"></div>
      <div id="pt-body" class="card-3d" style="overflow-x:auto"><div class="bn" style="padding:18px;text-align:center;color:#A6F456">ডাটা লোড হচ্ছে...</div></div>
    </div>`;

  await ptReloadData();
};

window.ptSwitchSubTab = async function(tab) {
  _PT.subTab = tab;
  _PT.dirtyIds.clear();
  await mountPointsSheet();
};

window.ptReloadData = async function() {
  const body = document.getElementById('pt-body');
  if (body) body.innerHTML = '<div class="bn" style="padding:18px;text-align:center;color:#A6F456">ডাটা লোড হচ্ছে...</div>';
  _ptRenderControls();

  if (_PT.subTab === 'monthly') {
    const { data, error } = await sb
      .from('member_monthly_points')
      .select('member_id,point_year,point_month,points,remarks,updated_at')
      .eq('point_year', _PT.year)
      .eq('point_month', _PT.month);
    if (error) _ptToast('মাসিক পয়েন্ট লোড ব্যর্থ: ' + error.message, 'err');
    _PT.monthlyMap = {};
    (data || []).forEach(r => { _PT.monthlyMap[r.member_id] = r; });
  } else if (_PT.subTab === 'legacy') {
    const { data, error } = await sb
      .from('member_points_legacy')
      .select('member_id,legacy_year,legacy_points,note,updated_at')
      .eq('legacy_year', _PT.legacyYear);
    if (error) _ptToast('লেগ্যাসি লোড ব্যর্থ: ' + error.message, 'err');
    _PT.legacyMap = {};
    (data || []).forEach(r => { _PT.legacyMap[r.member_id] = r; });
  } else {
    const { data, error } = await sb.rpc('get_points_leaderboard', {
      p_year: _PT.year,
      p_month: _PT.lbMonth ? Number(_PT.lbMonth) : null
    });
    if (!error && Array.isArray(data)) {
      _PT.lbRows = data;
    } else {
      let q = sb.from('member_monthly_points').select('member_id,points').eq('point_year', _PT.year);
      if (_PT.lbMonth) q = q.eq('point_month', Number(_PT.lbMonth));
      const { data: raw } = await q;
      const sums = {};
      (raw || []).forEach(r => { sums[r.member_id] = (sums[r.member_id] || 0) + Number(r.points || 0); });
      _PT.lbRows = (window.A_MEMS || []).map(m => ({
        member_id: m.id,
        full_name: _ptMemName(m),
        member_code: m.member_code || m.code || '',
        total_points: sums[m.id] || 0
      })).sort((a, b) => b.total_points - a.total_points);
    }
  }
  ptRenderCurrent();
};

function _ptRenderControls() {
  const bar = document.getElementById('pt-controls');
  if (!bar) return;
  const curYr = _PT.subTab === 'legacy' ? _PT.legacyYear : _PT.year;
  const yrs = [2026, 2027, 2028, 2029, 2030].map(y => `<option value="${y}" ${curYr === y ? 'selected' : ''}>${y}</option>`).join('');
  const mns = _PT_M.map((m, i) => `<option value="${i + 1}" ${_PT.month === (i + 1) ? 'selected' : ''}>${m}</option>`).join('');
  const lbMns = '<option value="">সারা বছর (Yearly)</option>' + _PT_M.map((m, i) => `<option value="${i + 1}" ${String(_PT.lbMonth) === String(i + 1) ? 'selected' : ''}>${m}</option>`).join('');

  if (_PT.subTab === 'monthly') {
    bar.innerHTML = `
      <select class="inp" style="width:auto" onchange="_PT.year=+this.value;ptReloadData()">${yrs}</select>
      <select class="inp" style="width:auto" onchange="_PT.month=+this.value;ptReloadData()">${mns}</select>
      <input class="inp" style="flex:1;min-width:170px" placeholder="নাম বা কোড খুঁজুন..." value="${_ptEsc(_PT.search)}" oninput="ptFilterRows(this.value)" />
      <button class="btn btn-royal bn" onclick="ptReloadData()">রিফ্রেশ</button>`;
  } else if (_PT.subTab === 'leaderboard') {
    bar.innerHTML = `
      <select class="inp" style="width:auto" onchange="_PT.year=+this.value;ptReloadData()">${yrs}</select>
      <select class="inp" style="width:auto" onchange="_PT.lbMonth=this.value;ptReloadData()">${lbMns}</select>
      <input class="inp" style="flex:1;min-width:170px" placeholder="লিডারবোর্ডে খুঁজুন..." value="${_ptEsc(_PT.search)}" oninput="ptFilterRows(this.value)" />
      <button class="btn btn-royal bn" onclick="ptReloadData()">রিফ্রেশ</button>`;
  } else {
    bar.innerHTML = `
      <select class="inp" style="width:auto" onchange="_PT.legacyYear=+this.value;ptReloadData()">${yrs}</select>
      <input class="inp" style="flex:1;min-width:170px" placeholder="মেম্বার খুঁজুন..." value="${_ptEsc(_PT.search)}" oninput="ptFilterRows(this.value)" />
      <button class="btn btn-royal bn" onclick="ptReloadData()">রিফ্রেশ</button>`;
  }
}

window.ptFilterRows = function(val) {
  _PT.search = (val || '').trim().toLowerCase();
  ptRenderCurrent();
};

window.ptRenderCurrent = function() {
  if (_PT.subTab === 'monthly') _ptRenderMonthly();
  else if (_PT.subTab === 'leaderboard') _ptRenderLeaderboard();
  else _ptRenderLegacy();
};

function _ptRenderMonthly() {
  const body = document.getElementById('pt-body');
  const mems = (window.A_MEMS || []).filter(m => {
    if (!_PT.search) return true;
    return `${_ptMemName(m)} ${m.full_name_bn || ''} ${m.member_code || ''} ${_ptDesigText(m.id)}`.toLowerCase().includes(_PT.search);
  });

  const rows = mems.map((m, idx) => {
    const rec = _PT.monthlyMap[m.id] || {};
    const pts = rec.points ?? '';
    const rem = rec.remarks || '';
    const g = ptCalcGPA(pts || 0, 500);
    return `<tr id="pt-row-${m.id}" class="${_PT.dirtyIds.has(m.id) ? 'pt-dirty' : ''}">
      <td>${idx + 1}</td>
      <td>
        <div style="font-weight:800;color:#FFF">${_ptEsc(_ptMemName(m))}</div>
        <div style="font-size:11px;color:#94A3B8">${_ptEsc(m.member_code || '')} · ${_ptEsc(_ptDesigText(m.id))}</div>
      </td>
      <td><input id="pt-val-${m.id}" type="number" min="0" max="500" class="inp" style="width:88px;font-weight:800;color:#6DD400" value="${pts}" placeholder="0-500" oninput="ptOnInput('${m.id}')" /></td>
      <td id="pt-gpa-${m.id}"><b style="color:#6DD400">${g.gpa}</b> (${g.grade})<div style="margin-top:3px">${ptTierBadge(pts || 0)}</div></td>
      <td><input id="pt-rem-${m.id}" type="text" class="inp" style="width:165px" value="${_ptEsc(rem)}" placeholder="মন্তব্য" oninput="ptOnInput('${m.id}')" /></td>
      <td><button class="btn btn-green bn" onclick="ptSaveRow('${m.id}')">সেভ</button></td>
    </tr>`;
  }).join('');

  body.innerHTML = `<table class="pt-tbl">
    <thead><tr><th>#</th><th>মেম্বার ও পদবী</th><th>পয়েন্ট (০–৫০০)</th><th>GPA ও লেভেল</th><th>মন্তব্য</th><th>অ্যাকশন</th></tr></thead>
    <tbody>${rows || '<tr><td colspan="6" class="bn" style="text-align:center;padding:18px;color:#94A3B8">কোনো মেম্বার পাওয়া যায়নি</td></tr>'}</tbody>
  </table>`;
}

function _ptRenderLeaderboard() {
  const body = document.getElementById('pt-body');
  const maxPts = Math.max(1, ..._PT.lbRows.map(r => Number(r.total_points ?? r.points ?? 0)));
  const maxScale = _PT.lbMonth ? 500 : 6000;
  const list = _PT.lbRows.filter(r => !_PT.search || `${r.full_name || r.full_name_en || r.member_name || ''} ${r.member_code || ''}`.toLowerCase().includes(_PT.search));

  const rows = list.map((r, i) => {
    const pts = Number(r.total_points ?? r.points ?? 0);
    const lvl = r.level ?? (Math.floor(pts / 150) + 1);
    const rem = 150 - (pts % 150);
    const prog = Math.round(((pts % 150) / 150) * 100);
    const g = r.gpa != null ? { gpa: Number(r.gpa).toFixed(2), grade: r.grade || '' } : ptCalcGPA(pts, maxScale);
    const award85 = ((pts / maxPts) * 85).toFixed(2);
    const rBg = i === 0 ? '#4FA300' : (i === 1 ? '#00388C' : (i === 2 ? '#E10600' : '#475569'));
    return `<tr>
      <td><span style="display:inline-block;min-width:26px;text-align:center;padding:3px 7px;border-radius:6px;background:${rBg};color:#FFF;font-weight:800">${i + 1}</span></td>
      <td><div style="font-weight:800;color:#FFF">${_ptEsc(r.full_name || r.full_name_en || r.member_name || 'Member')}</div><div style="font-size:11px;color:#94A3B8">${_ptEsc(r.member_code || '')}</div></td>
      <td style="font-size:15px;font-weight:800;color:#6DD400">${pts}</td>
      <td><div style="font-weight:700">Level ${lvl} <span style="font-size:11px;color:#94A3B8">(+${rem})</span></div><div class="pt-prog"><i style="width:${prog}%"></i></div></td>
      <td><b>${g.gpa}</b> ${g.grade ? '(' + _ptEsc(g.grade) + ')' : ''}</td>
      <td><b style="color:#6DD400">${award85}</b> / 85</td>
    </tr>`;
  }).join('');

  body.innerHTML = `<table class="pt-tbl">
    <thead><tr><th>র‍্যাংক</th><th>মেম্বার</th><th>মোট পয়েন্ট</th><th>লেভেল (১৫০/লেভেল)</th><th>GPA</th><th>অ্যাওয়ার্ড (৮৫%)</th></tr></thead>
    <tbody>${rows || '<tr><td colspan="6" class="bn" style="text-align:center;padding:18px;color:#94A3B8">কোনো ডাটা নেই</td></tr>'}</tbody>
  </table>`;
}

function _ptRenderLegacy() {
  const body = document.getElementById('pt-body');
  const mems = (window.A_MEMS || []).filter(m => !_PT.search || `${_ptMemName(m)} ${m.member_code || ''}`.toLowerCase().includes(_PT.search));
  const rows = mems.map((m, idx) => {
    const rec = _PT.legacyMap[m.id] || {};
    return `<tr>
      <td>${idx + 1}</td>
      <td><b style="color:#FFF">${_ptEsc(_ptMemName(m))}</b><div style="font-size:11px;color:#94A3B8">${_ptEsc(m.member_code || '')}</div></td>
      <td><input id="pt-leg-val-${m.id}" type="number" min="0" class="inp" style="width:105px;font-weight:800;color:#6DD400" value="${rec.legacy_points ?? ''}" placeholder="0" /></td>
      <td><input id="pt-leg-note-${m.id}" type="text" class="inp" style="width:190px" value="${_ptEsc(rec.note || '')}" placeholder="২০২৬ আর্কাইভ নোট" /></td>
      <td><button class="btn btn-green bn" onclick="ptSaveLegacyRow('${m.id}')">সেভ</button></td>
    </tr>`;
  }).join('');

  body.innerHTML = `<table class="pt-tbl">
    <thead><tr><th>#</th><th>মেম্বার</th><th>লেগ্যাসি পয়েন্ট (${_PT.legacyYear})</th><th>নোট</th><th>অ্যাকশন</th></tr></thead>
    <tbody>${rows || '<tr><td colspan="5" class="bn" style="text-align:center;padding:18px;color:#94A3B8">কোনো মেম্বার নেই</td></tr>'}</tbody>
  </table>`;
}

window.ptOnInput = function(memId) {
  const inp = document.getElementById('pt-val-' + memId);
  if (!inp) return;
  let v = Number(inp.value);
  if (v > 500) { v = 500; inp.value = 500; }
  if (v < 0) { v = 0; inp.value = 0; }
  _PT.dirtyIds.add(memId);
  document.getElementById('pt-row-' + memId)?.classList.add('pt-dirty');
  const g = ptCalcGPA(v || 0, 500);
  const cell = document.getElementById('pt-gpa-' + memId);
  if (cell) cell.innerHTML = `<b style="color:#6DD400">${g.gpa}</b> (${g.grade})<div style="margin-top:3px">${ptTierBadge(v || 0)}</div>`;
};

window.ptSaveRow = async function(memId) {
  const pts = Math.min(500, Math.max(0, Number(document.getElementById('pt-val-' + memId)?.value || 0)));
  const remarks = (document.getElementById('pt-rem-' + memId)?.value || '').trim();
  const payload = { member_id: memId, point_year: _PT.year, point_month: _PT.month, points: pts, remarks, updated_at: new Date().toISOString() };
  const { error } = await sb.from('member_monthly_points').upsert(payload, { onConflict: 'member_id,point_year,point_month' });
  if (error) return _ptToast('সেভ ব্যর্থ: ' + error.message, 'err');
  _PT.monthlyMap[memId] = payload;
  _PT.dirtyIds.delete(memId);
  document.getElementById('pt-row-' + memId)?.classList.remove('pt-dirty');
  _ptToast('মাসিক পয়েন্ট সেভ হয়েছে!');
};

window.ptBulkSave = async function() {
  if (_PT.subTab !== 'monthly') return _ptToast('মাসিক পয়েন্ট ট্যাবে গিয়ে বাল্ক সেভ করুন।', 'err');
  if (!_PT.dirtyIds.size) return _ptToast('কোনো নতুন পরিবর্তন পাওয়া যায়নি।');
  const rows = [];
  _PT.dirtyIds.forEach(memId => {
    const pts = Math.min(500, Math.max(0, Number(document.getElementById('pt-val-' + memId)?.value || 0)));
    const remarks = (document.getElementById('pt-rem-' + memId)?.value || '').trim();
    rows.push({ member_id: memId, point_year: _PT.year, point_month: _PT.month, points: pts, remarks, updated_at: new Date().toISOString() });
  });
  const { error } = await sb.from('member_monthly_points').upsert(rows, { onConflict: 'member_id,point_year,point_month' });
  if (error) return _ptToast('বাল্ক সেভ ব্যর্থ: ' + error.message, 'err');
  rows.forEach(r => { _PT.monthlyMap[r.member_id] = r; document.getElementById('pt-row-' + r.member_id)?.classList.remove('pt-dirty'); });
  _PT.dirtyIds.clear();
  _ptToast(`${rows.length} জন মেম্বারের পয়েন্ট সেভ হয়েছে!`);
};

window.ptSaveLegacyRow = async function(memId) {
  const pts = Math.max(0, Number(document.getElementById('pt-leg-val-' + memId)?.value || 0));
  const note = (document.getElementById('pt-leg-note-' + memId)?.value || '').trim();
  const payload = { member_id: memId, legacy_year: _PT.legacyYear, legacy_points: pts, note, updated_at: new Date().toISOString() };
  const { error } = await sb.from('member_points_legacy').upsert(payload, { onConflict: 'member_id,legacy_year' });
  if (error) return _ptToast('লেগ্যাসি সেভ ব্যর্থ: ' + error.message, 'err');
  _PT.legacyMap[memId] = payload;
  _ptToast('লেগ্যাসি পয়েন্ট সেভ হয়েছে!');
};

window.ptExportCSV = function() {
  const lines = ['Rank,Name,Code,Points,Level,GPA'];
  if (_PT.subTab === 'leaderboard' && _PT.lbRows.length) {
    _PT.lbRows.forEach((r, i) => {
      const pts = Number(r.total_points ?? r.points ?? 0);
      const lvl = r.level ?? (Math.floor(pts / 150) + 1);
      const g = r.gpa != null ? Number(r.gpa).toFixed(2) : ptCalcGPA(pts, _PT.lbMonth ? 500 : 6000).gpa;
      lines.push(`${i + 1},"${String(r.full_name || r.full_name_en || r.member_name || '').replace(/"/g, '""')}","${r.member_code || ''}",${pts},${lvl},${g}`);
    });
  } else {
    (window.A_MEMS || []).forEach((m, i) => {
      const pts = Number((_PT.monthlyMap[m.id] || {}).points || 0);
      lines.push(`${i + 1},"${_ptMemName(m).replace(/"/g, '""')}","${m.member_code || ''}",${pts},${Math.floor(pts / 150) + 1},${ptCalcGPA(pts, 500).gpa}`);
    });
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' }));
  a.download = `HBAYEF_Points_${_PT.year}_${_PT.subTab}.csv`;
  a.click();
};
