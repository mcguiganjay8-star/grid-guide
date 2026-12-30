(function () {
  const S = GG.s, G = GG.g;

  function next() {
    const at = r => new Date(r.d + 'T' + (r.t || '12:00:00Z'));
    const r = (GG.nextRaces || GG.season.races).find(r => at(r) > new Date());
    return r && { ...r, at: at(r) };
  }
  function hero() {
    const n = next();
    if (n) return { circuit: n.c, html: `<p class="kicker">Next race, round ${n.r}</p><h1>${S.esc(n.n)}</h1>
      <p class="lead">${n.at.toLocaleString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })} your time</p>
      <div class="count" data-until="${n.at.getTime()}" role="timer"></div><p><a class="btn" href="#/tracks/${S.esc(n.c)}">See the track</a></p>` };
    const y = GG.season.year, d = S.current().d[0], c = S.current().c[0], last = GG.season.races[GG.season.races.length - 1];
    return { circuit: last.c, html: `<p class="kicker">${y} season complete</p><h1>${S.esc(S.name(d[1]))} is world champion</h1>
      <p class="lead">${S.plural(d[3], 'win')} and ${d[2]} points for ${S.esc(S.team(S.teamOf(d[1])))}. ${S.esc(S.team(c[1]))} took the teams' title with ${c[2]} points.</p>
      <p><a class="btn" href="#/season/${y}">Look back at ${y}</a> <a class="btn ghost" href="#/drivers/${S.esc(d[1])}">Meet the champion</a></p>` };
  }

  GG.pages.home = () => {
    const h = hero(), cur = S.current(), ids = Object.keys(GG.circuits);
    const pick = ids[Math.floor(Date.now() / 864e5) % ids.length], c = GG.circuits[pick], w = S.wins.filter(x => x.circuit === pick);
    return { title: '', html: `
      <section class="hero"><div>${h.html}</div><a class="hero-track" href="#/tracks/${S.esc(h.circuit)}">${G.track(h.circuit, null, 'draw')}<span>${S.esc(GG.circuits[h.circuit].n)}</span></a></section>
      <section class="two">
        <div><div class="head"><h2>Drivers, ${cur.year}</h2><a href="#/season/${cur.year}">Full standings</a></div>
          <ol class="top5">${cur.d.slice(0, 5).map(r => { const t = S.teamOf(r[1]); return `<li style="--c:${S.colour(t)}"><b class="pos">${S.esc(r[0])}</b><span><a href="#/drivers/${S.esc(r[1])}">${S.esc(S.name(r[1]))}</a><small>${S.esc(S.team(t))}</small></span><b>${r[2]}</b></li>`; }).join('')}</ol></div>
        <div><div class="head"><h2>Teams, ${cur.year}</h2><a href="#/teams">All teams</a></div>
          <ol class="top5">${cur.c.slice(0, 5).map(r => `<li style="--c:${S.colour(r[1])}"><b class="pos">${S.esc(r[0])}</b><span><a href="#/teams/${S.esc(r[1])}">${S.esc(S.team(r[1]))}</a><small>${S.plural(r[3], 'win')}</small></span><b>${r[2]}</b></li>`).join('')}</ol></div>
      </section>
      <section class="feature"><a href="#/tracks/${pick}">${G.track(pick)}</a><div><p class="kicker">Track of the day</p><h2><a href="#/tracks/${pick}">${S.esc(c.n)}</a></h2>
        <p class="muted">${S.esc(c.city)}, ${S.esc(c.country)}. ${S.plural(S.raceCount(w), 'Grand Prix', 'Grands Prix')}.</p><p>${S.esc((GG.trackGuides[pick] || [])[1])}</p></div></section>
      <section class="ways">
        <a href="#/tracks"><b>${ids.length} tracks</b><span>Every layout and every winner since 1950</span></a>
        <a href="#/compare"><b>Compare drivers</b><span>Put any two side by side</span></a>
        <a href="#/news"><b>News</b><span>Headlines from the FIA and Formula 1</span></a>
        <a href="#/history"><b>History</b><span>Champions, records and eras</span></a>
      </section>`,
      after(root) {
        const el = root.querySelector('[data-until]'); if (!el) return;
        const tick = () => { const s = Math.max(0, (el.dataset.until - Date.now()) / 1000);
          el.innerHTML = [['days', s / 86400], ['hrs', s / 3600 % 24], ['min', s / 60 % 60], ['sec', s % 60]].map(([l, v]) => `<span><b>${String(Math.floor(v)).padStart(2, '0')}</b>${l}</span>`).join(''); };
        tick(); const t = setInterval(tick, 1000); return () => clearInterval(t);
      } };
  };

  GG.pages.credits = () => ({ title: 'Credits', html: `<h1>Credits and sources</h1><div class="prose">
    <h2>Results and standings</h2><p>From the <a href="https://github.com/jolpica/jolpica-f1">Jolpica F1 API</a>, the successor to Ergast, used under <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>.</p>
    <h2>Track outlines</h2><p>From <a href="https://github.com/julesr0y/f1-circuits-svg">f1-circuits-svg</a>, used under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. The outlines are restyled here. Sector lines, corner numbers, mode zones and speed traps were measured from the circuit maps on <a href="https://www.formula1.com/">formula1.com</a> and drawn again for this site, so positions are approximate.</p>
    <h2>News</h2><p>Headlines and links come from the public feeds of <a href="https://www.fia.com/news">fia.com</a> and <a href="https://www.formula1.com/en/latest">formula1.com</a>.</p>
    <h2>Driver photos</h2><p>Freely licensed files from Wikipedia and Wikimedia Commons.</p><ul data-credits><li>Photo credits appear here once photos have loaded.</li></ul>
    <h2>Written guides</h2><p>Original text for this project. Team facts were last checked in ${S.esc(GG.guidesChecked)}.</p>
    <h2>Car and helmet drawings</h2><p>Original illustrations. One generic car shape is recoloured for each team, so it does not show real bodywork. Helmets combine team and national colours with a pattern made for this site; they are not the designs drivers really wear.</p>
    <h2>Trademarks</h2><p>Formula 1, team and driver names belong to their owners and are used only to describe them.</p></div>
    <span data-photo="" hidden></span>`,
    after(root) {
      const fill = () => { const p = GG.api.photos(), k = Object.keys(p); if (k.length) root.querySelector('[data-credits]').innerHTML = k.map(id => `<li>${S.esc(S.name(id))}: ${S.esc(p[id].by)}, ${S.esc(p[id].licence)}. <a href="${S.esc(p[id].page)}">Source</a></li>`).join(''); };
      fill(); GG.api.showPhotos(root).then(fill);
    } });
})();
