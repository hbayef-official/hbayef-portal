/* HBAYEF Election Hub — CEC Double-Lock Result Publication & Official Auto/Custom Notices */
let PREVIEW_DATA = null;

async function renderCECResultsTab() {
  const { data } = await sb.rpc('get_election_preview_results', { p_election_id: EA_CUR.id });
  PREVIEW_DATA = data;
  if (!data?.success) {
    $('tab-results').innerHTML = `<div class="card-3d bn" style="color:#FCA5A5">${esc(data?.error || 'ফলাফল লোড করা যায়নি')}</div>`;
    return;
  }

  const rows = data.results || [];
  const isPub = EA_CUR.status === 'published';
  $('tab-results').innerHTML = `
    <div class="grid-4">
      <div class="stat-card"><div class="stat-num">${data.eligible}</div><div class="bn" style="font-size:12px;color:#A7F3D0">মোট ভোটার</div></div>
      <div class="stat-card"><div class="stat-num" style="color:#6DD400">${data.voted}</div><div class="bn" style="font-size:12px;color:#A7F3D0">ভোট দিয়েছেন</div></div>
      <div class="stat-card"><div class="stat-num" style="color:#FCA5A5">${data.not_voted}</div><div class="bn" style="font-size:12px;color:#A7F3D0">দেননি</div></div>
      <div class="stat-card"><div class="stat-num">${data.turnout_pct}%</div><div class="bn" style="font-size:12px;color:#A7F3D0">উপস্থিতি</div></div>
    </div>

    <div class="card-3d stack">
      <div class="row-between">
        <h3 class="bn" style="color:#F5DC7B;font-size:17px;font-weight:800">📊 ফলাফল প্রিভিউ — ${esc(EA_CUR.title)}</h3>
        <span class="badge ${isPub ? 'badge-green' : 'badge-gold'}">${esc(EA_CUR.status).toUpperCase()}</span>
      </div>
      <div class="stack">${rows.map((r, i) => {
        const rank = i + 1;
        const post = EA_CUR.election_type === 'central_leadership' && rank <= 3
          ? (rank === 1 ? '🥇 President' : (rank === 2 ? '🥈 Vice President' : '🥉 Board Administration, Discipline & Member Affairs Commissioner')) : `#${rank}`;
        return `<div class="row-between" style="padding:11px 14px;border-radius:12px;background:rgba(2,18,14,.78);border:1px solid ${rank <= 3 ? '#D4AF37' : 'rgba(255,255,255,.1)'}">
          <div style="display:flex;gap:12px;align-items:center">
            <img src="${esc(r.photo_url || '')}" style="width:46px;height:54px;object-fit:contain;border-radius:8px;background:#fff">
            <div><b>${esc(r.full_name || r.name)}</b> ${r.symbol_name ? `<span style="font-size:11.5px;color:#F5DC7B">(${esc(r.symbol_name)})</span>` : ''}<div style="font-size:11.5px;color:#6DD400;font-weight:700">${post}</div></div>
          </div>
          <div style="text-align:right"><b style="font-size:18px;color:#F5DC7B">${r.votes} ভোট</b>${r.percent !== undefined ? `<div style="font-size:11.5px;color:#A7F3D0">${r.percent}%</div>` : ''}</div>
        </div>`;
      }).join('') || '<div class="bn" style="font-size:13px;color:#94A3B8">কোনো প্রার্থী বা ভোট নেই।</div>'}</div>

      ${!isPub ? `<div style="margin-top:10px;padding:14px;border-radius:14px;background:rgba(6,78,59,.45);border:1.5px solid #D4AF37" class="stack">
        <label class="bn" style="display:flex;gap:8px;align-items:center;font-size:13.5px;color:#FEF08A;font-weight:700">
          <input id="pub-confirm-chk" type="checkbox" onchange="$('pub-final-btn').disabled=!this.checked" style="width:18px;height:18px;accent-color:#6DD400">
          আমি ফলাফল যাচাই করেছি এবং চূড়ান্তভাবে প্রকাশ করতে চাই (ডাবল-কনফার্মেশন লক)
        </label>
        <div><button id="pub-final-btn" onclick="publishFinalResult()" disabled class="btn el-gold bn" style="padding:11px 22px;font-size:14px">📢 চূড়ান্ত ফলাফল প্রকাশ করুন (Publish Final Result)</button></div>
      </div>` : '<div class="badge badge-green bn" style="align-self:flex-start">✔ চূড়ান্ত ফলাফল প্রকাশিত ও লক করা হয়েছে</div>'}
    </div>`;
}

async function publishFinalResult() {
  const btn = $('pub-final-btn'); btn.disabled = true; btn.textContent = 'প্রকাশ হচ্ছে...';
  const { data, error } = await sb.rpc('publish_election_results', { p_election_id: EA_CUR.id });
  if (error || !data?.success) { btn.disabled = false; btn.textContent = '📢 চূড়ান্ত ফলাফল প্রকাশ করুন'; return hbToast(error?.message || data?.error || 'ব্যর্থ', 'error'); }
  hbToast('🎉 চূড়ান্ত ফলাফল প্রকাশিত হয়েছে! শীর্ষ ৩ জনের ৪ মাসের প্রোফাইল ও লিডারশিপ হিস্ট্রি আপডেট হয়েছে।', 'success');
  await eaReloadAll();
}

/* OFFICIAL NOTICES: Internal Auto EC, Internal Auto CEC & Public Custom Notice Builder */
function renderNoticesTab() {
  const canEC = EA_ROLE === 'super_admin' || EA_ROLE === 'ec';
  const canCEC = EA_ROLE === 'super_admin' || EA_ROLE === 'cec';
  const memoAuto = `HBAYEF-${new Date().getFullYear()}-${String(EA_NOTICES.length + 1).padStart(3, '0')}`;

  $('tab-notices').innerHTML = `
    <div class="card-3d stack">
      <h3 class="bn" style="color:#F5DC7B;font-size:16.5px;font-weight:800">⚡ অটো অফিশিয়াল নোটিশ জেনারেটর (ইন্টারনাল — কখনোই পাবলিক হবে না)</h3>
      <div style="display:flex;flex-wrap:wrap;gap:10px">
        ${canEC && EA_CUR ? `<button onclick="genAutoECNotice()" class="btn btn-royal bn">📄 Auto EC Notice (অনুমোদিত ও বাতিল তালিকা)</button>` : ''}
        ${canCEC && EA_CUR ? `<button onclick="genAutoCECNotice()" class="btn el-gold bn">📊 Auto CEC Result Notice (ফলাফল ও উপস্থিতি)</button>` : ''}
      </div>
    </div>

    <div class="card-3d stack">
      <h3 class="bn" style="color:#F5DC7B;font-size:16.5px;font-weight:800">✍️ কাস্টম নোটিশ তৈরি করুন (পাবলিক নোটিশ বোর্ডে প্রকাশিত হবে)</h3>
      <form id="el-cn-form" class="stack">
        <div class="grid-2">
          <input id="cn-memo" required value="${memoAuto}" placeholder="স্মারক নং *" class="inp" />
          <input id="cn-title" required placeholder="নোটিশের শিরোনাম *" class="inp bn" />
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <input id="cn-hint" placeholder="সংক্ষিপ্ত বিষয় লিখুন (যেমন: প্রতীক বরাদ্দ ও ভোটের তারিখ)" class="inp bn" style="flex:1;min-width:200px" />
          <button type="button" onclick="formatNoticeDraft()" class="btn btn-royal bn">✨ বাংলা ফরম্যাট তৈরি</button>
        </div>
        <textarea id="cn-body" rows="4" required placeholder="অফিশিয়াল নোটিশের বিস্তারিত..." class="inp bn"></textarea>
        <div><button type="submit" class="btn btn-green bn">📢 পাবলিক নোটিশ বোর্ডে প্রকাশ করুন</button></div>
      </form>
    </div>

    <div class="card-3d stack">
      <h3 class="bn" style="color:#F5DC7B;font-size:16px;font-weight:800">📋 প্রকাশিত নোটিশসমূহ</h3>
      <div class="stack">${EA_NOTICES.map((n, i) => `<div class="row-between" style="padding:10px;border-radius:12px;background:rgba(2,18,14,.75);border:1px solid rgba(255,255,255,.1)">
        <div><span class="badge badge-gold" style="font-size:10px">${esc(n.memo_no)}</span> <b class="bn" style="font-size:13.5px;color:#FEF08A">${esc(n.title)}</b></div>
        <div style="display:flex;gap:6px">
          <button onclick="elShowOfficialNotice(EA_NOTICES[${i}],EA_SET)" class="btn btn-royal" style="padding:5px 10px;font-size:11px">View / PNG / PDF</button>
          <button onclick="delElNotice('${n.id}')" class="btn btn-danger" style="padding:5px 9px;font-size:11px">✕</button>
        </div>
      </div>`).join('') || '<div class="bn" style="font-size:12.5px;color:#94A3B8">কোনো নোটিশ নেই।</div>'}</div>
    </div>`;

  $('el-cn-form').onsubmit = async e => {
    e.preventDefault();
    const { error } = await sb.from('election_notices').insert({
      election_id: EA_CUR?.id || null, notice_type: 'custom_public',
      memo_no: $('cn-memo').value.trim(), title: $('cn-title').value.trim(),
      content: $('cn-body').value.trim(), author_role: EA_ROLE
    });
    if (error) return hbToast(error.message, 'error');
    hbToast('পাবলিক নোটিশ প্রকাশিত হয়েছে!', 'success'); await eaReloadAll();
  };
}

function formatNoticeDraft() {
  const hint = ($('cn-hint').value || $('cn-title').value || 'নির্বাচনী কার্যক্রম').trim();
  if (!$('cn-title').value.trim()) $('cn-title').value = `${hint} সংক্রান্ত জরুরি বিজ্ঞপ্তি`;
  $('cn-body').value = `সংশ্লিষ্ট সকল বোর্ড সদস্য ও প্রার্থীদের অবগতির জন্য জানানো যাচ্ছে যে, HBAYEF নির্বাচন কমিশনের সিদ্ধান্ত অনুযায়ী "${hint}" সংক্রান্ত কার্যক্রম যথাসময়ে অনুষ্ঠিত হবে।\n\nসকলকে নির্ধারিত সময়সূচি ও নির্বাচন কমিশনের আচরণবিধি যথাযথভাবে অনুসরণ করার জন্য অনুরোধ করা হলো।\n\nআদেশক্রমে,\nHBAYEF নির্বাচন কমিশন`;
}

async function delElNotice(id) { await sb.from('election_notices').delete().eq('id', id); hbToast('নোটিশ মুছে ফেলা হয়েছে।'); await eaReloadAll(); }

function genAutoECNotice() {
  const app = EA_NOMS.filter(x => x.status === 'approved'), rej = EA_NOMS.filter(x => x.status === 'rejected');
  const content = `নির্বাচন: ${EA_CUR.title}\n\n✅ অনুমোদিত প্রার্থী তালিকা (${app.length} জন):\n` +
    (app.map((x, i) => `${i + 1}. ${x.full_name} (${x.member_code}) — প্রতীক: ${x.symbol_name || 'বরাদ্দের অপেক্ষায়'}`).join('\n') || 'কেউ নেই') +
    `\n\n❌ বাতিলকৃত মনোনয়ন (${rej.length} জন):\n` +
    (rej.map((x, i) => `${i + 1}. ${x.full_name} (${x.member_code}) — কারণ: ${x.rejection_reason || 'উল্লেখ নেই'}`).join('\n') || 'কেউ নেই');
  elShowOfficialNotice({ memo_no: `HBAYEF-EC-${EA_CUR.election_year}`, title: `প্রার্থী বাছাই ও প্রতীক সংক্রান্ত ইন্টারনাল EC নোটিশ`, content, author_role: 'ec', created_at: new Date().toISOString() }, EA_SET);
}

function genAutoCECNotice() {
  if (!PREVIEW_DATA?.success) return hbToast('ফলাফল ডেটা লোড হয়নি।', 'error');
  const rows = PREVIEW_DATA.results || [];
  const content = `নির্বাচন: ${EA_CUR.title}\nমোট ভোটার: ${PREVIEW_DATA.eligible} | ভোট দিয়েছেন: ${PREVIEW_DATA.voted} | ভোট দেননি: ${PREVIEW_DATA.not_voted} | উপস্থিতি: ${PREVIEW_DATA.turnout_pct}%\n\n🏆 চূড়ান্ত ফলাফল তালিকা:\n` +
    rows.map((r, i) => `${i + 1}. ${r.full_name || r.name} — ${r.votes} ভোট (${r.percent ?? ''}%)${EA_CUR.election_type === 'central_leadership' && i < 3 ? ' — ' + ['President', 'Vice President', 'Board Administration, Discipline & Member Affairs Commissioner'][i] : ''}`).join('\n');
  elShowOfficialNotice({ memo_no: `HBAYEF-CEC-${EA_CUR.election_year}`, title: `চূড়ান্ত নির্বাচনী ফলাফল ঘোষণা (CEC Notice)`, content, author_role: 'cec', created_at: new Date().toISOString() }, EA_SET);
}
