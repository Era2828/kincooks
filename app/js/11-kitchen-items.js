/* ============================================================================
   KINCOOKS  |  MY COOKBOOK: SYNC AND ITEMS
   Keeps devices in step, and draws saved recipes, hearts and tiles.
   ============================================================================
   In this file:
     portalStart         Starts live syncing with the account.
     typing              Is someone in the middle of typing?
     softRefresh         Redraws My Cookbook when it’s safe to.
     item                Finds a saved item. “r:” is an app recipe and “c:” is your own.
     heart               The heart icon.
     keepBtn             The save button on every recipe.
     tileOf              A saved recipe’s tile.
     everything          All saved recipes.
     inLib               The recipes in one library.
     where               Tells people where their recipes are saved.
     book, books, Books  Kids see “books” and grown-ups see “libraries.”
     COL                 Library colors.
     asText              A recipe as plain text, for copying.
     pack                A recipe as a code someone else can paste in.
     tidy                Checks and trims a recipe from anywhere before saving it.
     fromR               Copies an app recipe so it can be shared.
     listWeighs          Recipes asking for advice.
     weighsOn            The advice on one recipe.
   ============================================================================ */

/* Starts live syncing with the account. */
function portalStart(d) {
  pdb = d;
  let f1 = 1,
    f2 = 1;
  syncTasks(d);
  syncBook(d);
  if (lang !== 'en') fetchShared().then(() => sweep(document.body));
  d.collection(root()).onSnapshot(
    s => {
      const seen = {};
      s.docs.forEach(x => {
        const v = x.data();
        if (x.id === 'kp') {
          seen.kp = 1;
          if ((+v.at || 0) > (+kp.at || 0)) {
            kp = plain(v);
            save('kp', kp);
          }
        } else if (x.id.startsWith('st-')) {
          const w = x.id.slice(3);
          seen[w] = 1;
          const l = st(w);
          if ((+v.at || 0) > (+l.at || 0)) {
            ST[w] = { ...blank(), ...plain(v), cards: l.cards };
            save('st-' + w, ST[w]);
          } else if (f1 && !s.metadata.fromCache && l.at > (+v.at || 0)) pushSt(w);
        }
      });
      if (f1 && !s.metadata.fromCache) {
        f1 = 0;
        if (!seen.kp && kp.at) keepKp();
        for (const w of ['me', ...kp.list.map(k => 'k-' + k.id)]) if (!seen[w] && st(w).at) pushSt(w);
      }
      readFam();
      softRefresh();
    },
    () => {}
  );
  d.collection(root() + '/cards/all').onSnapshot(
    s => {
      if (s.metadata.fromCache && !s.docs.length) return;
      const ids = {};
      s.docs.forEach(x => {
        const { who: w, ...c } = x.data();
        ids[x.id] = 1;
        if (!w) return;
        const o = st(w);
        if (!o.cards[x.id]?.u) o.cards[x.id] = plain({ ...c, id: x.id });
      });
      if (!s.metadata.fromCache)
        for (const w in ST)
          for (const id in ST[w].cards)
            if (!ids[id]) {
              if (ST[w].cards[id].u) {
                if (f2) putCard(ST[w].cards[id], w);
              } else delete ST[w].cards[id];
            }
      if (!s.metadata.fromCache) f2 = 0;
      for (const w in ST) save('st-' + w, ST[w]);
      softRefresh();
    },
    () => {}
  );
  d.collection('family').onSnapshot(
    s => {
      famRaw = s.docs.flatMap(x => (x.data().c || []).map(c => ({ ...c, me: x.id === uid })));
      const m = s.docs.find(x => x.id === uid);
      if (m && !s.metadata.hasPendingWrites) famMine = plain(m.data().c || []);
      readFam();
    },
    () => {}
  );
}

/* Is someone in the middle of typing? */
const typing = () => {
  const f = document.activeElement;
  return (
    (f && /INPUT|TEXTAREA|SELECT/.test(f.tagName)) ||
    $$('#view textarea,#view input[type=text],#view input:not([type])').some(
      x => x.value && x.value !== x.defaultValue
    )
  );
};

/* Redraws My Cookbook when it’s safe to. */
const softRefresh = () => {
  if (['kitchen', 'lib', 'card', 'kids', 'krec'].includes(cur) && !typing()) go(1);
};

/* Finds a saved item. “r:” is an app recipe and “c:” is your own. */
const item = (k, w = wid()) =>
  k.startsWith('r:')
    ? rec(k.slice(2)) && { k, t: rec(k.slice(2)).t, h: '#recipe-' + k.slice(2), r: rec(k.slice(2)) }
    : st(w).cards[k.slice(2)] && {
        k,
        t: st(w).cards[k.slice(2)].t,
        h: '#card-' + k.slice(2),
        c: st(w).cards[k.slice(2)]
      };

/* The heart icon. */
const heart = on =>
  `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 20.500C5 15.500 2.500 12 2.500 8.500a4.800 4.800 0 0 1 9.500-1.500 4.800 4.800 0 0 1 9.500 1.500c0 3.500-2.500 7-9.500 12z" fill="${on ? '#d6382b' : 'none'}" stroke="${on ? '#d6382b' : 'currentColor'}" stroke-width="2" stroke-linejoin="round"/></svg>`;

/* The save button on every recipe. */
const keepBtn = (k, big) => {
  const s = st(),
    on = s.fav[k] || s.box?.[k] || (s.put[k] || []).length;
  return `<button data-p="keep" data-v="${esc(k)}" class="${big ? 'man' : 'hb'}" aria-label="Save ${esc(item(k)?.t || 'this recipe')} to my cookbook">${heart(on)}${big ? (on ? 'Saved. Organize it' : 'Save to my cookbook') : ''}</button>`;
};

/* A saved recipe’s tile. */
const tileOf = (x, lib) =>
  `<article class="rc"><a class="go" href="${x.h}">${x.r ? pic(x.r) : drawn(FOOD[x.c.k] ? x.c.k : 'mains')}<div class="in"><h3>${x.r ? x.r.t : esc(x.t)}</h3><p class="small">${x.r ? x.r.w || '' : esc(x.c.n ? 'From ' + x.c.n : 'My own recipe')}</p></div></a><div class="row"><button data-p="keep" data-v="${esc(x.k)}">Organize</button>${lib ? `<button data-p="unput" data-v="${esc(x.k)}" data-l="${lib}" aria-label="Take ${esc(x.t)} out of this library">Take out</button>` : ''}</div></article>`;

/* All saved recipes. */
const everything = () => {
  const s = st();
  return [
    ...new Set([
      ...Object.keys(s.cards).map(x => 'c:' + x),
      ...Object.keys(s.fav).filter(k => s.fav[k]),
      ...Object.keys(s.box || {}),
      ...Object.keys(s.put).filter(k => s.put[k].length)
    ])
  ]
    .map(k => item(k))
    .filter(Boolean);
};

/* The recipes in one library. */
const inLib = id => {
  const s = st();
  return Object.keys(s.put)
    .filter(k => s.put[k].includes(id))
    .map(k => item(k))
    .filter(Boolean);
};

/* Tells people where their recipes are saved. */
const where = () =>
  pdb
    ? saveBad
      ? 'We couldn’t save your last change to your account. It’s safe on this device.'
      : 'Saved to your account, and only you can see it.'
    : acctOn() && !kids
      ? acct && !acct.out
        ? 'Saved to your account, and only you can see it.'
        : 'Saved on this device only. <a href="#account">Sign in or create a free account</a> to keep it for good.'
      : 'Saved on this device.';

/* Kids see “books” and grown-ups see “libraries.” */
const book = () => (kids ? 'book' : 'library'),
  books = () => (kids ? 'books' : 'libraries'),
  Books = () => (kids ? 'My Books' : 'My Libraries');

/* Library colors. */
const COL = ['#1f7a4d', '#d6382b', '#2b5f8a', '#e58a2b', '#12352a', '#6a4b9a'];

/* A recipe as plain text, for copying. */
const asText = c =>
  `${c.t}${c.n ? '\nFrom ' + c.n : ''}${c.sv ? '\nServes ' + c.sv : ''}\n\nYou’ll need\n${c.m?.length ? c.m.map(x => `${x.o}${x.v ? ' = ' + x.v : ''}${x.g ? ` (${x.g} g)` : ''}`).join('\n') : c.i}\n\nHere’s how\n${c.s}${c.al ? '\n\nContains: ' + c.al : ''}${c.y ? '\n\n' + c.y : ''}`;

/* A recipe as a code someone else can paste in. */
const pack = c =>
  'KIN1.' +
  b64(
    enc.encode(
      JSON.stringify({ t: c.t, k: c.k, n: c.n, w: c.w, i: c.i, m: c.m, s: c.s, y: c.y, sv: c.sv, al: c.al })
    )
  );

/* Checks and trims a recipe from anywhere before saving it. */
const tidy = (c, src) => ({
  id: nid(),
  t: clip(c.t, 70) || 'A family recipe',
  k: FOOD[c.k] ? c.k : 'mains',
  n: clip(c.n, 40),
  w: clip(c.w, 50),
  i: clip(c.i, 1500),
  m: (Array.isArray(c.m) ? c.m : [])
    .slice(0, 40)
    .map(x => ({
      o: clip(x?.o, 120),
      v: clip(x?.v, 80),
      g: Math.max(0, Math.min(20000, +x?.g || 0)),
      note: clip(x?.note, 200)
    })),
  s: clip(c.s, 3000),
  y: clip(c.y, 500),
  sv: clip(c.sv, 12),
  al: clip(c.al, 120),
  src,
  at: Date.now()
});

/* Copies an app recipe so it can be shared. */
const fromR = r => ({
  t: r.t,
  k: r.f,
  n: 'the KinCooks kitchen',
  w: r.w,
  i: r.ing.map(x => `${amt(x, 1)} ${x.x}`).join('\n'),
  s: r.st.map((x, n) => `${n + 1}. ${x[0]}`).join('\n'),
  sv: String(r.s),
  al: r.al,
  m: []
});

/* Recipes asking for advice. */
const listWeighs = () =>
  all()
    .flatMap(u =>
      (u.q || []).map(x => ({ ...x, o: u.id, me: u.id === (uid || 'me'), id: u.id + '-' + x.at }))
    )
    .sort((a, b) => (+b.at || 0) - (+a.at || 0));

/* The advice on one recipe. */
const weighsOn = id =>
  from('ad')
    .filter(x => x.q === id)
    .sort((a, b) => (+b.at || 0) - (+a.at || 0));
