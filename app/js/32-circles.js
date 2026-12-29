/* ============================================================================
   KINCOOKS  |  MY CIRCLES
   Who’s in each circle, what’s new, and nominating the best cooks. Works with a free account.
   Everything is scrambled with the circle’s code (see 10-family-circles.js) before it’s sent.
   Nobody’s place in a circle ever expires. They stay until they choose to leave.
   ============================================================================
   In this file:
     circOn     Can this person send and see things in their circles right now?
     circRows   Everything in this person’s circles, unlocked.
     circLoad   Reads what’s new from the server.
     circSend   Sends one thing to a circle.
     circDrop   Takes one thing back, or leaves.
     circNews   What other people did since this person last looked.
     cooksOf    Counts the nominations in one circle.
     circMenu   The circles part of the profile menu.
     famTab     The My Circles tab.
   ============================================================================ */

/* Circles need an account, so that they work on every device. */
const circOn = () => !!(acctOn() && acct && !acct.out);

let circRows = [],
  circSince = null,
  circShown = [],
  circSay = '',
  circFor = '',
  circBusy = null;

/* The same name typed two ways still counts as one: “Aunt Rosa” and “aunt  rosa”. */
const sameName = s =>
  String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();

/* Locks something with a circle’s code. */
const circLock = async (code, o) => {
  const { tag, key } = await keyOf(code),
    iv = crypto.getRandomValues(new Uint8Array(12)),
    d = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify(o)));
  return { tag, iv: b64(iv), d: b64(d) };
};

/* Sends one thing to a circle, then reads the circle again. */
const circSend = async (c, slot, o) => {
  await acctAsk('rpc/circle_send', { slot, ...(await circLock(c.code, o)) });
};

/* Takes one thing back. With no slot, it leaves the circle. */
const circDrop = async (code, slot = null) =>
  acctAsk('rpc/circle_drop', { tag: (await keyOf(code)).tag, slot });

/* Reads what’s in every circle. Only things we haven’t seen before come with their contents. */
const circRead = async () => {
  const cs = ST.me.circles.slice(0, 40),
    who = acct.uid;
  if (circFor !== who) {
    circRows = [];
    circSince = null;
    circShown = [];
    circFor = who;
  }
  if (!cs.length) {
    circRows = [];
    circSince = null;
    return;
  }
  const by = {};
  for (const c of cs) by[(await keyOf(c.code)).tag] = c;
  /* A circle we haven’t read yet needs everything. */
  const known = new Set(circRows.map(x => x.g)),
    since = Object.keys(by).every(g => known.has(g)) ? circSince : null,
    a = await acctAsk('rpc/circle_read', { tags: Object.keys(by), since }),
    old = new Map(circRows.map(x => [x.g + x.who + x.slot + x.iv, x])),
    out = [];
  if (acct?.uid !== who) return;
  for (const x of a) {
    const c = by[x.g],
      had = old.get(x.g + x.who + x.slot + x.iv);
    if (!c) continue;
    if (had) {
      out.push(had);
      continue;
    }
    if (!x.d) continue;
    try {
      const { key } = await keyOf(c.code),
        o = JSON.parse(
          dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb(x.iv) }, key, unb(x.d)))
        );
      if (!o || typeof o !== 'object') continue;
      const v =
        x.slot === 'me'
          ? { n: clip(o.n, 40) }
          : x.slot[0] === 'r'
            ? o.c && typeof o.c === 'object'
              ? {
                  c: { ...o.c, t: clip(o.c.t, 70) || 'A family recipe' },
                  note: clip(o.note, 300),
                  by: clip(o.by, 40)
                }
              : null
            : clip(o.n, 40)
              ? { n: clip(o.n, 40), dish: clip(o.dish, 60), why: clip(o.why, 200) }
              : null;
      if (!v || (x.slot[0] === 'b' && !v.dish)) continue;
      out.push({
        ...v,
        g: x.g,
        slot: x.slot,
        iv: x.iv,
        who: x.who,
        me: x.me === true,
        code: c.code,
        at: Date.parse(x.at) || 0,
        up: Date.parse(x.up) || 0
      });
    } catch {}
  }
  circRows = out;
  circSince = a[0]?.up || null;
  /* Lets each circle know this person is in it, and what to call them. */
  let told = 0;
  for (const g in by) {
    const c = by[g],
      m = circRows.find(x => x.g === g && x.me && x.slot === 'me');
    if (!m || m.n !== clip(c.me, 40)) {
      await circSend(c, 'me', { n: clip(c.me, 40) });
      told = 1;
    }
  }
  return told;
};

/* Reads the circles, one read at a time, and updates the page. */
const circLoad = () =>
  (circBusy = (circBusy || Promise.resolve()).then(async () => {
    const was = circRows.map(x => x.iv).join();
    try {
      if (circOn() && canLock()) {
        if (await circRead()) await circRead();
      } else {
        circRows = [];
        circSince = null;
      }
      circSay = '';
    } catch (e) {
      circSay = /[.]$/.test(e?.message) ? e.message : 'We couldn’t reach your circles. We’ll try again.';
    }
    feed = circRows
      .filter(x => x.slot[0] === 'r')
      .map(x => ({
        c: x.c,
        note: x.note,
        by: nameIn(x),
        circle: ST.me.circles.find(c => c.code === x.code)?.n || '',
        iv: x.iv,
        at: x.at,
        me: x.me,
        slot: x.slot,
        code: x.code
      }))
      .sort((a, b) => b.at - a.at);
    drawMe();
    if (was !== circRows.map(x => x.iv).join() && ['kitchen', 'kids'].includes(cur)) refresh();
  }));

/* What someone is called in a circle. */
const nameIn = x =>
  circRows.find(y => y.g === x.g && y.who === x.who && y.slot === 'me')?.n || x.by || 'Someone';

/* What other people did since this person last looked, newest first. */
const circNews = () => {
  const out = [];
  for (const c of ST.me.circles) {
    if (!c.told)
      out.push({
        c: c.n,
        at: Date.now(),
        t: 'This circle never expires. You’re in it for as long as you like, and so is everyone else.'
      });
    for (const x of circRows) {
      if (x.code !== c.code || x.me) continue;
      const k = x.slot[0],
        at = k === 'b' ? x.up : x.at;
      if (at <= (c.seen || 0)) continue;
      const n = nameIn(x);
      out.push({
        c: c.n,
        at,
        t:
          k === 'm'
            ? `${x.n || 'Someone new'} is in the circle.`
            : k === 'r'
              ? `${n} shared a recipe: ${x.c.t}.`
              : k === 'f'
                ? `${n} nominated ${x.n} as a favorite cook.`
                : `${n} says ${x.n} makes the best ${x.dish}.`
      });
    }
  }
  return out.sort((a, b) => b.at - a.at);
};

/* Remembers that this person has seen it all, on every device. */
const circSeen = () => {
  let ch = 0;
  for (const c of ST.me.circles) {
    const m = Math.max(0, ...circRows.filter(x => x.code === c.code).map(x => Math.max(x.at, x.up)));
    if (!c.told || m > (c.seen || 0)) {
      c.told = 1;
      c.seen = Math.max(m, c.seen || 0);
      ch = 1;
    }
  }
  if (ch) keepSt('me');
  drawMe();
};

/* Counts the nominations in one circle, most first. “kind” is f for favorite cooks or b for best at a dish. */
const cooksOf = (code, kind) => {
  const by = {};
  /* Oldest first, so the first spelling is the one everyone sees. */
  for (const x of [...circRows].sort((a, b) => a.at - b.at)) {
    if (x.code !== code || x.slot[0] !== kind) continue;
    const d = kind === 'b' ? sameName(x.dish) : '',
      o = (by[d] ??= { dish: x.dish, cooks: {} }),
      w = (o.cooks[sameName(x.n)] ??= { n: x.n, picks: [], mine: null });
    w.picks.push({ by: x.me ? 'You' : nameIn(x), why: x.why });
    if (x.me) w.mine = x;
  }
  return Object.values(by)
    .map(o => ({
      dish: o.dish,
      cooks: Object.values(o.cooks).sort((a, b) => b.picks.length - a.picks.length || a.n.localeCompare(b.n))
    }))
    .sort((a, b) => (a.dish || '').localeCompare(b.dish || ''));
};

/* The circles part of the profile menu: every circle, its code, and how much is new. */
const circMenu = () => {
  const cs = ST.me.circles,
    n = circNews().length;
  return `<hr><p class="mh">My Circles</p>${cs.map((c, i) => `<div class="mc"><b>${esc(c.n)}</b><span><code translate="no">${esc(c.code)}</code><button data-me="ccode" data-v="${i}" aria-label="Copy the code for ${esc(c.n)}">Copy</button></span></div>`).join('') || '<p class="mn">You’re not in a circle yet.</p>'}<a href="#kitchen" data-me="tab" data-v="fam"${cur === 'kitchen' && ktab === 'fam' ? ' aria-current="page"' : ''}>${cs.length ? `Open My Circles${n ? ` <i class="newtag">${n} new</i>` : ''}` : 'Make or Join a Circle'}</a>`;
};

/* One line of nominations, with who picked them and why. */
const cookLine = (w, code, dish, top) =>
  `<div class="ck1"><div class="row" style="justify-content:space-between"><p><b>${esc(w.n)}</b>${top ? ' <i class="newtag">Top pick</i>' : ''} <span class="small">${w.picks.length} ${w.picks.length === 1 ? 'nomination' : 'nominations'}, from ${esc(w.picks.map(p => p.by).join(', '))}</span></p>${kids ? '' : w.mine ? `<button data-ci="unpick" data-v="${esc(w.mine.slot)}" data-c="${esc(code)}" aria-label="Take back your nomination for ${esc(w.n)}">Take mine back</button>` : `<button data-ci="metoo" data-n="${esc(w.n)}" data-d="${esc(dish || '')}" data-c="${esc(code)}">${dish ? `I pick ${esc(w.n)}` : 'I agree'}</button>`}</div>${w.picks
    .filter(p => p.why)
    .slice(0, 6)
    .map(p => `<p>“${esc(p.why)}” <span class="small">${esc(p.by)}</span></p>`)
    .join('')}</div>`;

/* The nominations: two short forms, then the results for each circle. */
const cooksBox = () => {
  const cs = ST.me.circles;
  if (!cs.length) return '';
  const pick =
      cs.length > 1
        ? `<label>Which circle?<select name="c">${cs.map(c => `<option value="${esc(c.code)}">${esc(c.n)}</option>`).join('')}</select></label>`
        : `<input type="hidden" name="c" value="${esc(cs[0].code)}">`,
    names = [
      ...new Set(circRows.flatMap(x => (x.slot === 'me' || 'fb'.includes(x.slot[0]) ? [x.n] : [])))
    ].filter(Boolean),
    why =
      '<label>Why? <span class="small">You can skip this.</span><input name="why" maxlength="200" autocomplete="off" placeholder="She never lets anyone leave hungry"></label>';
  return `<h2 style="margin-top:34px" id="cooks">Best cooks in the circle</h2>${
    kids
      ? ''
      : circOn()
        ? `<p>Everyone in the circle sees who you picked, and they can agree or pick someone else.</p><datalist id="cookNames">${names.map(n => `<option value="${esc(n)}">`).join('')}</datalist><datalist id="dishNames">${R.map(r => `<option value="${esc(r.t)}">`).join('')}</datalist><div class="g two" style="margin-top:14px"><form class="card g" data-ci="fav" style="align-content:start"><h3>Nominate a favorite cook</h3>${pick}<label>Who?<input name="n" required maxlength="40" list="cookNames" autocomplete="off" placeholder="Grandma Lou"></label>${why}<button class="pri">Nominate them</button><p class="small" role="status"></p></form><form class="card g" data-ci="best" style="align-content:start"><h3>Who makes it best?</h3>${pick}<label>What dish?<input name="dish" required maxlength="60" list="dishNames" autocomplete="off" placeholder="Gumbo"></label><label>Who makes it best?<input name="n" required maxlength="40" list="cookNames" autocomplete="off" placeholder="Uncle Ray"></label>${why}<button class="pri">Pick them</button><p class="small" role="status">You get one pick for each dish, and you can change it.</p></form></div>`
        : '<p><a href="#account">Sign in or create a free account</a> to nominate a cook and see who your circle picked.</p>'
  }${
    circOn()
      ? cs
          .map(c => {
            const f = cooksOf(c.code, 'f')[0]?.cooks || [],
              b = cooksOf(c.code, 'b');
            return `<section class="card" style="margin-top:18px"><h3>${esc(c.n)}</h3>${
              f.length || b.length
                ? `${f.length ? `<h4>Favorite cooks</h4>${f.map(w => cookLine(w, c.code)).join('')}` : ''}${b.map(o => `<h4>Best ${esc(o.dish)}</h4>${o.cooks.map((w, n) => cookLine(w, c.code, o.dish, !n && o.cooks.length > 1 && w.picks.length > o.cooks[1].picks.length)).join('')}`).join('')}`
                : '<p>No nominations yet. Who’s the first cook that comes to mind?</p>'
            }</section>`;
          })
          .join('')
      : ''
  }`;
};

/* The My Circles tab. In Kids Mode it only shows what was shared. */
const famTab = () => {
  const cs = ST.me.circles,
    live = circOn();
  let news = '';
  if (!kids) {
    const n = circNews();
    if (n.length) {
      const had = new Set(circShown.map(x => x.c + x.t));
      circShown = [...n.filter(x => !had.has(x.c + x.t)), ...circShown].slice(0, 20);
      setTimeout(circSeen);
    }
    if (circShown.length)
      news = `<section class="card mint" style="margin-bottom:20px"><h2>What’s new</h2>${circShown.map(x => `<p style="margin-top:8px"><b>${esc(x.c)}:</b> ${esc(x.t)}</p>`).join('')}</section>`;
  }
  const need =
    !live && acctOn() && cs.length
      ? '<div class="card stopb" style="margin-bottom:20px"><h3>Sign in to connect with your circle</h3><p>Your circles are saved on this device, but the others can’t see you, and you can’t share with them, until you <a href="#account">sign in or create a free account</a>.</p></div>'
      : '';
  const list = cs
    .map((c, n) => {
      const ppl = circRows.filter(x => x.code === c.code && x.slot === 'me');
      const more = ppl.filter(x => !x.me && !x.n).length,
        all = [
          'You',
          ...ppl.filter(x => !x.me && x.n).map(x => x.n),
          ...(more ? [`${more} ${more === 1 ? 'person' : 'people'} without a name yet`] : [])
        ];
      return `<div class="cir g"><div><b>${esc(c.n)}</b><p>Circle code: <code translate="no">${esc(c.code)}</code></p>${live ? `<p>In this circle: ${esc(all.join(', '))}</p>` : ''}<p class="small">Never expires. You’re in until you choose to leave.</p></div><form class="row nw" data-ci="name" data-v="${n}" style="align-items:end"><label>Your name in this circle<input name="me" required maxlength="40" value="${esc(c.me || '')}" autocomplete="off" placeholder="Aunt Rosa"></label><button>Save</button></form><div class="row"><button data-p="copycirc" data-v="${n}">Copy the invite</button><button data-p="leave" data-v="${n}">Leave</button></div></div>`;
    })
    .join('');
  const mine =
    '<label>Your name in this circle<input name="me" required maxlength="40" autocomplete="off" placeholder="Aunt Rosa"></label>';
  return `${news}${need}${circSay && !kids ? `<p role="status" class="small">${esc(circSay)}</p>` : ''}${
    kids
      ? ''
      : `<div class="g two"><section class="card g" style="align-content:start"><h2>My circles</h2>${list || '<p>Make a circle for your family or friends, then send them the code. Anyone with the code can join and see what’s shared, so only give it to people you trust.</p>'}<form class="g" data-pf="mkcirc"><h3>Make a new circle</h3><label>What’s it called?<input name="n" required maxlength="40" autocomplete="off" placeholder="The Rivera cousins"></label>${mine}<button class="pri">Make a circle</button></form></section><section class="card g" style="align-content:start"><h2>Got a code?</h2><form class="g" data-pf="joincirc"><label>Circle code<input name="c" required maxlength="20" placeholder="abcd-efgh-jkmn" autocapitalize="none" autocomplete="off"></label><label>What should we call this circle?<input name="n" required maxlength="40" autocomplete="off" placeholder="Mom’s side"></label>${mine}<button>Join the circle</button></form><form class="g" data-pf="incode"><label>Or paste a recipe code<textarea name="c" rows="2" required placeholder="KIN1.…"></textarea></label><button>Add that recipe</button></form><p class="small" id="fcMsg" role="status"></p></section></div>`
  }${cooksBox()}<h2 style="margin-top:34px">Shared with you</h2><div class="chain">${feed.map(x => `<div class="card"><div class="row" style="justify-content:space-between"><div><h3>${esc(x.c.t)}</h3><p class="small">${x.me ? 'You' : esc(x.by || 'Someone')}${x.kid ? ', a Little KinCook,' : ''} shared this with ${esc(x.circle)}</p></div><div class="row"><button data-p="peek" data-v="${esc(x.iv)}">Read it</button>${x.me ? (kids ? '' : `<button data-p="unsend" data-v="${esc(x.iv)}">Take it back</button>`) : `<button class="man" data-p="grabf" data-v="${esc(x.iv)}">Save it</button>`}</div></div>${x.note ? `<p style="margin-top:8px">“${esc(x.note)}”</p>` : ''}</div>`).join('') || `<div class="card mint"><h3>Nothing here yet</h3><p>${kids ? 'When your family shares a recipe, it lands here.' : 'Open any recipe, tap Organize, and send it to a circle.'}</p></div>`}</div>`;
};

/* Sends a nomination. Naming the same cook or dish again changes your old one, so it never counts twice. */
const nominate = async (code, n, dish, why) => {
  const c = ST.me.circles.find(x => x.code === code);
  if (!c || !sameName(n) || (dish != null && !sameName(dish))) throw new Error('Please type a name.');
  const slot =
    dish == null
      ? 'f:' + (await sha('f:' + code + sameName(n))).slice(0, 16)
      : 'b:' + (await sha('b:' + code + sameName(dish))).slice(0, 16);
  await circSend(c, slot, {
    n: clip(n, 40),
    ...(dish == null ? {} : { dish: clip(dish, 60) }),
    why: clip(why, 200)
  });
  await circLoad();
};
const circOops = e =>
  /[.]$/.test(e?.message) ? e.message : 'We couldn’t reach your circle. Please try again in a minute.';

/* The nomination and name forms. */
document.addEventListener('submit', async e => {
  const f = e.target,
    k = f.dataset?.ci;
  if (!k) return;
  e.preventDefault();
  if (kids) return;
  const v = Object.fromEntries(new FormData(f)),
    b = $('button', f);
  b.disabled = true;
  try {
    if (k === 'name') {
      const c = ST.me.circles[+f.dataset.v];
      c.me = clip(v.me, 40);
      keepSt('me');
      if (circOn()) await circLoad();
      b.disabled = false;
      say(b, 'Saved');
      return;
    }
    await nominate(v.c, v.n, k === 'best' ? v.dish : null, v.why);
    go(1);
    const m = $(`form[data-ci="${k}"] [role=status]`);
    if (m)
      m.textContent =
        k === 'best'
          ? `Done. You picked ${clip(v.n, 40)} for ${clip(v.dish, 60)}.`
          : `Done. You nominated ${clip(v.n, 40)}.`;
  } catch (x) {
    b.disabled = false;
    const m = $('[role=status]', f);
    if (m) m.textContent = circOops(x);
    else say(b, 'Try again');
  }
});

/* Agreeing with a nomination, or taking yours back. */
document.addEventListener('click', async e => {
  const b = e.target.closest('button[data-ci]');
  if (!b || kids) return;
  const D = b.dataset;
  b.disabled = true;
  try {
    if (D.ci === 'metoo') await nominate(D.c, D.n, D.d || null, '');
    else if (D.ci === 'unpick') {
      await circDrop(D.c, D.v);
      await circLoad();
    }
    go(1);
  } catch {
    b.disabled = false;
    say(b, 'Try again');
  }
});

/* Looks for news every few minutes while the page is open. */
setInterval(() => {
  if (!document.hidden && circOn() && ST.me.circles.length) circLoad();
}, 180000);
