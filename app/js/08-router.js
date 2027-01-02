/* ============================================================================
   KINCOOKS  |  ROUTER
   Moves between pages, highlights the menu and draws the home page.
   ============================================================================
   In this file:
     cur, homeQ, jump  Where we are now.
     go                Opens the page in the web address. In Kids Mode, only kids’ pages open.
     HEADS, UTENSIL    Draws each tool’s utensil: spoon, whisk, pastry wheel, turner, ladle, fork, strainer and cup.
     utensils          A list of tools as utensils, for the home page and My Utensils.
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
    g = h.match(/^(recipe|food|country|meal|wall|lib|card|family|skill|cook|join|plan|busy|star|region)-(.+)$/);
  let [n, id] = g ? [g[1], g[2]] : [h, ''];
  if (kids && !(KOK.has(n) && (n !== 'recipe' || rec(id)?.ing || (can('all') && rec(id) && !cardTags(rec(id)).includes('alcohol'))) && (!['games', 'write', 'mine'].includes(n) || can(n === 'games' ? 'games' : 'write')))) {
    n = 'kids';
    id = '';
  }
  /* The countries live on the home page now, so old links go there. */
  if (n === 'world' && !kids) {
    jump = 'countries';
    n = 'home';
  }
  cur = n;
  const home = n === 'home' || !V[n];
  $('#home').hidden = !home;
  $('#view').hidden = home;
  const sy = scrollY;
  /* Coming back from a recipe keeps your page and filters. Anything else starts fresh. */
  if (!keep && !['recipe', 'family', 'card'].includes(prev) && !['recipe', 'family', 'card'].includes(n)) RS = {};
  if (home) drawHome();
  else $('#view').innerHTML = V[n](id);
  if (['recipes', 'meal', 'food', 'region'].includes(n)) {
    if (n === 'recipes' && !keep && prev !== 'recipe' && (flt.food || flt.meal || flt.country || flt.only)) {
      Object.assign(flt, { meal: '', food: '', country: '', only: '' });
      return go(1);
    }
    if (homeQ && n === 'recipes') {
      $('#q').value = homeQ;
      homeQ = '';
    }
    list();
    $('#q').oninput = list;
  }
  if (n === 'handful' && $('#cm')) {
    calc();
    ['cm', 'cn', 'cf', 'ct'].forEach(x => ($('#' + x).oninput = calc));
    ['kg', 'kr'].forEach(x => ($('#' + x).oninput = guess));
  }
  afterGo(n);
  if (n === 'hands') jobs();
  if (n === 'timers') {
    drawT();
    start();
    $('#eat').oninput = $('#tak').oninput = start;
  }
  $$('nav:not(.chips) a').forEach(a => {
    const on =
      a.hash ===
      '#' +
        (['recipe', 'box', 'meal', 'food', 'family', 'plan', 'busy', 'star', 'country', 'region'].includes(n)
          ? kids
            ? 'krec'
            : 'recipes'
          : ['lib', 'card', 'mykids', 'linkkid', 'managekids', 'shopping', 'memories', 'mine', 'cards', 'books', 'book', 'movein', 'cook', 'join'].includes(n)
              ? 'kitchen'
              : !kids && ['measure', 'handful', 'words', 'weigh', 'write', 'procalc'].includes(n)
                ? 'measure'
                : !kids && ['diet', 'prodiet'].includes(n)
                ? 'diet'
                : ['measure', 'timers', 'words', 'fridge', 'profridge', 'inspo'].includes(n) || (!kids && ['skills', 'skill', 'same', 'hands'].includes(n))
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

/*
 * The heads of the utensils, lying on their sides. Each one joins the same handle on the right.
 * c is the utensil’s color, f its light face and s the face’s shadow. “at” is where the icon goes: left, top, size.
 * The spoon is the same drawing as the one in the KinCooks logo.
 */
const HEADS = {
  spoon: {
    at: [-28, -22, 44],
    d: (c, f, s) =>
      `<g transform="rotate(-90)"><path fill="${c}" d="M-6.800 59C-6.800 46-12 43-19 37C-31 27-32 10-29-8C-25-33-13-49 0-49C13-49 25-33 29-8C32 10 31 27 19 37C12 43 6.800 46 6.800 59Z"/><path fill="${f}" d="M0 29C-12 29-21 20-21 5C-21-15-11-38 0-38C11-38 21-15 21 5C21 20 12 29 0 29Z"/><path fill="${s}" d="M0 29C-12 29-21 20-21 5C-21-2-20-9-18-15C-17 6-9 20 12 26C8 28 4 29 0 29Z"/></g>`
  },
  whisk: {
    at: [-36, -17, 34],
    d: (c, f, s) =>
      `<path fill="${f}" d="M36 0C22-10 6-33-18-33C-38-33-48-17-48 0C-48 17-38 33-18 33C6 33 22 10 36 0Z"/><path fill="none" stroke="${s}" stroke-width="4" d="M36 0C14-6 4-11-18-11C-38-11-48-5-48 0C-48 5-38 11-18 11C4 11 14 6 36 0"/><path fill="none" stroke="${c}" stroke-width="4.500" d="M36 0C22-10 6-33-18-33C-38-33-48-17-48 0C-48 17-38 33-18 33C6 33 22 10 36 0ZM36 0C18-7 4-22-18-22C-38-22-48-10-48 0C-48 10-38 22-18 22C4 22 18 7 36 0"/><path fill="${c}" d="M59-6.800H34Q27-6.800 27 0T34 6.800H59Z"/>`
  },
  wheel: {
    at: [-35, -20, 40],
    d: (c, f, s) =>
      `<circle cx="-15" cy="0" r="32" fill="${c}"/><circle cx="-15" cy="0" r="33" fill="none" stroke="${c}" stroke-width="5" stroke-dasharray="6.910 3.458"/><path fill="${c}" d="M-3-33.400A35.500 35.500 0 0 1-3 33.400Z"/><circle cx="-15" cy="0" r="25" fill="${f}"/><path fill="${s}" d="M-15 25A25 25 0 0 0 10 0Q4 18-15 25Z"/><path fill="${c}" d="M59-6.800C46-6.800 42-9 36-17C29-26 18-34-2-34.500Q11-21 12.500 0T-2 34.500C18 34 29 26 36 17C42 9 46 6.800 59 6.800Z"/>`
  },
  turner: {
    at: [-21, -20, 40],
    d: (c, f, s) =>
      `<path fill="${c}" d="M59-6.800C46-6.800 42-9 37-17C33-24 29-28 21-29L-41-34Q-50-34-50-26V26Q-50 34-41 34L21 29C29 28 33 24 37 17C42 9 46 6.800 59 6.800Z"/><rect x="-25" y="-24" width="49" height="48" rx="9" fill="${f}"/><path fill="${s}" d="M24-5V15Q24 24 15 24H-14Q16 20 24-5Z"/><path stroke="${f}" stroke-width="5.500" stroke-linecap="round" d="M-42-21H-34M-42-7H-34M-42 7H-34M-42 21H-34"/>`
  },
  ladle: {
    at: [-33, -10, 36],
    d: (c, f, s) =>
      `<path fill="${c}" d="M59-6.800C44-6.800 38-13 30-20Q24-25 15-25V-8Q22-8 28-3C36 4 44 6.800 59 6.800Z"/><path fill="${c}" d="M-50-22H20C20 14 5 35-15 35S-50 14-50-22Z"/><ellipse cx="-15" cy="-23" rx="35" ry="11" fill="${c}"/><ellipse cx="-15" cy="-23" rx="29" ry="6.500" fill="${s}"/><circle cx="-15" cy="8" r="21" fill="${f}"/>`
  },
  fork: {
    at: [-16, -17, 34],
    d: (c, f, s) =>
      `<path fill="${c}" d="M59-6.800C48-6.800 44-11 38-18C30-29 20-34 6-34H-45.500A4.500 4.500 0 0 0-45.500-25H-22A3.500 3.500 0 0 1-22-15.500H-45.500A4.500 4.500 0 0 0-45.500-4.700H-22A4.700 4.700 0 0 1-22 4.700H-45.500A4.500 4.500 0 0 0-45.500 15.500H-22A3.500 3.500 0 0 1-22 25H-45.500A4.500 4.500 0 0 0-45.500 34H6C20 34 30 29 38 18C44 11 48 6.800 59 6.800Z"/><circle cx="1" cy="0" r="21.500" fill="${f}"/><path fill="${s}" d="M1 21.500A21.500 21.500 0 0 0 22.500 0Q17 15 1 21.500Z"/>`
  },
  strainer: {
    at: [-29, -18, 36],
    d: (c, f, s) =>
      `<path fill="${c}" d="M59-6.800C44-6.800 38-7 30-10H16V10H30C38 7 44 6.800 59 6.800Z"/><path fill="none" stroke="${c}" stroke-width="5" d="M-40-12Q-48-12-48 0T-40 12"/><circle cx="-11" cy="0" r="35" fill="${c}"/><circle cx="-11" cy="0" r="28" fill="${f}"/><path stroke="${s}" stroke-width="2.200" d="M-32-18H10M-38-9H16M-39 0H17M-38 9H16M-32 18H10M-29-21V21M-20-26V26M-11-28V28M-2-26V26M7-21V21"/>`
  },
  cup: {
    at: [-37, -17, 40],
    d: (c, f, s) =>
      `<path fill="${c}" d="M59-6.800H40Q31-6.800 27-18H18V12H23Q30 6.800 40 6.800H59Z"/><path fill="${c}" d="M-45-35H25Q31-35 31-30T25-25L21 25Q20 35 10 35H-30Q-40 35-41 25L-45-25Q-51-25-51-30T-45-35Z"/><path fill="${f}" d="M-38-24H18L14 22Q13.500 28 8 28H-28Q-33.500 28-34 22Z"/><path stroke="${s}" stroke-width="4" stroke-linecap="round" d="M7-15H13M9-5H12M6 5H11M8 15H10"/>`
  }
};

/* The lighter utensils get dark words. */
const lightTool = c => /FFB938|A9D3B0|E58A2B|F0806A|7DC79A/i.test(c);

/* A utensil’s head with its tool’s icon on it. The icon’s white turns into the utensil’s color, or dark green on the light ones. */
const UTENSIL = (kind, c, icon) => {
  const u = HEADS[kind],
    [x, y, z] = u.at,
    mint = c === '#A9D3B0';
  return `<svg class="bowl" viewBox="-51 -36 110 72" aria-hidden="true">${u.d(c, mint ? '#FFFFFF' : '#DDF1DC', mint ? '#DDF1DC' : '#A9D3B0')}<g class="ic"><svg x="${x}" y="${y}" width="${z}" height="${z}" viewBox="18 18 164 164">${icon.replaceAll(c, '@').replaceAll('#fff', lightTool(c) ? '#12352A' : c).replaceAll('@', '#DDF1DC')}</svg></g></svg>`;
};

/* Every utensil in a list like HTOOLS. Tap one and the words slide out of the handle. The home page and My Utensils both use it. */
const utensils = list =>
  list
    .map(
      ([h, n, c, kind, svg, what, why]) =>
        `<details class="htool" name="htool" ${proOf(h) ? 'data-pro-tool' : ''} style="--c:${c};--t:${lightTool(c) ? '#12352a' : '#fff'}"><summary>${UTENSIL(kind, c, svg)}<span class="hand"><svg viewBox="0 0 300 72" preserveAspectRatio="none" aria-hidden="true"><path d="M-2 29.2C16 29 30 15 76 13.500L272 12Q300 12 300 36Q300 60 272 60L76 58.500C30 57 16 43 -2 42.800Z"/></svg><span class="spn">${n}</span></span></summary><div class="more"><p>${what}</p>${why ? `<p><b>Why try it?</b> ${why}</p>` : ''}<a class="btn pri" href="#${h}">Open it<span class="sr">: ${n}</span></a></div></details>`
    )
    .join('');

/* Home page: one dropdown for each part of the world, with its countries inside. One that’s open stays open. */
const worldHome = () => {
  const open = $('#regions details[open]')?.id;
  $('#regions').innerHTML = Object.entries(WORLD)
    .map(([g, c]) => [g, c.filter(x => inC(x).length)])
    .filter(([, c]) => c.length)
    .map(([g, c]) => {
      const n = new Set(c.flatMap(x => inC(x).map(r => r.id))).size,
        id = 'rg-' + slug(g);
      return `<details class="region" id="${id}" name="region" ${open === id ? 'open' : ''}><summary>${tile(c.flatMap(x => [...inC(x)].reverse()))}<span><b>${g}</b><small>${c.length === 1 ? c[0] : c.length + ' countries'}, ${n} recipe${n === 1 ? '' : 's'}</small></span></summary><div class="more"><div class="ctry">${c
        .map(x => {
          const a = inC(x);
          return `<a href="#country-${slug(x)}">${tile([...a].reverse())}<span><b>${x}</b><br><span class="small">${a.length} recipe${a.length === 1 ? '' : 's'}</span></span></a>`;
        })
        .join('')}</div>${c.length > 1 ? `<a class="btn pri" href="#region-${slug(g)}">Search all ${g} recipes</a>` : ''}</div></details>`;
    })
    .join('');
};

/* Fills in the home page. */
function drawHome() {
  flt.meal = '';
  $('#todayBox').innerHTML = todayCard();
  if (!$('#htools').innerHTML) {
    $('#htools').innerHTML = utensils(HTOOLS);
    $('#circles').innerHTML = CIRC.map(
      ([h, k, n, what, more, go]) =>
        `<details class="hpic"><summary>${art(k, '', '')}<span>${n}</span></summary><div class="more"><p><b>${what}</b></p><p>${more}</p><a class="btn" href="#${h}">${go}</a>${shot(k)}</div></details>`
    ).join('');
  }
  fmHome();
  busyHome();
  starHome();
  worldHome();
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
      ['fridge', 'Fridge Assistant', 'Dinner ideas from what you already have.', 'tortilla'],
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
      's-southern-fried-chicken',
      'F-brazilian-fish-stew-aka-moqueca',
      'F-korean-tacos',
      'n-swedish-meatballs-recipe'
    ],
    hApp: ['n-classic-bruschetta-recipe', 'F-chicken-satay', 'n-best-guacamole-recipe', 'n-buffalo-wings-recipe'],
    hPie: [
      'F-blackberry-pie',
      'F-rustic-strawberry-galette-with-seeded-rye-crust',
      'F-berry-tart-with-shortbread-crust',
      'C-naturally-sweetened-pecan-pie-recipe',
      'F-peach-cobbler',
      'F-tiramisu',
      'F-mini-pavlovas-with-strawberry-rhubarb-mint',
      'F-zesty-lemon-bars'
    ]
  }))
    $('#' + i).innerHTML = a.map(rec).filter(Boolean).map(card).join('');
  $('#favs').innerHTML = [
    'F-turkish-eggs',
    'C-vegetarian-tortilla-soup',
    'F-spanish-rice',
    'C-thumbprint-cookies-recipe',
    'n-spaghetti-and-meatballs-recipe',
    'F-vegan-meyer-lemon-coconut-bundt-cake',
    'F-lo-mein',
    'C-vegetarian-enchiladas-recipe',
    'F-minestrone-soup',
    'F-manoushe-recipe',
    'F-chia-pudding',
    'C-healthy-gingerbread-cookies'
  ]
    .map(rec)
    .filter(Boolean)
    .map(card)
    .join('');
  $('#projects').innerHTML = [
    's-chicken-andouille-gumbo',
    'F-sourdough-bread',
    'F-carrot-cake-recipe',
    'n-chocolate-babka-recipe'
  ]
    .map(rec)
    .filter(Boolean)
    .map(card)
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
  if (
    [
      'home',
      'recipes',
      'meal',
      'food',
      'country',
      'region',
      'recipe',
      'pass',
      'box',
      'family',
      'today',
      'wall',
      'weigh',
      'kitchen',
      'kids'
    ].includes(cur)
  ) {
    if (typing() && ['weigh', 'kitchen', 'kids'].includes(cur)) return;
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
  document.body.classList.toggle('bigk', !!(kids && kid()?.big));
  if (kids) mkOpen = 0;
  const b = $('#kidsBtn');
  b.setAttribute('aria-pressed', kids);
  b.textContent = kids ? 'Grown-ups' : 'Kids Mode';
  kids ? b.setAttribute('aria-label', 'Grown-ups: leave Kids Mode') : b.removeAttribute('aria-label');
  save('kids', kids);
  drawMe();
};
