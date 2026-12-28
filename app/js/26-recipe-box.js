/* ============================================================================
   KINCOOKS  |  THE RECIPE BOX
   Files every saved recipe behind the right divider: Poultry, Desserts, Soups and so on,
   with smaller tabs inside, like Cakes and Pastries. People can move any recipe themselves.
   ============================================================================
   In this file:
     BOX       The dividers: [name, color, smaller tabs].
     DISHES    Dishes whose names don’t say what they are, like “moussaka.”
     MEATS     Words that put a dish under a meat or fish divider.
     fileUnder Works out where a recipe goes, from its name, kind and ingredients.
     placeOf   Where a saved recipe is filed. Your own choice always wins.
     placeName That place in words: “Desserts, Cakes.”
     autoKeep  Puts a recipe in the box the moment it’s saved.
     movePick  The “Move it” menu.
     boxTab    The recipe box page in My Cookbook.
   ============================================================================ */

/* The dividers: [name, color, smaller tabs]. */
const BOX = {
  breakfast: [
    'Breakfast',
    '#e58a2b',
    { eggs: 'Eggs', pancakes: 'Pancakes & waffles', more: 'More breakfasts' }
  ],
  apps: ['Appetizers & snacks', '#c65a1e', { dips: 'Dips & spreads', bites: 'Small bites' }],
  soups: ['Soups & stews', '#a9354b', { soups: 'Soups', stews: 'Stews & chili' }],
  sides: [
    'Salads & sides',
    '#1f7a4d',
    { salads: 'Salads', veg: 'Vegetables', potatoes: 'Potatoes', sauces: 'Sauces & dressings' }
  ],
  poultry: ['Poultry', '#d6382b', { chicken: 'Chicken', turkey: 'Turkey', other: 'Duck & other birds' }],
  meat: [
    'Meat',
    '#8f1f16',
    { beef: 'Beef', pork: 'Pork & sausage', lamb: 'Lamb & goat', other: 'More meat' }
  ],
  sea: ['Fish & seafood', '#2b5f8a', { fish: 'Fish', shell: 'Shrimp & shellfish' }],
  veg: [
    'Meatless mains',
    '#3d7a2f',
    { beans: 'Beans & lentils', veg: 'Vegetable dishes', tofu: 'Tofu, cheese & more' }
  ],
  pasta: ['Pasta & noodles', '#b8860b', { pasta: 'Pasta', noodles: 'Noodles', bakes: 'Pasta bakes' }],
  rice: ['Rice & grains', '#7a6a2b', { rice: 'Rice dishes', grains: 'Other grains' }],
  wraps: [
    'Dumplings & wraps',
    '#12605a',
    {
      dumplings: 'Dumplings',
      tamales: 'Tamales',
      empanadas: 'Empanadas & hand pies',
      wraps: 'Wraps, rolls & tacos'
    }
  ],
  breads: [
    'Breads',
    '#8a5a2b',
    { loaves: 'Loaves', flat: 'Flatbreads', rolls: 'Rolls, muffins & scones', sweet: 'Sweet breads' }
  ],
  desserts: [
    'Desserts',
    '#6a4b9a',
    {
      cakes: 'Cakes',
      pies: 'Pies & tarts',
      cookies: 'Cookies & bars',
      pastries: 'Pastries',
      puddings: 'Puddings & custards',
      crisps: 'Crisps & cobblers',
      candy: 'Candy & no-bake treats',
      frozen: 'Ice cream & frozen treats',
      more: 'More sweets'
    }
  ],
  drinks: ['Drinks', '#41618a', { hot: 'Hot drinks', cold: 'Cold drinks' }],
  misc: ['Everything else', '#12352a', { misc: 'Not sorted yet' }]
};

/* Dishes whose names don’t say what they are: [words, divider/tab]. */
const DISHES = [
  [/\bquiches?\b/i, 'breakfast/eggs'],
  [/\b(?:tomato|mushroom|asparagus|onion|leek|vegetable) (?:tart|pie|galette)\b/i, 'veg/veg'],
  [
    /\b(dal|daal|lentils?|chickpeas?|chana|red red|moin moin|falafel|bean stew|mujadara|pupusas?)\b/i,
    'veg/beans'
  ],
  [/\b(tofu|paneer|halloumi|mac and cheese|macaroni and cheese|tempeh)\b/i, 'veg/tofu'],
  [
    /\b(eggplant|aubergine|sukuma|greens|ratatouille|spanakopita|stuffed peppers|cauliflower|vegetable curry)\b/i,
    'veg/veg'
  ],
  [
    /\b(moussaka|pastitsio|bobotie|cottage pie|rissoles|stroganoff|wellington|meatloaf|kofta|kefta|qeema|keema|massaman|galbi|bulgogi|hamburgers?|sloppy joes?|pot roast|brisket|ropa vieja|panang|pastel de choclo|bolognese|party pies?)\b/i,
    'meat/beef'
  ],
  [/\b(shepherd’s pie|shepherd's pie|rogan josh|bunny chow|gyros?)\b/i, 'meat/lamb'],
  [/\b(vindaloo|carnitas|pulled pork|schnitzel|sausages?|chorizo|ribs|ham|bacon)\b/i, 'meat/pork'],
  [
    /\b(shish tawook|joojeh|fesenjan|doro wat|jerk|korma|tikka masala|coq au vin|yassa|mole poblano|thai green curry|bourbon)\b/i,
    'poultry/chicken'
  ],
  [/\b(moqueca|ceviche|paella|kedgeree|thieboudienne|bouillabaisse)\b/i, 'sea/fish']
];

/* Words that put a dish under a meat or fish divider. */
const MEATS = [
  [
    'sea/shell',
    /\b(shrimps?|prawns?|crabs?|lobster|clams?|mussels|scallops?|oysters?|seafood|squid|calamari|octopus)\b/i
  ],
  [
    'sea/fish',
    /\b(fish|salmon|tuna|cod|barramundi|tilapia|trout|halibut|anchov\w+|sardines?|catfish|haddock|snapper)\b/i
  ],
  ['poultry/turkey', /\bturkey\b/i],
  ['poultry/other', /\b(duck|goose|quail|cornish hen)\b/i],
  ['poultry/chicken', /\b(chicken|hens?|wings|drumsticks?)\b/i],
  ['meat/lamb', /\b(lamb|mutton|goat)\b/i],
  ['meat/beef', /\b(beef|short ribs?|galbi|steaks?|veal|brisket|meatballs?|mince)\b/i],
  ['meat/pork', /\b(pork|ham|bacon|sausages?|chorizo|prosciutto|pancetta|ribs)\b/i],
  ['meat/other', /\b(meat|venison|rabbit|bison)\b/i]
];

/* Finds a meat or fish. Stock, broth and sauces don’t count. */
const meatIn = t => {
  t = String(t || '').replace(
    /\b(chicken|beef|fish|turkey|oyster|vegetable|ham) (stock|broth|bouillon|sauce|bones?|cubes?|seasoning)\b/gi,
    ' '
  );
  return MEATS.find(([, re]) => re.test(t))?.[0] || '';
};

/* Picks the first match from [words, place] pairs. */
const firstOf = (t, a, other) => a.find(([re]) => re.test(t))?.[1] || other;

/* Works out where a recipe goes, from its name, kind and ingredients. */
const fileUnder = (title, food, ing = '') => {
  const t = String(title || ''),
    plainVeg = /\b(vegan|vegetarian|veggie|meatless|plant[- ]based)\b/i.test(t),
    meat = plainVeg ? '' : meatIn(t),
    dish = DISHES.find(([re]) => re.test(t))?.[1] || '',
    savory =
      meat ||
      dish ||
      /\b(tomato|mushroom|asparagus|spinach|onion|leek|quiche|cheese and|party pies?|pot pie|vegetables?|savou?ry)\b/i.test(
        t
      );
  /* A sweet or a drink, even when the kind was left on something else. */
  if (
    /\b(lemonade|smoothie|milkshake|cocktail|punch|iced tea|sangria|agua fresca|horchata|lassi)\b/i.test(t) &&
    !/scone|cake|bread/i.test(t)
  )
    return 'drinks/cold';
  if (
    /\b(hot (?:chocolate|cocoa)|eggnog|mulled|chai|cider|coffee|latte)\b/i.test(t) &&
    !/cake|cookie|fudge|pudding|brownie|bread|donut|doughnut|ham|pork|chicken/i.test(t)
  )
    return 'drinks/hot';
  const sweetName =
    !meat &&
    /\b(cakes?|cupcakes?|cookies?|brownies?|blondies?|fudge|ice cream|sorbet|gelato|cheesecakes?|cobbler|custard|baklava|eclairs?|éclairs?|donuts?|doughnuts?|truffles?|candy|toffee|caramels?|trifle|mousse|tiramis[uù]|biscotti|macarons?)\b/i.test(
      t
    ) &&
    !/\b(rice|crab|fish|potato|corn|pan|griddle|johnny|hoe)[- ]?cakes?\b/i.test(t);
  if (/\b(pancakes?|waffles?|french toast|pikelets|crepes?|crêpes?|blini)\b/i.test(t) && food !== 'apps')
    return 'breakfast/pancakes';
  if (food === 'cakes') return 'desserts/cakes';
  if (food === 'cookies') return 'desserts/cookies';
  if (
    food === 'sweets' ||
    (food === 'pies' && !savory) ||
    (sweetName && !['soups', 'dumplings', 'wraps', 'bread', 'eggs'].includes(food))
  )
    return firstOf(
      t,
      [
        [/\b(ice cream|sorbet|gelato|popsicles?|frozen|granita|kulfi)\b/i, 'desserts/frozen'],
        [/\b(crisp|cobbler|crumble|clafoutis|brown betty)\b/i, 'desserts/crisps'],
        [
          /\b(baklava|croissants?|eclairs?|éclairs?|danish|strudel|cream puffs?|profiteroles?|puff puff|mandazi|donuts?|doughnuts?|churros?|beignets?|cannoli|koeksisters?|umm ali|turnovers?|hand pies|puff pastry|palmiers?|cruller)\b/i,
          'desserts/pastries'
        ],
        [/\b(pie|pies|tart|tarts|galettes?|tartlets?)\b/i, 'desserts/pies'],
        [
          /\b(puddings?|custard|flan|mousse|panna cotta|kheer|arroz con leche|risalamande|trifle|cr[eè]me br[uû]l[eé]e|parfait|tapioca)\b|tiramis[uù]|sütlaç/i,
          'desserts/puddings'
        ],
        [/\b(cakes?|cupcakes?|cheesecakes?|gateau|torte|pavlova)\b/i, 'desserts/cakes'],
        [
          /\b(cookies?|brownies?|blondies?|bars?|biscotti|macarons?|shortbread|snickerdoodles?)\b/i,
          'desserts/cookies'
        ],
        [
          /\b(fudge|truffles?|candy|candies|toffee|brittle|caramels?|ladoo|laddu|no-bake|marshmallows?|bark|coconut sweets|brigadeiros?)\b/i,
          'desserts/candy'
        ]
      ],
      food === 'pies' ? 'desserts/pies' : 'desserts/more'
    );
  if (food === 'soups')
    return /\b(stew|chili|chilli|goulash|tagine|gumbo|chowder|cassoulet|bourguignon)\b/i.test(t)
      ? 'soups/stews'
      : 'soups/soups';
  if (food === 'dumplings') return 'wraps/dumplings';
  if (food === 'bread')
    return firstOf(
      t,
      [
        [
          /\b(croissants?|cinnamon|banana|pumpkin|apple|pan de muerto|paska|brioche|challah|monkey bread|zucchini)\b/i,
          'breads/sweet'
        ],
        [/\b(rolls?|muffins?|scones?|biscuits?|buns?)\b/i, 'breads/rolls'],
        [
          /\b(flatbreads?|tortillas?|naan|chapati|roti|pita|pide|paratha|injera|focaccia|man’oushe|lavash|lefse)\b/i,
          'breads/flat'
        ]
      ],
      'breads/loaves'
    );
  if (food === 'wraps')
    return firstOf(
      t,
      [
        [/\btamales?\b/i, 'wraps/tamales'],
        [/\b(empanadas?|piroshki|pasties|pasty|samosas?|hand pies)\b/i, 'wraps/empanadas']
      ],
      'wraps/wraps'
    );
  if (/\bsalad\b/i.test(t) && !/\b(egg salad sandwich)\b/i.test(t)) return 'sides/salads';
  if (food === 'eggs') return 'breakfast/eggs';
  if (/\b(granola|oatmeal|porridge|overnight oats|hash browns?|muesli)\b/i.test(t)) return 'breakfast/more';
  if (food === 'apps')
    return /\b(dip|hummus|spread|tzatziki|baba ganoush|skordalia|guacamole|salsa|zaalouk|ful|cranberry sauce|pâté|p[aâ]t[eé]|queso)\b/i.test(
      t
    )
      ? 'apps/dips'
      : 'apps/bites';
  if (
    /\b(dressing|vinaigrette|gravy|salsa|marinade|pesto|chutney|relish|sauce)$/i.test(t.trim()) &&
    !meat &&
    !/\bwith\b/i.test(t)
  )
    return 'sides/sauces';
  if (food === 'rice')
    return /\b(quinoa|couscous|bulgur|barley|farro|polenta|grits)\b/i.test(t) ? 'rice/grains' : 'rice/rice';
  if (meat) return meat;
  if (dish) return dish;
  if (/\b(lasagna|lasagne|mostaccioli|baked ziti|pasta bake|rotolo|cannelloni|manicotti)\b/i.test(t))
    return 'pasta/bakes';
  if (/\b(noodles?|lo mein|chow mein|pad \w+|ramen|udon|soba|japchae|mie goreng|pho)\b/i.test(t))
    return 'pasta/noodles';
  if (
    /\b(pasta|spaghetti|fettuccine|penne|macaroni|gnocchi|ravioli|linguine|carbonara|alfredo|orzo)\b/i.test(t)
  )
    return 'pasta/pasta';
  if (/\b(tacos?|burritos?|quesadillas?|enchiladas?|sandwich(?:es)?|wraps?|fajitas?)\b/i.test(t))
    return 'wraps/wraps';
  if (/\b(potato\w*|scalloped|mashed|fries)\b/i.test(t)) return 'sides/potatoes';
  if (
    /\b(casserole|green beans?|corn|carrots?|broccoli|squash|cabbage|vegetables?|spinach|zucchini|brussels)\b/i.test(
      t
    )
  )
    return 'sides/veg';
  const inside = plainVeg ? '' : meatIn(ing);
  if (inside) return inside;
  if (/\b(beans?|lentils?|chickpeas?)\b/i.test(t + ' ' + ing)) return 'veg/beans';
  return plainVeg || /\b(tomato|onion|pepper|mushroom|cheese)/i.test(ing) ? 'veg/veg' : 'misc/misc';
};

/* Is this a real place in the box? */
const okPlace = p => {
  const [a, b] = String(p || '').split('/');
  return !!BOX[a]?.[2][b];
};

/* Where a saved recipe is filed. Your own choice always wins. */
const placeOf = (x, w = wid()) => {
  const p = st(w).box?.[x.k];
  return okPlace(p)
    ? p
    : x.r
      ? fileUnder(x.r.t, x.r.f, (x.r.ing || []).map(y => y.x).join('\n'))
      : fileUnder(x.c.t, x.c.k, x.c.i || (x.c.m || []).map(y => y.o).join('\n'));
};

/* That place in words. */
const placeName = p => {
  const [a, b] = p.split('/');
  return `${BOX[a][0]}, ${BOX[a][2][b]}`;
};

/* Puts a recipe in the box the moment it’s saved. Returns true if it’s new. */
const autoKeep = k => {
  const s = st();
  s.box ||= {};
  if (k.startsWith('c:') || s.box[k] || s.fav[k] || s.put[k]?.length) return false;
  s.box[k] = 'auto';
  badge('save');
  keepSt();
  return true;
};

/* The “Move it” menu. */
const movePick = x => {
  const now = placeOf(x),
    own = okPlace(st().box?.[x.k]);
  return `<div class="card mint bxp"><p><b>In your recipe box under ${placeName(now)}.</b></p><label>Not quite right? Move it<select data-bxm="${esc(x.k)}"><option value="auto" ${own ? '' : 'selected'}>Let KinCooks choose</option>${Object.entries(
    BOX
  )
    .map(
      ([a, [n, , t]]) =>
        `<optgroup label="${n}">${Object.entries(t)
          .map(
            ([b, m]) =>
              `<option value="${a}/${b}" ${own && now === a + '/' + b ? 'selected' : ''}>${m}</option>`
          )
          .join('')}</optgroup>`
    )
    .join(
      ''
    )}</select></label>${x.r ? `<button type="button" data-bxo="${esc(x.k)}">Take it out of my cookbook</button>` : ''}</div>`;
};

/* Which divider is open. */
let bxAt = '';

/* The recipe box page in My Cookbook. */
const boxTab = () => {
  const by = {};
  for (const x of everything()) {
    const [a, b] = placeOf(x).split('/');
    ((by[a] ??= {})[b] ??= []).push(x);
  }
  const on = Object.keys(BOX).filter(a => by[a]),
    count = a => Object.values(by[a]).reduce((n, l) => n + l.length, 0),
    name = x => (x.r ? x.r.t : x.t);
  if (!on.length)
    return `<div class="card mint"><h3>Your box is ready</h3><p>Save any recipe and it files itself behind the right divider, like Poultry, Soups, or Desserts with Cakes and Pastries inside.</p><div class="row" style="margin-top:12px"><a class="btn pri" href="#${kids ? 'krec' : 'recipes'}">Find a recipe</a><a class="btn" href="#write">Write my own</a></div></div>`;
  if (!on.includes(bxAt)) bxAt = '';
  return `<p>Every recipe you save files itself here. Tap Organize on any card to move it.</p><div class="bxtabs" role="group" aria-label="Dividers"><button data-bx="" aria-pressed="${!bxAt}" style="--c:#12352a">All <span>${on.reduce((n, a) => n + count(a), 0)}</span></button>${on.map(a => `<button data-bx="${a}" aria-pressed="${bxAt === a}" style="--c:${BOX[a][1]}">${BOX[a][0]} <span>${count(a)}</span></button>`).join('')}</div>${on
    .filter(a => !bxAt || a === bxAt)
    .map(
      a =>
        `<section class="bxs" style="--c:${BOX[a][1]}"><h2>${BOX[a][0]}</h2><div class="bxin">${Object.keys(
          BOX[a][2]
        )
          .filter(b => by[a][b])
          .map(
            b =>
              `<h3>${BOX[a][2][b]} <span class="small">${by[a][b].length}</span></h3><div class="cards grid sk">${by[
                a
              ][b]
                .sort((x, y) => name(x).localeCompare(name(y)))
                .map(x => tileOf(x))
                .join('')}</div>`
          )
          .join('')}</div></section>`
    )
    .join('')}`;
};

/* Tapping a divider, or taking a recipe out. */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-bx]'),
    o = e.target.closest('[data-bxo]');
  if (t) {
    bxAt = t.dataset.bx;
    go(1);
  } else if (o) {
    const s = st(),
      k = o.dataset.bxo;
    if (!o.dataset.sure) {
      o.dataset.sure = 1;
      o.textContent = 'Tap again to take it out';
      return;
    }
    delete s.box?.[k];
    delete s.fav[k];
    delete s.put[k];
    keepSt();
    D2().close();
    go(1);
  }
});

/* Moving a recipe to another divider. */
document.addEventListener('change', e => {
  const k = e.target.dataset?.bxm;
  if (!k) return;
  const s = st(),
    v = e.target.value;
  s.box ||= {};
  s.box[k] = okPlace(v) ? v : 'auto';
  keepSt();
  const x = item(k);
  if (x) e.target.closest('.bxp').outerHTML = movePick(x);
});
