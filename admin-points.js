/* HBAYEF Foundation OS — 3-Rank Points Engine, Supreme Authority Toggle & Executive Marksheet (admin-points.js) */
window._PT = window._PT || {
  subTab: 'entry', // 'entry' | 'rank' | 'legacy' | 'supreme'
  year: new Date().getFullYear() >= 2027 ? new Date().getFullYear() : 2027,
  month: new Date().getFullYear() >= 2027 ? (new Date().getMonth() + 1) : 1,
  search: '',
  monthMap: {},
  legacyMap: {},
  lbRows: []
};

const _PT_MONTHS = ['জানুয়ারি','ফেব্রুয়ারি','মার্চ','এপ্রিল','মে','জুন','জুলাই','আগস্ট','সেপ্টেম্বর','অক্টোবর','নভেম্বর','ডিসেম্বর'];

function _ptGPA(pts, maxPts = 500) {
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

function _ptDes(mid) {
  const raw = Array.isArray(window.A_DES) ? A_DES.filter(d => String(d.member_id) === String(mid)) : ((window.A_DES && A_DES[mid]) || []);
  const p = raw.find(d => d.is_primary) || raw[0];
  return p ? `${p.title_full || p.title || 'Board Member'} • ${p.organization || 'HBAYEF'}` : 'Executive Board Member • HBAYEF';
}

function _ptActiveMembers(includeSupreme = false) {
  return (window.A_MEMS || []).filter(m => m.status !== 'Former' && (includeSupreme || m.is_supreme_authority !== true));
}

window.ptToggleSupreme = async function (mid, nextVal) {
  const { error } = await sb.from('members').update({ is_supreme_authority: !!nextVal }).eq('id', mid);
  if (error) return hbToast('আপডেট ব্যর্থ: ' + error.message, 'error');
  const m = (window.A_MEMS || []).find(x => String(x.id) === String(mid));
  if (m) m.is_supreme_authority = !!nextVal;
  hbToast(nextVal ? 'Supreme Authority চালু হয়েছে (পয়েন্ট ও র‍্যাংক থেকে বাদ দেওয়া হয়েছে)।' : 'Supreme Authority বন্ধ করা হয়েছে (স্বাভাবিক পয়েন্ট চালু)।', 'success');
  if (typeof window.mountPointsSheet === 'function' && !$('ap-pts')?.classList.contains('hidden')) await mountPointsSheet();
  _ptInjectMemberListToggles();
};

// Auto-attach subtle Supreme Authority toggle beside every member in the Members Tab (without editing admin.js)
function _ptInjectMemberListToggles() {
  const grid = $('m-grid');
  if (!grid || !Array.isArray(window.A_MEMS)) return;
  const mapByCode = {};
  window.A_MEMS.forEach(m => { if (m.member_code) mapByCode[String(m.member_code).toUpperCase()] = m; });
  Array.from(grid.children).forEach(card => {
    if (card.querySelector('.hb-sup-wrap')) card.querySelector('.hb-sup-wrap').remove();
    const txt = card.textContent || '';
    const hit = window.A_MEMS.find(m => (m.member_code && txt.includes(m.member_code)) || (m.email && txt.includes(m.email)));
    if (!hit || hit.status === 'Former') return;
    const isSup = hit.is_supreme_authority === true;
    const bar = document.createElement('div');
    bar.className = 'hb-sup-wrap';
    bar.style.cssText = 'margin-top:8px;padding-top:7px;border-top:1px dashed rgba(255,255,255,.14);display:flex;justify-content:space-between;align-items:center;gap:6px';
    bar.innerHTML = `<span class="bn" style="font-size:11px;color:${isSup ? '#6DD400' : '#94A3B8'};font-weight:700">${isSup ? '🛡️ সুপ্রিম অথরিটি (পয়েন্টমুক্ত)' : 'স্বাভাবিক মেম্বার (পয়েন্ট চালু)'}</span>
      <button type="button" onclick="ptToggleSupreme('${hit.id}',${!isSup})" class="btn ${isSup ? 'btn-green' : 'btn-ghost'} bn" style="padding:3px 9px;font-size:10.5px">${isSup ? 'বন্ধ করুন' : 'সুপ্রিম অথরিটি করুন'}</button>`;
    card.appendChild(bar);
  });
}

(function hookMembersRender() {
  const attach = () => {
    if (typeof window.renderMembers === 'function' && !window.renderMembers.__hbSupWrapped) {
      const orig = window.renderMembers;
      window.renderMembers = function () {
        const r = orig.apply(this, arguments);
        setTimeout(_ptInjectMemberListToggles, 60);
        return r;
      };
      window.renderMembers.__hbSupWrapped = true;
      setTimeout(_ptInjectMemberListToggles, 300);
    }
  };
  window.addEventListener('DOMContentLoaded', () => setTimeout(attach, 400));
  setTimeout(attach, 900);
})();

window.mountPointsSheet = async function () {
  const host = $('ap-pts');
  if (!host) return;
  host.innerHTML = '<div class="card-3d bn" style="text-align:center;color:#A6F456">পয়েন্ট শিট ও ৩-র‍্যাংক লিডারবোর্ড লোড হচ্ছে...</div>';

  // Refresh supreme flags from DB
  try {
    const { data: flags } = await sb.from('members').select('id,is_supreme_authority');
    if (Array.isArray(flags) && Array.isArray(window.A_MEMS)) {
      const fm = {}; flags.forEach(f => { fm[f.id] = f.is_supreme_authority === true; });
      window.A_MEMS.forEach(m => { if (m.id in fm) m.is_supreme_authority = fm[m.id]; });
    }
  } catch (_) {}

  const [mRes, lRes, lbRes] = await Promise.allSettled([
    sb.from('member_monthly_points').select('*').eq('point_year', _PT.year).eq('point_month', _PT.month),
    sb.from('member_points_legacy').select('*'),
    sb.rpc('get_points_leaderboard', { p_year: _PT.year, p_month: _PT.month })
  ]);

  _PT.monthMap = {};
  if (mRes.status === 'fulfilled' && Array.isArray(mRes.value.data)) {
    mRes.value.data.forEach(r => { _PT.monthMap[r.member_id] = r; });
  }
  _PT.legacyMap = {};
  if (lRes.status === 'fulfilled' && Array.isArray(lRes.value.data)) {
    lRes.value.data.forEach(r => { _PT.legacyMap[r.member_id] = r; });
  }
  _PT.lbRows = (lbRes.status === 'fulfilled' && Array.isArray(lbRes.value.data)) ? lbRes.value.data : [];

  ptRenderShell();
};
window.renderPointsSheet = window.mountPointsSheet;
window.ptSwitchSub = async function (t) { _PT.subTab = t; await mountPointsSheet(); };

window.ptRenderShell = function () {
  const host = $('ap-pts'); if (!host) return;
  const supCnt = (window.A_MEMS || []).filter(m => m.status !== 'Former' && m.is_supreme_authority === true).length;

  host.innerHTML = `
    <div class="stack">
      <div class="card-3d row-between">
        <div>
          <span class="badge badge-green">3-Tier Points &amp; Rank OS</span>
          <h2 class="bn" style="font-size:19px;font-weight:800;color:#6DD400;margin-top:5px">📊 মাসিক পয়েন্ট, ৩-র‍্যাংক ও সুপ্রিম অথরিটি</h2>
          <div class="bn" style="font-size:12px;color:#CBD5E1">মাসিক (০–৫০০) → অটো বার্ষিক যোগফল → বছর শেষে অটো টোটাল • প্রতি ১৫০ পয়েন্টে ১ লেভেল</div>
        </div>
        <button onclick="mountPointsSheet()" class="btn btn-ghost bn">↻ রিফ্রেশ</button>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:7px">
        <button onclick="ptSwitchSub('entry')" class="btn ${_PT.subTab === 'entry' ? 'btn-green' : 'btn-royal'} bn">📝 মাসিক পয়েন্ট এন্ট্রি</button>
        <button onclick="ptSwitchSub('rank')" class="btn ${_PT.subTab === 'rank' ? 'btn-green' : 'btn-royal'} bn">🏆 ৩-র‍্যাংক লিডারবোর্ড</button>
        <button onclick="ptSwitchSub('legacy')" class="btn ${_PT.subTab === 'legacy' ? 'btn-green' : 'btn-royal'} bn">📦 ২০২৬ লেগ্যাসি</button>
        <button onclick="ptSwitchSub('supreme')" class="btn ${_PT.subTab === 'supreme' ? 'btn-green' : 'btn-royal'} bn">🛡️ সুপ্রিম অথরিটি (${supCnt})</button>
      </div>

      <div id="pt-body"></div>
    </div>`;

  if (_PT.subTab === 'entry') ptRenderEntry();
  else if (_PT.subTab === 'rank') ptRenderLeaderboard();
  else if (_PT.subTab === 'legacy') ptRenderLegacy();
  else ptRenderSupremeManager();
};

window.ptRenderEntry = function () {
  const body = $('pt-body'); if (!body) return;
  const q = (_PT.search || '').toLowerCase();
  const mems = _ptActiveMembers(false).filter(m => !q || `${m.full_name_en || ''} ${m.full_name_bn || ''} ${m.member_code || ''}`.toLowerCase().includes(q));

  const rows = mems.map((m, idx) => {
    const rec = _PT.monthMap[m.id] || {};
    const val = rec.points ?? '';
    const rem = rec.remarks || '';
    const g = _ptGPA(val || 0, 500);
    return `<tr data-mid="${m.id}">
      <td style="font-weight:800;color:#94A3B8">${idx + 1}</td>
      <td><b style="color:#FFF">${esc(m.full_name_en)}</b><div class="bn" style="font-size:11.5px;color:#A6F456">${esc(m.full_name_bn || '')}</div><div style="font-size:10.5px;color:#94A3B8">${esc(m.member_code || '')} • ${esc(_ptDes(m.id))}</div></td>
      <td><input type="number" min="0" max="500" step="1" class="inp pt-in-pts" data-mid="${m.id}" value="${val}" placeholder="0-500" style="width:92px;font-weight:800;text-align:center" oninput="ptLivePreview(this)" /></td>
      <td class="pt-gpa-cell" style="white-space:nowrap"><b style="color:#6DD400">${g.gpa}</b> <span style="font-size:11px;color:#CBD5E1">(${g.grade})</span></td>
      <td><input type="text" class="inp bn pt-in-rem" data-mid="${m.id}" value="${esc(rem)}" placeholder="মন্তব্য..." style="min-width:130px" /></td>
    </tr>`;
  }).join('');

  body.innerHTML = `<div class="card-3d stack">
    <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
      <select class="inp" style="width:105px" onchange="_PT.year=+this.value;mountPointsSheet()">
        ${[2026, 2027, 2028, 2029, 2030].map(y => `<option value="${y}" ${_PT.year === y ? 'selected' : ''}>${y}</option>`).join('')}
      </select>
      <select class="inp" style="width:135px" onchange="_PT.month=+this.value;mountPointsSheet()">
        ${_PT_MONTHS.map((mn, i) => `<option value="${i + 1}" ${_PT.month === (i + 1) ? 'selected' : ''}>${mn}</option>`).join('')}
      </select>
      <input class="inp" style="flex:1;min-width:160px" placeholder="নাম বা কোড খুঁজুন..." value="${esc(_PT.search)}" oninput="_PT.search=this.value;ptRenderEntry()" />
      <button onclick="ptSaveMonthlyBatch()" class="btn btn-green bn">💾 সব পয়েন্ট সেভ করুন</button>
    </div>
    <div style="overflow-x:auto">
      <table style="width:100%;border-collapse:collapse;font-size:12.5px">
        <thead><tr style="border-bottom:1.5px solid rgba(109,212,0,.35);color:#6DD400;text-align:left"><th style="padding:8px">#</th><th style="padding:8px">মেম্বার (সুপ্রিম অথরিটি বাদে)</th><th style="padding:8px">পয়েন্ট (০–৫০০)</th><th style="padding:8px">GPA</th><th style="padding:8px">মন্তব্য</th></tr></thead>
        <tbody>${rows || '<tr><td colspan="5" class="bn" style="text-align:center;color:#94A3B8;padding:18px">কোনো মেম্বার পাওয়া যায়নি।</td></tr>'}</tbody>
      </table>
    </div>
  </div>`;
};

window.ptLivePreview = function (inp) {
  let v = Number(inp.value || 0);
  if (v > 500) { v = 500; inp.value = 500; }
  if (v < 0) { v = 0; inp.value = 0; }
  const g = _ptGPA(v, 500);
  const cell = inp.closest('tr')?.querySelector('.pt-gpa-cell');
  if (cell) cell.innerHTML = `<b style="color:#6DD400">${g.gpa}</b> <span style="font-size:11px;color:#CBD5E1">(${g.grade})</span>`;
};

window.ptSaveMonthlyBatch = async function () {
  const ptsInputs = document.querySelectorAll('.pt-in-pts');
  const payload = [];
  ptsInputs.forEach(inp => {
    const mid = inp.dataset.mid;
    const raw = String(inp.value ?? '').trim();
    const rem = (document.querySelector(`.pt-in-rem[data-mid="${mid}"]`)?.value || '').trim();
    if (raw === '' && !_PT.monthMap[mid]) return;
    const pts = Math.min(500, Math.max(0, Number(raw || 0)));
    payload.push({ member_id: mid, point_year: _PT.year, point_month: _PT.month, points: pts, remarks: rem || null, updated_at: new Date().toISOString() });
  });
  if (!payload.length) return hbToast('সেভ করার মতো কোনো পয়েন্ট পরিবর্তন নেই।', 'error');
  const { error } = await sb.from('member_monthly_points').upsert(payload, { onConflict: 'member_id,point_year,point_month' });
  if (error) return hbToast('সেভ ব্যর্থ: ' + error.message, 'error');
  hbToast(`${payload.length} জন মেম্বারের ${_PT_MONTHS[_PT.month - 1]} ${_PT.year} পয়েন্ট সেভ হয়েছে!`, 'success');
  await mountPointsSheet();
};
