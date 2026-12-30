// Live data. Everything here is optional: if a request fails, the saved data stays on screen.
(function () {
  const BASE = 'https://api.jolpi.ca/ergast/f1/', WIKI = 'https://en.wikipedia.org/w/api.php?origin=*&format=json&formatversion=2&action=query&';
  const store = {
    get(k, maxAge) { try { const v = JSON.parse(localStorage.getItem('gg:' + k)); return v && Date.now() - v.t < maxAge ? v.d : null; } catch (e) { return null; } },
    set(k, d) { try { localStorage.setItem('gg:' + k, JSON.stringify({ t: Date.now(), d })); } catch (e) { /* storage full or blocked: carry on without it */ } }
  };
  const HOUR = 36e5;

  async function json(url) {
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 12000);
    try {
      const r = await fetch(url, { signal: stop.signal });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    } finally { clearTimeout(timer); }
  }
  const get = async (path, offset) => (await json(`${BASE}${path}/?limit=100&offset=${offset || 0}`)).MRData;

  function learn(d, c) {
    if (d && !GG.people[d.driverId]) GG.people[d.driverId] = { n: d.givenName + ' ' + d.familyName, f: d.familyName, nat: d.nationality, dob: d.dateOfBirth, code: d.code, num: d.permanentNumber, url: d.url };
    if (c && !GG.cons[c.constructorId]) GG.cons[c.constructorId] = { n: c.name, nat: c.nationality, url: c.url };
  }
  const row = r => { learn(r.Driver, r.Constructor); return [r.positionText, r.Driver.driverId, r.Constructor.constructorId, +r.grid, +r.laps, r.Time ? r.Time.time : null, r.status, +r.points]; };

  async function paged(path, key) {
    const out = {}; let offset = 0, total;
    do {
      const p = await get(path, offset); total = +p.total;
      p.RaceTable.Races.forEach(r => { out[r.round] = (out[r.round] || []).concat((r[key] || []).map(row)); });
      offset += 100;
    } while (offset < total);
    return out;
  }

  // Full results of one race, for seasons that are not saved in detail.
  async function round(year, n) {
    const k = `r2:${year}:${n}`, hit = store.get(k, 720 * HOUR);
    if (hit) { hit.forEach(r => { if (!GG.people[r[1]]) GG.people[r[1]] = r[8]; if (!GG.cons[r[2]]) GG.cons[r[2]] = r[9]; }); return hit; }
    const rows = (await paged(`${year}/${n}/results`, 'Results'))[n] || [];
    if (rows.length) store.set(k, rows.map(r => [...r, GG.people[r[1]], GG.cons[r[2]]]));
    return rows;
  }

  function apply(s) {
    s.people && Object.keys(s.people).forEach(k => { GG.people[k] = GG.people[k] || s.people[k]; });
    s.cons && Object.keys(s.cons).forEach(k => { GG.cons[k] = GG.cons[k] || s.cons[k]; });
    if (s.d.length) GG.standings[s.year] = { d: s.d, c: s.c };
    GG.nextRaces = s.races;
    if (s.results) GG.season = { year: s.year, updated: s.updated, races: s.races, results: s.results, sprints: s.sprints };
    GG.liveAt = s.updated;
  }

  // Refresh the current season. Resolves to true when what is on screen may have changed.
  async function refresh() {
    const hit = store.get('live2', HOUR);
    if (hit) { const newer = hit.updated > GG.season.updated; if (newer) apply(hit); return newer; }
    const cal = await get('current/races'), races = cal.RaceTable.Races, year = +cal.RaceTable.season;
    const [ds, cs] = [await get(`${year}/driverstandings`), await get(`${year}/constructorstandings`)];
    const dl = ds.StandingsTable.StandingsLists[0], cl = cs.StandingsTable.StandingsLists[0];
    const s = { year, updated: new Date().toISOString(),
      races: races.map(r => ({ r: +r.round, n: r.raceName, c: r.Circuit.circuitId, d: r.date, t: r.time, s: !!r.Sprint })),
      d: dl ? dl.DriverStandings.map(x => { learn(x.Driver); return [x.positionText, x.Driver.driverId, +x.points, +x.wins, x.Constructors.map(c => c.constructorId)]; }) : [],
      c: cl ? cl.ConstructorStandings.map(x => { learn(null, x.Constructor); return [x.positionText, x.Constructor.constructorId, +x.points, +x.wins]; }) : [] };
    const done = dl ? +dl.round : 0, have = year === GG.season.year ? Object.keys(GG.season.results).length : 0;
    if (done > have) { s.results = await paged(`${year}/results`, 'Results'); s.sprints = await paged(`${year}/sprint`, 'SprintResults'); }
    s.people = {}; s.d.forEach(r => { s.people[r[1]] = GG.people[r[1]]; });
    s.cons = {}; s.c.forEach(r => { s.cons[r[1]] = GG.cons[r[1]]; });
    store.set('live2', s); apply(s);
    return true;
  }

  // Freely licensed photos only, each with its author and licence. One request covers up to 50 drivers.
  let photos = store.get('photos1', 168 * HOUR) || {}, pending = null;
  const text = h => new DOMParser().parseFromString(h || '', 'text/html').body.textContent.trim().replace(/\s+/g, ' ');
  async function loadPhotos(ids) {
    const byTitle = {};
    ids.forEach(id => { const u = (GG.people[id] || {}).url; if (u && /wiki\//.test(u)) byTitle[decodeURIComponent(u.split('/wiki/')[1]).replace(/_/g, ' ')] = id; });
    const titles = Object.keys(byTitle).slice(0, 50); if (!titles.length) return;
    const q = (await json(WIKI + 'redirects=1&prop=pageimages&piprop=thumbnail%7Cname&pithumbsize=500&pilicense=free&pilimit=50&titles=' + encodeURIComponent(titles.join('|')))).query;
    const from = {}; (q.redirects || []).forEach(r => { from[r.to] = r.from; });
    const found = q.pages.filter(p => p.thumbnail).map(p => ({ id: byTitle[p.title] || byTitle[from[p.title]], src: p.thumbnail.source, file: 'File:' + p.pageimage.replace(/_/g, ' ') })).filter(p => p.id);
    if (!found.length) return;
    const info = (await json(WIKI + 'prop=imageinfo&iiprop=extmetadata%7Curl&iiextmetadatafilter=LicenseShortName%7CArtist%7CLicenseUrl&titles=' + encodeURIComponent(found.map(f => f.file).join('|')))).query.pages;
    found.forEach(f => {
      const p = info.find(x => x.title === f.file), i = p && p.imageinfo && p.imageinfo[0], m = i && i.extmetadata;
      if (!m || !m.LicenseShortName) return;   // no licence information: show the helmet only
      photos[f.id] = { src: f.src, by: text(m.Artist && m.Artist.value) || 'Unknown author', licence: text(m.LicenseShortName.value), page: i.descriptionurl };
    });
    store.set('photos1', photos);
  }
  function paint(root) {
    root.querySelectorAll('[data-photo]').forEach(el => {
      const p = photos[el.dataset.photo]; if (!p || el.querySelector('img') || !/^https:\/\/[a-z.]+\.(wikimedia|wikipedia)\.org\//.test(p.src)) return;
      const img = new Image(); img.alt = GG.s.name(el.dataset.photo); img.decoding = 'async';
      img.onload = () => { el.append(img); el.classList.add('has-photo'); };
      img.src = p.src;
      const credit = root.querySelector(`[data-credit="${CSS.escape(el.dataset.photo)}"]`);
      if (credit) credit.innerHTML = `Photo: ${GG.s.esc(p.by.slice(0, 80))}, ${GG.s.esc(p.licence)}. <a href="${GG.s.esc(p.page)}" rel="noopener">Source</a>`;
    });
  }
  async function showPhotos(root) {
    paint(root);
    const ids = GG.s.current().d.map(r => r[1]);
    if (!root.querySelector('[data-photo]') || ids.every(id => id in photos)) return;
    try { await (pending = pending || loadPhotos(ids)); paint(root); } catch (e) { pending = null; }
  }

  GG.api = { refresh, round, showPhotos, photos: () => photos };
})();
