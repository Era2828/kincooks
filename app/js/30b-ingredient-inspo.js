/* ============================================================================
   KINCOOKS  |  INGREDIENT INSPO (#inspo)
   Type one ingredient and see what to make with it, best uses first. It reads the ingredient list on every
   KinCooks recipe card. Everything happens on this device.
   ============================================================================
   In this file:
     II       Ingredients people can pick. “also” words count as the same thing.
     NOTIT    Look-alikes that don’t count, like peanut butter for butter.
     iiFind   Matches what someone typed to an ingredient, and fixes small typos.
     iiRe     The pattern that finds an ingredient in a line.
     iiUses   Every recipe with it: 3 means it’s the star, 2 a big part, 1 a little goes in.
     iiPairs  What it’s cooked with most, worked out from the recipes.
     iiOut    Draws the ideas.
   ============================================================================ */

/* name | other words for it. Grouped for the picker. */
const II = {
  'Vegetables and herbs': `avocado|avocados
artichokes|artichoke,artichoke hearts
arugula|rocket
asparagus
basil
beets|beet
bell peppers|bell pepper,red pepper,green pepper,capsicum
broccoli
cabbage
carrots|carrot
cauliflower
celery
cilantro|coriander leaves,fresh coriander
collard greens|collards
corn|sweetcorn,corn kernels,corn on the cob
cucumbers|cucumber
dill
eggplant|eggplants,aubergine
fennel
garlic
ginger
green beans|green bean,haricots verts
jalapeños|jalapeno,jalapenos
kale
leeks|leek
lettuce
mint
mushrooms|mushroom
okra
onions|onion
parsley
peas|pea,green peas
potatoes|potato
pumpkin
radishes|radish
scallions|scallion,green onion,green onions,spring onion,spring onions
spinach
sweet potatoes|sweet potato,yams,yam
tomatoes|tomato
zucchini|courgette,courgettes`,
  Fruit: `apples|apple
bananas|banana
blueberries|blueberry
cherries|cherry
coconut
cranberries|cranberry
dates|date
figs|fig
lemons|lemon
limes|lime
mangoes|mango,mangos
oranges|orange
peaches|peach
pears|pear
pineapple
plantains|plantain
raisins|raisin
raspberries|raspberry
plums|plum
rhubarb
strawberries|strawberry`,
  'Meat, fish and eggs': `bacon
beef|ground beef,steak,chuck,brisket
chicken|chicken breast,chicken thighs
chorizo
crab
eggs|egg
fish|cod,white fish,barramundi
ham
lamb
lobster
pork
prosciutto
salmon
sausage|sausages
shrimp|prawns,prawn
tuna
turkey`,
  'Cheese and dairy': `blue cheese|gorgonzola,stilton
brie
butter
buttermilk
cheddar
condensed milk
cream|heavy cream,whipping cream
cream cheese
feta
goat cheese
gouda
gruyere|gruyère
halloumi
mozzarella
Parmesan|parmesan cheese
provolone
ricotta
sour cream
yogurt|yoghurt,greek yogurt`,
  'Pantry and spices': `almonds|almond
balsamic vinegar|balsamic,balsamic glaze
black beans|black bean
capers|caper
cardamom
chickpeas|chickpea,garbanzo beans,garbanzos
chocolate|chocolate chips
cinnamon
coconut milk
cornmeal
cumin
fig jam|fig preserves
honey
kimchi
lentils|lentil
maple syrup
miso
oats|oat,oatmeal
olives|olive
paprika
peanut butter
peanuts|peanut
pepper jelly|hot pepper jelly,red pepper jelly
pine nuts|pine nut
pecans|pecan
pistachios|pistachio
quinoa
rice
saffron
sesame seeds|sesame seed
soy sauce
tahini
tofu
tortillas|tortilla
turmeric
vanilla
walnuts|walnut`
};
const IIALL = Object.values(II).flatMap(s =>
  s.split('\n').map(l => {
    const [n, also] = l.split('|');
    return { n, w: [n, ...(also ? also.split(',') : [])].map(x => bare(x)) };
  })
);

/* Look-alikes that don’t count, and words that change what something is. */
const NOTIT = {
  butter: /(peanut|almond|cashew|apple|cocoa|nut) butter|butter (lettuce|beans?)/g,
  rice: /rice (vinegar|wine|paper|noodles?|flour|krispies|cereal|vermicelli|sticks?|wrappers?)|crispy rice cereal/g,
  eggs: /egg (noodles?|wash|roll)s?/g,
  cream: /(sour|ice) cream|cream (cheese|of \w+)|creamed? corn/g,
  tomatoes: /tomatill\w+/g,
  potatoes: /sweet potato(es)?|potato starch/g,
  onions: /(green|spring) onions?|onion powder/g,
  garlic: /garlic (powder|salt)/g,
  corn: /corn (syrup|tortillas?|starch|flour|husks?|tostadas?|chips)|corned|peppercorns?/g,
  chicken: /chicken (broth|stock|bouillon)/g,
  beef: /beef (broth|stock|bouillon)|corned beef/g,
  fish: /fish sauce|fish( or \w+)? broth|fish stock/g,
  olives: /olive oil/g,
  oranges: /orange (bell )?pepper|orange food/g,
  limes: /lime leaves/g,
  coconut: /coconut (oil|sugar|aminos|milk|cream|water)/g,
  apples: /apple cider|apple juice/g,
  peanuts: /peanut (butter|oil)/g,
  almonds: /almond (extract|milk)/g,
  peas: /black[- ]eyed peas?|split peas?|chick ?peas?|pigeon peas?|sugar snap/g,
  ginger: /ginger (ale|snaps?|beer)|gingerbread/g,
  'soy sauce': /$^/g,
  dates: /up to date/g,
  pork: /$^/g
};

/* A pattern for one ingredient or any words someone typed. */
const iiRe = x => new RegExp(`(?<![a-z-])(${x.w.map(y => y.replace(/[^a-z0-9' -]/g, '')).sort((a, b) => b.length - a.length).join('|')})(?![a-z])`, 'i');

/* The ingredient someone means. “like” is set when we fixed a typo. */
const iiFind = text => {
  const t = bare(text).replace(/[^a-z' -]/g, ' ').replace(/\s+/g, ' ')
    .replace(/^.*\b(do with|make with|use up|uses for|recipes (with|for)|ideas for|cook with|i have|got)\b/, '')
    .replace(/\b(leftover|left over|some|extra|my|the|a|an|lots of|a lot of|fresh|too many|too much|old)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!t) return null;
  const same = IIALL.find(x => x.w.includes(t)) || IIALL.find(x => x.w.includes(t.replace(/(es|s)$/, '')) || x.w.includes(t + 's'));
  if (same) return same;
  const raw = { n: t, w: [...new Set([t, t.replace(/ies$/, 'y'), t.replace(/(oes|ches|shes)$/, m => m.slice(0, -2)), t.replace(/s$/, ''), t + 's'])].filter(x => x.length > 2), typed: 1 };
  if (raw.w.length && iiUses(raw).length) return raw;
  const near = t.length > 3 && IIALL.flatMap(x => x.w.map(w => [apart(t, w), x])).sort((a, b) => a[0] - b[0])[0];
  if (near && near[0] <= (t.length > 6 ? 2 : 1)) return { ...near[1], like: text.trim() };
  const as = IS[t] || IS[t + 's'],
    y = as && IIALL.find(x => x.n === as);
  return y ? { ...y, close: text.trim() } : { ...raw, none: 1 };
};

/* Every recipe with it, and how much it matters there. */
const iiKeep = new Map();
const iiUses = x => {
  if (iiKeep.has(x.n)) return iiKeep.get(x.n);
  const re = iiRe(x),
    not = NOTIT[x.n],
    has = s => re.test(not ? bare(s).replace(not, ' ') : bare(s)),
    out = [];
  for (const r of R) {
    const c = cardData(r);
    if (!c) continue;
    const at = c.i.findIndex(has),
      named = has(r.t.replace(/&amp;/g, '&'));
    if (at < 0) continue;
    const pinch = /\b(tsp|pinch|garnish|to serve|to taste|optional|for dusting)\b/i.test(c.i[at]);
    out.push({ r, line: c.i[at], lv: named ? 3 : pinch ? 1 : at <= 1 ? 3 : at <= 3 ? 2 : 1, at });
  }
  iiKeep.set(x.n, out);
  return out;
};

/* Cooked-with ideas. Things in nearly everything, like onions, don’t count for much. */
const iiPairs = (x, uses) => {
  const ids = new Set(uses.map(u => u.r.id)),
    skip = new Set([x.n, 'eggs', 'butter', 'onions', 'garlic', 'vanilla', 'cream']);
  return IIALL.filter(y => !skip.has(y.n) && !x.w.some(w => y.w.includes(w)))
    .map(y => {
      const all = iiUses(y),
        n = all.filter(u => ids.has(u.r.id)).length;
      return [n * Math.log(R.length / (all.length + 1)), n, y.n];
    })
    .filter(p => p[1] > 1)
    .sort((a, b) => b[0] - a[0])
    .slice(0, 7);
};

/* Ways to use it: [name, which recipes]. */
const IIWAYS = {
  main: ['Dinners', r => ['mains', 'dinners', 'casseroles', 'rice', 'wraps', 'dumplings'].includes(r.f)],
  soup: ['Soups and stews', r => r.f === 'soups'],
  start: ['Starters and salads', r => r.f === 'apps'],
  morning: ['Breakfast', r => r.m.includes('breakfast')],
  bread: ['Breads', r => r.f === 'bread'],
  sweet: ['Sweets', r => isSweet(r) || ['cakes', 'cookies', 'sweets'].includes(r.f)]
};

/* What’s being looked up now. Kept on this device. */
let ii = { q: '', way: '', fast: 0, and: '', ...load('inspo', {}) },
  iiShow = 12;
const iiSave = () => save('inspo', ii);

/* Mixes up kinds of food, so the first few ideas aren’t all soup. */
const iiMix = l => {
  const n = {};
  return l
    .map(u => [(n[u.lv + u.r.f] = (n[u.lv + u.r.f] || 0) + 1) - u.lv * 100, u])
    .sort((a, b) => a[0] - b[0])
    .map(x => x[1]);
};

/* One idea, with the line from its recipe card. */
const iiCard = (u, x) => {
  const c = cardFor(u.r),
    re = new RegExp(iiRe(x).source, 'i'),
    line = esc(u.line.replace(/&amp;/g, '&')),
    m = bare(line).length === line.length && bare(line).match(re);
  return `<article class="rc frc"><a class="go" href="#recipe-${u.r.id}">${pic(u.r)}<div class="in"><h3>${u.r.t}</h3><p class="small">${[u.r.w, c && mins(c.p + c.c)].filter(Boolean).join(' · ')}</p></div></a><div class="frd"><p class="iiuse"><b>Uses</b> ${m ? `${line.slice(0, m.index)}<mark>${line.slice(m.index, m.index + m[0].length)}</mark>${line.slice(m.index + m[0].length)}` : line}</p><div class="row">${keepBtn('r:' + u.r.id)}</div></div></article>`;
};

/* Draws the ideas. */
const iiOut = () => {
  const b = $('#iiOut');
  if (!b) return;
  const x = ii.q && iiFind(ii.q);
  if (!x) {
    b.innerHTML = '';
    return;
  }
  const name = esc(x.n),
    all = x.none ? [] : iiUses(x);
  if (!all.length) {
    b.innerHTML = `<div class="card mint"><h2>No recipes with ${esc(ii.q)} yet</h2><p>Check the spelling, or try something close to it. Know a dish that uses it? <a href="#box">Add it</a> and be the first.</p></div>`;
    return;
  }
  const and = ii.and && iiFind(ii.and),
    both = and && !and.none ? new Set(iiUses(and).map(u => u.r.id)) : null,
    base = all.filter(u => (!both || both.has(u.r.id)) && (!ii.fast || (c => c && c.p + c.c <= ii.fast && waitOf(c) <= ii.fast)(cardFor(u.r)))),
    ways = Object.entries(IIWAYS)
      .map(([k, [n, f]]) => [k, n, base.filter(u => f(u.r)).length])
      .filter(w => w[2]),
    way = ways.some(w => w[0] === ii.way) ? ii.way : '',
    l = iiMix(way ? base.filter(u => IIWAYS[way][1](u.r)) : base),
    top = l.slice(0, iiShow),
    pairs = iiPairs(x, all),
    lands = new Set(all.flatMap(u => u.r.cs.slice(0, 1))).size,
    part = (lv, h) => {
      const a = top.filter(u => u.lv === lv);
      return a.length ? `<h3 class="iih">${h}</h3><div class="cards grid">${a.map(u => iiCard(u, x)).join('')}</div>` : '';
    };
  b.innerHTML = `${x.like ? `<p>Showing ideas for <b>${name}</b>. You typed “${esc(x.like)}.”</p>` : x.close ? `<p>We don’t have recipes that list ${esc(x.close)}, so here’s <b>${name}</b>, which is close.</p>` : ''}<h2>What to make with ${name}</h2><p role="status">${all.length} recipe${all.length === 1 ? '' : 's'}${lands > 1 ? ` from ${lands} countries` : ''}.${both ? ` ${base.length} also use${base.length === 1 ? 's' : ''} ${esc(and.n)}.` : ''}</p>
${pairs.length ? `<div class="iipair"><b>Goes well with</b><div class="chips wrap">${pairs.map(p => `<button type="button" data-ii="and" data-v="${esc(p[2])}" aria-pressed="${!!and && and.n === p[2]}">${esc(p[2])}</button>`).join('')}</div><p class="small">These show up together most in our recipes. Tap one to see dishes with both.</p></div>` : ''}
<div class="row iibar"><div class="chips wrap" role="group" aria-label="Ways to use it"><button type="button" data-ii="way" data-v="" aria-pressed="${!way}">Every way (${base.length})</button>${ways.map(w => `<button type="button" data-ii="way" data-v="${w[0]}" aria-pressed="${w[0] === way}">${w[1]} (${w[2]})</button>`).join('')}</div><label>Time<select id="iiFast">${opts([['0', 'Any amount of time'], ['30', '30 minutes or less'], ['60', 'Under an hour']], String(ii.fast))}</select></label></div>
${l.length ? part(3, x.n[0].toUpperCase() + x.n.slice(1).replace(/</g, '') + (/s$/.test(x.n) ? ' take the lead' : ' takes the lead')) + part(2, 'A big part of the flavor') + part(1, 'A little goes in') : `<div class="card mint"><h3>Nothing matches all of that</h3><p>Try a longer cooking time${both ? `, or take off ${esc(and.n)}` : ''}.</p></div>`}${l.length > top.length ? '<button type="button" data-ii="more" style="margin-top:20px">Show me more ideas</button>' : ''}`;
  famPics();
};

/* Ingredients to try when they aren’t sure. A new set each day. */
const iiTry = () => {
  const day = Math.floor(Date.now() / 864e5),
    a = IIALL.filter(x => iiUses(x).length > 5 && !['eggs', 'butter', 'garlic', 'onions', 'vanilla'].includes(x.n));
  return Array.from({ length: 10 }, (_, i) => a[(day * 7 + i * 11) % a.length]).filter((x, i, l) => l.indexOf(x) === i);
};

Object.assign(V, {
  /* ---- Ingredient Inspo (#inspo) ---- */
  inspo() {
    setTimeout(iiOut);
    return `<div class="w sec"><h1>Ingredient Inspo</h1><p>Got something you don’t know what to do with? Type it in, and we’ll show you where it shines.</p><section class="card mint g" style="margin-top:22px"><form id="iiForm" class="find"><label class="sr" for="iiQ">Ingredient</label><input id="iiQ" name="q" list="iiList" maxlength="40" autocomplete="off" value="${esc(ii.q)}" placeholder="Eggplant, tahini, buttermilk"><button class="pri">Inspire me</button></form><datalist id="iiList">${IIALL.filter(x => iiUses(x).length).map(x => `<option value="${esc(x.n)}"></option>`).join('')}</datalist><div><p class="small" style="margin-bottom:8px">Not sure? Try one of these:</p><div class="chips wrap">${iiTry()
      .map(x => `<button type="button" data-ii="q" data-v="${esc(x.n)}">${esc(x.n)}</button>`)
      .join('')}<button type="button" data-ii="lucky">Surprise me</button></div></div><details class="iipick"><summary>Browse ingredients</summary>${Object.entries(II)
      .map(
        ([g, s]) =>
          `<h3>${g}</h3><div class="chips wrap">${s
            .split('\n')
            .map(l => l.split('|')[0])
            .filter(n => iiUses(IIALL.find(x => x.n === n)).length)
            .map(n => `<button type="button" data-ii="q" data-v="${esc(n)}">${esc(n)}</button>`)
            .join('')}</div>`
      )
      .join('')}</details></section><section id="iiOut" style="margin-top:30px"></section><p class="small" style="margin-top:30px">Have a few things to use up at once? <a href="#fridge">Fridge Assistant</a> takes your whole list. Check every recipe and label for allergens.</p></div>`;
  }
});

/* Looks something up and shows it. */
const iiGo = q => {
  ii = { ...ii, q: clip(q, 40), way: '', and: '' };
  iiShow = 12;
  iiSave();
  $('#iiQ').value = ii.q;
  iiOut();
  if (ii.q) $('#iiOut').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
};
document.addEventListener('submit', e => {
  if (e.target.id !== 'iiForm') return;
  e.preventDefault();
  iiGo(e.target.q.value);
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-ii]');
  if (!b) return;
  const { ii: a, v } = b.dataset;
  if (a === 'q') return iiGo(v);
  if (a === 'lucky') {
    const l = IIALL.filter(x => iiUses(x).length > 3 && x.n !== ii.q);
    return iiGo(l[Math.floor(Math.random() * l.length)].n);
  }
  if (a === 'more') iiShow += 12;
  else {
    if (a === 'way') ii.way = v;
    else ii.and = ii.and === v ? '' : v;
    iiShow = 12;
    iiSave();
  }
  iiOut();
  if (a !== 'more') $(`#iiOut [data-ii="${a}"][data-v="${CSS.escape(v)}"]`)?.focus({ preventScroll: true });
});
document.addEventListener('change', e => {
  if (e.target.id !== 'iiFast') return;
  ii.fast = +e.target.value;
  iiShow = 12;
  iiSave();
  iiOut();
  $('#iiFast').focus({ preventScroll: true });
});
