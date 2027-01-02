/* ============================================================================
   KINCOOKS  |  WHAT CAN WE EAT?
   Dietary needs, used by the Restrictions Manager page and by Fridge Assistant.
   ============================================================================
   In this file:
     DIET      The needs in the dropdown: [name, what to keep out, other words for it].
     HAS       What’s in each ingredient: wheat, milk, egg and so on.
     SUB       Easy trades. Soy sauce has wheat, so gluten-free cooks use tamari.
     HID       Ingredients that Fridge Assistant doesn’t list, like flour and wine.
     FREE      Recipes whose cooks say they’re vegan, vegetarian or gluten-free.
     dn        The needs you picked. They stay on this device and are never sent anywhere.
     fits      Does a recipe fit? Says what to trade, or returns nothing.
     other     Reads what you typed under Other.
     dietBox   The dropdown, the Other box and the chips.
     smart     Asks the AI to sort recipes by what sounds good. It never decides what’s safe.
     mix       Picks recipes from as many cultures as it can.
     V.diet    The page.

   When you add a recipe to 03-recipes.js, add it to USUAL in 30-fridge.js too. If it has wheat, soy, wine or
   anything else USUAL doesn’t list, add that to HID here.
   ============================================================================ */

/* The needs in the dropdown. */
const DIET = {
  gluten: ['Gluten-free', 'wheat', 'gluten,wheat,celiac,coeliac,coeliacs,celiacs'],
  dairy: ['Dairy-free', 'milk', 'dairy,lactose,lactose intolerant,milk'],
  egg: ['Egg-free', 'egg', 'egg,eggs'],
  nuts: ['Nut-free (tree nuts and peanuts)', 'nut peanut', 'nut,nuts,all nuts'],
  treenut: ['Tree nut-free', 'nut', 'tree nut,tree nuts'],
  peanut: ['Peanut-free', 'peanut', 'peanut,peanuts'],
  soy: ['Soy-free', 'soy', 'soy,soya,soybeans'],
  fish: ['Fish-free', 'fish', 'fish'],
  shellfish: ['Shellfish-free', 'shellfish', 'shellfish,crustaceans,molluscs'],
  sesame: ['Sesame-free', 'sesame', 'sesame,tahini'],
  veg: ['Vegetarian', 'meat fish shellfish', 'vegetarian,veggie,meat,meatless'],
  vegan: ['Vegan', 'meat fish shellfish milk egg honey', 'vegan,plant based,plant-based'],
  pesc: ['Pescatarian', 'meat', 'pescatarian,pescetarian'],
  pork: ['No pork', 'pork', 'pork'],
  beef: ['No beef', 'beef', 'beef,red meat'],
  halal: ['Halal-friendly', 'pork alcohol gelatin', 'halal'],
  kosher: ['Kosher-style', 'pork shellfish gelatin', 'kosher'],
  alcohol: ['No alcohol', 'alcohol', 'alcohol,wine'],
  night: ['No nightshades', 'night', 'nightshade,nightshades'],
  corn: ['Corn-free', 'corn', 'corn,maize'],
  lowcarb: ['Lower carb', 'carb', 'low carb,lower carb,keto,low-carb,carbs']
};

/* What’s in each ingredient. */
const HAS = {};
for (const [tags, names] of Object.entries({
  meat: 'chicken|chicken wings|ground chicken|turkey|ground turkey|lamb|ground lamb|broth',
  'meat beef': 'beef|ground beef|short ribs',
  'meat pork': 'pork|ground pork|chorizo|bacon|ham|lard',
  'meat pork wheat': 'sausage',
  'meat gelatin': 'gelatin|marshmallows',
  fish: 'fish|salmon|smoked salmon|smoked fish|tuna|anchovies|fish sauce',
  'fish wheat soy': 'Worcestershire sauce',
  'fish shellfish': 'kimchi',
  'fish shellfish night': 'curry paste',
  shellfish: 'shrimp|crab|mussels|clams|oysters|dried shrimp',
  'shellfish wheat soy': 'oyster sauce',
  egg: 'eggs|mayonnaise',
  milk: 'milk|butter|cheese|cheddar|mozzarella|parmesan|feta|ricotta|cottage cheese|cream cheese|brie|goat cheese|blue cheese|havarti|jarlsberg|gouda|halloumi|burrata|cream|sour cream|yogurt|buttermilk|mascarpone|paneer|farmer’s cheese|chocolate|white chocolate',
  'milk carb': 'condensed milk|evaporated milk|dulce de leche',
  honey: 'honey',
  nut: 'almonds|almond flour|pecans|walnuts|pistachios|cashews|macadamias|hazelnuts|pine nuts',
  'nut milk carb': 'hazelnut spread',
  peanut: 'peanuts|peanut butter',
  'soy wheat': 'soy sauce',
  soy: 'tofu',
  sesame: 'tahini|sesame oil|sesame seeds',
  alcohol: 'wine|cooking wine|rum|coffee liqueur|bourbon|brandy',
  night: 'tomato|bell pepper|chili|jalapeños|poblano peppers|eggplant|tomatillos|dried chiles|hot sauce',
  'night carb': 'potato',
  'carb corn': 'corn|cornmeal|masa harina|hominy|corn husks|cornstarch',
  'corn carb wheat': 'tortillas',
  carb: 'rice|black rice|sticky rice|glutinous rice flour|rice noodles|rice paper|glass noodles|sweet potato|plantain|black beans|kidney beans|white beans|refried beans|chickpeas|chickpea flour|lentils|black-eyed peas|fava beans|split peas|beans|banana|dates|raisins|dried fruit|dried apricots|prunes|dried cranberries|jam|maple syrup|molasses|lemonade|juice|apple juice|sprinkles',
  'carb wheat': 'wheat flour|bread|pasta|breadcrumbs|couscous|bulgur|semolina|pita|barley|crackers|graham crackers|sourdough starter|gnocchi|soba noodles|phyllo|spring roll wrappers|oats|golden syrup',
  'wheat carb egg': 'dumpling wrappers|ladyfingers|egg noodles',
  'carb wheat milk': 'puff pastry|pie crust|english muffins',
  'carb wheat milk egg': 'cookies',
  wheat: 'a little flour',
  '': 'onion|garlic|ginger|herbs|lemon|lime|scallions|shallot|celery|olives|orange|coconut|coconut milk|apple|yeast|pumpkin|cocoa|chia seeds|strawberries|blueberries|blackberries|raspberries|berries|rhubarb|cherries|peach|pineapple|mango|pear|plums|figs|cranberries|coffee|cabbage|carrot|mushrooms|spinach|kale|collard greens|zucchini|asparagus|fennel|lettuce|cucumber|radish|beet|sauerkraut|pickles|sorrel|egusi seeds|palm oil|molokhia leaves|dried limes|pomegranate molasses|lemongrass|bean sprouts|broccoli|cauliflower|bok choy|green beans|peas|leek|avocado|saffron|water chestnuts|artichokes|banana leaves|bamboo leaves|bamboo shoots|poppy seeds|teff flour|coconut oil|mustard'
}))
  for (const n of names.split('|')) HAS[n] = new Set(tags.split(' ').filter(Boolean));
HAS.fish.add('fish');
HAS['golden syrup'] = new Set(['carb']);

/* Easy trades: ingredient, what it’s standing in the way of, what to use, and what that has in it. */
const SUB = {
  'soy sauce': [
    ['wheat', 'tamari, and check it says gluten-free', 'soy'],
    ['soy', 'coconut aminos', '']
  ],
  broth: [['meat', 'vegetable broth', '']],
  'fish sauce': [['fish', 'a splash of lime and extra salt', '']],
  kimchi: [['fish shellfish', 'vegan kimchi', '']],
  'curry paste': [['fish shellfish', 'a curry paste made without shrimp', 'night']],
  'dried shrimp': [['shellfish', 'extra salt and garlic', '']],
  'oyster sauce': [['shellfish', 'mushroom sauce', 'soy wheat']],
  wine: [['alcohol', 'broth with a squeeze of lemon', 'meat']],
  'cooking wine': [['alcohol', 'a little broth or water', '']],
  rum: [['alcohol', 'vanilla', '']],
  brandy: [['alcohol', 'apple juice', 'carb']],
  bourbon: [['alcohol', 'apple juice', 'carb']],
  'coffee liqueur': [['alcohol', 'more coffee', '']],
  'sesame oil': [['sesame', 'another oil', '']],
  'sesame seeds': [['sesame', 'nothing, just leave them out', '']],
  tortillas: [
    ['wheat', 'corn tortillas', 'corn carb'],
    ['corn', 'flour tortillas', 'wheat carb']
  ],
  mayonnaise: [['egg', 'egg-free mayonnaise', '']],
  milk: [['milk', 'unsweetened plant milk that suits you', '']],
  butter: [['milk', 'dairy-free butter', '']],
  chocolate: [['milk', 'dairy-free dark chocolate', 'carb']],
  honey: [['honey', 'maple syrup', 'carb']],
  lard: [['pork meat', 'vegetable shortening', '']],
  bacon: [['pork', 'turkey bacon', 'meat']],
  ham: [['pork', 'smoked turkey', 'meat']],
  sausage: [
    ['pork', 'chicken or beef sausage', 'meat wheat'],
    ['wheat', 'a sausage marked gluten-free', 'meat pork']
  ],
  chorizo: [['pork', 'beef or turkey chorizo', 'meat']],
  'ground pork': [['pork', 'ground chicken', 'meat']],
  'ground beef': [['beef', 'ground turkey', 'meat']],
  'Worcestershire sauce': [['fish wheat soy', 'a dash of vinegar and salt', '']],
  'a little flour': [['wheat', 'cornstarch, half as much', 'corn']],
  breadcrumbs: [['wheat', 'gluten-free breadcrumbs', 'carb']],
  pasta: [['wheat', 'gluten-free pasta', 'carb']],
  bread: [['wheat', 'gluten-free bread', 'carb']],
  'egg noodles': [['wheat egg', 'rice noodles', 'carb']],
  'soba noodles': [['wheat', '100% buckwheat soba', 'carb']],
  oats: [['wheat', 'oats marked gluten-free', 'carb']],
  marshmallows: [['meat gelatin', 'vegan marshmallows', 'carb']]
};

/* What USUAL leaves out, by recipe name. */
const HID = Object.fromEntries(
  `Lemon delicious pudding,Self-saucing butterscotch pudding,Sticky date pudding,Chocolate self-saucing pudding,Zesty lemon bars,Strawberry cobbler,Blueberry cobbler,Cherry clafoutis,Apple crisp,Mixed berry crisp,Peach crisp,Strawberry rhubarb crisp,Puff puff,Mandazi,Malva pudding,Koeksisters,Syrniki cheese pancakes,Pikelets,Lemonade scones,Caramel slice,Buttermilk pancakes,Crispy Korean pancakes,Zucchini slice,Potato latkes,Fried oysters,Green bean casserole,Homemade green bean casserole,Corn casserole,Sweet potato casserole,Moussaka,Chicken Kyiv,Samosas,Baked piroshki,Flour tortillas,Crispy falafel,Chinese deep-fried oysters,Bunny chow,Injera|wheat flour
Scalloped potatoes,Creamy broccoli soup,Hungarian goulash,Tuna noodle casserole,Baked mac and cheese,Pastitsio,Fish pie,Chicken and leek pie,Queso dip,Curried sausages,Rissoles,Hot corn dip,Easy chicken enchiladas,Moroccan baked chicken with chickpeas|a little flour
Harira,Harira with lamb|a little flour;pasta;broth
Mushroom soup,Beef stroganoff|a little flour;wine;broth
Fish chowder,Roast lamb with gravy,Chicken pot pie,Chicken pot pie with biscuits|a little flour;broth;butter
Roast turkey|a little flour;broth
Cottage pie,Cottage pie with caramelized onions,Shepherd’s pie,Family meat pie|a little flour;broth;Worcestershire sauce
Aussie meat pie,Party pies|Worcestershire sauce;a little flour
Classic meatloaf,French onion dip|Worcestershire sauce
Vegetable beef soup,Old-fashioned vegetable beef soup,Classic beef chili|broth;Worcestershire sauce
Minestrone,Minestrone with kale,Pumpkin soup,Lentil soup,Best lentil soup,Leek and potato soup,Pea and ham soup,Classic tomato soup,Tortilla soup,Chicken tortilla soup,Borscht,Borscht with beef,Green borscht,Kapusnyak sauerkraut soup,Rassolnik pickle soup,Lasagna soup,Mujadara,Spanish rice,One-pot Mexican chicken and rice,One-pan Mexican chicken and rice,Portuguese chicken and rice,Party jollof for a crowd,Classic jollof rice,Ghana jollof rice,Jewelled rice pilaf,Middle Eastern rice,Lamb tagine,Beef tagine,Tunisian chicken with couscous,Holubtsi cabbage rolls,Cabbage rolls (gołąbki),Moussaka beef and rice pilaf,Yassa chicken,Pozole rojo|broth
Seafood paella,Cioppino seafood stew,Chicken cassoulet|broth;wine
Italian wedding soup|broth;breadcrumbs;parmesan
Shrimp saganaki,Lamb kleftiko,Creamy garlic prawns,French mushroom tart,Gambas al ajillo, Spanish garlic shrimp|wine
Tiramisù,Vegan tiramisu pudding cups|coffee liqueur
Beef Wellington|wine;wheat flour
Christmas fruit cake|brandy;almonds
Black Forest cake|brandy
Peach crisp,Strawberry rhubarb crisp,Mixed berry crisp,One-bowl snickerdoodles,Easy lemon cookies|almond flour
Mole poblano|broth;bread;sesame seeds
Bourbon chicken|bourbon;cornstarch
Egusi soup,Red red bean stew,Waakye rice and beans,Moin moin|dried shrimp
Thieboudienne|fish sauce
Butter chicken,Baked butter chicken,Chicken tikka masala|cashews
Creamy Cajun chicken pasta|broth;a little flour
Chicken satay curry|soy sauce;fish sauce
Jerk chicken and peach skewers,Peruvian chicken with green sauce,Bourbon chicken|soy sauce
Chicken lettuce wraps,Beef and broccoli stir-fry,Beef bulgogi|soy sauce;oyster sauce;sesame oil;cooking wine
Korean meatballs,Bulgogi chicken tacos,Beef bulgogi rice bowls|sesame oil;sesame seeds
Singapore noodles,Singapore chicken noodles|soy sauce;cooking wine
Tamales,Beef tamales,Pork tamales rojos,Tamales de rajas,Chicken tamales with green salsa,Black bean tamales,Sweet corn tamales,Tamales huastecos in banana leaves,Green chili chicken tamales,Pupusas with curtido|lard;broth
Sweet tamales,Chocolate tamales,Sweet pineapple tamales|milk
7-layer dip|lard
Olivier salad|ham
Ma’amoul|milk
Gingerbread men,The most wonderful gingerbread cookies,Healthier gingerbread cookies|wheat flour
Hazelnut-stuffed cookies|hazelnuts
Chicken Parmesan,Crispy eggplant Parmesan|wheat flour
Tofu shawarma bowls|tahini
Skordalia garlic dip|almonds
Tzatziki|lemon
Escalivada, Catalan roasted vegetables|garlic
Flatbreads of the world|wheat flour`
    .split('\n')
    .flatMap(l => {
      const [t, h] = l.split('|');
      /* Three names have a comma in them, so match against the real names. */
      let s = t;
      const out = [];
      for (const n of Object.keys(USUAL).sort((a, b) => b.length - a.length))
        if ((',' + s + ',').includes(',' + n + ',')) {
          out.push([n, h.split(';')]);
          s = (',' + s + ',').replace(',' + n + ',', ',').replace(/^,|,$/g, '');
        }
      return out;
    })
    .reduce((m, [n, h]) => m.set(n, [...(m.get(n) || []), ...h]), new Map())
);

/* The cook’s own words for it, from the recipe’s address. */
const FREE = id => [
  ...(/vegan/.test(id) ? ['meat', 'fish', 'shellfish', 'milk', 'egg', 'honey', 'gelatin'] : []),
  ...(/vegetarian/.test(id) ? ['meat', 'fish', 'shellfish', 'pork', 'beef'] : []),
  ...(/gluten-free|[-]gf$/.test(id) ? ['wheat'] : [])
];

/* A vegan cake doesn’t need eggs, so take out of USUAL whatever the cook left out. */
R.forEach(r => {
  const f = FREE(r.id).filter(t => t !== 'wheat'),
    t = r.t.replace(/&amp;/g, '&');
  if (f.length && USUAL[t])
    USUAL[t] = USUAL[t].map(a => a.filter(x => ![...(HAS[x.replace('!', '')] || [])].some(y => f.includes(y)))).filter(a => a.length);
});

/* Everything in a recipe, including what’s easy to miss. */
const NOFLOUR = new Set([
  'Whole orange cake',
  'Flourless chocolate torte',
  'Ricciarelli almond cookies',
  'Shanghai pork zongzi',
  'Ham sui gok',
  'Gluten-free crinkle cookies'
]);
const CARDTAGS = ['wheat', 'milk', 'egg', 'nut', 'peanut', 'soy', 'fish', 'shellfish', 'sesame', 'meat', 'pork', 'beef', 'honey', 'alcohol', 'gelatin', 'night', 'corn'],
  cardMemo = {};
for (const k of CARDTAGS) HAS['our card: ' + k] = new Set([k]);
/* What’s in our own recipe card, read from its ingredients. */
const CARDRE = {
  wheat: /wheat|ciabatta|challah|croissant|pretzel|panko|focaccia|(?<!oat |almond )\bflour|bread|baguette|brioche|\bbuns?\b|\brolls?\b|hoagie|toast|pasta|noodle|spaghetti|linguine|fettuccine|tagliatelle|rigatoni|penne|ziti|bucatini|macaroni|ditalini|lasagna|vermicelli|ramen|soba|shells$|pasta shells|gnocchi|cracker|graham|couscous|bulgur|semolina|barley|pastry|phyllo|crust|dough|wrapper|biscuit|muffin|wafer|ladyfinger|cookies|cornflakes|crisp rice cereal|matzo|naan|pita|tortilla|injera|croissant|oats?\b|panko|soy sauce|oyster sauce|hoisin|gochujang|miso|worcestershire|\bbeer\b|seafood boil|hot dogs|empanada rounds|crispy fried onions|french rolls/,
  milk: /milk|butter|cream|chee[sz]|\bbrie\b|havarti|jarlsberg|gouda|halloumi|burrata|fontina|provolone|emmental|gorgonzola|colby|\bjack\b|yogurt|ghee|feta|parmesan|ricotta|mozzarella|cheddar|gruyère|provolone|monterey|cotija|mascarpone|paneer|kefir|pecorino|chocolate|caramel sauce|dulce de leche|tzatziki|ranch|yogurt sauce|biscuits|brioche|pastry|crust/,
  egg: /\beggs?\b|mayonnaise|meringue|ladyfinger|custard|tartar sauce|rémoulade|ranch|egg noodle|lo mein|fresh ramen|hokkien|brioche|wrapper|ice cream/,
  nut: /almond|walnut|pecan|cashew|pistachio|hazelnut|macadamia|pine nuts|\bnuts\b|pesto|brazil nut/,
  peanut: /peanut/,
  soy: /soy sauce|tofu|miso|edamame|hoisin|oyster sauce|gochujang|teriyaki|kimchi|worcestershire/,
  fish: /\bfish\b|fish sauce|salmon|tuna|anchov|haddock|catfish|barramundi|dashi|worcestershire|kimchi|caesar/,
  shellfish: /shrimp|prawn|crab|lobster|clam|mussel|oyster|squid|crayfish|crawfish|kimchi|curry paste|laksa paste|seafood broth|sambal/,
  sesame: /sesame|tahini|za’atar|hummus/,
  meat: /chicken|beef|pork|lamb|goat(?! cheese|’s)|turkey|bacon|\bham\b|sausage|(?<!crab |lobster )meat(?!y)|(?<!vegetable )broth|gelatin|lard|chorizo|chouriço|steak|ribs|andouille|prosciutto|pancetta|hot dogs|rib roast|pepperoni|salami/,
  pork: /pork|bacon|\bham\b|lard|chorizo|chouriço|sausage|prosciutto|pancetta|andouille|hot dogs|carnitas|pepperoni|salami/,
  beef: /beef|steak|ribeye|sirloin|brisket|short ribs|flank|rib roast/,
  honey: /honey/,
  alcohol: /(?<!vinegar.*)\b(wine|beer|rum|brandy|bourbon|vodka|sherry|sake|marsala|ouzo)\b(?! vinegar)|liqueur|cooking wine|lager|kirsch/,
  gelatin: /gelatin|marshmallow/,
  night: /tomato|potato|pepper(?!corn)|chil[ie]|chiles|jalapeño|eggplant|aubergine|paprika|cayenne|salsa|ketchup|harissa|hot sauce|curry powder|tater|hash brown/,
  corn: /\bcorn|masa|polenta|hominy|grits|tostadas|tortilla chips/
};
const cardTags = r => {
  const c = cardFor(r);
  if (!c) return [];
  return (cardMemo[r.t] ??= CARDTAGS.filter(k => c.i.some(x => CARDRE[k].test(cardWords({ i: [x] })))));
};
/* Takes out names that only sound like an allergen, like peanut butter (milk) or rice noodles (wheat). */
const cardWords = c =>
  c.i
    .join('; ')
    .toLowerCase()
    .replace(/to roll\b|for rolling/g, ' ')
    .replace(/dairy-free [a-z ]+|plant milk|coconut (milk|cream|sugar)|butter lettuce|butternut|cream of tartar|buttery|oyster or mushroom sauce/g, ' ')
    .replace(/peanut butter/g, 'peanut')
    .replace(/(almond|oat|teff|rice|chickpea|gluten-free) flour( blend)?/g, '$1')
    .replace(/(rice|glass|potato glass) noodles|rice vermicelli|corn tortillas?|corn tostadas/g, m => (/corn/.test(m) ? 'corn' : 'rice'))
    .replace(/vegetable (broth|shortening)/g, ' ')
    .replace(/eggplants?/g, 'aubergine')
    .replace(/peppercorns?|cayenne hot sauce/g, 'chili')
    .replace(/black pepper|white pepper|sichuan pepper|salt and pepper|\bpepper$|tsp pepper|tbsp pepper/g, ' ')
    .replace(/wheat starch/g, 'wheat');
const inside = r => {
  const t = r.t.replace(/&amp;/g, '&'),
    h = [...(HID[t] || [])],
    sweet = (r.m || []).includes('dessert'),
    from = (...c) => !sweet && (r.cs || []).some(x => c.includes(x));
  if (['bread', 'cakes', 'cookies', 'pies', 'dumplings'].includes(r.f) && !NOFLOUR.has(t)) h.push('wheat flour');
  if (from('China', 'Japan', 'South Korea')) h.push('soy sauce', 'sesame oil');
  if (from('China', 'Japan')) h.push('cooking wine');
  if (from('Thailand', 'Vietnam')) h.push('fish sauce', 'soy sauce');
  if (from('Indonesia', 'Malaysia')) h.push('soy sauce', 'dried shrimp');
  /* Our recipe card counts too. If it uses something this list missed, the dish is left out for that need. */
  const known = new Set([...h, ...(USUAL[t] || []).flat()].flatMap(x => [...(HAS[x.replace('!', '')] || [])]));
  for (const k of cardTags(r)) if (!known.has(k)) h.push('our card: ' + k);
  return [...new Set(h)];
};

/* The needs you picked: d from the dropdown, o typed under Other. This device only. */
let dn = { d: [], o: [], ...load('diet', {}) };
dn.d = dn.d.filter(k => DIET[k]);
dn.o = dn.o.filter(x => x && x.t);
const dnSave = () => save('diet', dn),
  dnOn = () => dn.d.length + dn.o.length > 0;

/* Everything to keep out: kinds of food, and ingredients by name. */
const keepOut = () => {
  const names = dn.o.flatMap(x => x.n || []);
  return {
    tags: new Set(dn.d.flatMap(k => DIET[k][1].split(' '))),
    names: new Set(names.flatMap(n => [n, ...Object.keys(IS).filter(k => IS[k] === n)])),
    words: dn.o.filter(x => !(x.n || []).length).map(x => bare(x.t))
  };
};

/* Is one ingredient allowed? An ingredient we don’t know is never allowed. */
const may = (n, k) => HAS[n] && !k.names.has(n) && ![...HAS[n]].some(t => k.tags.has(t));

/* A trade that makes one ingredient work, or nothing. */
const trade = (n, k) => {
  if (!HAS[n] || k.names.has(n)) return null;
  const bad = [...HAS[n]].filter(t => k.tags.has(t));
  return (SUB[n] || []).find(
    ([why, , has]) => bad.every(t => why.split(' ').includes(t) || t === 'carb') && !has.split(' ').some(t => t && k.tags.has(t))
  );
};

/* Does a recipe fit? Gives back what it needs, with “tips” for any trades. */
const fits = r => {
  if (!dnOn()) return { need: r.need, tips: [] };
  const k = keepOut(),
    tips = [],
    free = FREE(r.id || '');
  if (free.length) k.tags = new Set([...k.tags].filter(t => !free.includes(t)));
  const name = bare(r.t);
  if (k.words.some(w => name.includes(w))) return null;
  for (const n of k.names) if (new RegExp(`\\b${bare(n).replace(/s$/, '')}`).test(name)) return null;
  const pickOne = alts => {
    const ok = alts.filter(a => may(a.replace('!', ''), k));
    if (ok.length) {
      const no = alts.filter(a => !ok.includes(a));
      if (no.length) tips.push(`Use ${ok[0].replace('!', '')}, not ${no.map(a => a.replace('!', '')).join(' or ')}.`);
      return ok;
    }
    for (const a of alts) {
      const s = trade(a.replace('!', ''), k);
      if (s) {
        tips.push(`Instead of ${a.replace('!', '')}, use ${s[1]}.`);
        return [a];
      }
    }
    return null;
  };
  const need = [];
  for (const alts of r.need) {
    const a = pickOne(alts);
    if (!a) return null;
    need.push(a);
  }
  const extra = inside(r);
  for (const x of extra) if (!need.some(a => a.includes(x)) && !pickOne([x])) return null;
  /* Kosher-style: no meat and milk together. */
  if (dn.d.includes('kosher')) {
    const all = [...need.map(a => a[0].replace('!', '')), ...extra];
    if (all.some(n => HAS[n]?.has('meat') && n !== 'broth') && all.some(n => HAS[n]?.has('milk'))) return null;
  }
  const one = [...new Set(tips)];
  return one.length > 3 ? null : { need, tips: one };
};

/* Recipes people typed in. We read every word, and leave it out if anything might not fit. */
const TYPED = {
  wheat: /flour|wheat|bread|pasta|noodle|cracker|couscous|barley|rye|malt|semolina|bulgur|tortilla|pastry|dough|soy sauce|oats?\b|biscuit|cookie/,
  milk: /milk|butter|cream|chees|yog|ghee|whey|feta|parmesan|ricotta|mozzarella|chocolate|custard/,
  egg: /\beggs?\b|mayo|meringue/,
  nut: /almond|walnut|pecan|cashew|pistachio|hazelnut|macadamia|\bnuts?\b|praline|marzipan|pesto|nutella/,
  peanut: /peanut|satay|\bnuts?\b/,
  soy: /soy|tofu|miso|tempeh|edamame|tamari/,
  fish: /fish|salmon|tuna|anchov|\bcod\b|worcestershire|sardine|caviar/,
  shellfish: /shrimp|prawn|crab|lobster|clam|mussel|oyster|scallop|squid|crayfish|shellfish/,
  sesame: /sesame|tahini|hummus|za.?atar|everything bagel/,
  meat: /chicken|beef|pork|lamb|turkey|duck|bacon|ham\b|sausage|meat|broth|stock|bouillon|gelatin|lard|veal|goat|chorizo|steak|ribs|brisket/,
  pork: /pork|bacon|ham\b|lard|chorizo|sausage|prosciutto|pancetta|pepperoni/,
  beef: /beef|steak|brisket|ribs|veal|meatball|ground meat/,
  honey: /honey/,
  alcohol: /wine|beer|rum\b|brandy|bourbon|whisk|vodka|sherry|liqueur|sake|mirin|vanilla extract/,
  gelatin: /gelatin|marshmallow|jell-?o/,
  night: /tomato|potato|pepper|chil[ie]|eggplant|aubergine|paprika|cayenne|salsa/,
  corn: /corn|masa|polenta|hominy|tortilla/,
  carb: /flour|sugar|rice|bread|pasta|noodle|potato|corn|bean|lentil|honey|syrup|oats?\b|tortilla/
};
const typedFits = text => {
  const s = bare(text),
    k = keepOut(),
    names = [...k.names].map(n => bare(n).replace(/s$/, ''));
  if (!s.trim()) return !dnOn();
  return (
    ![...k.tags].some(t => TYPED[t]?.test(s)) &&
    ![...names, ...k.words].some(n => s.includes(n)) &&
    !(dn.d.includes('kosher') && TYPED.meat.test(s) && TYPED.milk.test(s))
  );
};

/* How many letters apart two words are. Catches typos. */
const typos = (a, b) => {
  let p = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const c = [i];
    for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1]));
    p = c;
  }
  return p[b.length];
};

/* Reads what you typed under Other, one thing at a time. */
const other = text => {
  const said = [];
  for (const raw of String(text).split(/[,;\n]|\band\b|&/i)) {
    const w = bare(raw)
      .replace(/\b(i'?m|i am|we'?re|we are|allergic to|allergy to|allergies|allergy|intolerant|intolerance|sensitive to|can'?t (have|eat)|cannot (have|eat)|don'?t eat|free of|without|avoid|no|diet|disease)\b/g, ' ')
      .replace(/[\s-]*free\b/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (!w) continue;
    const word = [w, w.replace(/-/g, ' ')],
      close = l => l.find(x => w.length > 4 && x.length > 4 && typos(w, x) <= (w.length > 7 ? 2 : 1)),
      d =
        Object.keys(DIET).find(k => DIET[k][2].split(',').some(x => word.includes(x))) ||
        (w === 'seafood' ? 'seafood' : '');
    if (d === 'seafood') {
      for (const k of ['fish', 'shellfish']) if (!dn.d.includes(k)) dn.d.push(k);
      said.push('seafood: we’ll skip fish and shellfish');
    } else if (d) {
      if (!dn.d.includes(d)) dn.d.push(d);
      said.push(DIET[d][0]);
    } else {
      let n = frWords(w).got,
        t = raw.trim().slice(0, 40);
      if (!n.length && HAS[w]) n = [w];
      if (!n.length) {
        const dd = Object.keys(DIET).find(k => close(DIET[k][2].split(','))),
          f = !dd && close(FNAMES.filter(x => x[1]).map(x => x[0]));
        if (dd) {
          if (!dn.d.includes(dd)) dn.d.push(dd);
          said.push(DIET[dd][0]);
          continue;
        }
        if (f) {
          n = [FNAMES.find(x => x[0] === f)[1]];
          t = n[0];
        }
      }
      if (!dn.o.some(x => bare(x.t) === bare(t))) dn.o.push({ t, n });
      said.push(n.length ? `no ${t.replace(/^no /i, '')}` : `“${t}”`);
    }
  }
  return said;
};

/* The dropdown, the Other box and the chips. The same picks show on both pages. */
const dietChips = () =>
  dnOn()
    ? dn.d
        .map(
          k =>
            `<button data-dn="drop" data-v="${k}" aria-label="Take off ${DIET[k][0]}">${DIET[k][0]} <span aria-hidden="true">×</span></button>`
        )
        .join('') +
      dn.o
        .map(
          (x, i) =>
            `<button data-dn="dropo" data-v="${i}" aria-label="Take off ${esc(x.t)}">No ${esc(x.t.replace(/^no /i, ''))} <span aria-hidden="true">×</span></button>`
        )
        .join('') +
      '<button data-dn="clear" class="frx">Clear these</button>'
    : '<p class="small">None picked. Add as many as you need.</p>';
const dietWarn = () => {
  const lost = dn.o.filter(x => !(x.n || []).length).map(x => `“${esc(x.t)}”`),
    small = dn.o.filter(x => (x.n || []).some(n => SMALL.has(n))).map(x => esc(x.t.replace(/^no /i, '')));
  return `${lost.length ? `<p class="dwarn"><b>We can’t check for ${lost.join(' or ')}</b>. We only looked for it in the recipe names, so read each recipe before you cook.</p>` : ''}${small.length ? `<p class="dwarn"><b>Look twice for ${small.join(' and ')}.</b> It’s in so many dishes that our ingredient lists can miss it.</p>` : ''}${dn.d.includes('night') ? '<p class="dwarn">Paprika, cayenne and chili powder are nightshades too, and our lists don’t include spices.</p>' : ''}${dn.d.includes('halal') || dn.d.includes('kosher') ? `<p class="dwarn">Buy meat and packaged food that’s certified ${dn.d.includes('halal') ? 'halal' : 'kosher'}. We can only leave out ingredients that don’t fit.</p>` : ''}`;
};
const dietBox = () =>
  `<div class="dbox"><label for="dnPick">Dietary needs</label><select id="dnPick"><option value="">Add one…</option>${Object.entries(
    DIET
  )
    .map(([k, v]) => `<option value="${k}" ${dn.d.includes(k) ? 'disabled' : ''}>${v[0]}</option>`)
    .join(
      ''
    )}<option value="other">Other (type it in)</option></select><form id="dnForm" class="row nw" hidden><input name="q" maxlength="120" autocomplete="off" aria-label="Type another dietary need or food to avoid" placeholder="Kiwi, mushrooms, lactose…"><button class="pri">Add</button></form><p role="status" class="small" id="dnMsg"></p><div class="chips wrap" id="dnGot">${dietChips()}</div><div id="dnWarn">${dietWarn()}</div></div>`;

/* Draws the picks again, and the answers under them. */
const dnDraw = msg => {
  dnSave();
  if ($('#dnGot')) {
    $('#dnGot').innerHTML = dietChips();
    $('#dnWarn').innerHTML = dietWarn();
    $$('#dnPick option').forEach(o => (o.disabled = dn.d.includes(o.value)));
    $('#dnPick').value = '';
    $('#dnMsg').textContent = msg || '';
  }
  frOut();
  dtOut();
};

/* Asks the AI which recipes sound most like what you typed. Gives back {id: 0 to 1}, or nothing if it can’t. */
const smart = async q => {
  if (!dbOn() || !q.trim()) return null;
  try {
    const r = await dbCall('recipe-ideas', { q: q.trim().slice(0, 200) }, 12000);
    if (!r.ok || !r.scores) return null;
    const v = Object.values(r.scores),
      lo = Math.min(...v),
      hi = Math.max(...v);
    return hi > lo ? Object.fromEntries(Object.entries(r.scores).map(([k, x]) => [k, (x - lo) / (hi - lo)])) : null;
  } catch {
    return null;
  }
};

/* Picks n recipes, best first, from as many cultures and kinds of food as it can. */
const mix = (rows, n, spread = 3) => {
  const left = [...rows],
    out = [],
    seen = {},
    kind = {};
  while (left.length && out.length < n) {
    let best = 0,
      top = -Infinity;
    left.forEach((o, i) => {
      const c = o.cs?.[0] || '',
        s = o.score - (c ? (seen[c] || 0) * spread : 0.6 + (seen[''] || 0) * (spread / 2)) - (kind[o.f] || 0) * 0.5;
      if (s > top) {
        top = s;
        best = i;
      }
    });
    const [o] = left.splice(best, 1);
    seen[o.cs?.[0] || ''] = (seen[o.cs?.[0] || ''] || 0) + 1;
    kind[o.f] = (kind[o.f] || 0) + 1;
    out.push(o);
  }
  return out;
};

/* ---- The Restrictions Manager page (#diet) ---- */

/* Times of day, and the meals that suit them. */
const TIMES = {
  morning: ['Morning', ['breakfast']],
  midday: ['Midday', ['lunch']],
  afternoon: ['Afternoon snack', ['appetizers', 'dessert']],
  evening: ['Evening', ['dinner']],
  late: ['Late at night', ['appetizers', 'breakfast', 'dessert']]
};

/* Your answers on the page. */
let dt = { meal: '', time: '', country: '', culture: '', mood: '', ...load('dietpage', {}) },
  dtShow = 10,
  dtAi = null;
const dtSave = () => save('dietpage', dt);

/* A number from 0 to 1 that changes each day, so the ideas do too. */
const daily = id => {
  let h = dayNo();
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return (h % 1000) / 1000;
};

/* Every recipe that fits your answers. */
const dtRows = () => {
  const seen = new Set(),
    meals = dt.meal ? [dt.meal] : dt.time ? TIMES[dt.time][1] : null;
  return R.filter(r => {
    const t = r.t.replace(/&amp;/g, '&');
    return USUAL[t] && !seen.has(t) && seen.add(t);
  })
    .filter(
      r =>
        (!meals || r.m.some(m => meals.includes(m))) &&
        (!dt.country || r.cs.includes(dt.country)) &&
        (!dt.culture || r.cs.some(c => cuisine(c) === dt.culture))
    )
    .map(r => ({ r, o: fits({ ...r, need: USUAL[r.t.replace(/&amp;/g, '&')] }) }))
    .filter(x => x.o)
    .map(({ r, o }) => ({
      r,
      f: r.f,
      cs: r.cs,
      tips: o.tips,
      score:
        daily(r.id) +
        lift(r.id) -
        o.tips.length * 0.6 +
        (dt.meal && dt.time && r.m.some(m => TIMES[dt.time][1].includes(m)) ? 1 : 0) +
        (dtAi ? (dtAi[r.id] || 0) * 6 : 0)
    }));
};

/* One idea. */
const dtCard = ({ r, tips }) =>
  `<article class="rc frc"><a class="go" href="#recipe-${r.id}">${pic(r)}<div class="in"><h3>${r.t}</h3>${r.w ? `<p class="small">${r.w}</p>` : ''}</div></a><div class="frd">${tips.length ? `<p><b>To make it fit:</b></p>${tips.map(t => `<p>${t}</p>`).join('')}` : dnOn() ? '<p><b>No trades needed.</b></p>' : ''}${r.url ? `<p class="small">Recipe: <a href="${r.url}" target="_blank" rel="noopener">${r.by || r.who}</a></p>` : ''}<div class="row">${keepBtn('r:' + r.id)}</div></div></article>`;

/* Draws the ideas. */
const dtOut = () => {
  const b = $('#dtOut');
  if (!b) return;
  const all = dtRows(),
    l = mix(all, dtShow, dtAi ? 1.5 : 3),
    n = new Set(l.flatMap(x => x.cs.slice(0, 1))).size;
  b.innerHTML = all.length
    ? `<h2>${dtShow > 10 ? 'Your ideas' : l.length === 1 ? 'One idea' : `${l.length} ideas`}</h2><p role="status">${all.length} recipe${all.length === 1 ? ' fits' : 's fit'}.${n > 1 ? ` These come from ${n} countries.` : ''}${dtAi ? ' AI put the closest to what you typed first.' : ''}</p><div class="cards grid" style="margin-top:14px">${l.map(dtCard).join('')}</div>${all.length > l.length ? '<button data-dn="more" style="margin-top:18px">Show 10 more</button>' : ''}`
    : `<div class="card mint"><h3>Nothing fits all of that yet</h3><p>${dt.country || dt.culture ? 'Try another country or culture, or choose Anywhere.' : dt.meal || dt.time ? 'Try a different meal or time of day.' : 'Try taking off one of your picks, if it’s safe to.'} Know a dish that would fit? <a href="#box">Add it</a> for the next family.</p></div>`;
};

/* The page. */
V.diet = () => {
  setTimeout(dtOut);
  const op = (v, n, on) => `<option value="${esc(v)}" ${on ? 'selected' : ''}>${n}</option>`;
  return `<div class="w sec"><h1>Restrictions Manager</h1><p>Somebody’s gluten-free, somebody’s vegan and Dad can’t have nuts. Pick everything you need to work around, and we’ll find dishes the whole table can share.</p><section class="card mint" style="margin-top:20px">${dietBox()}<div class="g dgrid"><label>Meal<select data-dt="meal">${op('', 'Any meal', !dt.meal)}${Object.entries(
    MEAL
  )
    .map(([k, v]) => op(k, v[0], dt.meal === k))
    .join('')}</select></label><label>Time of day<select data-dt="time">${op('', 'Any time', !dt.time)}${Object.entries(
    TIMES
  )
    .map(([k, v]) => op(k, v[0], dt.time === k))
    .join('')}</select></label><label>Country<select data-dt="country" id="dtCountry">${dtCountries()}</select></label><label>Culture (optional)<select data-dt="culture">${op('', 'Any culture', !dt.culture)}${Object.keys(
    WORLD
  )
    .map(k => op(k, k, dt.culture === k))
    .join('')}</select></label></div><form id="dtForm" class="dmood"><label for="dtMood">What sounds good? (optional)</label><div class="row nw"><input id="dtMood" name="q" maxlength="160" autocomplete="off" value="${esc(dt.mood)}" placeholder="Something cozy and spicy for a cold night"><button class="pri">Find ideas</button></div><p role="status" class="small" id="dtMsg"></p></form></section><div id="dtOut" style="margin-top:34px"></div>${SAFE}</div>`;
};
const dtCountries = () =>
  `<option value="">Anywhere</option>${Object.entries(WORLD)
    .filter(([k]) => !dt.culture || k === dt.culture)
    .map(
      ([k, c]) =>
        `<optgroup label="${k}">${c.map(x => `<option ${x === dt.country ? 'selected' : ''}>${x}</option>`).join('')}</optgroup>`
    )
    .join('')}`;

/* The note at the bottom of both pages. */
const SAFE =
  '<p class="small dsafe"><b>Cooking for an allergy?</b> We sort by the ingredients each dish usually has. The recipe you open may use something different, and packaged foods can hide allergens or be made beside them. Read the whole recipe and every label before you cook. Your dietary picks stay on this device.</p>';

/* Picking, dropping and showing more. */
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'dnPick') {
    if (t.value === 'other') {
      $('#dnForm').hidden = false;
      $('#dnForm').q.focus();
      return;
    }
    if (t.value && !dn.d.includes(t.value)) {
      dn.d.push(t.value);
      dtShow = 10;
      dnDraw(`Added ${DIET[t.value][0]}.`);
    }
  } else if (t.dataset?.dt) {
    dt[t.dataset.dt] = t.value;
    if (t.dataset.dt === 'culture') {
      if (dt.country && dt.culture && cuisine(dt.country) !== dt.culture) dt.country = '';
      $('#dtCountry').innerHTML = dtCountries();
    }
    dtShow = 10;
    dtSave();
    dtOut();
  }
});
document.addEventListener('submit', async e => {
  const f = e.target;
  if (f.id === 'dnForm') {
    e.preventDefault();
    const said = other(f.q.value);
    f.q.value = '';
    dtShow = 10;
    dnDraw(said.length ? `Added ${said.join(', ')}.` : 'Type a food or a diet, like kiwi or celiac.');
    $('#dnForm').q.focus();
  } else if (f.id === 'dtForm') {
    e.preventDefault();
    dt.mood = f.q.value.trim();
    dtShow = 10;
    dtSave();
    const m = $('#dtMsg');
    dtAi = null;
    if (dt.mood) {
      m.textContent = 'Thinking it over…';
      dtAi = (await smart(dt.mood)) || near(dt.mood);
      if (!$('#dtMsg')) return;
      $('#dtMsg').textContent = '';
    }
    dtOut();
    $('#dtOut')?.scrollIntoView({ behavior: 'smooth' });
  }
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-dn]');
  if (!b) return;
  const { dn: a, v } = b.dataset;
  if (a === 'more') {
    const n = dtShow;
    dtShow += 10;
    dtOut();
    $$('#dtOut .frc .go')[n]?.focus();
    return;
  }
  if (a === 'drop') dn.d = dn.d.filter(x => x !== v);
  else if (a === 'dropo') dn.o.splice(+v, 1);
  else if (a === 'clear') dn = { d: [], o: [] };
  dtShow = 10;
  dnDraw();
  $('#dnPick')?.focus({ preventScroll: true });
});

/* When the AI can’t be reached, match the words themselves. */
const near = q => {
  const w = bare(q)
      .split(/[^a-z]+/)
      .filter(x => x.length > 3),
    o = {};
  for (const r of R) {
    const s = bare([r.t, r.w, r.f, ...(USUAL[r.t.replace(/&amp;/g, '&')] || []).flat()].join(' '));
    o[r.id] = w.filter(x => s.includes(x)).length / (w.length || 1);
  }
  return Object.values(o).some(Boolean) ? o : null;
};
