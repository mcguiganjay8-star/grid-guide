// Routing, search and start-up.
(function () {
  const S = GG.s, main = document.getElementById('main'), nav = document.getElementById('nav');
  GG.savedAt = GG.season.updated;
  let stop = null, first = true;

  function render(keepPlace) {
    const [path, query] = location.hash.replace(/^#\/?/, '').split('?'), parts = path.split('/').filter(Boolean).map(p => { try { return decodeURIComponent(p); } catch (e) { return p; } });
    const page = Object.prototype.hasOwnProperty.call(GG.pages, parts[0] || 'home') ? GG.pages[parts[0] || 'home'] : null;
    if (stop) stop(); stop = null; GG.g.reset();
    let found = true;
    let out = null;
    try { out = page && page(parts.slice(1), new URLSearchParams(query || '')); } catch (e) { console.error(e); out = { title: 'Something went wrong', html: '<h1>This page could not be shown</h1><p>Reload to try again, or <a href="#/">go to the home page</a>.</p>' }; }
    if (!out || /^(Something went wrong)$/.test(out.title)) found = false;
    out = out || { title: 'Page not found', html: '<h1>Page not found</h1><p>That link does not match anything here. <a href="#/">Go to the home page</a> or use the search.</p>' };
    main.innerHTML = out.html; document.title = out.title ? out.title + ' | Grid Guide' : 'Grid Guide: teams, drivers, tracks and history';
    const tab = parts[0] === 'compare' ? 'drivers' : parts[0] || ''; // Compare lives under Drivers
    nav.querySelectorAll('a').forEach(a => { const on = a.getAttribute('href') === '#/' + tab; if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    stop = (out.after && out.after(main)) || null; if (typeof stop !== 'function') stop = null;
    GG.api.showPhotos(main);
    if (found) GG.placeAds(main, parts[0]);
    document.getElementById('stamp').textContent = `Results updated ${S.date((GG.liveAt || GG.savedAt).slice(0, 10))}.`;
    if (!keepPlace && !first) { scrollTo(0, 0); main.focus({ preventScroll: true }); }
    first = false;
  }
  addEventListener('hashchange', () => render());
  document.querySelector('.skip').addEventListener('click', e => { e.preventDefault(); main.focus(); });

  // ---- search ----
  const q = document.getElementById('q'), hits = document.getElementById('hits');
  function find() {
    const t = S.plain(q.value.trim()); if (t.length < 2) { hits.hidden = true; return; }
    const cur = S.current(), all = [
      ...cur.d.map(r => ({ t: S.name(r[1]), k: 'Driver', u: '#/drivers/' + r[1] })),
      ...cur.c.map(r => ({ t: S.team(r[1]), x: (GG.teamGuides[r[1]] || {}).full, k: 'Team', u: '#/teams/' + r[1] })),
      ...Object.keys(GG.circuits).map(id => { const c = GG.circuits[id]; return { t: c.n, x: c.city + ' ' + c.country, k: 'Track', u: '#/tracks/' + id }; })];
    const found = all.filter(a => S.plain(a.t + ' ' + (a.x || '')).includes(t)).sort((a, b) => S.plain(b.t).includes(t) - S.plain(a.t).includes(t)).slice(0, 8);
    hits.innerHTML = found.map(a => `<li><a href="${S.esc(a.u)}">${S.esc(a.t)}<small>${a.k}</small></a></li>`).join('') || '<li class="none">Nothing found</li>';
    hits.hidden = false;
  }
  q.addEventListener('input', find); q.addEventListener('focus', find);
  q.addEventListener('keydown', e => {
    const a = hits.querySelector('a');
    if (e.key === 'Enter' && a && !hits.hidden) { location.hash = a.getAttribute('href'); close(); }
    if (e.key === 'ArrowDown' && a) { e.preventDefault(); a.focus(); }
    if (e.key === 'Escape') close();
  });
  hits.addEventListener('keydown', e => {
    const links = [...hits.querySelectorAll('a')], i = links.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); (links[i + (e.key === 'ArrowDown' ? 1 : -1)] || q).focus(); }
    if (e.key === 'Escape') { q.focus(); close(); }
  });
  const close = () => { hits.hidden = true; q.value = ''; };
  hits.addEventListener('click', e => { if (e.target.closest('a')) close(); });
  document.addEventListener('pointerdown', e => { if (!e.target.closest('.search')) hits.hidden = true; });

  render();
  // Update in the background; redraw only if the visitor is not in the middle of something.
  GG.api.refresh().then(changed => { if (changed && !/^(INPUT|SELECT|BUTTON)$/.test(document.activeElement.tagName) && !main.querySelector('details[open]') && !/tracks|history|credits|news/.test(location.hash)) render(true); }).catch(() => {});
})();
