(function () {
  const S = GG.s, G = GG.g;
  GG.pages.drivers = args => args[0] ? one(args[0]) : list();

  function list() {
    const cur = S.current();
    return { title: 'Drivers', html: `<div class="head"><h1>Drivers</h1><a class="btn" href="#/compare">Compare drivers</a></div><p class="lead">Everyone who raced in ${cur.year}, in championship order.</p><div class="cards people">${cur.d.map(r => GG.driverCard(r[1])).join('')}</div>` };
  }

  function one(id) {
    if (!GG.people[id] || !S.isCurrent(id)) return null;
    const p = GG.people[id], t = S.teamOf(id), c = S.career(id), cur = S.current(), row = cur.d.find(r => r[1] === id), seasons = GG.careers[id] || {};
    const age = p.dob && Math.floor((Date.now() - new Date(p.dob)) / 315576e5), mine = S.wins.filter(w => w.driver === id), pts = S.pointsByRound(id);
    const first = Object.keys(seasons).find(y => seasons[y].s);
    const facts = [['Team', t && S.teamLink(t)], ['Number', S.esc(p.num || '–')], ['Nationality', S.esc(p.nat)], ['Born', p.dob && `${S.date(p.dob, { day: 'numeric', month: 'long', year: 'numeric' })} (age ${age})`], ['First F1 season', first], ['First win', mine[0] && `${S.esc(mine[0].race)} ${mine[0].year}`]].filter(f => f[1]);
    const best = Math.max(1, ...Object.values(seasons).map(s => s.w));
    return { title: p.n, html: `<div class="tint" style="--c:${S.colour(t)}">
      <p class="crumb"><a href="#/drivers">Drivers</a></p>
      <header class="driver-head">${G.portrait(id, true)}<div><h1>${S.esc(p.n)}</h1><p class="lead">${S.esc(GG.driverGuides[id] || 'A profile for this driver has not been written yet.')}</p>
        <dl class="facts">${facts.map(f => `<div><dt>${f[0]}</dt><dd>${f[1]}</dd></div>`).join('')}</dl><p><a class="btn" href="#/compare?a=${S.esc(id)}">Compare with another driver</a></p></div></header>
      <p class="note" data-credit="${S.esc(id)}"></p>
      <h2>Career</h2><dl class="tiles">${[['Titles', c.titles], ['Wins', c.wins], ['Podiums', c.podiums], ['P1 starts', c.p1], ['Races', c.starts], ['Points', +c.points.toFixed(1)], ['Best finish', c.best ? 'P' + c.best : '–']].map(x => `<div><dt>${x[0]}</dt><dd>${x[1].toLocaleString('en-GB')}</dd></div>`).join('')}</dl>
      <p class="note">P1 starts counts races started from first place, which can differ from fastest qualifying because of penalties. Career totals saved ${S.date(GG.savedAt.slice(0, 10))}.</p>
      ${pts.length ? `<section>${G.lines([{ name: p.f, points: pts, colour: S.colour(t) }], `Points through ${GG.season.year}`)}</section>` : ''}
      <section><h2>Season by season</h2><div class="scroll"><table><thead><tr><th>Season</th><th>Team</th><th class="num">Races</th><th class="num">Wins</th><th class="num">Podiums</th><th class="num">P1 starts</th><th class="num">Best</th><th class="num">Points</th><th class="num">Final position</th></tr></thead><tbody>
      ${Object.keys(seasons).reverse().map(y => { const s = seasons[y], r = GG.standings[y] && GG.standings[y].d.find(x => x[1] === id); return `<tr><td><a href="#/season/${y}">${y}</a></td><td>${s.t.map(S.teamLink).join(', ')}</td><td class="num">${s.s}</td><td class="num">${s.w}</td><td class="num">${s.p}</td><td class="num">${s.g}</td><td class="num">${s.b ? 'P' + s.b : '–'}</td><td class="num">${r ? r[2] : '–'}</td><td class="num">${r && /^\d+$/.test(r[0]) ? `<span class="p p${+r[0] <= 3 ? r[0] : ''}">${r[0]}</span>` : '–'}</td></tr>`; }).join('')}</tbody></table></div></section>
      ${mine.length ? `<section><details><summary>All ${S.plural(mine.length, 'win')}</summary><div class="scroll"><table><thead><tr><th>Date</th><th>Race</th><th>Track</th><th>Team</th><th class="num">Started</th></tr></thead><tbody>${mine.slice().reverse().map(w => `<tr><td>${S.date(w.date)}</td><td>${S.esc(w.race)}</td><td>${S.trackLink(w.circuit)}</td><td>${S.teamLink(w.team)}</td><td class="num">${w.grid ? 'P' + w.grid : 'Pit lane'}</td></tr>`).join('')}</tbody></table></div></details></section>` : ''}
      </div>` };
  }
})();
