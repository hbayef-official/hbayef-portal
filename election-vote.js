/* HBAYEF Election Hub — Candidate Instant Profile Portal & Secret Ballot Voting */
/* SECTION 3: CANDIDATE INSTANT PROFILE PORTAL */
let LAST_PROFILES = [];
$('prof-lookup-form').onsubmit = async e => {
  e.preventDefault();
  const btn = $('pl-btn'); btn.disabled = true; btn.textContent = 'খোঁজা হচ্ছে...';
  try {
    const { data, error } = await sb.rpc('lookup_candidate_profile', { p_member_code: $('pl-code').value, p_email: $('pl-email').value });
    if (error) throw error;
    if (!data?.found) {
      $('prof-results').innerHTML = '<div class="card-3d bn" style="text-align:center;color:#FCA5A5">এই Member Code ও Email-এ কোনো সক্রিয় প্রার্থী প্রোফাইল পাওয়া যায়নি।</div>';
      return;
    }
    LAST_PROFILES = data.profiles || [];
    $('prof-results').innerHTML = LAST_PROFILES.map((item, idx) => {
      const n = item.nomination, el = item.election;
      const tierBadge = n.profile_tier === 'term_permanent'
        ? '<span class="badge badge-green">🏆 4-Month Elected Term Profile</span>'
        : '<span class="badge badge-gold">Temporary Candidate Profile</span>';
      let statusBlock = '';
      if (n.status === 'pending') statusBlock = '<div class="badge badge-gold bn">⏳ যাচাইয়ের অপেক্ষায় (Pending EC Review)</div>';
      else if (n.status === 'rejected') statusBlock = `<div class="stack" style="gap:6px"><span class="badge badge-red bn">❌ মনোনয়ন বাতিল (Rejected)</span><div style="padding:12px;border-radius:10px;background:rgba(127,29,29,.45);border:1.5px solid #EF4444;font-size:13px" class="bn"><b>বাতিলের কারণ:</b> ${esc(n.rejection_reason || 'উল্লেখ নেই')}</div><div class="bn" style="font-size:11.5px;color:#FCA5A5">নোট: নির্বাচনের ফলাফল প্রকাশের ৭ দিন পর এই টেম্পোরারি প্রোফাইল স্বয়ংক্রিয়ভাবে মুছে যাবে।</div></div>`;
      else statusBlock = `<div class="stack" style="gap:8px">
        <div class="row-between"><span class="badge badge-green bn">✔ অনুমোদিত (Approved)</span><span class="bn" style="font-size:13px;color:#FEF08A"><b>প্রতীক:</b> ${n.symbol_name ? esc(n.symbol_name) : 'প্রতীক বরাদ্দের অপেক্ষায় (Pending Symbol Allocation)'}</span></div>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          ${!n.symbol_name ? `<button onclick="elShowPreSymbolSlip(LAST_PROFILES[${idx}].nomination,LAST_PROFILES[${idx}].election,EL_SET)" class="btn btn-royal bn">📄 Download Approval Slip (PDF)</button>`
            : `<button onclick="elShowFinalPromoSlip(LAST_PROFILES[${idx}].nomination,LAST_PROFILES[${idx}].election,EL_SET)" class="btn el-gold bn">🏅 Download Final A4 Promo Slip</button>`}
        </div>
      </div>`;

      const resBlock = el.status === 'published' ? `<div style="margin-top:10px;padding:12px;border-radius:12px;background:rgba(6,78,59,.55);border:1px solid #D4AF37" class="grid-3">
        <div><div style="font-size:11px;color:#A7F3D0">প্রাপ্ত ভোট</div><b style="font-size:18px;color:#F5DC7B">${n.votes_count} (${n.vote_percent}%)</b></div>
        <div><div style="font-size:11px;color:#A7F3D0">মোট প্রদত্ত ভোট</div><b style="font-size:18px">${item.total_votes_cast}</b></div>
        <div><div style="font-size:11px;color:#A7F3D0">অবস্থান / পদবি</div><b style="font-size:14px;color:#6DD400">${n.elected_title ? esc(n.elected_title) : (n.final_rank ? '#' + n.final_rank : '—')}</b></div>
      </div>` : '';

      return `<div class="card-3d stack">
        <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:flex-start">
          <div style="width:94px;height:112px;border-radius:12px;border:2px solid #D4AF37;background:#fff;overflow:hidden;flex-shrink:0">${n.photo_url ? `<img src="${esc(n.photo_url)}" style="width:100%;height:100%;object-fit:contain">` : ''}</div>
          <div style="flex:1;min-width:200px">
            <div class="row-between"><h3 style="font-size:18px;font-weight:800">${esc(n.full_name)}</h3>${tierBadge}</div>
            <div style="font-size:12px;color:#A7F3D0;margin-top:4px"><b>নির্বাচন:</b> ${esc(el.title)}<br><b>Member Code:</b> ${esc(n.member_code)} | <b>প্রার্থী নং:</b> #${esc(n.candidate_number)} | <b>Email:</b> ${esc(n.email)}</div>
          </div>
        </div>
        ${statusBlock}
        ${resBlock}
      </div>`;
    }).join('');
  } catch (err) { hbToast('সমস্যা: ' + err.message, 'error'); }
  finally { btn.disabled = false; btn.textContent = 'প্রোফাইল খুলুন →'; }
};

/* SECTION 4: SECRET BALLOT VOTING (1-2 Votes for Leadership, 1 Vote for Award Poll) */
function openVoteFor(elId) {
  elSwitch('vote');
  renderVotingGate(elId);
}

function renderVotingSelector() {
  const active = EL_ALL.filter(e => e.status === 'voting_open');
  if (!active.length) {
    $('ev-vote').innerHTML = '<div class="card-3d bn" style="text-align:center;padding:30px"><div style="font-size:34px">🗳️</div><h2 style="color:#F5DC7B;margin-top:8px">বর্তমানে কোনো নির্বাচনে ভোটগ্রহণ চালু নেই</h2></div>';
    return;
  }
  renderVotingGate(active[0].id);
}

function renderVotingGate(elId) {
  const active = EL_ALL.filter(e => e.status === 'voting_open');
  VOTE_EL = active.find(e => e.id === elId) || active[0];
  VOTE_CODE = ''; VOTE_NAME = ''; VOTE_PICKED = new Set();
  if (!VOTE_EL) return;

  $('ev-vote').innerHTML = `<div class="card-3d stack">
    <div class="row-between">
      <div><span class="badge badge-green bn">গোপন ব্যালট ভোটিং</span><h2 class="bn" style="font-size:20px;font-weight:800;color:#F5DC7B;margin-top:5px">${esc(VOTE_EL.title)}</h2></div>
      ${active.length > 1 ? `<select onchange="renderVotingGate(this.value)" class="inp" style="width:auto">${active.map(x => `<option value="${x.id}" ${x.id === VOTE_EL.id ? 'selected' : ''}>${esc(x.title)}</option>`).join('')}</select>` : ''}
    </div>
    <form id="vgate-form" style="display:flex;flex-wrap:wrap;gap:10px">
      <input id="vg-code" required placeholder="আপনার সদস্য কোড (Member Code) লিখুন..." class="inp" style="flex:1;min-width:210px" />
      <button id="vg-btn" type="submit" class="btn el-gold bn">পরিচয় যাচাই করে ব্যালট খুলুন →</button>
    </form>
    <div id="vgate-err" class="hidden bn" style="padding:11px;border-radius:10px;background:rgba(153,27,27,.5);border:1px solid #EF4444;font-size:13px;color:#FEE2E2"></div>
    <div id="ballot-area" class="hidden stack"></div>
  </div>`;

  $('vgate-form').onsubmit = async e => {
    e.preventDefault();
    const code = $('vg-code').value.trim();
    const btn = $('vg-btn'); btn.disabled = true; btn.textContent = 'যাচাই হচ্ছে...';
    $('vgate-err').classList.add('hidden');
    try {
      const { data, error } = await sb.rpc('verify_voter_code', { p_election_id: VOTE_EL.id, p_member_code: code });
      if (error) throw error;
      if (!data?.ok) {
        $('vgate-err').textContent = data?.error || 'যাচাই ব্যর্থ হয়েছে।';
        $('vgate-err').classList.remove('hidden');
        return;
      }
      VOTE_CODE = code; VOTE_NAME = data.voter_name;
      await unlockBallot();
    } catch (err) { hbToast(err.message, 'error'); }
    finally { btn.disabled = false; btn.textContent = 'পরিচয় যাচাই করে ব্যালট খুলুন →'; }
  };
}

async function unlockBallot() {
  let items = [];
  if (VOTE_EL.election_type === 'award_poll') {
    const { data } = await sb.from('election_award_nominees').select('*').eq('election_id', VOTE_EL.id).order('created_at');
    items = (data || []).map(a => ({ id: a.id, name: a.name, photo: a.photo_url, sub: 'Supreme Authority Award Nominee' }));
  } else {
    const { data } = await sb.rpc('get_public_or_cec_candidates', { p_election_id: VOTE_EL.id });
    items = (data || []).map(c => ({ id: c.id, name: c.full_name, photo: c.photo_url, sub: `#${c.candidate_number} • প্রতীক: ${c.symbol_name || 'নির্ধারিত'}` }));
  }

  const maxV = VOTE_EL.election_type === 'central_leadership' ? 2 : 1;
  const instr = VOTE_EL.election_type === 'central_leadership'
    ? 'নির্দেশনা: আপনি আপনার কোড দিয়ে ১ জন অথবা সর্বোচ্চ ২ জন প্রার্থীকে ভোট দিতে পারবেন।'
    : 'নির্দেশনা: আপনি আপনার কোড দিয়ে ঠিক ১ জন প্রার্থীকে ভোট দিতে পারবেন।';

  $('vgate-form').classList.add('hidden');
  $('ballot-area').classList.remove('hidden');
  $('ballot-area').innerHTML = `
    <div class="bn" style="padding:12px 14px;border-radius:12px;background:rgba(6,95,70,.65);border:1.5px solid #6DD400;color:#ECFDF5;font-weight:700;font-size:13.5px">
      ✔ স্বাগতম, ${esc(VOTE_NAME)} — আপনার পরিচয় নিশ্চিত হয়েছে।
    </div>
    <div class="bn" style="padding:10px 14px;border-radius:12px;background:rgba(212,175,55,.15);border:1px solid #D4AF37;color:#FEF08A;font-size:13px;font-weight:700">
      📌 ${instr}
    </div>
    <div class="grid-2">${items.map(it => `<div id="bc-${it.id}" onclick="toggleVotePick('${it.id}',${maxV})" class="ballot-card">
      <div style="width:60px;height:70px;border-radius:10px;overflow:hidden;border:1.5px solid #D4AF37;background:#fff;flex-shrink:0">${it.photo ? `<img src="${esc(it.photo)}" style="width:100%;height:100%;object-fit:contain">` : ''}</div>
      <div style="flex:1"><div style="font-size:15px;font-weight:800;color:#fff">${esc(it.name)}</div><div class="bn" style="font-size:12px;color:#F5DC7B;margin-top:2px">${esc(it.sub)}</div></div>
      <div id="chk-${it.id}" style="font-size:20px">⬜</div>
    </div>`).join('')}</div>
    <div class="row-between" style="padding-top:10px;border-top:1px solid rgba(255,255,255,.15)">
      <div id="v-count" class="bn" style="font-size:13px;color:#A7F3D0;font-weight:700">নির্বাচিত: ০ / ${maxV}</div>
      <button id="v-sub-btn" onclick="handleVoteSubmit()" disabled class="btn btn-green bn" style="padding:11px 22px;font-size:14px">🗳️ গোপন ভোট সাবমিট করুন</button>
    </div>`;
}

function toggleVotePick(id, maxV) {
  if (VOTE_PICKED.has(id)) {
    VOTE_PICKED.delete(id);
  } else {
    if (VOTE_PICKED.size >= maxV) {
      if (maxV === 1) {
        VOTE_PICKED.forEach(old => { $('bc-' + old)?.classList.remove('picked'); $('chk-' + old).textContent = '⬜'; });
        VOTE_PICKED.clear();
      } else {
        return hbToast(`সর্বোচ্চ ${maxV} জন প্রার্থী নির্বাচন করতে পারবেন।`, 'error');
      }
    }
    VOTE_PICKED.add(id);
  }
  $('bc-' + id).classList.toggle('picked', VOTE_PICKED.has(id));
  $('chk-' + id).textContent = VOTE_PICKED.has(id) ? '✅' : '⬜';
  $('v-count').textContent = `নির্বাচিত: ${VOTE_PICKED.size} / ${maxV}`;
  $('v-sub-btn').disabled = VOTE_PICKED.size === 0;
}

function handleVoteSubmit() {
  if (!VOTE_PICKED.size) return;
  if (VOTE_EL.election_type === 'central_leadership' && VOTE_PICKED.size === 1) {
    let mod = $('v-confirm-mod');
    if (!mod) { mod = document.createElement('div'); mod.id = 'v-confirm-mod'; mod.className = 'modal-backdrop'; document.body.appendChild(mod); }
    mod.classList.remove('hidden');
    mod.innerHTML = `<div class="card-3d stack" style="max-width:440px;width:100%;background:#062C22;text-align:center">
      <h3 class="bn" style="color:#F5DC7B;font-size:18px;font-weight:800">ভোট নিশ্চিতকরণ</h3>
      <p class="bn" style="font-size:13.5px;color:#ECFDF5">আপনি ১ জন প্রার্থী নির্বাচন করেছেন (সর্বোচ্চ ২ জনকে ভোট দেওয়া যাবে)। আপনি কি ১টি ভোট দিয়েই সাবমিট করতে চান?</p>
      <div style="display:flex;gap:10px;justify-content:center;margin-top:6px">
        <button onclick="$('v-confirm-mod').classList.add('hidden')" class="btn btn-royal bn">আরেকজন নির্বাচন করুন</button>
        <button onclick="$('v-confirm-mod').classList.add('hidden');finalizeVote()" class="btn btn-green bn">হ্যাঁ, সাবমিট করুন</button>
      </div>
    </div>`;
    return;
  }
  finalizeVote();
}

async function finalizeVote() {
  const btn = $('v-sub-btn'); btn.disabled = true; btn.textContent = 'ভোট জমা হচ্ছে...';
  try {
    const { data, error } = await sb.rpc('cast_anonymous_vote', {
      p_election_id: VOTE_EL.id, p_member_code: VOTE_CODE, p_target_ids: [...VOTE_PICKED]
    });
    if (error) throw error;
    if (!data?.success) { btn.disabled = false; btn.textContent = '🗳️ গোপন ভোট সাবমিট করুন'; return hbToast(data?.error || 'ব্যর্থ', 'error'); }
    $('ev-vote').innerHTML = `<div class="card-3d stack" style="text-align:center;padding:34px">
      <div style="font-size:54px">🎉</div>
      <h2 class="bn" style="color:#6DD400;font-size:23px;font-weight:800">ধন্যবাদ! আপনার গোপন ভোট সফলভাবে গৃহীত হয়েছে।</h2>
      <p class="bn" style="font-size:13.5px;color:#D1FAE5">আপনার ব্যালট সম্পূর্ণ গোপন রাখা হয়েছে। HBAYEF নির্বাচন কমিশনের সাথে থাকার জন্য ধন্যবাদ।</p>
      <div><button onclick="elSwitch('home')" class="btn el-gold bn">নির্বাচন হোমে ফিরে যান</button></div>
    </div>`;
    hbToast('ভোট সফলভাবে সম্পন্ন হয়েছে!', 'success');
  } catch (err) { hbToast(err.message, 'error'); btn.disabled = false; btn.textContent = '🗳️ গোপন ভোট সাবমিট করুন'; }
}

window.addEventListener('DOMContentLoaded', bootElectionHub);
