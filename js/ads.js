// Ad spaces: at most one in the middle of a page and one at the end. Settings are in data/ads.js.
(function () {
  const S = GG.s, set = GG.adSettings, preview = new URLSearchParams(location.search).get('ads') === 'preview';
  const SIZES = { middle: 'up to 970 × 250', end: 'up to 728 × 90' }, SKIP = ['credits'];

  function box(spot) {
    const ad = set[spot], ready = set.on && ad && ad.image && /^https:\/\//.test(ad.link);
    if (!ready && !preview) return null;
    const el = document.createElement('aside');
    el.className = 'ad ad-' + spot; el.setAttribute('aria-label', 'Advertisement');
    el.innerHTML = '<small>Advertisement</small>' + (ready
      ? `<a href="${S.esc(ad.link)}" target="_blank" rel="sponsored noopener"><img src="${S.esc(ad.image)}" alt="${S.esc(ad.alt || 'Sponsor')}"></a>`
      : `<div class="ad-space">Ad space, ${SIZES[spot]}</div>`);
    return el;
  }

  // Called after each page is drawn. "page" is the first part of the address, such as teams.
  GG.placeAds = (main, page) => {
    if (SKIP.includes(page)) return;
    const parts = [...main.querySelectorAll(':scope > section, :scope > .tint > section')];
    const middle = parts.length > 1 && box('middle'), end = box('end');
    if (middle) parts[Math.floor(parts.length / 2)].before(middle);
    if (end) main.append(end);
  };
})();
