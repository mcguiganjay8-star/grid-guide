(function () {
  const S = GG.s, G = GG.g;
  GG.pages.teams = args => args[0] ? one(args[0]) : list();

  function list() {
    const cur = S.current();
    return { title: 'Teams', html: `<h1>Teams</h1><p class="lead">The ${cur.year} grid, in championship order.</p>
      <div class="cards teams">${cur.c.map(r => `<a class="card team" style="--c:${S.colour(r[1])}" href="#/teams/${S.esc(r[1])}">${G.car(r[1])}
        <h2>${S.esc(S.team(r[1]))}</h2><p>${S.esc(drivers(r[1]).map(id => GG.people[id].f).join(' and '))}</p><p class="stat"><b>${r[2]}</b> points <span>P${S.esc(r[0])}</span></p></a>`).join('')}</div>` };
  }
  // Drivers whose latest race was for this team
  const drivers = t => S.current().d.map(r => r[1]).filter(id => S.teamOf(id) === t);

  function one(id) {
    const cur = S.current(), row = cur.c.find(r => r[1] === id), con = GG.cons[id];
    if (!con || (!row && !GG.teamGuides[id])) return null;
    const g = GG.teamGuides[id] || {}, w = S.wins.filter(x => x.team === id), last = w[w.length - 1];
    const champs = S.champions(), ct = champs.filter(c => c.cons === id), dt = champs.filter(c => c.team === id);
    const facts = [['Base', g.base], [g.bossRole ? 'Leader' : '', g.boss && `${g.boss}<small>${S.esc(g.bossRole)}</small>`], [`Car`, g.chassis], ['Power unit', g.engine], ['In F1 since', g.since]].filter(f => f[1]);
    const rounds = GG.season.races.filter(r => GG.season.results[r.r]);
    const raced = [...new Set(rounds.flatMap(r => GG.season.results[r.r].filter(x => x[2] === id).map(x => x[1])))];
    return { title: S.team(id), html: `<div class="tint" style="--c:${S.colour(id)}">
      <p class="crumb"><a href="#/teams">Teams</a></p>
      <header class="team-head"><div><h1>${S.esc(S.team(id))}</h1><p class="muted">${S.esc(g.full || con.n)}</p><p class="lead">${S.esc(g.intro || 'A full guide to this team has not been written yet.')}</p></div>${G.car(id)}</header>
      <dl class="tiles">
        <div><dt>${cur.year} position</dt><dd>${row ? 'P' + S.esc(row[0]) : '–'}</dd></div><div><dt>${cur.year} points</dt><dd>${row ? row[2] : 0}</dd></div>
        <div><dt>Race wins</dt><dd>${S.raceCount(w)}</dd></div><div><dt>Teams' titles</dt><dd>${ct.length}</dd></div><div><dt>Drivers' titles</dt><dd>${dt.length}</dd></div></dl>
      <p class="note">Wins and titles are counted under this team name only.${last ? ` Latest win: ${S.esc(last.race)} ${last.year}, ${S.esc(S.name(last.driver))}.` : ''}</p>
      <section><h2>Drivers</h2><div class="cards people">${drivers(id).map(GG.driverCard).join('')}</div></section>
      <section class="two"><div><h2>History</h2><p class="prose">${S.esc(g.history || '')}</p>
        ${ct.length ? `<h3>Teams' titles</h3><p>${ct.map(c => c.year).reverse().join(', ')}</p>` : ''}${dt.length ? `<h3>Drivers' titles</h3><p>${dt.slice().reverse().map(c => `${c.year} ${S.esc(GG.people[c.driver].f)}`).join(', ')}</p>` : ''}</div>
        <div><h2>Key facts</h2><dl class="facts">${facts.map(f => `<div><dt>${f[0]}</dt><dd>${f[0] === 'Leader' ? f[1] : S.esc(f[1])}</dd></div>`).join('')}</dl><p class="note">Checked in ${S.esc(GG.guidesChecked)}.</p></div></section>
      ${raced.length ? `<section><h2>${GG.season.year} race by race</h2><div class="scroll"><table><thead><tr><th>Round</th><th>Race</th>${raced.map(d => `<th class="num">${S.esc(GG.people[d].f)}</th>`).join('')}</tr></thead><tbody>
        ${rounds.map(r => `<tr><td>${r.r}</td><td><a href="#/season/${GG.season.year}/${r.r}">${S.esc(r.n)}</a></td>${raced.map(d => { const x = GG.season.results[r.r].find(x => x[1] === d && x[2] === id); return `<td class="num">${x ? GG.place(x) : ''}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div></section>` : ''}
      </div>` };
  }

  // Finishing position with podiums marked; R = retired and so on.
  const WORDS = { R: 'Retired', D: 'Disqualified', E: 'Excluded', W: 'Withdrawn', N: 'Not classified', F: 'Did not qualify' };
  GG.place = x => WORDS[x[0]] ? `<abbr title="${WORDS[x[0]]}${/^(Retired|Withdrew|Disqualified)$/.test(x[6]) ? '' : ': ' + S.esc(x[6])}">${{ R: 'Ret', D: 'DSQ', E: 'EX', W: 'WD', N: 'NC', F: 'DNQ' }[x[0]]}</abbr>` : `<span class="p p${+x[0] <= 3 ? x[0] : ''}">${S.esc(x[0])}</span>`;
  GG.driverCard = id => { const t = S.teamOf(id), r = S.current().d.find(x => x[1] === id);
    return `<a class="card person" style="--c:${S.colour(t)}" href="#/drivers/${S.esc(id)}">${G.portrait(id)}<h3>${S.esc(S.name(id))}</h3><p>${S.esc(S.team(t))}</p>${r ? `<p class="stat"><b>${r[2]}</b> points <span>P${S.esc(r[0])}</span></p>` : ''}</a>`; };
})();
