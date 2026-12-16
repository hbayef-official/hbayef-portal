/* HBAYEF Foundation OS — Points Sheet, 5.00 GPA & Leaderboard (admin-points.js) */
window._PT = window._PT || {
  subTab: 'monthly', // 'monthly' | 'leaderboard' | 'legacy'
  year: 2027,
  month: new Date().getMonth() + 1,
  lbMonth: '',
  legacyYear: 2026,
  search: '',
  monthlyMap: {},
  legacyMap: {},
  lbRows: [],
  dirtyMonthly: new Set(),
  dirtyLegacy: new Set()
};

const _PT_MONTHS = [
  'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
  'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
];

function _ptDesText(mid) {
  const raw = Array.isArray(A_DES) ? A_DES.filter(d => d.member_id === mid) : ((A_DES && A_DES[mid]) || []);
  const prim = raw.find(d => d.is_primary) || raw[0];
  return prim ? `${prim.title_full || prim.title || 'Board Member'} • ${prim.organization || 'HBAYEF'}` : 'Executive Board Member';
}

function _ptName(m) {
  return m?.full_name_en || m?.full_name || m?.name || 'Unnamed Member';
}

function _ptCalcGPA(pts, maxPts = 500) {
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
}

window.ptTierBadge = function(pts) {
  const n = Number(pts || 0);
  const lvl = Math.floor(n / 150) + 1;
  let bg = '#00388C', lbl = `LVL ${lvl}`;
  if (n >= 450) { bg = '#4FA300'; lbl = `ELITE · LVL ${lvl}`; }
  else if (n >= 300) { bg = '#00388C'; lbl = `PRO · LVL ${lvl}`; }
  else if (n < 150) { bg = '#E10600'; lbl = `START · LVL ${lvl}`; }
  return `<span style="display:inline-block;padding:2px 8px;border-radius:99px;font-size:10.5px;font-weight:800;color:#FFF;background:${bg};white-space:nowrap">${lbl}</span>`;
};

async function _ptSafeSaveMonthly(rows) {
  const res = await sb.from('member_monthly_points').upsert(rows, { onConflict: 'member_id,point_year,point_month' });
  if (!res.error) return res;
  // Fallback if unique constraint differs
  for (const r of rows) {
    const { data: ex } = await sb.from('member_monthly_points')
      .select('member_id')
      .eq('member_id', r.member_id)
      .eq('point_year', r.point_year)
      .eq('point_month', r.point_month)
      .maybeSingle();
    const op = ex
      ? await sb.from('member_monthly_points').update({ points: r.points, remarks: r.remarks, updated_at: r.updated_at })
          .eq('member_id', r.member_id).eq('point_year', r.point_year).eq('point_month', r.point_month)
      : await sb.from('member_monthly_points').insert(r);
    if (op.error) return op;
  }
  return { error: null };
}

async function _ptSafeSaveLegacy(rows) {
  let res = await sb.from('member_points_legacy').upsert(rows, { onConflict: 'member_id,legacy_year' });
  if (!res.error) return res;
  res = await sb.from('member_points_legacy').upsert(rows, { onConflict: 'member_id' });
  if (!res.error) return res;
  for (const r of rows) {
    const { data: ex } = await sb.from('member_points_legacy')
      .select('member_id').eq('member_id', r.member_id).eq('legacy_year', r.legacy_year).maybeSingle();
    const op = ex
      ? await sb.from('member_points_legacy').update({ legacy_points: r.legacy_points, note: r.note, updated_at: r.updated_at })
          .eq('member_id', r.member_id).eq('legacy_year', r.legacy_year)
      : await sb.from('member_points_legacy').insert(r);
    if (op.error) return op;
  }
  return { error: null };
}

window.mountPointsSheet = async function() {
  const host = $('ap-pts');
  if (!host) return;

  if (!document.getElementById('pt-dark-css')) {
    const st = document.createElement('style');
    st.id = 'pt-dark-css';
    st.textContent = `
      .pt-tbl{width:100%;border-collapse:collapse;font-size:12.5px}
      .pt-tbl th{text-align:left;padding:9px;color:#6DD400;background:rgba(0,56,140,.45);border-bottom:1.5px solid rgba(109,212,0,.35);white-space:nowrap}
      .pt-tbl td{padding:9px;border-bottom:1px solid rgba(255,255,255,.09);color:#E2E8F0;vertical-align:middle}
      .pt-dirty{background:rgba(79,163,0,.16)}
      .pt-prog{height:6px;width:90px;background:rgba(255,255,255,.15);border-radius:99px;overflow:hidden;margin-top:4px}
      .pt-prog i{display:block;height:100%;background:#6DD400}
    `;
    document.head.appendChild(st);
  }

  host.innerHTML = `
    <div class="card-3d stack">
      <div class="row-between">
        <div>
          <span class="badge badge-green">Cloud Synced · member_monthly_points</span>
          <h2 class="bn" style="font-size:19px;font-weight:800;color:#6DD400;margin-top:5px">⭐ মাসিক পয়েন্ট শিট, লেভেল ও লিডারবোর্ড</h2>
          <div class="bn" style="font-size:12px;color:#CBD5E1">মাসিক স্কেল: ০–৫০০ • ১৫০ পয়েন্ট = ১ লেভেল • ৫.০০ GPA • ৮৫% অ্যাওয়ার্ড ইনডেক্স</div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:7px">
          <button onclick="ptBulkSave()" class="btn btn-green bn">💾 সব পয়েন্ট সেভ করুন</button>
          <button onclick="ptExportCSV()" class="btn btn-ghost bn">⬇️ CSV</button>
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:7px">
        <button onclick="ptSwitchSub('monthly')" class="btn ${_PT.subTab==='monthly'?'btn-green':'btn-royal'} bn">📅 মাসিক এন্ট্রি (০–৫০০)</button>
        <button onclick="ptSwitchSub('leaderboard')" class="btn ${_PT.subTab==='leaderboard'?'btn-green':'btn-royal'} bn">🏆 লিডারবোর্ড ও ৮৫% অ্যাওয়ার্ড</button>
        <button onclick="ptSwitchSub('legacy')" class="btn ${_PT.subTab==='legacy'?'btn-green':'btn-royal'} bn">📦 ২০২৬ লেগ্যাসি পয়েন্ট</button>
      </div>

      <div id="pt-bar" style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"></div>
      <div id="pt-msg" class="hidden bn" style="padding:10px 12px;border-radius:10px;font-size:12.5px"></div>
      <div id="pt-body" style="overflow-x:auto"><div class="bn" style="padding:20px;text-align:center;color:#A6F456">ডাটা লোড হচ্ছে...</div></div>
    </div>`;

  await ptReloadData();
};

function _ptBanner(text, isErr) {
  const el = $('pt-msg');
  if (!el) return;
  if (!text) { el.classList.add('hidden'); return; }
  el.classList.remove('hidden');
  el.style.background = isErr ? 'rgba(225,6,0,.22)' : 'rgba(79,163,0,.22)';
  el.style.border = `1px solid ${isErr ? '#E10600' : '#6DD400'}`;
  el.style.color = isErr ? '#FECACA' : '#ECFCCB';
  el.textContent = text;
}

window.ptSwitchSub = async function(tab) {
  _PT.subTab = tab;
  _PT.dirtyMonthly.clear();
  _PT.dirtyLegacy.clear();
  await mountPointsSheet();
};

window.ptReloadData = async function() {
  _ptBanner('', false);
  const bar = $('pt-bar');
  const yrList = [2026, 2027, 2028, 2029].map(y => `<option value="${y}" ${(_PT.subTab==='legacy'?_PT.legacyYear:_PT.year)===y?'selected':''}>${y}</option>`).join('');
  const mnList = _PT_MONTHS.map((m, i) => `<option value="${i+1}" ${_PT.month===(i+1)?'selected':''}>${m}</option>`).join('');
  const lbMn = `<option value="">সারা বছর (Yearly)</option>` + _PT_MONTHS.map((m, i) => `<option value="${i+1}" ${String(_PT.lbMonth)===String(i+1)?'selected':''}>${m}</option>`).join('');

  if (bar) {
    if (_PT.subTab === 'monthly') {
      bar.innerHTML = `
        <select class="inp" style="width:auto" onchange="_PT.year=+this.value;ptReloadData()">${yrList}</select>
        <select class="inp" style="width:auto" onchange="_PT.month=+this.value;ptReloadData()">${mnList}</select>
        <input class="inp" style="flex:1;min-width:170px" placeholder="নাম বা কোড খুঁজুন..." value="${esc(_PT.search)}" oninput="_PT.search=this.value.trim().toLowerCase();ptRenderCurrent()" />
        <button class="btn btn-ghost bn" onclick="ptReloadData()">রিফ্রেশ</button>`;
    } else if (_PT.subTab === 'leaderboard') {
      bar.innerHTML = `
        <select class="inp" style="width:auto" onchange="_PT.year=+this.value;ptReloadData()">${yrList}</select>
        <select class="inp" style="width:auto" onchange="_PT.lbMonth=this.value;ptReloadData()">${lbMn}</select>
        <input class="inp" style="flex:1;min-width:170px" placeholder="লিডারবোর্ড খুঁজুন..." value="${esc(_PT.search)}" oninput="_PT.search=this.value.trim().toLowerCase();ptRenderCurrent()" />
        <button class="btn btn-ghost bn" onclick="ptReloadData()">রিফ্রেশ</button>`;
    } else {
      bar.innerHTML = `
        <select class="inp" style="width:auto" onchange="_PT.legacyYear=+this.value;ptReloadData()">${yrList}</select>
        <input class="inp" style="flex:1;min-width:170px" placeholder="মেম্বার খুঁজুন..." value="${esc(_PT.search)}" oninput="_PT.search=this.value.trim().toLowerCase();ptRenderCurrent()" />
        <button class="btn btn-ghost bn" onclick="ptReloadData()">রিফ্রেশ</button>`;
    }
  }

  try {
    if (_PT.subTab === 'monthly') {
      const { data, error } = await sb.from('member_monthly_points')
        .select('member_id,point_year,point_month,points,remarks,updated_at')
        .eq('point_year', _PT.year).eq('point_month', _PT.month);
      if (error) _ptBanner('লোড এরর: ' + error.message, true);
      _PT.monthlyMap = {};
      (data || []).forEach(r => { _PT.monthlyMap[r.member_id] = r; });
    } else if (_PT.subTab === 'legacy') {
      const { data, error } = await sb.from('member_points_legacy')
        .select('member_id,legacy_year,legacy_points,note,updated_at')
        .eq('legacy_year', _PT.legacyYear);
      if (error) _ptBanner('লোড এরর: ' + error.message, true);
      _PT.legacyMap = {};
      (data || []).forEach(r => { _PT.legacyMap[r.member_id] = r; });
    } else {
      const { data, error } = await sb.rpc('get_points_leaderboard', {
        p_year: _PT.year, p_month: _PT.lbMonth ? Number(_PT.lbMonth) : null
      });
      if (!error && Array.isArray(data) && data.length) {
        _PT.lbRows = data;
      } else {
        let q = sb.from('member_monthly_points').select('member_id,points').eq('point_year', _PT.year);
        if (_PT.lbMonth) q = q.eq('point_month', Number(_PT.lbMonth));
        const { data: raw } = await q;
        const sums = {};
        (raw || []).forEach(r => { sums[r.member_id] = (sums[r.member_id] || 0) + Number(r.points || 0); });
        _PT.lbRows = (A_MEMS || []).filter(m => m.status !== 'Former').map(m => ({
          member_id: m.id, full_name: _ptName(m), member_code: m.member_code || '', total_points: sums[m.id] || 0
        })).sort((a, b) => b.total_points - a.total_points);
      }
    }
  } catch (e) {
    _ptBanner('ডাটাবেজ সংযোগ ত্রুটি: ' + e.message, true);
  }
  ptRenderCurrent();
};

window.ptRenderCurrent = function() {
  const body = $('pt-body');
  if (!body) return;
  const activeMems = (A_MEMS || []).filter(m => m.status !== 'Former').filter(m => {
    if (!_PT.search) return true;
    return `${_ptName(m)} ${m.full_name_bn||''} ${m.member_code||''} ${_ptDesText(m.id)}`.toLowerCase().includes(_PT.search);
  });

  if (_PT.subTab === 'monthly') {
    const trs = activeMems.map((m, i) => {
      const rec = _PT.monthlyMap[m.id] || {};
      const pts = rec.points ?? '';
      const g = _ptCalcGPA(pts || 0, 500);
      return `<tr id="ptr-${m.id}" class="${_PT.dirtyMonthly.has(m.id)?'pt-dirty':''}">
        <td>${i + 1}</td>
        <td>
          <div style="font-weight:800;color:#FFF">${esc(_ptName(m))}</div>
          <div style="font-size:11px;color:#A6F456">${esc(m.member_code || 'No ID')} • ${esc(_ptDesText(m.id))}</div>
        </td>
        <td><input id="ptv-${m.id}" type="number" min="0" max="500" class="inp" style="width:86px;font-weight:800" value="${pts}" placeholder="0-500" oninput="ptOnMonthlyInput('${m.id}')" /></td>
        <td id="ptg-${m.id}"><b style="color:#6DD400">${g.gpa}</b> (${g.grade})<div style="margin-top:3px">${ptTierBadge(pts || 0)}</div></td>
        <td><input id="ptm-${m.id}" class="inp" style="width:155px" value="${esc(rec.remarks || '')}" placeholder="মন্তব্য" oninput="ptOnMonthlyInput('${m.id}')" /></td>
        <td><button class="btn btn-green bn" style="padding:6px 11px;font-size:12px" onclick="ptSaveOneMonthly('${m.id}')">সেভ</button></td>
      </tr>`;
    }).join('');

    body.innerHTML = `<table class="pt-tbl">
      <thead><tr><th>#</th><th>মেম্বার ও পদবী</th><th>পয়েন্ট (০–৫০০)</th><th>GPA ও লেভেল</th><th>মন্তব্য</th><th>সেভ</th></tr></thead>
      <tbody>${trs || '<tr><td colspan="6" class="bn" style="text-align:center;padding:18px;color:#94A3B8">কোনো মেম্বার পাওয়া যায়নি</td></tr>'}</tbody>
    </table>`;
    return;
  }

  if (_PT.subTab === 'legacy') {
    const trs = activeMems.map((m, i) => {
      const rec = _PT.legacyMap[m.id] || {};
      return `<tr id="ptlr-${m.id}" class="${_PT.dirtyLegacy.has(m.id)?'pt-dirty':''}">
        <td>${i + 1}</td>
        <td><b style="color:#FFF">${esc(_ptName(m))}</b><div style="font-size:11px;color:#A6F456">${esc(m.member_code || '')}</div></td>
        <td><input id="ptlv-${m.id}" type="number" min="0" class="inp" style="width:105px;font-weight:800" value="${rec.legacy_points ?? ''}" placeholder="0" oninput="_PT.dirtyLegacy.add('${m.id}');$('ptlr-${m.id}')?.classList.add('pt-dirty')" /></td>
        <td><input id="ptln-${m.id}" class="inp" style="width:185px" value="${esc(rec.note || '')}" placeholder="২০২৬ আর্কাইভ নোট" oninput="_PT.dirtyLegacy.add('${m.id}');$('ptlr-${m.id}')?.classList.add('pt-dirty')" /></td>
        <td><button class="btn btn-green bn" style="padding:6px 11px;font-size:12px" onclick="ptSaveOneLegacy('${m.id}')">সেভ</button></td>
      </tr>`;
    }).join('');

    body.innerHTML = `<table class="pt-tbl">
      <thead><tr><th>#</th><th>মেম্বার</th><th>লেগ্যাসি পয়েন্ট (${_PT.legacyYear})</th><th>নোট</th><th>সেভ</th></tr></thead>
      <tbody>${trs || '<tr><td colspan="5" class="bn" style="text-align:center;padding:18px;color:#94A3B8">কোনো মেম্বার নেই</td></tr>'}</tbody>
    </table>`;
    return;
  }

  const maxPts = Math.max(1, ..._PT.lbRows.map(r => Number(r.total_points ?? r.points ?? 0)));
  const scale = _PT.lbMonth ? 500 : 6000;
  const rows = _PT.lbRows.filter(r => !_PT.search || `${r.full_name||r.member_name||''} ${r.member_code||''}`.toLowerCase().includes(_PT.search));

  const trs = rows.map((r, i) => {
    const pts = Number(r.total_points ?? r.points ?? 0);
    const lvl = r.level ?? (Math.floor(pts / 150) + 1);
    const rem = 150 - (pts % 150);
    const pct = Math.round(((pts % 150) / 150) * 100);
    const g = r.gpa ? { gpa: Number(r.gpa).toFixed(2), grade: r.grade || '' } : _ptCalcGPA(pts, scale);
    const aw85 = ((pts / maxPts) * 85).toFixed(2);
    const rkBg = i === 0 ? '#4FA300' : (i === 1 ? '#00388C' : (i === 2 ? '#E10600' : '#475569'));
    return `<tr>
      <td><span style="display:inline-block;min-width:26px;text-align:center;padding:3px 7px;border-radius:7px;background:${rkBg};color:#FFF;font-weight:800">#${i+1}</span></td>
      <td><b style="color:#FFF">${esc(r.full_name || r.member_name || 'Member')}</b><div style="font-size:11px;color:#A6F456">${esc(r.member_code || '')}</div></td>
      <td style="font-size:15px;font-weight:900;color:#6DD400">${pts}</td>
      <td><b>Level ${lvl}</b> <span style="font-size:11px;color:#94A3B8">(+${rem})</span><div class="pt-prog"><i style="width:${pct}%"></i></div></td>
      <td><b>${g.gpa}</b> ${g.grade ? '(' + esc(g.grade) + ')' : ''}</td>
      <td><b style="color:#6DD400">${aw85}</b> / 85</td>
    </tr>`;
  }).join('');

  body.innerHTML = `<table class="pt-tbl">
    <thead><tr><th>র‍্যাংক</th><th>মেম্বার</th><th>মোট পয়েন্ট</th><th>লেভেল (১৫০/লেভেল)</th><th>GPA</th><th>অ্যাওয়ার্ড (৮৫%)</th></tr></thead>
    <tbody>${trs || '<tr><td colspan="6" class="bn" style="text-align:center;padding:18px;color:#94A3B8">কোনো পয়েন্ট ডাটা পাওয়া যায়নি</td></tr>'}</tbody>
  </table>`;
};

window.ptOnMonthlyInput = function(mid) {
  const inp = $('ptv-' + mid);
  if (!inp) return;
  let v = Number(inp.value);
  if (v > 500) { v = 500; inp.value = 500; }
  if (v < 0) { v = 0; inp.value = 0; }
  _PT.dirtyMonthly.add(mid);
  $('ptr-' + mid)?.classList.add('pt-dirty');
  const g = _ptCalcGPA(v || 0, 500);
  const cell = $('ptg-' + mid);
  if (cell) cell.innerHTML = `<b style="color:#6DD400">${g.gpa}</b> (${g.grade})<div style="margin-top:3px">${ptTierBadge(v || 0)}</div>`;
};

window.ptSaveOneMonthly = async function(mid) {
  const pts = Math.min(500, Math.max(0, Number($('ptv-' + mid)?.value || 0)));
  const remarks = ($('ptm-' + mid)?.value || '').trim();
  const row = { member_id: mid, point_year: _PT.year, point_month: _PT.month, points: pts, remarks, updated_at: new Date().toISOString() };
  const { error } = await _ptSafeSaveMonthly([row]);
  if (error) {
    _ptBanner('সেভ ব্যর্থ হয়েছে: ' + error.message, true);
    return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  }
  _PT.monthlyMap[mid] = row;
  _PT.dirtyMonthly.delete(mid);
  $('ptr-' + mid)?.classList.remove('pt-dirty');
  _ptBanner(`সফলভাবে ${_PT_MONTHS[_PT.month - 1]} ${_PT.year}-এ ${pts} পয়েন্ট ডাটাবেজে সেভ হয়েছে!`, false);
  hbToast('মাসিক পয়েন্ট সেভ হয়েছে!', 'success');
};

window.ptSaveOneLegacy = async function(mid) {
  const legacy_points = Math.max(0, Number($('ptlv-' + mid)?.value || 0));
  const note = ($('ptln-' + mid)?.value || '').trim();
  const row = { member_id: mid, legacy_year: _PT.legacyYear, legacy_points, note, updated_at: new Date().toISOString() };
  const { error } = await _ptSafeSaveLegacy([row]);
  if (error) {
    _ptBanner('লেগ্যাসি সেভ ব্যর্থ: ' + error.message, true);
    return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  }
  _PT.legacyMap[mid] = row;
  _PT.dirtyLegacy.delete(mid);
  $('ptlr-' + mid)?.classList.remove('pt-dirty');
  _ptBanner(`সফলভাবে ${_PT.legacyYear} লেগ্যাসি পয়েন্ট (${legacy_points}) সেভ হয়েছে!`, false);
  hbToast('লেগ্যাসি পয়েন্ট সেভ হয়েছে!', 'success');
};

window.ptBulkSave = async function() {
  if (_PT.subTab === 'monthly') {
    if (!_PT.dirtyMonthly.size) return hbToast('কোনো নতুন পরিবর্তন নেই।');
    const rows = Array.from(_PT.dirtyMonthly).map(mid => ({
      member_id: mid, point_year: _PT.year, point_month: _PT.month,
      points: Math.min(500, Math.max(0, Number($('ptv-' + mid)?.value || 0))),
      remarks: ($('ptm-' + mid)?.value || '').trim(),
      updated_at: new Date().toISOString()
    }));
    const { error } = await _ptSafeSaveMonthly(rows);
    if (error) { _ptBanner('বাল্ক সেভ ব্যর্থ: ' + error.message, true); return hbToast('ব্যর্থ: ' + error.message, 'error'); }
    rows.forEach(r => { _PT.monthlyMap[r.member_id] = r; $('ptr-' + r.member_id)?.classList.remove('pt-dirty'); });
    _PT.dirtyMonthly.clear();
    _ptBanner(`${rows.length} জন মেম্বারের মাসিক পয়েন্ট একসাথে ডাটাবেজে সেভ হয়েছে!`, false);
    hbToast(`${rows.length} জনের পয়েন্ট সেভ হয়েছে!`, 'success');
  } else if (_PT.subTab === 'legacy') {
    if (!_PT.dirtyLegacy.size) return hbToast('কোনো নতুন পরিবর্তন নেই।');
    const rows = Array.from(_PT.dirtyLegacy).map(mid => ({
      member_id: mid, legacy_year: _PT.legacyYear,
      legacy_points: Math.max(0, Number($('ptlv-' + mid)?.value || 0)),
      note: ($('ptln-' + mid)?.value || '').trim(),
      updated_at: new Date().toISOString()
    }));
    const { error } = await _ptSafeSaveLegacy(rows);
    if (error) { _ptBanner('লেগ্যাসি সেভ ব্যর্থ: ' + error.message, true); return hbToast('ব্যর্থ: ' + error.message, 'error'); }
    rows.forEach(r => { _PT.legacyMap[r.member_id] = r; $('ptlr-' + r.member_id)?.classList.remove('pt-dirty'); });
    _PT.dirtyLegacy.clear();
    _ptBanner(`${rows.length} জনের লেগ্যাসি পয়েন্ট সেভ হয়েছে!`, false);
    hbToast(`${rows.length} জনের লেগ্যাসি পয়েন্ট সেভ হয়েছে!`, 'success');
  } else {
    hbToast('পয়েন্ট সেভ করতে "মাসিক এন্ট্রি" বা "লেগ্যাসি" ট্যাবে যান।');
  }
};

window.ptExportCSV = function() {
  const lines = ['Rank,Name,Code,Points,Level,GPA'];
  if (_PT.subTab === 'leaderboard' && _PT.lbRows.length) {
    _PT.lbRows.forEach((r, i) => {
      const pts = Number(r.total_points ?? r.points ?? 0);
      const g = _ptCalcGPA(pts, _PT.lbMonth ? 500 : 6000).gpa;
      lines.push(`${i+1},"${(r.full_name||r.member_name||'').replace(/"/g,'""')}","${r.member_code||''}",${pts},${Math.floor(pts/150)+1},${g}`);
    });
  } else {
    (A_MEMS || []).filter(m => m.status !== 'Former').forEach((m, i) => {
      const pts = Number((_PT.monthlyMap[m.id] || {}).points || 0);
      lines.push(`${i+1},"${_ptName(m).replace(/"/g,'""')}","${m.member_code||''}",${pts},${Math.floor(pts/150)+1},${_ptCalcGPA(pts,500).gpa}`);
    });
  }
  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `HBAYEF_Points_${_PT.year}_${_PT.subTab}.csv`;
  a.click();
};
