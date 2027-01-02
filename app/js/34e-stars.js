/* ============================================================================
   KINCOOKS  |  STAR INGREDIENTS PAGE
   The pages for fig jam, hot pepper jelly, cheeses, grilled cheeses and omelets. The dishes are in 03c-stars.js.
   ============================================================================
   In this file:
     V.star    The page (#star-fig, #star-omelet and so on).
     starHome  The home page section. A section shows up there once one of its own dishes has a photo.
   ============================================================================ */
V.star = k => {
  if (!STAR[k]) k = 'grilled';
  setTimeout(() =>
    results(
      'rsStar',
      starOf(k).map(r => ({ r, tag: r.star?.includes('kid') ? 'kid' : 'fancy' })),
      { extra: k === 'grilled' ? ['Who’s it for?', 'Everybody', { kid: 'Kids’ picks', fancy: 'Grown-ups, or anyone feeling fancy' }] : null }
    )
  );
  return `<div class="w sec"><p class="ptag">Star ingredients</p><h1>${STAR[k][0]}</h1><p>${STAR[k][3]}</p><nav class="chips wrap rct" aria-label="Star ingredients">${Object.entries(STAR)
    .map(([x, v]) => `<a class="btn" href="#star-${x}" ${x === k ? 'aria-current="page"' : ''}>${v[0]}</a>`)
    .join('')}</nav><div id="rsStar" style="margin-top:22px"></div></div>`;
};
const starHome = () => {
  const b = $('#starBox');
  if (!b || b.innerHTML) return;
  const used = new Set();
  b.innerHTML = Object.entries(STAR)
    .map(([k, [n, line]]) => {
      const l = starOf(k),
        r = l.find(x => P[x.p] && !used.has(x.p) && (x.star?.includes(k) || ['cheddar', 'cream', 'fancy'].includes(k)));
      if (!r) return '';
      used.add(r.p);
      return `<a href="#star-${k}">${art(r.p, '', '')}<b>${n}</b><span>${line}</span><i>${l.length} recipes</i></a>`;
    })
    .join('');
};
