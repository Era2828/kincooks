/* ============================================================================
   KINCOOKS  |  CULTURE NIGHT
   Plan a dinner with dishes from anywhere: pick a place, a kind of food and a dish, say who’s
   bringing it, and see how much to make.
   ============================================================================
   In this file:
     cn         The night being planned, kept on this device.
     PORTION    How much one person eats of each kind of food.
     IDEAS      Ready-made themes for the “Start with an idea” menu.
     NIGHTS     Cuisine nights and themed cooking nights, with what goes on each menu.
     nightMenu  Picks the dishes for one of those nights.
     QUESTIONS  Table questions, for any dish and for certain kinds.
     dishOf     A dish’s name, kind and home, wherever it came from.
     howMuch    How much of a dish to make for this crowd.
     cnFound    Dishes that match the place, kind and meal chosen.
     cnSee      Recipe cards that match those choices.
     cnFill     Fills the menu from an idea.
     cnMenu     The menu, with who’s bringing what.
     cnText     The whole plan as a message to send.
   ============================================================================ */

/* The night being planned. “d” is the menu: r: a recipe, f: a family recipe, c: your own, x: typed in. */
let cn = {
  n: '',
  g: 6,
  h: 1,
  idea: '',
  place: '',
  food: '',
  meal: '',
  q: 0,
  d: [
    { k: 'r:momo', who: '' },
    { k: 'r:jollof', who: '' },
    { k: 'r:tres-leches', who: '' }
  ],
  ...load('culture', {})
};
const cnSave = () => save('culture', cn);

/* How much one person eats: [amount, one, many, course]. */
const PORTION = {
  dumplings: [9, 'dumpling', 'dumplings', 'main'],
  wraps: [3, 'piece', 'pieces', 'main'],
  rice: [1.5, 'cup', 'cups', 'main'],
  soups: [1.5, 'cup', 'cups', 'main'],
  mains: [1, 'serving', 'servings', 'main'],
  dinners: [1, 'serving', 'servings', 'main'],
  casseroles: [1, 'serving', 'servings', 'main'],
  eggs: [1, 'serving', 'servings', 'main'],
  apps: [5, 'bite', 'bites', 'starter'],
  bread: [2, 'piece', 'pieces', 'bread'],
  cakes: [1, 'slice', 'slices', 'sweet', 12, 'cake'],
  pies: [1, 'slice', 'slices', 'sweet', 8, 'pie'],
  cookies: [3, 'cookie', 'cookies', 'sweet'],
  sweets: [1, 'serving', 'servings', 'sweet']
};

/* Ready-made themes. */
const IDEAS = {
  world: 'A trip around the world',
  sweet: 'Desserts from everywhere',
  street: 'Small bites and street food',
  breakfast: 'Breakfast from everywhere',
  cozy: 'Soup and bread night'
};

/*
 * Nights built around one cuisine or one way of cooking: [name, what to do, where, dishes].
 * Where: countries, or 0 for anywhere. Each dish is a kind of food (“apps,wraps”), words to
 * find in the name, or a rule. One is picked for each, so every tap gives a new menu.
 */
const NIGHTS = {
  /* Cuisine nights */
  trattoria: [
    'Italian trattoria night',
    'Put everything in the middle of the table and pass it to the left.',
    ['Italy'],
    ['soups', /gnocchi|malfatti/i, 'mains', /focaccia/i, /tiramis|panna cotta|ricciarelli/i]
  ],
  redsauce: [
    'Italian family Sunday',
    'Start the sauce early and let people sneak bread into it.',
    ['Italy'],
    [/wedding soup|minestrone/i, 'casseroles', /spaghetti|norma/i, /focaccia/i, /tiramis/i]
  ],
  taqueria: [
    'Mexican taqueria night',
    'Line up the fillings, warm the tortillas and let everyone build their own.',
    ['Mexico'],
    [
      /tostadas|ceviche|queso/i,
      /flour tortillas/i,
      /tacos|enchiladas/i,
      /rice/i,
      /tres leches|wedding cookies|arroz/i
    ]
  ],
  tamalada: [
    'Mexican tamalada',
    'A tamale-making party. Set up a line, and give everyone one job.',
    ['Mexico'],
    [
      /pork tamales|beef tamales|chicken tamales|huastecos/i,
      /rajas|black bean tamales|corn tamales|vegan tamales/i,
      /sweet tamales|pineapple|chocolate/i,
      /tortilla soup|mole/i
    ]
  ],
  tapas: [
    'Spanish tapas night',
    'Small plates, big talk. Nobody sits down until the paella’s ready.',
    ['Spain', 'Portugal'],
    [/chorizo/i, /paella/i, 'casseroles,rice', /cheesecake|arroz/i]
  ],
  curryhouse: [
    'Indian curry house night',
    'Make two or three curries and share them all. Naan is for scooping.',
    ['India'],
    [
      /samosas|pakora/i,
      /butter chicken|tikka|korma|rogan|vindaloo|qeema|goan/i,
      /^dal$|chana|paneer|chickpea/i,
      /naan|paratha/i,
      /biryani/i,
      /kheer|ladoo/i
    ]
  ],
  dimsum: [
    'Chinese dim sum brunch',
    'Steam in small batches, and keep the tea coming.',
    ['China'],
    [
      /har gow|siu mai|crystal/i,
      /xiaolongbao|wontons/i,
      /potstickers|jiaozi/i,
      /spring rolls|ham sui gok|zongzi/i
    ]
  ],
  takeout: [
    'Chinese takeout at home',
    'Chop everything first. The cooking goes fast after that.',
    ['China'],
    [
      /spring rolls|lettuce wraps|pan-fried wontons/i,
      /beef and broccoli|foo young/i,
      /lo mein|chow mein|dan dan|singapore/i,
      /fried rice/i,
      /sweet corn soup/i
    ]
  ],
  hotpot: [
    'Korean table grill night',
    'Grown-ups run the hot plate. Everyone else fills little bowls with sides.',
    ['South Korea'],
    [/galbi|bulgogi beef|beef bulgogi stir/i, /pancakes/i, /japchae/i, /kimchi|bibimbap/i, /meatballs/i]
  ],
  thaistreet: [
    'Thai street food night',
    'Sour, salty, sweet and hot. Taste as you go and adjust.',
    ['Thailand'],
    [
      /pork bites/i,
      /pad |drunken/i,
      /curry/i,
      /tom yum|khao soi|pumpkin soup/i,
      /pineapple|fried rice/i,
      /sticky rice/i
    ]
  ],
  taverna: [
    'Greek taverna night',
    'Cover the table in small plates before the big dish comes out.',
    ['Greece'],
    [
      /tzatziki|skordalia|feta dip/i,
      /saganaki|keftedes|zucchini/i,
      /moussaka$|pastitsio|gyros|kofta/i,
      /spanakopita/i,
      /almond cookies/i
    ]
  ],
  mezze: [
    'Middle Eastern mezze night',
    'Fill the table with dips and bread, then keep bringing things out.',
    ['Lebanon', 'Egypt', 'Türkiye', 'Iran', 'Morocco'],
    [
      /hummus|baba|ful|zaalouk/i,
      /falafel|kibbeh/i,
      /fattoush/i,
      /man’oushe|pide/i,
      /tawook|sumac|joojeh/i,
      /ma’amoul|basbousa|umm ali/i
    ]
  ],
  tagine: [
    'Moroccan and Tunisian tagine night',
    'Slow and sweet with spice. Serve it straight from the pot.',
    ['Morocco', 'Tunisia'],
    [/zaalouk/i, /harira/i, /tagine|moroccan/i, /couscous|shakshuka/i]
  ],
  persian: [
    'Persian feast',
    'It’s all about the crispy rice at the bottom. Guests get first pick.',
    ['Iran'],
    [/kuku/i, /ghormeh/i, /fesenjan|joojeh/i, /tahdig|jewelled/i]
  ],
  jollof: [
    'West African jollof party',
    'Whose jollof is best, Nigeria’s, Ghana’s or Senegal’s? Cook more than one and vote.',
    ['Nigeria', 'Ghana', 'Senegal'],
    [
      /ghana jollof/i,
      /classic jollof|party jollof/i,
      /thieboudienne/i,
      /suya|akara|kelewele|moin/i,
      /yassa|red red|egusi|maafe/i,
      /puff puff|chin chin/i
    ]
  ],
  eastafrica: [
    'Ethiopian and Kenyan table',
    'Eat with your hands, and let the bread do the work.',
    ['Ethiopia', 'Kenya'],
    [/injera|chapati/i, /doro wat|kuku paka/i, /sukuma|githeri/i, /berbere/i, /mandazi/i]
  ],
  braai: [
    'South African Sunday',
    'A cozy, sweet-and-spicy dinner with a pudding at the end.',
    ['South Africa', 'Mozambique'],
    [/peri-peri/i, /bobotie|bunny chow/i, /malva|milk tart|koeksisters/i]
  ],
  caribbean: [
    'Caribbean cookout',
    'Marinate the night before. Turn the music up.',
    ['Jamaica', 'Cuba'],
    [/jerk/i, /rice and peas/i, /mojo/i, /tostones/i]
  ],
  southam: [
    'South American night',
    'Empanadas first, because they never last.',
    ['Argentina', 'Brazil', 'Chile', 'Peru'],
    [/empanadas/i, /chimichurri/i, /moqueca|coconut chickpea|pastel/i, /peruvian/i, /alfajores/i]
  ],
  bistro: [
    'French bistro night',
    'Tie a dish towel on like an apron and write the menu on a card.',
    ['France'],
    [
      /leek and potato/i,
      /tomato tart|mushroom tart/i,
      /cassoulet/i,
      /mousse|clafoutis|galette|lemon tart|flan|apple/i
    ]
  ],
  pub: [
    'British pub night',
    'Something under a crust, something warm for after.',
    ['United Kingdom', 'Ireland'],
    [
      /pea and ham/i,
      /shepherd|cottage pie$|fish pie|leek pie|wellington/i,
      /soda bread/i,
      /pudding|shortbread/i
    ]
  ],
  babushka: [
    'Grandma’s Eastern European table',
    'Sour cream on everything. Nobody leaves hungry.',
    ['Ukraine', 'Poland', 'Russia', 'Hungary'],
    [
      /borscht|kapusnyak|goulash|rassolnik/i,
      /pierogi|pelmeni$|vareniki/i,
      /cabbage rolls|kyiv$|stroganoff/i,
      /olivier|vinegret/i,
      /honey cake|sharlotka|napoleon|kyiv cake/i
    ]
  ],
  noodlebar: [
    'Vietnamese and Japanese night',
    'Set out the herbs and sauces and let everyone fix their own bowl.',
    ['Vietnam', 'Japan'],
    [/rice paper rolls|gyoza/i, /pho|noodle bowls/i, /soba/i, /mum’s chicken/i]
  ],
  hawker: [
    'Malaysian and Indonesian hawker stalls',
    'Give every dish its own “stall” around the kitchen.',
    ['Malaysia', 'Indonesia'],
    [/laksa/i, /nasi goreng/i, /mie goreng|hokkien/i, /satay/i]
  ],
  aussie: [
    'Aussie backyard barbecue',
    'Eat outside, even if it’s only on the steps.',
    ['Australia'],
    [
      /sausage rolls|party pies/i,
      /prawn/i,
      /barramundi|parmigiana|rissoles|roast lamb/i,
      /potato bake/i,
      /pavlova|lamingtons|anzac/i
    ]
  ],
  diner: [
    'American diner night',
    'Breakfast and pie on the same table, any time of day.',
    ['United States'],
    [/pancakes/i, /meatloaf|pot pie$/i, /mac and cheese/i, /chili/i, /cream pie|apple pie|cherry|pecan/i]
  ],
  southern: [
    'American potluck supper',
    'Everyone brings a dish with a lid and a name taped on it.',
    ['United States'],
    [
      /7-layer|spinach artichoke|jalapeño/i,
      /corn casserole|green bean|sweet potato|scalloped/i,
      /cornbread/i,
      /meatloaf|cajun|chili/i,
      /cobbler|crisp|shortcake/i
    ]
  ],

  /* Cooking themes */
  makedumplings: [
    'Dumpling-folding party',
    'Make the fillings ahead. Fold together, and count them out loud.',
    0,
    [/jiaozi|potstickers/i, /pierogi with/i, /^momo/i, /gnocchi/i]
  ],
  buildown: [
    'Build-your-own wraps',
    'Put out bowls of fillings and let everybody roll their own.',
    0,
    [/tortillas/i, /tacos/i, /rice paper/i, /lettuce wraps/i, /gyros/i]
  ],
  noodles: [
    'Noodle night',
    'Long noodles mean long life, so no cutting them.',
    0,
    [
      /pad thai|drunken|pad see/i,
      /lo mein|dan dan|chow mein|longevity/i,
      /soba|japchae/i,
      /mie goreng|hokkien/i,
      /spaghetti|norma/i
    ]
  ],
  curries: [
    'Curry around the world',
    'One pot from each country, and one big bowl of rice.',
    0,
    [
      /tikka|korma|butter chicken|\brogan/i,
      /thai green|panang|massaman/i,
      /kuku paka|bunny/i,
      /afghan|brazilian/i,
      /satay curry/i
    ]
  ],
  grill: [
    'Grill and skewer night',
    'Grown-ups take the grill. Kids can set up the sauces.',
    0,
    [/suya/i, /peri-peri|jerk/i, /tawook|joojeh/i, /kofta|galbi/i, /salad/i]
  ],
  soupswap: [
    'Soup swap',
    'Everybody makes one big pot, then takes home jars of the others.',
    0,
    ['soups', 'soups', 'soups', 'soups', /soda bread|crusty/i]
  ],
  comfort: [
    'Comfort food night',
    'Pajamas welcome.',
    0,
    [/mac and cheese/i, /shepherd|cottage pie/i, /lasagna$/i, /pot pie/i, /rice pudding|bread and butter/i]
  ],
  meatless: [
    'Meatless Monday',
    'Check sauces and stock for meat or fish if you have vegetarians coming.',
    0,
    [
      /falafel|hummus|baba/i,
      /^dal$|chana|quick chickpea|afghan/i,
      /koshari|mujadara/i,
      /black bean enchiladas|vegetarian enchilada|eggplant parmesan/i,
      /paneer|tofu/i
    ]
  ],
  seafood: [
    'Seafood night',
    'Buy it the day you cook it, and keep it cold until then.',
    0,
    [
      /ceviche|saganaki|garlic prawns/i,
      /paella|thieboudienne/i,
      /moqueca|goan/i,
      /barramundi|fish pie/i,
      /chowder/i
    ]
  ],
  spicy: [
    'Bring the heat',
    'Keep yogurt, rice and milk close by for anyone who overdoes it.',
    0,
    [
      /buffalo|jalapeño|harissa/i,
      /vindaloo|doro wat/i,
      /tom yum|laksa/i,
      /peri-peri|jerk/i,
      /kimchi|spicy wontons/i
    ]
  ],
  breakfastdinner: [
    'Breakfast for dinner',
    'Pancakes after dark taste better. Nobody knows why.',
    0,
    [
      /scratch pancakes|syrniki|pikelets/i,
      /shakshuka|turkish eggs/i,
      /chilaquiles|breakfast tacos/i,
      /frittata|benedict/i,
      /cinnamon rolls|croissants|scones/i
    ]
  ],
  bakeoff: [
    'Family bake-off',
    'Give everyone the same amount of time, then taste with your eyes closed.',
    0,
    ['cakes', 'cookies', r => r.f === 'pies' && isSweet(r), /cinnamon rolls|banana bread|focaccia/i]
  ],
  bread: [
    'Bread-baking day',
    'One slow loaf, one quick loaf and something flat.',
    0,
    [
      /sourdough|crusty|yeast/i,
      /soda bread|cornbread|banana bread/i,
      /naan|chapati|pide|injera|flatbread$/i,
      /dinner rolls|cinnamon rolls|focaccia/i
    ]
  ],
  chocolate: [
    'Chocolate night',
    'Somebody has to do it.',
    0,
    [
      /chocolate fudge|flourless|black forest/i,
      /mousse|pudding pots|chocolate self/i,
      /chocolate chip|alfajores/i,
      /cream pie|chocolate tamales/i
    ]
  ],
  fruit: [
    'Fruit-picking weekend',
    'Cook whatever’s ripe, and freeze the rest.',
    0,
    [
      /berry cobbler|berry crisp/i,
      /peach (?:crisp|skillet)|clafoutis/i,
      /apple (?:pie|crisp|tart|cake)/i,
      /lemon (?:bundt|tart|poppy|delicious|bars)|orange cake/i
    ]
  ],
  movie: [
    'Movie night snacks',
    'Pick a film from the same country as the snacks.',
    0,
    [/dip/i, /wings|meatballs/i, /samosas|empanadas|sausage rolls/i, /poppers|falafel|tostones/i, 'cookies']
  ],
  game: [
    'Game day spread',
    'Everything should be easy to eat without looking away.',
    0,
    [/7-layer|buffalo|queso/i, /wings/i, /chili$/i, /poppers|sausage rolls/i, /brownie|cookies$|bars$/i]
  ],
  date: [
    'Date night for two',
    'Cook side by side. One person chops, one person stirs.',
    0,
    [
      /feta|ceviche|artichoke/i,
      /wellington|prawns|garlic noodles|gnocchi with/i,
      /mousse|panna cotta|tiramis/i
    ]
  ],
  littlehands: [
    'Cooking with little hands',
    'Pick jobs from the kids’ how-to guides, and leave the heat and knives to a grown-up.',
    0,
    [/three fillings/i, /decorate-together|sugar cookies/i, /coconut sweets/i, /lettuce wraps|tortillas/i]
  ],
  winter: [
    'Snowed-in supper',
    'Low and slow, with the windows steamed up.',
    0,
    [
      /goulash|cassoulet|beef soup/i,
      /leek and potato|pumpkin soup|borscht$/i,
      /soda bread|crusty/i,
      /sticky date|malva|bread and butter/i
    ]
  ],
  summer: [
    'Summer picnic',
    'Pack things that taste good cold, and keep them on ice.',
    0,
    [
      /salad/i,
      /rice paper|lettuce wraps/i,
      /hummus|tzatziki|feta dip/i,
      /okroshka|frittata/i,
      /lemon bars|berry tart|strawberry/i
    ]
  ],
  holiday: [
    'Holidays around the world',
    'Ask everyone to bring the dish their holidays can’t happen without.',
    0,
    [
      /bûche|risalamande|christmas fruit/i,
      /ma’amoul|ladoo/i,
      /pan de muerto|paska/i,
      /tamales$|longevity/i,
      /pumpkin pie|roast lamb/i
    ]
  ],
  onepot: [
    'One-pot, no-fuss night',
    'Fewer dishes, more talking.',
    0,
    [/one-p[oa][tn]/i, /chili$|minestrone/i, /shakshuka/i, /curry/i]
  ],
  leftovers: [
    'Clean-out-the-fridge night',
    'These all welcome odds and ends. Smell and check everything first.',
    0,
    [
      /fried rice/i,
      /frittata, your way|omelette/i,
      /minestrone|vegetable beef/i,
      /bread and butter pudding|strata/i
    ]
  ]
};

/* Which of those are about a cuisine. The rest are ways to cook. */
const byCuisine = k => !!NIGHTS[k][2];

/* Picks one dish for each part of a night, without repeats, and from new countries when it can. */
const nightMenu = k => {
  const [, , where, slots] = NIGHTS[k],
    pool = where ? R.filter(r => r.cs.some(c => where.includes(c))) : R,
    out = [],
    lands = new Set();
  for (const q of slots) {
    const l = mixUp(
        pool.filter(
          r =>
            !out.includes(r) &&
            (typeof q === 'string'
              ? q.split(',').includes(r.f)
              : typeof q === 'function'
                ? q(r)
                : q.test(r.t))
        )
      ),
      r = (!where && l.find(y => y.cs[0] && !lands.has(y.cs[0]))) || l[0];
    if (!r) continue;
    out.push(r);
    lands.add(r.cs[0]);
  }
  return out;
};

/* A line or two about the theme they chose. */
const ideaTip = v => (NIGHTS[v] ? NIGHTS[v][1] : '');

/* Table questions, for any dish and for certain kinds. */
const QUESTIONS = {
  any: [
    'Who taught you to make this?',
    'What was their kitchen like?',
    'What does your family always argue about?',
    'What do you eat it with that nobody else does?',
    'What would you add if no one was watching?',
    'When does your family make this?',
    'What does the kitchen smell like when it’s almost ready?',
    'Which part of the recipe did nobody write down?',
    'What’s the biggest mistake you ever made with it?',
    'What did you think of this dish when you were little?',
    'Where would you find the best one in the world?',
    'What’s a dish from another table here that reminds you of home?',
    'Who do you wish could taste this tonight?',
    'What does this dish get called in your family?',
    'What music should be playing while we eat it?'
  ],
  dumplings: ['How do you fold yours?', 'Who’s the fastest folder in your family?'],
  wraps: ['Who gets which job when you make a big batch?', 'What’s the strangest filling you’ve tried?'],
  rice: ['Do you fight over the crispy bottom?', 'How do you know when the rice is done?'],
  soups: ['Is this the soup you make when somebody’s sick?', 'What goes in the pot last?'],
  bread: ['Who gets the end piece?', 'What do you dip it in?'],
  sweets: ['Which holiday tastes like this?', 'Who always sneaks a piece early?'],
  cakes: ['Whose birthday does this cake belong to?'],
  cookies: ['Do you bite the edge first, or the middle?'],
  pies: ['Did you make the crust, honestly?']
};

/* A dish’s name, kind and home. */
const dishOf = d => {
  const k = String(d.k || ''),
    id = k.slice(2);
  if (k.startsWith('x:')) return { t: d.t, f: FOOD[d.f] ? d.f : 'mains', w: d.w || '' };
  if (k.startsWith('f:')) {
    const x = famBy(id);
    return x && { t: x.t, f: x.k, w: (x.cs || [])[0] || x.w || '', h: '#family-' + famId(x) };
  }
  if (k.startsWith('c:')) {
    const c = st().cards[id];
    return c && { t: c.t, f: FOOD[c.k] ? c.k : 'mains', w: c.w || '', h: '#card-' + id };
  }
  const r = rec(id);
  return r && { t: r.t, f: r.f, w: r.w || '', h: '#recipe-' + r.id };
};

/* Is it a dessert? Some pies aren’t. */
const isSweet = r => fileUnder(r.t, r.f).startsWith('desserts');

/* Which part of the meal a dish belongs to. */
const courseOf = x => (x.f === 'pies' && !isSweet(x) ? 'main' : (PORTION[x.f] || PORTION.mains)[3]);

/* The menu, leaving out anything that’s been deleted. */
const cnDishes = () => cn.d.map((d, n) => ({ d, n, x: dishOf(d) })).filter(y => y.x);

/* How much of a dish to make. When there are several mains, everyone takes a little of each. */
const howMuch = x => {
  const [a, one, many, , cut, whole] = PORTION[x.f] || PORTION.mains,
    course = courseOf(x),
    same = cnDishes().filter(y => courseOf(y.x) === course).length || 1,
    share = same === 1 ? 1 : 1.3 / same,
    n = Math.max(1, Math.ceil(a * share * cn.g * cn.h - 0.01)),
    w = whole && Math.ceil(n / cut);
  return `${n} ${n === 1 ? one : many}${whole ? `, about ${w} ${whole}${w > 1 ? 's' : ''}` : ''}`;
};

/* Is this dish from that place? “@” means a whole region. */
const fromPlace = (cs, p) =>
  !p || (p[0] === '@' ? cs.some(c => (WORLD[p.slice(1)] || []).includes(c)) : cs.includes(p));

/* Dishes that match the place, kind and meal chosen. */
const cnFound = () => {
  const has = new Set(cn.d.map(d => d.k)),
    ok = (cs, f, m) =>
      fromPlace(cs, cn.place) && (!cn.food || f.includes(cn.food)) && (!cn.meal || m.includes(cn.meal));
  return [
    ...from('f')
      .filter(x => ok(x.cs || [], famFoods(x), x.m || []))
      .map(x => ({ k: 'f:' + famId(x), t: x.t, w: (x.cs || [])[0] || '', g: 'Family recipes' })),
    ...Object.values(st().cards)
      .filter(c => !cn.place && !cn.meal && (!cn.food || c.k === cn.food))
      .map(c => ({ k: 'c:' + c.id, t: c.t, w: c.w || '', g: 'From my cookbook' })),
    ...R.filter(r => ok(r.cs, [r.f], r.m)).map(r => ({
      k: 'r:' + r.id,
      t: r.t,
      w: r.w || '',
      g: FOOD[r.f][0]
    }))
  ].filter(x => !has.has(x.k));
};

/* Mixes up a list. */
const mixUp = a => {
  a = [...a];
  for (let n = a.length - 1; n > 0; n--) {
    const m = Math.floor(Math.random() * (n + 1));
    [a[n], a[m]] = [a[m], a[n]];
  }
  return a;
};

/* Picks dishes that don’t repeat a country, or a kind of food. */
const spreadOut = (list, by, n) => {
  const seenK = new Set(),
    out = [];
  for (const r of mixUp(list)) {
    const k = by(r);
    if (!k || seenK.has(k)) continue;
    seenK.add(k);
    out.push(r);
    if (out.length === n) break;
  }
  return out;
};

/* Fills the menu from an idea. The old menu is kept, in case they want it back. */
const cnFill = v => {
  const land = r => r.cs[0],
    kinds = (...f) => R.filter(r => f.includes(r.f));
  let a = [],
    name = '';
  if (v.startsWith('same:') && FOOD[v.slice(5)]) {
    name = FOOD[v.slice(5)][0] + ' from everywhere';
    a = spreadOut(kinds(v.slice(5)), land, 4);
  } else if (v.startsWith('trip:') && cuisine(v.slice(5))) {
    const c = v.slice(5);
    name = 'A night in ' + c;
    a = spreadOut(inC(c), r => r.f, 4);
    /* Short on recipes from there? Neighbors from the same region fill the gaps. */
    if (a.length < 4) {
      const had = new Set(a.map(r => r.f)),
        near = R.filter(
          r => r.cs[0] && !r.cs.includes(c) && cuisine(r.cs[0]) === cuisine(c) && !had.has(r.f)
        ),
        extra = spreadOut(near, r => r.f, 4 - a.length);
      if (extra.length) name += ' and nearby';
      a.push(...extra);
    }
  } else if (v === 'world') {
    name = IDEAS.world;
    const used = new Set();
    for (const f of [
      ['apps'],
      ['soups', 'dumplings'],
      ['mains', 'dinners', 'rice'],
      ['bread', 'wraps'],
      ['sweets', 'cakes', 'pies', 'cookies']
    ]) {
      const r = mixUp(kinds(...f)).find(y => land(y) && !used.has(cuisine(land(y))));
      if (r) {
        used.add(cuisine(land(r)));
        a.push(r);
      }
    }
  } else if (NIGHTS[v]) {
    name = NIGHTS[v][0];
    a = nightMenu(v);
  } else if (v.startsWith('area:') && WORLD[v.slice(5)]) {
    const g = v.slice(5);
    name = `${g} night`;
    a = spreadOut(
      R.filter(r => r.cs[0] && cuisine(r.cs[0]) === g),
      land,
      5
    );
    if (a.length < 4)
      a = spreadOut(
        R.filter(r => cuisine(r.cs[0]) === g),
        r => r.f,
        5
      );
  } else if (IDEAS[v]) {
    name = IDEAS[v];
    a =
      v === 'cozy'
        ? [...spreadOut(kinds('soups'), land, 3), ...spreadOut(kinds('bread'), land, 2)]
        : spreadOut(
            v === 'sweet'
              ? R.filter(isSweet)
              : v === 'street'
                ? kinds('apps', 'wraps', 'dumplings')
                : R.filter(r => r.m.includes('breakfast')),
            land,
            5
          );
  }
  if (!a.length) return;
  cn.old = cn.d;
  cn.oldN = cn.n;
  cn.d = a.map(r => ({ k: 'r:' + r.id, who: '' }));
  cn.n = name;
  cnSave();
};

/* A menu of choices. */
const opts = (a, v) =>
  a.map(([k, n]) => `<option value="${esc(k)}" ${k === v ? 'selected' : ''}>${esc(n)}</option>`).join('');

/* Every place, grouped by region. */
const placeOpts = (v, pre = '') =>
  Object.entries(WORLD)
    .map(
      ([g, c]) =>
        `<optgroup label="${g}">${pre ? '' : opts([['@' + g, 'Anywhere ' + g]], v)}${opts(
          c.map(x => [pre + x, pre ? 'A night in ' + x : x]),
          v
        )}</optgroup>`
    )
    .join('');

/* The themed nights for the menu, in A to Z order. */
const nightOpts = c =>
  opts(
    Object.keys(NIGHTS)
      .filter(k => byCuisine(k) === c)
      .map(k => [k, NIGHTS[k][0]])
      .sort((a, b) => a[1].localeCompare(b[1])),
    cn.idea
  );

/* The dish dropdown and its buttons. */
const cnPicker = () => {
  const a = cnFound(),
    by = {};
  a.forEach(x => (by[x.g] ??= []).push(x));
  return a.length
    ? `<label>Choose a dish<select id="cnDish"><option value="">${a.length} ${a.length === 1 ? 'dish' : 'dishes'} to choose from</option>${Object.entries(
        by
      )
        .map(
          ([g, l]) =>
            `<optgroup label="${esc(g)}">${l
              .sort((x, y) => x.t.localeCompare(y.t))
              .map(x => `<option value="${esc(x.k)}">${esc(x.t)}${x.w ? ', ' + esc(x.w) : ''}</option>`)
              .join('')}</optgroup>`
        )
        .join(
          ''
        )}</select></label><div class="row"><button type="button" class="pri" data-cn="add">Add it to the table</button><button type="button" data-cn="lucky">Surprise me</button></div>`
    : `<p>Nothing matches all of that yet. Try a wider choice, or type in your own dish below.</p>`;
};

/* The menu, with who’s bringing what. */
const cnMenu = () => {
  const a = cnDishes();
  return a.length
    ? `<ul class="cnl">${a
        .map(
          ({ d, n, x }) =>
            `<li><div><b>${x.h ? `<a href="${x.h}">${esc(x.t)}</a>` : esc(x.t)}</b><span class="small">${esc([x.w, FOOD[x.f][0]].filter(Boolean).join(' · '))}</span></div><p class="cnq">Make ${howMuch(x)}</p><label><span class="sr">Who’s bringing ${esc(x.t)}?</span><input data-cnw="${n}" maxlength="40" value="${esc(d.who || '')}" placeholder="Who’s bringing it?"></label><button type="button" data-cn="del" data-v="${n}" aria-label="Take ${esc(x.t)} off the table">Remove</button></li>`
        )
        .join(
          ''
        )}</ul><p class="small">These are friendly guesses for ${cn.g} ${cn.g === 1 ? 'person' : 'people'}, with everyone trying a bit of everything. Check what each recipe makes before you shop.</p>`
    : `<div class="card mint"><h3>The table’s empty</h3><p>Pick a theme above, or add dishes one at a time.</p></div>`;
};

/* Recipe photos that match the choices above, from as many countries as possible. */
const cnSee = () => {
  const a = R.filter(
      r => fromPlace(r.cs, cn.place) && (!cn.food || r.f === cn.food) && (!cn.meal || r.m.includes(cn.meal))
    ),
    n = {},
    turn = a
      .map(r => [(n[r.cs[0] || '?'] = (n[r.cs[0] || '?'] || 0) + 1), r])
      .sort((x, y) => x[0] - y[0])
      .map(x => x[1]),
    at = ((cn.see || 0) * 8) % Math.max(1, turn.length),
    what = [cn.place.replace('@', ''), cn.food && FOOD[cn.food][0], cn.meal && MEAL[cn.meal][0]].filter(
      Boolean
    );
  return turn.length
    ? `<div class="row" style="justify-content:space-between"><h2>${what.length ? 'Explore: ' + what.join(', ') : 'Explore dishes from everywhere'}</h2>${turn.length > 8 ? '<button type="button" data-cn="see">Show me others</button>' : ''}</div><div class="cards grid sk" style="margin-top:14px">${turn
        .slice(at, at + 8)
        .map(card)
        .join('')}</div>`
    : '';
};

/* Five questions that suit tonight’s dishes. */
const cnAsk = () => {
  const own = [...new Set(cnDishes().map(y => y.x.f))].flatMap(f => QUESTIONS[f] || []),
    A = QUESTIONS.any,
    pick = (l, n) => Array.from({ length: Math.min(n, l.length) }, (_, i) => l[(cn.q * n + i) % l.length]);
  const a = pick(own, 2);
  return `<ul class="plainl">${[...pick(A, 5 - a.length), ...a].map(q => `<li>${q}</li>`).join('')}</ul>`;
};

/* The whole plan as a message to send. */
const cnText = () =>
  `${cn.n || 'Culture Night'}\nFor ${cn.g} ${cn.g === 1 ? 'person' : 'people'}\n\n${cnDishes()
    .map(
      ({ d, x }) =>
        `• ${x.t}${x.w ? ` (${x.w})` : ''}: ${howMuch(x)}${d.who ? `, from ${d.who}` : ', who wants this one?'}${x.h?.startsWith('#recipe') ? `\n  ${APP}${x.h}` : ''}`
    )
    .join('\n')}\n\nBring your dish and the story behind it. Tell us about any food allergies, too.`;

/* More pages, added to V from 06-pages.js. */
Object.assign(V, {
  /* ---- Culture Night (#same) ---- */
  same() {
    return `<div class="w sec"><h1>Culture Night</h1><p>Every family has a dish that says where they’re from. Invite a few friends, have everyone bring theirs, and let the table do the talking. Pick one food made many ways, one country, or a little of everything.</p>
<section class="card g" style="margin-top:22px"><h2>Start with an idea</h2><div class="cnf"><label>Theme<select id="cnIdea"><option value="">Choose a theme</option><optgroup label="Mix it up">${opts(
      Object.entries(IDEAS),
      cn.idea
    )}</optgroup><optgroup label="Themed cooking nights">${nightOpts(false)}</optgroup><optgroup label="Cuisine nights">${nightOpts(true)}</optgroup><optgroup label="By part of the world">${opts(
      Object.keys(WORLD)
        .filter(g => WORLD[g].length > 1)
        .map(g => ['area:' + g, g + ' night']),
      cn.idea
    )}</optgroup><optgroup label="One food, many countries">${opts(
      Object.entries(FOOD)
        .filter(([f]) => new Set(R.filter(r => r.f === f && r.cs[0]).map(r => r.cs[0])).size > 2)
        .map(([f, v]) => ['same:' + f, v[0] + ' from everywhere']),
      cn.idea
    )}</optgroup>${placeOpts(cn.idea, 'trip:')}</select></label><div class="row"><button type="button" class="pri" data-cn="fill">Fill my table</button><button type="button" data-cn="back" ${cn.old ? '' : 'hidden'}>Put my old menu back</button></div></div><p id="cnTip" class="cntip" role="status">${esc(ideaTip(cn.idea))}</p><p class="small">Tap it again for different dishes. This replaces the menu below, and you can put your old one back.</p></section>
<div class="g two" style="margin-top:20px;align-items:start"><section class="card g"><h2>Add a dish</h2><div class="cnf"><label>Where’s it from?<select data-cnf="place"><option value="">Anywhere in the world</option>${placeOpts(cn.place)}</select></label><label>What kind of food?<select data-cnf="food"><option value="">Any kind</option>${opts(
      Object.entries(FOOD).map(([k, v]) => [k, v[0]]),
      cn.food
    )}</select></label><label>For which meal?<select data-cnf="meal"><option value="">Any meal</option>${opts(
      Object.entries(MEAL).map(([k, v]) => [k, v[0]]),
      cn.meal
    )}</select></label></div><div id="cnPick" class="g">${cnPicker()}</div><details><summary><b>Making something that isn’t listed?</b></summary><form id="cnOwn" class="g" style="margin-top:12px"><label>What’s the dish?<input name="t" required maxlength="70" placeholder="Auntie’s pancit"></label><label>What kind of food?<select name="f">${opts(
      Object.entries(FOOD).map(([k, v]) => [k, v[0]]),
      'mains'
    )}</select></label><label>Where’s it from?<input name="w" maxlength="40" placeholder="The Philippines"></label><button>Add my dish</button></form></details></section>
<section class="card mint g"><h2>Stories to pass around</h2><div id="cnAsk">${cnAsk()}</div><div class="row"><button type="button" data-cn="ask">Different questions</button></div></section></div>
<section class="card g" style="margin-top:20px"><h2>Tonight’s table</h2><div class="cnf"><label>What are you calling it?<input id="cnName" maxlength="60" value="${esc(cn.n)}" placeholder="Our Culture Night"></label><label>How many are coming?<input id="gn" type="number" min="1" max="200" value="${cn.g}"></label><label>How hungry?<select id="cnHun">${opts(
      [
        ['0.75', 'Just a taste of each'],
        ['1', 'A regular dinner'],
        ['1.3', 'Very hungry']
      ],
      String(cn.h)
    )}</select></label></div><div id="cnMenu">${cnMenu()}</div><div class="row"><button type="button" class="man" data-cn="copy">Copy the plan to send</button><button type="button" data-cn="clear">Clear the table</button></div></section>
<section id="cnSee" style="margin-top:40px">${cnSee()}</section>
<section class="kid" style="margin-top:20px"><h2>Tasting bingo</h2><p>Tap a square when you’ve done it. Three in a row wins the last bite.</p><div class="bingo">${['I tried a new dish', 'I tried two countries', 'I asked for a story', 'I liked a surprise', 'I said thank you in a new language', 'I found it on a map', 'I helped set the table', 'I guessed an ingredient', 'I’d eat it again'].map(t => `<button aria-pressed="false" data-bingo>${t}</button>`).join('')}</div><p id="bingoMsg" role="status" style="font-weight:700;margin-top:10px"></p></section></div>`;
  }
});

/* Redraws the parts that change, so nobody loses what they’re typing. */
const cnDraw = () => {
  cnSave();
  if (cur !== 'same') return;
  $('#cnMenu').innerHTML = cnMenu();
  $('#cnPick').innerHTML = cnPicker();
  $('#cnAsk').innerHTML = cnAsk();
  $('#cnName').value = cn.n;
  $('[data-cn=back]').hidden = !cn.old;
};

/* Culture Night’s buttons. */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-cn]');
  if (!b) return;
  const a = b.dataset.cn,
    add = k => cn.d.length < 20 && cn.d.push({ k, who: '' });
  if (a === 'fill') {
    const v = $('#cnIdea').value;
    if (!v) return $('#cnIdea').focus();
    cn.idea = v;
    cnFill(v);
  } else if (a === 'back') {
    cn.d = cn.old || cn.d;
    cn.n = cn.oldN || '';
    delete cn.old;
    delete cn.oldN;
  } else if (a === 'add') {
    const v = $('#cnDish').value;
    if (!v) return $('#cnDish').focus();
    add(v);
  } else if (a === 'lucky') {
    const l = cnFound();
    if (l.length) add(l[Math.floor(Math.random() * l.length)].k);
  } else if (a === 'del') cn.d.splice(+b.dataset.v, 1);
  else if (a === 'clear') {
    if (!cn.d.length) return;
    cn.old = cn.d;
    cn.oldN = cn.n;
    cn.d = [];
    cn.n = '';
  } else if (a === 'see') {
    cn.see = (cn.see || 0) + 1;
    $('#cnSee').innerHTML = cnSee();
    return cnSave();
  } else if (a === 'ask') cn.q++;
  else if (a === 'copy') return clipTo(b, cnText());
  cnDraw();
});

/* Culture Night’s dropdowns. */
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.cnf) {
    cn[t.dataset.cnf] = t.value;
    cn.see = 0;
    $('#cnSee').innerHTML = cnSee();
    cnSave();
    $('#cnPick').innerHTML = cnPicker();
  } else if (t.id === 'cnIdea') $('#cnTip').textContent = ideaTip(t.value);
  else if (t.id === 'cnHun') {
    cn.h = +t.value || 1;
    cnSave();
    $('#cnMenu').innerHTML = cnMenu();
  }
});

/* Typing names and numbers. */
document.addEventListener('input', e => {
  const t = e.target;
  if (cur !== 'same') return;
  if (t.dataset.cnw !== undefined && cn.d[+t.dataset.cnw]) cn.d[+t.dataset.cnw].who = t.value;
  else if (t.id === 'cnName') cn.n = t.value;
  else if (t.id === 'gn') {
    cn.g = Math.min(200, Math.max(1, Math.round(+t.value) || 1));
    $('#cnMenu').innerHTML = cnMenu();
  } else return;
  cnSave();
});

/* Adding a dish that isn’t on KinCooks. */
document.addEventListener('submit', e => {
  const f = e.target;
  if (f.id !== 'cnOwn') return;
  e.preventDefault();
  const v = Object.fromEntries(new FormData(f));
  if (!v.t.trim() || cn.d.length >= 20) return;
  cn.d.push({ k: 'x:' + nid(), t: clip(v.t, 70), f: v.f, w: clip(v.w, 40), who: '' });
  f.reset();
  cnDraw();
});
