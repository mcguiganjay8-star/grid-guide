// News: FIA and Formula 1 headlines (collected hourly by .github/workflows/news.yml).
(function () {
  const S = GG.s, LIVE = 'https://raw.githubusercontent.com/mcguiganjay8-star/grid-guide/news/news.json';
  const EVERY = 10 * 60e3;
  let last = 0, onlyF1 = true;
  const okay = n => n && n.checked && Array.isArray(n.items) && n.items.every(i => typeof i.t === 'string' && /^https:\/\/www\.(fia|formula1)\.com\//.test(i.u) && (i.s === 'f1' || !isNaN(new Date(i.d))));

  // Resolves to true when there is something newer to show.
  async function fresh() {
    if (Date.now() - last < EVERY - 5000) return false;
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 12000);
    try {
      const r = await fetch(LIVE, { signal: stop.signal }); if (!r.ok) return false;
      const n = await r.json(); last = Date.now();
      if (!okay(n) || n.checked <= GG.news.checked) return false;
      GG.news = n; return true;
    } catch (e) { return false; } finally { clearTimeout(timer); }
  }

  const rows = (a, tag) => `<ul class="news">${a.map(i => `<li>${i.d ? `<p class="muted"><time datetime="${S.esc(i.d)}">${new Date(i.d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time>${tag && i.f1 ? ' <span class="tag">Formula 1</span>' : ''}</p>` : ''}<a href="${S.esc(i.u)}" target="_blank" rel="noopener">${S.esc(i.t)}</a></li>`).join('')}</ul>`;
  const f1List = () => { const a = GG.news.items.filter(i => i.s === 'f1').slice(0, 10); return a.length ? rows(a) : '<p class="empty">No headlines at the moment.</p>'; };
  function list() {
    const all = GG.news.items.filter(i => i.s === 'fia'), show = onlyF1 ? all.filter(i => i.f1) : all;
    if (!show.length) return '<p class="empty">No Formula 1 headlines from the FIA at the moment. Choose "All FIA news" to see the rest.</p>';
    return rows(show.slice(0, 25), !onlyF1);
  }
  const checked = () => `Last checked ${new Date(GG.news.checked).toLocaleString('en-GB', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}.`;


  GG.pages.news = () => ({ title: 'News', html: `<h1>News</h1><p class="lead">The latest from the FIA and Formula 1, updated automatically.</p>
    <div class="news-cols"><section aria-labelledby="fia-h"><div class="head"><h2 id="fia-h">From the FIA</h2><a href="https://www.fia.com/news" target="_blank" rel="noopener">fia.com</a></div>
      <div class="layouts pick" role="group" aria-label="Choose which FIA news to show"><button type="button" data-f1="1" aria-pressed="${onlyF1}">Formula 1</button><button type="button" data-f1="" aria-pressed="${!onlyF1}">All FIA news</button></div>
      <div data-list>${list()}</div><p class="note" data-checked>${checked()}</p>
      <p class="note">Headlines link to the full story on the FIA website. Stewards' decisions are in the <a href="https://www.fia.com/documents/championships/fia-formula-one-world-championship-14" target="_blank" rel="noopener">FIA's Formula 1 documents</a>.</p></section>
    <section aria-labelledby="x-h"><div class="head"><h2 id="x-h">From Formula 1</h2><a href="https://www.formula1.com/en/latest" target="_blank" rel="noopener">formula1.com</a></div><div data-f1list>${f1List()}</div><p class="note">For posts and clips, see <a href="https://x.com/F1" target="_blank" rel="noopener">@F1 on X</a>.</p></section></div>`,
    after(root) {
      let gone = false;
      const redraw = () => { root.querySelector('[data-list]').innerHTML = list(); root.querySelector('[data-f1list]').innerHTML = f1List(); root.querySelector('[data-checked]').textContent = checked(); };
      const check = () => { if (!document.hidden) fresh().then(newer => { if (newer && !gone) redraw(); }); };
      root.querySelectorAll('[data-f1]').forEach(b => b.addEventListener('click', () => { onlyF1 = !!b.dataset.f1; root.querySelectorAll('[data-f1]').forEach(o => o.setAttribute('aria-pressed', o === b)); redraw(); }));

      check(); const timer = setInterval(check, EVERY); document.addEventListener('visibilitychange', check);
      return () => { gone = true; clearInterval(timer); document.removeEventListener('visibilitychange', check); };
    } });
})();
