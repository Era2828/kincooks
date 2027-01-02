/* ============================================================================
   KINCOOKS  |  MY COOKBOOK: ACTIONS
   What happens when someone taps, ticks or submits something in My Cookbook or Kids Mode.
   ============================================================================
   In this file:
     addLib    Makes a new library.
     listFor   Finds a list, or makes it.
     cardOf    A recipe’s full details, if we may share them.
     say       Changes a button’s label for a moment.
     clipTo    Copies text.
     postAsk   Posts a recipe and asks other cooks to weigh in.
     afterGo   Sets up a page once it’s drawn.
     toolMenu  The Kitchen Tools dropdown in the top menu.
   ============================================================================ */

/* Makes a new library. */
const addLib = (n, w) => {
  const s = st(w),
    l = { id: nid(), n: clip(n, 40), c: s.libs.length };
  s.libs.push(l);
  badge('lib');
  return l;
};

/* Finds a list, or makes it. */
const listFor = (id, n, w = wid()) => {
  const s = st(w);
  let l = s.lists.find(x => x.id === id) || s.lists.find(x => x.n === n);
  if (!l) {
    l = { id: nid(), n, i: [] };
    s.lists.push(l);
  }
  return l;
};

/* A recipe’s full details, if we may share them. */
const cardOf = k => {
  const x = item(k);
  return x?.c || (x?.r?.ing ? fromR(x.r) : x?.r ? fromCard(x.r) : null);
};

/* Changes a button’s label for a moment. */
const say = (b, t) => {
  const o = b.textContent;
  b.textContent = t;
  setTimeout(() => (b.textContent = o), 1800);
};

/* Copies text. */
const clipTo = async (b, t) => {
  try {
    await navigator.clipboard.writeText(t);
    say(b, 'Copied!');
  } catch {
    say(b, 'Couldn’t copy');
  }
};

/* Taps in My Cookbook and Kids Mode. In Kids Mode, links to other sites need the PIN. */
document.addEventListener('click', async e => {
  const a = e.target.closest('a');
  if (a && kids && (a.target === '_blank' || /^(https?|mailto|sms):/.test(a.getAttribute('href') || ''))) {
    e.preventDefault();
    const h = a.href;
    if (can('links') || (await askPin('This link leaves KinCooks. A grown-up can open it.'))) {
      D2().close();
      window.open(h, '_blank', 'noopener');
    }
    return;
  }
  const b = e.target.closest('[data-p]');
  if (!b) return;
  const { p, v, l } = b.dataset,
    s = st();
  if (p === 'popx') {
    D2().close();
  } else if (p === 'keep') {
    const isNew = autoKeep(v);
    keepPop(v, isNew ? 'Saved to your cookbook!' : '');
    if (isNew)
      $$('[data-p=keep]').forEach(
        q => q.dataset.v === v && (q.outerHTML = keepBtn(v, q.classList.contains('man')))
      );
  } else if (p === 'fav') {
    s.fav[v] ? delete s.fav[v] : (s.fav[v] = 1);
    badge('save');
    keepSt();
    keepPop(v);
    go(1);
  } else if (p === 'tolist') {
    const x = item(v),
      q = listFor(l, 'Want to make');
    if (!q.i.some(y => y.k === v)) q.i.push({ t: x.t, k: v });
    keepSt();
    keepPop(v, `Added to ${q.n}.`);
  } else if (p === 'shop') {
    const c = cardOf(v),
      ours = kids && can('groc'),
      q = listFor('', 'Shopping', ours ? 'me' : wid());
    (c.m?.length ? c.m.map(y => `${y.o}${y.v ? ` (${y.v})` : ''}`) : c.i.split('\n'))
      .map(y => y.trim())
      .filter(Boolean)
      .forEach(t => q.i.push({ t: clip(t, 140) }));
    q.i = q.i.slice(-150);
    keepSt(ours ? 'me' : wid());
    say(b, ours ? 'Added to our family list' : 'Added to your list');
  } else if (p === 'copytext') clipTo(b, asText(cardOf(v)));
  else if (p === 'copycode') clipTo(b, pack(cardOf(v)));
  else if (p === 'ktab') {
    ktab = v;
    if (b.dataset.go) location.hash = b.dataset.go;
    else go(1);
  } else if (p === 'unput') {
    s.put[v] = (s.put[v] || []).filter(x => x !== l);
    keepSt();
    go(1);
  } else if (p === 'addput') {
    s.put[v] = [...new Set([...(s.put[v] || []), l])];
    keepSt();
    go(1);
  } else if (p === 'libup' || p === 'libdn') {
    const n = +v,
      m = n + (p === 'libup' ? -1 : 1);
    if (s.libs[m]) {
      [s.libs[n], s.libs[m]] = [s.libs[m], s.libs[n]];
      keepSt();
      go(1);
    }
  } else if (p === 'libcol') {
    const q = s.libs.find(x => x.id === l);
    if (q) {
      q.c = +v;
      keepSt();
      go(1);
    }
  } else if (p === 'dellib') {
    if (b.dataset.sure) {
      s.libs = s.libs.filter(x => x.id !== l);
      for (const k in s.put) s.put[k] = s.put[k].filter(x => x !== l);
      keepSt();
      location.hash = 'kitchen';
    } else {
      b.dataset.sure = 1;
      b.textContent = 'Tap again to delete it';
    }
  } else if (p === 'dellist') {
    if (b.dataset.sure) {
      s.lists = s.lists.filter(x => x.id !== l);
      keepSt();
      go(1);
    } else {
      b.dataset.sure = 1;
      b.textContent = 'Tap again';
    }
  } else if (p === 'delli') {
    const q = s.lists.find(x => x.id === l);
    q?.i.splice(+v, 1);
    keepSt();
    go(1);
  } else if (p === 'delcard') {
    if (b.dataset.sure) {
      dropCard(v);
      location.hash = 'kitchen';
    } else {
      b.dataset.sure = 1;
      b.textContent = 'Tap again to delete it for good';
    }
  } else if (p === 'askcooks') {
    if (proNeeded('calc')) {
      location.hash = 'pro';
      return;
    }
    const c = s.cards[v];
    await postAsk(c, []);
    location.hash = 'weigh';
  } else if (p === 'copycirc') {
    const c = ST.me.circles[+v];
    clipTo(
      b,
      `Come swap recipes with us on KinCooks. Open ${APP}, go to My Cookbook, then My Circles, and join “${c.n}” with this code: ${c.code}`
    );
  } else if (p === 'leave') {
    if (b.dataset.sure) {
      const c = ST.me.circles[+v];
      if (circOn())
        try {
          await circDrop(c.code);
        } catch {
          say(b, 'Couldn’t leave. Try again');
          return;
        }
      ST.me.circles = ST.me.circles.filter(x => x !== c);
      keepSt('me');
      await readFam();
      go(1);
    } else {
      b.dataset.sure = 1;
      b.textContent = 'Tap again to leave. Recipes you shared will stay';
    }
  } else if (p === 'peek') {
    const x = feed.find(y => y.iv === v);
    if (x)
      pop(
        `<h2 id="dlg2T">${esc(x.c.t)}</h2><p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(asText(tidy(x.c, 'fam')))}</p>`
      );
  } else if (p === 'grabf') {
    const x = feed.find(y => y.iv === v);
    if (x) {
      const c = tidy({ ...x.c, n: x.c.n || x.by }, 'fam');
      putCard(c);
      badge('save');
      say(b, 'Saved');
      keepPop('c:' + c.id, 'Saved to your cookbook. Where should it live?');
    }
  } else if (p === 'unsend' && acctOn()) {
    const x = feed.find(y => y.iv === v);
    b.disabled = true;
    try {
      await circDrop(x.code, x.slot);
      await circLoad();
      go(1);
    } catch {
      b.disabled = false;
      say(b, 'Try again');
    }
  } else if (p === 'unsend') {
    famMine = famMine.filter(x => x.iv !== v);
    famRaw = famRaw.filter(x => x.iv !== v);
    await pushFam();
    await readFam();
    go(1);
  } else if (p === 'grabq') {
    const x = listWeighs().find(y => y.id === v);
    if (x) {
      const c = tidy({ ...x, i: (x.m || []).map(y => y.o).join('\n') }, 'cooks');
      putCard(c);
      keepPop('c:' + c.id, 'Saved to your cookbook. Where should it live?');
    }
  } else if (p === 'grabbox') {
    const x = all()
      .flatMap(u => u.f || [])
      .find(y => String(y.at) === v);
    if (x) {
      const c = tidy({ ...x, m: [] }, 'box');
      putCard(c);
      keepPop('c:' + c.id, 'Saved to your cookbook. Where should it live?');
    }
  } else if (p === 'enter') {
    kcur = v;
    save('kcur', kcur);
    kids = true;
    setK();
    ktab = 'libs';
    tr = null;
    location.hash === '#kids' ? go() : (location.hash = 'kids');
  } else if (p === 'addkid') {
    if (await askPin('Type your PIN to add another Little KinCook.')) {
      D2().close();
      kstep = { s: 'new' };
      go();
    }
  } else if (p === 'kmore') {
    kmore += 48;
    go(1);
  } else if (p === 'kback') {
    kstep = { s: kstep.s };
    go();
  } else if (p === 'delkid') {
    if (b.dataset.sure) {
      const w = 'k-' + v;
      Object.keys(st(w).cards).forEach(c => dropCard(c, w));
      Object.values(TK)
        .filter(t => t.kid === v)
        .forEach(t => dropTask(t.id));
      if (pdb) queue('st' + w, () => pdb.doc(root() + '/st-' + w).delete());
      delete ST[w];
      try {
        localStorage.removeItem('ws-st-' + w);
      } catch {}
      kp.list = kp.list.filter(k => k.id !== v);
      keepKp();
      go(1);
    } else {
      b.dataset.sure = 1;
      b.textContent = 'Tap again to erase their cookbook and jobs';
    }
  } else if (p === 'forgot') {
    const back = ask;
    ask = null;
    const ok = await askGrown('Answer these and we’ll let you in. Then set a new PIN in Manage Kids.');
    if (ok) {
      kp.pin = '';
      kp.salt = '';
      keepKp();
    }
    back?.(ok);
  }
});

/* Tidies up when the pop-up closes. */
document.addEventListener(
  'close',
  e => {
    if (e.target.id === 'dlg2') {
      ask?.(false);
      if (['kitchen', 'lib', 'card'].includes(cur) && !typing()) go(1);
    }
  },
  true
);

/* Tick boxes. */
document.addEventListener('change', e => {
  const t = e.target,
    { pc, v, l } = t.dataset,
    s = st();
  if (pc === 'put') {
    s.put[v] = t.checked ? [...new Set([...(s.put[v] || []), l])] : (s.put[v] || []).filter(x => x !== l);
    badge('save');
    keepSt();
  } else if (pc === 'tick') {
    const q = s.lists.find(x => x.id === l);
    if (q?.i[+v]) {
      q.i[+v].ok = t.checked ? 1 : 0;
      keepSt();
      t.closest('label').classList.toggle('done', t.checked);
    }
  }
});

/* Live updates while someone types. */
document.addEventListener('input', e => {
  if (['xi', 'xn', 'xu'].includes(e.target.id)) conv();
  if (e.target.id === 'tf') temp();
  if (['kg', 'kr'].includes(e.target.id) && kids && $('#kg').value && $('#kr').value) badge('guess');
});

/* Posts a recipe and asks other cooks to weigh in. */
async function postAsk(c, as) {
  mine.q = [
    ...(mine.q || []).filter(x => x.cid !== c.id),
    {
      cid: c.id,
      t: c.t,
      n: c.n || 'A KinCook',
      k: c.k,
      sv: c.sv,
      al: c.al,
      m: (c.m?.length
        ? c.m
        : c.i
            .split('\n')
            .filter(x => x.trim())
            .map(rough)
      ).map(x => ({ o: x.o, v: x.v, g: x.g })),
      s: c.s,
      as,
      at: Date.now()
    }
  ].slice(-10);
  return pushMine();
}

/* Forms in My Cookbook and Kids Mode. */
document.addEventListener('submit', async e => {
  const f = e.target,
    k = f.dataset.pf;
  if (!k) return;
  const v = Object.fromEntries(new FormData(f)),
    s = st(),
    D = f.dataset;
  if (k === 'newlib') {
    const l = addLib(v.n);
    if (D.v) {
      s.put[D.v] = [...new Set([...(s.put[D.v] || []), l.id])];
      keepSt();
      keepPop(D.v, `Saved in ${l.n}.`);
    } else {
      keepSt();
      go(1);
    }
  } else if (k === 'renlib') {
    const l = s.libs.find(x => x.id === D.l);
    if (l) {
      l.n = clip(v.n, 40);
      keepSt();
      document.activeElement?.blur();
      go(1);
    }
  } else if (k === 'newlist') {
    s.lists.push({ id: nid(), n: clip(v.n, 40), i: [] });
    keepSt();
    go(1);
  } else if (k === 'addli') {
    const l = s.lists.find(x => x.id === D.l);
    if (l) {
      l.i.push({ t: clip(v.t, 100) });
      l.i = l.i.slice(-150);
      keepSt();
      go(1);
      $(`form[data-pf=addli][data-l="${D.l}"] input`)?.focus({ preventScroll: true });
    }
  } else if (k === 'send') {
    const b = $('button.pri', f),
      c = cardOf(D.v),
      ci = ST.me.circles[+v.c];
    if (!canLock() || !ci) {
      keepPop(D.v, 'Private sharing doesn’t work in this browser. Try copying the recipe instead.');
      return;
    }
    if (kids && !can('send') && !(await askPin(`${esc(kid().n)} wants to send “${esc(c.t)}” to ${esc(ci.n)}.`))) return;
    b.disabled = true;
    const ok = await sendFam(ci, c, v.note, kids ? kid().n : c.n);
    keepPop(
      D.v,
      ok
        ? `Sent to ${ci.n}.`
        : acctOn() && !circOn()
          ? 'Sign in first, then you can send recipes to your circles.'
          : 'We couldn’t send it. Try again in a minute, or copy it as text or as a code.'
    );
  } else if (k === 'mkcirc') {
    if (!canLock()) {
      $('#fcMsg').textContent = 'Private circles don’t work in this browser.';
      return;
    }
    ST.me.circles.push({ n: clip(v.n, 40), code: newCode(), me: clip(v.me, 40), told: 1 });
    keepSt('me');
    await readFam();
    go(1);
  } else if (k === 'joincirc') {
    const c = cleanCode(v.c);
    if (c.replace(/-/g, '').length !== 12) {
      $('#fcMsg').textContent = 'That code should have 12 letters and numbers. Check it and try again.';
      return;
    }
    if (ST.me.circles.some(x => x.code === c)) {
      $('#fcMsg').textContent = 'You’re already in that circle.';
      return;
    }
    ST.me.circles.push({ n: clip(v.n, 40), code: c, me: clip(v.me, 40) });
    keepSt('me');
    f.reset();
    await readFam();
    go(1);
  } else if (k === 'incode') {
    try {
      const t = v.c.trim().replace(/\s/g, '');
      if (!t.startsWith('KIN1.')) throw 0;
      const c = tidy(JSON.parse(dec.decode(unb(t.slice(5)))), 'code');
      if (!c.i && !c.s) throw 0;
      putCard(c);
      f.reset();
      keepPop('c:' + c.id, 'It’s in your cookbook. Where should it live?');
    } catch {
      $('#fcMsg').textContent = 'That doesn’t look like a recipe code. It should start with KIN1.';
    }
  } else if (k === 'grown') {
    const y = +v.y,
      now = new Date().getFullYear();
    if (+v.m === +D.x && now - y >= 18 && now - y < 110) ask?.(true);
    else $('#gMsg').textContent = 'That didn’t match. Please ask a grown-up.';
  } else if (k === 'pin') {
    const m = $('#pinMsg');
    if (Date.now() < lockT) {
      m.textContent = 'Too many tries. Wait a minute, then try again.';
      return;
    }
    if ((await sha(kp.salt + v.p)) === kp.pin) {
      tries = 0;
      ask?.(true);
    } else {
      $('input', f).value = '';
      if (++tries >= 5) {
        tries = 0;
        lockT = Date.now() + 60000;
        m.textContent = 'Too many tries. Wait a minute, then try again.';
      } else m.textContent = 'That’s not the PIN.';
    }
  } else if (k === 'newpin') {
    await setPin(v.p);
    keepKp();
    f.reset();
    $('#ksMsg').textContent = 'Your PIN is changed.';
  } else if (k === 'kwho') {
    const n = clip(v.n, 16);
    if (v.a === '0') {
      kstep = { s: 'small' };
      go();
      return;
    }
    kstep = { ...kstep, n, age: v.a };
    go();
  } else if (k === 'kparent') {
    if (!kp.pin && v.p1 !== v.p2) {
      $('#kpMsg').textContent = 'Those PINs don’t match.';
      return;
    }
    if (
      !(await (kp.pin
        ? askPin('Type your PIN to give permission.')
        : askGrown('Before you give permission, let’s make sure a grown-up is holding the screen.')))
    )
      return;
    D2().close();
    if (!kp.pin) await setPin(v.p1);
    const id = nid();
    kp.list.push({ id, n: kstep.n, a: kstep.age, ok: Date.now(), fr: { circ: v.share ? 1 : 0 } });
    keepKp();
    ST['k-' + id] = blank();
    kcur = id;
    save('kcur', id);
    kids = true;
    kstep = { s: 1 };
    setK();
    ktab = 'libs';
    tr = null;
    go();
  } else if (k === 'advice') {
    mine.ad = [
      ...(mine.ad || []),
      {
        q: D.v,
        n: clip(v.n, 40),
        made: v.made ? 1 : 0,
        h: ['less', 'right', 'more'].includes(v.h) ? v.h : 'right',
        t: clip(v.t, 500),
        at: Date.now()
      }
    ].slice(-40);
    ver = D.v;
    await pushMine();
    go(1);
    ver = '';
  } else if (k === 'translate') {
    const how = e.submitter?.value || 'ai',
      m = $('#trMsg');
    Object.assign(tr, {
      t: clip(v.t, 70),
      n: clip(v.n, 40),
      sv: clip(v.sv, 12),
      k: FOOD[v.k] ? v.k : 'mains',
      i: clip(v.i, 1500),
      s: clip(v.s, 2500),
      y: clip(v.y, 500),
      pub: v.pub ? 1 : 0
    });
    const chart = () => ({
      items: tr.i
        .split('\n')
        .filter(x => x.trim())
        .slice(0, 40)
        .map(rough),
      steps: [],
      al: '',
      ask: []
    });
    if (how === 'chart') {
      tr.out = chart();
      go(1);
      $('#trOut')?.scrollIntoView({ block: 'start' });
      return;
    }
    if (
      kids &&
      !(await askPin('Claude will read this recipe and suggest amounts. It’s OK to use the chart instead.'))
    )
      return;
    if (D2().open) D2().close();
    $$('button', f).forEach(b => (b.disabled = true));
    m.textContent = 'Measuring. This can take a little while…';
    let note = '';
    try {
      tr.out = await aiMeasure(tr);
    } catch (x) {
      tr.out = chart();
      note =
        {
          rate_limited: 'Claude is busy right now, so we used our measuring chart.',
          not_granted: 'We used our measuring chart, since Claude wasn’t allowed.',
          none: 'Claude isn’t available in this view, so we used our measuring chart.'
        }[x?.code] || 'Claude couldn’t finish that one, so we used our measuring chart.';
    }
    if (cur !== 'write') return;
    go(1);
    $('#trMsg').textContent = note || 'Done. Take a look.';
    $('#trOut')?.scrollIntoView({ block: 'start' });
  } else if (k === 'mine') {
    /* Saved as typed. Measuring it is part of the Recipe Calculator. */
    const c = tidy({ ...v, m: [] }, 'mine');
    putCard(c);
    badge('write');
    keepSt();
    tr = null;
    location.hash = 'card-' + c.id;
  } else if (k === 'trsave') {
    const c = tidy(
      {
        ...tr,
        m: tr.out.items.map((x, n) => ({ o: x.o, v: v['v' + n], g: v['g' + n], note: x.note })),
        s: v.s,
        al: v.al
      },
      'mine'
    );
    putCard(c);
    if (v.lib) s.put['c:' + c.id] = [v.lib];
    badge('write');
    keepSt();
    const as = tr.out.ask || [];
    tr = null;
    if (v.pub && !kids) {
      /* The recipe is saved either way. Asking other cooks is part of Pro. */
      if (proNeeded('calc')) {
        location.hash = 'pro';
        return;
      }
      await postAsk(c, as);
      location.hash = 'weigh';
    } else location.hash = 'card-' + c.id;
  }
});

/* Sets up a page once it’s drawn. */
const afterGo = n => {
  drawCard();
  famPics();
  afterBook(n);
  if (n === 'measure' && $('#xn')) {
    conv();
    temp();
  }
  if (n === 'games') ['kg', 'kr'].forEach(x => $('#' + x).addEventListener('input', guess));
};

/* The Kitchen Tools dropdown in the top menu. */
const toolMenu = on => {
  const m = $('#toolMenu'),
    t = $$('nav.top a.dd').find(a => a.offsetParent);
  if (!m || !t) return;
  $$('nav.top a.dd').forEach(a => a.setAttribute('aria-expanded', !!on));
  if (!on) {
    m.hidden = true;
    return;
  }
  const h = location.hash.slice(1);
  m.innerHTML = [['tools', 'All Tools'], ...TOOLS()]
    .map(([k, n]) => `<a href="#${k}"${k === h ? ' aria-current="page"' : ''}>${n}</a>`)
    .join('');
  m.hidden = false;
  const r = t.getBoundingClientRect(),
    w = document.documentElement.clientWidth;
  m.style.left = Math.max(8, Math.min(r.left - 14, w - m.offsetWidth - 8)) + 'px';
};

/* Opens and closes the Kitchen Tools dropdown. */
document.addEventListener(
  'click',
  e => {
    const t = e.target.closest('nav.top a.dd');
    if (t) {
      e.preventDefault();
      e.stopPropagation();
      toolMenu($('#toolMenu').hidden);
    } else toolMenu(0);
  },
  true
);

/* Opens and closes the Kitchen Tools dropdown. */
document.addEventListener('keydown', e => {
  const m = $('#toolMenu'),
    t = $$('nav.top a.dd').find(a => a.offsetParent);
  if (e.key === 'Escape' && !m.hidden) {
    toolMenu(0);
    t?.focus();
  } else if (e.target === t && (e.key === 'ArrowDown' || e.key === ' ')) {
    e.preventDefault();
    toolMenu(1);
    $('a', m).focus();
  } else if (m.contains(e.target) && /^Arrow(Up|Down)$/.test(e.key)) {
    e.preventDefault();
    const a = $$('a', m);
    a[(a.indexOf(e.target) + (e.key === 'ArrowDown' ? 1 : -1) + a.length) % a.length].focus();
  }
});

/* Opens and closes the Kitchen Tools dropdown. */
document.addEventListener('focusin', e => {
  if (!e.target.closest('#toolMenu,nav.top a.dd')) toolMenu(0);
});

/* Opens and closes the Kitchen Tools dropdown. */
addEventListener('resize', () => toolMenu(0));
