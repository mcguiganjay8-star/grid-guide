// Drawn graphics: car, number badge, track outline and charts.
(function () {
  const { esc, name, team, colour, teamOf } = GG.s;
  const SERIES = ['#338ced', '#e76624', '#00a888', '#d28e05', '#e24d8b'];

  // One side-on car drawing, recoloured for each team. Not a model of any real car.
  function car(id) {
    const g = GG.teamGuides[id] || {}, b = g.body || '#8b929c', t = g.trim || '#f1f3f5';
    const wheel = x => `<g><circle cx="${x}" cy="132" r="39" fill="#1a1c20" stroke="#4a505a" stroke-width="2"/><circle cx="${x}" cy="132" r="31" fill="none" stroke="#ffd400" stroke-width="2" stroke-dasharray="42 55" opacity=".85"/><circle cx="${x}" cy="132" r="21" fill="#2c3037" stroke="#5b626d"/><circle cx="${x}" cy="132" r="5" fill="#8b929c"/></g>`;
    return `<svg class="car" viewBox="0 0 660 190" role="img" aria-label="Illustration of a racing car in ${esc(team(id))} colours">
      <ellipse cx="330" cy="174" rx="300" ry="7" fill="#000" opacity=".45"/>
      <path d="M22 48h72l6 12-4 44H74l-6-34-46-6z" fill="${b}" stroke="#fff" stroke-opacity=".16"/><path d="M22 48h72l3 7H22z" fill="${t}"/>
      <path d="M84 100l34-4v22H88z" fill="#23262c"/>
      <path d="M104 104C150 84 205 58 252 50l20-18h16l6 22c14 2 26 8 34 22l72 4c62 6 128 22 196 46l22 12v8l-74 6-124 2-250-2-54-14z" fill="${b}" stroke="#fff" stroke-opacity=".22" stroke-width="1.5"/>
      <path d="M130 98C176 80 214 64 256 56l14 14c-40 6-84 20-124 38z" fill="${t}" opacity=".92"/>
      <path d="M400 80c62 6 128 22 196 46l6 4c-70-14-134-26-206-30z" fill="${t}" opacity=".92"/>
      <path d="M272 32h16l3 14h-24z" fill="#101216"/>
      <path d="M214 108c30-14 74-18 112-14l26 10c-10 16-28 26-52 30h-74c-12-6-16-16-12-26z" fill="#000" opacity=".28"/>
      <path d="M322 78h74l-8 8h-60z" fill="#101216"/>
      <path d="M334 79a15 15 0 0130-3l1 4z" fill="${t}" stroke="#101216" stroke-width="2"/><path d="M350 70h14l1 6h-14z" fill="#101216"/>
      <path d="M304 66c24-14 62-14 84 0l22 16" fill="none" stroke="#3a3f48" stroke-width="7" stroke-linecap="round"/><path d="M386 65l-6 15" stroke="#3a3f48" stroke-width="5"/>
      <path d="M176 156h284l22-8v10l-14 6H186z" fill="#23262c"/><path d="M176 156h284" stroke="${t}" stroke-width="2"/>
      <path d="M568 134l64 4 12 12v8h-70l-20-10z" fill="${b}" stroke="#fff" stroke-opacity=".16"/><path d="M574 158h70v5h-66z" fill="${t}"/><path d="M632 128h9l5 34h-9z" fill="#23262c" stroke="#fff" stroke-opacity=".2"/>
      ${wheel(138)}${wheel(520)}</svg>`;
  }

  function badge(id, size) {
    const p = GG.people[id] || {};
    const c = colour(teamOf(id));
    return `<span class="badge ${size || ''}" style="--c:${c}" aria-hidden="true">${esc(p.num || (p.code || p.f || '?').slice(0, 3))}</span>`;
  }

  // Photo slot: shows the number badge until a freely licensed photo arrives (see api.js).
  const portrait = (id, big) => `<span class="portrait ${big ? 'big' : ''}" data-photo="${esc(id)}">${badge(id, big ? 'huge' : 'large')}</span>`;

  function track(id, i, cls) {
    const c = GG.circuits[id], n = i == null ? c.l.length - 1 : i, l = c.l[n];
    return `<svg class="track ${cls || ''}" viewBox="-14 -14 528 528" role="img" aria-label="Track outline of ${esc(c.n)}, layout used ${esc(GG.s.seasonsText(l.y))}">
      <path class="kerb" d="${esc(l.p)}"/><path class="road" pathLength="1" d="${esc(l.p)}"/></svg>`;
  }

  // Horizontal bars. rows: [{html, n, text}]
  function bars(rows, unit, col) {
    const max = Math.max(1, ...rows.map(r => r.n));
    return `<ol class="bars">${rows.map(r => `<li data-tip="${esc(`${r.text}: ${r.n} ${unit}`)}"><span class="bars-n">${r.html}</span><span class="bars-t"><i style="width:${(r.n / max * 100).toFixed(1)}%;${col || r.colour ? `background:${r.colour || col}` : ''}"></i></span><b>${r.n}</b></li>`).join('')}</ol>`;
  }

  // Points through the season. series: [{name, points:[{round,label,points}]}]
  let charts = [];
  function lines(series, title) {
    const W = 860, H = 330, L = 44, R = series.length > 1 ? 132 : 60, T = 16, B = 34;
    const pts = series[0].points, n = pts.length;
    if (!n) return '';
    const top = Math.max(10, ...series.map(s => s.points[n - 1].points));
    const step = [2, 5, 10, 20, 25, 50, 100, 200].find(s => top / s <= 6) || 200, max = Math.ceil(top / step) * step;
    const x = i => L + (W - L - R) * (n === 1 ? .5 : i / (n - 1)), y = v => T + (H - T - B) * (1 - v / max);
    // Keep the end labels apart; a thin leader joins each one to its line.
    const ends = series.map((s, k) => ({ k, y: y(s.points[n - 1].points) })).sort((a, b) => a.y - b.y);
    ends.forEach((e, i) => { e.ly = i ? Math.max(e.y, ends[i - 1].ly + 17) : e.y; });
    const over = ends[ends.length - 1].ly - (H - B); if (over > 0) for (let i = ends.length - 1, lim = H - B; i >= 0; i--) { ends[i].ly = Math.min(ends[i].ly, lim); lim = ends[i].ly - 17; }
    const id = charts.push({ series, x, y, n, W }) - 1;
    let grid = ''; for (let v = 0; v <= max; v += step) grid += `<path class="grid" d="M${L} ${y(v)}H${W - R}"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
    const every = Math.ceil(n / 12);
    const ticks = pts.map((p, i) => i % every ? '' : `<text x="${x(i)}" y="${H - 12}" text-anchor="middle">${p.round}</text>`).join('');
    const col = k => series[k].colour || SERIES[k];
    return `<figure class="chart"><figcaption>${esc(title)}</figcaption>
      ${series.length > 1 ? `<ul class="legend">${series.map((s, k) => `<li><i style="background:${col(k)}"></i>${esc(s.name)}</li>`).join('')}</ul>` : ''}
      <div class="chart-scroll"><svg viewBox="0 0 ${W} ${H}" data-chart="${id}" tabindex="0" role="img" aria-label="${esc(title)}. Use the arrow keys to read each round, or open the table below.">
      ${grid}${ticks}<text x="${W - R + 10}" y="${H - 12}">Round</text>
      ${series.map((s, k) => `<path d="M${s.points.map((p, i) => x(i).toFixed(1) + ' ' + y(p.points).toFixed(1)).join('L')}" fill="none" stroke="${col(k)}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`).join('')}
      ${ends.map(e => { const s = series[e.k], v = s.points[n - 1].points; return `<path d="M${x(n - 1) + 6} ${e.y}L${x(n - 1) + 14} ${e.ly}" stroke="#6b7280"/><circle cx="${x(n - 1)}" cy="${e.y}" r="5" fill="${col(e.k)}" stroke="#15181d" stroke-width="2"/><text class="end" x="${x(n - 1) + 18}" y="${e.ly + 4}">${series.length > 1 ? esc(s.name) + ' ' : ''}${v}</text>`; }).join('')}
      <path class="cross" d="M0 ${T}V${H - B}" hidden/></svg></div>
      <details><summary>Show as a table</summary><div class="scroll"><table><thead><tr><th>Round</th><th>Race</th>${series.map(s => `<th class="num">${esc(s.name)}</th>`).join('')}</tr></thead><tbody>
      ${pts.map((p, i) => `<tr><td>${p.round}</td><td>${esc(p.label)}</td>${series.map(s => `<td class="num">${s.points[i].points}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details></figure>`;
  }

  // ---- tooltips ----
  const tip = document.getElementById('tip');
  function show(html, cx, cy) {
    tip.innerHTML = html; tip.hidden = false;
    const r = tip.getBoundingClientRect();
    tip.style.left = Math.max(8, Math.min(cx + 14, innerWidth - r.width - 8)) + 'px';
    tip.style.top = Math.max(8, cy - r.height - 12) + 'px';
  }
  const hide = () => { tip.hidden = true; document.querySelectorAll('.cross').forEach(c => c.setAttribute('hidden', '')); };
  function point(svg, i) {
    const c = charts[svg.dataset.chart], b = svg.getBoundingClientRect(), k = b.width / c.W, p = c.series[0].points[i];
    svg.dataset.i = i;
    const cross = svg.querySelector('.cross'); cross.removeAttribute('hidden'); cross.setAttribute('transform', `translate(${c.x(i)} 0)`);
    const rows = c.series.map((s, j) => ({ n: s.name, v: s.points[i].points, c: s.colour || SERIES[j] })).sort((a, z) => z.v - a.v);
    show(`<b>Round ${p.round}: ${esc(p.label)}</b>${rows.map(r => `<span><i style="background:${r.c}"></i>${esc(r.n)} <b>${r.v}</b></span>`).join('')}`, b.left + c.x(i) * k, b.top + 60);
  }
  document.addEventListener('pointermove', e => {
    const svg = e.target.closest && e.target.closest('[data-chart]'), bar = e.target.closest && e.target.closest('[data-tip]');
    if (svg) {
      const c = charts[svg.dataset.chart], b = svg.getBoundingClientRect(), px = (e.clientX - b.left) / b.width * c.W;
      let best = 0; for (let i = 1; i < c.n; i++) if (Math.abs(c.x(i) - px) < Math.abs(c.x(best) - px)) best = i;
      point(svg, best);
    } else if (bar) show(esc(bar.dataset.tip), e.clientX, e.clientY);
    else if (!tip.hidden && !(document.activeElement && document.activeElement.dataset.chart)) hide();
  });
  document.addEventListener('keydown', e => {
    const svg = document.activeElement; if (!svg || !svg.dataset || svg.dataset.chart == null) return;
    if (e.key === 'Escape') return hide();
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
    e.preventDefault();
    const n = charts[svg.dataset.chart].n, at = svg.dataset.i == null ? (d > 0 ? -1 : n) : +svg.dataset.i;
    point(svg, Math.max(0, Math.min(n - 1, at + d)));
  });
  document.addEventListener('focusout', hide);

  GG.g = { car, badge, portrait, track, bars, lines, SERIES, hide, reset: () => { charts = []; hide(); } };
})();
