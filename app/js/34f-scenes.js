/* ============================================================================
   KINCOOKS  |  SECTION PICTURES
   Pictures for sections that used to be only words: our own dishes, or scenes. Tap one that was made with AI to see a note saying so.
   ============================================================================
   To add one: save it in app/img/scenes as <name>-500.jpg and <name>-1280.jpg, describe it in SCENES,
   then say where it goes in SPOTS. A section without a picture here just stays as it was.
     SCENES   Each picture, and its description for people who can’t see it.
     DISH_PIC Topics that show one of our own dishes instead.
     SPOTS    Page: [the start of a heading on that page, picture]. “h1” puts it under the page’s title.
     scene    One picture.
     scenes   Puts them on the page. Runs each time a page is drawn.
   Legal, account and payment pages are left as words on purpose.
   ============================================================================ */
const SCENES = {
  cook: 'An older woman’s hands and a child’s hands shaping dough together on a floured table',
  share: 'Hands holding a phone to take a picture of a homemade pie',
  measure: 'A handful of flour over a bowl on a kitchen scale, with measuring spoons beside it',
  helpers: 'Grown-up and child hands washing and chopping vegetables side by side',
  kid: 'A child in an apron stirring batter while a grown-up steadies the bowl',
  safe: 'A grown-up’s hands guiding a child’s hands to cut a cucumber with a child-safe knife',
  write: 'A hand writing in a recipe notebook beside eggs and flour',
  oops: 'A bag of flour spilled across a kitchen counter with a bowl and whisk',
  shop: 'A cloth shopping bag full of bread, greens and tomatoes',
  tablet: 'A tablet leaning on a kitchen counter beside chopped vegetables',
  move: 'An open moving box with cookbooks, a pan and wooden spoons'
};

/* Topics that use a photo of one of our own dishes, by recipe id. The caption links to the recipe. */
const DISH_PIC = {
  stove: 'r-one-pot-mexican-chicken-rice',
  diet: 'F-tofu-shawarma-bowls',
  spices: 'r-easy-chickpea-potato-curry-chana-aloo-curry',
  travel: 'r-portuguese-chicken-and-rice-one-pot-recipe',
  trip: 'k-thai-crispy-omelet-over-rice',
  seat: 'r-oven-baked-chicken-and-rice',
  feast: 'F-sweet-potato-casserole',
  plan: 'k-fig-thumbprint-cookies',
  cooked: 'r-one-tray-moroccan-baked-chicken-with-chickpeas',
  herbs: 'k-burrata-with-roasted-tomatoes-and-basil',
  fridge: 'F-baked-eggs',
  timer: 'k-garlic-cheddar-drop-biscuits',
  memories: 'F-blueberry-cobbler',
  book: 'F-plum-galette',
  cards: 'F-blueberry-coffee-cake',
  shelf: 'F-chicken-pot-pie-with-biscuits'
};

/* The pictures that are ready. Add a name here once its two files are in app/img/scenes. */
const SCENE_READY = new Set([]);

/* All the scenes are made with AI, so tapping one says so. */
for (const k in SCENES) AI['scene-' + k] = k;

const SPOTS = {
  home: [['Who’s the cook', 'cook'], ['Cooking right now', 'stove'], ['Made something good', 'share']],
  today: [['h1', 'seat']],
  wall: [['h1', 'oops']],
  measure: [['h1', 'measure']],
  words: [['h1', 'measure']],
  write: [['h1', 'measure']],
  handful: [['h1', 'measure']],
  weigh: [['h1', 'measure']],
  procalc: [['h1', 'measure']],
  diet: [['h1', 'diet']],
  prodiet: [['h1', 'diet']],
  profridge: [['h1', 'fridge']],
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

const scene = (k, c = '') => {
  const d = DISH_PIC[k],
    r = d && rec(d),
    src = d ? 'img/dishes/' + d : 'img/scenes/' + k,
    name = r ? esc(r.t) : '';
  return `<figure class="scene ${c}" data-scene="${k}"><img data-ph="${d || 'scene-' + k}" src="${src}-1280.jpg" srcset="${src}-500.jpg 500w, ${src}-1280.jpg 1280w" sizes="(max-width: 700px) 92vw, 620px" width="1280" height="853" loading="lazy" decoding="async" alt="${r ? name : esc(SCENES[k])}">${r ? `<figcaption class="small">${kids ? name : `<a href="#recipe-${d}">${name}</a>`}</figcaption>` : ''}${aiNote(d || 'scene-' + k, 'Picture made with AI.')}</figure>`;
};

const scenes = () => {
  const home = !$('#home').hidden,
    box = $(home ? '#home' : '#view');
  if (!box) return;
  for (const [start, k] of SPOTS[home ? 'home' : cur] || []) {
    if (!(DISH_PIC[k] ? rec(DISH_PIC[k]) : SCENE_READY.has(k))) continue;
    const h = start === 'h1' ? $('h1', box) : $$('h2,h3', box).find(x => x.textContent.trim().startsWith(start));
    if (!h || $(`[data-scene="${k}"]`, box)) continue;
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
