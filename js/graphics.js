// Drawn graphics: car, helmet, track outline and charts.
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

  // One helmet drawing. Shell = team colour, pattern = national colours, plus the race number.
  // These are original designs, not copies of the helmets drivers really wear.
  const FLAGS = { Italian: ['#009246', '#ffffff', '#ce2b37'], Dutch: ['#ff7a1a', '#ffffff', '#c8102e'], British: ['#c8102e', '#ffffff', '#1f3f94'], Monegasque: ['#ce1126', '#ffffff', '#8f0c1b'], Australian: ['#00843d', '#ffcd00', '#0a5c33'], French: ['#1f3f94', '#ffffff', '#e1000f'], 'New Zealander': ['#111418', '#ffffff', '#8b929c'], Argentine: ['#6cace4', '#ffffff', '#f6b40e'], Brazilian: ['#009739', '#fedd00', '#1f3f94'], German: ['#15181d', '#ffce00', '#dd0000'], Spanish: ['#c60b1e', '#ffc400', '#8a0715'], Thai: ['#c8102e', '#ffffff', '#2d2a4a'], Japanese: ['#d0103a', '#ffffff', '#7d0a23'], Canadian: ['#d80621', '#ffffff', '#8f0416'], Finnish: ['#1c5fc4', '#ffffff', '#0b2f6b'], Mexican: ['#006847', '#ffffff', '#ce1126'] };
  const band = (d, a, b, w) => `<path d="${d}" stroke="${b}" stroke-width="${w + 12}"/><path d="${d}" stroke="${a}" stroke-width="${w}"/>`;
  const PATTERNS = {
    sweep: (a, b, c) => band('M14 122C50 52 130 26 226 72', a, b, 18) + `<path d="M22 172C70 140 100 150 226 158" stroke="${c}" stroke-width="12"/>`,
    hoops: (a, b, c) => [[62, a], [88, b], [114, c]].map(([x, k]) => `<path d="M${x + 22} 6C${x - 12} 66 ${x - 12} 140 ${x + 12} 204" stroke="${k}" stroke-width="20"/>`).join(''),
    chevrons: (a, b, c) => [[26, a], [58, b], [90, c]].map(([x, k]) => `<path d="M${x + 34} 0L${x} 96L${x + 34} 204" stroke="${k}" stroke-width="17"/>`).join(''),
    checks: (a, b, c) => { let s = `<g stroke="none" transform="rotate(-14 120 100)">`; for (let y = 0; y < 4; y++) for (let x = 0; x < 15; x++) s += `<rect x="${x * 17 - 8}" y="${y * 17 + 12}" width="17" height="17" fill="${(x + y) % 2 ? a : b}"/>`; return s + `</g><path d="M10 116C60 88 90 74 226 52" stroke="${c}" stroke-width="8"/>`; },
    bolt: (a, b, c) => `<path d="M150 0L58 92L100 92L36 200L150 78L106 78L200 0Z" fill="${a}" stroke="${b}" stroke-width="7"/><path d="M20 180H226" stroke="${c}" stroke-width="16"/>`,
    rays: (a, b, c) => `<g stroke="none">${[a, b, c, b, a, b, c, b].map((k, i) => { const p = t => `${(130 - 220 * Math.cos(t)).toFixed(0)} ${(104 - 220 * Math.sin(t)).toFixed(0)}`, t = i * .36 - .75; return `<path d="M130 104L${p(t)}L${p(t + .2)}Z" fill="${k}"/>`; }).join('')}</g>`,
    halo: (a, b, c) => [[104, a], [80, b], [56, c], [30, b]].map(([r, k]) => `<ellipse cx="112" cy="14" rx="${r}" ry="${r * .72}" fill="${k}" stroke="none"/>`).join('') + `<path d="M20 180H226" stroke="${a}" stroke-width="14"/>`,
    wave: (a, b, c) => band('M10 84C40 40 66 108 98 66S150 26 226 58', a, b, 16) + `<path d="M14 176C50 146 80 196 118 168S180 150 226 170" stroke="${c}" stroke-width="13"/>`
  };
  let helmets = 0;
  function helmet(id) {
    const p = GG.people[id] || {}, g = GG.teamGuides[teamOf(id)] || {}, base = g.body || '#8b929c', keys = Object.keys(PATTERNS), clip = 'helmet' + helmets++;
    // A driver with no chosen pattern still always gets the same one.
    const kind = PATTERNS[GG.helmets[id]] ? GG.helmets[id] : keys[[...id].reduce((n, ch) => n + ch.charCodeAt(0), 0) % keys.length];
    const [a, b, c] = FLAGS[p.nat] || [g.trim || '#f1f3f5', '#ffffff', '#4a515c'];
    const shell = 'M28 120C24 58 68 16 126 16C180 16 212 50 217 92L223 134C225 156 214 172 190 177L146 187C110 192 72 192 52 184C35 172 30 146 28 120Z';
    return `<svg class="helmet" viewBox="14 6 222 196" role="img" aria-label="Illustrated helmet for ${esc(name(id))}${p.num ? ', number ' + esc(p.num) : ''}">
      <clipPath id="${clip}"><path d="${shell}"/></clipPath>
      <g clip-path="url(#${clip})"><path d="${shell}" fill="${base}"/><g fill="none">${PATTERNS[kind](a, b, c)}</g>
      <path d="M40 92C46 48 84 26 130 26C96 34 62 56 52 96Z" fill="#fff" opacity=".28"/><path d="M28 150C70 176 150 176 226 146V204H28Z" fill="#000" opacity=".2"/></g>
      <path d="M110 76C150 64 190 66 215 80L221 122C190 130 150 130 120 121C106 112 103 92 110 76Z" fill="#101216" stroke="#2c3037" stroke-width="5"/>
      <path d="M121 82C152 73 184 74 207 84L208 92C180 84 150 84 119 94Z" fill="#8fb4d9" opacity=".6"/><circle cx="112" cy="99" r="6" fill="#4a505a" stroke="#101216" stroke-width="2"/>
      <path d="M184 146l28-5M185 156l27-5" stroke="#101216" stroke-width="5" stroke-linecap="round"/>
      <path d="${shell}" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>
      ${p.num ? `<text x="76" y="155" text-anchor="middle">${esc(p.num)}</text>` : ''}</svg>`;
  }

  // Driver icon. The big one also shows a freely licensed photo when there is one (see api.js).
  const portrait = (id, big) => `<span class="portrait ${big ? 'big' : ''}"${big ? ` data-photo="${esc(id)}"` : ''}>${helmet(id)}</span>`;

  function track(id, i, cls) {
    const c = GG.circuits[id], n = i == null ? GG.g.latest(id) : i, l = c.l[n];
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

  GG.g = { car, helmet, portrait, track, bars, lines, SERIES, hide, reset: () => { charts = []; hide(); } };
})();
