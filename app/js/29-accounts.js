/* ============================================================================
   KINCOOKS  |  ACCOUNTS
   Signing in, the profile menu at the top, and keeping each person’s cookbook safe in their account.
   ============================================================================
   In this file:
     acctOn     Are accounts available here?
     acct       Who’s signed in on this device.
     PARTS      What gets saved to an account. Kids’ profiles stay on the device.
     blend      Combines two copies of something without losing either.
     take       Puts a saved part into the page.
     token      A fresh pass for talking to the server.
     acctAsk    One request as the person who’s signed in.
     pushAll    Saves whatever changed.
     pullAll    Brings in what changed on another device.
     signIn     Signs in, and brings this device’s recipes along if asked. Stops for a code if two-step sign-in is on.
     step       What a form is waiting for: a code from an email, or one from an authenticator app.
     ideas      Strong passwords to pick from.
     idle       Signs out after 30 quiet minutes, if they asked for that.
     signOut    Saves, then clears this person’s things off the device.
     meMenu     The profile menu.
     V.account  Sign in, create an account, or manage yours.
   ============================================================================ */

/* Accounts need the database. Inside Claude, people already have their own account. */
const acctOn = () => dbOn() && !pdb && !db;

/* Who’s signed in on this device: name, id, passes, the version of each part we last saw, and what still needs saving. */
let acct = load('acct', null),
  acctSay = '',
  acctCode = '',
  acctWait = 0,
  acctBusy = null,
  /* What we’re waiting for, like a code from an email. It’s never saved, because it can hold a password. */
  step = null;
const keepAcct = () => save('acct', acct);

/* What gets saved to an account. Each one says how to put it back into the page. */
const PARTS = {
  'st-me': v => (ST.me = { ...blank(), ...v }),
  memories: v => (MM = v),
  books: v => (BK = v),
  cardnotes: v => (cnotes = v),
  mine: v => (mine = { r: {}, p: [], ...v }),
  meas: v => (meas = Array.isArray(v) ? v : meas),
  culture: v => (cn = { ...cn, ...v }),
  culturepics: v => (cnPix = v),
  rated: () => {},
  rk: () => {}
};

/* Combines two copies without losing either. When both changed the same thing, the newer one wins, or else this device’s. */
const blend = (a, b) => {
  if (a == null) return b;
  if (b == null) return a;
  if (Array.isArray(a) && Array.isArray(b)) {
    const key = x =>
        x && typeof x === 'object' ? x.id || x.code || x.at || JSON.stringify(x) : JSON.stringify(x),
      out = a.map(x => {
        const y = b.find(z => key(z) === key(x));
        return y && typeof x === 'object' ? blend(x, y) : x;
      }),
      have = new Set(a.map(key));
    return [...out, ...b.filter(x => !have.has(key(x)))];
  }
  if (typeof a === 'object' && typeof b === 'object' && !Array.isArray(a) && !Array.isArray(b)) {
    /* A single recipe, book or memory: keep the newer one whole. */
    if (a.id && a.id === b.id) return (+b.at || 0) > (+a.at || 0) ? b : a;
    const o = { ...b };
    for (const k in a) o[k] = k in b ? blend(a[k], b[k]) : a[k];
    return o;
  }
  return a;
};

/* Puts a saved part into this browser and the page. False means the browser is full. */
const take = (k, v) => {
  let ok = true;
  try {
    localStorage.setItem('ws-' + k, JSON.stringify(v));
  } catch {
    ok = false;
  }
  PARTS[k](plain(v));
  return ok;
};

/* Is there anything of someone’s on this device already? */
const onDevice = () => {
  const s = ST.me;
  return !!(
    Object.keys(s.cards).length ||
    Object.values(s.fav).some(Boolean) ||
    Object.keys(s.put).length ||
    s.libs.length ||
    s.lists.length ||
    Object.keys(MM).length ||
    Object.keys(BK).length ||
    mine.f?.length
  );
};

/* One request to Supabase’s sign-in. */
const authAsk = async (path, body, pass) => {
  const r = await fetch(DB_URL.replace(/\/$/, '') + '/auth/v1/' + path, {
      method: 'POST',
      headers: {
        apikey: DB_KEY,
        'Content-Type': 'application/json',
        ...(pass ? { Authorization: 'Bearer ' + pass } : {})
      },
      body: JSON.stringify(body || {}),
      signal: AbortSignal.timeout?.(20000)
    }),
    j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error('auth'), { status: r.status, code: j.error_code });
  return j;
};
/* The address to sign in with. Accounts made before emails have a username. */
const loginMail = n => (n.includes('@') ? n : n + '@accounts.kincooks.invalid');
/* The name to show: the part of an email before the @. */
const acctName = (n = acct?.n) => String(n || '').split('@')[0] || 'Me';

/* A fresh pass for talking to the server. Tabs take turns, so they don’t use up each other’s. */
const token = () => {
  const go2 = async () => {
    const now = load('acct', null);
    if (now && acct && now.uid === acct.uid) Object.assign(acct, { a: now.a, r: now.r, x: now.x });
    if (!acct || acct.out) throw new Error('out');
    if (acct.x > Date.now() + 60000) return acct.a;
    try {
      const j = await authAsk('token?grant_type=refresh_token', { refresh_token: acct.r });
      Object.assign(acct, { a: j.access_token, r: j.refresh_token, x: Date.now() + j.expires_in * 1000 });
      keepAcct();
      return acct.a;
    } catch (e) {
      /* The pass was cancelled, maybe by a new password. Their things stay here until they sign in again. */
      if (e.status >= 400 && e.status < 500 && e.status !== 429) {
        acct.out = 1;
        keepAcct();
        drawMe();
        if (cur === 'account' && !typing()) go(1);
      }
      throw e;
    }
  };
  return navigator.locks ? navigator.locks.request('kc-acct', go2) : go2();
};

/* One request to the database as the person who’s signed in. */
const acctAsk = async (path, body) => {
  const r = await fetch(DB_URL.replace(/\/$/, '') + '/rest/v1/' + path, {
      method: body ? 'POST' : 'GET',
      headers: {
        apikey: DB_KEY,
        Authorization: 'Bearer ' + (await token()),
        ...(body ? { 'Content-Type': 'application/json' } : {})
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout?.(60000)
    }),
    j = await r.json().catch(() => null);
  /* This pass doesn’t work anymore, because they signed out everywhere or changed their password. */
  if (r.status === 401 && acct) {
    acct.out = 1;
    keepAcct();
    drawMe();
  }
  if (!r.ok) throw new Error(j?.message || 'We couldn’t reach your account.');
  return j;
};

/* Their email, whether it’s confirmed, and whether two-step sign-in is on. */
const acctInfo = async () => {
  if (!acctOn() || !acct || acct.out) return;
  const was = JSON.stringify(acct.i || null);
  try {
    const i = await acctAsk('rpc/account_read', {});
    if (!acct || !i) return;
    acct.i = i;
    if (i.email) acct.n = i.email;
    keepAcct();
    drawMe();
    if (JSON.stringify(i) !== was && ['account', 'pro', 'procalc', 'prodiet', 'profridge'].includes(cur) && !typing()) go(1);
  } catch {}
};

/* Saves one part. If another device saved it first, the two are combined and saved again. */
const pushOne = async k => {
  for (let n = 0; n < 4; n++) {
    const v = load(k, null),
      was = JSON.stringify(v);
    if (v === null) {
      delete acct.dirty[k];
      return;
    }
    const r = await acctAsk('rpc/save_item', { item: k, value: v, was: acct.rev[k] || 0 });
    if (!acct) return;
    acct.rev[k] = r.rev;
    if (r.conflict) {
      take(k, k === 'culture' || k === 'rk' ? v : blend(v, r.value));
      keepAcct();
      continue;
    }
    if (JSON.stringify(load(k, null)) === was) {
      delete acct.dirty[k];
      keepAcct();
      return;
    }
  }
};

/* Saves whatever changed. */
const pushAll = async () => {
  if (!acct || acct.out) return;
  acctSay = 'Saving…';
  drawMe();
  try {
    for (const k of Object.keys(acct.dirty)) if (PARTS[k]) await pushOne(k);
    if (acct) {
      acct.at = Date.now();
      keepAcct();
    }
    acctSay = '';
  } catch (e) {
    acctSay = /[.]$/.test(e?.message)
      ? e.message
      : 'We couldn’t reach your account. Your changes are safe on this device, and we’ll try again.';
  }
  drawMe();
};

/* Brings in what changed on another device, then saves anything waiting here. */
const pullAll = async () => {
  if (!acct || acct.out) return;
  let news = 0;
  try {
    const a = await acctAsk('saved_items?select=item,rev');
    for (const { item: k, rev } of a) {
      if (!acct || !PARTS[k] || acct.rev[k] === rev) continue;
      const [x] = await acctAsk('saved_items?select=value,rev&item=eq.' + k);
      if (!x || !acct) continue;
      const v =
        acct.dirty[k] && load(k, null) !== null
          ? k === 'culture' || k === 'rk'
            ? load(k, null)
            : blend(load(k, null), x.value)
          : x.value;
      if (!take(k, v))
        acctSay =
          'This device is out of space, so some photos may not show here. They’re safe in your account.';
      acct.rev[k] = x.rev;
      keepAcct();
      news = 1;
    }
  } catch {}
  if (news && !typing() && !$('dialog[open]')) go(1);
  await pushAll();
};

/* One sync at a time. */
const sync = fn => (acctBusy = (acctBusy || Promise.resolve()).then(fn, fn));

/* Whenever something is saved in this browser, save it to the account a moment later. */
onSave = k => {
  if (!acct || !PARTS[k]) return;
  if (!acct.dirty[k]) {
    acct.dirty[k] = 1;
    keepAcct();
  }
  clearTimeout(acctWait);
  acctWait = setTimeout(() => sync(pushAll), 1500);
};

/* Signs in. “bring” adds what’s already on this device to the account. “short” signs out after 30 quiet minutes.
   It answers false when two-step sign-in is on, and the page asks for the code. */
const signIn = async (name, password, bring, short = acct?.short) => {
  name = name.trim().toLowerCase();
  const j = await authAsk('token?grant_type=password', { email: loginMail(name), password }),
    two = j.user.factors?.find(f => f.status === 'verified' && f.factor_type === 'totp');
  if (two) {
    step = { k: 'two', n: name, f: two.id, a: j.access_token, bring, short };
    return false;
  }
  await signedIn(name, j, bring, short);
  return true;
};

/* Checks a code from an authenticator app. Gives back a full pass. */
const twoCheck = async (factor, code, pass) => {
  const c = await authAsk(`factors/${factor}/challenge`, {}, pass);
  return authAsk(`factors/${factor}/verify`, { challenge_id: c.id, code: String(code).replace(/\D/g, '') }, pass);
};

/* They’re in. Puts their things on this device. */
const signedIn = async (name, j, bring, short) => {
  const same = acct?.uid === j.user.id;
  if (acct && !same && Object.keys(acct.dirty).length) {
    authAsk('logout?scope=local', {}, j.access_token).catch(() => {});
    throw new Error('other');
  }
  step = null;
  if (!same && (acct || !bring)) wipe();
  acct = {
    n: name,
    uid: j.user.id,
    a: j.access_token,
    r: j.refresh_token,
    x: Date.now() + j.expires_in * 1000,
    rev: same ? acct.rev : {},
    dirty: same ? acct.dirty : {},
    at: 0,
    ...(short ? { short: 1 } : {})
  };
  save('seen', Date.now());
  if (!same && bring) for (const k in PARTS) if (load(k, null) !== null) acct.dirty[k] = 1;
  keepAcct();
  drawMe();
  /* No longer waiting in the list of other adults on this device. */
  const others = load('accts', {});
  if (others[acct.uid]) {
    delete others[acct.uid];
    save('accts', others);
  }
  await sync(pullAll);
  acctInfo();
  circLoad();
  kinLoad();
};

/* Clears one person’s things off this device. Kids’ profiles and settings stay. */
const wipe = () => {
  for (const k in PARTS) {
    try {
      localStorage.removeItem('ws-' + k);
    } catch {}
  }
  ST.me = blank();
  MM = {};
  BK = {};
  cnotes = {};
  mine = { r: {}, p: [] };
  cnPix = {};
};

/* Saves, then signs out. If something couldn’t be saved, it asks first. */
const signOut = async (force, all) => {
  clearTimeout(acctWait);
  await sync(pushAll);
  if (Object.keys(acct?.dirty || {}).length && !force) return false;
  try {
    if (!acct.out) await authAsk('logout?scope=' + (all ? 'global' : 'local'), {}, await token());
  } catch {}
  wipe();
  acct = null;
  save('acct', null);
  location.hash = 'home';
  location.reload();
  return true;
};

/* On a shared computer, signs out after 30 quiet minutes, even if the page was closed in between. Nothing unsaved is thrown away. */
const QUIET = 18e5;
let seenAt = 0;
const idle = () => {
  if (acct?.short && !acct.out && Date.now() - load('seen', Date.now()) > QUIET) signOut();
};
const acctSeen = () => {
  if (!acct?.short || Date.now() - seenAt < 20000) return;
  idle();
  seenAt = Date.now();
  save('seen', seenAt);
};
['pointerdown', 'keydown', 'scroll'].forEach(e => addEventListener(e, acctSeen, { passive: true, capture: true }));
setInterval(idle, 60000);

/* Short, common words for passwords. Six of them, picked at random, would take far too long to guess. */
const WORDLIST =
  'acorn amber anchor apple apron arrow atlas autumn bagel bakery balloon bamboo banjo barley basil basket beacon berry birch biscuit blanket blossom bonfire bottle branch brass breeze bridge bronze brook bucket butter button cabin cactus camel candle canoe canyon carrot castle cedar celery cello chalk cheddar cherry chestnut cider cinnamon citrus clover cobalt coconut comet copper coral cotton cracker cranberry crater cricket crimson crystal cumin curtain cushion daisy dolphin donkey dragon drizzle drum dumpling eagle easel ember engine fabric falcon feather fennel fern fiddle fig flannel flute forest fossil fountain fudge galaxy garden garlic gazebo ginger glacier goblet granite grape gravel guitar hammock harbor harvest hazel hedge helmet heron hickory honey horizon igloo indigo island ivory jacket jasmine jelly jungle kettle kitten ladder lagoon lantern lavender lemon lentil lilac linen lobster locket lumber magnet mango maple marble meadow melon mint mitten mosaic muffin mustard napkin nectar noodle nutmeg oatmeal ocean olive onion orbit orchard otter oven paddle papaya paprika parade parsley pasture peach peanut pebble pecan pelican pepper piano pickle pillow pine pistachio plum pocket pollen popcorn poppy potato prairie pretzel pumpkin puzzle quartz quilt rabbit radish raisin ranch raven ribbon river rocket rosemary saddle saffron sage salmon sandal saucer scarf sesame shadow shovel silver skillet sparrow spinach spoon spruce squash stable starfish sugar summit sunrise syrup teapot thimble thistle thunder thyme timber toffee tomato trumpet tulip tunnel turnip turtle vanilla velvet violet violin waffle wagon walnut walrus willow window winter wizard wooden yellow yogurt zebra'.split(
    ' '
  );
/* A fair random number below n. */
const dice = n => {
  const top = 2 ** 32 - (2 ** 32 % n),
    a = new Uint32Array(1);
  do crypto.getRandomValues(a);
  while (a[0] >= top);
  return a[0] % n;
};
/* Two passwords made of words, and one of random characters for a password manager. */
const ideas = () => {
  const words = () => {
      const a = [];
      while (a.length < 6) {
        const w = WORDLIST[dice(WORDLIST.length)];
        if (!a.includes(w)) a.push(w);
      }
      return a.join('-') + '-' + (10 + dice(90));
    },
    L = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789',
    bit = () => Array.from({ length: 5 }, () => L[dice(L.length)]).join('');
  return [words(), words(), [bit(), bit(), bit(), bit()].join('-')];
};

/* The recovery code box, shown once after it’s made. */
const codeBox = () =>
  acctCode
    ? `<section class="card man" id="codeBox" style="margin-top:20px"><h2>Save your recovery code</h2><p>This gets you back in if you forget your password or lose the phone with your sign-in codes. We can’t look it up for you, so write it down or print it now, and keep it somewhere safe.</p><p class="rcode" translate="no">${acctCode}</p><div class="row"><button data-me="copy">Copy it</button><button data-me="gotcode">I saved it</button></div></section>`
    : '';

/* What to say when something goes wrong. */
const ACCT_NO = {
  email: 'That doesn’t look like an email address. Check it and try again.',
  name: 'Type the email you signed up with. If you have an older account, type your username.',
  taken: 'That email already has an account. Sign in instead.',
  short: 'Pick a longer password, at least 15 characters. A few random words work well.',
  long: 'That password is a little too long. Keep it under 72 characters.',
  weak: 'That password is too easy to guess. Try a few random words, or tap “Suggest a strong password.”',
  leaked: 'That password has shown up in a data leak somewhere else, so it isn’t safe to use. Please pick a different one.',
  password: 'That email and password don’t match. Check them and try again.',
  code: 'That email and recovery code don’t match. Check them and try again.',
  mailcode: 'That code isn’t right, or it ran out. Check the newest email from us, or send a new code.',
  twocode: 'That code isn’t right. Codes change every 30 seconds, so type the newest one.',
  two: 'Please sign out, sign in again with your code, and then try this.',
  nomail: 'We can’t send emails just yet. If you’ve forgotten your password, use your recovery code.',
  slow: 'That’s a lot of tries. Please wait an hour, then try again.',
  other:
    'Someone else’s changes on this device haven’t been saved yet. Ask them to sign in first, then sign out.',
  busy: 'We couldn’t reach the server. Check your connection and try again in a minute.'
};

/* The profile button and menu. */
const COOKTABS = [
  ['libs', 'My Cookbook'],
  ['box', 'Recipe Box'],
  ['fav', 'My Favorites'],
  ['lists', 'My Lists'],
  ['us', 'My Family'],
  ['mk', 'My Kids'],
  ['kin', 'My People'],
  ['fam', 'My Circles']
];
/* Plans and payments, in the same menu. The pages are in 34d-billing.js. */
const BILLS = [
  ['myplans', 'My Plans'],
  ['payments', 'Payments'],
  ['orders', 'Order History']
];
const drawMe = () => {
  const b = $('#meBtn');
  if (!b) return;
  b.hidden = kids;
  const inn = acctOn() && acct;
  $('#meName').innerHTML = inn
    ? `<span translate="no">${esc(acctName())}</span>`
    : '<span class="mycb">My </span>Cookbook';
  const news = kids ? 0 : circNews().length + kinNews();
  b.setAttribute(
    'aria-label',
    (inn ? `${acctName()}: my cookbook and account` : 'My Cookbook and sign in') +
      (news ? `, ${news} new from my people and circles` : '')
  );
  $('#meFace').innerHTML = inn
    ? esc(acctName()[0].toUpperCase())
    : '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.500 3.500-7 8-7s8 2.500 8 7"/></svg>';
  const bad = inn && (acct.out || acctSay.startsWith('We ') || acctSay.startsWith('Your cookbook is full'));
  $('#meDot').hidden = !bad && !news;
  $('#meDot').textContent = bad || !news ? '' : Math.min(news, 99);
  $('#meDot').classList.toggle('num', !bad && !!news);
  const p = $('#acctState');
  if (p) p.textContent = acctState();
};
const acctState = () =>
  !acct
    ? ''
    : acct.out
      ? 'You were signed out, maybe because your password changed. Sign in again to keep saving.'
      : acctSay ||
        (Object.keys(acct.dirty).length
          ? 'Saving…'
          : `Everything is saved to your account${acct.at ? `, as of ${new Date(acct.at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}` : ''}.`);
const meMenu = on => {
  const m = $('#meMenu'),
    b = $('#meBtn');
  b.setAttribute('aria-expanded', !!on);
  if (!on) {
    m.hidden = true;
    return;
  }
  const inn = acctOn() && acct;
  m.innerHTML = `${inn ? `<p class="mh">Signed in as <b translate="no">${esc(acct.n)}</b></p>` : ''}${COOKTABS.filter(
    ([k]) => k !== 'fam'
  )
    .map(
      ([k, n]) =>
        `<a href="#kitchen" data-me="tab" data-v="${k}"${cur === 'kitchen' && ktab === k ? ' aria-current="page"' : ''}>${n}${k === 'mk' && toCheck() ? ` <i class="newtag">${toCheck()} to check</i>` : ''}${k === 'kin' && kinNews() ? ` <i class="newtag">${kinNews()} new</i>` : ''}</a>`
    )
    .join(
      ''
    )}<a href="#shopping"${cur === 'shopping' ? ' aria-current="page"' : ''}>Shopping List</a><a href="#box">Add a Recipe</a>${circMenu()}${acctOn() ? `<hr>${BILLS.map(([h, n]) => `<a href="#${h}"${cur === h ? ' aria-current="page"' : ''}>${n}</a>`).join('')}${inn ? `<a href="#account">My Account</a>${acct.out ? '<a href="#account">Sign In Again</a>' : '<button data-me="out">Sign Out</button>'}` : '<a href="#account">Sign In or Create an Account</a>'}` : ''}`;
  m.hidden = false;
  const r = b.getBoundingClientRect(),
    w = document.documentElement.clientWidth;
  m.style.left = Math.max(8, Math.min(r.right - m.offsetWidth, w - m.offsetWidth - 8)) + 'px';
};

/* Opening, closing and using the profile menu. */
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-me]'),
    btn = e.target.closest('#meBtn');
  if (btn) {
    meMenu($('#meMenu').hidden);
    return;
  }
  if (!e.target.closest('#meMenu') || e.target.closest('#meMenu a')) meMenu(0);
  if (!b) return;
  const a = b.dataset.me;
  if (a === 'tab') {
    ktab = b.dataset.v;
    if (location.hash === '#kitchen') go(1);
  } else if (a === 'copy') {
    try {
      await navigator.clipboard.writeText(acctCode);
      b.textContent = 'Copied';
    } catch {
      b.textContent = 'Copy didn’t work. Please write it down.';
    }
  } else if (a === 'ccode') clipTo(b, ST.me.circles[+b.dataset.v]?.code || '');
  else if (a === 'gotcode') {
    acctCode = '';
    go(1);
  } else if (a === 'out' || a === 'outnow') {
    b.disabled = true;
    b.textContent = 'Saving, then signing out…';
    if (!(await signOut(a === 'outnow'))) {
      acctSay = 'Some changes aren’t saved to your account yet.';
      location.hash = 'account';
      go(1);
      meMenu(0);
      $('#outAsk').hidden = false;
      $('#outAsk button').focus();
    }
  } else if (a === 'outall') {
    b.disabled = true;
    b.textContent = 'Signing out everywhere…';
    if (!(await signOut(false, true))) {
      b.disabled = false;
      b.textContent = 'Some changes aren’t saved yet. Try again';
    }
  } else if (a === 'stay') $('#outAsk').hidden = true;
  else if (a === 'suggest') {
    const o = $('.sugs', b.closest('.pwnew'));
    o.innerHTML = `<p class="small">Tap one to use it, then save it in your password manager or write it down. We can’t look it up later.</p>${ideas()
      .map(x => `<button type="button" data-me="usepw" data-v="${x}" translate="no">${x}</button>`)
      .join('')}`;
    b.textContent = 'Show me others';
  } else if (a === 'usepw') {
    const w = b.closest('.pwnew'),
      i = $('input', w);
    i.value = b.dataset.v;
    i.type = 'text';
    const t = $('[data-show]', i.form);
    if (t) t.checked = true;
    $$('.sugs button', w).forEach(x => x.setAttribute('aria-pressed', x === b));
  } else if (a === 'nostep') {
    if (step?.k === 'two') authAsk('logout?scope=local', {}, step.a).catch(() => {});
    step = null;
    go(1);
  } else if (a === 'resend') {
    b.disabled = true;
    const r = await dbCall('account', { act: { confirm: 'signup', newpass: 'reset', emailcode: 'email' }[step.k], name: step.n, password: step.p, mail: step.to, pass: step.pass }).catch(() => ({}));
    $('.amsg', b.closest('form')).textContent = r.ok ? 'We sent a new code. The old one won’t work anymore.' : ACCT_NO[r.reason] || ACCT_NO.busy;
    setTimeout(() => (b.disabled = false), 30000);
  }
  if (a === 'savefile') {
    const o = { kincooks: 1, at: Date.now(), parts: {} };
    for (const k in PARTS) if (k !== 'rk' && load(k, null) !== null) o.parts[k] = load(k, null);
    const l = document.createElement('a');
    l.href = URL.createObjectURL(new Blob([JSON.stringify(o)], { type: 'application/json' }));
    l.download = 'my-kincooks-cookbook.json';
    l.click();
    setTimeout(() => URL.revokeObjectURL(l.href), 5000);
  }
});
document.addEventListener('keydown', e => {
  const m = $('#meMenu');
  if (m.hidden) {
    if (e.target.id === 'meBtn' && e.key === 'ArrowDown') {
      e.preventDefault();
      meMenu(1);
      $('a', m).focus();
    }
    return;
  }
  if (e.key === 'Escape') {
    meMenu(0);
    $('#meBtn').focus();
  } else if (/^Arrow(Up|Down)$/.test(e.key)) {
    e.preventDefault();
    const a = $$('a,button', m),
      n = a.indexOf(document.activeElement);
    a[(n + (e.key === 'ArrowDown' ? 1 : -1) + a.length) % a.length].focus();
  }
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('#meMenu,#meBtn')) meMenu(0);
});
addEventListener('resize', () => meMenu(0));

/* A password box with a “Show” tick. New passwords also get suggestions. Pasting always works, so password managers do too. */
const passBox = (label, name, auto) => {
  const fresh = auto === 'new-password',
    l = `<label>${label}<input name="${name}" type="password" required ${fresh ? 'minlength="15"' : ''} maxlength="72" autocomplete="${auto}" autocapitalize="none" spellcheck="false">${fresh ? '<span class="small">At least 15 characters. A few random words work well.</span>' : ''}</label>`;
  return fresh ? `<div class="pwnew">${l}<button type="button" data-me="suggest">Suggest a strong password</button><div class="sugs" role="group" aria-label="Password ideas" aria-live="polite"></div></div>` : l;
};
const showBox = '<label class="row ck"><input type="checkbox" data-show> Show the password</label>';
const mailBox = (label = 'Email', name = 'n', v = '') => `<label>${label}<input name="${name}" type="email" required maxlength="254" autocomplete="email" autocapitalize="none" spellcheck="false" value="${esc(v)}"></label>`;
/* For signing in. An older account may still have a username. */
const nameBox = (v = '') => `<label>Email<input name="n" required minlength="3" maxlength="254" inputmode="email" autocomplete="username" autocapitalize="none" spellcheck="false" value="${esc(v)}"><span class="small">Older account? Your username still works.</span></label>`;
const msgBox = '<p role="status" class="amsg"></p>';
const codeIn = (label, n) => `<label>${label}<input name="c" required inputmode="numeric" autocomplete="one-time-code" maxlength="${n + 3}" pattern="[0-9 ]{${n},${n + 3}}" title="${n} numbers" spellcheck="false" class="codein"></label>`;

/* The form for a code we’re waiting on. */
const stepBox = () => {
  if (!step) return '';
  const back = '<button type="button" data-me="nostep">Cancel</button>';
  if (step.k === 'two')
    return `<form class="card mint g stepf" data-af="two"><h2>One more step</h2><p>Open your authenticator app and type the 6-digit code for KinCooks.</p>${codeIn('Sign-in code', 6)}<div class="row"><button class="pri">Sign in</button>${back}</div>${msgBox}<p class="small">Lost your phone? Cancel, then open “Forgot your password?” and use your recovery code.</p></form>`;
  const to = step.to || step.n;
  return `<form class="card mint g stepf" data-af="${step.k}"><h2>Check your email</h2><p>${step.k === 'newpass' ? `If <b translate="no">${esc(to)}</b> has an account, we sent it an 8-digit code.` : `We sent an 8-digit code to <b translate="no">${esc(to)}</b>.`} It works for 15 minutes. If you don’t see it, look in your spam folder.</p>${codeIn('Code from the email', 8)}${step.k === 'newpass' ? passBox('New password', 'p', 'new-password') + showBox : ''}<div class="row"><button class="pri">${{ confirm: 'Create my account', newpass: 'Set my new password', emailcode: 'Confirm my email' }[step.k]}</button><button type="button" data-me="resend">Send a new code</button>${back}</div>${msgBox}</form>`;
};

/* Turning on two-step sign-in: a square to scan, and the same key to type. */
const twoBox = () => {
  const on = acct.i?.two;
  if (step?.k === 'twoon') {
    const q = qrcode(0, 'M');
    q.addData(step.uri);
    q.make();
    return `<section class="card mint g stepf"><h2>Scan this with your app</h2><p>Open your authenticator app, add an account and point your camera at this square.</p><div class="qrb">${q.createSvgTag({ cellSize: 5, margin: 20, scalable: true })}</div><p>On this same phone? Type this key into the app instead:</p><p class="rcode" translate="no">${esc(step.secret.match(/.{1,4}/g).join(' '))}</p><form class="g" data-af="twoon">${codeIn('Now type the 6-digit code it shows', 6)}<div class="row"><button class="pri">Turn it on</button><button type="button" data-me="nostep">Cancel</button></div>${msgBox}</form></section>`;
  }
  return `<details class="card"><summary><b>Two-step sign-in${on ? ': on' : ''}</b></summary><form class="g" data-af="${on ? 'twooff' : 'twostart'}" style="margin-top:14px">${
    on
      ? `<p>Signing in takes your password and a code from your authenticator app. To turn it off, type a code.</p>${codeIn('Code from your app', 6)}<button>Turn it off</button>`
      : '<p>Add a second lock. After your password, you’ll type a code from a free app like Google Authenticator, Microsoft Authenticator or 1Password. Someone who steals your password still can’t get in.</p><button class="pri">Set it up</button>'
  }${msgBox}</form></details>`;
};

/* Their email: add one, confirm it or change it. */
const emailCard = () => {
  const i = acct.i;
  if (!i || step?.k === 'emailcode') return '';
  const form = `<form class="g" data-af="email" style="margin-top:14px">${mailBox(i.email ? 'Email' : 'Your email', 'mail', i.email || '')}${passBox('Your password', 'p', 'current-password')}${showBox}<button class="pri">Send me a code</button>${msgBox}</form>`;
  return i.ok
    ? `<details class="card"><summary><b>Change my email</b></summary><p style="margin-top:12px">Yours is <b translate="no">${esc(i.email)}</b>.</p>${form}</details>`
    : `<section class="card man"><h2>${i.email ? 'Confirm your email' : 'Add your email'}</h2><p>${i.email ? 'We’ll send a code to make sure it’s yours.' : 'You’ll sign in with it from now on, and your username will still work.'} You need a confirmed email to reset your password, and to get KinCooks Pro and its renewal reminders.</p>${form}</section>`;
};

/* The account page. */
V.account = () => {
  const keep = `<section class="card"><h2>Back up my cookbook</h2><p><b>Download a backup</b> saves a copy of all your recipes to this device. It’s a good habit every month or so.</p><p style="margin-top:8px"><b>Restore from a backup</b> brings your recipes back from a copy you downloaded before. It won’t erase anything you have now.</p><div class="row" style="margin-top:12px"><button data-me="savefile">Download a backup</button><label class="btn">Restore from a backup<input type="file" id="putBack" accept="application/json,.json" class="vh"></label></div><p role="status" class="amsg" id="backMsg"></p></section>`;
  if (!acctOn())
    return `<div class="w sec"><h1>My account</h1><p>${pdb || db ? 'Your cookbook is already saved to your account here.' : 'Accounts aren’t turned on yet. Your cookbook is saved on this device.'}</p><div class="g two" style="margin-top:22px">${keep}</div></div>`;
  if (!acct || acct.out) {
    if (step) return `<div class="w sec"><h1>${step.k === 'confirm' ? 'Almost there' : 'Welcome back'}</h1>${stepBox()}</div>`;
    return `<div class="w sec"><h1>${acct?.out ? 'Welcome back' : 'Keep your cookbook for good'}</h1><p>${acct?.out ? `Sign in as <b translate="no">${esc(acct.n)}</b> to keep saving. Your recipes are still on this device.` : 'Every adult gets their own free account. Make one and your cookbook goes with you. Lose your phone, clear your browser or switch to a laptop, and it’s all still there.'}</p><div class="g two" style="margin-top:22px;align-items:start"><form class="card g" data-af="in"><h2>Sign in</h2>${nameBox(acct?.n)}${passBox('Password', 'p', 'current-password')}${showBox}<label class="row ck"><input type="checkbox" name="short"><span>This is a shared computer. Sign me out after 30 quiet minutes.</span></label>${!acct && onDevice() ? '<label class="row ck"><input type="checkbox" name="bring" checked> Add the recipes on this device to my account</label>' : ''}<button class="pri">Sign in</button>${msgBox}</form><form class="card mint g" data-af="up"><h2>Create an account</h2>${mailBox()}<p class="small">Other people on KinCooks can’t see your email.</p>${passBox('Password', 'p', 'new-password')}${showBox}<label class="row ck"><input type="checkbox" name="ok" required><span>I’m 18 or older, and I agree to the <a href="#terms">terms</a> and <a href="#privacy">privacy policy</a>.</span></label><button class="pri">Create my account</button>${msgBox}</form></div><details class="card" style="margin-top:20px"><summary><b>Forgot your password?</b></summary><div class="g two" style="margin-top:14px;align-items:start"><form class="g" data-af="reset"><h3>Get a code by email</h3>${mailBox()}<button class="pri">Email me a code</button>${msgBox}</form><form class="g" data-af="recover"><h3>Use your recovery code</h3><p>It’s the one you saved when you made your account. This also turns off two-step sign-in, in case you lost your phone.</p>${nameBox()}<label>Recovery code<input name="c" required maxlength="40" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXXX-XXXXX-XXXXX-XXXXX"></label>${passBox('New password', 'p', 'new-password')}${showBox}<button class="pri">Set my new password</button>${msgBox}</form></div></details><div class="g two" style="margin-top:20px;align-items:start">${adultsBox()}${keep}</div></div>`;
  }
  return `<div class="w sec"><h1>Hi, <span translate="no">${esc(acctName())}</span></h1><p id="acctState" role="status">${acctState()}</p><div class="card stopb" id="outAsk" hidden style="margin-top:14px"><h2>Some changes aren’t saved yet</h2><p>If you sign out now, they’ll be gone from this device. Stay signed in and we’ll keep trying.</p><div class="row" style="margin-top:12px"><button class="pri" data-me="stay">Stay signed in</button><button data-me="outnow">Sign out anyway</button></div></div>${codeBox()}${step?.k === 'emailcode' ? stepBox() : ''}${load('kinjoin', '') ? `<section class="card mint" style="margin-top:20px"><h2>Your invite is waiting</h2><p>${acctCode ? 'Save your recovery code first, then finish' : 'Finish'} linking your cookbooks.</p><a class="btn pri" href="#join-${esc(load('kinjoin', ''))}" style="margin-top:12px">Open the invite</a></section>` : ''}<div class="g two" style="margin-top:22px;align-items:start">${acct.i && !acct.i.ok ? emailCard() : ''}<section class="card mint"><h2>What’s in your account</h2><p>Your recipe box, libraries, favorites, lists, circles, notes, memories, printed cookbooks, measures, reviews and Kitchen Travel Guide plans. Sign in on any device to see them.</p><p style="margin-top:10px"><b>Kids’ profiles</b> stay on this device only. We don’t send anything about your children to our server from Kids Mode.</p><div class="row" style="margin-top:14px"><a class="btn pri" href="#kitchen">Open My Cookbook</a><button data-me="out">Sign out</button></div><p class="small" style="margin-top:10px">Signing out clears your cookbook off this device, so it’s safe to share a computer. It comes back when you sign in.</p></section>${twoBox()}${acct.i?.ok ? emailCard() : ''}${adultsBox()}${keep}<details class="card"><summary><b>Change my password</b></summary><form class="g" data-af="change" style="margin-top:14px">${passBox('Current password', 'p', 'current-password')}${passBox('New password', 'f', 'new-password')}${showBox}<button class="pri">Change it</button><p class="small">This signs you out on your other devices.</p>${msgBox}</form></details><details class="card"><summary><b>Sign out everywhere</b></summary><p style="margin-top:12px">Lost a phone or used someone else’s computer? This signs you out on every device, and this one too.</p><button data-me="outall" style="margin-top:12px">Sign out everywhere</button></details><details class="card"><summary><b>Get a new recovery code</b></summary><form class="g" data-af="code" style="margin-top:14px"><p>The old code will stop working.</p>${passBox('Password', 'p', 'current-password')}${showBox}<button class="pri">Make a new code</button>${msgBox}</form></details><details class="card"><summary><b>Delete my account</b></summary><form class="g" data-af="delete" style="margin-top:14px"><p>This erases your account and everything saved in it, for good. Download a backup first if you want to keep your recipes. Everything you shared with your people and circles goes too, and you’ll be unlinked. Recipes you shared with everyone stay up unless you take them down first.</p>${passBox('Password', 'p', 'current-password')}<label class="row ck"><input type="checkbox" required> Yes, erase it all</label><button>Delete my account</button>${msgBox}</form></details></div></div>`;
};

/* Where to go after signing in. An invite or a plan may have brought them here. */
const afterIn = () => {
  ktab = 'libs';
  const inv = load('kinjoin', ''),
    want = load('prowant', '');
  save('prowant', '');
  location.hash = inv ? 'join-' + inv : want ? want : 'kitchen';
};
/* Draws the page again from the top, and puts the cursor in the code box if there is one. */
const acctDraw = () => {
  go(1);
  scrollTo(0, 0);
  $('.codein')?.focus({ preventScroll: true });
};

/* Signing in, creating an account and managing it. */
document.addEventListener('submit', async e => {
  const f = e.target,
    a = f.dataset?.af;
  if (!a) return;
  e.preventDefault();
  const v = Object.fromEntries(new FormData(f)),
    b = $('button:not([type])', f),
    m = $('.amsg', f),
    say = t => {
      b.disabled = false;
      m.textContent = t;
      m.scrollIntoView({ block: 'nearest' });
    };
  b.disabled = true;
  m.textContent = 'One moment…';
  const twoStep = ['two', 'twoon', 'twooff'].includes(a),
    oops = x =>
      say(
        x?.message === 'other'
          ? ACCT_NO.other
          : x?.status === 429
            ? 'That’s a lot of tries. Please wait a few minutes, then try again.'
            : twoStep && x?.status >= 400 && x.status < 500
              ? ACCT_NO.twocode
              : x?.status === 400
                ? ACCT_NO.password
                : ACCT_NO.busy
      );
  /* Nobody signs in with a page that’s drawing itself again. */
  document.activeElement?.blur();
  try {
    const name = (step?.n || v.n || acct?.n || '').trim().toLowerCase();
    if (a === 'in') return (await signIn(name, v.p, !!v.bring, !!v.short)) ? afterIn() : acctDraw();
    if (a === 'two') {
      const s = step;
      await signedIn(s.n, await twoCheck(s.f, v.c, s.a), s.bring, s.short);
      if (acctCode) return acctDraw();
      return afterIn();
    }
    /* Two-step sign-in: start, finish and turn off. */
    if (a === 'twostart') {
      const t = await authAsk('factors', { factor_type: 'totp', friendly_name: 'App ' + Date.now(), issuer: 'KinCooks' }, await token());
      step = { k: 'twoon', f: t.id, uri: t.totp.uri, secret: t.totp.secret };
      go(1);
      $('.stepf')?.scrollIntoView({ block: 'nearest' });
      return;
    }
    if (a === 'twoon' || a === 'twooff') {
      const pass = await token(),
        id = step?.f || (await authUser(pass)).factors?.find(x => x.status === 'verified')?.id,
        j = await twoCheck(id, v.c, pass);
      Object.assign(acct, { a: j.access_token, r: j.refresh_token, x: Date.now() + j.expires_in * 1000 });
      if (a === 'twooff') await authUser(j.access_token, 'factors/' + id, 'DELETE');
      step = null;
      acct.i = { ...acct.i, two: a === 'twoon' };
      keepAcct();
      go(1);
      $('#acctState').textContent = a === 'twoon' ? 'Two-step sign-in is on. Keep your recovery code safe, in case you lose your phone.' : 'Two-step sign-in is off.';
      scrollTo(0, 0);
      return;
    }
    const act = { up: 'signup' }[a] || a,
      pw = step?.p || v.p,
      pass = acct && !acct.out ? await token() : undefined,
      r = await dbCall('account', { act, name, password: pw, code: v.c, fresh: v.f, mail: step?.to || v.mail, pass });
    if (!r.ok) return say(ACCT_NO[r.reason] || ACCT_NO.busy);
    if (r.step === 'code') {
      step = { k: { up: 'confirm', reset: 'newpass', email: 'emailcode' }[a], n: name, p: a === 'reset' ? '' : pw, to: a === 'email' ? v.mail.trim().toLowerCase() : '', pass };
      return acctDraw();
    }
    if (a === 'delete') {
      wipe();
      acct = null;
      save('acct', null);
      location.hash = 'home';
      location.reload();
      return;
    }
    if (r.code) acctCode = r.code;
    if (a === 'emailcode') {
      step = null;
      await acctInfo();
      go(1);
      $('#acctState').textContent = 'Your email is confirmed. Sign in with it from now on.';
      scrollTo(0, 0);
      return;
    }
    if (['up', 'confirm', 'recover', 'newpass'].includes(a)) {
      step = null;
      if (await signIn(name, pw, a === 'up' || a === 'confirm' || (!acct && onDevice()))) {
        if (!acctCode) return afterIn();
      }
      return acctDraw();
    }
    if (a === 'change') {
      /* With two-step sign-in, the page asks for a code next. */
      acct.out = 1;
      keepAcct();
      if (!(await signIn(name, v.f, false))) return acctDraw();
      go(1);
      $('#acctState').textContent = 'Your password is changed. ' + acctState();
      return;
    }
    acctDraw();
  } catch (x) {
    /* The account was made, but signing in hit a snag. Never lose the code. */
    if (acctCode && !acct) {
      say(
        `Your account is ready, but we couldn’t sign you in yet. Save this recovery code: ${acctCode}. Then sign in.`
      );
      return;
    }
    oops(x);
  }
});

/* Reads the signed-in person from Supabase’s sign-in, or takes away their authenticator app. */
const authUser = async (pass, path = 'user', method = 'GET') => {
  const r = await fetch(DB_URL.replace(/\/$/, '') + '/auth/v1/' + path, { method, headers: { apikey: DB_KEY, Authorization: 'Bearer ' + pass }, signal: AbortSignal.timeout?.(20000) });
  if (!r.ok) throw Object.assign(new Error('auth'), { status: r.status });
  return r.json().catch(() => ({}));
};

/* Showing a password, and putting a downloaded cookbook back. */
document.addEventListener('change', async e => {
  if (e.target.matches('[data-show]'))
    $$('input[name="p"],input[name="f"]', e.target.form).forEach(
      x => (x.type = e.target.checked ? 'text' : 'password')
    );
  if (e.target.id === 'putBack' && e.target.files[0]) {
    const m = $('#backMsg');
    try {
      const o = JSON.parse(await e.target.files[0].text());
      if (o.kincooks !== 1 || typeof o.parts !== 'object') throw 0;
      for (const k in PARTS)
        if (k !== 'rk' && o.parts[k] && typeof o.parts[k] === 'object') {
          take(k, k === 'culture' ? load(k, o.parts[k]) : blend(load(k, null), o.parts[k]));
          onSave(k);
        }
      m.textContent = 'Your backup is restored. Anything you already had is still here too.';
    } catch {
      m.textContent =
        'That isn’t a KinCooks backup. Pick the file called “my-kincooks-cookbook” that you downloaded from here.';
    }
    e.target.value = '';
  }
});

/* Another tab changed something, so this one catches up. */
addEventListener('storage', e => {
  const k = e.key?.replace(/^ws-/, '');
  if (k === 'acct') {
    const n = load('acct', null);
    if (n?.uid !== acct?.uid) return location.reload();
    acct = n;
    drawMe();
  } else if (PARTS[k] && e.newValue) {
    try {
      PARTS[k](JSON.parse(e.newValue));
    } catch {}
  }
});

/* Checks for changes when someone comes back to the page, and when the internet returns. */
const acctCheck = () => {
  idle();
  if (acctOn() && acct && !document.hidden) sync(pullAll).then(acctInfo).then(circLoad).then(kinLoad);
};
document.addEventListener('visibilitychange', acctCheck);
addEventListener('online', acctCheck);
