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
     shown          How many recipes to show before “Show more.”
     HTOOLS         The Kitchen Tools section on the home page, with its icons.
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
  'Middle Eastern and North African': ['Egypt', 'Iran', 'Lebanon', 'Morocco', 'Tunisia'],
  Mediterranean: ['Greece', 'Italy', 'Portugal', 'Spain', 'Türkiye'],
  'Western European and Nordic': ['Denmark', 'France', 'Germany', 'Ireland', 'United Kingdom'],
  'Eastern European': ['Hungary', 'Poland', 'Russia', 'Ukraine'],
  'South Asian': ['Afghanistan', 'India', 'Nepal'],
  'East and Southeast Asian': [
    'China',
    'Indonesia',
    'Japan',
    'Malaysia',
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

/* How many recipes to show before “Show more.” */
let shown = 48;

/*
 * Home page, Kitchen Tools: [page, name, circle color, icon, what it does, why to try it].
 * Add a tool here when you add one to TOOLS in 14-kitchen-pages.js.
 */
const HTOOLS = [
  [
    'fridge',
    'What’s in My Fridge?',
    '#1F7A4D',
    '<rect x="62" y="38" width="76" height="124" rx="10" fill="#fff"/><path d="M62 86h76" stroke="#1F7A4D" stroke-width="7"/><path d="M78 56v16M78 100v24" stroke="#FFB938" stroke-width="9" stroke-linecap="round"/>',
    'Tick or type what you have. It gives you 10 dishes from different cultures, shows what’s missing and works around allergies.',
    'You’ll waste less food and skip a trip to the store. It’s made for nights when the fridge looks empty but isn’t.'
  ],
  [
    'diet',
    'What Can We Eat?',
    '#D6382B',
    '<circle cx="100" cy="100" r="54" fill="#fff"/><path d="M74 104l18 18 36-40" fill="none" stroke="#1F7A4D" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>',
    'Pick every dietary need at your table, like gluten-free, nut-free or halal-friendly. Then choose a meal, a time of day and a country.',
    'Everyone eats the same dinner, so nobody gets a separate plate. It also suggests easy trades that make more dishes work.'
  ],
  [
    'measure',
    'Measuring Calculator',
    '#2B5F8A',
    '<path d="M58 56h74l-8 92H66z" fill="#fff"/><path d="M131 74q28 2 24 27t-30 18" fill="none" stroke="#fff" stroke-width="11"/><path d="M72 78h20M73 96h14M75 114h18" stroke="#2B5F8A" stroke-width="7" stroke-linecap="round"/>',
    'Turns cups into grams, handfuls into spoons and Fahrenheit into Celsius.',
    'Use any recipe from any country without guessing. Baking by weight also comes out the same every time.'
  ],
  [
    'words',
    'Grandma’s Words',
    '#E58A2B',
    '<path d="M44 56h112q10 0 10 10v56q0 10-10 10H98l-28 26v-26H44q-10 0-10-10V66q0-10 10-10z" fill="#fff"/><path d="M100 118c-26-17-19-37-7-35 4 1 7 4 7 8 0-4 3-7 7-8 12-2 19 18-7 35z" fill="#D6382B"/>',
    'Turns pinches, dollops and glugs into real amounts, for one line or a whole recipe.',
    'You can finally follow the recipe card that says “butter, the size of an egg.”'
  ],
  [
    'write',
    'Recipe Translator',
    '#12352A',
    '<rect x="50" y="42" width="82" height="112" rx="9" fill="#fff"/><path d="M66 66h50M66 86h50M66 106h28" stroke="#B9D9BD" stroke-width="8" stroke-linecap="round"/><path d="M104 138l44-46 14 13-44 46-18 5z" fill="#FFB938"/>',
    'Type a recipe the way your family says it. It gives you back amounts anyone can follow.',
    'It saves the dishes that only live in someone’s head, so the next cook can make them too.'
  ],
  [
    'weigh',
    'Weigh In',
    '#FFB938',
    '<path d="M100 48v92M68 148h64" stroke="#12352A" stroke-width="10" stroke-linecap="round"/><path d="M50 66h100" stroke="#12352A" stroke-width="9" stroke-linecap="round"/><path d="M30 104l20-38 20 38zM130 104l20-38 20 38z" fill="none" stroke="#12352A" stroke-width="6" stroke-linejoin="round"/><path d="M28 104h44q-4 20-22 20t-22-20zM128 104h44q-4 20-22 20t-22-20z" fill="#fff"/>',
    'Cooks who’ve made a dish say if the amounts were right, too much or too little.',
    'You find out that it needs less salt before you make it. Your own tips help the next family.'
  ],
  [
    'handful',
    'Her Handful',
    '#1F7A4D',
    '<path d="M64 106V70M84 100V52M105 100V50M125 106V64" stroke="#fff" stroke-width="19" stroke-linecap="round"/><path d="M56 104q-2 52 38 54 42 0 44-46l14-22" fill="none" stroke="#fff" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/><circle cx="95" cy="118" r="35" fill="#fff"/><path d="M95 136c-19-12-14-27-5-25 3 .5 5 3 5 5.500 0-2.500 2-5 5-5.500 9-2 14 13-5 25z" fill="#D6382B"/>',
    'Weigh Grandma’s handful of flour once. KinCooks remembers it and uses it in her recipes.',
    'Her hand is the measuring cup that makes it taste right. This is how you keep it.'
  ],
  [
    'skills',
    'Kids’ How-To Guides',
    '#D6382B',
    '<path d="M62 92q-24-4-20-26 4-20 26-16 8-20 32-20t32 20q22-4 26 16 4 22-20 26v42H62z" fill="#fff"/><path d="M62 146h76" stroke="#fff" stroke-width="20" stroke-linecap="round"/><path d="M62 134h76" stroke="#D6382B" stroke-width="6"/>',
    'Kitchen jobs for each age, with steps and a photo of every one.',
    'You’ll know what’s safe to hand over, so kids can really help.'
  ],
  [
    'timers',
    'Timers',
    '#2B5F8A',
    '<circle cx="100" cy="108" r="52" fill="#fff"/><path d="M84 38h32M100 40v14" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M100 108V78M100 108l20 12" stroke="#12352A" stroke-width="9" stroke-linecap="round"/><circle cx="100" cy="108" r="6" fill="#D6382B"/>',
    'Runs a timer for every pot at once. It can also work out when to start so dinner’s ready on time.',
    'The rice, the roast and the rolls all reach the table hot.'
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
