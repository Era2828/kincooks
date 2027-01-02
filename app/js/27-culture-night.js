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
     MORE       More kinds of food for the dropdown: tapas, seafood, oysters, snacks and holiday dishes.
     cnPlace    The place chosen or typed in.
     cnPhoto    Adds your own photo to a dish. It stays on this device.
     vidOf      Checks a YouTube or TikTok link.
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

/*
 * More kinds of food for the dropdown: [name, does this recipe fit?, how much for one person,
 * the nearest everyday kind].
 */
const MORE = {
  tapas: [
    'Tapas & small plates',
    r =>
      (r.cs.includes('Spain') && ['apps', 'wraps', 'casseroles'].includes(r.f)) ||
      /saganaki|keftedes|skordalia|stuffed mushrooms|whipped feta|zucchini tots|tostones|chimichurri shrimp|garlic prawns/i.test(
        r.t
      ),
    [3, 'small plate', 'small plates', 'starter'],
    'apps'
  ],
  seafood: [
    'Seafood',
    r =>
      meatIn(r.t).startsWith('sea') ||
      /moqueca|ceviche|paella|kedgeree|thieboudienne|chowder|cioppino|gambas/i.test(r.t),
    [1, 'serving', 'servings', 'main'],
    'dinners'
  ],
  oysters: ['Oysters', r => /oysters?/i.test(r.t), [6, 'oyster', 'oysters', 'starter'], 'apps'],
  snacks: [
    'Mid-day snacks',
    r =>
      ['apps', 'cookies'].includes(r.f) ||
      /muffin|scone|empanad|samosa|piroshki|party pies|hand pies|banana bread|rice paper|pikelets|egg bites|spring rolls/i.test(
        r.t
      ),
    [2, 'piece', 'pieces', 'starter'],
    'apps'
  ],
  holiday: ['Holiday dishes', r => r.m.includes('holiday'), [1, 'serving', 'servings', 'main'], 'dinners']
};

/* A kind of food in words. */
const kindName = k => MORE[k]?.[0] || FOOD[k]?.[0] || '';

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
  ],

  /* Holiday spreads. The “h” at the end puts them in their own group. */
  thanksgiving: [
    'Thanksgiving in the United States',
    'Start the turkey early, and let everyone else bring a side.',
    ['United States'],
    [
      /roast turkey/i,
      /cranberry/i,
      /green bean/i,
      /sweet potato|scalloped/i,
      /cornbread|corn casserole/i,
      /pumpkin pie|pecan pie/i
    ],
    'h'
  ],
  july4: [
    'Fourth of July cookout',
    'Keep the cold things on ice until it’s time to eat.',
    ['United States'],
    [
      /7-layer/i,
      /mac and cheese/i,
      /corn casserole/i,
      /chili/i,
      /blueberry cobbler|blackberry pie|shortcake/i
    ],
    'h'
  ],
  xmasuk: [
    'Christmas dinner in the United Kingdom',
    'Paper crowns are not optional.',
    ['United Kingdom'],
    [/wellington/i, /pea and ham/i, /christmas fruit cake/i, /shortbread/i, /sticky date|bread and butter/i],
    'h'
  ],
  xmasfr: [
    'Le réveillon, Christmas Eve in France',
    'A long, late dinner that ends with a log-shaped cake.',
    ['France'],
    [/mignonette/i, /leek and potato/i, /cassoulet/i, /bûche/i],
    'h'
  ],
  xmasit: [
    'Christmas in Italy',
    'Soup first, then pasta, then more. Pace yourself.',
    ['Italy'],
    [/wedding soup/i, /lasagna/i, /focaccia/i, /ricciarelli/i, /tiramis|panna cotta/i],
    'h'
  ],
  xmases: [
    'Christmas Eve in Spain',
    'Small plates and shellfish, late into the night.',
    ['Spain'],
    [/gambas/i, /escalivada|mushrooms/i, /paella/i, /cheesecake/i],
    'h'
  ],
  xmasau: [
    'Christmas in Australia',
    'It’s summer there, so think cold seafood and a pavlova.',
    ['Australia'],
    [/seafood platter|oysters/i, /prawn/i, /roast lamb/i, /potato bake/i, /pavlova/i],
    'h'
  ],
  xmaspl: [
    'Christmas Eve in Poland and Ukraine',
    'Many families keep this dinner meatless, so choose meat-free fillings if yours does.',
    ['Poland', 'Ukraine'],
    [
      /^borscht$|kapusnyak/i,
      /pierogi/i,
      /cherry vareniki/i,
      /cabbage rolls/i,
      /honey cake|kyiv cake|syrniki/i
    ],
    'h'
  ],
  nochebuena: [
    'Nochebuena, Christmas Eve in Mexico',
    'Make the tamales the day before, with everybody at the table.',
    ['Mexico'],
    [
      /pork tamales|beef tamales|chicken tamales/i,
      /pozole/i,
      /sweet tamales|pineapple tamales/i,
      /wedding cookies/i,
      /arroz|tres leches/i
    ],
    'h'
  ],
  muertos: [
    'Día de los Muertos in Mexico',
    'Set out a photo, a candle and the dish they loved best.',
    ['Mexico'],
    [/pan de muerto/i, /mole/i, /^tamales$|huastecos/i, /pumpkin empanadas/i, /arroz/i],
    'h'
  ],
  lunar: [
    'Lunar New Year in China',
    'Fold dumplings together the night before. Don’t cut the noodles.',
    ['China'],
    [/family jiaozi|potstickers/i, /longevity/i, /spring rolls/i, /oysters/i, /zongzi|ham sui gok/i],
    'h'
  ],
  seollal: [
    'Holiday table in South Korea',
    'Savory pancakes disappear first, so make extra.',
    ['South Korea'],
    [/pancakes/i, /japchae/i, /galbi/i, /bibimbap/i],
    'h'
  ],
  diwali: [
    'Diwali in India',
    'Fill small boxes with sweets for the neighbors.',
    ['India'],
    [/samosas|pakora/i, /paneer|chana|quick chickpea/i, /naan|paratha/i, /ladoo|coconut sweets/i, /kheer/i],
    'h'
  ],
  eid: [
    'Eid in the Middle East and North Africa',
    'Keep a plate of cookies by the door for visitors.',
    ['Lebanon', 'Egypt', 'Morocco', 'Tunisia'],
    [/tagine/i, /middle eastern rice|koshari/i, /fattoush/i, /ma’amoul/i, /basbousa|umm ali/i],
    'h'
  ],
  nowruz: [
    'Nowruz, the Persian new year',
    'Green herbs on the table for a fresh start.',
    ['Iran'],
    [/kuku sabzi/i, /jewelled|tahdig/i, /fesenjan/i, /ghormeh/i],
    'h'
  ],
  eastergr: [
    'Greek Easter',
    'Lamb in the oven all morning, and cousins in the yard.',
    ['Greece'],
    [/kleftiko/i, /spanakopita/i, /tzatziki|skordalia/i, /zucchini|feta/i, /almond cookies/i],
    'h'
  ],
  easterua: [
    'Easter in Ukraine',
    'Pack a basket with bread to share.',
    ['Ukraine'],
    [/paska/i, /holubtsi/i, /olivier/i, /green borscht/i, /syrniki|kyiv cake/i],
    'h'
  ],
  genna: [
    'Holiday table in Ethiopia',
    'Lay the injera down first and serve everything on top.',
    ['Ethiopia'],
    [/injera/i, /doro wat/i, /berbere/i],
    'h'
  ],
  naija: [
    'Holiday party in Nigeria',
    'If there’s no jollof, it’s only a meeting.',
    ['Nigeria'],
    [/jollof/i, /suya/i, /moin moin/i, /puff puff/i, /chin chin/i],
    'h'
  ]
};

/* Which group a night belongs to: a holiday spread, a cuisine, or a way to cook. */
const groupOf = k => (NIGHTS[k][4] ? 'holiday' : NIGHTS[k][2] ? 'cuisine' : 'cook');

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
  if (k.startsWith('x:')) {
    const m = MORE[d.f];
    return {
      t: d.t,
      f: m ? m[3] : FOOD[d.f] ? d.f : 'mains',
      w: d.w || '',
      kl: d.fl || kindName(d.f),
      po: m?.[2]
    };
  }
  if (k.startsWith('f:')) {
    const x = famBy(id);
    return x && { t: x.t, f: x.k, w: (x.cs || [])[0] || x.w || '', h: '#family-' + famId(x) };
  }
  if (k.startsWith('c:')) {
    const c = st().cards[id];
    return c && { t: c.t, f: FOOD[c.k] ? c.k : 'mains', w: c.w || '', h: '#card-' + id };
  }
  const r = rec(id);
  return (
    r && {
      t: r.t,
      f: r.f,
      w: r.w || '',
      h: '#recipe-' + r.id,
      po:
        r.f !== 'apps'
          ? 0
          : MORE.oysters[1](r)
            ? MORE.oysters[2]
            : fileUnder(r.t, r.f) === 'apps/dips'
              ? [0.25, 'cup', 'cups', 'starter']
              : 0
    }
  );
};

/* Is it a dessert? Some pies aren’t. */
const isSweet = r => fileUnder(r.t, r.f).startsWith('desserts');

/* Which part of the meal a dish belongs to. */
const courseOf = x =>
  x.po ? x.po[3] : x.f === 'pies' && !isSweet(x) ? 'main' : (PORTION[x.f] || PORTION.mains)[3];

/* The menu, leaving out anything that’s been deleted. */
const cnDishes = () => cn.d.map((d, n) => ({ d, n, x: dishOf(d) })).filter(y => y.x);

/* How much of a dish to make. When there are several mains, everyone takes a little of each. */
const howMuch = x => {
  const [a, one, many, , cut, whole] = x.po || PORTION[x.f] || PORTION.mains,
    course = courseOf(x),
    same = cnDishes().filter(y => courseOf(y.x) === course).length || 1,
    share = Math.min(1, 1.8 / same),
    n = Math.max(1, Math.ceil(a * share * cn.g * cn.h - 0.01)),
    w = whole && Math.ceil(n / cut);
  return `${n} ${n === 1 ? one : many}${whole ? `, about ${w} ${whole}${w > 1 ? 's' : ''}` : ''}`;
};

/* Other names people type for a country. */
const ALSO = {
  usa: 'United States',
  us: 'United States',
  america: 'United States',
  'the united states': 'United States',
  uk: 'United Kingdom',
  england: 'United Kingdom',
  britain: 'United Kingdom',
  'great britain': 'United Kingdom',
  scotland: 'United Kingdom',
  wales: 'United Kingdom',
  turkey: 'Türkiye',
  turkiye: 'Türkiye',
  korea: 'South Korea',
  persia: 'Iran',
  hawaii: 'United States'
};

/* The place chosen or typed in. A typed country we know works just like the dropdown. */
const cnPlace = () => {
  if (cn.place !== '~') return cn.place;
  const t = String(cn.placeT || '')
    .trim()
    .toLowerCase();
  return t
    ? ALSO[t] ||
        Object.values(WORLD)
          .flat()
          .find(c => c.toLowerCase() === t) ||
        '~' + t
    : '';
};

/* Is this dish from that place? “@” means a region, and “~” means words they typed. */
const fromPlace = (r, p) =>
  !p ||
  (p[0] === '@'
    ? r.cs.some(c => (WORLD[p.slice(1)] || []).includes(c))
    : p[0] === '~'
      ? [r.w, ...r.cs, ...r.cs.map(cuisine)].join(' ').toLowerCase().includes(p.slice(1))
      : r.cs.includes(p));

/* Is it that kind of food? Typed words look through names, kinds and meals. */
const fitsKind = r => {
  if (!cn.food) return true;
  if (cn.food !== '~')
    return MORE[cn.food] ? MORE[cn.food][1](r) : [r.f, ...(r.also || [])].includes(cn.food);
  const w = String(cn.foodT || '')
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .map(x => (x.length > 3 ? x.replace(/s$/, '') : x)),
    all = [r.t, FOOD[r.f]?.[0], ...r.m.map(m => MEAL[m]?.[0])].join(' ').toLowerCase();
  return w.every(x => all.includes(x));
};

/* Does a recipe match everything chosen? */
const cnOk = r => fromPlace(r, cnPlace()) && fitsKind(r) && (!cn.meal || r.m.includes(cn.meal));

/* A family recipe or one of your own, in the same shape as the rest. */
const asR = x => ({
  t: x.t,
  f: FOOD[x.k] ? x.k : 'mains',
  also: x.also || [],
  cs: x.cs || [],
  m: Array.isArray(x.m) && typeof x.m[0] === 'string' ? x.m : [],
  w: x.w || ''
});

/* Dishes that match the place, kind and meal chosen. */
const cnFound = () => {
  const has = new Set(cn.d.map(d => d.k));
  return [
    ...from('f')
      .filter(x => cnOk(asR(x)))
      .map(x => ({ k: 'f:' + famId(x), t: x.t, w: (x.cs || [])[0] || '', g: 'Family recipes' })),
    ...Object.values(st().cards)
      .filter(c => cnOk(asR(c)))
      .map(c => ({ k: 'c:' + c.id, t: c.t, w: c.w || '', g: 'From my cookbook' })),
    ...R.filter(cnOk).map(r => ({ k: 'r:' + r.id, t: r.t, w: r.w || '', g: FOOD[r.f][0] }))
  ].filter(x => !has.has(x.k));
};

/* Every country in the world, for the boxes people type in. */
const NATIONS = (() => {
  const c =
    'AF AL DZ AD AO AG AR AM AU AT AZ BS BH BD BB BY BE BZ BJ BT BO BA BW BR BN BG BF BI CV KH CM CA CF TD CL CN CO KM CG CD CR CI HR CU CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IL IT JM JP JO KZ KE KI KW KG LA LV LB LS LR LY LI LT LU MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG KP MK NO OM PK PW PS PA PG PY PE PH PL PT PR QA RO RU RW KN LC VC WS SM ST SA SN RS SC SL SG SK SI SB SO ZA KR SS ES LK SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TV UG UA AE GB US UY UZ VU VE VN YE ZM ZW'.split(
      ' '
    );
  try {
    const n = new Intl.DisplayNames(['en'], { type: 'region' });
    return c.map(x => n.of(x)).sort((a, b) => a.localeCompare(b));
  } catch {
    return Object.values(WORLD).flat();
  }
})();

/* Photos people add to a plan. They stay on this device. */
let cnPix = load('culturepics', {});

/* Saves the photos. Returns false when this browser is out of room. */
const pixSave = () => {
  const keep = new Set([...cn.d, ...(cn.old || [])].map(d => d.k));
  for (const k in cnPix) if (!keep.has(k)) delete cnPix[k];
  save('culturepics', cnPix);
  return Object.keys(load('culturepics', {})).length === Object.keys(cnPix).length;
};

/* Reads a YouTube or TikTok link. Anything else is turned away. */
const vidOf = v => {
  let u;
  try {
    u = new URL(/^https?:\/\//i.test(v) ? v.trim() : 'https://' + v.trim());
  } catch {
    return null;
  }
  const h = u.hostname.toLowerCase().replace(/^(www|m|music)\./, ''),
    y =
      h === 'youtu.be'
        ? u.pathname.slice(1)
        : h === 'youtube.com'
          ? u.searchParams.get('v') || u.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]+)/)?.[1]
          : '';
  if (/^[\w-]{11}$/.test(y || '')) return { s: 'YouTube', id: y, u: 'https://www.youtube.com/watch?v=' + y };
  if (h === 'tiktok.com') {
    const m = u.pathname.match(/^\/(@[\w.-]+)\/video\/(\d{8,25})/);
    if (m) return { s: 'TikTok', id: m[2], u: `https://www.tiktok.com/${m[1]}/video/${m[2]}` };
    const t = u.pathname.match(/^\/t\/([\w-]{5,20})/);
    if (t) return { s: 'TikTok', id: '', u: `https://www.tiktok.com/t/${t[1]}/` };
  }
  if (['vm.tiktok.com', 'vt.tiktok.com'].includes(h)) {
    const t = u.pathname.match(/^\/([\w-]{5,20})/);
    if (t) return { s: 'TikTok', id: '', u: `https://${h}/${t[1]}/` };
  }
  return null;
};

/* The video part of a dish. Nothing loads from YouTube or TikTok until someone presses play. */
const vidBox = (d, t) => {
  const v = d.v && vidOf(d.v);
  return v
    ? `<div class="cnv">${v.id ? `<button type="button" data-cn="play" data-v="${esc(v.s + ':' + v.id)}" aria-label="Play the ${v.s} video for ${esc(t)}">▶ Play the ${v.s} video</button>` : ''}<a href="${esc(v.u)}" target="_blank" rel="noopener">${v.id ? 'Open' : 'Watch'} it on ${v.s}</a></div>`
    : '';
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

/* Kinds of food for a menu: the popular picks first, then everything. */
const kindOpts = v =>
  `<optgroup label="Popular picks">${opts([['apps', 'Appetizers'], ...Object.entries(MORE).map(([k, m]) => [k, m[0]])], v)}</optgroup><optgroup label="All kinds of food">${opts(
    Object.entries(FOOD)
      .filter(([k]) => k !== 'apps')
      .map(([k, x]) => [k, x[0]]),
    v
  )}</optgroup>`;

/* The themed nights for the menu, in A to Z order. */
const nightOpts = c =>
  opts(
    Object.keys(NIGHTS)
      .filter(k => groupOf(k) === c)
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
        )}</select></label><div class="row"><button type="button" class="pri" data-cn="add">Add it to the table</button><button type="button" data-cn="lucky">Surprise me</button></div>${cn.food === 'oysters' ? '<p class="gup">Raw oysters can make people very sick. Serve cooked ones to anyone who’s pregnant, older, very young or gets sick easily.</p>' : ''}`
    : `<p><b>Nothing matches all of that yet.</b> Try a wider choice, or add your own dish below and be the first.</p>`;
};

/* The small picture beside a dish: yours if you added one, or the recipe’s. */
const cnThumb = (d, x) => {
  const p = okPic(cnPix[d.k]),
    r = d.k.startsWith('r:') && rec(d.k.slice(2)),
    fx = d.k.startsWith('f:') && famBy(d.k.slice(2));
  return p
    ? `<img class="cnth" src="${p}" alt="Your photo of ${esc(x.t)}">`
    : r && P[r.p]
      ? art(r.p, '', 'cnth')
      : fx
        ? famPic(fx, 'cnth')
        : drawn(x.f, 'cnth');
};

/* The menu, with who’s bringing what. */
const cnMenu = () => {
  const a = cnDishes();
  return a.length
    ? `<ul class="cnl">${a
        .map(({ d, n, x }) => {
          const t = esc(x.t);
          return `<li>${cnThumb(d, x)}<div class="cnd"><b>${x.h ? `<a href="${x.h}">${t}</a>` : t}</b><span class="small">${esc([x.w, x.kl || FOOD[x.f][0]].filter(Boolean).join(' · '))}</span></div><p class="cnq">Make ${howMuch(x)}</p><label class="cnwho"><span class="sr">Who’s bringing ${t}?</span><input data-cnw="${n}" maxlength="40" value="${esc(d.who || '')}" placeholder="Who’s bringing it?"></label><button type="button" data-cn="del" data-v="${n}" aria-label="Take ${t} off the table">Remove</button><div class="cnm">${vidBox(d, x.t)}${dbOn() && String(d.k).startsWith('x:') ? `<button type="button" data-cn="share" data-v="${n}" style="justify-self:start">Share the recipe with everyone</button>` : ''}<details><summary>${cnPix[d.k] || d.v ? 'Change the photo or video' : 'Add your photo or a video'}</summary><div class="g" style="margin-top:12px"><label>Your photo of ${t}<input type="file" accept="image/*" data-cnp="${n}"></label>${cnPix[d.k] ? `<button type="button" data-cn="nopic" data-v="${n}" style="justify-self:start">Take my photo off</button>` : ''}<label>YouTube or TikTok link<input type="url" inputmode="url" data-cnv="${n}" maxlength="300" value="${esc(d.v || '')}" placeholder="https://www.youtube.com/…"></label><p class="small" role="status" data-cnx="${n}"></p></div></details></div></li>`;
        })
        .join(
          ''
        )}</ul><p class="small">These are friendly guesses for ${cn.g} ${cn.g === 1 ? 'person' : 'people'}, with everyone trying a bit of everything. Check what each recipe makes before you shop.</p>`
    : `<div class="card mint"><h3>The table’s empty</h3><p>Pick a theme above, or add dishes one at a time.</p></div>`;
};

/* Recipe photos that match the choices above, from as many countries as possible. */
const cnSee = () => {
  const a = R.filter(cnOk),
    n = {},
    turn = a
      .map(r => [(n[r.cs[0] || '?'] = (n[r.cs[0] || '?'] || 0) + 1), r])
      .sort((x, y) => x[0] - y[0])
      .map(x => x[1]),
    at = ((cn.see || 0) * 8) % Math.max(1, turn.length),
    what = [
      cnPlace() === cn.place ? cn.place.replace('@', '') : cn.placeT,
      cn.food === '~' ? cn.foodT : kindName(cn.food),
      cn.meal && MEAL[cn.meal][0]
    ].filter(Boolean);
  return turn.length
    ? `<div class="row" style="justify-content:space-between"><h2>${what.length ? 'Explore: ' + esc(what.join(', ')) : 'Explore dishes from everywhere'}</h2>${turn.length > 8 ? '<button type="button" data-cn="see">Show me others</button>' : ''}</div><div class="cards grid sk" style="margin-top:14px">${turn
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
  `${cn.n || 'Explore Different Cultures'}\nFor ${cn.g} ${cn.g === 1 ? 'person' : 'people'}\n\n${cnDishes()
    .map(
      ({ d, x }) =>
        `• ${x.t}${x.w ? ` (${x.w})` : ''}: ${howMuch(x)}${d.who ? `, from ${d.who}` : ', who wants this one?'}${x.h?.startsWith('#recipe') ? `\n  ${APP}${x.h}` : ''}${d.v && vidOf(d.v) ? `\n  Video: ${vidOf(d.v).u}` : ''}`
    )
    .join('\n')}\n\nBring your dish and the story behind it. Tell us about any food allergies, too.`;

/* More pages, added to V from 06-pages.js. */
Object.assign(V, {
  /* ---- Explore Different Cultures (#same) ---- */
  same() {
    return `<div class="w sec"><h1>Explore Different Cultures</h1><p>Every family has a dish that says where they’re from. Invite a few friends, have everyone bring theirs, and let the table do the talking. Pick one food made many ways, one country, or a little of everything.</p>
<section class="card g" style="margin-top:22px"><h2>Start with an idea</h2><div class="cnf"><label>Theme<select id="cnIdea"><option value="">Choose a theme</option><optgroup label="Mix it up">${opts(
      Object.entries(IDEAS),
      cn.idea
    )}</optgroup><optgroup label="Themed cooking nights">${nightOpts('cook')}</optgroup><optgroup label="Cuisine nights">${nightOpts('cuisine')}</optgroup><optgroup label="Holiday spreads">${nightOpts('holiday')}</optgroup><optgroup label="By part of the world">${opts(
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
<div class="g two" style="margin-top:20px;align-items:start"><section class="card g"><h2>Add a dish</h2><div class="cnf"><div class="g cnt"><label>Where’s it from?<select data-cnf="place"><option value="">Anywhere in the world</option><option value="~" ${cn.place === '~' ? 'selected' : ''}>Type a country or place…</option>${placeOpts(cn.place)}</select></label><label data-typed="place" ${cn.place === '~' ? '' : 'hidden'}>Type the country or place<input data-cnt="placeT" list="cnNations" maxlength="40" value="${esc(cn.placeT || '')}" placeholder="The Philippines" autocomplete="off"></label></div><div class="g cnt"><label>What kind of food?<select data-cnf="food"><option value="">Any kind</option><option value="~" ${cn.food === '~' ? 'selected' : ''}>Type a kind of food…</option>${kindOpts(cn.food)}</select></label><label data-typed="food" ${cn.food === '~' ? '' : 'hidden'}>Type the kind of food<input data-cnt="foodT" maxlength="40" value="${esc(cn.foodT || '')}" placeholder="Noodles, pancakes, street food" autocomplete="off"></label></div><label>For which meal?<select data-cnf="meal"><option value="">Any meal</option>${opts(
      Object.entries(MEAL).map(([k, v]) => [k, v[0]]),
      cn.meal
    )}</select></label></div><div id="cnPick" class="g">${cnPicker()}</div>
<div class="cnh g"><h3>Or add a whole holiday spread</h3><div class="cnf"><label>Which holiday?<select id="cnHol"><option value="">Choose a holiday table</option>${nightOpts('holiday')}</select></label><button type="button" data-cn="spread">Add the whole spread</button></div><p class="small" id="cnHolMsg" role="status"></p></div>
<form id="cnOwn" class="cnh g"><h3>Add your own dish</h3><label>What’s the dish?<input name="t" required maxlength="70" placeholder="Auntie’s pancit"></label><div class="cnf"><label>Where’s it from?<input name="w" list="cnNations" maxlength="40" value="${cn.place === '~' ? esc(cn.placeT || '') : ''}" placeholder="Type any country" autocomplete="off"></label><label>What kind of food?<select name="f">${kindOpts('mains')}<option value="~">Type a kind of food…</option></select></label><label hidden data-typed="own">Type the kind of food<input name="fl" maxlength="40" placeholder="Street food"></label></div><label>Got a photo?<input name="file" type="file" accept="image/*"></label><label>YouTube or TikTok video<input name="v" type="url" inputmode="url" maxlength="300" placeholder="Paste a link, if there is one"></label><button class="pri">Add my dish</button><p class="small" role="status" id="cnOwnMsg"></p><p class="small">Your photos stay on this device. Use your own, and leave children’s faces out. Want everyone to have the recipe? <a href="#box">Share it in the family recipe box</a>.</p></form><datalist id="cnNations">${NATIONS.map(c => `<option value="${esc(c)}"></option>`).join('')}</datalist></section>
<section class="card mint g"><h2>Stories to pass around</h2><div id="cnAsk">${cnAsk()}</div><div class="row"><button type="button" data-cn="ask">Different questions</button></div></section></div>
<section class="card g" style="margin-top:20px"><h2>Tonight’s table</h2><div class="cnf"><label>What are you calling it?<input id="cnName" maxlength="60" value="${esc(cn.n)}" placeholder="Our culture dinner"></label><label>How many are coming?<input id="gn" type="number" min="1" max="200" value="${cn.g}"></label><label>How hungry?<select id="cnHun">${opts(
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
  famPics();
  $('#cnAsk').innerHTML = cnAsk();
  $('#cnName').value = cn.n;
  $('[data-cn=back]').hidden = !cn.old;
};

/* Explore Different Cultures’ buttons. */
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
  } else if (a === 'spread') {
    const v = $('#cnHol').value,
      m = $('#cnHolMsg');
    if (!v) return $('#cnHol').focus();
    const has = new Set(cn.d.map(d => d.k)),
      l = nightMenu(v).filter(r => !has.has('r:' + r.id)),
      room = 20 - cn.d.length;
    l.slice(0, room).forEach(r => add('r:' + r.id));
    if (!cn.n) cn.n = NIGHTS[v][0];
    m.textContent = l.length
      ? room < l.length
        ? 'Your table holds 20 dishes, so we added what fit.'
        : `Added ${l.length} dishes to your table. ${NIGHTS[v][1]}`
      : 'Those are already on your table.';
  } else if (a === 'play') {
    const [site, id] = b.dataset.v.split(':'),
      f = document.createElement('iframe');
    f.className = site === 'TikTok' ? 'cnplay tall' : 'cnplay';
    f.src =
      site === 'TikTok'
        ? 'https://www.tiktok.com/player/v1/' + id
        : `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
    f.title = `${site} video`;
    f.allow = 'encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    b.replaceWith(f);
    return;
  } else if (a === 'nopic') {
    delete cnPix[cn.d[+b.dataset.v]?.k];
    pixSave();
  } else if (a === 'share') {
    /* Takes a dish you typed in to the family recipe form, with its photo, place and video filled in. */
    const d = cn.d[+b.dataset.v],
      x = d && dishOf(d),
      s = d && okPic(cnPix[d.k]);
    if (!x) return;
    ver = '';
    famPre = { t: x.t, c: cuisine(x.w) ? x.w : '', v: d.v && vidOf(d.v)?.s === 'YouTube' ? d.v : '' };
    if (s && !famFiles.length) {
      const y = Uint8Array.from(atob(s.split(',')[1]), c => c.charCodeAt(0)),
        f = new File([y], 'dish.jpg', { type: 'image/jpeg' });
      famFiles.push({ f, u: URL.createObjectURL(f) });
    }
    location.hash = 'box';
    return;
  } else if (a === 'del') {
    cn.d.splice(+b.dataset.v, 1);
    pixSave();
  } else if (a === 'clear') {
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

/* Explore Different Cultures’ dropdowns. */
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.cnf) {
    cn[t.dataset.cnf] = t.value;
    const typed = $(`[data-typed="${t.dataset.cnf}"]`);
    if (typed) {
      typed.hidden = t.value !== '~';
      if (t.value === '~') $('input', typed).focus();
    }
    cn.see = 0;
    $('#cnSee').innerHTML = cnSee();
    cnSave();
    $('#cnPick').innerHTML = cnPicker();
  } else if (t.form?.id === 'cnOwn' && t.name === 'f') {
    const x = $('[data-typed=own]');
    x.hidden = t.value !== '~';
    if (!x.hidden) $('input', x).focus();
  } else if (t.dataset.cnp !== undefined && t.files?.[0])
    cnPhoto(cn.d[+t.dataset.cnp], t.files[0], $(`[data-cnx="${t.dataset.cnp}"]`)).then(ok => ok && cnDraw());
  else if (t.dataset.cnv !== undefined) {
    const d = cn.d[+t.dataset.cnv],
      m = $(`[data-cnx="${t.dataset.cnv}"]`),
      v = t.value.trim() && vidOf(t.value);
    if (t.value.trim() && !v) {
      m.textContent =
        'That doesn’t look like a YouTube or TikTok video link. Copy it from the Share button and try again.';
      return;
    }
    if (v) d.v = v.u;
    else delete d.v;
    cnDraw();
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
  else if (t.dataset.cnt) {
    cn[t.dataset.cnt] = t.value;
    cn.see = 0;
    $('#cnPick').innerHTML = cnPicker();
    $('#cnSee').innerHTML = cnSee();
    if (t.dataset.cnt === 'placeT') $('#cnOwn [name=w]').value = t.value;
  } else if (t.id === 'cnName') cn.n = t.value;
  else if (t.id === 'gn') {
    cn.g = Math.min(200, Math.max(1, Math.round(+t.value) || 1));
    $('#cnMenu').innerHTML = cnMenu();
  } else return;
  cnSave();
});

/* Adds a photo to a dish. Returns false, and says why, if it can’t. */
const cnPhoto = async (d, file, m) => {
  if (!d) return false;
  m.textContent = 'Getting your photo ready…';
  const was = cnPix[d.k];
  try {
    cnPix[d.k] = await pack2(file, 700, 110000);
  } catch (e) {
    m.textContent = e?.message || 'We couldn’t read that photo. Try another one.';
    return false;
  }
  if (pixSave()) return true;
  if (was) cnPix[d.k] = was;
  else delete cnPix[d.k];
  pixSave();
  m.textContent = 'This device is out of room for photos. Take one off another dish, then try again.';
  return false;
};

/* Adding a dish that isn’t on KinCooks. */
document.addEventListener('submit', async e => {
  const f = e.target;
  if (f.id !== 'cnOwn') return;
  e.preventDefault();
  const v = Object.fromEntries(new FormData(f)),
    m = $('#cnOwnMsg'),
    vid = v.v.trim() && vidOf(v.v);
  if (!v.t.trim()) return;
  if (cn.d.length >= 20) {
    m.textContent = 'Your table holds 20 dishes. Take one off first.';
    return;
  }
  if (v.v.trim() && !vid) {
    m.textContent =
      'That doesn’t look like a YouTube or TikTok video link. Copy it from the Share button and try again.';
    return;
  }
  const d = {
    k: 'x:' + nid(),
    t: clip(v.t, 70),
    f: v.f === '~' ? 'mains' : v.f,
    ...(v.f === '~' && v.fl.trim() ? { fl: clip(v.fl, 40) } : {}),
    w: clip(v.w, 40),
    ...(vid ? { v: vid.u } : {}),
    who: ''
  };
  cn.d.push(d);
  if (v.file?.size && !(await cnPhoto(d, v.file, m))) {
    cn.d = cn.d.filter(x => x !== d);
    return;
  }
  f.reset();
  $('[data-typed=own]').hidden = true;
  cnDraw();
  m.textContent = `${d.t} is on your table.`;
});
