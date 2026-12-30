(function () {
  const S = GG.s, G = GG.g;
  GG.pages.tracks = (args, q) => args[0] ? one(args[0], q) : list(q);
  const phone = matchMedia('(max-width:760px)');
  // Sectors and mode zones where we have them, otherwise the plain outline
  const draw = (id, i) => G.trackMap(id, i, phone.matches) || G.track(id, i, 'draw');
  const at = id => S.wins.filter(w => w.circuit === id);

  function list(q) {
    const ids = Object.keys(GG.circuits).sort((a, b) => S.plain(GG.circuits[a].n).localeCompare(S.plain(GG.circuits[b].n)));
    const countries = [...new Set(ids.map(i => GG.circuits[i].country))].sort();
    const card = id => { const c = GG.circuits[id], w = at(id), ys = w.map(x => x.year), n = S.raceCount(w);
      return `<a class="card trk" href="#/tracks/${id}" data-now="${S.onCalendar(id)}" data-country="${S.esc(c.country)}" data-text="${S.esc(S.plain([c.n, c.city, c.country, ...new Set(w.map(x => x.race))].join(' ')))}">${G.track(id)}<h2>${S.esc(c.n)}</h2><p>${S.esc(c.city)}, ${S.esc(c.country)}</p><p class="stat"><b>${n}</b> ${n === 1 ? 'race' : 'races'} <span>${n ? (Math.min(...ys) === Math.max(...ys) ? ys[0] : `${Math.min(...ys)}–${Math.max(...ys)}`) : 'New'}</span></p></a>`; };
    return { title: 'Tracks', html: `<h1>Tracks</h1><p class="lead">All ${ids.length} circuits that have held a world championship Grand Prix.</p>
      <form class="filters" onsubmit="return false"><label>Find a track<input type="search" name="t" placeholder="Name, city or race"></label>
      <label>Show<select name="s"><option value="">All tracks</option><option value="true">On the ${GG.season.year} calendar</option><option value="false">Past tracks</option></select></label>
      <label>Country<select name="c"><option value="">All countries</option>${countries.map(c => `<option>${S.esc(c)}</option>`).join('')}</select></label><output></output></form>
      <div class="cards tracks">${ids.map(card).join('')}</div><p class="empty" hidden>No tracks match. Try a different name or clear the filters.</p>`,
      after(root) {
        const f = root.querySelector('form'), cards = [...root.querySelectorAll('.trk')];
        f.t.value = q.get('t') || ''; f.s.value = q.get('s') || ''; f.c.value = q.get('c') || '';
        const run = save => {
          const t = S.plain(f.t.value.trim()); let n = 0;
          cards.forEach(c => { const ok = (!t || c.dataset.text.includes(t)) && (!f.s.value || c.dataset.now === f.s.value) && (!f.c.value || c.dataset.country === f.c.value); c.hidden = !ok; n += ok; });
          f.querySelector('output').textContent = S.plural(n, 'track'); root.querySelector('.empty').hidden = n > 0;
          if (save) { const p = new URLSearchParams(); ['t', 's', 'c'].forEach(k => { if (f[k].value) p.set(k, f[k].value); }); history.replaceState(null, '', '#/tracks' + (String(p) ? '?' + p : '')); }
        };
        f.addEventListener('input', () => run(true)); run();
      } };
  }

  function one(id, q) {
    const c = GG.circuits[id]; if (!c) return null;
    const w = at(id), races = S.raceCount(w), g = GG.trackGuides[id] || [], ys = w.map(x => x.year);
    const drivers = S.tally(w, 'driver').slice(0, 6), teams = S.teamWins(w).slice(0, 6);
    const withGrid = w.filter(x => x.grid > 0), p1 = withGrid.filter(x => x.grid === 1).length, low = withGrid.slice().sort((a, b) => b.grid - a.grid)[0];
    const names = [...new Set(w.map(x => x.race))];
    const n = Math.min(Math.max(0, q.has('l') ? +q.get('l') - 1 || 0 : G.latest(id)), c.l.length - 1);
    return { title: c.n, html: `<p class="crumb"><a href="#/tracks">Tracks</a></p>
      <header class="track-head"><div class="track-stage"><div data-map>${draw(id, n)}</div>
        ${c.l.length > 1 ? `<div class="layouts" role="group" aria-label="Choose a layout">${c.l.map((l, i) => `<button type="button" data-l="${i}" aria-pressed="${i === n}">${i === G.latest(id) ? 'Latest' : 'Layout ' + (i + 1)}</button>`).join('')}</div>` : ''}<p class="muted" data-years aria-live="polite">Layout used: ${S.esc(S.seasonsText(c.l[n].y))}</p><div data-key>${G.trackKey(id, n)}</div></div>
      <div><p class="kicker">${S.onCalendar(id) ? `On the ${GG.season.year} calendar` : 'Past track'}</p><h1>${S.esc(c.n)}</h1><p class="muted">${S.esc(c.city)}, ${S.esc(c.country)}</p><p class="lead">${S.esc(g[1] || '')}</p>
        <dl class="tiles small"><div><dt>Races held</dt><dd>${races}</dd></div><div><dt>First race</dt><dd>${ys.length ? Math.min(...ys) : '–'}</dd></div><div><dt>Latest race</dt><dd>${ys.length ? Math.max(...ys) : '–'}</dd></div>${g[0] ? `<div><dt>Lap length</dt><dd>${g[0]}<small> km</small></dd></div>` : ''}<div><dt>Won from P1</dt><dd>${withGrid.length ? Math.round(p1 / withGrid.length * 100) + '%' : '–'}</dd></div></dl>
        <p class="note">Lap length is for the latest Grand Prix layout.${low && low.grid > 1 ? ` Lowest winning start: P${low.grid}, ${S.esc(S.name(low.driver))}, ${low.year}.` : ''}</p>
        <p class="note">Races held here: ${S.esc(names.join(', '))}.</p><p><a href="${S.esc(c.url)}" rel="noopener">Read more on Wikipedia</a></p></div></header>
      ${w.length ? `<section class="two"><div><h2>Most wins, drivers</h2>${G.bars(drivers.map(d => ({ html: S.driverLink(d.id), text: S.name(d.id), n: d.n })), 'wins')}</div><div><h2>Most wins, teams</h2>${G.bars(teams.map(d => ({ html: S.teamLink(d.id), text: S.team(d.id), n: d.n })), 'wins')}</div></section>
      <section><h2>Every winner</h2><div class="scroll"><table><thead><tr><th>Year</th><th>Race</th><th>Winner</th><th>Team</th><th class="num">Started</th><th class="num">Time</th></tr></thead><tbody>${w.slice().reverse().map(x => `<tr><td><a href="#/season/${x.year}/${x.round}">${x.year}</a></td><td>${S.esc(x.race)}</td><td>${S.driverLink(x.driver)}</td><td>${S.teamLink(x.team)}</td><td class="num">${x.grid ? 'P' + x.grid : '–'}</td><td class="num">${S.esc(x.time || '–')}</td></tr>`).join('')}</tbody></table></div>${w.length > races ? '<p class="note">Some years list two winners because drivers could share a car in the 1950s.</p>' : ''}</section>` : ''}`,
      after(root) {
        let shown = n;
        const redraw = () => { root.querySelector('[data-map]').innerHTML = draw(id, shown); };
        root.querySelectorAll('[data-l]').forEach(b => b.addEventListener('click', () => {
          const i = shown = +b.dataset.l;
          root.querySelectorAll('[data-l]').forEach(o => o.setAttribute('aria-pressed', o === b));
          redraw(); root.querySelector('[data-key]').innerHTML = G.trackKey(id, i);
          root.querySelector('[data-years]').textContent = 'Layout used: ' + S.seasonsText(c.l[i].y);
          history.replaceState(null, '', `#/tracks/${id}?l=${i + 1}`);
        }));
        phone.addEventListener('change', redraw); return () => phone.removeEventListener('change', redraw);
      } };
  }
})();
