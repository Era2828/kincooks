/* ============================================================================
   KINCOOKS  |  ROUTER
   Moves between pages, highlights the menu and draws the home page.
   ============================================================================
   In this file:
     cur, homeQ, jump  Where we are now.
     go                Opens the page in the web address. In Kids Mode, only kids’ pages open.
     drawHome          Fills in the home page.
     refresh           Redraws when someone else posts, unless you’re typing.
     setK              Turns Kids Mode on or off.
   ============================================================================ */

setInterval(tick, 500);

/* Where we are now. */
let cur = '',
  homeQ = '',
  jump = '';

/* Opens the page in the web address. In Kids Mode, only kids’ pages open. */
function go(keep) {
  const prev = cur,
    h = location.hash.slice(1) || 'home',
    g = h.match(/^(recipe|food|country|meal|wall|lib|card|family|skill|cook|join)-(.+)$/);
  let [n, id] = g ? [g[1], g[2]] : [h, ''];
  if (kids && !(KOK.has(n) && (n !== 'recipe' || rec(id)?.ing))) {
    n = 'kids';
    id = '';
  }
  /* Her Handful and Weigh In live at the bottom of the measuring calculator now, so their old links go there. */
  if (n === 'handful' || n === 'weigh') {
    jump = n === 'weigh' ? 'weighin' : 'herhand';
    n = 'measure';
    history.replaceState(null, '', '#measure');
  }
  cur = n;
  const home = n === 'home' || !V[n];
  $('#home').hidden = !home;
  $('#view').hidden = home;
  const sy = scrollY;
  if (home) drawHome();
  else $('#view').innerHTML = V[n](id);
  if (!keep) shown = 48;
  if (['recipes', 'meal', 'food'].includes(n)) {
    if (n === 'recipes' && !keep && prev !== 'recipe' && (flt.food || flt.meal || flt.country || flt.only)) {
      Object.assign(flt, { meal: '', food: '', country: '', only: '' });
      return go(1);
    }
    if (homeQ && n === 'recipes') {
      $('#q').value = homeQ;
      homeQ = '';
    }
    list();
    $('#q').oninput = () => {
      shown = 48;
      list();
    };
  }
  if (n === 'measure' && !kids) {
    calc();
    ['cm', 'cn', 'cf', 'ct'].forEach(x => ($('#' + x).oninput = calc));
  }
  afterGo(n);
  if (n === 'hands') jobs();
  if (n === 'timers') {
    drawT();
    start();
    $('#eat').oninput = $('#tak').oninput = start;
  }
  $$('nav a').forEach(a => {
    const on =
      a.hash ===
      '#' +
        (['recipe', 'box', 'meal', 'food', 'family'].includes(n)
          ? kids
            ? 'krec'
            : 'recipes'
          : n === 'country'
            ? 'world'
            : ['lib', 'card', 'mykids', 'linkkid', 'memories', 'cards', 'books', 'book', 'movein', 'cook', 'join'].includes(n)
              ? 'kitchen'
              : ['measure', 'timers', 'words', 'fridge', 'lab'].includes(n) || (!kids && ['skills', 'skill'].includes(n)) || (n === 'write' && !kids)
                ? 'tools'
                : n === 'skill'
                  ? 'skills'
                  : n);
    a.classList.toggle('on', on);
    on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    if (on && a.parentNode.classList.contains('top') && a.offsetParent) {
      const p = a.parentNode;
      p.scrollLeft = a.offsetLeft - p.offsetLeft - p.clientWidth / 2 + a.offsetWidth / 2;
    }
  });
  if (home && !kids) $('nav.adult').scrollLeft = 0;
  fill();
  scrollTo(0, keep ? sy : 0);
  if (jump && $('#' + jump)) {
    $('#' + jump).scrollIntoView();
    jump = '';
  }
}

/* Fills in the home page. */
function drawHome() {
  flt.meal = '';
  $('#todayBox').innerHTML = todayCard();
  if (!$('#circles').innerHTML)
    $('#circles').innerHTML = CIRC.map(([h, k, t]) => `<a href="#${h}"><span>${ico(k)}</span>${t}</a>`).join(
      ''
    );
  if (!$('#table').innerHTML) {
    $('#table').innerHTML = Object.entries(FOOD).map(plate).join('') + '' + LUCKY + '';
    $('#arms').innerHTML = ARMS;
    $('#meals').innerHTML = Object.entries(MEAL)
      .map(([k, v]) => `<a href="#meal-${k}">${art(v[1], '', '')}<b>${v[0]}</b></a>`)
      .join('');
    $('#feats').innerHTML = [
      ...Object.entries(CATS).map(([k, v]) => [k, ...v]),
      ['timers', 'Kitchen clock', 'Timers for every pot, and when to start.', 'loaf'],
      ['kitchen', 'My Cookbook', 'Your own libraries, lists and family circles.', 'borscht'],
      ['write', 'Recipe Translator', 'Turn “a handful” into real measurements.', 'tortilla'],
      ['kids', 'Little KinCooks', 'A kitchen just for kids, with a grown-up’s OK.', 'treecookies']
    ]
      .map(
        ([k, t, d, a]) =>
          `<a class="card feat" href="#${k}">${art(a, '', '')}<div><h3>${t}</h3><p>${d}</p></div></a>`
      )
      .join('');
  }
  for (const [i, a] of Object.entries({
    hDin: [
      'F-moroccan-lamb-tagine',
      'F-grilled-peruvian-chicken-with-green-sauce',
      'F-how-to-make-pupusas',
      'F-chicken-korma',
      'F-grilled-jerk-chicken-and-peach-skewers',
      'F-brazilian-fish-stew-aka-moqueca',
      'F-korean-tacos',
      'F-berbere-potatoes'
    ],
    hNew: ['pistachio-kataifi-bark', 'gochujang-noodles', 'crispy-rice-salmon', 'smash-tacos', 'ube-crinkles', 'marry-me-chicken', 'hot-honey-ricotta-toasts', 'miso-cookies'],
    hFest: ['baklava', 'tangyuan', 'pan-de-muerto-scratch', 'galette-des-rois', 'brigadeiros', 'mango-sticky-rice', 'lussekatter', 'churros'],
    hApp: ['F-shrimp-ceviche-verde', 'C-7-layer-dip-recipe', 'F-korean-meatballs-recipe', 'F-whipped-feta', 'summer-rolls', 'pao-de-queijo', 'cowboy-caviar', 'chicken-satay'],
    hPie: [
      'F-blackberry-pie',
      'F-rustic-strawberry-galette-with-seeded-rye-crust',
      'F-berry-tart-with-shortbread-crust',
      'C-naturally-sweetened-pecan-pie-recipe',
      'F-blueberry-cobbler',
      'F-tiramisu',
      'F-mini-pavlovas-with-strawberry-rhubarb-mint',
      'F-zesty-lemon-bars'
    ]
  }))
    $('#' + i).innerHTML = a.map(x => card(rec(x))).join('');
  $('#favs').innerHTML = [
    'F-turkish-eggs',
    'C-vegetarian-tortilla-soup',
    'F-spanish-rice',
    'C-thumbprint-cookies-recipe',
    'F-pan-fried-gnocchi',
    'F-vegan-meyer-lemon-coconut-bundt-cake',
    'F-lo-mein',
    'C-vegetarian-enchiladas-recipe',
    'F-minestrone-soup',
    'F-manoushe-recipe',
    'F-chia-pudding',
    'C-healthy-gingerbread-cookies'
  ]
    .map(x => card(rec(x)))
    .join('');
  $('#projects').innerHTML = [
    'C-baked-mostaccioli',
    'F-sourdough-bread',
    'F-carrot-cake-recipe',
    'F-mexican-chicken-and-rice'
  ]
    .map(x => card(rec(x)))
    .join('');
}

/* Redraws when someone else posts, unless you’re typing. */
const refresh = () => {
  if (['recipes', 'meal', 'food'].includes(cur)) {
    list();
    return;
  }
  const f = document.activeElement;
  if (f && /INPUT|TEXTAREA|SELECT/.test(f.tagName)) return;
  /* Only the Weigh In list, so nobody loses the numbers they’re working out. */
  if (cur === 'measure') {
    if (!kids && !typing() && !$('#wiList details[open]')) $('#wiList').innerHTML = weighList();
    return;
  }
  if (
    [
      'home',
      'recipes',
      'meal',
      'food',
      'country',
      'recipe',
      'pass',
      'box',
      'family',
      'today',
      'wall',
      'kitchen',
      'kids'
    ].includes(cur)
  ) {
    if (typing() && ['kitchen', 'kids'].includes(cur)) return;
    const q = $('#q')?.value,
      ms = $$('#revMsg,#pMsg,#fMsg,#nMsg,#wlMsg,#phMsg').map(x => x.textContent);
    go(1);
    $$('#revMsg,#pMsg,#fMsg,#nMsg,#wlMsg,#phMsg').forEach((x, n) => (x.textContent = ms[n]));
    if (q) {
      $('#q').value = q;
      list();
    }
  }
};

/* Turns Kids Mode on or off. */
const setK = () => {
  document.body.classList.toggle('kids', kids);
  const b = $('#kidsBtn');
  b.setAttribute('aria-pressed', kids);
  b.textContent = kids ? 'Grown-ups' : 'Kids Mode';
  kids ? b.setAttribute('aria-label', 'Grown-ups: leave Kids Mode') : b.removeAttribute('aria-label');
  save('kids', kids);
  drawMe();
};
