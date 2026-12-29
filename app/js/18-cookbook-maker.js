/* ============================================================================
   KINCOOKS  |  MEMORIES, RECIPE CARDS AND PRINTED BOOKS
   Family memories, growing up at 18, 3 x 5 recipe cards, and the 6 x 9 book maker that builds print-ready PDFs.
   ============================================================================
   In this file:
     MM, BK, bk    Memories and books, saved on this device and privately in the account.
     keepAll       Saves to this browser, and notices when it is full.
     putIn         Saves one memory or book.
     dropIn        Deletes one.
     syncIn        Keeps memories and books matching on every device.
     syncBook      Starts that syncing.
     bmp           Opens a picture.
     pack2         Shrinks a picture so it fits in private storage.
     okPic         Checks that a saved picture is safe to show.
     mems          All memories, newest first.
     longDate      A date in words.
     printable     Recipes we may print. Linked recipes belong to other cooks.
     linkOnly      How many saved recipes are only links.
     saveFile      Hands a finished file to the person.
     fileName      A tidy file name.
     THEMES        Cover themes: name, background, ink, accent, soft tint, pattern.
     TH            Finds a theme.
     newBook       A blank book.
     imgs, svgImg  Pictures already drawn.
     markImg       The KC logo, in any color.
     plateImg      A plate drawing.
     HEAD, BODY    Heading and body fonts for print.
     splitWords    Splits text into words, in any language.
     wrap          Breaks text into lines.
     put           Writes one line, left to right or right to left.
     fit           Shrinks a heading until it fits.
     cover2        Fills a box with a photo.
     pattern       Draws a theme’s background.
     brand         The KinCooks name and logo, on every cover.
     PL            Drawings used on covers.
     frontCover    Draws the front cover.
     backCover     Draws the back cover.
     coverPic      The person’s own cover picture.
     svgCache      Loads a saved picture.
     sheet         A blank page to draw on. 72 points to an inch.
     pdf           Puts finished pages into one PDF.
     shoot         Draws every page at print quality.
     fontsReady    Waits for the fonts.
     needs         A recipe’s ingredients, ready to print.
     howTo         A recipe’s steps.
     FIXED         The words printed in every book.
     textsOf       All the words in some recipes, for translating.
     cardFaces     Lays recipes out on 3 x 5 cards.
     PAPER         Paper choices for cards.
     cardPages     Places cards on paper, with the backs lined up.
     PW, PH        Book page size: 6 x 9 inches plus trim.
     bookPages     Lays out the whole inside of a book.
     bookRecipes   The recipes chosen for a book.
     bookMems      The memories chosen for a book.
     spineOf       Softcover spine width, from the page count.
     say2          Shows progress.
     preview       Draws the preview.
     seeCards      Draws the card preview.
     cardList      The recipes chosen for cards.
     picks         A list of recipes to tick.
     themePick     The theme chooser.
     nothing       Shown when no recipes are saved yet.
     onlyLinks     Explains why linked recipes can’t be printed.
     printCard     The “Print your cookbook” box under My Cookbook.
     turnsBox      What happens when a kid turns 18.
     kidFile       Everything a grown-up child takes with them.
     moveIn        Reads that file into their own account, checking every piece.
     pull          Reads the book form.
     bkT           Waits for a pause in typing.
     later         Saves and redraws soon.
     run           Runs one print job at a time.
     afterBook     Draws previews once a page opens.
   ============================================================================ */

/* Memories and books, saved on this device and privately in the account. */
let MM = load('memories', {}),
  BK = load('books', {}),
  bk = null,
  cd = load('cardset', { paper: 'sheet', theme: 'garden', off: {} }),
  bkPic = null,
  bkPg = 0,
  memPic = '',
  memDraft = {},
  memFull = 0,
  busy = '';

/* Saves to this browser, and notices when it is full. */
const keepAll = (n, o) => {
  try {
    localStorage.setItem('ws-' + n, JSON.stringify(o));
    onSave(n);
    return 1;
  } catch {
    memFull = 1;
    return 0;
  }
};

/* Saves one memory or book. */
const putIn = (o, n, x) => {
  x.at = Date.now();
  x.u = 1;
  o[x.id] = x;
  const ok = keepAll(n, o);
  if (pdb) {
    const { u, ...y } = x;
    return queue(n + x.id, () => pdb.doc(root() + '/' + n + '/all/' + x.id).set(plain(y))).then(() => {
      if (!saveBad && o[x.id]) {
        delete o[x.id].u;
        keepAll(n, o);
      }
      return !saveBad;
    });
  }
  return Promise.resolve(!!ok);
};

/* Deletes one. */
const dropIn = (o, n, id) => {
  delete o[id];
  keepAll(n, o);
  if (pdb) queue(n + id, () => pdb.doc(root() + '/' + n + '/all/' + id).delete());
};

/* Keeps memories and books matching on every device. */
const syncIn = (d, o, n, pages) => {
  let f = 1;
  d.collection(root() + '/' + n + '/all').onSnapshot(
    s => {
      if (s.metadata.fromCache && !s.docs.length) return;
      const ids = {};
      s.docs.forEach(x => {
        ids[x.id] = 1;
        const v = x.data();
        if (!o[x.id]?.u || (+v.at || 0) > (+o[x.id].at || 0)) o[x.id] = plain({ ...v, id: x.id });
      });
      if (!s.metadata.fromCache) {
        for (const id in o)
          if (!ids[id]) {
            if (o[id].u) {
              if (f) putIn(o, n, o[id]);
            } else delete o[id];
          }
        f = 0;
      }
      keepAll(n, o);
      if (pages.includes(cur) && !typing()) go(1);
    },
    () => {}
  );
};

/* Starts that syncing. */
const syncBook = d => {
  syncIn(d, MM, 'memories', ['memories']);
  syncIn(d, BK, 'books', ['books']);
};

/* Opens a picture. */
const bmp = f =>
  new Promise((ok, no) => {
    const u = URL.createObjectURL(f),
      i = new Image();
    i.onload = () => {
      URL.revokeObjectURL(u);
      ok(i);
    };
    i.onerror = () => no(new Error('We couldn’t open that picture. Try saving it as a JPG or PNG first.'));
    i.src = u;
  });

/* Shrinks a picture so it fits in private storage. */
const pack2 = async (f, max, limit) => {
  if (!f.type.startsWith('image/')) throw new Error('Please choose a photo or a picture.');
  const i = await bmp(f);
  let m = max,
    q = 0.85,
    o = '';
  for (let n = 0; n < 14; n++) {
    const k = Math.min(1, m / Math.max(i.naturalWidth || max, i.naturalHeight || max)),
      c = document.createElement('canvas');
    c.width = Math.max(1, Math.round((i.naturalWidth || max) * k));
    c.height = Math.max(1, Math.round((i.naturalHeight || max) * k));
    const x = c.getContext('2d');
    x.fillStyle = '#fff';
    x.fillRect(0, 0, c.width, c.height);
    x.drawImage(i, 0, 0, c.width, c.height);
    o = c.toDataURL('image/jpeg', q);
    if (o.length <= limit) return o;
    q > 0.6 ? (q -= 0.09) : (m *= 0.82);
  }
  return o;
};

/* Checks that a saved picture is safe to show. */
const okPic = s =>
  typeof s === 'string' && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(s) && s.length < 400000 ? s : '';

/* All memories, newest first. */
const mems = () =>
  Object.values(MM).sort((a, b) =>
    (b.d || '') < (a.d || '') ? -1 : (b.d || '') > (a.d || '') ? 1 : b.at - a.at
  );

/* A date in words. */
const longDate = d =>
  /^\d{4}-\d\d-\d\d$/.test(d || '')
    ? new Date(d + 'T12:00').toLocaleDateString(lang === 'en' ? 'en-US' : lang, {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    : '';

/* Recipes we may print. Linked recipes belong to other cooks. */
const printable = () => everything().filter(x => canGive(x.k));

/* How many saved recipes are only links. */
const linkOnly = () => everything().filter(x => !canGive(x.k)).length;

/* Hands a finished file to the person. */
const saveFile = async (name, blob) => {
  const d = globalThis.claude?.use ? await claude.use('downloads').catch(() => null) : null;
  if (d) {
    try {
      await d.save({ filename: name, data: blob });
      return 'Saved. Look in your downloads.';
    } catch (e) {
      return (
        {
          declined: 'No problem. It wasn’t saved.',
          rate_limited: 'Give it a moment, then try again.',
          host_unavailable: 'This app can’t save files. Open KinCooks in a web browser and try again.'
        }[e?.code] || 'We couldn’t save it here. Try opening KinCooks in a web browser on a computer.'
      );
    }
  }
  if (globalThis.claude?.use)
    return 'We couldn’t save it in this view. Open KinCooks signed in to Claude and try again.';
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  return 'Saved. Look in your downloads.';
};

/* A tidy file name. */
const fileName = (t, e) =>
  (String(t)
    .normalize('NFKD')
    .replace(/[^\p{L}\p{N} _-]/gu, '')
    .trim()
    .replace(/\s+/g, '_')
    .slice(0, 60) || 'KinCooks') + e;

/* Cover themes: name, background, ink, accent, soft tint, pattern. */
const THEMES = {
  garden: ['Garden green', '#1f7a4d', '#ffffff', '#ffb938', '#ddf1dc', 'plates'],
  mango: ['Mango table', '#ffb938', '#12352a', '#d6382b', '#fff1d2', 'stitch'],
  tomato: ['Tomato red', '#d6382b', '#ffffff', '#ffb938', '#fde3df', 'dots'],
  evening: ['Evening kitchen', '#12352a', '#ffffff', '#ffb938', '#dfe9e4', 'stars'],
  gingham: ['Picnic gingham', '#fff8f0', '#8f1f16', '#d6382b', '#fdebe6', 'gingham'],
  coast: ['Coastal blue', '#2b5f8a', '#ffffff', '#ffd98a', '#dfecf6', 'waves'],
  holiday: ['Holiday table', '#7a1f2b', '#ffffff', '#e5b95c', '#f7e6e4', 'stars'],
  lavender: ['Lavender', '#6a4b9a', '#ffffff', '#ffd1e3', '#ece5f7', 'dots'],
  plain: ['Simple cream', '#fbf5e6', '#12352a', '#1f7a4d', '#f4ecd6', 'none']
};

/* Finds a theme. */
const TH = t => THEMES[t] || THEMES.garden;

/* A blank book. */
const newBook = () => ({
  id: nid(),
  title: 'Our Family Cookbook',
  sub: 'Recipes from our kitchen',
  from: '',
  gift: 0,
  to: '',
  note: '',
  theme: 'garden',
  style: 'art',
  img: '',
  bind: 'soft',
  off: {},
  moff: {},
  mem: 1
});

/* Pictures already drawn. */
const imgs = {},
  svgImg = (k, s) =>
    (imgs[k] ??= new Promise(ok => {
      const i = new Image();
      i.onload = () => ok(i);
      i.onerror = () => ok(null);
      i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
    }));

/* The KC logo, in any color. */
const markImg = c => {
  const s = $('.logo svg').cloneNode(true);
  s.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  s.setAttribute('width', '792');
  s.setAttribute('height', '424');
  return svgImg('mark' + c, s.outerHTML.replace(/#FFFFFF/gi, c));
};

/* A plate drawing. */
const plateImg = k =>
  svgImg(
    'p' + k,
    plateSvg(k).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="720" height="736" ')
  );

/* Heading and body fonts for print. */
const HEAD = z => `${z}px Pacifico, ${headFont()}`,
  BODY = (z, w = 400) => `${w} ${z}px Raleway, ${bodyFont()}`;

/* Splits text into words, in any language. */
const splitWords = t => {
  const o = [];
  for (const w of String(t).split(/(\s+)/)) {
    if (!w) continue;
    if (/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af\u0e00-\u0e7f]/.test(w) && !/[\uac00-\ud7af]/.test(w))
      o.push(
        ...(globalThis.Intl?.Segmenter
          ? [...new Intl.Segmenter(lang, { granularity: 'word' }).segment(w)].map(x => x.segment)
          : [...w])
      );
    else o.push(w);
  }
  return o;
};

/* Breaks text into lines. */
const wrap = (x, t, w) => {
  const o = [];
  for (const para of String(t || '').split('\n')) {
    let l = '';
    for (let k of splitWords(para)) {
      while (x.measureText(k).width > w && k.length > 1) {
        let n = k.length;
        while (n > 1 && x.measureText(l + k.slice(0, n)).width > w) n--;
        if (n <= 1 && l) {
          o.push(l.trimEnd());
          l = '';
          continue;
        }
        o.push(l + k.slice(0, n));
        l = '';
        k = k.slice(n);
      }
      if (x.measureText(l + k).width > w && l.trim()) {
        o.push(l.trimEnd());
        l = k.trimStart();
      } else l += k;
    }
    o.push(l.trimEnd());
  }
  return o;
};

/* Writes one line, left to right or right to left. */
const put = (x, t, l, y, w, a = 's') => {
  const r = isRtl();
  x.direction = r ? 'rtl' : 'ltr';
  if (a === 'c') {
    x.textAlign = 'center';
    x.fillText(t, l + w / 2, y);
  } else {
    const right = (a === 'e') !== r;
    x.textAlign = right ? 'right' : 'left';
    x.fillText(t, right ? l + w : l, y);
  }
};

/* Shrinks a heading until it fits. */
const fit = (x, t, w, z, min, max) => {
  for (;;) {
    x.font = HEAD(z);
    const l = wrap(x, t, w);
    if ((l.length <= max && l.every(q => x.measureText(q).width <= w)) || z <= min) return { z, l };
    z -= 1.5;
  }
};

/* Fills a box with a photo. */
const cover2 = (x, i, l, t, w, h) => {
  const iw = i.naturalWidth || i.width,
    ih = i.naturalHeight || i.height,
    k = Math.max(w / iw, h / ih);
  x.save();
  x.beginPath();
  x.rect(l, t, w, h);
  x.clip();
  x.drawImage(i, l + (w - iw * k) / 2, t + (h - ih * k) / 2, iw * k, ih * k);
  x.restore();
};

/* Draws a theme’s background. */
const pattern = (x, th, l, t, w, h) => {
  const [, bg, , ac, , p] = th;
  x.save();
  x.beginPath();
  x.rect(l, t, w, h);
  x.clip();
  x.fillStyle = bg;
  x.fillRect(l, t, w, h);
  if (p === 'gingham') {
    x.fillStyle = ac + '3a';
    for (let i = 0; i < w; i += 36) x.fillRect(l + i, t, 18, h);
    for (let i = 0; i < h; i += 36) x.fillRect(l, t + i, w, 18);
  }
  if (p === 'dots') {
    x.fillStyle = '#ffffff26';
    for (let r = 0, j = 0; r < h + 20; r += 26, j++)
      for (let i = (j % 2) * 13; i < w + 20; i += 26) {
        x.beginPath();
        x.arc(l + i, t + r, 3.2, 0, 7);
        x.fill();
      }
  }
  if (p === 'waves') {
    x.strokeStyle = '#ffffff2e';
    x.lineWidth = 2.5;
    for (let r = 8; r < h + 20; r += 22) {
      x.beginPath();
      for (let i = -20; i < w + 40; i += 4) x.lineTo(l + i, t + r + Math.sin(i / 14) * 5);
      x.stroke();
    }
  }
  if (p === 'stars') {
    x.fillStyle = ac + '66';
    let s = 7;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < (w * h) / 2600; i++) {
      const a = l + rnd() * w,
        b = t + rnd() * h,
        r = 0.8 + rnd() * 2.2;
      x.beginPath();
      for (let q = 0; q < 8; q++) {
        const g = (q * Math.PI) / 4,
          d = q % 2 ? r * 0.42 : r * 1.5;
        x.lineTo(a + Math.cos(g) * d, b + Math.sin(g) * d);
      }
      x.fill();
    }
  }
  if (p === 'stitch') {
    x.strokeStyle = '#ffffffcc';
    x.lineWidth = 2.4;
    x.lineCap = 'round';
    x.setLineDash([0.1, 8]);
    x.strokeRect(l + 22, t + 22, w - 44, h - 44);
    x.setLineDash([]);
  }
  x.restore();
};

/* The KinCooks name and logo, on every cover. */
const brand = async (x, cx, y, c, z = 1) => {
  const m = await markImg(c),
    w = 62 * z,
    h = (w * 212) / 396;
  x.font = `${19 * z}px Pacifico`;
  x.direction = 'ltr';
  const tw = x.measureText('KinCooks').width,
    l = cx - (w + 6 * z + tw) / 2;
  if (m) x.drawImage(m, l, y - h * 0.72, w, h);
  x.fillStyle = c;
  x.textAlign = 'left';
  x.fillText('KinCooks', l + w + 6 * z, y);
};

/* Drawings used on covers. */
const PL = ['loaf', 'bowl', 'pie', 'nood', 'cookie', 'curry', 'dump', 'soup', 'egg'];

/* Draws the front cover. */
async function frontCover(x, b, l, t, w, h, o) {
  const th = TH(b.theme),
    [, bg, ink, ac] = th,
    pic = b.style !== 'art' ? await coverPic(b) : null,
    F = { l, t, w, h };
  if (!o?.done) pattern(x, th, l, t, w, h);
  if (o) {
    t += o.v;
    h -= o.v * 2;
    w -= o.o;
    if (o.left) l += o.o;
  }
  const m = 40,
    iw = w - m * 2;
  if (pic && b.style === 'full') {
    cover2(x, pic, F.l, F.t, F.w, F.h);
    const f = fit(x, b.title, iw - 20, 46, 22, 3),
      sh = f.l.length * f.z * 1.32 + (b.sub ? 30 : 10) + 34;
    x.fillStyle = bg;
    x.globalAlpha = 0.96;
    x.fillRect(F.l, t + h * 0.11, F.w, sh);
    x.globalAlpha = 1;
    x.fillStyle = ink;
    let y = t + h * 0.11 + 22 + f.z * 0.86;
    x.font = HEAD(f.z);
    f.l.forEach(q => {
      put(x, q, l + m, y, iw, 'c');
      y += f.z * 1.32;
    });
    if (b.sub) {
      x.font = BODY(13, 600);
      put(x, wrap(x, b.sub, iw)[0], l + m, y - f.z * 0.24 + 6, iw, 'c');
    }
    x.fillStyle = bg;
    x.fillRect(F.l, t + h - 64, F.w, F.t + F.h - t - h + 64);
    await brand(x, l + w / 2, t + h - 26, ink, 1.05);
    return;
  }
  const f = fit(x, b.title, iw, 50, 22, 3);
  let y = t + h * 0.1 + f.z;
  x.fillStyle = ink;
  x.font = HEAD(f.z);
  f.l.forEach(q => {
    put(x, q, l + m, y, iw, 'c');
    y += f.z * 1.32;
  });
  y -= f.z * 0.3;
  if (b.sub) {
    x.font = BODY(14, 600);
    wrap(x, b.sub, iw)
      .slice(0, 2)
      .forEach(q => {
        put(x, q, l + m, y + 8, iw, 'c');
        y += 19;
      });
  }
  const by = t + h - 84,
    sz = Math.min(iw, by - y - 34),
    px = l + w / 2,
    py = y + 18 + (by - y - 18) / 2;
  if (pic) {
    const pw = iw - 10,
      ph = Math.min(sz, pw * 1.05);
    x.fillStyle = '#fff';
    x.fillRect(px - pw / 2, py - ph / 2, pw, ph);
    cover2(x, pic, px - pw / 2 + 9, py - ph / 2 + 9, pw - 18, ph - 18);
    x.strokeStyle = ac;
    x.lineWidth = 2;
    x.strokeRect(px - pw / 2 - 5, py - ph / 2 - 5, pw + 10, ph + 10);
  } else {
    const r = sz / 2;
    x.fillStyle = ac;
    if (b.theme !== 'mango') {
      x.beginPath();
      x.arc(px, py, r, 0, 7);
      x.fill();
    }
    const ks = th[5] === 'plates' ? PL.slice(0, 5) : PL.slice(b.title.length % 4, (b.title.length % 4) + 3),
      n = ks.length;
    for (let i = 0; i < n; i++) {
      const p = await plateImg(ks[i]),
        d = n === 5 ? r * 0.7 : r * 0.92,
        a = -Math.PI / 2 + (i * 2 * Math.PI) / n,
        q = n === 5 ? r * 0.56 : r * 0.46;
      if (p) x.drawImage(p, px + Math.cos(a) * q - d / 2, py + Math.sin(a) * q - d / 2, d, d * 1.02);
    }
  }
  await brand(x, l + w / 2, t + h - 38, ink, 1.1);
}

/* Draws the back cover. */
async function backCover(x, b, l, t, w, h, o) {
  const th = TH(b.theme),
    ink = th[2];
  if (!o?.done) pattern(x, th, l, t, w, h);
  if (o) {
    t += o.v;
    h -= o.v * 2;
    w -= o.o;
    if (o.left) l += o.o;
  }
  const m = 52,
    iw = w - m * 2;
  x.fillStyle = ink;
  x.font = HEAD(24);
  let y = t + h * 0.3;
  const q =
    b.gift && b.to ? tl('Made with love for') + ' ' + b.to : tl('Made with love, one recipe at a time.');
  wrap(x, q, iw)
    .slice(0, 4)
    .forEach(s => {
      put(x, s, l + m, y, iw, 'c');
      y += 33;
    });
  if (b.from) {
    x.font = BODY(13, 600);
    put(x, tl('From') + ' ' + b.from, l + m, y + 6, iw, 'c');
  }
  await brand(x, l + w / 2, t + h * 0.72, ink, 1.35);
  x.fillStyle = ink;
  x.font = BODY(10.5, 600);
  put(x, tl('Made with KinCooks, a family recipe app'), l + m, t + h * 0.72 + 27, iw, 'c');
  x.direction = 'ltr';
  x.textAlign = 'center';
  x.font = '400 9.5px Raleway, sans-serif';
  x.fillText('by 910 Design Co.  ·  910designco.wordpress.com', l + w / 2, t + h * 0.72 + 43);
}

/* The person’s own cover picture. */
const coverPic = async b => {
  if (bkPic && bkPic.id === b.id) return bkPic.i;
  if (!okPic(b.img)) return null;
  return svgCache(b.img);
};

/* Loads a saved picture. */
const svgCache = s =>
  new Promise(ok => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = () => ok(null);
    i.src = s;
  });

/* A blank page to draw on. 72 points to an inch. */
const sheet = (w, h, dpi) => {
  const c = document.createElement('canvas'),
    k = dpi / 72;
  c.width = Math.round(w * k);
  c.height = Math.round(h * k);
  const x = c.getContext('2d');
  x.scale(k, k);
  x.fillStyle = '#fff';
  x.fillRect(0, 0, w, h);
  x.textBaseline = 'alphabetic';
  return { c, x };
};

/* Puts finished pages into one PDF. */
const pdf = ps => {
  const e = new TextEncoder(),
    o = [],
    off = [];
  let n = 0;
  const w = s => {
      const b = typeof s === 'string' ? e.encode(s) : s;
      o.push(b);
      n += b.length;
    },
    ob = (i, s) => {
      off[i] = n;
      w(`${i} 0 obj\n${s}\nendobj\n`);
    };
  w('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n');
  ob(1, '<</Type/Catalog/Pages 2 0 R>>');
  ob(2, `<</Type/Pages/Count ${ps.length}/Kids[${ps.map((_, i) => `${3 + i * 3} 0 R`).join(' ')}]>>`);
  ps.forEach((p, i) => {
    const a = 3 + i * 3,
      s = `q ${p.w} 0 0 ${p.h} 0 0 cm /I Do Q`;
    ob(
      a,
      `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${p.w} ${p.h}]/Resources<</XObject<</I ${a + 1} 0 R>>>>/Contents ${a + 2} 0 R>>`
    );
    off[a + 1] = n;
    w(
      `${a + 1} 0 obj\n<</Type/XObject/Subtype/Image/Width ${p.pw}/Height ${p.ph}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${p.b.length}>>\nstream\n`
    );
    w(p.b);
    w('\nendstream\nendobj\n');
    ob(a + 2, `<</Length ${s.length}>>\nstream\n${s}\nendstream`);
  });
  const at = n,
    c = 3 + ps.length * 3;
  w(
    `xref\n0 ${c}\n0000000000 65535 f \n` +
      Array.from({ length: c - 1 }, (_, i) => String(off[i + 1]).padStart(10, '0') + ' 00000 n \n').join('') +
      `trailer\n<</Size ${c}/Root 1 0 R>>\nstartxref\n${at}\n%%EOF`
  );
  return new Blob(o, { type: 'application/pdf' });
};

/* Draws every page at print quality. */
const shoot = async (pages, w, h, dpi, tick) => {
  const out = [];
  for (let i = 0; i < pages.length; i++) {
    const { c, x } = sheet(w, h, dpi);
    await pages[i](x);
    const b = await new Promise(ok => c.toBlob(ok, 'image/jpeg', 0.92));
    out.push({ w, h, pw: c.width, ph: c.height, b: new Uint8Array(await b.arrayBuffer()) });
    c.width = 0;
    tick?.(i + 1, pages.length);
  }
  return pdf(out);
};

/* Waits for the fonts. */
const fontsReady = async () => {
  try {
    await Promise.all([
      document.fonts.load('30px Pacifico', 'KinCooks łŁ Ж ạ' + (bk?.title || '')),
      document.fonts.load('400 12px Raleway', 'a'),
      document.fonts.load('600 12px Raleway', 'a'),
      document.fonts.load('700 12px Raleway', 'a')
    ]);
  } catch {}
};

/* A recipe’s ingredients, ready to print. */
const needs = c =>
  c.m?.length
    ? c.m.map(m => [m.v || '', tl(m.o) + (m.g ? ` (${m.g} g)` : '')])
    : String(c.i || '')
        .split('\n')
        .filter(q => q.trim())
        .map(q => ['', tl(q.trim())]);

/* A recipe’s steps. */
const howTo = c =>
  tl(c.s)
    .split('\n')
    .map(q => q.trim())
    .filter(Boolean);

/* The words printed in every book. */
const FIXED = [
  'Made with love for',
  'Made with love, one recipe at a time.',
  'From',
  'Made with KinCooks, a family recipe app',
  'A gift for',
  'For everyone who ever stood on a chair to reach the counter.',
  'Always check labels for allergies.',
  'Always check your labels.',
  'What you’ll need',
  'Here’s how',
  'What’s inside',
  'Our memories',
  'Room for one more recipe',
  'Contains',
  'Serves',
  'Notes',
  'the KinCooks kitchen',
  'Front cover',
  'Recipe by',
  'Find the full recipe here:',
  'Scan to open it',
  'How we make it',
  'What to buy',
  'Back cover',
  'Page'
];

/* All the words in some recipes, for translating. */
const textsOf = l => [
  ...new Set(
    [
      ...FIXED,
      ...l.flatMap(({ c }) => [
        c.t,
        c.y,
        c.al,
        c.w,
        ...(c.m || []).map(m => m.o),
        ...String(c.i || '').split('\n'),
        ...String(c.s || '').split('\n')
      ])
    ]
      .map(q => String(q || '').trim())
      .filter(Boolean)
  )
];

/* Lays recipes out on 3 x 5 cards. */
function cardFaces(list, theme, tight) {
  const m = sheet(10, 10, 72).x,
    W = 360,
    H = 216,
    L = 16,
    w = W - L * 2,
    th = TH(theme),
    band = th[1] === '#fff8f0' ? th[3] : th[1] === '#fbf5e6' ? th[3] : th[1],
    bi = band === th[1] ? th[2] : '#ffffff',
    faces = [];
  for (const { c } of list) {
    const rows = [],
      z = 8.6,
      lh = 11.2,
      ing = needs(c),
      st = howTo(c);
    m.font = BODY(z);
    const add = (t, f, ind = 0) => {
      m.font = f;
      wrap(m, t, w - ind).forEach((q, i) => rows.push({ t: q, f, ind, first: !i }));
    };
    ing.forEach(([v, o]) => add('• ' + (v ? v + '  ' : '') + o, BODY(z), 0));
    if (c.al && !/^(none|no|n\/a)$/i.test(c.al.trim())) add(tl('Contains') + ': ' + tl(c.al), BODY(z, 700));
    rows.push({ gap: 1 });
    st.forEach((q, i) => add(/^\d+[.)]/.test(q) ? q : `${i + 1}. ${q}`, BODY(z)));
    const per = Math.floor((H - 34 - 22 - 6) / lh),
      parts = [];
    let r = rows.slice();
    while (r.length) {
      while (r[0]?.gap) r.shift();
      if (!r.length) break;
      parts.push(r.splice(0, per));
    }
    if (!tight && parts.length % 2) parts.push([]);
    parts.forEach((p, i) =>
      faces.push(async x => {
        x.fillStyle = '#fff';
        x.fillRect(0, 0, W, H);
        x.fillStyle = band;
        x.fillRect(0, 0, W, 30);
        const mk = await markImg(bi);
        if (mk) x.drawImage(mk, isRtl() ? L : W - L - 34, 6, 34, 18.2);
        x.fillStyle = bi;
        const f = fit(x, tl(c.t), w - 46, 15, 9, 1);
        x.font = HEAD(f.z);
        put(x, f.l[0] + (f.l.length > 1 ? '…' : ''), isRtl() ? L + 46 : L, 20.5, w - 46);
        x.fillStyle = '#d6382b55';
        x.fillRect(0, 32, W, 0.8);
        x.strokeStyle = '#2b5f8a22';
        x.lineWidth = 0.5;
        x.fillStyle = '#12352a';
        for (let y = 47; y < H - 20; y += lh) {
          x.beginPath();
          x.moveTo(L, y + 2.6);
          x.lineTo(W - L, y + 2.6);
          x.stroke();
        }
        p.forEach((q, k) => {
          if (q.gap) return;
          x.font = q.f;
          put(x, q.t, L + q.ind, 47 + k * lh, w - q.ind);
        });
        if (!p.length) {
          x.fillStyle = '#3d5c50';
          x.font = BODY(8.6, 600);
          put(x, tl('Notes'), L, 47, w);
        }
        x.fillStyle = '#3d5c50';
        x.font = BODY(7, 600);
        put(
          x,
          [
            c.n && tl('From') + ' ' + (c.n === 'the KinCooks kitchen' ? tl(c.n) : c.n),
            c.sv && tl('Serves') + ' ' + c.sv
          ]
            .filter(Boolean)
            .join('  ·  '),
          L,
          H - 7,
          w * 0.7
        );
        put(
          x,
          (parts.length > 2 ? `${i + 1}/${parts.length}  ·  ` : '') + 'KinCooks',
          L + w * 0.6,
          H - 7,
          w * 0.4,
          'e'
        );
      })
    );
  }
  return faces;
}

/* Paper choices for cards. */
const PAPER = {
  sheet: ['Index card sheets, 3 per page (like Avery 5388)', 612, 792],
  a4: ['A4 paper or card stock, with cutting lines', 595.3, 841.9],
  letter: ['US Letter paper or card stock, with cutting lines', 612, 792],
  card: ['Real 3 × 5 cards, one at a time', 360, 216]
};

/* Places cards on paper, with the backs lined up. */
function cardPages(faces, paper) {
  const [, W, H] = PAPER[paper] || PAPER.sheet;
  if (paper === 'card') return faces;
  const out = [],
    l = (W - 360) / 2,
    t = (H - 648) / 2;
  for (let i = 0; i < faces.length; i += 6)
    for (const side of [0, 1])
      out.push(async x => {
        for (let n = 0; n < 3; n++) {
          const f = faces[i + n * 2 + side];
          if (!f) continue;
          x.save();
          x.translate(l, t + n * 216);
          x.beginPath();
          x.rect(0, 0, 360, 216);
          x.clip();
          await f(x);
          x.restore();
        }
        if (paper !== 'sheet') {
          x.strokeStyle = '#999';
          x.lineWidth = 0.5;
          for (let n = 0; n < 4; n++) {
            const y = t + n * 216;
            for (const a of [l - 22, l + 366]) {
              x.beginPath();
              x.moveTo(a, y);
              x.lineTo(a + 16, y);
              x.stroke();
            }
          }
          for (const a of [l, l + 360])
            for (const y of [t - 22, t + 654]) {
              x.beginPath();
              x.moveTo(a, y);
              x.lineTo(a, y + 16);
              x.stroke();
            }
        }
      });
  return out;
}

/* Book page size: 6 x 9 inches plus trim. */
const PW = 450,
  PH = 666;

/* Lays out the whole inside of a book. */
async function bookPages(b) {
  const m = sheet(10, 10, 72).x,
    th = TH(b.theme),
    deep = ['#fff8f0', '#fbf5e6', '#ffb938'].includes(th[1])
      ? th[1] === '#ffb938'
        ? '#a3341f'
        : th[3]
      : th[1],
    L = 58,
    w = PW - L * 2,
    T = 62,
    B = PH - 66,
    pages = [],
    toc = [],
    list = bookRecipes(b),
    ms = bookMems(b);
  const foot = (x, n) => {
    x.fillStyle = '#3d5c50';
    x.font = BODY(8, 600);
    put(x, 'KinCooks', L, PH - 38, w);
    put(x, String(n), L, PH - 38, w, 'e');
  };
  pages.push(async x => {
    x.fillStyle = th[4];
    x.fillRect(0, 0, PW, PH);
    x.fillStyle = deep;
    const f = fit(x, b.title, w, 42, 20, 4);
    let y = PH * 0.3;
    x.font = HEAD(f.z);
    f.l.forEach(q => {
      put(x, q, L, y, w, 'c');
      y += f.z * 1.35;
    });
    x.fillStyle = '#12352a';
    x.font = BODY(13, 600);
    if (b.sub)
      wrap(x, b.sub, w)
        .slice(0, 3)
        .forEach(q => {
          put(x, q, L, y, w, 'c');
          y += 19;
        });
    if (b.from) {
      y += 14;
      put(x, tl('From') + ' ' + b.from, L, y, w, 'c');
    }
    await brand(x, PW / 2, PH - 92, deep, 1.1);
  });
  pages.push(async x => {
    x.fillStyle = '#12352a';
    let y = PH * 0.3;
    if (b.gift && b.to) {
      x.fillStyle = deep;
      const f = fit(x, tl('A gift for') + ' ' + b.to, w, 28, 16, 3);
      x.font = HEAD(f.z);
      f.l.forEach(q => {
        put(x, q, L, y, w, 'c');
        y += f.z * 1.4;
      });
      y += 8;
    }
    x.fillStyle = '#12352a';
    x.font = BODY(12);
    wrap(x, b.note || tl('For everyone who ever stood on a chair to reach the counter.'), w - 20)
      .slice(0, 16)
      .forEach(q => {
        put(x, q, L + 10, y, w - 20, 'c');
        y += 18;
      });
    x.fillStyle = '#3d5c50';
    x.font = BODY(8.5);
    put(
      x,
      tl('Made with KinCooks, a family recipe app') + '  ·  ' + new Date().getFullYear(),
      L,
      PH - 70,
      w,
      'c'
    );
    put(x, tl('Always check labels for allergies.'), L, PH - 57, w, 'c');
  });
  const per = 24,
    tn = Math.max(1, Math.ceil((list.length + (ms.length ? 1 : 0)) / per)),
    tocAt = pages.length;
  for (let i = 0; i < tn; i++) pages.push(null);
  const memPage = async g => {
    const im = okPic(g.img) ? await svgCache(g.img) : null;
    pages.push(async x => {
      x.fillStyle = th[4];
      x.fillRect(0, 0, PW, PH);
      let y = T + 8;
      if (im) {
        const iw = im.naturalWidth,
          ih = im.naturalHeight,
          k = Math.min((w - 16) / iw, 300 / ih),
          a = iw * k,
          c = ih * k;
        x.fillStyle = '#fff';
        x.fillRect(PW / 2 - a / 2 - 8, y - 8, a + 16, c + 16);
        x.drawImage(im, PW / 2 - a / 2, y, a, c);
        y += c + 50;
      } else y += 60;
      x.fillStyle = deep;
      const f = fit(x, g.t, w, 26, 15, 2);
      x.font = HEAD(f.z);
      f.l.slice(0, 2).forEach(q => {
        put(x, q, L, y, w, 'c');
        y += f.z * 1.35;
      });
      x.fillStyle = '#3d5c50';
      x.font = BODY(10, 600);
      const s = [longDate(g.d), g.who].filter(Boolean).join('  ·  ');
      if (s) {
        put(x, s, L, y - 4, w, 'c');
        y += 18;
      }
      x.fillStyle = '#12352a';
      x.font = BODY(11.5);
      wrap(x, g.x, w - 10)
        .slice(0, Math.max(0, Math.floor((B - y) / 17)))
        .forEach(q => {
          put(x, q, L + 5, y, w - 10, 'c');
          y += 17;
        });
      foot(x, g.pn);
    });
    g.pn = pages.length;
  };
  for (const { k, c } of list) {
    toc.push([tl(c.t), pages.length + 1]);
    const build = q0 => {
      const rows = [];
      const add = (t, f, h, o = {}) => {
        m.font = f;
        wrap(m, t, w - (o.ind || 0)).forEach((q, i) =>
          rows.push({ t: q, f, h, ...o, lead: i ? '' : o.lead })
        );
      };
      add(tl('What you’ll need'), HEAD(17), 27, { col: deep, keep: 1 });
      needs(c).forEach(([v, q]) =>
        add((v ? v + '  ' : '') + q, BODY(11 * q0), 16.5 * q0, { ind: 12, lead: '•' })
      );
      if (c.al && !/^(none|no|n\/a)$/i.test(c.al.trim()))
        add(
          tl('Contains') + ': ' + tl(c.al) + '. ' + tl('Always check your labels.'),
          BODY(10 * q0, 700),
          18 * q0
        );
      rows.push({ h: 12 });
      add(tl('Here’s how'), HEAD(17), 27, { col: deep, keep: 1 });
      howTo(c).forEach((q, i) => {
        add(/^\d+[.)]/.test(q) ? q : `${i + 1}. ${q}`, BODY(11 * q0), 16.5 * q0);
        rows.push({ h: 5 * q0 });
      });
      return rows;
    };
    let rows = build(1);
    const pl = await plateImg(DRAW[c.k] || 'bowl');
    let first = 1;
    while (rows.length || first) {
      const f0 = first;
      let y0 = T;
      m.font = HEAD(28);
      const tf = fit(m, tl(c.t), w - 92, 28, 16, 3),
        top = Math.max(T + 92, T + tf.l.length * tf.z * 1.32 + 52),
        sub = [
          c.n && tl('From') + ' ' + (c.n === 'the KinCooks kitchen' ? tl(c.n) : c.n),
          c.w && tl(c.w),
          c.sv && tl('Serves') + ' ' + c.sv
        ]
          .filter(Boolean)
          .join('  ·  ');
      m.font = BODY(11);
      const story = f0 && c.y ? wrap(m, tl(c.y), w).slice(0, 8) : [];
      let y = f0 ? top + story.length * 16 + (story.length ? 14 : 4) : T + 34;
      if (f0) {
        const room = B - y,
          all = r => r.reduce((a, q) => a + q.h, 0);
        for (const q of [0.95, 0.9, 0.86]) if (all(rows) > room && all(rows) < room * 1.32) rows = build(q);
      }
      const mine2 = [];
      while (rows.length && y + rows[0].h <= B - (rows[0].keep ? 40 : 0)) {
        const r = rows.shift();
        if (r.t === undefined && !mine2.length) continue;
        mine2.push([r, y]);
        y += r.h;
      }
      first = 0;
      if (!mine2.length && rows.length && !f0) {
        rows.shift();
        continue;
      }
      const pn = pages.length + 1;
      pages.push(async x => {
        x.fillStyle = deep;
        x.fillRect(0, 0, PW, 20);
        if (f0) {
          if (pl) x.drawImage(pl, isRtl() ? L : PW - L - 84, T - 20, 84, 86);
          x.font = HEAD(tf.z);
          let yy = T + tf.z * 0.8;
          tf.l.slice(0, 3).forEach(q => {
            put(x, q, isRtl() ? L + 92 : L, yy, w - 92);
            yy += tf.z * 1.32;
          });
          x.fillStyle = '#3d5c50';
          x.font = BODY(9.5, 600);
          put(x, sub, isRtl() ? L + 92 : L, yy - tf.z * 0.35 + 4, w - 92);
          x.fillStyle = '#12352a';
          x.font = BODY(11);
          let sy = top;
          story.forEach(q => {
            put(x, q, L, sy, w);
            sy += 16;
          });
        } else {
          x.fillStyle = '#3d5c50';
          x.font = BODY(10, 600);
          put(x, tl(c.t), L, T, w);
        }
        for (const [r, q] of mine2) {
          if (r.t === undefined) continue;
          x.fillStyle = r.col || '#12352a';
          x.font = r.f;
          if (r.lead) put(x, r.lead, L, q, w);
          put(x, r.t, L + (isRtl() ? 0 : r.ind || 0), q, w - (r.ind || 0));
        }
        foot(x, pn);
      });
    }
    for (const g of ms.filter(g => g.r === k)) await memPage(g);
  }
  const rest = ms.filter(g => !list.some(q => q.k === g.r));
  if (rest.length) {
    toc.push([tl('Our memories'), pages.length + 1]);
    const pn = pages.length + 1;
    pages.push(async x => {
      x.fillStyle = deep;
      x.fillRect(0, 0, PW, PH);
      x.fillStyle = deep === th[1] ? th[2] : '#fff';
      x.font = HEAD(36);
      put(x, tl('Our memories'), L, PH * 0.45, w, 'c');
    });
    for (const g of rest) await memPage(g);
  }
  for (let i = 0; i < tn; i++)
    pages[tocAt + i] = async x => {
      x.fillStyle = deep;
      x.fillRect(0, 0, PW, 20);
      x.font = HEAD(28);
      put(x, tl('What’s inside'), L, T + 22, w);
      x.fillStyle = '#12352a';
      toc.slice(i * per, i * per + per).forEach(([t, n], j) => {
        const y = T + 62 + j * 20;
        x.font = BODY(11.5);
        const s = wrap(x, t, w - 40)[0];
        put(x, s, isRtl() ? L + 40 : L, y, w - 40);
        x.font = BODY(11.5, 700);
        put(x, String(n), L, y, w, 'e');
      });
      foot(x, tocAt + i + 1);
    };
  const min = b.bind === 'hard' ? 24 : 32;
  let notes = 0;
  do {
    const pn = pages.length + 1;
    notes++;
    pages.push(async x => {
      x.fillStyle = deep;
      x.fillRect(0, 0, PW, 20);
      x.font = HEAD(24);
      put(x, tl('Room for one more recipe'), L, T + 18, w);
      x.strokeStyle = '#12352a44';
      x.lineWidth = 0.7;
      for (let y = T + 58; y < B; y += 24) {
        x.beginPath();
        x.moveTo(L, y);
        x.lineTo(PW - L, y);
        x.stroke();
      }
      foot(x, pn);
    });
  } while (pages.length < min || pages.length % 2);
  return { pages, notes };
}

/* The recipes chosen for a book. */
const bookRecipes = b =>
  printable()
    .filter(x => !b.off?.[x.k])
    .map(x => ({ k: x.k, c: cardOf(x.k) }));

/* The memories chosen for a book. */
const bookMems = b =>
  b.mem
    ? mems()
        .filter(g => !b.moff?.[g.id])
        .reverse()
        .map(g => ({ ...g }))
    : [];

/* Softcover spine width, from the page count. */
const spineOf = n => Math.round((n / 444 + 0.06) * 72 * 100) / 100;

/* Shows progress. */
const say2 = t => {
  busy = t;
  const m = $('#bkMsg');
  if (m) m.textContent = t;
};

/* Draws the preview. */
async function preview() {
  const c = $('#bkSee');
  if (!c || !bk) return;
  await fontsReady();
  const my = (preview.n = (preview.n || 0) + 1),
    z = 1.5 * 72;
  let draw,
    w = PW,
    h = PH;
  const { pages } = await bookPages(bk),
    all = pages.length + 2;
  bkPg = Math.max(0, Math.min(bkPg, all - 1));
  if (bkPg === 0) draw = x => frontCover(x, bk, 0, 0, PW, PH);
  else if (bkPg === all - 1) draw = x => backCover(x, bk, 0, 0, PW, PH);
  else draw = pages[bkPg - 1];
  const s = sheet(w, h, z);
  await draw(s.x);
  if (my !== preview.n || !$('#bkSee')) return;
  c.width = s.c.width;
  c.height = s.c.height;
  c.getContext('2d').drawImage(s.c, 0, 0);
  c.setAttribute('aria-label', bkPg === 0 ? 'Front cover' : bkPg === all - 1 ? 'Back cover' : 'Page ' + bkPg);
  $('#bkAt').textContent =
    bkPg === 0
      ? tl('Front cover')
      : bkPg === all - 1
        ? tl('Back cover')
        : `${tl('Page')} ${bkPg} / ${pages.length}`;
  const n = $('#bkCount');
  if (n) n.textContent = String(pages.length);
}

/* Draws the card preview. */
async function seeCards() {
  const c = $('#cdSee');
  if (!c) return;
  await fontsReady();
  const l = cardList(),
    f = cardFaces(l.slice(0, 1), cd.theme);
  if (!f.length) return;
  const s = sheet(360, 444, 150);
  s.x.fillStyle = '#e7eee9';
  s.x.fillRect(0, 0, 360, 444);
  await f[0](s.x);
  s.x.translate(0, 228);
  await f[1](s.x);
  if (!$('#cdSee')) return;
  c.width = s.c.width;
  c.height = s.c.height;
  c.getContext('2d').drawImage(s.c, 0, 0);
}

/* The recipes chosen for cards. */
const cardList = () =>
  printable()
    .filter(x => !cd.off?.[x.k])
    .map(x => ({ k: x.k, c: cardOf(x.k) }));

/* A list of recipes to tick. */
const picks = (o, at) =>
  `<div class="row" style="margin-bottom:8px"><button type="button" data-b="all" data-v="${at}">Choose all</button><button type="button" data-b="none" data-v="${at}">Choose none</button></div><div class="pickl">${printable()
    .map(
      x =>
        `<label class="row ck"><input type="checkbox" data-bc="${at}" data-v="${esc(x.k)}" ${o?.[x.k] ? '' : 'checked'}> ${x.r ? x.r.t : esc(x.t)}</label>`
    )
    .join('')}</div>`;

/* The theme chooser. */
const themePick = (v, at) =>
  `<fieldset><legend>Theme</legend><div class="thm">${Object.entries(THEMES)
    .map(
      ([k, t]) =>
        `<label><input type="radio" name="theme" data-bt="${at}" value="${k}" ${v === k ? 'checked' : ''}><span style="--a:${t[1]};--b:${t[3]}"><i></i>${t[0]}</span></label>`
    )
    .join('')}</div></fieldset>`;

/* Shown when no recipes are saved yet. */
const nothing = t =>
  `<div class="card mint" style="margin-top:22px"><h2>First, save a few recipes</h2><p>${t} Tap the heart on any recipe, or write your own.</p><div class="row" style="margin-top:14px"><a class="btn pri" href="#write">Write a recipe</a><a class="btn" href="#recipes">Browse recipes</a></div></div>`;

/* Explains why linked recipes can’t be printed. */
const onlyLinks = () => {
  const n = linkOnly();
  return n
    ? `<p class="small">${n} saved recipe${n > 1 ? 's live' : ' lives'} on another cook’s site, so ${n > 1 ? 'they aren’t' : 'it isn’t'} listed here. Those belong to the cooks who wrote them.</p>`
    : '';
};

/* The “Print your cookbook” box under My Cookbook. */
const printCard = () =>
  kids
    ? ''
    : `<section class="card mint printc"><div><h2>Print your cookbook</h2><p>Make recipe cards for the box on the counter, or a real book with your recipes and memories inside. Keep it, or give it to someone you love.</p></div><div class="row"><a class="btn pri" href="#books">Make a book</a><a class="btn pri" href="#cards">Print 3 × 5 recipe cards</a><a class="btn" href="#memories">Our memories</a><a class="btn" href="#movein">Move in a cookbook</a></div>${
        st('me').kidBadges?.length
          ? `<p class="small">Badges from your Little KinCook days: ${st('me')
              .kidBadges.filter(b => BADGES[b])
              .map(b => BADGES[b][0])
              .join(', ')}.</p>`
          : ''
      }</section>`;

/* What happens when a kid turns 18. */
const turnsBox = k => {
  const y = new Date().getFullYear(),
    now = k.y18 && k.y18 <= y;
  return `<section class="card g grow"><h2>${now ? `${esc(k.n)} is all grown up` : `When ${esc(k.n)} turns 18`}</h2><p>You decide together. Either way, every recipe, memory and badge stays with them for life.</p><fieldset><legend>What would you like to do?</legend><div class="ages">${[
    ['keep', 'Stay linked'],
    ['own', 'Give them their own cookbook']
  ]
    .map(
      ([v, t]) =>
        `<label><input type="radio" name="g18" data-bg="g18" data-v="${k.id}" value="${v}" ${(k.g18 || 'keep') === v ? 'checked' : ''}><span>${t}</span></label>`
    )
    .join(
      ''
    )}</div></fieldset><label style="max-width:320px">Remind me the year they turn 18<select data-bg="y18" data-v="${k.id}"><option value="">Don’t remind me</option>${Array.from({ length: 19 }, (_, i) => `<option value="${y + i}" ${k.y18 === y + i ? 'selected' : ''}>${y + i}</option>`).join('')}${k.y18 && k.y18 < y ? `<option value="${k.y18}" selected>${k.y18}</option>` : ''}</select></label><p class="small">We keep only the year, and only if you pick one.</p>${k.g18 === 'own' ? `<div class="card mint g"><h3>Handing over the cookbook</h3><ol style="margin:0;padding-left:20px"><li>Save ${esc(k.n)}’s cookbook file below and send it to them.</li><li>They open KinCooks signed in to their own account.</li><li>In My Cookbook, they choose “Move in a cookbook” and pick the file.</li></ol><label class="row ck"><input type="checkbox" id="g18ok" ${k.is18 ? 'checked' : ''} data-bg="is18" data-v="${k.id}"> ${esc(k.n)} is 18 or older now.</label><label class="row ck"><input type="checkbox" id="g18cir" checked> Start a family circle so we can keep swapping recipes</label><div class="row"><button class="pri" data-b="grow" data-v="${k.id}" ${k.is18 ? '' : 'disabled'}>Save ${esc(k.n)}’s cookbook</button>${k.gone ? `<button data-b="unlink" data-v="${k.id}">Unlink ${esc(k.n)} from my account</button>` : ''}</div><p class="small" role="status" id="gwMsg">${k.gone ? 'Saved once already. Unlink only after they’ve moved in, because it removes their profile from your account.' : ''}</p></div>` : `<p class="small">Nothing changes. Their cookbook stays in your account, and you can switch any time.</p>`}</section>`;
};

/* More pages, added to V from 06-pages.js. */
Object.assign(V, {
  /* ---- Our Memories (#memories) ---- */
  memories() {
    const l = mems();
    return `<div class="w sec">${crumbs('kitchen', 'My Cookbook')}<h1 style="margin-top:12px">Our Memories</h1><p>The flour on the ceiling. The first pancake they flipped. Save it here, and it can go in your printed book.</p><p class="small" style="margin-top:6px">${pdb ? 'Only you can see these.' : 'Saved on this device. Open KinCooks signed in to Claude to keep them with your account.'}</p><div class="g two" style="margin-top:22px;align-items:start"><form class="card g" data-pf3="mem"><h2>Save a memory</h2><label>What happened?<input name="t" required maxlength="70" value="${esc(memDraft.t || '')}" placeholder="Bean’s first loaf of bread"></label><label>Tell the story<textarea name="x" rows="4" maxlength="900" placeholder="It was lopsided and we ate the whole thing.">${esc(memDraft.x || '')}</textarea></label><div class="row nw"><label>When?<input name="d" type="date" value="${esc(memDraft.d || '')}"></label><label>Who was there?<input name="who" maxlength="60" value="${esc(memDraft.who || '')}" placeholder="Bean and Grandma" list="kidn"></label></div><datalist id="kidn">${kp.list.map(k => `<option value="${esc(k.n)}">`).join('')}</datalist>${kp.list.length ? `<label>Which kid’s cookbook does it belong to?<select name="kid"><option value="">Everyone’s</option>${kp.list.map(k => `<option value="${k.id}" ${memDraft.kid === k.id ? 'selected' : ''}>${esc(k.n)}</option>`).join('')}</select></label>` : ''}<label>The recipe you made<select name="r">${ownRecipes()
      .replace(/ selected/g, '')
      .replace(
        `value="${esc(memDraft.r || '-')}"`,
        `value="${esc(memDraft.r || '-')}" selected`
      )}</select></label><label>A photo<input type="file" accept="image/*" data-bf="mem"></label>${memPic ? `<img src="${memPic}" alt="Your photo" class="mpv">` : ''}<button class="pri">Save this memory</button><p class="small" role="status" id="mmMsg"></p></form><div class="g">${l.map(g => `<article class="card g mem">${okPic(g.img) ? `<img src="${g.img}" alt="${esc(g.t)}">` : ''}<div><h3>${esc(g.t)}</h3><p class="small">${esc([longDate(g.d), g.who].filter(Boolean).join(' · '))}</p>${g.x ? `<p style="margin-top:8px;white-space:pre-wrap">${esc(g.x)}</p>` : ''}</div><button data-b="delmem" data-v="${g.id}" style="justify-self:start">Delete</button></article>`).join('') || '<div class="card mint"><h3>Your first memory goes here</h3><p>It doesn’t have to be a big day. Tuesday pancakes count.</p></div>'}</div></div></div>`;
  },

  /* ---- Recipe cards (#cards) ---- */
  cards() {
    const n = printable().length;
    return `<div class="w sec">${crumbs('kitchen', 'My Cookbook')}<h1 style="margin-top:12px">Recipe Cards</h1><p>3 × 5 inch cards that fit a recipe box. Ingredients start on the front, and the steps carry on over the back.</p>${
      n
        ? `<div class="g two" style="margin-top:22px;align-items:start"><div class="card g"><label>What are you printing on?<select data-bs="paper">${Object.entries(
            PAPER
          )
            .map(([k, p]) => `<option value="${k}" ${cd.paper === k ? 'selected' : ''}>${p[0]}</option>`)
            .join(
              ''
            )}</select></label>${themePick(cd.theme, 'cards')}<div><h3 style="margin-bottom:8px">Which recipes?</h3>${picks(cd.off, 'cards')}${onlyLinks()}</div><button class="pri" data-b="cards">Make my recipe cards</button><p role="status" id="bkMsg" class="small">${esc(busy)}</p></div><div class="g"><canvas id="cdSee" class="see" role="img" aria-label="The front and back of your first card"></canvas><section class="card mint"><h3>Printing tips</h3><ul style="margin:8px 0 0;padding-left:20px"><li>Print at 100% or “Actual size,” never “Fit to page.”</li><li>For both sides, choose two-sided and “Flip on long edge.” For single 3 × 5 cards, check how your printer feeds them.</li><li>Try one plain sheet first and hold it up to your cards.</li></ul></section></div></div>`
        : nothing('Then we’ll turn them into cards.')
    }</div>`;
  },

  /* ---- Printed cookbooks (#books) ---- */
  books() {
    const l = Object.values(BK).sort((a, b) => b.at - a.at);
    return `<div class="w sec">${crumbs('kitchen', 'My Cookbook')}<h1 style="margin-top:12px">Printed Cookbooks</h1><p>One for your own shelf, one for Grandma, one for the cousin who just moved out. Make as many as you like, whenever you like.</p>${printable().length ? `<div class="kgrid tgrid" style="margin-top:22px"><button data-b="newbook" data-v="0">${plateSvg('pie')}<b>A book for my family</b><span class="small">Your recipes and memories, bound together.</span></button><button data-b="newbook" data-v="1">${plateSvg('cookie')}<b>A book as a gift</b><span class="small">With their name on the first page and a note from you.</span></button></div>${l.length ? `<h2 style="margin-top:36px">Books you’ve started</h2><div class="g" style="margin-top:12px">${l.map(b => `<div class="li"><span><b>${esc(b.title)}</b>${b.gift && b.to ? `<br><span class="small">For ${esc(b.to)}</span>` : ''}</span><span class="row"><button class="man" data-b="open" data-v="${b.id}">Open</button><button data-b="delbook" data-v="${b.id}">Delete</button></span></div>`).join('')}</div>` : ''}` : nothing('Then we’ll bind them into a book.')}</div>`;
  },

  /* ---- The book maker (#book) ---- */
  book() {
    if (!bk) return V.books();
    const b = bk,
      ms = mems();
    return `<div class="w sec">${crumbs('books', 'Printed Cookbooks')}<h1 style="margin-top:12px">${b.gift ? 'A Book to Give' : 'Your Cookbook'}</h1><div class="g two bkw" style="margin-top:18px;align-items:start"><form class="g" data-pf3="book"><section class="card g"><h2>The cover</h2><label>Title<input name="title" required maxlength="60" value="${esc(b.title)}"></label><label>Second line<input name="sub" maxlength="80" value="${esc(b.sub)}"></label><label>Who is it from?<input name="from" maxlength="60" value="${esc(b.from)}" placeholder="The Rivera family"></label>${themePick(b.theme, 'book')}<fieldset><legend>Picture</legend><div class="ages">${[
      ['art', 'KinCooks drawings'],
      ['frame', 'My photo, framed'],
      ['full', 'My photo, full cover']
    ]
      .map(
        ([v, t]) =>
          `<label><input type="radio" name="style" value="${v}" ${b.style === v ? 'checked' : ''}><span>${t}</span></label>`
      )
      .join(
        ''
      )}</div></fieldset><label>Your own photo or graphic<input type="file" accept="image/*" data-bf="cover"></label><p class="small">For a sharp full cover, use a tall picture at least 1,900 × 2,800 pixels. Use pictures you took or have permission to print.</p></section>
<section class="card g"><h2>${b.gift ? 'The gift' : 'The first page'}</h2><label class="row ck"><input type="checkbox" name="gift" ${b.gift ? 'checked' : ''}> This book is a gift</label>${b.gift ? `<label>Who is it for?<input name="to" maxlength="60" value="${esc(b.to)}" placeholder="Aunt Rosa"></label>` : ''}<label>${b.gift ? 'Your note to them' : 'A few words for the first page'}<textarea name="note" rows="4" maxlength="700" placeholder="You taught me to cook by feel. Here’s what I learned.">${esc(b.note)}</textarea></label></section>
<section class="card g"><h2>What goes in</h2>${picks(b.off, 'book')}${onlyLinks()}<label class="row ck"><input type="checkbox" name="mem" ${b.mem ? 'checked' : ''}> Add our memories (${ms.length})</label>${b.mem && ms.length ? `<div class="pickl">${ms.map(g => `<label class="row ck"><input type="checkbox" data-bc="mem" data-v="${g.id}" ${b.moff?.[g.id] ? '' : 'checked'}> ${esc(g.t)}</label>`).join('')}</div>` : `<p class="small"><a href="#memories">Save a memory</a> and it can go beside the recipe you made.</p>`}</section></form>
<div class="g bks"><canvas id="bkSee" class="see" role="img"></canvas><div class="row" style="justify-content:center"><button data-b="prev" aria-label="Previous page">←</button><b id="bkAt" aria-live="polite">Front cover</b><button data-b="next" aria-label="Next page">→</button></div>
<section class="card g"><h2>Print it</h2><fieldset><legend>What kind of book?</legend><div class="ages">${[
      ['soft', 'Softcover'],
      ['hard', 'Hardcover']
    ]
      .map(
        ([v, t]) =>
          `<label><input type="radio" name="bind" data-bb="1" value="${v}" ${b.bind === v ? 'checked' : ''}><span>${t}</span></label>`
      )
      .join(
        ''
      )}</div></fieldset><p>Your book is 6 × 9 inches, with <b id="bkCount">…</b> pages. Printers need at least ${b.bind === 'hard' ? 24 : 32}, so we add pages for new recipes if you’re short.</p><ol class="bko"><li><b>Save the two print files.</b><div class="row"><button class="pri" data-b="inside">Save the inside pages</button><button class="pri" data-b="cover">Save the cover</button></div>${b.bind === 'hard' ? `<p class="small">Hardcover sizes change with the page count. After you upload the inside pages, Lulu shows your cover’s exact size. Type it here, in inches.</p><div class="row nw"><label>Width<input id="cvW" type="number" step="0.001" min="12" max="20" value="${b.cw || ''}"></label><label>Height<input id="cvH" type="number" step="0.001" min="9" max="13" value="${b.ch || ''}"></label><label>Spine<input id="cvS" type="number" step="0.001" min="0.1" max="3" value="${b.cs || ''}"></label></div>` : ''}</li><li><b>Order it from Lulu.</b> They print single copies and ship around the world. Choose Print Book, US Trade 6 × 9, full color and ${b.bind === 'hard' ? 'hardcover casewrap' : 'paperback'}, then upload both files.<div class="row"><a class="btn man" href="https://www.lulu.com/create/cookbooks" target="_blank" rel="noopener">Go to Lulu</a></div></li>${b.gift ? '<li><b>Send it straight to them.</b> At checkout, use their address for shipping.</li>' : ''}</ol><p class="small">You pay Lulu directly, and they set the price. Ordering one copy first is a good way to check it. KinCooks isn’t connected to Lulu.</p></section>
<section class="card mint g"><h3>Or keep it digital</h3><p>Save the whole book, covers and all, to print at home or send in a message.</p><button data-b="whole">Save the whole book</button></section><p role="status" id="bkMsg" style="font-weight:700">${esc(busy)}</p></div></div></div>`;
  },

  /* ---- Move in a cookbook file (#movein) ---- */
  movein() {
    return `<div class="w sec kg">${crumbs('kitchen', 'My Cookbook')}<h1 style="margin-top:12px">Move In a Cookbook</h1><p>Did your parent save your KinCooks cookbook for you? Bring it into your own account. Every recipe, list, badge and memory comes along.</p><form class="card g" data-pf3="move" style="margin-top:22px;max-width:640px"><label>Your cookbook file<input type="file" name="f" accept=".json,application/json" required></label><p class="small">It ends in “.json”. Your grown-up saves it from My Cookbook, under their kids.</p><button class="pri">Move it in</button><p role="status" id="mvMsg" style="font-weight:700"></p></form></div>`;
  }
});

/* Everything a grown-up child takes with them. */
const kidFile = async (k, circle) => {
  const s = st('k-' + k.id);
  return {
    kincooks: 1,
    name: k.n,
    saved: new Date().toISOString().slice(0, 10),
    libs: s.libs,
    put: s.put,
    fav: s.fav,
    lists: s.lists,
    badges: s.badges,
    cards: Object.values(s.cards),
    memories: mems().filter(g => !g.kid || g.kid === k.id),
    circle
  };
};

/* Reads that file into their own account, checking every piece. */
const moveIn = async f => {
  if (f.size > 90e6) throw 0;
  const j = JSON.parse(await f.text());
  if (j?.kincooks !== 1 || !Array.isArray(j.cards)) throw 0;
  const s = st('me'),
    lm = {},
    cm = {},
    A = v => (Array.isArray(v) ? v : []);
  let n = 0,
    g = 0;
  for (const l of A(j.libs).slice(0, 200)) {
    const id = nid();
    lm[l?.id] = id;
    s.libs.push({
      id,
      n: clip(l?.g ? 'From my family' : l?.n, 40) || 'My recipes',
      c: Math.abs(+l?.c || 0) % 99
    });
  }
  for (const c of j.cards.slice(0, 3000)) {
    if (!c || typeof c !== 'object') continue;
    const x = tidy(c, 'mine');
    if (+c.at > 0) x.at = +c.at;
    cm['c:' + c.id] = 'c:' + x.id;
    putCard(x, 'me');
    n++;
  }
  const key = k => cm[k] || (/^r:/.test(k) && rec(k.slice(2)) ? k : '');
  const seen = new Set();
  for (const [k, v] of Object.entries(j.put || {})) {
    const q = key(k);
    if (q) {
      s.put[q] = [
        ...new Set([
          ...(s.put[q] || []),
          ...A(v)
            .map(x => lm[x])
            .filter(Boolean)
        ])
      ];
      if (q[0] === 'r') seen.add(q);
    }
  }
  for (const k of Object.keys(j.fav || {})) {
    const q = key(k);
    if (q) {
      s.fav[q] = 1;
      if (q[0] === 'r') seen.add(q);
    }
  }
  for (const l of A(j.lists).slice(0, 100))
    s.lists.push({
      id: nid(),
      n: clip(l?.n, 40) || 'My list',
      i: A(l?.i)
        .slice(0, 150)
        .map(q => ({ t: clip(q?.t, 140), ok: q?.ok ? 1 : 0 }))
    });
  s.kidBadges = Object.keys(j.badges || {}).filter(b => BADGES[b]);
  const c = j.circle;
  if (
    c &&
    cleanCode(c.code).replace(/-/g, '').length === 12 &&
    !s.circles.some(q => q.code === cleanCode(c.code))
  )
    s.circles.push({ n: clip(c.n, 40) || 'My family', code: cleanCode(c.code) });
  keepSt('me');
  for (const m of A(j.memories).slice(0, 600)) {
    if (!m) continue;
    await putIn(MM, 'memories', {
      id: nid(),
      t: clip(m.t, 70) || 'A memory',
      x: clip(m.x, 900),
      d: /^\d{4}-\d\d-\d\d$/.test(m.d) ? m.d : '',
      who: clip(m.who, 60),
      r: key(String(m.r || '')),
      img: okPic(m.img),
      kid: ''
    });
    g++;
  }
  readFam();
  return { n: n + seen.size, g, name: clip(j.name, 16) };
};

/* Reads the book form. */
const pull = f => {
  const v = Object.fromEntries(new FormData(f));
  Object.assign(bk, {
    title: clip(v.title, 60) || 'Our Family Cookbook',
    sub: clip(v.sub, 80),
    from: clip(v.from, 60),
    note: clip(v.note, 700),
    theme: THEMES[v.theme] ? v.theme : 'garden',
    style: v.style || 'art',
    gift: v.gift ? 1 : 0,
    mem: v.mem ? 1 : 0,
    ...(v.to !== undefined ? { to: clip(v.to, 60) } : {})
  });
};

/* Waits for a pause in typing. */
let bkT = 0;

/* Saves and redraws soon. */
const later = () => {
  clearTimeout(bkT);
  bkT = setTimeout(() => {
    preview();
    if (bk) putIn(BK, 'books', bk);
  }, 350);
};

/* Runs one print job at a time. */
const run = async (b, fn) => {
  if (run.on) return;
  run.on = 1;
  b.disabled = true;
  try {
    say2(await fn());
  } catch (e) {
    say2(
      e?.message && !/undefined|null|not a/.test(e.message)
        ? e.message
        : 'Something went wrong. Please try again.'
    );
  } finally {
    run.on = 0;
    b.disabled = false;
  }
};

/* Buttons for memories, cards, books and growing up. */
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-b]');
  if (!b || kids) return;
  const { b: p, v } = b.dataset;
  if (p === 'newbook') {
    bk = newBook();
    bkPic = null;
    bkPg = 0;
    busy = '';
    if (v === '1') {
      bk.gift = 1;
      bk.title = 'From My Kitchen to Yours';
    }
    putIn(BK, 'books', bk);
    location.hash = 'book';
  } else if (p === 'open') {
    bk = { ...newBook(), ...plain(BK[v]) };
    delete bk.u;
    bkPic = null;
    bkPg = 0;
    busy = '';
    location.hash = 'book';
  } else if (p === 'delbook') {
    if (b.dataset.sure) {
      dropIn(BK, 'books', v);
      if (bk?.id === v) bk = null;
      go(1);
    } else {
      b.dataset.sure = 1;
      b.textContent = 'Tap again';
    }
  } else if (p === 'prev' || p === 'next') {
    bkPg += p === 'next' ? 1 : -1;
    preview();
  } else if (p === 'all' || p === 'none') {
    const o = {};
    if (p === 'none') printable().forEach(x => (o[x.k] = 1));
    if (v === 'cards') {
      cd.off = o;
      save('cardset', cd);
      go(1);
    } else {
      bk.off = o;
      later();
      $$('[data-bc=book]').forEach(i => (i.checked = p === 'all'));
    }
  } else if (p === 'cards')
    run(b, async () => {
      const l = cardList();
      if (!l.length) return 'Choose at least one recipe.';
      say2('Making your cards…');
      await fontsReady();
      await ensure(textsOf(l));
      const pg = cardPages(cardFaces(l, cd.theme), cd.paper),
        [, w, h] = PAPER[cd.paper];
      return saveFile(
        'KinCooks_Recipe_Cards.pdf',
        await shoot(pg, w, h, 300, (a, n) => say2(`Making page ${a} of ${n}…`))
      );
    });
  else if (['inside', 'cover', 'whole'].includes(p))
    run(b, async () => {
      const l = bookRecipes(bk);
      if (!l.length) return 'Choose at least one recipe.';
      say2('Laying out your book…');
      await fontsReady();
      await ensure(textsOf(l));
      const { pages } = await bookPages(bk),
        dpi = pages.length > 90 ? 220 : 300,
        tick = (a, n) => say2(`Making page ${a} of ${n}…`);
      if (p === 'inside')
        return saveFile(fileName(bk.title, '_Inside.pdf'), await shoot(pages, PW, PH, dpi, tick));
      if (p === 'whole')
        return saveFile(
          fileName(bk.title, '.pdf'),
          await shoot(
            [x => frontCover(x, bk, 0, 0, PW, PH), ...pages, x => backCover(x, bk, 0, 0, PW, PH)],
            PW,
            PH,
            200,
            tick
          )
        );
      let W, H, S;
      if (bk.bind === 'hard') {
        W = +$('#cvW').value * 72;
        H = +$('#cvH').value * 72;
        S = +$('#cvS').value * 72;
        if (!(W > 800 && H > 600 && S > 0 && W > S + 800))
          return 'Type the cover width, height and spine that Lulu shows you, in inches.';
        Object.assign(bk, { cw: W / 72, ch: H / 72, cs: S / 72 });
        putIn(BK, 'books', bk);
      } else {
        S = spineOf(pages.length);
        W = 6.125 * 2 * 72 + S;
        H = PH;
      }
      const half = (W - S) / 2,
        rt = isRtl();
      return saveFile(
        fileName(bk.title, '_Cover.pdf'),
        await shoot(
          [
            async x => {
              const th = TH(bk.theme),
                o = { o: Math.max(9, half - 432), v: Math.max(9, (H - 648) / 2), done: 1 };
              pattern(x, th[5] === 'stitch' ? [...th.slice(0, 5), 'none'] : th, 0, 0, W, H);
              await (rt ? frontCover : backCover)(x, bk, 0, 0, half, H, { ...o, left: 1 });
              await (rt ? backCover : frontCover)(x, bk, half + S, 0, half, H, o);
              if (pages.length >= 80) {
                x.save();
                x.translate(half + S / 2, H / 2);
                x.rotate(Math.PI / 2);
                x.fillStyle = th[2];
                const f = fit(x, bk.title, H - 200, Math.min(20, S * 0.6), 7, 1);
                x.font = HEAD(f.z);
                x.direction = 'ltr';
                x.textAlign = 'center';
                x.fillText(f.l[0], 0, f.z * 0.35);
                x.restore();
              }
            }
          ],
          W,
          H,
          300,
          tick
        )
      );
    });
  else if (p === 'delmem') {
    if (b.dataset.sure) {
      dropIn(MM, 'memories', v);
      go(1);
    } else {
      b.dataset.sure = 1;
      b.textContent = 'Tap again to delete';
    }
  } else if (p === 'memjob') {
    const t = TK[v];
    if (t) {
      memDraft = {
        t: t.t,
        d: new Date(t.at).toLocaleDateString('en-CA'),
        kid: t.kid,
        who: kp.list.find(k => k.id === t.kid)?.n || '',
        r: t.src
      };
      memPic = '';
      location.hash = 'memories';
    }
  } else if (p === 'grow') {
    const k = kp.list.find(q => q.id === v);
    if (!k?.is18) return;
    const want = $('#g18cir')?.checked;
    if (!(await askPin(`Type your PIN to save ${esc(k.n)}’s cookbook.`))) return;
    D2().close();
    let c;
    if (want && canLock()) {
      const nm = `${k.n} and family`.slice(0, 40);
      c = ST.me.circles.find(q => q.n === nm);
      if (!c) {
        c = { n: nm, code: newCode() };
        ST.me.circles.push(c);
        keepSt('me');
      }
    }
    const m = await saveFile(
      fileName(k.n + '_KinCooks_Cookbook', '.json'),
      new Blob([JSON.stringify(await kidFile(k, c))], { type: 'application/json' })
    );
    if (m.startsWith('Saved')) {
      k.gone = 1;
      keepKp();
      go(1);
    }
    const q = $('#gwMsg');
    if (q)
      q.textContent = m.startsWith('Saved')
        ? 'Saved. Send it to them, and wait until they’ve moved in before you unlink.'
        : m;
  } else if (p === 'unlink') {
    if (b.dataset.sure) {
      if (
        !(await askPin(
          'Type your PIN to unlink this profile. Their recipes, jobs and badges will be removed from your account.'
        ))
      )
        return;
      D2().close();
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
      jkid = '';
      location.hash = 'kitchen';
    } else {
      b.dataset.sure = 1;
      b.textContent = 'They’ve moved in. Tap again to unlink';
    }
  }
});

/* Choices on the card, book and grown-up pages, and photo picking. */
document.addEventListener('change', async e => {
  const t = e.target,
    d = t.dataset;
  if (kids) return;
  if (d.bc) {
    const o = d.bc === 'cards' ? (cd.off ??= {}) : d.bc === 'mem' ? (bk.moff ??= {}) : (bk.off ??= {});
    t.checked ? delete o[d.v] : (o[d.v] = 1);
    if (d.bc === 'cards') {
      save('cardset', cd);
      seeCards();
    } else later();
  } else if (d.bs === 'paper') {
    cd.paper = t.value;
    save('cardset', cd);
  } else if (d.bt === 'cards') {
    cd.theme = t.value;
    save('cardset', cd);
    seeCards();
  } else if (d.bb) {
    bk.bind = t.value;
    putIn(BK, 'books', bk);
    const y = scrollY;
    go(1);
    scrollTo(0, y);
  } else if (d.bg) {
    const k = kp.list.find(q => q.id === d.v);
    if (!k) return;
    if (d.bg === 'y18') k.y18 = +t.value || 0;
    else if (d.bg === 'is18') k.is18 = t.checked ? 1 : 0;
    else k.g18 = t.value;
    keepKp();
    const y = scrollY;
    go(1);
    scrollTo(0, y);
  } else if (d.bf && t.files[0]) {
    const f = t.files[0];
    try {
      if (d.bf === 'mem') {
        $('#mmMsg').textContent = 'Getting your photo ready…';
        memPic = await pack2(f, 1300, 230000);
        go(1);
      } else {
        say2('Getting your picture ready…');
        bk.img = await pack2(f, 1500, 230000);
        bkPic = { id: bk.id, i: await bmp(f) };
        if (bk.style === 'art') bk.style = 'frame';
        busy = '';
        putIn(BK, 'books', bk);
        const y = scrollY,
          s = Math.min(bkPic.i.naturalWidth, bkPic.i.naturalHeight / 1.48);
        go(1);
        scrollTo(0, y);
        if (s < 1500) say2('That picture is a little small for a full cover. It may print soft.');
      }
    } catch (x) {
      const m = $('#mmMsg') || $('#bkMsg');
      if (m) m.textContent = x.message;
    }
  } else {
    const f = t.closest('form[data-pf3=book]');
    if ((f && t.name === 'gift') || (f && t.name === 'mem')) {
      pull(f);
      putIn(BK, 'books', bk);
      const y = scrollY;
      go(1);
      scrollTo(0, y);
    } else if (f) {
      pull(f);
      later();
    }
  }
});

/* Keeps half-written memories and book details, and refreshes the preview. */
document.addEventListener('input', e => {
  const f = e.target.closest('form[data-pf3]');
  if (!f || kids || e.target.type === 'file') return;
  if (f.dataset.pf3 === 'mem')
    memDraft = Object.fromEntries([...new FormData(f)].filter(([, v]) => typeof v === 'string'));
  else if (f.dataset.pf3 === 'book' && /text|textarea/.test(e.target.type)) {
    pull(f);
    later();
  }
});

/* Saving a memory, and moving in a cookbook file. */
document.addEventListener('submit', async e => {
  const f = e.target,
    k = f.dataset.pf3;
  if (!k || kids) return;
  e.preventDefault();
  const v = Object.fromEntries(new FormData(f));
  if (k === 'mem') {
    const x = {
      id: nid(),
      t: clip(v.t, 70),
      x: clip(v.x, 900),
      d: /^\d{4}-\d\d-\d\d$/.test(v.d) ? v.d : '',
      who: clip(v.who, 60),
      kid: v.kid || '',
      r: v.r || '',
      img: memPic
    };
    if (!x.t) return;
    memFull = 0;
    $('#mmMsg').textContent = 'Saving…';
    const ok = await putIn(MM, 'memories', x);
    memDraft = {};
    memPic = '';
    document.activeElement?.blur();
    go(1);
    $('#mmMsg').textContent = ok
      ? 'Saved. That one’s for keeps.'
      : 'We couldn’t save that. Your storage may be full, so try a smaller photo or delete an old one.';
  } else if (k === 'move') {
    const m = $('#mvMsg');
    m.textContent = 'Moving in…';
    try {
      const r = await moveIn(v.f);
      f.reset();
      m.textContent = `Welcome home${r.name ? ', ' + r.name : ''}. ${r.n} recipe${r.n === 1 ? '' : 's'} and ${r.g} memor${r.g === 1 ? 'y is' : 'ies are'} in My Cookbook now.`;
    } catch {
      m.textContent = 'We couldn’t read that file. Ask your grown-up to save it again, and don’t change it.';
    }
  }
});

/* Draws previews once a page opens. */
const afterBook = n => {
  if (n === 'book') preview();
  if (n === 'cards') seeCards();
};
