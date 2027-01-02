/* ============================================================================
   KINCOOKS  |  MY PEOPLE
   Links two adults’ profiles, like partners or friends. They can open each other’s cookbooks and send single recipes.
   Each person has their own account. Nobody is linked until both say yes, and either one can unlink any time.
   Nobody can search for anyone here. People only connect with an invite that works once.
   ============================================================================
   In this file:
     KIND        What people can be to each other.
     kin         My profile, my people, open invites and recipes sent either way.
     kinLoad     Reads all of that from the server.
     kinNews     How many new people and recipes there are.
     kinCode     Finds the code in whatever someone pasted.
     kinTab      The My People tab.
     kinSend     The “send it to one person” part of the Organize window.
     V.join      Answering an invite.
     V.cook      Someone’s cookbook.
     adultsBox   The adults who share this device, and switching between them.
   ============================================================================ */

/* What people can be to each other: [the choice, how it reads in a sentence]. */
const KIND = {
  partner: ['Partner', 'as partners'],
  friend: ['Friend', 'as friends'],
  family: ['Family', 'as family']
};

const kinBlank = () => ({ me: null, people: [], invites: [], recipes: [], now: '' });
let kin = kinBlank(),
  kinGot = 0,
  kinSay = '',
  kinBusy = null,
  kinEdit = 0,
  /* What was new when the tab was opened, so it doesn’t vanish while someone reads it. */
  kinFresh = new Set(),
  /* Cookbooks we’ve opened: { at, b } or { at, no }. And the invite being answered. */
  kinBooks = {},
  kinLib = '',
  kinAsk = { code: '' };

/* Needs an account, the same as circles. */
const kinOn = () => circOn() && !kids;
const kinP = id => kin.people.find(p => p.id === id);
const kinOops = e =>
  /[.]$/.test(e?.message) ? e.message : 'We couldn’t reach KinCooks. Please try again in a minute.';
const NM = n => `<span translate="no">${esc(n)}</span>`;

/* Reads everything, one read at a time, and updates the page. */
const kinLoad = () =>
  (kinBusy = (kinBusy || Promise.resolve()).then(async () => {
    const was = JSON.stringify([kin, kinSay, kinGot]);
    if (!acctOn() || !acct || acct.out) {
      kin = kinBlank();
      kinGot = 0;
    } else {
      try {
        kin = { ...kinBlank(), ...(await acctAsk('rpc/kin_read', {})) };
        kinGot = 1;
        kinSay = '';
      } catch (e) {
        kinSay = kinOops(e);
      }
    }
    drawMe();
    const now = JSON.stringify([kin, kinSay, kinGot]).replace(/"now":"[^"]*"/, '');
    if (
      was.replace(/"now":"[^"]*"/, '') !== now &&
      ((cur === 'kitchen' && ktab === 'kin') || cur === 'cook' || cur === 'join') &&
      !typing() &&
      !$('dialog[open]')
    )
      go(1);
  }));

/* How many new people and recipes there are. */
const kinNews = () => [...kin.people, ...kin.recipes].filter(x => x.new && !kinFresh.has(x.id)).length;

/* Remembers that this person has seen it. */
const kinSeen = () => {
  if (!kinNews()) return;
  [...kin.people, ...kin.recipes].forEach(x => x.new && kinFresh.add(x.id));
  drawMe();
  acctAsk('rpc/kin_seen', { upto: kin.now }).catch(() => {});
};

/* Finds the code in whatever someone pasted: the code, the link or the whole message. */
const kinCode = v => {
  const t = String(v || '').toLowerCase(),
    m = t.match(/(?:join-)?((?:[0-9a-f]{4}-){3}[0-9a-f]{4})/) || t.replace(/[\s-]/g, '').match(/^([0-9a-f]{16})$/);
  return m ? m[1].replace(/-/g, '') : '';
};
const kinShow = c => c.replace(/(.{4})(?=.)/g, '$1-');
const kinLink = c => APP + '#join-' + kinShow(c);

/* Small form pieces. */
const kinPick = (now, name = 'kind') =>
  `<label>They’re my<select name="${name}">${Object.entries(KIND)
    .map(([k, v]) => `<option value="${k}" ${k === now ? 'selected' : ''}>${v[0].toLowerCase()}</option>`)
    .join('')}</select></label>`;
const kinShareBox = (who, on) =>
  `<label class="row ck"><input type="checkbox" name="shares" ${on ? 'checked' : ''}><span>Let ${who} open my whole cookbook</span></label>`;
const kinShareNote =
  '<p class="small">They’d see every recipe you’ve saved and your library names, always up to date. They can’t change anything, and they never see your lists, circles, notes, memories or which recipes are your favorites.</p>';
const kinNameBoxes = (p = {}) =>
  `<label>Your name<input name="n" required maxlength="40" autocomplete="off" value="${esc(p?.n || '')}" placeholder="Rosa"></label><label>What do you love to cook? <span class="small">You can skip this.</span><input name="about" maxlength="120" autocomplete="off" value="${esc(p?.about || '')}" placeholder="Slow Sunday sauces and too much garlic"></label>`;

/* One person’s card. */
const kinCard = p =>
  `<article class="card kin${p.new || kinFresh.has(p.id) ? ' mint' : ''}"><div class="kinh"><span class="face" aria-hidden="true">${esc([...p.n][0]?.toUpperCase() || '?')}</span><div><h3>${NM(p.n)}${kinFresh.has(p.id) ? ' <i class="newtag">New</i>' : ''}</h3><p class="small">${KIND[p.kind]?.[0] || 'Friend'}</p></div></div>${p.about ? `<p>“${esc(p.about)}”</p>` : ''}${
    p.theirs
      ? `<a class="btn pri" href="#cook-${p.id}"><span>Open ${NM(p.n)}’s cookbook</span></a>`
      : `<p class="small">${NM(p.n)} hasn’t shared a whole cookbook with you. You can still send each other recipes.</p>`
  }<form class="g" data-kf="set" data-v="${p.id}">${kinPick(p.kind)}${kinShareBox(NM(p.n), p.mine)}<div class="row"><button>Save</button><button type="button" data-kn="unlink" data-v="${p.id}">Unlink</button></div><p class="small" role="status"></p></form></article>`;

/* One recipe someone sent. */
const kinRow = x => {
  const p = kinP(x.link),
    n = p ? NM(p.n) : 'Someone',
    t = `<h3>${esc(x.t)}${kinFresh.has(x.id) ? ' <i class="newtag">New</i>' : ''}</h3>`,
    app = x.ref && rec(x.ref.slice(2));
  return `<div class="card"><div class="row" style="justify-content:space-between"><div>${t}<p class="small">${x.me ? `You sent this to ${n}` : `From ${n}`}</p></div><div class="row">${
    app
      ? `<a class="btn" href="#recipe-${esc(x.ref.slice(2))}">Read it</a>`
      : x.ref
        ? ''
        : `<button data-kn="read" data-v="${x.id}">Read it</button>`
  }${x.me || (x.ref && !app) ? '' : `<button class="man" data-kn="save" data-v="${x.id}">Save it</button>`}<button data-kn="drop" data-v="${x.id}">${x.me ? 'Take it back' : 'Remove'}</button></div></div>${x.note ? `<p style="margin-top:8px">“${esc(x.note)}”</p>` : ''}</div>`;
};

/* The My People tab. */
const kinTab = () => {
  const intro =
    '<h2 style="margin-top:20px">Cook with your people</h2><p>Link your profile with your partner’s or a friend’s. You each keep your own cookbook, and you choose what to share: all of it, or one recipe at a time.</p>';
  if (!acctOn())
    return `${intro}<div class="card mint" style="margin-top:18px"><h3>This works on the KinCooks website</h3><p>Open KinCooks in your browser and make a free account to link with someone.</p></div>`;
  if (!circOn())
    return `${intro}<div class="card mint" style="margin-top:18px"><h3>First, make your own profile</h3><p>Everyone gets their own free account, so your recipes stay yours. Then send your partner or friend an invite.</p><a class="btn pri" href="#account" style="margin-top:12px">Sign in or create an account</a></div>`;
  if (!kinGot)
    return `${intro}<p role="status" style="margin-top:18px">${esc(kinSay) || 'Finding your people…'}</p>${kinSay ? '<button data-kn="again" style="margin-top:10px">Try again</button>' : ''}`;
  if (!kin.me || kinEdit)
    return `${intro}<form class="card mint g" data-kf="me" style="margin-top:18px;max-width:560px"><h3>${kin.me ? 'Change your profile' : 'What should people call you?'}</h3><p class="small">Only people you link with, or send an invite to, can see this. They never see your email or username.</p>${kinNameBoxes(kin.me)}<div class="row"><button class="pri">Save my profile</button>${kin.me ? '<button type="button" data-kn="noedit">Cancel</button>' : ''}</div><p class="small" role="status"></p></form>`;
  setTimeout(kinSeen);
  const others = Object.values(load('accts', {}));
  return `${intro}${kinSay ? `<p role="status" class="small">${esc(kinSay)}</p>` : ''}<div class="g kins">${kin.people.map(kinCard).join('')}</div>${
    kin.people.length ? '' : '<div class="card mint" style="margin-top:18px"><h3>Nobody here yet</h3><p>Who do you cook with the most? Start with them.</p></div>'
  }<div class="g two" style="margin-top:22px;align-items:start"><section class="card g"><h2>Invite someone</h2><form class="g" data-kf="invite">${kinPick('partner')}${kinShareBox('them', 0)}${kinShareNote}<button class="pri">Make an invite</button><p class="small" role="status"></p></form>${kin.invites
    .map(
      i =>
        `<div class="cir g"><div><p><b>Invite for ${{ partner: 'your partner', friend: 'a friend', family: 'family' }[i.kind] || 'a friend'}</b></p><p><code translate="no">${kinShow(i.code)}</code></p><p class="small">Works once, until ${new Date(i.until).toLocaleDateString([], { month: 'long', day: 'numeric' })}. ${i.shares ? 'They’ll be able to open your cookbook.' : 'Your cookbook stays private.'}</p></div><div class="row"><button class="pri" data-kn="share" data-v="${i.code}">Send the invite</button><button data-kn="copy" data-v="${i.code}">Copy it</button><button data-kn="uninvite" data-v="${i.code}">Cancel</button></div>${others.length ? `<div class="row">${others.map(o => `<button data-kn="here" data-v="${i.code}" data-u="${esc(o.uid)}"><span>Use it as ${NM(o.n)} on this device</span></button>`).join('')}</div>` : ''}</div>`
    )
    .join(
      ''
    )}</section><div class="g"><section class="card g"><h2>Got an invite?</h2><form class="g" data-kf="code"><label>Paste the link or code<input name="c" required maxlength="600" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="ab12-cd34-ef56-ab78"></label><button>Open it</button><p class="small" role="status"></p></form></section><section class="card"><h2>My profile</h2><p><b>${NM(kin.me.n)}</b></p>${kin.me.about ? `<p>“${esc(kin.me.about)}”</p>` : ''}<div class="row" style="margin-top:12px"><button data-kn="edit">Change it</button><a class="btn" href="#account">Share this device with another adult</a></div></section></div></div><h2 style="margin-top:34px">Recipes sent between you</h2><div class="chain">${kin.recipes.map(kinRow).join('') || '<div class="card mint"><h3>Nothing here yet</h3><p>Open any recipe, tap the heart, and send it to someone.</p></div>'}</div>`;
};

/* The “send it to one person” part of the Organize window. */
const kinSend = k =>
  !kinOn()
    ? ''
    : `<h3 style="margin-top:18px">Send it to one person</h3>${
        kin.people.length
          ? `<form class="g" data-kf="send" data-v="${esc(k)}" style="gap:10px"><label>Who gets it?<select name="to">${kin.people.map(p => `<option value="${p.id}">${esc(p.n)}</option>`).join('')}</select></label><label>A little note<input name="note" maxlength="200" autocomplete="off" placeholder="Date night?"></label><button class="pri">Send it</button><p class="small" role="status"></p></form>`
          : '<p class="small">Link with your partner or a friend first. <button data-kn="tab">Go to My People</button></p>'
      }`;

/* Reads the recipe in something that was sent. Checks and trims it, since it came from someone else. */
const kinGet = async x => {
  const c = await acctAsk('rpc/kin_recipe', { recipe: x.id });
  if (!c) throw new Error('That recipe was taken back.');
  return tidy({ ...c, n: c.n || kinP(x.link)?.n }, 'kin');
};
const kinPeek = c =>
  pop(
    `<h2 id="dlg2T">${esc(c.t)}</h2><p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(asText(c))}</p>`
  );

/* Looks up an invite. */
const kinLook = async code => {
  kinAsk = { code, wait: 1 };
  try {
    kinAsk = { code, ...(await acctAsk('rpc/kin_peek', { code })) };
  } catch (e) {
    kinAsk = { code, ok: false, say: kinOops(e) };
  }
  if (cur === 'join') go(1);
};
const JOIN_NO = {
  gone: 'This invite has been used, cancelled or is more than 7 days old. Ask them for a new one.',
  self: 'This is your own invite. Send it to the person you want to link with.',
  already: 'You two are already linked.',
  slow: 'That’s a lot of tries. Please wait an hour, then try again.'
};

/* Reads someone’s cookbook. */
const kinOpen = async id => {
  try {
    const b = await acctAsk('rpc/kin_cookbook', { link: id });
    kinBooks[id] = { at: Date.now(), b };
  } catch (e) {
    kinBooks[id] = { at: Date.now(), no: kinOops(e) };
  }
  if (cur === 'cook' && !typing() && !$('dialog[open]')) go(1);
};

/* A tile for each recipe in someone’s cookbook. */
const kinTiles = (id, b) => {
  const inIt = k => !kinLib || (Array.isArray(b.put[k]) && b.put[k].includes(kinLib)),
    own = Object.entries(b.cards)
      .filter(([c]) => inIt('c:' + c))
      .sort((x, y) => (+y[1].at || 0) - (+x[1].at || 0))
      .map(
        ([c, x]) =>
          `<article class="rc">${drawn(FOOD[x.k] ? x.k : 'mains')}<div class="in"><h3>${esc(x.t)}</h3><p class="small">${x.n ? 'From ' + esc(x.n) : 'Their own recipe'}</p></div><div class="row"><button data-kn="bread" data-v="${id}" data-c="${esc(c)}" aria-label="Read ${esc(x.t)}">Read it</button><button class="man" data-kn="bsave" data-v="${id}" data-c="${esc(c)}" aria-label="Save ${esc(x.t)} to my cookbook">Save it</button></div></article>`
      ),
    app = b.saved
      .filter(inIt)
      .map(k => rec(String(k).slice(2)))
      .filter(Boolean)
      .map(card);
  return [...own, ...app].join('');
};

/* More pages, added to V from 06-pages.js. */
Object.assign(V, {
  /* ---- Answering an invite (#join) ---- */
  join(raw) {
    const code = kinCode(raw),
      wrap = h => `<div class="w sec">${crumbs('kitchen', 'My Cookbook')}<h1 style="margin-top:12px">Cook with someone</h1>${h}</div>`;
    if (!acctOn()) return wrap('<p>Open this invite on the KinCooks website to answer it.</p>');
    if (!code) return wrap('<p>That invite link looks incomplete. Ask them to send it again.</p>');
    if (!circOn()) {
      save('kinjoin', code);
      return wrap(
        '<p>Someone on KinCooks wants to link cookbooks with you. You’ll each keep your own, and you choose what to share.</p><div class="card mint" style="margin-top:18px;max-width:560px"><h2>First, your own free account</h2><p>We’ll bring you right back to this invite.</p><a class="btn pri" href="#account" style="margin-top:12px">Sign in or create an account</a></div>'
      );
    }
    if (kinAsk.code !== code) kinLook(code);
    const a = kinAsk;
    if (a.wait || !kinGot) return wrap(`<p role="status">${esc(kinSay) || 'Opening your invite…'}</p>`);
    if (!a.ok) {
      if (a.reason && a.reason !== 'slow') save('kinjoin', '');
      return wrap(
        `<div class="card stopb" style="margin-top:18px;max-width:560px"><p>${esc(a.say || JOIN_NO[a.reason] || JOIN_NO.gone)}</p><div class="row" style="margin-top:12px">${a.say ? '<button data-kn="relook">Try again</button>' : ''}<button data-kn="tab">Go to My People</button></div></div>`
      );
    }
    return wrap(
      `<form class="card mint g" data-kf="join" data-v="${code}" style="margin-top:18px;max-width:560px"><h2>${NM(a.n)} wants to link with you ${KIND[a.kind]?.[1] || 'as friends'}</h2>${a.about ? `<p>“${esc(a.about)}”</p>` : ''}<p>${a.shares ? `You’ll be able to open ${NM(a.n)}’s whole cookbook.` : 'You’ll be able to send each other recipes.'} Only say yes if you know them.</p>${kin.me ? '' : kinNameBoxes()}${kinShareBox(NM(a.n), 0)}${kinShareNote}<div class="row"><button class="pri">Yes, link us</button><button type="button" data-kn="nojoin">No thanks</button></div><p class="small">You can unlink any time, and it ends for both of you.</p><p class="small" role="status"></p></form>`
    );
  },

  /* ---- Someone’s cookbook (#cook) ---- */
  cook(id) {
    const back = '<button data-kn="tab">Back to My People</button>',
      p = kinP(id),
      wrap = h => `<div class="w sec">${back}${h}</div>`;
    if (!kinOn()) return wrap('<h1 style="margin-top:12px">Sign in first</h1><p><a href="#account">Sign in</a> to open this cookbook.</p>');
    if (!kinGot) return wrap(`<p role="status" style="margin-top:12px">${esc(kinSay) || 'Opening the cookbook…'}</p>`);
    if (!p) return wrap('<h1 style="margin-top:12px">You aren’t linked any more</h1><p>Anything you saved is still in your own cookbook.</p>');
    const o = kinBooks[id];
    if (!o || Date.now() - o.at > 60000) {
      kinBooks[id] = { ...o, at: Date.now() };
      kinOpen(id);
    }
    const h = `<h1 style="margin-top:12px">${NM(p.n)}’s Cookbook</h1>`;
    if (o?.no) return wrap(`${h}<p role="status">${esc(o.no)}</p>`);
    if (!o?.b) return wrap(`${h}<p role="status">Opening the cookbook…</p>`);
    const b = o.b;
    if (kinLib && !b.libs.some(l => l.id === kinLib)) kinLib = '';
    const t = kinTiles(id, b);
    return wrap(
      `${h}<p>Read anything, and save what you love. Your copy is yours to change, and theirs stays the same.</p>${b.libs.length ? `<div class="chips wrap" style="margin-top:18px">${[{ id: '', n: 'Everything' }, ...b.libs].map(l => `<button data-kn="lib" data-v="${esc(l.id)}" aria-pressed="${kinLib === l.id}">${esc(l.n)}</button>`).join('')}</div>` : ''}<div class="cards grid" style="margin-top:20px">${t || `<div class="card mint"><h3>Nothing here yet</h3><p>${kinLib ? 'This library is empty.' : `When ${NM(p.n)} saves a recipe, you’ll see it here.`}</p></div>`}</div>`
    );
  }
});

/* The adults who share this device. Each one has their own account and cookbook. */
const adultsBox = () => {
  const a = Object.values(load('accts', {})),
    inn = acct && !acct.out;
  if (!inn && !a.length) return '';
  return `<section class="card" id="adults"><h2>Adults on this device</h2><p>Share a tablet or computer? Everyone gets their own profile and cookbook, and you can switch without typing a password.</p>${inn ? `<div class="li"><b>${NM(acctName())}</b><span class="small">Cooking now</span></div>` : ''}${a.map(o => `<div class="li"><b>${NM(acctName(o.n))}</b><span class="row"><button data-kn="switch" data-u="${esc(o.uid)}">Switch</button><button data-kn="forget" data-u="${esc(o.uid)}" aria-label="Remove ${esc(acctName(o.n))} from this device">Remove</button></span></div>`).join('')}${inn ? '<div class="row" style="margin-top:14px"><button data-kn="adult">Add another adult</button></div><p class="small" style="margin-top:10px">Anyone using this device can open the profiles listed here, so only do this at home. To keep yours locked, sign out.</p>' : ''}<p class="small" role="status" id="adMsg"></p></section>`;
};

/* Puts this person’s profile aside, still signed in, and opens another one or the sign-in page. */
const swapTo = async (uid2, hash) => {
  clearTimeout(acctWait);
  if (acct && !acct.out) {
    await sync(pushAll);
    if (Object.keys(acct?.dirty || {}).length) return false;
    await token();
  }
  const a = load('accts', {}),
    to = uid2 ? a[uid2] : null;
  if (uid2 && !to) return false;
  if (acct && !acct.out) a[acct.uid] = { n: acct.n, uid: acct.uid, a: acct.a, r: acct.r, x: acct.x, i: acct.i };
  if (to) delete a[uid2];
  wipe();
  acct = to ? { ...to, rev: {}, dirty: {}, at: 0 } : null;
  save('accts', a);
  save('acct', acct);
  location.hash = hash;
  location.reload();
  return true;
};

/* Forms. */
document.addEventListener('submit', async e => {
  const f = e.target,
    k = f.dataset?.kf;
  if (!k) return;
  e.preventDefault();
  if (kids) return;
  const v = Object.fromEntries(new FormData(f)),
    b = $('button:not([type])', f),
    m = $('[role=status]', f),
    id = f.dataset.v;
  if (k === 'code') {
    const c = kinCode(v.c);
    if (!c) m.textContent = 'That doesn’t look like an invite. The code has 16 letters and numbers.';
    else {
      f.reset();
      kinAsk = { code: '' };
      location.hash = 'join-' + kinShow(c);
    }
    return;
  }
  b.disabled = true;
  m.textContent = 'One moment…';
  try {
    if (k === 'me') {
      await acctAsk('rpc/kin_me', { name: v.n, about: v.about });
      kinEdit = 0;
    } else if (k === 'invite') await acctAsk('rpc/kin_invite', { kind: v.kind, shares: !!v.shares });
    else if (k === 'set') await acctAsk('rpc/kin_set', { link: id, kind: v.kind, shares: !!v.shares });
    else if (k === 'join') {
      if (v.n) await acctAsk('rpc/kin_me', { name: v.n, about: v.about });
      const r = await acctAsk('rpc/kin_join', { code: id, shares: !!v.shares });
      kinAsk = r.ok ? { code: '' } : { code: id, ...r };
      if (r.ok) {
        save('kinjoin', '');
        ktab = 'kin';
      }
      f.reset();
      await kinLoad();
      if (r.ok) location.hash = 'kitchen';
      else go(1);
      return;
    } else if (k === 'send') {
      const x = item(id),
        p = kinP(v.to),
        c = x.c && tidy(x.c, 'kin');
      if (c) ['id', 'src', 'at'].forEach(q => delete c[q]);
      await acctAsk('rpc/kin_send', {
        link: v.to,
        /* App recipes keep their titles ready for the page (“&amp;”), so this turns them back into plain text. */
        title: x.r ? new DOMParser().parseFromString(x.r.t, 'text/html').body.textContent : c.t,
        ref: x.r ? id : null,
        card: c || null,
        note: v.note
      });
      kinLoad();
      keepPop(id, `Sent to ${p.n}.`);
      return;
    }
    await kinLoad();
    document.activeElement?.blur();
    go(1);
    if (k === 'set') {
      const n = $(`form[data-kf=set][data-v="${id}"] [role=status]`);
      if (n) n.textContent = 'Saved.';
    }
  } catch (x) {
    b.disabled = false;
    m.textContent = kinOops(x);
  }
});

/* Taps. */
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-kn]');
  if (!b || kids) return;
  const { kn: a, v, c, u } = b.dataset,
    x = kin.recipes.find(r => r.id === v),
    sure = t => {
      if (b.dataset.sure) return true;
      b.dataset.sure = 1;
      b.textContent = t;
      return false;
    };
  if (a === 'tab') {
    if (D2().open) D2().close();
    ktab = 'kin';
    location.hash === '#kitchen' ? go() : (location.hash = 'kitchen');
  } else if (a === 'edit' || a === 'noedit') {
    kinEdit = a === 'edit' ? 1 : 0;
    go(1);
  } else if (a === 'lib') {
    kinLib = v;
    go(1);
  } else if (a === 'relook') {
    kinAsk = { code: '' };
    go(1);
  } else if (a === 'nojoin') {
    save('kinjoin', '');
    kinAsk = { code: '' };
    location.hash = 'kitchen';
  } else if (a === 'copy' || a === 'share') {
    const t = `Let’s share our recipes! Open this to link our cookbooks on KinCooks: ${kinLink(v)}`;
    if (a === 'share' && navigator.share) {
      try {
        await navigator.share({ text: t });
      } catch (q) {
        if (q?.name !== 'AbortError') clipTo(b, t);
      }
    } else clipTo(b, t);
  } else if (a === 'bread' || a === 'bsave') {
    const o = kinBooks[v]?.b?.cards?.[c],
      who = kinP(v);
    if (!o) return;
    const q = tidy({ ...o, n: o.n || who?.n }, 'kin');
    if (a === 'bread') return kinPeek(q);
    putCard(q);
    say(b, 'Saved');
    keepPop('c:' + q.id, 'Saved to your cookbook. Where should it live?');
  } else if (a === 'unlink' && !sure('Tap again to unlink you both')) return;
  else if (a === 'forget' && !sure('Tap again to remove')) return;
  else {
    b.disabled = true;
    try {
      if (a === 'again') await kinLoad();
      else if (a === 'uninvite') await acctAsk('rpc/kin_uninvite', { code: v });
      else if (a === 'unlink') {
        await acctAsk('rpc/kin_unlink', { link: v });
        delete kinBooks[v];
      } else if (a === 'drop') await acctAsk('rpc/kin_drop', { recipe: v });
      else if (a === 'read') {
        kinPeek(await kinGet(x));
        b.disabled = false;
        return;
      } else if (a === 'save') {
        b.disabled = false;
        if (x.ref) {
          autoKeep(x.ref);
          keepPop(x.ref, 'Saved to your cookbook!');
        } else {
          const q = await kinGet(x);
          putCard(q);
          keepPop('c:' + q.id, 'Saved to your cookbook. Where should it live?');
        }
        return;
      } else if (a === 'adult' || a === 'switch' || a === 'here') {
        const t = b.textContent;
        b.textContent = 'Saving, then switching…';
        const ok = await swapTo(
          a === 'adult' ? '' : u,
          a === 'adult' ? 'account' : a === 'here' ? 'join-' + kinShow(v) : 'kitchen'
        );
        if (!ok) {
          b.disabled = false;
          b.textContent = t;
          const m = $('#adMsg');
          if (m) m.textContent = 'Some changes aren’t saved yet. Check your connection, then try again.';
          else say(b, 'Not saved yet. Try again');
        }
        return;
      } else if (a === 'forget') {
        const l = load('accts', {}),
          o = l[u];
        delete l[u];
        save('accts', l);
        if (o) authAsk('logout?scope=local', {}, o.a).catch(() => {});
        go(1);
        return;
      }
      if (a !== 'again') await kinLoad();
      go(1);
    } catch (q) {
      b.disabled = false;
      const t = kinOops(q);
      say(b, t.length < 40 ? t : 'Try again');
    }
  }
});

/* Looks for news every few minutes while the page is open. */
setInterval(() => {
  if (!document.hidden && kinOn()) kinLoad();
}, 180000);
