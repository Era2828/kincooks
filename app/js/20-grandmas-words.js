/* ============================================================================
   KINCOOKS  |  GRANDMA’S WORDS
   Turns “a dollop,” “a glug” and “butter the size of an egg” into real amounts, with no AI.
   ============================================================================
   In this file:
     WORDS      Every old-time word: [what to look for, name, share of a cup, usual range, tip, group].
     OVENS      Old oven words and their temperatures.
     realAmt    A share of a cup, in measuring cups and spoons.
     howMany    Reads “2 to 3,” “1½” or “a couple of.”
     sizeOf     Reads “heaping,” “scant,” “big” or “small.”
     rough      Converts one ingredient line.
     inText     Converts the words inside a sentence, such as a step.
     gwOut      The converted recipe.
     gwBox      The converter. It sits on the tool pages, in My Cookbook and on kids’ profiles.
     savedConv  Conversions saved to a profile.
     wordTable  The guide to the words.
   ============================================================================ */

/*
 * Every old-time word. Nobody ever agreed on these, so they’re common kitchen
 * averages: [pattern, name, share of one US cup, usual range, tip, group].
 * Groups: s = tiny, m = by the spoon, l = by the hand or cup, b = butter, r = real units.
 */
const T = 1 / 48,
  TB = 1 / 16;
const WORDS = [
  [
    "(?:the )?size of (?:a|an|half an?) (?:large |small |hen[’']?s )?egg",
    'the size of an egg',
    1 / 4,
    '¼ cup',
    'Old cookbooks used an egg for ¼ cup of butter.',
    'b'
  ],
  [
    '(?:the )?size of (?:a|an) (?:english )?walnut',
    'the size of a walnut',
    2 * TB,
    '1 to 2 tablespoons',
    'Think of a walnut in its shell.',
    'b'
  ],
  [
    '(?:the )?size of (?:a|an) (?:hazelnut|hickory nut|filbert)',
    'the size of a hazelnut',
    T,
    '1 teaspoon',
    'About the tip of your thumb.',
    'b'
  ],
  ['(?:the )?size of (?:a|an) pea', 'the size of a pea', T / 4, '¼ teaspoon', '', 'b'],
  ['knobs?', 'a knob', 2 * TB, '1 to 2 tablespoons', 'Mostly said of butter or ginger.', 'b'],
  ['pats?(?= of)', 'a pat', T, '1 to 1½ teaspoons', 'The little square you get at a diner.', 'b'],
  [
    'sticks?(?= (?:of )?(?:\\w+ )?(?:butter|margarine|oleo))',
    'a stick',
    1 / 2,
    '½ cup, or 8 tablespoons',
    'A US stick of butter is 113 grams.',
    'b'
  ],
  ['drops?', 'a drop', T / 64, 'less than 1/32 teaspoon', 'Use a dropper, or the tip of a spoon.', 's'],
  ['smidgens?|smidges?|smidgeons?', 'a smidgen', T / 32, '1/32 teaspoon', 'Half of a pinch.', 's'],
  [
    '(?:hints?|whispers?|specks?|touch|trace)(?= of)',
    'a hint or a touch',
    T / 32,
    'up to 1/16 teaspoon',
    'Start tiny, then taste.',
    's'
  ],
  [
    'pinch(?:es)?',
    'a pinch',
    T / 16,
    '1/16 to ⅛ teaspoon',
    'What you can hold between your thumb and one finger.',
    's'
  ],
  ['dash(?:es)?', 'a dash', T / 8, '⅛ teaspoon', 'One quick shake of the bottle.', 's'],
  ['shakes?(?= of)', 'a shake', T / 8, '⅛ teaspoon', 'One shake of the jar.', 's'],
  ['tads?(?= of)|tad', 'a tad', T / 4, '⅛ to ¼ teaspoon', 'A little more than a dash.', 's'],
  [
    'salt ?spoon(?:ful)?s?',
    'a saltspoon',
    T / 4,
    '¼ teaspoon',
    'The tiny spoon that lived in the salt dish.',
    's'
  ],
  ['coffee ?spoon(?:ful)?s?', 'a coffee spoon', T / 2, '½ teaspoon', 'Smaller than a teaspoon.', 's'],
  [
    'dessert ?spoon(?:ful)?s?',
    'a dessert spoon',
    2 * T,
    '2 teaspoons',
    'Between a teaspoon and a tablespoon.',
    'm'
  ],
  ['splash(?:es)?', 'a splash', 2 * T, '1 teaspoon to 1 tablespoon', 'A quick tip of the bottle.', 'm'],
  [
    'squeezes?|squirts?',
    'a squeeze',
    2 * T,
    '1 to 2 teaspoons',
    'One lemon wedge gives about this much.',
    'm'
  ],
  ['drizzles?', 'a drizzle', TB, '1 teaspoon to 1 tablespoon', 'A thin ribbon across the dish.', 'm'],
  ['dollops?', 'a dollop', 1.5 * TB, '1 to 2 tablespoons', 'One big, soft spoonful.', 'm'],
  ['blobs?|dabs?', 'a blob or a dab', TB, '1 teaspoon to 1 tablespoon', 'Less than a dollop.', 'm'],
  ['glugs?', 'a glug', 2 * TB, '1 to 3 tablespoons', 'Tip the bottle until it “glugs” once.', 'm'],
  [
    '(?:big |soup |serving |wooden |kitchen )spoon(?:ful)?s?',
    'a big spoon',
    TB,
    '1 tablespoon',
    'Measure your own spoon to be sure.',
    'm'
  ],
  ['little spoon(?:ful)?s?', 'a little spoon', T, '1 teaspoon', '', 'm'],
  ['spoonfuls?', 'a spoonful', TB, '1 teaspoon to 1 tablespoon', 'We guess a tablespoon.', 'm'],
  ['ponies|pony', 'a pony', 2 * TB, '2 tablespoons', 'An old bar measure, 1 fluid ounce.', 'm'],
  ['jiggers?', 'a jigger', 3 * TB, '3 tablespoons', 'An old bar measure, 1½ fluid ounces.', 'm'],
  [
    'wine ?glass(?:es|fuls?)?',
    'a wineglass',
    1 / 4,
    '¼ cup',
    'Old wineglasses were small, 2 fluid ounces.',
    'l'
  ],
  ['gills?', 'a gill', 1 / 2, '½ cup', 'Say it “jill.” In Britain it’s a little more.', 'l'],
  ['ladles?(?:ful)?s?', 'a ladle', 1 / 2, '½ cup', 'Fill yours with water and measure it.', 'l'],
  ['scoops?', 'a scoop', 1 / 4, '¼ to ½ cup', 'Check the scoop in the canister.', 'l'],
  [
    'handfuls?|hand full',
    'a handful',
    1 / 3,
    '¼ to ½ cup',
    'Weigh hers once and we’ll use her real number.',
    'l'
  ],
  ['fist ?fuls?', 'a fistful', 1 / 3, '¼ to ½ cup', 'A handful, squeezed.', 'l'],
  ['tea ?cup(?:ful)?s?', 'a teacup', 3 / 4, '¾ cup', 'Old teacups held 6 fluid ounces.', 'l'],
  ['coffee ?cup(?:ful)?s?', 'a coffee cup', 1, '1 cup', 'In old recipes, a full 8 fluid ounces.', 'l'],
  [
    'tumblers?(?:ful)?s?|(?:water |juice |milk )?glass(?:es|fuls?)?(?= of)',
    'a glass or a tumbler',
    1,
    '1 cup',
    'Check the glass if she still has it.',
    'l'
  ],
  ['mugs?(?:ful)?s?(?= of)', 'a mug', 1.25, '1 to 1½ cups', '', 'l'],
  ['bowlfuls?|bowls?(?= of)', 'a bowl', 2, '1½ to 2 cups', 'Fill the bowl with water and measure it.', 'l'],
  ['tablespoon(?:ful)?s?|tbsps?|tbs|\\bT\\b', 'tablespoon', TB, '', '', 'r'],
  ['teaspoon(?:ful)?s?|tsps?|\\bt\\b', 'teaspoon', T, '', '', 'r'],
  ['cup(?:ful)?s?|\\bc\\b', 'cup', 1, '', '', 'r'],
  ['pints?|pts?', 'pint', 2, '', '', 'r'],
  ['quarts?|qts?', 'quart', 4, '', '', 'r'],
  ['fl(?:uid)?\\.? ?oz|fluid ounces?', 'fluid ounce', 1 / 8, '', '', 'r'],
  ['milliliters?|millilitres?|ml', 'ml', 1 / 236.588, '', '', 'r'],
  ['liters?|litres?|l', 'liter', 4.2268, '', '', 'r'],
  ['ounces?|oz', 'oz', 'w28.3495', '', '', 'r'],
  ['pounds?|lbs?', 'lb', 'w453.592', '', '', 'r'],
  ['kilograms?|kilos?|kgs?', 'kg', 'w1000', '', '', 'r'],
  ['grams?|g', 'g', 'w1', '', '', 'r']
];

/* Old oven words and their temperatures: [pattern, name, Fahrenheit, Celsius]. */
const OVENS = [
  ['very slow oven', 'a very slow oven', '250 to 275°F', '120 to 135°C'],
  ['(?:slow|cool) oven', 'a slow oven', '300 to 325°F', '150 to 165°C'],
  ['(?:moderately hot|quick) oven', 'a quick oven', '375 to 400°F', '190 to 205°C'],
  ['(?:moderate|medium) oven', 'a moderate oven', '350 to 375°F', '175 to 190°C'],
  ['very hot oven', 'a very hot oven', '450 to 475°F', '230 to 245°C'],
  ['hot oven', 'a hot oven', '400 to 450°F', '205 to 230°C']
];

/* More words for the calculator’s menu. */
Object.assign(UN, {
  smidgen: [T / 32, 'smidgens (1/32 teaspoon)'],
  tad: [T / 4, 'tads (¼ teaspoon)'],
  splash: [2 * T, 'splashes (about 2 teaspoons)'],
  dollop: [1.5 * TB, 'dollops (about 1½ tablespoons)'],
  glug: [2 * TB, 'glugs (about 2 tablespoons)'],
  stick: [1 / 2, 'sticks of butter'],
  gill: [1 / 2, 'gills (½ cup)'],
  teacup: [3 / 4, 'teacups (¾ cup)'],
  walnut: [2 * TB, 'the size of a walnut'],
  egg: [1 / 4, 'the size of an egg']
});

/* A share of a cup, in measuring cups and spoons. */
const realAmt = c => {
  const t = c * 48,
    p = (n, w) => `${frac(n)} ${w}${n > 1.01 ? 's' : ''}`;
  if (!(t > 0)) return '';
  if (t < 0.023) return 'a drop';
  if (t < 0.045) return '1/32 teaspoon';
  if (t < 0.09) return '1/16 teaspoon';
  if (t < 0.19) return '⅛ teaspoon';
  if (c < 0.235) {
    const q = Math.round(t * 4) / 4,
      b = Math.floor(q / 3 + 0.01),
      r = b ? Math.round((q - b * 3) * 2) / 2 : q;
    if (b && r === 1.5) return p(b + 0.5, 'tablespoon');
    if (b && r >= 3) return p(b + 1, 'tablespoon');
    return [b && p(b, 'tablespoon'), r && p(r, 'teaspoon')].filter(Boolean).join(' + ');
  }
  const w = Math.floor(c + 0.02),
    F = [0, 0.25, 1 / 3, 0.5, 2 / 3, 0.75, 1],
    i = F.filter(x => x <= c - w + 0.02).length - 1,
    up = F[i + 1] - (c - w) < 0.03;
  const f = F[Math.max(0, i) + (up ? 1 : 0)],
    b = up ? 0 : Math.round((c - w - f) * 16);
  return p(w + f, 'cup') + (b > 0 ? ' + ' + p(b, 'tablespoon') : '');
};

/* Number words, and how they’re written. */
const NW =
    '(?:half an?|a half|half|a couple(?: of)?|couple(?: of)?|a few|few|several|a dozen|an|a|one|two|three|four|five|six|seven|eight|nine|ten|some|\\d+ \\d+\\/\\d+|\\d+\\/\\d+|\\d+ ?[¼½¾⅓⅔⅛⅜⅝⅞]|[¼½¾⅓⅔⅛⅜⅝⅞]|\\d+(?:\\.\\d+)?)',
  SZ =
    "(?:very |good |nice )?(?:heaping|heaped|rounded|generous|scant|level|good|big|large|small|tiny|little|nice|healthy|full|child’s|child's)",
  NMAP = {
    ...WN,
    'a half': 0.5,
    'half a': 0.5,
    'half an': 0.5,
    'a couple': 2,
    'a couple of': 2,
    'couple of': 2,
    'a few': 3,
    several: 4,
    'a dozen': 12,
    seven: 7,
    eight: 8,
    nine: 9,
    ten: 10
  };

/* Reads one number. */
const oneNum = s => {
  s = s.trim().toLowerCase();
  if (NMAP[s] != null) return NMAP[s];
  const m = s.match(/^(?:(\d+(?:\.\d+)?)(?=$| |[¼½¾⅓⅔⅛⅜⅝⅞]))? ?(?:(\d+)\/(\d+)|([¼½¾⅓⅔⅛⅜⅝⅞]))?$/);
  return m ? (+m[1] || 0) + (m[2] ? +m[2] / +m[3] : 0) + (m[4] ? FR[m[4]] : 0) : 0;
};

/* Reads “2 to 3,” “1½” or “a couple of,” from the start of a line. */
const howMany = t => {
  const m = t.match(
    new RegExp(
      `^(?:about |around |roughly |maybe )?(${NW})(?: ?(?:-|–|to|or) ?(${NW}))?(?=[\\s-]|$|[a-z])`,
      'i'
    )
  );
  if (!m) return null;
  const a = oneNum(m[1]),
    b = m[2] ? oneNum(m[2]) : 0;
  return a || b ? { n: b > a ? (a + b) / 2 : a, len: m[0].length } : null;
};

/* Reads “heaping,” “scant,” “big” or “small.” */
const sizeOf = (s, name) => {
  s = (s || '').toLowerCase();
  const hand = /handful|fistful/.test(name || '');
  return /heap|round/.test(s)
    ? 1.33
    : /scant/.test(s)
      ? 0.9
      : /child/.test(s)
        ? 0.5
        : /tiny/.test(s)
          ? 0.5
          : /small|little/.test(s)
            ? 0.7
            : /big|large/.test(s)
              ? hand
                ? 1.5
                : 1.25
              : /generous|good|nice|healthy/.test(s)
                ? 1.25
                : 1;
};

/* Finds the first measuring word in a line. */
const wordIn = t => {
  let best = null;
  WORDS.forEach((w, n) => {
    const cs = /\\b[tT]\\b/.test(w[0]) && /\b\d*\s*[tT]\b/.test(t);
    const m =
      t.match(
        new RegExp(`(?:^|[\\s\\d¼½¾⅓⅔⅛(-])(${w[0].replace(/\|?\\b[tT]\\b/, '')})(?=$|[\\s.,;)])`, 'i')
      ) ||
      (cs && t.match(w[1] === 'tablespoon' ? /[\s\d¼½¾⅓⅔⅛](T)(?=[\s.])/ : /[\s\d¼½¾⅓⅔⅛](t)(?=[\s.])/));
    if (!m) return;
    const at = m.index + m[0].length - m[1].length;
    if (!best || at < best.at || (at === best.at && m[1].length > best.len))
      best = { w, n, at, len: m[1].length };
  });
  return best;
};

/* Converts one ingredient line, using the family’s own measures first. */
function rough(line, times = 1) {
  const o = String(line).trim(),
    t = o
      .replace(/\s+/g, ' ')
      .replace(/⁄/g, '/')
      .replace(/^[-•*]\s*/, ''),
    low = t.toLowerCase();
  const no = (v, note) => ({ o, v, g: 0, note, sure: 'low' });
  if (
    /^(?:a |some )?(?:salt|pepper)[^,]*$|to taste|as needed|as you like|for (?:dusting|greasing|frying|serving)/.test(
      low
    ) &&
    !wordIn(t)
  )
    return no(
      'to taste',
      'Start small, taste, then add more. For raw meat or dough, cook a little piece first.'
    );
  const q = howMany(t),
    h = wordIn(t),
    d = denOf(low),
    n = (q ? q.n : 1) * times,
    size = h ? sizeOf((t.slice(0, h.at).match(new RegExp(SZ, 'gi')) || []).join(' '), h.w[1]) : 1;
  if (!h) {
    if (q && /clove/.test(low) && /garlic/.test(low))
      return {
        o,
        v: `${frac(n)} clove${n > 1 ? 's' : ''}, or ${realAmt(n * T)} minced`,
        g: Math.round(n * 4),
        note: '',
        sure: 'medium'
      };
    if (/\bsprigs?\b/.test(low))
      return {
        o,
        v: `${frac(n)} sprig${n > 1 ? 's' : ''}, or ${realAmt((n * T) / 2)} dried`,
        g: 0,
        note: 'Dried herbs are stronger than fresh.',
        sure: 'medium'
      };
    if (/\bbunch(?:es)?\b/.test(low))
      return {
        o,
        v: `about ${realAmt(n)} chopped`,
        g: Math.round(n * 40),
        note: 'Bunches vary a lot. Chop, then measure.',
        sure: 'low'
      };
    if (/juice of/.test(low)) {
      const c = /orange/.test(low) ? 5 * TB : /lime/.test(low) ? 2 * TB : 3 * TB,
        k = (/half/.test(low) ? 0.5 : +(low.match(/juice of (\d)/)?.[1] || 1)) * times;
      return { o, v: realAmt(c * k), g: Math.round(c * k * 237), note: '', sure: 'medium' };
    }
    if (q && /\d|[¼½¾⅓⅔⅛]/.test(t.slice(0, q.len)) | /^(?:a|an|one|two|three|four|five|six)\b/i.test(t))
      return {
        o,
        v: times === 1 ? t : `${frac(n)} ${t.slice(q.len).trim()}`,
        g: 0,
        note: 'You count this one, so there’s nothing to convert.',
        sure: 'high'
      };
    return no('', 'We couldn’t find an amount here. Fill it in if you know.');
  }
  const fam = meas.find(
    m =>
      !m.sample &&
      h.w[5] !== 'r' &&
      new RegExp('\\b' + m.tool.replace('favorite ', '')).test(h.w[1]) &&
      low.includes(String(m.what).toLowerCase())
  );
  const heavy = String(h.w[2]).startsWith('w'),
    c = heavy ? (d ? (n * +h.w[2].slice(1)) / d[1] : 0) : n * size * h.w[2],
    g = fam ? n * fam.g : heavy ? n * +h.w[2].slice(1) : d ? c * d[1] : 0,
    cup = fam ? (d ? (fam.g * n) / d[1] : 0) : c;
  return {
    o,
    v: cup ? realAmt(cup) : fam || heavy ? `${Math.round(g)} grams` : '',
    g: g >= 10 ? Math.round(g) : Math.round(g * 10) / 10,
    note: fam
      ? `Based on ${fam.who}’s own ${fam.tool}.`
      : h.w[5] === 'r'
        ? ''
        : `${h.w[1][0].toUpperCase() + h.w[1].slice(1)} is usually ${h.w[3]}. ${h.w[4]}`.trim(),
    sure: fam ? 'high' : h.w[5] === 'r' ? 'high' : 'medium'
  };
}

/* Converts the words inside a sentence, such as a step. */
const inText = (s, times = 1) => {
  let o = String(s);
  for (const [re, , f, c] of OVENS)
    o = o.replace(new RegExp(`\\b(${re})\\b(?! \\()`, 'gi'), (m, a, at, all) =>
      /(?:very|moderately) $/i.test(all.slice(0, at)) ? m : `${a} (${f}, ${c})`
    );
  for (const w of WORDS)
    if (w[5] !== 'r')
      o = o.replace(
        new RegExp(`(^|[\\s(])((?:(${NW})\\s+)?(?:(${SZ})\\s+)?)(${w[0]})(?=$|[\\s.,;)])(?! \\()`, 'gi'),
        (m, a, pre, q, z, u) =>
          pre || w[5] === 'b'
            ? `${a}${pre}${u} (${realAmt((q ? oneNum(q) || 1 : 1) * times * sizeOf(z, w[1]) * w[2])})`
            : m
      );
  return o;
};

/* Is this line an ingredient, or a sentence from the steps? */
const isLine = l =>
  l.length < 90 &&
  !/^\d+[.)] /.test(l) &&
  !/^(?:add|mix|stir|beat|bake|cook|put|pour|heat|fold|roll|let|then|when|cut|knead|cover|take|boil|fry|melt|combine|place|serve|cream|sift|drop|grease|turn|spread|season|chill|rub|work|make|wash|whisk|simmer|brown|top|finish)\b/i.test(
    l
  ) &&
  !/[.!]\s+[A-Z]/.test(l);

/* What’s typed in the converter. */
let gw = load('gw', { i: '', x: 1 });

/* Reads the converter’s text line by line. */
const gwRead = () =>
  String(gw.i || '')
    .split('\n')
    .map(l => l.trim())
    .filter(Boolean)
    .slice(0, 80)
    .map(l => (isLine(l) ? { k: 1, ...rough(l, +gw.x || 1) } : { o: l, t: inText(l, +gw.x || 1) }));

/* The converted recipe. */
const gwOut = () => {
  const a = gwRead(),
    ing = a.filter(x => x.k),
    st = a.filter(x => !x.k);
  return a.length
    ? `<h3>${ing.length ? 'Real amounts' : 'Here it is'}</h3>${ing.length ? `<ul class="ing gwl">${ing.map(x => `<li><b>${x.v === x.o ? 'As written' : esc(x.v || '?')}${x.g ? `<br><span class="small">${x.g} g</span>` : ''}</b><span>${esc(x.o)}${x.note ? `<br><span class="small">${esc(x.note)}</span>` : ''}</span></li>`).join('')}</ul>` : ''}${st.length ? `<h3 style="margin-top:14px">The steps</h3>${st.map(x => `<p style="margin-top:6px">${esc(x.t)}</p>`).join('')}` : ''}<div class="row" style="margin-top:16px"><button type="button" class="pri" data-g="save">Save it</button><button type="button" data-g="copy">Copy it</button><button type="button" data-g="card">Make it a recipe</button></div><p class="small" role="status" id="gwMsg"></p>`
    : `<p class="small">Try “a dollop of sour cream” or “butter the size of an egg.” Or paste the whole recipe.</p>`;
};

/* Recipes the converter can load: your own, and the ones in the family box. */
const gwPicks = w =>
  [
    ...Object.values(st(w).cards || {}).map(c => ['c:' + c.id, c.t, c]),
    ...(kids ? [] : from('f').map(x => ['f:' + famId(x), x.t, x]))
  ].filter(x => x[2].i || x[2].m?.length);

/* Conversions saved to a profile. */
const savedConv = w => {
  const a = st(w).conv || [];
  return a.length
    ? `<h3 style="margin-top:20px">Saved conversions</h3><div class="convs">${a.map(x => `<details><summary><b>${esc(x.t)}</b></summary><p style="white-space:pre-wrap;margin-top:6px">${esc(x.b)}</p><button type="button" data-g="del" data-v="${esc(x.id)}" data-w="${esc(w)}">Remove</button></details>`).join('')}</div>`
    : '';
};

/* The converter. “w” says whose profile it saves to. */
const gwBox = (w = wid(), h = '', p = '') => {
  const a = gwPicks(w);
  return `<section class="card g gwb" data-w="${esc(w)}"><h2>${h || (kids ? 'What does that word mean?' : 'Grandma’s words, in real amounts')}</h2><p>${p || (kids ? 'Type what the recipe says. We’ll tell you which spoon or cup to use.' : 'Type one line, or paste the whole recipe. Pinches, dollops, glugs and handfuls turn into cups, spoons and grams.')}</p>${a.length ? `<label>Start from a recipe you have<select id="gwP"><option value="">Choose one, or type below</option>${a.map(x => `<option value="${esc(x[0])}">${esc(x[1])}</option>`).join('')}</select></label>` : ''}<label>What does it say?<textarea id="gwI" rows="5" maxlength="6000" placeholder="2 handfuls of flour&#10;a dollop of sour cream&#10;butter the size of an egg&#10;a pinch of nutmeg&#10;Bake in a moderate oven.">${esc(gw.i)}</textarea></label><div class="row nw"><label>Make<select id="gwX">${[
    [0.5, 'half as much'],
    [1, 'the same amount'],
    [2, 'twice as much'],
    [3, 'three times as much'],
    [4, 'four times as much']
  ]
    .map(([v, t]) => `<option value="${v}" ${+gw.x === v ? 'selected' : ''}>${t}</option>`)
    .join(
      ''
    )}</select></label><button type="button" data-g="clear" style="align-self:end">Clear it</button></div><div id="gwOut" aria-live="polite">${gwOut()}</div><p class="small">Every cook’s pinch is different, so these are good averages. <a href="#words">See what every word means.</a></p>${savedConv(w)}</section>`;
};

/* One group of words in the guide. */
const wordRows = (g, t, d) =>
  `<section class="card"><h2>${t}</h2><p>${d}</p><div class="wt" role="table" aria-label="${t}">${WORDS.filter(
    w => w[5] === g
  )
    .sort((a, b) => a[2] - b[2])
    .map(
      w =>
        `<div role="row"><b role="cell">${w[1][0].toUpperCase() + w[1].slice(1)}</b><span role="cell"><b>${realAmt(w[2])}</b>${w[3] === realAmt(w[2]) ? '' : `<br><span class="small">Range: ${w[3]}</span>`}</span><span role="cell" class="small">${w[4]}</span></div>`
    )
    .join('')}</div></section>`;

/* The guide to the words. */
const wordTable = () =>
  `${wordRows('s', 'Tiny amounts', 'Mostly salt and spices. Add less than you think, then taste.')}${wordRows('m', 'By the spoon', 'For cream, oil, honey and anything you’d scoop or pour.')}${wordRows('l', 'By the hand or the cup', 'These change the most from cook to cook.')}${wordRows('b', 'Butter words', 'Before butter came in marked sticks, cooks sized it up by eye.')}<section class="card"><h2>Oven words</h2><p>${kids ? 'The oven is always a grown-up job. You can read the number out loud.' : 'From the days before ovens had dials.'}</p><div class="wt" role="table" aria-label="Oven words">${OVENS.map(o => `<div role="row"><b role="cell">${o[1][0].toUpperCase() + o[1].slice(1)}</b><span role="cell"><b>${o[2]}</b></span><span role="cell">${o[3]}</span></div>`).join('')}</div></section><section class="card"><h2>Little words that change the amount</h2><ul class="plainl"><li><b>Scant:</b> just under the line, about a tenth less.</li><li><b>Level:</b> flat across the top.</li><li><b>Heaping or rounded:</b> as much as will stay on, about a third more.</li><li><b>Generous or good:</b> about a quarter more.</li><li><b>To taste:</b> start small, taste, and add more.</li></ul></section>`;

/* More pages, added to V from 06-pages.js. */
Object.assign(V, {
  /* ---- Recipe Calculator: Grandma’s words, the converter and the guide (#words) ---- */
  words() {
    return `<div class="w sec">${kids ? '<h1>What’s a dollop?</h1><p>Old recipes say funny things, like “a smidgen” and “a glug.” Here’s what they mean.</p>' : rcTop('words', '“Just a dollop.” “Until it looks right.” Paste a whole recipe and see those words as real amounts.')}<div class="g two" style="margin-top:22px;align-items:start">${gwBox()}<div class="g" style="align-content:start">${kids ? `<section class="kid"><h2>How to use it</h2><ol style="margin:8px 0 0;padding-left:22px"><li>Find the funny word in your recipe.</li><li>Type the whole line, like “a pinch of salt.”</li><li>Read the big amount.</li><li>Ask your grown-up for that spoon or cup.</li><li>Fill it, then level it off with your finger.</li></ol></section>` : `<section class="card mint"><h2>Know how she really measures?</h2><p>Weigh her handful once and the converter will use her number, not the average.</p><div class="row" style="margin-top:12px"><a class="btn pri" href="#handful">Weigh a handful</a><a class="btn" href="#measure">Cups to grams</a></div></section>`}<section class="card"><h2>What we do with it</h2><p>The converter works on this device. Nothing you type is sent anywhere, and it doesn’t use AI.</p></section></div></div><h2 style="margin-top:40px">What every word means</h2><div class="g two" style="margin-top:14px;align-items:start">${wordTable()}</div></div>`;
  }
});

/* Redraws the answer. */
const gwDraw = () => {
  save('gw', gw);
  if ($('#gwOut')) $('#gwOut').innerHTML = gwOut();
};

/* Typing in the converter. */
document.addEventListener('input', e => {
  if (e.target.id === 'gwI') {
    gw.i = e.target.value;
    gwDraw();
  }
});

/* Choosing a recipe or a batch size. */
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'gwX') {
    gw.x = +t.value || 1;
    gwDraw();
  } else if (t.id === 'gwP' && t.value) {
    const x = gwPicks(t.closest('.gwb').dataset.w).find(y => y[0] === t.value)?.[2];
    if (!x) return;
    gw.i = [x.i || x.m.map(y => y.o).join('\n'), x.s].filter(Boolean).join('\n');
    $('#gwI').value = gw.i;
    gwDraw();
  }
});

/* The converter’s buttons. */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-g]');
  if (!b) return;
  const g = b.dataset.g,
    w = b.closest('.gwb')?.dataset.w || wid(),
    text = () =>
      gwRead()
        .map(x => (x.k ? `${x.o} = ${x.v || '?'}${x.g ? ` (${x.g} g)` : ''}` : x.t))
        .join('\n');
  if (kids && w !== wid()) return;
  if (g === 'clear') {
    gw = { i: '', x: 1 };
    $('#gwI').value = '';
    $('#gwX').value = '1';
    gwDraw();
    $('#gwI').focus();
  } else if (g === 'copy') clipTo(b, text());
  else if (g === 'save') {
    const s = st(w),
      first = gwRead()[0]?.o || 'Conversion';
    s.conv = [{ id: nid(), t: clip(first, 50), b: clip(text(), 4000) }, ...(s.conv || [])].slice(0, 30);
    keepSt(w);
    const box = b.closest('.gwb');
    $('.convs', box)?.previousElementSibling.remove();
    $('.convs', box)?.remove();
    box.insertAdjacentHTML('beforeend', savedConv(w));
    $('#gwMsg').textContent = 'Saved below.';
  } else if (g === 'del') {
    const s = st(w);
    s.conv = (s.conv || []).filter(x => x.id !== b.dataset.v);
    keepSt(w);
    b.closest('details').remove();
  } else if (g === 'card') {
    const a = gwRead();
    tr = {
      t: '',
      n: kids ? kid().n : '',
      sv: '',
      k: 'mains',
      i: a
        .filter(x => x.k)
        .map(x => x.o)
        .join('\n'),
      s: a
        .filter(x => !x.k)
        .map(x => x.t)
        .join('\n'),
      y: ''
    };
    location.hash = 'write';
  }
});
