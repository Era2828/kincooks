/* ============================================================================
   KINCOOKS  |  MY COOKBOOK: DATA
   Personal libraries, favorites, lists and kids’ profiles, and how they save to the account.
   ============================================================================
   In this file:
     blank          An empty kitchen.
     ST             Saved kitchens: “me” for the grown-up, “k-…” for each child.
     kp, kcur, pdb  Kids’ profiles and settings, and the page’s working state.
     wid            Whose kitchen is open.
     st             That kitchen’s contents.
     kid            The child cooking now.
     nid            Makes a new id.
     clip           Trims text to a safe length.
     plain          A clean copy of some data.
     wq             Saves one thing at a time, in order.
     saveBad        Did the last save fail?
     queue          Adds a save to the line.
     root           This person’s private storage. Nobody else can read it.
     pushSt         Saves a kitchen to the account.
     keepSt         Saves a kitchen here and to the account.
     keepKp         Saves kids’ profiles and settings.
     putCard        Saves one of your own recipes.
     dropCard       Deletes one of your own recipes.
     badge          Awards a training badge.
     BADGES         The training badges.
   ============================================================================ */

/* An empty kitchen. */
const blank = () => ({ libs: [], put: {}, fav: {}, lists: [], circles: [], badges: {}, cards: {}, box: {}, at: 0 });

/* Saved kitchens: “me” for the grown-up, “k-…” for each child. */
const ST = { me: { ...blank(), ...load('st-me', {}) } };

/* Kids’ profiles and settings, and the page’s working state. */
let kp = load('kp', { list: [], pin: '', salt: '', share: 0, at: 0 }),
  kcur = load('kcur', ''),
  pdb = null,
  feed = [],
  famRaw = [],
  famMine = load('fammine', []),
  kstep = { s: 1 },
  ktab = 'libs',
  ask = null,
  tr = null;

/* Start in normal mode if the child’s profile is gone. */
if (kids && !kp.list.some(k => k.id === kcur)) kids = false;

/* Whose kitchen is open. */
const wid = () => (kids ? 'k-' + kcur : 'me');

/* That kitchen’s contents. */
const st = (w = wid()) => ST[w] || (ST[w] = { ...blank(), ...load('st-' + w, {}) });

/* The child cooking now. */
const kid = () => kp.list.find(k => k.id === kcur);

/* Makes a new id. */
const nid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

/* Trims text to a safe length. */
const clip = (v, n) =>
  String(v ?? '')
    .trim()
    .slice(0, n);

/* A clean copy of some data. */
const plain = o => JSON.parse(JSON.stringify(o));

/* Saves one thing at a time, in order. */
const wq = {};

/* Did the last save fail? */
let saveBad = 0;

/* Adds a save to the line. */
const queue = (k, fn) =>
  (wq[k] = (wq[k] || Promise.resolve()).then(fn).then(
    () => {
      saveBad = 0;
    },
    () => {
      saveBad = 1;
    }
  ));

/* This person’s private storage. Nobody else can read it. */
const root = () => 'data/users/' + uid;

/* Saves a kitchen to the account. */
const pushSt = w => {
  if (!pdb) return;
  const { cards, ...m } = st(w);
  return queue('st' + w, () => pdb.doc(root() + '/st-' + w).set(plain(m)));
};

/* Saves a kitchen here and to the account. */
const keepSt = (w = wid()) => {
  const s = st(w);
  s.at = Date.now();
  save('st-' + w, s);
  pushSt(w);
};

/* Saves kids’ profiles and settings. */
const keepKp = () => {
  kp.at = Date.now();
  save('kp', kp);
  if (pdb) queue('kp', () => pdb.doc(root() + '/kp').set(plain(kp)));
};

/* Saves one of your own recipes. */
const putCard = (c, w = wid()) => {
  const s = st(w);
  c.u = 1;
  s.cards[c.id] = c;
  save('st-' + w, s);
  if (pdb) {
    const { u, ...x } = c;
    queue('c' + c.id, () => pdb.doc(root() + '/cards/all/' + c.id).set(plain({ ...x, who: w }))).then(() => {
      if (!saveBad && s.cards[c.id]) {
        delete s.cards[c.id].u;
        save('st-' + w, s);
      }
    });
  }
};

/* Deletes one of your own recipes. */
const dropCard = (id, w = wid()) => {
  const s = st(w);
  delete s.cards[id];
  const k = 'c:' + id;
  delete s.put[k];
  delete s.fav[k];
  keepSt(w);
  if (pdb) queue('c' + id, () => pdb.doc(root() + '/cards/all/' + id).delete());
};

/* Awards a training badge. */
const badge = k => {
  if (!kids) return;
  const s = st();
  if (!s.badges[k]) {
    s.badges[k] = 1;
    keepSt();
  }
};

/* The training badges. */
const BADGES = {
  save: ['Recipe Keeper', 'Save a recipe'],
  lib: ['Bookmaker', 'Make your own book'],
  guess: ['Measuring Scientist', 'Guess a weight'],
  write: ['Recipe Writer', 'Write a recipe'],
  time: ['Time Keeper', 'Start a timer'],
  job: ['Super Helper', 'Finish a job'],
  lab: ['Kitchen Scientist', 'Do 3 experiments'],
  stars: ['Skill Star', 'Earn 10 practice stars'],
  cups: ['Cup Champion', 'Fill the cup exactly'],
  order: ['Step Master', 'Put a recipe in order'],
  world: ['World Traveler', 'Name where 5 dishes come from']
};
