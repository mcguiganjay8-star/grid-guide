(function () {
  const S = GG.s, G = GG.g, A = G.SERIES[0], B = G.SERIES[1];
  GG.pages.compare = (args, q) => {
    const ids = S.current().d.map(r => r[1]), ok = v => ids.includes(v) ? v : null;
    const a = ok(q.get('a')) || ids.find(i => i !== q.get('b')), b = ok(q.get('b')) || ids.find(i => i !== a);
    const pick = (k, v) => `<select name="${k}" aria-label="${k === 'a' ? 'First' : 'Second'} driver">${ids.slice().sort((x, y) => S.plain(GG.people[x].f).localeCompare(S.plain(GG.people[y].f))).map(i => `<option value="${S.esc(i)}" ${i === v ? 'selected' : ''}>${S.esc(S.name(i))}</option>`).join('')}</select>`;
    const ca = S.career(a), cb = S.career(b), row = id => S.current().d.find(r => r[1] === id), y = S.current().year;
    const pct = c => c.starts ? +(c.wins / c.starts * 100).toFixed(1) : 0;
    const lines = [[`${y} points`, row(a)[2], row(b)[2]], [`${y} wins`, row(a)[3], row(b)[3]], ['World titles', ca.titles, cb.titles], ['Career wins', ca.wins, cb.wins], ['Podiums', ca.podiums, cb.podiums], ['P1 starts', ca.p1, cb.p1], ['Races', ca.starts, cb.starts], ['Career points', +ca.points.toFixed(1), +cb.points.toFixed(1)], ['Win rate', pct(ca), pct(cb), '%']];
    // Head to head: races in the detailed season where both took part and at least one was classified.
    let ha = 0, hb = 0;
    Object.values(GG.season.results).forEach(rs => { const x = rs.find(r => r[1] === a), z = rs.find(r => r[1] === b); if (!x || !z) return; const px = +x[0] || 99, pz = +z[0] || 99; if (px < pz) ha++; else if (pz < px) hb++; });
    lines.splice(2, 0, [`${GG.season.year} races finished ahead`, ha, hb]);
    const who = (id, col) => `<div class="who" style="--c:${col}">${G.portrait(id)}<h2><a href="#/drivers/${S.esc(id)}">${S.esc(S.name(id))}</a></h2><p class="muted">${S.esc(S.team(S.teamOf(id)))}</p></div>`;
    const pa = S.pointsByRound(a), pb = S.pointsByRound(b);
    return { title: 'Compare drivers', html: `<p class="crumb"><a href="#/drivers">Drivers</a></p><h1>Compare drivers</h1>
      <form class="filters pickers" onsubmit="return false"><label>First driver ${pick('a', a)}</label><button class="btn ghost" type="button" data-swap>Swap</button><label>Second driver ${pick('b', b)}</label></form>
      <div class="versus">${who(a, A)}${who(b, B)}</div>
      <table class="duel"><caption class="vh">${S.esc(S.name(a))} and ${S.esc(S.name(b))} side by side</caption><tbody>${lines.map(([l, x, z, u]) => { const m = Math.max(x, z) || 1, f = v => v.toLocaleString('en-GB') + (u || ''); return `<tr><td class="${x > z ? 'up' : ''}"><b>${f(x)}</b><span><i style="width:${x / m * 100}%;background:${A}"></i></span></td><th scope="row">${l}</th><td class="${z > x ? 'up' : ''}"><span><i style="width:${z / m * 100}%;background:${B}"></i></span><b>${f(z)}</b></td></tr>`; }).join('')}</tbody></table>
      ${pa.length ? G.lines([{ name: GG.people[a].f, points: pa }, { name: GG.people[b].f, points: pb }], `Points through ${GG.season.year}`) : ''}
      <p><button class="btn" type="button" data-copy>Copy link to this comparison</button> <span class="muted" role="status" data-copied></span></p>`,
      after(root) {
        const f = root.querySelector('form'), go = (x, z) => { location.hash = `#/compare?a=${x}&b=${z}`; };
        f.addEventListener('change', e => { let x = f.a.value, z = f.b.value; if (x === z) { if (e.target.name === 'a') z = a; else x = b; } go(x, z); });
        root.querySelector('[data-swap]').addEventListener('click', () => go(b, a));
        root.querySelector('[data-copy]').addEventListener('click', async () => {
          const url = location.href.split('#')[0] + `#/compare?a=${a}&b=${b}`, out = root.querySelector('[data-copied]');
          try { await navigator.clipboard.writeText(url); out.textContent = 'Copied'; } catch (e) { out.textContent = url; }
        });
      } };
  };
})();
