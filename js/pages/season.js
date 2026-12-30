(function () {
  const S = GG.s, G = GG.g;
  GG.pages.season = args => args[1] ? race(+args[0], +args[1]) : season(args[0] ? +args[0] : S.current().year);

  function season(y) {
    const st = GG.standings[y]; if (!st) return null;
    const full = y === GG.season.year, done = S.finished(y);
    const races = full ? GG.season.races : [...new Map(S.wins.filter(w => w.year === y).map(w => [w.round, { r: w.round, n: w.race, c: w.circuit, d: w.date }])).values()].sort((a, b) => a.r - b.r);
    const winners = r => full ? (GG.season.results[r.r] || []).filter(x => x[0] === '1').map(x => x[1]) : S.wins.filter(w => w.year === y && w.round === r.r).map(w => w.driver);
    const years = Object.keys(GG.standings).filter(k => GG.standings[k].d.length).sort((a, b) => b - a);
    const cell = v => /^\d+$/.test(v) ? `<span class="p p${+v <= 3 ? v : ''}">${v}</span>` : '–';
    const champ = S.champions().find(c => c.year === y);
    return { title: `${y} season`, html: `<div class="head"><h1>${y} season</h1><label class="inline">Season <select data-year>${years.map(k => `<option ${+k === y ? 'selected' : ''}>${k}</option>`).join('')}</select></label></div>
      ${done && champ ? `<p class="lead">${S.driverLink(champ.driver)} won the drivers' title${champ.cons ? ` and ${S.teamLink(champ.cons)} the teams' title` : ''}.${champ.cons ? '' : ' The teams\' championship began in 1958.'}</p>` : ''}
      ${full && Object.keys(GG.season.results).length ? G.lines(st.d.slice(0, 5).map(r => ({ name: GG.people[r[1]].f, points: S.pointsByRound(r[1]) })), `Points through ${y}, top five drivers`) : ''}
      <section class="two"><div><h2>Drivers</h2><div class="scroll"><table><thead><tr><th>Pos</th><th>Driver</th><th>Team</th><th class="num">Wins</th><th class="num">Points</th></tr></thead><tbody>${st.d.map(r => `<tr><td>${cell(r[0])}</td><td>${S.driverLink(r[1])}</td><td>${r[4].map(S.teamLink).join(', ')}</td><td class="num">${r[3]}</td><td class="num"><b>${r[2]}</b></td></tr>`).join('')}</tbody></table></div></div>
      ${st.c.length ? `<div><h2>Teams</h2><div class="scroll"><table><thead><tr><th>Pos</th><th>Team</th><th class="num">Wins</th><th class="num">Points</th></tr></thead><tbody>${st.c.map(r => `<tr><td>${cell(r[0])}</td><td>${S.teamLink(r[1])}</td><td class="num">${r[3]}</td><td class="num"><b>${r[2]}</b></td></tr>`).join('')}</tbody></table></div></div>` : ''}</section>
      <section><h2>Races</h2><div class="scroll"><table><thead><tr><th>Round</th><th>Date</th><th>Race</th><th>Track</th><th>Winner</th></tr></thead><tbody>${races.map(r => { const w = winners(r); return `<tr><td>${r.r}</td><td class="nowrap">${S.date(r.d, { day: 'numeric', month: 'short' })}</td><td>${w.length ? `<a href="#/season/${y}/${r.r}">${S.esc(r.n)}</a>` : S.esc(r.n)}${r.s ? ' <span class="tag">Sprint</span>' : ''}</td><td>${S.trackLink(r.c)}</td><td>${w.map(S.driverLink).join(', ') || '–'}</td></tr>`; }).join('')}</tbody></table></div></section>`,
      after(root) { root.querySelector('[data-year]').addEventListener('change', e => { location.hash = '#/season/' + e.target.value; }); } };
  }

  function race(y, n) {
    const full = y === GG.season.year, saved = full && GG.season.results[n];
    const w = S.wins.find(x => x.year === y && x.round === n), r = full ? GG.season.races.find(x => x.r === n) : w && { n: w.race, c: w.circuit, d: w.date };
    if (!r) return null;
    const table = rows => `<div class="scroll"><table><thead><tr><th>Pos</th><th>Driver</th><th>Team</th><th class="num">Started</th><th class="num">Laps</th><th>Time or status</th><th class="num">Points</th></tr></thead><tbody>${rows.map(x => `<tr><td>${GG.place(x)}</td><td>${S.driverLink(x[1])}</td><td>${S.teamLink(x[2])}</td><td class="num">${x[3] ? 'P' + x[3] : '–'}</td><td class="num">${x[4]}</td><td>${S.esc(x[5] || x[6])}</td><td class="num">${x[7] || ''}</td></tr>`).join('')}</tbody></table></div>`;
    const sprint = full && GG.season.sprints[n];
    const has = k => full ? GG.season.races.some(x => x.r === k) : S.wins.some(x => x.year === y && x.round === k);
    return { title: `${r.n} ${y}`, html: `<p class="crumb"><a href="#/season/${y}">${y} season</a></p>
      <header class="race-head"><div><p class="kicker">Round ${n}</p><h1>${S.esc(r.n)} ${y}</h1><p class="lead">${S.date(r.d, { weekday: 'long', day: 'numeric', month: 'long' })}, ${S.trackLink(r.c)}</p>
      <p>${has(n - 1) ? `<a class="btn ghost" href="#/season/${y}/${n - 1}">Previous race</a> ` : ''}${has(n + 1) ? `<a class="btn ghost" href="#/season/${y}/${n + 1}">Next race</a>` : ''}</p></div><a href="#/tracks/${S.esc(r.c)}" aria-label="About this track">${G.track(r.c, layoutFor(r.c, y))}</a></header>
      <section><h2>Race result</h2><div data-rows>${saved ? table(saved) : full ? '<p class="note">This race has not been run yet.</p>' : '<p class="note">Loading the full result…</p>'}</div></section>${sprint ? `<section><h2>Sprint result</h2>${table(sprint)}</section>` : ''}`,
      after(root) {
        if (saved || full) return;
        const box = root.querySelector('[data-rows]');
        GG.api.round(y, n).then(rows => { if (!rows.length) throw 0; box.innerHTML = table(rows); }).catch(() => {
          box.innerHTML = `<p>${S.esc(S.wins.filter(x => x.year === y && x.round === n).map(x => S.name(x.driver)).join(' and '))} won this race. The full result could not be loaded. Check your connection, then reload the page.</p>`; });
      } };
  }
  function layoutFor(c, y) {
    const i = GG.circuits[c].l.findIndex(l => l.y.split(',').some(p => { const [a, b] = p.split('-').map(Number); return y >= a && y <= (b || a); }));
    return i < 0 ? null : i;
  }
})();
