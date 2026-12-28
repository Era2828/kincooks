/* ============================================================================
   KINCOOKS  |  ACTIONS AND START-UP
   Taps and forms for the rest of the app, photo uploads, and the code that starts everything.
   ============================================================================
   In this file:
     shareId, assets  What’s being shared, and the photo uploader.
     shrink           Makes a photo smaller before uploading.
     send             Uploads a photo or video.
     copy             The “Copy link” button.
   ============================================================================ */

/* What’s being shared, and the photo uploader. */
let shareId = 'app',
  assets = null;

/* Makes a photo smaller before uploading. */
const shrink = f =>
  new Promise((ok, no) => {
    const u = URL.createObjectURL(f),
      i = new Image();
    i.onload = () => {
      const k = Math.min(1, 1600 / Math.max(i.naturalWidth, i.naturalHeight)),
        c = document.createElement('canvas');
      c.width = Math.round(i.naturalWidth * k);
      c.height = Math.round(i.naturalHeight * k);
      c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
      URL.revokeObjectURL(u);
      c.toBlob(b => (b ? ok(b) : no(new Error('We couldn’t read that photo.'))), 'image/jpeg', 0.86);
    };
    i.onerror = () => no(new Error('We couldn’t open that photo. Try saving it as a JPG first.'));
    i.src = u;
  });

/* Uploads a photo or video. */
const send = async f => {
  const v = f.type.startsWith('video/');
  if (!v && !f.type.startsWith('image/')) throw new Error('Please choose a photo or a video.');
  if (v && f.size > 30 * 1048576) throw new Error('That video is over 30 MB. Try a shorter clip.');
  if (!assets)
    throw new Error('Photos and videos can’t be added from this view yet. Your words can still be shared.');
  const r = await assets.upload(v ? f : await shrink(f));
  return { a: r.id, v: v ? 1 : 0 };
};

/* The “Copy link” button. */
const copy = async (b, id) => {
  const s = shareSet(id);
  try {
    await navigator.clipboard.writeText(s.txt + ' ' + s.url);
    b.textContent = 'Copied!';
  } catch {
    b.textContent = 'Couldn’t copy';
  }
  setTimeout(() => (b.textContent = 'Copy link'), 1800);
};

/* Taps everywhere else. */
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (b.id === 'kidsBtn') {
    if (kids) kidsOff();
    else {
      if (kstep.s !== 'small') kstep = { s: 1 };
      location.hash === '#kids' ? go() : (location.hash = 'kids');
    }
  } else if (b.id === 'alarmOff') $('#alarm').hidden = true;
  else if (b.id === 'dlgX') $('#dlg').close();
  else if ('share' in d) {
    if (kids) return;
    shareId = d.share;
    const r = rec(shareId);
    $('#dlgP').textContent = r
      ? `Send ${r.t} to someone who’d love it.`
      : 'Invite your family and friends to the table.';
    $('#dlgS').innerHTML = shareSet(shareId).html;
    $('#dlg').showModal();
  } else if ('copy' in d) copy(b, b.closest('[data-sid]')?.dataset.sid || shareId);
  else if ('kind' in d) {
    flt.food = d.kind;
    shown = 48;
    $$('[data-kind]').forEach(x => x.setAttribute('aria-pressed', x.dataset.kind === flt.food));
    list();
  } else if ('more' in d) {
    shown += 48;
    list();
  } else if ('nom' in d) {
    pre = { k: d.nom, d: d.dish || '' };
    if (cur === 'today') go();
    else location.hash = 'today';
  } else if (d.delph) {
    const x = (mine.ph || []).find(x => String(x.at) === d.delph);
    mine.ph = (mine.ph || []).filter(x => String(x.at) !== d.delph);
    pushMine();
    if (x && assets) assets.delete(x.a).catch(() => {});
    go(1);
  } else if ('meal' in d) {
    flt.meal = d.meal;
    $$('[data-meal]').forEach(x => x.setAttribute('aria-pressed', x.dataset.meal === flt.meal));
    list();
  } else if ('lucky' in d) location.hash = 'recipe-' + R[Math.floor(Math.random() * R.length)].id;
  else if ('us' in d) {
    us = !us;
    save('us', us);
    go(1);
  } else if (d.sv) {
    const id = location.hash.slice(8),
      r = rec(id),
      st = r.s >= 20 ? 6 : r.s >= 8 ? 4 : 2,
      n = serv[id] || r.s;
    serv[id] = d.sv === '0' ? r.s : Math.max(st, n + st * d.sv);
    go(1);
  } else if (d.timer) {
    addT(+d.timer, d.label);
    badge('time');
    if (cur !== 'timers') {
      const o = b.textContent;
      b.textContent = 'Timer started';
      setTimeout(() => (b.textContent = o), 1800);
    }
  } else if (d.divvy) {
    crew.plan = d.divvy;
    save('crew', crew);
    location.hash = 'hands';
    setTimeout(assign, 60);
  } else if ('assign' in d) {
    crew.plan = $('#plan').value;
    assign();
  } else if (d.delw) {
    crew.who.splice(+d.delw, 1);
    save('crew', crew);
    go(1);
  } else if (d.delm) {
    meas.splice(+d.delm, 1);
    save('meas', meas);
    go(1);
  } else if (d.dela) {
    mine[d.dela] = (mine[d.dela] || []).filter(x => String(x.at) !== d.at);
    pushMine();
    go(1);
  } else if (d.delf) {
    mine.f = (mine.f || []).filter(x => String(x.at) !== d.delf);
    pushMine();
    go(1);
  } else if ('spin' in d)
    $('#spin').textContent = [
      'Orange peel!',
      'Coconut milk!',
      'A handful of raisins!',
      'Cardamom!',
      'Mango on top!',
      'Crushed pistachios!',
      'Toasted almonds!',
      'Rose water!',
      'Cocoa!',
      'Berries!'
    ][Math.floor(Math.random() * 10)];
  else if ('bingo' in d) {
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    const o = $$('[data-bingo]').map(x => x.getAttribute('aria-pressed') === 'true');
    $('#bingoMsg').textContent = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ].some(l => l.every(x => o[x]))
      ? 'Bingo! The last dumpling is yours.'
      : '';
  } else if (d.fest) {
    fest.id = d.fest;
    save('fest', fest);
    go(1);
  } else {
    const c = b.closest('[data-t]'),
      t = c && timers.find(x => x.id === c.dataset.t);
    if (t) {
      if ('tp' in d) {
        if (t.run) {
          t.left = left(t);
          t.run = 0;
        } else {
          t.end = Date.now() + t.left * 1000;
          t.run = 1;
        }
      } else if ('t1' in d) {
        if (t.run) t.end += 60000;
        else {
          t.left = (t.rang ? 0 : t.left) + 60;
          if (t.rang) {
            t.rang = 0;
            t.run = 1;
            t.end = Date.now() + 60000;
          }
        }
      } else if ('tx' in d) timers = timers.filter(x => x !== t);
      save('timers', timers);
      drawT();
    }
  }
});

/* Taps everywhere else. */
document.addEventListener('click', e => {
  const a = e.target.closest('a');
  if (!a) return;
  if (a.dataset.to) jump = a.dataset.to;
  if (a.hash === '#box') ver = a.dataset.ver || '';
});

/* Menus and tick boxes. */
document.addEventListener('change', e => {
  const t = e.target,
    d = t.dataset;
  if (d.f) {
    flt[d.f] = t.value;
    shown = 48;
    list();
  } else if (d.sel) {
    sel = $$('[data-sel]:checked').map(x => x.dataset.sel);
    save('sel', sel);
    same();
  } else if (d.ok) {
    crew.jobs[d.ok].ok = t.checked ? 1 : 0;
    save('crew', crew);
    jobs();
  } else if (d.who) {
    crew.jobs[d.who].w = t.value;
    save('crew', crew);
  } else if (t.id === 'plan') {
    crew.plan = t.value;
    save('crew', crew);
  } else if (t.id === 'fd') {
    fest.date = t.value;
    save('fest', fest);
    go(1);
  }
});

/* Keeps a half-written review safe. */
document.addEventListener('input', e => {
  const f = e.target.closest('#revForm');
  if (!f) return;
  const v = Object.fromEntries(new FormData(f));
  draft[f.dataset.id] = v;
  save('draft', draft);
  $$('.rate label', f).forEach((l, x) => l.classList.toggle('f', x < +(v.s || 0)));
});

/* Forms everywhere else. */
document.addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target,
    v = Object.fromEntries(new FormData(f));
  if (f.id === 'revForm') {
    if (!v.s) {
      $('#revMsg').textContent = 'Pick a star or two first.';
      return;
    }
    const id = f.dataset.id;
    mine.r = { ...mine.r, [id]: { s: +v.s, n: v.n.trim(), t: v.t.trim(), a: v.a.trim(), at: Date.now() } };
    delete draft[id];
    save('draft', draft);
    const ok = await pushMine();
    go(1);
    $('#revMsg').textContent = ok
      ? 'Thank you! It’s at the table for everyone.'
      : 'Thank you! It’s saved on this device for now.';
  } else if (f.id === 'pForm') {
    mine.p = [
      ...(mine.p || []),
      { n: v.n.trim(), w: v.w.trim(), c: v.c.trim(), y: v.y.trim(), at: Date.now() }
    ].slice(-20);
    const ok = await pushMine();
    go(1);
    $('#pMsg').textContent = ok ? 'Passed on. Now invite the next cook.' : 'Saved on this device for now.';
  } else if (f.id === 'hForm') {
    homeQ = v.q.trim();
    location.hash = 'recipes';
  } else if (f.id === 'phForm') {
    const b = $('button.pri', f),
      m = $('#phMsg');
    b.disabled = true;
    m.textContent = 'Uploading…';
    try {
      const u = await send(v.file);
      mine.ph = [
        ...(mine.ph || []),
        { r: f.dataset.id, ...u, n: v.n.trim(), c: v.c.trim(), at: Date.now() }
      ].slice(-60);
      const ok = await pushMine();
      go(1);
      $('#phMsg').textContent = ok
        ? 'Beautiful. It’s on the table for everyone.'
        : 'Saved on this device for now.';
    } catch (x) {
      b.disabled = false;
      m.textContent = x?.message || 'That didn’t upload. Please try again.';
    }
  } else if (f.id === 'fForm') {
    let u = {};
    if (v.file?.size) {
      const m = $('#fMsg'),
        b = $('button.pri', f);
      b.disabled = true;
      m.textContent = 'Uploading…';
      try {
        u = await send(v.file);
      } catch (x) {
        b.disabled = false;
        m.textContent = x?.message || 'The photo didn’t upload. Try again, or leave it out.';
        return;
      }
    }
    const vv = ver;
    ver = '';
    mine.f = [
      ...(mine.f || []),
      {
        ...(u.a ? { a: u.a, v: u.v } : {}),
        k: FOOD[v.k] ? v.k : 'mains',
        ...(vv ? { of: vv } : {}),
        t: v.t.trim(),
        n: v.n.trim(),
        w: v.w.trim(),
        i: v.i.trim(),
        s: v.s.trim(),
        y: v.y.trim(),
        at: Date.now()
      }
    ].slice(-12);
    const ok = await pushMine();
    go(1);
    $('#fMsg').textContent = ok
      ? 'It’s in the box. Thank you for sharing it.'
      : 'Saved on this device for now.';
  } else if (f.id === 'nForm') {
    mine.nm = [
      ...(mine.nm || []),
      {
        k: KIN.includes(v.k) ? v.k : '',
        d: v.d.trim(),
        n: v.n.trim(),
        w: v.w.trim(),
        y: v.y.trim(),
        at: Date.now()
      }
    ].slice(-10);
    const ok = await pushMine();
    go(1);
    pre = {};
    $('#nMsg').textContent = ok
      ? 'Saved them a seat. Go and tell them, it’ll make their day.'
      : 'Saved on this device for now.';
  } else if (f.id === 'wlForm') {
    mine.wl = [...(mine.wl || []), { k: f.dataset.k, n: v.n.trim(), t: v.t.trim(), at: Date.now() }].slice(
      -20
    );
    const ok = await pushMine();
    go(1);
    $('#wlMsg').textContent = ok ? 'It’s on the wall. Thank you!' : 'Saved on this device for now.';
  } else if (f.id === 'mForm') {
    const g = [v.g1, v.g2, v.g3].map(Number).filter(x => x > 0);
    if (!g.length) return;
    meas = meas.filter(m => !m.sample);
    meas.push({
      who: v.who.trim(),
      tool: v.tool,
      what: v.what.trim(),
      g: Math.round((g.reduce((a, b) => a + b) / g.length) * 10) / 10
    });
    save('meas', meas);
    go(1);
    $('#cm').value = meas.length - 1;
    calc();
  } else if (f.id === 'wForm') {
    let n = v.n.trim(),
      b = n,
      x = 2;
    while (crew.who.some(p => p.n === n)) n = b + ' ' + x++;
    crew.who.push({ n, k: v.k ? 1 : 0 });
    save('crew', crew);
    go(1);
    $('#wn').focus({ preventScroll: true });
  } else if (f.id === 'tForm') {
    const m = (+v.h || 0) * 60 + (+v.m || 0);
    if (m > 0) {
      addT(m, v.l.trim());
      badge('time');
    }
  }
});

/* Opens a page whenever the web address changes. */
addEventListener('hashchange', () => go());

setK();

go();

tick();

startLang();

/* Photo uploads, when the app runs inside Claude. */
(async () => {
  try {
    assets = await claude.use('assets');
  } catch {}
})();

/* The shared table: loads every cook’s posts and starts account syncing. */
(async () => {
  try {
    const [d, u] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!d || !u) return;
    uid = await u.id();
    if (!uid) return;
    let first = 1;
    portalStart(d);
    d.collection('reviews').onSnapshot(
      s => {
        const a = s.docs.map(x => ({ id: x.id, ...x.data() }));
        const m = a.find(x => x.id === uid);
        if (m) {
          const r = { ...(m.r || {}) };
          for (const k in mine.r) if (!r[k] || (+mine.r[k].at || 0) > (+r[k].at || 0)) r[k] = mine.r[k];
          const mg = k =>
            first
              ? [...(m[k] || []), ...(mine[k] || []).filter(x => !(m[k] || []).some(y => y.at === x.at))]
              : m[k] || [];
          mine = {
            r,
            p: mg('p'),
            f: mg('f'),
            nm: mg('nm'),
            wl: mg('wl'),
            ph: mg('ph'),
            q: mg('q'),
            ad: mg('ad')
          };
          save('mine', mine);
        }
        others = a.filter(x => x.id !== uid);
        db = d;
        if (first) {
          first = 0;
          if (
            Object.keys(mine.r).length ||
            ['p', 'f', 'nm', 'wl', 'ph', 'q', 'ad'].some(k => mine[k]?.length)
          )
            pushMine();
        }
        refresh();
      },
      () => {}
    );
  } catch {}
})();
