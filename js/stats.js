// Lookups and totals worked out from the saved data, plus small text helpers.
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plural = (n, one, many) => `${n.toLocaleString('en-GB')} ${n === 1 ? one : many || one + 's'}`;
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

  // Names for the columns of the compact rows in data/results.js
  const win = w => ({ year: w[0], round: w[1], race: w[2], circuit: w[3], date: w[4], driver: w[5], team: w[6], grid: w[7], time: w[8] });
  const wins = GG.winners.map(win);
  const raceCount = list => new Set(list.map(w => w.year + '-' + w.round)).size;

  function tally(list, key) {
    const m = new Map();
    list.forEach(x => m.set(x[key], (m.get(x[key]) || 0) + 1));
    return [...m].map(([id, n]) => ({ id, n })).sort((a, b) => b.n - a.n);
  }

  // Two drivers who shared a winning car give their team one win, not two.
  const teamWins = list => { const seen = new Set(); return tally(list.filter(w => { const k = [w.year, w.round, w.team].join(); return !seen.has(k) && seen.add(k); }), 'team'); };

  // A champion who changed teams mid-season is credited to the team they won most races with.
  function championTeam(year, driver, teams) {
    if (teams.length < 2) return teams[0];
    const t = tally(wins.filter(w => w.year === +year && w.driver === driver), 'team')[0];
    return t ? t.id : teams[teams.length - 1];
  }
  function finished(year) { return +year < GG.season.year || GG.season.races.every(r => GG.season.results[r.r]); }
  const champions = () => Object.keys(GG.standings).filter(finished).map(Number).sort((a, b) => b - a).map(y => {
    const s = GG.standings[y], d = s.d.find(r => r[0] === '1'), c = s.c.find(r => r[0] === '1');
    return { year: y, driver: d[1], team: championTeam(y, d[1], d[4]), points: d[2], cons: c && c[1] };
  });

  function career(id) {
    const seasons = GG.careers[id] || {}, t = { starts: 0, wins: 0, podiums: 0, p1: 0, best: null, points: 0, titles: 0, seasons: 0 };
    Object.values(seasons).forEach(s => {
      t.starts += s.s; t.wins += s.w; t.podiums += s.p; t.p1 += s.g;
      if (s.b && (!t.best || s.b < t.best)) t.best = s.b;
      if (s.s) t.seasons++;
    });
    Object.values(GG.standings).forEach(s => { const r = s.d.find(x => x[1] === id); if (r) t.points += r[2]; });
    t.titles = champions().filter(c => c.driver === id).length;
    return t;
  }

  // Points after each round of the detailed season, including sprints.
  function pointsByRound(id) {
    let sum = 0; const out = [];
    GG.season.races.forEach(r => {
      if (!GG.season.results[r.r]) return;
      [GG.season.results[r.r], GG.season.sprints[r.r] || []].forEach(rows => rows.forEach(x => { if (x[1] === id) sum += x[7]; }));
      out.push({ round: r.r, label: r.n, points: sum });
    });
    return out;
  }

  // The team a driver last raced for in the detailed season; falls back to the standings.
  function teamOf(id) {
    const rounds = Object.keys(GG.season.results).map(Number).sort((a, b) => b - a);
    for (const r of rounds) { const row = GG.season.results[r].find(x => x[1] === id); if (row) return row[2]; }
    const s = current().d.find(x => x[1] === id);
    return s ? s[4][s[4].length - 1] : null;
  }
  // Newest season that has standings (a new year starts with none).
  const current = () => {
    const y = Math.max(...Object.keys(GG.standings).filter(k => GG.standings[k].d.length).map(Number));
    return Object.assign({ year: y }, GG.standings[y]);
  };

  const name = id => (GG.people[id] || { n: id }).n;
  const team = id => (GG.teamGuides[id] && GG.teamGuides[id].short) || (GG.cons[id] || { n: id }).n;
  const colour = id => (GG.teamGuides[id] || {}).colour || '#a2a9b4';
  const isCurrent = id => !!GG.careers[id] || current().d.some(r => r[1] === id);
  const driverLink = id => isCurrent(id) ? `<a href="#/drivers/${esc(id)}">${esc(name(id))}</a>` : esc(name(id));
  const teamLink = id => id == null ? '–' : GG.teamGuides[id] || current().c.some(r => r[1] === id) ? `<a href="#/teams/${esc(id)}">${esc(team(id))}</a>` : esc(team(id));
  const trackLink = id => `<a href="#/tracks/${esc(id)}">${esc((GG.circuits[id] || { n: id }).n)}</a>`;
  const date = (d, o) => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', o || { day: 'numeric', month: 'short', year: 'numeric' });
  const onCalendar = id => GG.season.races.some(r => r.c === id);

  // "2000-2027" -> "2000–present"; a lone future year is marked as planned.
  const seasonsText = s => s.split(',').map(p => {
    const [a, b] = p.split('-').map(Number), y = GG.season.year;
    if (b) return b > y ? `${a}–present` : `${a}–${b}`;
    return a > y ? `${a} (planned)` : String(a);
  }).join(', ');

  GG.s = { esc, plural, plain, wins, raceCount, tally, teamWins, champions, finished, career, pointsByRound, teamOf, current, name, team, colour, isCurrent, driverLink, teamLink, trackLink, date, onCalendar, seasonsText };
  GG.pages = {};
})();
