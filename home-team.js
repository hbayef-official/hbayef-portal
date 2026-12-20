/* HBAYEF Foundation OS — Ministry-Style Official Leadership & Team Directory (home-team.js) */
(function () {
  const SECTIONS = [
    { key: 'home_leadership', title: 'কেন্দ্রীয় নেতৃত্ব (Central Leadership)', sub: 'Hridoy Barua Akash Youth & Education Foundation' },
    { key: 'home_advisors',   title: 'উপদেষ্টা পরিষদ (Advisory Board)', sub: 'HBAYEF Central Advisory Council' },
    { key: 'talentova',       title: 'TALENTOVA নেতৃত্ব', sub: 'Official Wing Leadership' },
    { key: 'genius_x',        title: 'GENIUS X নেতৃত্ব', sub: 'Official Wing Leadership' },
    { key: 'nb_excelstar',    title: 'NB EXCELSTAR PLATFORM নেতৃত্ব', sub: 'Official Wing Leadership' }
  ];

  const _esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  function injectCSS() {
    if (document.getElementById('hb-ministry-css')) return;
    const st = document.createElement('style');
    st.id = 'hb-ministry-css';
    st.textContent = `
      .hb-dir-wrap{margin-top:26px;display:flex;flex-direction:column;gap:22px}
      .hb-dir-sec{background:rgba(6,24,56,.78);border:1.5px solid rgba(109,212,0,.32);border-top:4px solid #4FA300;border-radius:16px;padding:18px;box-shadow:0 12px 30px rgba(2,10,28,.45)}
      .hb-dir-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding-bottom:12px;margin-bottom:16px;border-bottom:1.5px solid rgba(255,255,255,.14)}
      .hb-dir-head h2{margin:0;font-size:18px;font-weight:800;color:#6DD400}
      .hb-dir-head span{font-size:11.5px;color:#CBD5E1}
      .hb-dir-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:14px}
      .hb-dir-card{background:#FFFFFF;color:#061838;border-radius:12px;overflow:hidden;border:1.5px solid #CBD5E1;border-top:4px solid #00388C;display:flex;flex-direction:column;box-shadow:0 8px 20px rgba(0,0,0,.28);transition:transform .2s}
      .hb-dir-card:hover{transform:translateY(-3px)}
      .hb-dir-frame{width:100%;aspect-ratio:4/5;background:#E8EFF9;overflow:hidden;position:relative;border-bottom:2.5px solid #4FA300}
      .hb-dir-frame img{width:100%;height:100%;object-fit:cover;object-position:top center;display:block}
      .hb-dir-empty{width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:900;color:#00388C;background:linear-gradient(145deg,#E2ECF8,#F8FAFC)}
      .hb-dir-sl{position:absolute;top:7px;left:7px;background:rgba(6,24,56,.88);color:#6DD400;font-size:10px;font-weight:800;padding:2px 7px;border-radius:99px;font-family:monospace}
      .hb-dir-info{padding:10px 9px 12px;text-align:center;flex:1;display:flex;flex-direction:column;justify-content:center}
      .hb-dir-en{font-size:13px;font-weight:800;color:#061838;line-height:1.25}
      .hb-dir-bn{font-size:12px;font-weight:700;color:#2E7D32;margin-top:2px}
      .hb-dir-des{margin-top:6px;display:inline-block;background:#F1F5FB;border:1px solid #CBD5E1;color:#00388C;font-size:10.5px;font-weight:700;padding:3px 7px;border-radius:6px;line-height:1.35}
      @media(max-width:480px){.hb-dir-grid{grid-template-columns:repeat(2,1fr);gap:10px}.hb-dir-info{padding:8px 6px 10px}.hb-dir-en{font-size:12px}}
    `;
    document.head.appendChild(st);
  }

  async function renderMinistryDirectory() {
    if (typeof sb === 'undefined') return;
    injectCSS();
    const { data, error } = await sb
      .from('portal_team_showcase')
      .select('*')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });
    if (error || !Array.isArray(data) || !data.length) return;

    const isElection = location.pathname.includes('election');
    const secList = isElection
      ? [{ key: 'election_commission', title: 'নির্বাচন কমিশন (Election Commission)', sub: 'HBAYEF Central Election Commission' }]
      : SECTIONS;

    const blocks = secList.map(sec => {
      const items = data.filter(r => r.page_key === sec.key);
      if (!items.length) return '';
      return `<section class="hb-dir-sec">
        <div class="hb-dir-head">
          <div><h2 class="bn">${sec.title}</h2><span>${sec.sub}</span></div>
          <span class="badge badge-green">${items.length} জন</span>
        </div>
        <div class="hb-dir-grid">
          ${items.map((r, i) => `<div class="hb-dir-card">
            <div class="hb-dir-frame">
              <span class="hb-dir-sl">#${r.sort_order || (i + 1)}</span>
              ${r.photo_url
                ? `<img src="${_esc(r.photo_url)}" alt="${_esc(r.display_name)}" loading="lazy">`
                : `<div class="hb-dir-empty">${_esc((r.display_name || 'H').charAt(0).toUpperCase())}</div>`}
            </div>
            <div class="hb-dir-info">
              <div class="hb-dir-en">${_esc(r.display_name)}</div>
              ${r.display_name_bn ? `<div class="hb-dir-bn bn">${_esc(r.display_name_bn)}</div>` : ''}
              <div class="hb-dir-des">${_esc(r.designation || 'Executive Member')}</div>
            </div>
          </div>`).join('')}
        </div>
      </section>`;
    }).filter(Boolean).join('');

    if (!blocks) return;
    let host = document.getElementById('hb-team-directory');
    if (!host) {
      host = document.createElement('div');
      host.id = 'hb-team-directory';
      host.className = 'hb-dir-wrap';
      const main = document.querySelector('main') || document.body;
      const reg = document.getElementById('register');
      if (reg && reg.parentNode === main) main.insertBefore(host, reg);
      else main.appendChild(host);
    }
    host.innerHTML = blocks;
  }

  window.addEventListener('DOMContentLoaded', () => setTimeout(renderMinistryDirectory, 350));
})();
