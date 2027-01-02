/* ============================================================================
   KINCOOKS  |  SECTION PICTURES
   Pictures for sections that used to be only words. All of them were made with AI, and each one says so.
   ============================================================================
   To add one: save it in app/img/scenes as <name>-500.jpg and <name>-1280.jpg, describe it in SCENES,
   then say where it goes in SPOTS. A section without a picture here just stays as it was.
     SCENES   Each picture, and its description for people who can’t see it.
     SPOTS    Page: [the start of a heading on that page, picture]. “h1” puts it under the page’s title.
     scene    One picture.
     scenes   Puts them on the page. Runs each time a page is drawn.
   Legal, account and payment pages are left as words on purpose.
   ============================================================================ */
const SCENES = {
  cook: 'An older woman’s hands and a child’s hands shaping dough together on a floured table',
  stove: 'Pots and a pan steaming on a stove while someone stirs',
  share: 'Hands holding a phone to take a picture of a homemade pie',
  seat: 'A family table set for dinner, with one chair pulled out',
  measure: 'A handful of flour over a bowl on a kitchen scale, with measuring spoons beside it',
  diet: 'A table of colorful dishes with vegetables, beans, rice, fruit and nuts in separate bowls',
  spices: 'Bowls of bright spices and fresh herbs around a mixing bowl',
  travel: 'Covered dishes from different countries on a long shared table',
  helpers: 'Grown-up and child hands washing and chopping vegetables side by side',
  timer: 'A red kitchen timer beside a pan of bread in a warm kitchen',
  shelf: 'A shelf of well-loved cookbooks beside a wooden recipe box',
  kid: 'A child in an apron stirring batter while a grown-up steadies the bowl',
  memories: 'Old family photos and a stained recipe card on a wooden table',
  cards: 'A wooden recipe box filled with blank index cards',
  book: 'A cloth-covered cookbook open on a kitchen counter',
  fridge: 'An open fridge full of vegetables, fruit, eggs, milk and jars',
  herbs: 'Fresh herbs and vegetables spread on a wooden board',
  plan: 'A notebook, a pencil and a cup of tea beside holiday ingredients',
  feast: 'A holiday table with candles, greenery and shared dishes',
  trip: 'A small travel bag, a folded map and a bowl of noodles on a café table',
  safe: 'A grown-up’s hands guiding a child’s hands to cut a cucumber with a child-safe knife',
  cooked: 'A food thermometer in a golden roast chicken',
  write: 'A hand writing in a recipe notebook beside eggs and flour',
  oops: 'A bag of flour spilled across a kitchen counter with a bowl and whisk',
  shop: 'A cloth shopping bag full of bread, greens and tomatoes',
  tablet: 'A tablet leaning on a kitchen counter beside chopped vegetables',
  move: 'An open moving box with cookbooks, a pan and wooden spoons'
};

/* The pictures that are ready. Add a name here once its two files are in app/img/scenes. */
const SCENE_READY = new Set([]);

const SPOTS = {
  home: [['Who’s the cook', 'cook'], ['Cooking right now', 'stove'], ['Made something good', 'share']],
  today: [['h1', 'seat']],
  wall: [['h1', 'oops']],
  measure: [['h1', 'measure']],
  words: [['h1', 'measure']],
  write: [['h1', 'measure']],
  handful: [['h1', 'measure']],
  weigh: [['h1', 'measure']],
  pro: [['h1', 'measure']],
  diet: [['h1', 'diet']],
  prodiet: [['h1', 'diet']],
  pass: [['Make it your own', 'spices'], ['Where dishes have been', 'travel']],
  hands: [['h1', 'helpers']],
  timers: [['When do I start', 'timer']],
  kitchen: [['Cooking with a kid', 'kid'], ['Print your cookbook', 'book'], ['Have a recipe of your own', 'write']],
  mine: [['h1', 'write']],
  kids: [['h1', 'kid']],
  linkkid: [['h1', 'kid']],
  managekids: [['h1', 'kid']],
  games: [['h1', 'kid']],
  memories: [['h1', 'memories']],
  cards: [['h1', 'cards']],
  books: [['h1', 'book']],
  movein: [['h1', 'move']],
  skills: [['How we choose', 'safe']],
  safety: [['h1', 'safe']],
  foodsafety: [['h1', 'cooked']],
  box: [['h1', 'shelf']],
  fridge: [['h1', 'fridge']],
  inspo: [['h1', 'herbs']],
  same: [['My passport', 'trip'], ['Stories for the ride', 'travel']],
  festival: [['Your calm-kitchen plan', 'plan'], ['Do you keep this day', 'feast']],
  shopping: [['h1', 'shop']],
  account: [['h1', 'tablet']]
};

const scene = (k, c = '') =>
  `<figure class="scene ${c}"><img src="img/scenes/${k}-1280.jpg" srcset="img/scenes/${k}-500.jpg 500w, img/scenes/${k}-1280.jpg 1280w" sizes="(max-width: 700px) 92vw, 620px" width="1280" height="853" loading="lazy" decoding="async" alt="${esc(SCENES[k])}"><figcaption class="small">Picture made with AI.</figcaption></figure>`;

const scenes = () => {
  const home = !$('#home').hidden,
    box = $(home ? '#home' : '#view');
  if (!box) return;
  for (const [start, k] of SPOTS[home ? 'home' : cur] || []) {
    if (!SCENE_READY.has(k)) continue;
    const h = start === 'h1' ? $('h1', box) : $$('h2,h3', box).find(x => x.textContent.trim().startsWith(start));
    if (!h || $(`[src*="scenes/${k}-"]`, box)) continue;
    if (start === 'h1') {
      /* Under the title and its first few lines. */
      let at = h;
      while (at.nextElementSibling?.matches('p')) at = at.nextElementSibling;
      at.insertAdjacentHTML('afterend', scene(k, 'wide'));
    } else {
      const part = h.closest('.nomb,.band,.mint:not(.card)'),
        card = h.closest('.card,section');
      if (part) {
        part.classList.add('haspic');
        $('.w', part).insertAdjacentHTML('beforeend', scene(k));
      } else card?.insertAdjacentHTML('afterbegin', scene(k, card.offsetWidth > 760 ? 'top side' : 'top'));
    }
  }
};

/* After every page is drawn. */
const goPlain = go;
go = function (...a) {
  const r = goPlain(...a);
  scenes();
  return r;
};
