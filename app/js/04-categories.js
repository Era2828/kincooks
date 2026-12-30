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
     ICON, IBG      The round icon drawings and their colors.
     ico            Draws one round icon.
     CIRC           The row of round links on the home page.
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
  'Western European and Nordic': ['Denmark', 'France', 'Germany', 'Ireland', 'Sweden', 'United Kingdom'],
  'Eastern European': ['Hungary', 'Poland', 'Russia', 'Ukraine'],
  'South Asian': ['Afghanistan', 'India', 'Nepal'],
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

/* How many recipes to show before “Show more.” */
let shown = 48;

/* The round icon drawings and their colors. */
const ICON = {
    share:
      '<rect x="34" y="54" width="132" height="98" rx="12" fill="#fff"/><path d="M34 78h132" stroke="#D6382B" stroke-width="7"/><path d="M100 138c-30-19-22-42-8-40 5 1 8 5 8 9 0-4 3-8 8-9 14-2 22 21-8 40z" fill="#D6382B"/><path d="M50 98h22M50 114h18M128 98h22M132 114h18" stroke="#B9D9BD" stroke-width="6" stroke-linecap="round"/>',
    daily:
      '<circle cx="100" cy="100" r="54" fill="#fff"/><circle cx="100" cy="100" r="41" fill="none" stroke="#B9D9BD" stroke-width="4"/><path d="M100 68l9.500 20 22 3-16 15.500 4 22-19.500-10.500-19.500 10.500 4-22-16-15.500 22-3z" fill="#FFB938" stroke="#12352A" stroke-width="4" stroke-linejoin="round"/><path d="M28 62v24q0 10 9 10t9-10V62M37 62v84" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M164 146V62q-13 10-13 40h13" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>',
    fail: '<g transform="rotate(62 92 88)"><path d="M58 52h68l-8 72H66z" fill="#fff"/><path d="M124 66q26 4 22 24t-26 18" fill="none" stroke="#fff" stroke-width="10"/><path d="M72 74h18M72 90h12M73 106h16" stroke="#12352A" stroke-width="5" stroke-linecap="round"/></g><path d="M26 158q8-24 30-22 10-18 28-6 20-8 26 12 18-2 20 16z" fill="#FFF6DF"/><g fill="#FFF6DF"><circle cx="66" cy="112" r="6"/><circle cx="52" cy="122" r="5"/><circle cx="146" cy="152" r="5"/></g>',
    win: '<path d="M50 58h84l-10 92H60z" fill="#fff"/><path d="M132 76q32 4 27 30t-32 20" fill="none" stroke="#fff" stroke-width="12"/><path d="M66 82h20M67 100h14M69 118h18" stroke="#12352A" stroke-width="6" stroke-linecap="round"/><path d="M108 88l6.500 13.500 15 2-11 10.500 2.500 15-13-7-13 7 2.500-15-11-10.500 15-2z" fill="#D6382B"/><g stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M92 42V26M58 44L48 32M126 44l10-12"/></g>',
    kids: '<path d="M64 106V70M84 100V52M105 100V50M125 106V64" stroke="#fff" stroke-width="19" stroke-linecap="round"/><path d="M56 104q-2 52 38 54 42 0 44-46l14-22" fill="none" stroke="#fff" stroke-width="19" stroke-linecap="round" stroke-linejoin="round"/><circle cx="95" cy="118" r="35" fill="#fff"/><path d="M95 136c-19-12-14-27-5-25 3 .5 5 3 5 5.500 0-2.500 2-5 5-5.500 9-2 14 13-5 25z" fill="#D6382B"/>',
    pass: '<path d="M44 74a62 62 0 0 1 104-8M156 126a62 62 0 0 1-104 8" fill="none" stroke="#FFB938" stroke-width="10" stroke-linecap="round"/><path d="M152 42l0 28-27-2M48 158l0-28 27 2" fill="none" stroke="#FFB938" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><g transform="rotate(35 100 100)"><ellipse cx="100" cy="72" rx="21" ry="29" fill="#fff"/><path d="M100 96v48" stroke="#fff" stroke-width="12" stroke-linecap="round"/></g>',
    world:
      '<circle cx="100" cy="100" r="58" fill="#fff"/><g fill="none" stroke="#1F7A4D" stroke-width="7"><ellipse cx="100" cy="100" rx="25" ry="58"/><path d="M42 100h116M52 68h96M52 132h96"/><circle cx="100" cy="100" r="58"/></g><circle cx="128" cy="76" r="11" fill="#D6382B"/>',
    clock:
      '<circle cx="100" cy="108" r="54" fill="#fff"/><path d="M84 38h32M100 40v14" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="M100 108V76M100 108l22 13" stroke="#12352A" stroke-width="9" stroke-linecap="round"/><circle cx="100" cy="108" r="6" fill="#D6382B"/>'
  },
  IBG = {
    share: '#1F7A4D',
    daily: '#D6382B',
    fail: '#2B5F8A',
    win: '#E58A2B',
    kids: '#1F7A4D',
    pass: '#12352A',
    world: '#FFB938',
    clock: '#1F7A4D'
  };

/* Draws one round icon. */
const ico = k =>
  `<svg viewBox="0 0 200 200" aria-hidden="true"><rect width="200" height="200" fill="${IBG[k]}"/>${ICON[k]}</svg>`;

/* The row of round links on the home page. */
const CIRC = [
  ['today', 'daily', 'Today’s recipe'],
  ['box', 'share', 'Share yours'],
  ['wall-win', 'win', 'Measuring wins'],
  ['wall-fail', 'fail', 'Measuring fails'],
  ['pass', 'pass', 'Traveling Dishes'],
  ['world', 'world', 'Around the world'],
  ['kids', 'kids', 'Little KinCooks'],
  ['timers', 'clock', 'Kitchen clock']
];
