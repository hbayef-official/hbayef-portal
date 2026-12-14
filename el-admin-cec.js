/* HBAYEF CEC Live Results, Download Results PDF, Double-Lock Publish, Voters Tracker, Edit Election & Official Notices */
function renderCECResultsTab() {
  const rows = EA_PREVIEW || [], isPub = EA_CUR.status === 'published';
  $('tab-results').innerHTML = `
    <div class="grid-4">
      <div class="stat-card"><div class="stat-num">${EA_TURNOUT.eligible}</div><div class="bn" style="font-size:12px;color:#CBD5E1">মোট ভোটার</div></div>
      <div class="stat-card"><div class="stat-num" style="color:#6DD400">${EA_TURNOUT.voted}</div><div class="bn" style="font-size:12px;color:#CBD5E1">ভোট দিয়েছেন</div></div>
      <div class="stat-card"><div class="stat-num" style="color:#FCA5A5">${EA_TURNOUT.not_voted}</div><div class="bn" style="font-size:12px;color:#CBD5E1">দেননি</div></div>
      <div class="stat-card"><div class="stat-num">${EA_TURNOUT.turnout_pct}%</div><div class="bn" style="font-size:12px;color:#CBD5E1">উপস্থিতি</div></div>
    </div>

    <div class="card-3d stack">
      <div class="row-between">
        <div>
          <h3 class="bn" style="color:#F5DC7B;font-size:17px;font-weight:800">📊 Live Tally &amp; Results — ${esc(EA_CUR.title)}</h3>
          <div style="font-size:11.5px;color:#A7F3D0">Only visible to authorized commission members.</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button onclick="genAutoCECNotice()" class="btn el-gold" style="padding:7px 13px;font-size:12px">⬇️ Download Results PDF</button>
          <button onclick="loadElectionDetails()" class="btn btn-royal" style="padding:7px 12px;font-size:12px">↻ Live Refresh</button>
        </div>
      </div>
      <div class="stack">${rows.map((r, i) => {
        const rank = i + 1;
        const post = EA_CUR.election_type === 'central_leadership' && rank <= 3
          ? (rank === 1 ? '🥇 President' : (rank === 2 ? '🥈 Vice President' : '🥉 Board Administration, Discipline & Member Affairs Commissioner')) : `#${rank}`;
        return `<div class="row-between" style="padding:11px 14px;border-radius:12px;background:rgba(3,12,28,.78);border:1px solid ${rank <= 3 ? '#D4AF37' : 'rgba(255,255,255,.1)'}">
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
      </div>` : '<div class="badge badge-green bn" style="align-self:flex-start">✔ চূড়ান্ত ফলাফল প্রকাশিত ও আর্কাইভে সংরক্ষিত হয়েছে</div>'}
    </div>`;
}

async function publishFinalResult() {
  const btn = $('pub-final-btn'); btn.disabled = true; btn.textContent = 'প্রকাশ হচ্ছে...';
  const c = eaRpcCreds();
  const { data, error } = await sb.rpc('el_cec_publish_results', { p_election_id: EA_CUR.id, p_member_code: c.p_member_code, p_password: c.p_password });
  if (error || !data?.success) { btn.disabled = false; btn.textContent = '📢 চূড়ান্ত ফলাফল প্রকাশ করুন'; return hbToast(error?.message || data?.error || 'ব্যর্থ', 'error'); }
  hbToast('🎉 চূড়ান্ত ফলাফল প্রকাশিত হয়েছে ও Election Archive-এ সেভ হয়েছে!', 'success');
  await eaReloadAll();
}

function renderNoticesTab() {
  const canEC = EA_ROLE === 'super_admin' || EA_ROLE === 'ec', canCEC = EA_ROLE === 'super_admin' || EA_ROLE === 'cec';
  const memoAuto = `HBAYEF-${new Date().getFullYear()}-${String(EA_NOTICES.length + 1).padStart(3, '0')}`;
  $('tab-notices').innerHTML = `
    <div class="card-3d stack">
      <h3 class="bn" style="color:#F5DC7B;font-size:16.5px;font-weight:800">⚡ অটো অফিশিয়াল নোটিশ (ইন্টারনাল — পাবলিক হবে না)</h3>
      <div style="display:flex;flex-wrap:wrap;gap:10px">
        ${canEC && EA_CUR ? '<button onclick="genAutoECNotice()" class="btn btn-royal bn">📄 Auto EC Notice</button>' : ''}
        ${canCEC && EA_CUR ? '<button onclick="genAutoCECNotice()" class="btn el-gold bn">📊 Auto CEC Result Notice</button>' : ''}
      </div>
    </div>
    <div class="card-3d stack">
      <h3 class="bn" style="color:#F5DC7B;font-size:16.5px;font-weight:800">✍️ পাবলিক কাস্টম নোটিশ</h3>
      <form id="el-cn-form" class="stack">
        <div class="grid-2"><input id="cn-memo" required value="${memoAuto}" placeholder="স্মারক নং *" class="inp" /><input id="cn-title" required placeholder="নোটিশের শিরোনাম *" class="inp bn" /></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><input id="cn-hint" placeholder="সংক্ষিপ্ত বিষয় (যেমন: ভোটের তারিখ)" class="inp bn" style="flex:1;min-width:190px" /><button type="button" onclick="formatNoticeDraft()" class="btn btn-royal bn">✨ ফরম্যাট</button></div>
        <textarea id="cn-body" rows="4" required placeholder="বিস্তারিত নোটিশ..." class="inp bn"></textarea>
        <div><button type="submit" class="btn btn-green bn">📢 প্রকাশ করুন</button></div>
      </form>
    </div>
    <div class="card-3d stack">
      <h3 class="bn" style="color:#F5DC7B;font-size:16px;font-weight:800">📋 প্রকাশিত নোটিশসমূহ</h3>
      <div class="stack">${EA_NOTICES.map((n, i) => `<div class="row-between" style="padding:10px;border-radius:12px;background:rgba(3,12,28,.75);border:1px solid rgba(255,255,255,.1)">
        <div><span class="badge badge-gold" style="font-size:10px">${esc(n.memo_no)}</span> <b class="bn" style="font-size:13.5px;color:#FEF08A">${esc(n.title)}</b></div>
        <div style="display:flex;gap:6px"><button onclick="elShowOfficialNotice(EA_NOTICES[${i}],EA_SET)" class="btn btn-royal" style="padding:5px 10px;font-size:11px">View/PDF</button><button onclick="delElNotice('${n.id}')" class="btn btn-danger" style="padding:5px 9px;font-size:11px">✕</button></div>
      </div>`).join('') || '<div class="bn" style="font-size:12.5px;color:#94A3B8">কোনো নোটিশ নেই।</div>'}</div>
    </div>`;
  $('el-cn-form').onsubmit = async e => {
    e.preventDefault();
    const c = eaRpcCreds();
    const { data, error } = await sb.rpc('el_panel_publish_notice', { p_election_id: EA_CUR?.id || null, p_memo_no: $('cn-memo').value.trim(), p_title: $('cn-title').value.trim(), p_content: $('cn-body').value.trim(), p_member_code: c.p_member_code, p_password: c.p_password, p_pref_role: c.p_pref_role });
    if (error || !data?.success) return hbToast(error?.message || data?.error || 'ব্যর্থ', 'error');
    hbToast('পাবলিক নোটিশ প্রকাশিত হয়েছে!', 'success'); await eaReloadAll();
  };
}

function formatNoticeDraft() {
  const hint = ($('cn-hint').value || $('cn-title').value || 'নির্বাচনী কার্যক্রম').trim();
  if (!$('cn-title').value.trim()) $('cn-title').value = `${hint} সংক্রান্ত জরুরি বিজ্ঞপ্তি`;
  $('cn-body').value = `সংশ্লিষ্ট সকল বোর্ড সদস্য ও প্রার্থীদের অবগতির জন্য জানানো যাচ্ছে যে, HBAYEF নির্বাচন কমিশনের সিদ্ধান্ত অনুযায়ী "${hint}" সংক্রান্ত কার্যক্রম যথাসময়ে অনুষ্ঠিত হবে।\n\nসকলকে নির্ধারিত সময়সূচি ও নির্বাচন কমিশনের আচরণবিধি অনুসরণ করার অনুরোধ করা হলো।\n\nআদেশক্রমে,\nHBAYEF নির্বাচন কমিশন`;
}
async function delElNotice(id) { const c = eaRpcCreds(); await sb.rpc('el_panel_delete_notice', { p_notice_id: id, p_member_code: c.p_member_code, p_password: c.p_password, p_pref_role: c.p_pref_role }); hbToast('মুছে ফেলা হয়েছে।'); await eaReloadAll(); }

function genAutoECNotice() {
  const app = EA_NOMS.filter(x => x.status === 'approved'), rej = EA_NOMS.filter(x => x.status === 'rejected');
  const content = `নির্বাচন: ${EA_CUR.title}\n\n✅ অনুমোদিত প্রার্থী (${app.length} জন):\n` +
    (app.map((x, i) => `${i + 1}. ${x.full_name} (${x.member_code}) — প্রতীক: ${x.symbol_name || 'বরাদ্দের অপেক্ষায়'}`).join('\n') || 'কেউ নেই') +
    `\n\n❌ বাতিলকৃত মনোনয়ন (${rej.length} জন):\n` +
    (rej.map((x, i) => `${i + 1}. ${x.full_name} (${x.member_code}) — কারণ: ${x.rejection_reason || 'উল্লেখ নেই'}`).join('\n') || 'কেউ নেই');
  elShowOfficialNotice({ memo_no: `HBAYEF-EC-${EA_CUR.election_year}`, title: `প্রার্থী বাছাই ও প্রতীক সংক্রান্ত ইন্টারনাল EC নোটিশ`, content, author_role: 'ec', created_at: new Date().toISOString() }, EA_SET);
}

function genAutoCECNotice() {
  const rows = EA_PREVIEW || [];
  const content = `নির্বাচন: ${EA_CUR.title}\nমোট ভোটার: ${EA_TURNOUT.eligible} | ভোট দিয়েছেন: ${EA_TURNOUT.voted} | ভোট দেননি: ${EA_TURNOUT.not_voted} | উপস্থিতি: ${EA_TURNOUT.turnout_pct}%\n\n🏆 ফলাফল তালিকা:\n` +
    rows.map((r, i) => `${i + 1}. ${r.full_name || r.name} — ${r.votes} ভোট (${r.percent ?? ''}%)${EA_CUR.election_type === 'central_leadership' && i < 3 ? ' — ' + ['President', 'Vice President', 'Board Administration, Discipline & Member Affairs Commissioner'][i] : ''}`).join('\n');
  elShowOfficialNotice({ memo_no: `HBAYEF-CEC-${EA_CUR.election_year}`, title: `চূড়ান্ত নির্বাচনী ফলাফল ঘোষণা (CEC Notice)`, content, author_role: 'cec', created_at: new Date().toISOString() }, EA_SET);
}

/* BULK VOTER LIST & REAL-TIME PARTICIPATION TRACKER */
function renderVotersTab() {
  const voted = EA_VOTERS.filter(v => v.has_voted), notVoted = EA_VOTERS.filter(v => !v.has_voted);
  const canEdit = EA_ROLE === 'super_admin' && EA_CUR.status !== 'published';
  $('tab-voters').innerHTML = `
    <div class="grid-4">
      <div class="stat-card"><div class="stat-num">${EA_TURNOUT.eligible}</div><div class="bn" style="font-size:12px;color:#CBD5E1">মোট ভোটার</div></div>
      <div class="stat-card"><div class="stat-num" style="color:#6DD400">${EA_TURNOUT.voted}</div><div class="bn" style="font-size:12px;color:#CBD5E1">ভোট দিয়েছেন</div></div>
      <div class="stat-card"><div class="stat-num" style="color:#FCA5A5">${EA_TURNOUT.not_voted}</div><div class="bn" style="font-size:12px;color:#CBD5E1">ভোট দেননি</div></div>
      <div class="stat-card"><div class="stat-num">${EA_TURNOUT.turnout_pct}%</div><div class="bn" style="font-size:12px;color:#CBD5E1">উপস্থিতির হার</div></div>
    </div>
    ${canEdit ? `<div class="card-3d stack">
      <h3 class="bn" style="font-size:16px;font-weight:800;color:#F5DC7B">📥 বাল্ক ভোটার লিস্ট (প্রতি লাইনে ১ জন: Name, Code অথবা Code - Name)</h3>
      <textarea id="bulk-voters" rows="4" class="inp" placeholder="Hridoy Barua Akash, HB-001&#10;Ashikur Rahman, HB-002"></textarea>
      <div><button onclick="saveBulkVoters()" class="btn el-gold bn">এক ক্লিকে ভোটার লিস্ট সেভ করুন</button></div>
    </div>` : ''}
    <div class="grid-2">
      <div class="card-3d stack"><b class="bn" style="color:#6DD400">✅ ভোট দিয়েছেন (${voted.length})</b><div class="stack" style="max-height:320px;overflow-y:auto;gap:6px">${voted.map(v => `<div class="row-between" style="padding:8px 10px;border-radius:10px;background:rgba(3,12,28,.75);font-size:12px"><div><b>${esc(v.voter_name)}</b> <span style="color:#F5DC7B;font-family:monospace">(${esc(v.member_code)})</span></div><span style="font-size:10.5px;color:#A7F3D0">${v.voted_at ? new Date(v.voted_at).toLocaleTimeString('bn-BD') : ''}</span></div>`).join('') || '<div class="bn" style="font-size:12px;color:#94A3B8">এখনো কেউ ভোট দেয়নি।</div>'}</div></div>
      <div class="card-3d stack"><b class="bn" style="color:#FCA5A5">⏳ এখনো ভোট দেননি (${notVoted.length})</b><div class="stack" style="max-height:320px;overflow-y:auto;gap:6px">${notVoted.map(v => `<div class="row-between" style="padding:8px 10px;border-radius:10px;background:rgba(3,12,28,.75);font-size:12px"><div><b>${esc(v.voter_name)}</b> <span style="color:#F5DC7B;font-family:monospace">(${esc(v.member_code)})</span></div>${canEdit ? `<button onclick="delVoter('${v.id}')" class="btn btn-danger" style="padding:2px 8px;font-size:10.5px">✕</button>` : ''}</div>`).join('') || '<div class="bn" style="font-size:12px;color:#6DD400">সবাই ভোট দিয়েছেন!</div>'}</div></div>
    </div>`;
}

async function saveBulkVoters() {
  const raw = ($('bulk-voters').value || '').trim(); if (!raw) return hbToast('ভোটারের নাম ও কোড লিখুন।', 'error');
  const rows = [];
  raw.split(/\r?\n/).forEach(line => {
    const ln = line.trim(); if (!ln) return;
    let name = '', code = '';
    if (ln.includes(',')) [name, code] = ln.split(',').map(x => x.trim());
    else if (ln.includes(' - ')) [code, name] = ln.split(' - ').map(x => x.trim());
    if (name && code) rows.push({ election_id: EA_CUR.id, voter_name: name, member_code: code.toUpperCase() });
  });
  if (!rows.length) return hbToast('সঠিক ফরম্যাটে (Name, Code) লিখুন।', 'error');
  const { error } = await sb.from('election_voters').upsert(rows, { onConflict: 'election_id,member_code' });
  if (error) return hbToast(error.message, 'error');
  $('bulk-voters').value = ''; hbToast(`${rows.length} জন ভোটার সেভ হয়েছে!`, 'success'); await loadElectionDetails();
}
async function delVoter(id) { await sb.from('election_voters').delete().eq('id', id); await loadElectionDetails(); }

/* Edit Election Modal (Full Date/Time & Org Controls) */
function openEditElectionModal(elId) {
  const e = EA_ELS.find(x => x.id === elId); if (!e) return;
  const mod = $('rej-modal');
  mod.innerHTML = `<div class="card-3d stack" style="max-width:620px;width:100%;margin:auto;background:#071B3E">
    <div class="row-between"><h2 style="color:#6DD400;font-size:19px;font-weight:800">✏️ Edit Election</h2><button onclick="$('rej-modal').classList.add('hidden')" class="btn btn-ghost" style="padding:4px 10px">✕</button></div>
    <form id="ed-el-form" class="stack">
      <div><label style="font-size:11px;color:#A6F456">TITLE *</label><input id="ee-title" required value="${esc(e.title)}" class="inp" /></div>
      <div class="grid-2">
        <div><label style="font-size:11px;color:#A6F456">ORGANIZATION</label><select id="ee-org" class="inp">${EA_ORGS.map(o => `<option ${(e.organization || 'HBAYEF') === o ? 'selected' : ''}>${o}</option>`).join('')}</select></div>
        <div><label style="font-size:11px;color:#A6F456">ELECTION DATE</label><input id="ee-date" type="date" value="${esc(e.election_date || '')}" class="inp" /></div>
      </div>
      <div class="grid-2">
        <div><label style="font-size:11px;color:#A6F456">NOMINATION START</label><input id="ee-ns" type="datetime-local" value="${toLocalDT(e.nomination_start)}" class="inp" /></div>
        <div><label style="font-size:11px;color:#A6F456">NOMINATION DEADLINE (AUTO-CLOSE)</label><input id="ee-ne" type="datetime-local" value="${toLocalDT(e.nomination_end)}" class="inp" /></div>
      </div>
      <div class="grid-2">
        <div><label style="font-size:11px;color:#A6F456">VOTING START</label><input id="ee-vs" type="datetime-local" value="${toLocalDT(e.voting_start)}" class="inp" /></div>
        <div><label style="font-size:11px;color:#A6F456">VOTING END</label><input id="ee-ve" type="datetime-local" value="${toLocalDT(e.voting_end)}" class="inp" /></div>
      </div>
      <div class="grid-2">
        <div><label style="font-size:11px;color:#A6F456">TOTAL ELIGIBLE VOTERS</label><input id="ee-ev" type="number" min="0" value="${e.total_eligible_voters || 0}" class="inp" /></div>
        <div><label style="font-size:11px;color:#A6F456">STATUS</label><select id="ee-st" class="inp">${['upcoming','nomination_open','voting_open','voting_ended','published'].map(st => `<option ${e.status === st ? 'selected' : ''}>${st}</option>`).join('')}</select></div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:6px">
        <button type="button" onclick="$('rej-modal').classList.add('hidden')" class="btn btn-ghost">Cancel</button>
        <button type="submit" class="btn btn-green">💾 Save Changes</button>
      </div>
    </form>
  </div>`;
  $('ed-el-form').onsubmit = async ev => {
    ev.preventDefault();
    const upd = {
      title: $('ee-title').value.trim(), organization: $('ee-org').value,
      election_date: $('ee-date').value || null,
      nomination_start: $('ee-ns').value ? new Date($('ee-ns').value).toISOString() : null,
      nomination_end: $('ee-ne').value ? new Date($('ee-ne').value).toISOString() : null,
      voting_start: $('ee-vs').value ? new Date($('ee-vs').value).toISOString() : null,
      voting_end: $('ee-ve').value ? new Date($('ee-ve').value).toISOString() : null,
      total_eligible_voters: parseInt($('ee-ev').value || '0', 10), status: $('ee-st').value
    };
    const { error } = await sb.from('elections').update(upd).eq('id', e.id);
    if (error) return hbToast(error.message, 'error');
    $('rej-modal').classList.add('hidden'); hbToast('নির্বাচনের ডেট ও তথ্য আপডেট হয়েছে!', 'success'); await eaReloadAll();
  };
  mod.classList.remove('hidden');
}
