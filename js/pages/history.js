(function () {
  const S = GG.s, G = GG.g;
  GG.pages.history = () => {
    const ch = S.champions(), p1 = GG.p1.map(r => ({ driver: r[3] }));
    const d = list => list.slice(0, 10).map(x => ({ html: S.driverLink(x.id), text: S.name(x.id), n: x.n })), t = list => list.slice(0, 10).map(x => ({ html: S.teamLink(x.id), text: S.team(x.id), n: x.n }));
    const block = (h, rows, unit) => `<div><h3>${h}</h3>${G.bars(rows, unit)}</div>`;
    return { title: 'History', html: `<h1>History</h1><p class="lead">${ch.length} champions' seasons and ${S.raceCount(S.wins).toLocaleString('en-GB')} world championship races since 1950.</p>
      <section><h2>The eras</h2><ol class="eras">${GG.eras.map(e => `<li><span class="era-y">${S.esc(e[0].replace(/-$/, '–now').replace('-', '–'))}</span><div><h3>${S.esc(e[1])}</h3><p>${S.esc(e[2])}</p></div></li>`).join('')}</ol></section>
      <section><h2>All-time records</h2><div class="records">${block('Drivers\' titles', d(S.tally(ch, 'driver')), 'titles')}${block('Race wins, drivers', d(S.tally(S.wins, 'driver')), 'wins')}${block('Races started from P1', d(S.tally(p1, 'driver')), 'starts')}${block('Teams\' titles', t(S.tally(ch.filter(c => c.cons), 'cons')), 'titles')}${block('Race wins, teams', t(S.teamWins(S.wins)), 'wins')}</div>
      <p class="note">Wins include the Indianapolis 500 from 1950 to 1960, when it counted towards the championship. In shared drives, each driver is credited. Teams are counted by the name they raced under.</p></section>
      <section><h2>Every champion</h2><div class="scroll"><table><thead><tr><th>Season</th><th>Champion</th><th>Drove for</th><th class="num">Points</th><th>Teams' champion</th></tr></thead><tbody>${ch.map(c => `<tr><td><a href="#/season/${c.year}">${c.year}</a></td><td>${S.driverLink(c.driver)}</td><td>${S.teamLink(c.team)}</td><td class="num">${c.points}</td><td>${c.cons ? S.teamLink(c.cons) : '<span class="muted">Began in 1958</span>'}</td></tr>`).join('')}</tbody></table></div></section>` };
  };
})();
