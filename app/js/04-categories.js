/* ============================================================================
   KINCOOKS  |  CATEGORIES
   Kinds of food, meals, countries and the round icons on the home page.
   ============================================================================
   In this file:
     FOOD           Kinds of food: [name, description, photo].
     MEAL           Meals and occasions.
     EFF            Effort levels.
     WORLD          Countries, grouped by region.
     slug, cuisine  Turns a country name into a web address, and finds its region.
     inC            All recipes from one country.
     flt            The filters in use on the recipe page.
     HTOOLS         My Utensils: every tool on the home page and the My Utensils page.
     CIRC           The Share and join in photos on the home page.
   ============================================================================ */

/* Kinds of food: [name, description, photo]. */
const FOOD = {
  dumplings: ['Dumplings', 'A little filling, a little dough, and everybody’s hands in the flour.', 'momo'],
  bread: ['Loaves & flatbreads', 'Tear it, dip it, fight over the end piece.', 'loaf'],
  cakes: ['Cakes', 'For birthdays, holidays and days that need cheering up.', 'tresleches'],
  pies: ['Pies & tarts', 'Sweet or savory, a crust makes everything feel like an occasion.', 'applepie'],
  cookies: ['Cookies', 'Bake a tray. Give half away. Keep quiet about the other half.', 'cookies'],
  casseroles: ['Casseroles', 'One dish, straight from the oven to the middle of the table.', 'moussaka'],
  rice: ['Rice dishes', 'Big pans, bold spices and a crispy bottom if you’re lucky.', 'paella'],
  soups: ['Soups & stews', 'Put a pot on. Somebody always turns up hungry.', 'borscht'],
  mains: ['Noodles & mains', 'The dish everyone asks about when they walk in.', 'padthai'],
  wraps: ['Tamales, empanadas & wraps', 'Good things, wrapped up. Make plenty.', 'empanada'],
  eggs: ['Egg breakfasts', 'Worth getting out of bed for.', 'shakshuka'],
  apps: ['Appetizers & dips', 'A little something to hold everybody over.', 'spanakopita'],
  dinners: ['Dinners around the world', 'Pull up a chair in somebody else’s kitchen tonight.', 'biryani'],
  sweets: ['Desserts & sweets', 'Always leave room.', 'coconut']
};

/* Meals and occasions. */
const MEAL = {
  breakfast: ['Breakfast', 'croissant'],
  lunch: ['Lunch', 'harira'],
  dinner: ['Dinner', 'paella'],
  appetizers: ['Appetizers', 'momo'],
  dessert: ['Dessert', 'applepie'],
  holiday: ['Holidays', 'buche'],
  potluck: ['Potluck', 'moussaka'],
  kids: ['Cooking with kids', 'cookies']
};

/* Effort levels. */
const EFF = { 1: 'Easy', 2: 'Takes some time', 3: 'A real project' };

/* Countries, grouped by region. */
const WORLD = {
  African: ['Ethiopia', 'Ghana', 'Kenya', 'Mozambique', 'Nigeria', 'Senegal', 'South Africa'],
  'Middle Eastern and North African': ['Egypt', 'Iran', 'Lebanon', 'Morocco', 'Syria', 'Tunisia'],
  Mediterranean: ['Greece', 'Italy', 'Portugal', 'Spain', 'Türkiye'],
  'Western European and Nordic': ['Denmark', 'France', 'Germany', 'Ireland', 'Sweden', 'United Kingdom'],
  'Eastern European': ['Hungary', 'Poland', 'Russia', 'Ukraine'],
  'South and Central Asian': ['Afghanistan', 'India', 'Nepal', 'Uzbekistan'],
  'East and Southeast Asian': [
    'China',
    'Indonesia',
    'Japan',
    'Malaysia',
    'Philippines',
    'South Korea',
    'Thailand',
    'Vietnam'
  ],
  'Latin American and Caribbean': [
    'Argentina',
    'Brazil',
    'Chile',
    'Cuba',
    'El Salvador',
    'Jamaica',
    'Mexico',
    'Peru'
  ],
  'North American': ['United States'],
  Oceanian: ['Australia']
};

/* Turns a country name into a web address, and finds its region. */
const slug = t =>
    t
      .toLowerCase()
      .normalize('NFD')
      .replace(/[^a-z ]/g, '')
      .replace(/ /g, '-'),
  cuisine = c => Object.keys(WORLD).find(k => WORLD[k].includes(c));

/* All recipes from one country. */
const inC = c => R.filter(x => x.cs.includes(c));

/* The filters in use on the recipe page. */
const flt = { meal: '', food: '', country: '', only: '' };


/*
 * My Utensils: [page, name, color, utensil, icon, what it does, why to try it].
 * The home page, the My Utensils page and its menu all use this list. The Pro tools go last.
 * The utensils are drawn by UTENSIL in 08-router.js.
 */
const HTOOLS = [
  [
    'fridge',
    'Fridge Assistant',
    '#1F7A4D',
    'spoon',
    '<rect x="62" y="38" width="76" height="124" rx="10" fill="#fff"/><path d="M62 86h76" stroke="#1F7A4D" stroke-width="7"/><path d="M78 56v16M78 100v24" stroke="#FFB938" stroke-width="9" stroke-linecap="round"/>',
    'Tick or type what you have. It finds every dish you can make or come close to, shows what’s missing and works around allergies.',
    'You’ll waste less food and skip a trip to the store. It’s made for nights when the fridge looks empty but isn’t.'
  ],
  [
    'inspo',
    'Ingredient Muse',
    '#F0806A',
    'whisk',
    '<path d="M100 36c-28 0-46 19-46 43 0 17 9 27 17 36 5 6 7 11 7 17h44c0-6 2-11 7-17 8-9 17-19 17-36 0-24-18-43-46-43z" fill="#fff"/><path d="M82 144h36M87 158h26" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M100 112V86M100 88c-2-14-12-20-24-19 1 13 11 20 24 19zM100 96c2-12 11-18 23-17-1 12-11 18-23 17z" fill="#FFB938" stroke="#FFB938" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
    'Type one ingredient, like eggplant or tahini. It finds the recipes that show it off, and what it goes well with.',
    'That jar in the back of the fridge finally gets used, and you find new ways to cook the things you love.'
  ],
  [
    'same',
    'Kitchen Travel Guide',
    '#7DC79A',
    'wheel',
    '<circle cx="100" cy="100" r="58" fill="#fff"/><path d="M42 100h116M100 42c26 18 26 98 0 116M100 42c-26 18-26 98 0 116" fill="none" stroke="#7DC79A" stroke-width="7"/><path d="M100 18l6 12 13 2-10 9 3 13-12-7-12 7 3-13-10-9 13-2z" fill="#FFB938"/>',
    'Say where you’d like to eat, like “Thai dinner for 4.” Your guide plans each stop, teaches you to say hello and puts it all on your shopping list.',
    'You get a whole menu from another country without looking anything up, and a passport stamp for every place you cook.'
  ],
  [
    'hands',
    'Meal Task Manager',
    '#E58A2B',
    'turner',
    '<rect x="50" y="42" width="100" height="120" rx="13" fill="#fff"/><path d="M66 74l8 8 14-16M66 106l8 8 14-16M66 138l8 8 14-16" fill="none" stroke="#FFB938" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><path d="M102 74h32M102 106h32M102 138h32" stroke="#A9D3B0" stroke-width="8" stroke-linecap="round"/>',
    'Tell it who’s in the kitchen and what you’re making, and it gives everyone a job. Kids get the safe ones.',
    'Nobody gets stuck doing it all, and the big holiday meals go faster.'
  ],
  [
    'timers',
    'Timers',
    '#12352A',
    'ladle',
    '<circle cx="100" cy="108" r="52" fill="#fff"/><path d="M84 38h32M100 40v14" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M100 108V78M100 108l20 12" stroke="#12352A" stroke-width="9" stroke-linecap="round"/><circle cx="100" cy="108" r="6" fill="#D6382B"/>',
    'Runs a timer for every pot at once. It can also work out when to start so dinner’s ready on time.',
    'The rice, the roast and the rolls all reach the table hot.'
  ],
  [
    'skills',
    'Kids’ How-To Guides',
    '#A9D3B0',
    'fork',
    '<path d="M62 92q-24-4-20-26 4-20 26-16 8-20 32-20t32 20q22-4 26 16 4 22-20 26v42H62z" fill="#fff"/><path d="M62 146h76" stroke="#fff" stroke-width="20" stroke-linecap="round"/><path d="M62 134h76" stroke="#A9D3B0" stroke-width="6"/>',
    'Kitchen jobs for each age, with steps and a photo of every one.',
    'You’ll know what’s safe to hand over, so kids can really help.'
  ],
  [
    'diet',
    'Restrictions Manager',
    '#D6382B',
    'strainer',
    '<rect x="54" y="46" width="92" height="112" rx="13" fill="#fff"/><rect x="78" y="34" width="44" height="24" rx="9" fill="#FFB938"/><path d="M76 104l17 18 32-38" fill="none" stroke="#D6382B" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>',
    'Pick every dietary need at your table, like gluten-free, nut-free or halal-friendly. Then choose a meal, a time of day and a country.',
    'Everyone eats the same dinner, so nobody gets a separate plate. It also suggests easy trades that make more dishes work.'
  ],
  [
    'measure',
    'Recipe Calculator',
    '#FFB938',
    'cup',
    '<rect x="52" y="32" width="96" height="136" rx="14" fill="#fff"/><path d="M70 62h60" stroke="#FFB938" stroke-width="22" stroke-linecap="round"/><path d="M74 102h.1M100 102h.1M126 102h.1M74 138h.1M100 138h.1M126 138h.1" stroke="#FFB938" stroke-width="17" stroke-linecap="round"/>',
    'Turns cups into grams, and pinches, dollops and glugs into real amounts. Paste in a whole family recipe and it writes one anyone can follow. Weigh Grandma’s handful once and it remembers it.',
    'You can finally follow the card that says “butter, the size of an egg.” It also saves the dishes that only live in someone’s head, so the next cook can make them too.'
  ]
];

/* Home page, Share and join in: [page, photo, name, what it is, more about it, button]. */
const CIRC = [
  [
    'today',
    'sk-egg',
    'Today’s recipe',
    'One dish gets the best seat at the table each day.',
    'Come back tomorrow for a new one. Nominate the cook in your family, and their recipe could be next.',
    'See today’s recipe'
  ],
  [
    'box',
    'sk-fold',
    'Share yours',
    'Add the recipe your family always asks for.',
    'Type it in with your photos and the story behind it. We’ll put it under every meal, food and country it fits.',
    'Add my recipe'
  ],
  [
    'wall-win',
    'treecookies',
    'Measuring wins',
    'The batch that finally came out like hers.',
    'Show off the cake that rose and the cookies that didn’t spread, and tell everyone what you changed.',
    'See the wins'
  ],
  [
    'wall-fail',
    'sk-knead2',
    'Measuring fails',
    'Flat bread, salty soup and flour everywhere.',
    'We’ve all been there. Post yours for a laugh, and someone may know how to fix it next time.',
    'See the fails'
  ],
  [
    'pass',
    'sk-balls',
    'Traveling Dishes',
    'One recipe, handed from home to home.',
    'Make a dish, add your family’s twist and pass it along. Watch how it changes in every kitchen.',
    'Follow a dish'
  ],
  [
    'world',
    'paella',
    'Around the world',
    'Pick a country and see what’s for dinner.',
    'Explore home cooking by country, with a little history for many of the dishes.',
    'Choose a country'
  ],
  [
    'kids',
    'sk-roll',
    'Little KinCooks',
    'A kitchen just for kids, with a grown-up’s OK.',
    'Kids get their own recipes, jobs, games and cookbook. A parent sets it up and locks it with a PIN.',
    'Open the kids’ kitchen'
  ],
  [
    'timers',
    'loaf',
    'Kitchen clock',
    'A timer for every pot.',
    'Name each one so you know which pan is calling. Set when you want to eat, and we’ll say when to start.',
    'Start a timer'
  ]
];
