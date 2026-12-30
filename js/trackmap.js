// Detailed track map: sectors, corners, Straight Mode zones and Overtake points (positions in data/marks.js).
(function () {
  const { esc } = GG.s, N = 800, SECT = ['#f0508f', '#ffd400', '#4a9df0'];
  // Newest outline = the one with the latest year, which is not always last in the list.
  const latest = id => { const y = GG.circuits[id].l.map(l => Math.max(...l.y.match(/\d{4}/g).map(Number))); return y.lastIndexOf(Math.max(...y)); };
  const marks = (id, i) => { const m = GG.trackMarks[id]; return m && GG.circuits[id].l[i].p.startsWith(m.at) ? m : null; };

  // Points around the lap, starting at the start line and running in race direction.
  // Outlines only use M, L, C and Z, so they are measured here; the browser's own measuring is far slower.
  function lap(m, d) {
    const pts = []; let x = 0, y = 0;
    (m.p || d).replace(/([MLC])([^MLCZ]*)/g, (_, cmd, nums) => {
      const v = nums.match(/-?[\d.]+/g).map(Number);
      for (let i = 0; i < v.length; i += cmd === 'C' ? 6 : 2) {
        if (cmd !== 'C') { x = v[i]; y = v[i + 1]; pts.push([x, y]); continue; }
        const [a, b, c, e, X, Y] = v.slice(i, i + 6);
        for (let s = 1; s <= 12; s++) { const t = s / 12, u = 1 - t; pts.push([u * u * u * x + 3 * u * u * t * a + 3 * u * t * t * c + t * t * t * X, u * u * u * y + 3 * u * u * t * b + 3 * u * t * t * e + t * t * t * Y]); }
        x = X; y = Y;
      }
    });
    pts.push(pts[0]);
    const run = [0]; for (let i = 1; i < pts.length; i++) run.push(run[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const len = run[run.length - 1], out = [];
    for (let i = 0; i < N; i++) {
      const want = (((m.start + m.dir * i / N) % 1) + 1) % 1 * len; let lo = 0, hi = run.length - 1;
      while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (run[mid] <= want) lo = mid; else hi = mid; }
      const t = (want - run[lo]) / (run[hi] - run[lo] || 1); out.push([pts[lo][0] + (pts[hi][0] - pts[lo][0]) * t, pts[lo][1] + (pts[hi][1] - pts[lo][1]) * t]);
    }
    return out;
  }

  function map(id, i, small) {
    const m = marks(id, i), c = GG.circuits[id]; if (!m) return '';
    const P = lap(m, c.l[i].p), k = small ? (m.c.length > 22 ? 1.3 : 1.6) : 1, at = f => Math.round(f * N) % N;
    const normal = i => { const a = P[(i + N - 4) % N], b = P[(i + 4) % N], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; };
    const off = (i, d) => { const n = normal(i); return [P[i][0] + n[0] * d, P[i][1] + n[1] * d]; };
    const line = (a, b, d) => { const o = []; for (let j = at(a), e = at(b) + (b <= a ? N : 0); j <= e; j++) o.push((d ? off(j % N, d) : P[j % N]).map(v => v.toFixed(1)).join(' ')); return 'M' + o.join('L'); };
    // Place numbers and labels where they cover the least of the track and of each other.
    const taken = [], hit = (x, y, w, h) => { let n = 0; for (let j = 0; j < N; j += 3) if (Math.abs(P[j][0] - x) < w + 9 && Math.abs(P[j][1] - y) < h + 9) n++; taken.forEach(t => { if (Math.abs(t[0] - x) < w + t[2] && Math.abs(t[1] - y) < h + t[3]) n += t[4] || 12; }); return n; };
    const box = [1e9, 1e9, -1e9, -1e9], grow = (x, y, w, h) => { box[0] = Math.min(box[0], x - w); box[1] = Math.min(box[1], y - h); box[2] = Math.max(box[2], x + w); box[3] = Math.max(box[3], y + h); };
    P.forEach(p => grow(p[0], p[1], 10, 10));
    // Detection and activation can be metres apart; keep both dots visible.
    const pos = { det: m.det, act: m.act, trap: m.trap }, room = small ? .011 : .009;
    if (m.det != null && Math.abs(m.act - m.det) < room) { const mid = (m.det + m.act) / 2; pos.det = mid - room / 2; pos.act = mid + room / 2; }
    const zoneD = 15, dots = [['det', 'Overtake detection'], ['act', 'Overtake activation'], ['trap', 'Speed trap']].filter(d => pos[d[0]] != null).map(d => [...d, P[at(pos[d[0]])]]);
    m.z.forEach(z => { for (let j = at(z[0]), e = at(z[1]) + (z[1] <= z[0] ? N : 0); j <= e; j += 5) { const q = off(j % N, z[2] * zoneD); taken.push([q[0], q[1], 3, 3, 2]); grow(q[0], q[1], 5, 5); } });
    dots.forEach(d => taken.push([d[2][0], d[2][1], 8, 8]));
    const r = 9.5 * k;
    // Numbers sit outside their corner when there is room. Passes let neighbours settle around each other.
    const spots = m.c.map(() => null), anchors = m.c.map(c => P[at(c[0])]), rough = P.map((p, j) => [p[0], p[1], j]).filter((_, j) => j % 4 === 0);
    const options = m.c.map(([f, side, turn], j) => {
      const p = anchors[j], n = normal(at(f)), list = [];
      for (let a = 0; a < 24; a++) {
        if (turn != null && Math.abs(a * 15 - turn) > 7) continue;   // direction set by hand
        const cos = Math.cos(a * Math.PI / 12), sin = Math.sin(a * Math.PI / 12);
        for (const more of [0, 5, 11, 18, 27, 40, 54]) {
          const x = p[0] + cos * (12 + r + more), y = p[1] + sin * (12 + r + more), own = 12 + r + more;
          let near = 1e9, ni = 0; for (const q of rough) { const e = (q[0] - x) ** 2 + (q[1] - y) ** 2; if (e < near) { near = e; ni = q[2]; } }
          const away = Math.abs(ni - at(f));
          let cost = hit(x, y, r - 1, r - 1) * 7 + more * 1.3 + (1 - (cos * n[0] + sin * n[1]) * side) * 7 + (Math.min(away, N - away) > 22 ? 62 : 0);   // last part: beside another stretch of track
          anchors.forEach((s, q) => { if (q !== j && Math.hypot(s[0] - x, s[1] - y) < own + 1) cost += 32; });
          list.push([cost, x, y]);
        }
      }
      return list.sort((a, b) => a[0] - b[0]);
    });
    for (let pass = 0; pass < 4; pass++) options.forEach((list, j) => {
      let best = [1e9];
      for (const o of list) { if (o[0] >= best[0]) break; let cost = o[0]; spots.forEach((s, q) => { if (s && q !== j && Math.hypot(s[0] - o[1], s[1] - o[2]) < 2 * r + 2) cost += 90; }); if (cost < best[0]) best = [cost, [o[1], o[2]]]; }
      spots[j] = best[1];
    });
    const nums = spots.map((q, j) => {
      taken.push([q[0], q[1], r, r]); grow(q[0], q[1], r + 2, r + 2);
      return `<g class="turn"><circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="${r}"/><text x="${q[0].toFixed(1)}" y="${(q[1] + 4 * k).toFixed(1)}" font-size="${11.5 * k * (m.n && m.n[j].length > 2 ? .78 : 1)}">${m.n ? m.n[j] : j + 1}</text></g>`;
    }).join('');
    const boxes = [];
    const label = (text, p, cls, w, start) => {
      let best = [1e9];
      for (let a = 0; a < 24; a++) for (let d = start; d < 190; d += 12) {
        const x = p[0] + Math.cos(a * Math.PI / 12) * (d + w * .6), y = p[1] + Math.sin(a * Math.PI / 12) * d;
        if (d >= best[0]) break; let cross = 0; for (let t = .15; t < 1; t += .1) { const X = p[0] + (x - p[0]) * t, Y = p[1] + (y - p[1]) * t; if (d > 30 && rough.some(q => Math.abs(q[0] - X) < 5 && Math.abs(q[1] - Y) < 5)) cross++; if (dots.some(o => o[2] !== p && Math.hypot(o[2][0] - X, o[2][1] - Y) < 8)) cross += 4; if (boxes.some(b => Math.abs(b[0] - X) < b[2] + 3 && Math.abs(b[1] - Y) < b[3] + 2)) cross += 4; }
        const out = Math.max(0, -40 - (x - w)) + Math.max(0, x + w - 540), cost = hit(x, y, w + 3, 12) * 14 + d + cross * 8 + out * 2; if (cost < best[0]) best = [cost, x, y];
      }
      const [, x, y] = best; taken.push([x, y, w + 3, 12]); boxes.push([x, y, w, 10]); for (let t = .3; t < 1; t += .1) taken.push([p[0] + (x - p[0]) * t, p[1] + (y - p[1]) * t, 2, 2, 3]); grow(x, y, w + 3, 13);
      return `<path class="lead-line" d="M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}"/><g class="tagged ${cls}"><rect x="${(x - w).toFixed(1)}" y="${(y - 10).toFixed(1)}" width="${w * 2}" height="20" rx="4"/><text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-size="11.5">${text}</text></g>`;
    };
    // Small screens rely on the key below the map instead of text labels.
    const tags = small ? '' : dots.map(d => label(d[1], d[2], d[0], d[1].length * 3.1 + 7, 26)).join('');
    const cuts = [0, m.s[0], m.s[1], 1];
    const st = off(0, 11), sb = off(0, -11), arrow = P[12], an = normal(12);
    const sectors = cuts.slice(0, 3).map((a, j) => `<path d="${line(a, cuts[j + 1] % 1)}" fill="none" stroke="${SECT[j]}" stroke-width="${4.5 * (small ? 1.25 : 1)}"/>`).join('');
    const splits = [m.s[0], m.s[1]].map(f => { const a = off(at(f), 9), b = off(at(f), -9); return `<path d="M${a.map(v => v.toFixed(1)).join(' ')}L${b.map(v => v.toFixed(1)).join(' ')}" stroke="#fff" stroke-width="2.5"/>`; }).join('');
    const vb = [box[0] - 4, box[1] - 4, box[2] - box[0] + 8, box[3] - box[1] + 8].map(v => v.toFixed(0)).join(' ');
    return `<svg class="tmap" viewBox="${vb}" role="img" aria-label="Map of ${esc(c.n)} with ${m.c.length} corners, three sectors${m.z.length ? ` and ${m.z.length} Straight Mode zones` : ''}. The key below describes each mark.">
      <path d="${line(0, 0)}Z" fill="none" stroke="#eceff2" stroke-width="18" stroke-linejoin="round"/><path d="${line(0, 0)}Z" fill="none" stroke="#1a1c22" stroke-width="14.5" stroke-linejoin="round"/>
      ${sectors}${m.z.map(z => `<path class="zone" d="${line(z[0], z[1], z[2] * zoneD)}"/>`).join('')}${splits}
      <path d="M${st.join(' ')}L${sb.join(' ')}" stroke="#fff" stroke-width="6"/><path d="M${st.join(' ')}L${sb.join(' ')}" stroke="#111" stroke-width="6" stroke-dasharray="3 3"/>
      <path d="M${arrow[0] - an[0] * 6} ${arrow[1] - an[1] * 6}L${P[20].join(' ')}L${arrow[0] + an[0] * 6} ${arrow[1] + an[1] * 6}Z" fill="#fff"/>
      ${tags}${dots.map(d => `<circle class="dot ${d[0]}" cx="${d[2][0].toFixed(1)}" cy="${d[2][1].toFixed(1)}" r="${5.5 * (small ? 1.35 : 1)}"/>`).join('')}${nums}</svg>`;
  }

  // The key doubles as a text version of the map.
  function key(id, i) {
    const m = marks(id, i); if (!m) return '';
    const nm = j => 'Turn ' + (m.n ? m.n[j] : j + 1), n = m.c.length;
    const last = f => { let j = n - 1; m.c.forEach((c, x) => { if (c[0] <= f) j = x; }); return j; };
    const where = f => { const j = last(f), next = (j + 1) % n, gap = (a, b) => ((b - a) % 1 + 1) % 1; return gap(m.c[j][0], f) < .008 ? `at ${nm(j)}` : gap(f, m.c[next][0]) < .008 ? `at ${nm(next)}` : `between Turns ${nm(j).slice(5)} and ${nm(next).slice(5)}`; };
    const zone = z => { const a = last(z[0]), b = (last(z[1]) + 1) % n, near = m.c[last(z[1])], end = ((z[1] - near[0]) % 1 + 1) % 1 < .012 && last(z[1]) !== a ? last(z[1]) : b; return `${nm(a)} to ${nm(end).slice(5)}`; };
    const row = (sym, t, d) => `<div><dt><svg viewBox="0 0 26 16" aria-hidden="true">${sym}</svg>${t}</dt><dd>${d}</dd></div>`;
    const bar = c => `<path d="M2 8H24" stroke="${c}" stroke-width="5"/>`, dot = c => `<circle class="dot ${c}" cx="13" cy="8" r="5.5"/>`;
    return `<dl class="key">${row(bar(SECT[0]), 'Sector 1', `From the start line, ends ${where(m.s[0])}`)}${row(bar(SECT[1]), 'Sector 2', `Ends ${where(m.s[1])}`)}${row(bar(SECT[2]), 'Sector 3', 'To the finish line')}
      ${m.z.length ? row('<path class="zone" d="M2 8H25"/>', `Straight Mode (${m.z.length})`, m.z.slice().sort((a, b) => (a[0] > a[1] ? -1 : a[0]) - (b[0] > b[1] ? -1 : b[0])).map(zone).join('; ')) : ''}
      ${m.det != null ? row(dot('det'), 'Overtake detection', where(m.det).replace(/^./, s => s.toUpperCase())) : ''}${m.act != null ? row(dot('act'), 'Overtake activation', where(m.act).replace(/^./, s => s.toUpperCase())) : ''}
      ${m.trap != null ? row(dot('trap'), 'Speed trap', where(m.trap).replace(/^./, s => s.toUpperCase())) : ''}</dl>
      <p class="note">${m.z.length ? '<b>Straight Mode:</b> any driver may flatten the wings here for less drag. ' : ''}${m.det != null ? '<b>Overtake Mode:</b> a driver within one second of the car ahead at detection gets extra electrical power from activation. ' : ''}${!m.z.length ? (id === 'monaco' ? 'Monaco has no Straight Mode zones. ' : 'No Straight Mode or Overtake points have been published for this track. ') : ''}Positions are approximate${{ bahrain: ' and show the plan for 2026, when this race was cancelled', imola: ' and show the 2025 race', istanbul: ' and show the 2027 layout', jeddah: '' }[id] ?? ' and show 2026'}.</p>`;
  }

  Object.assign(GG.g, { latest, trackMap: map, trackKey: key, hasMarks: (id, i) => !!marks(id, i) });
})();
