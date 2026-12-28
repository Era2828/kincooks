/* ============================================================================
   KINCOOKS  |  RECIPE CARDS ON EVERY RECIPE
   A 3 x 5 index card on every recipe page: tap to enlarge it, or print it at real size.
   ============================================================================
   In this file:
     cnotes     Your own notes for linked recipes, kept on this device only.
     cardInfo   What goes on the card for one recipe.
     qrOn       Draws a QR code.
     linkFace   The card for a recipe that lives on another cook’s site: credit, address and QR code.
     facesFor   Every side of one recipe’s card.
     cardBox    The card, its print button and the paper menu.
     drawCard   Draws the card on the page.
     bigCard    The enlarged card.
     printFaces Prints at true size: 5 x 3 inches, or on a regular sheet.

   Linked recipes belong to the cooks who wrote them, so their ingredients and steps are never
   copied onto a card. The card says whose it is and where to find it, with room for your own notes.
   ============================================================================ */

/* Your own notes for linked recipes, kept on this device only. */
let cnotes = load('cardnotes', {}),
  cpaper = load('cardpaper', 'card');

/* What goes on the card for one recipe. “k” is r:, c: or f: and an id. */
const cardInfo = k => {
  if (k.startsWith('f:')) {
    const x = famBy(k.slice(2));
    return x && { c: { ...x, m: [] }, u: x.rid ? APP + '#family-' + famId(x) : '' };
  }
  const x = item(k);
  if (!x) return null;
  if (x.r?.url) return { r: x.r, u: x.r.url };
  return { c: cardOf(k), u: x.r ? APP + '#recipe-' + x.r.id : '' };
};

/* Draws a QR code. */
const qrOn = (x, text, l, t, w) => {
  if (typeof qrcode === 'undefined') return;
  const q = qrcode(0, 'M');
  q.addData(text);
  q.make();
  const n = q.getModuleCount(),
    z = w / (n + 4);
  x.fillStyle = '#fff';
  x.fillRect(l, t, w, w);
  x.fillStyle = '#12352a';
  for (let a = 0; a < n; a++)
    for (let b = 0; b < n; b++)
      if (q.isDark(a, b)) x.fillRect(l + (b + 2) * z, t + (a + 2) * z, z + 0.05, z + 0.05);
};

/* The card for a recipe that lives on another cook’s site. */
const linkFace = r => async x => {
  const W = 360,
    H = 216,
    L = 16,
    w = W - L * 2,
    th = TH(cd.theme),
    light = ['#fff8f0', '#fbf5e6'].includes(th[1]),
    band = light ? th[3] : th[1],
    bi = light ? '#ffffff' : th[2],
    Q = 84,
    tw = w - Q - 14;
  x.fillStyle = '#fff';
  x.fillRect(0, 0, W, H);
  x.fillStyle = band;
  x.fillRect(0, 0, W, 34);
  const mk = await markImg(bi);
  if (mk) x.drawImage(mk, isRtl() ? L : W - L - 34, 8, 34, 18.2);
  x.fillStyle = bi;
  const f = fit(x, tl(r.t), w - 46, 16, 8, 1);
  x.font = HEAD(f.z);
  put(x, f.l[0] + (f.l.length > 1 ? '…' : ''), isRtl() ? L + 46 : L, 23, w - 46);
  x.fillStyle = '#d6382b55';
  x.fillRect(0, 36, W, 0.8);
  const right = !isRtl(),
    tx = right ? L : L + Q + 14;
  let y = 56;
  const line = (t, font, c, lh, max = 9) => {
    x.font = font;
    x.fillStyle = c;
    wrap(x, t, tw)
      .slice(0, max)
      .forEach(q => {
        put(x, q, tx, y, tw);
        y += lh;
      });
  };
  line(tl('Recipe by') + ' ' + r.by, BODY(11, 700), '#12352a', 14, 2);
  line([r.w && tl(r.w), tl(FOOD[r.f][0])].filter(Boolean).join('  ·  '), BODY(9, 600), '#3d5c50', 13, 1);
  y += 3;
  line(tl('Find the full recipe here:'), BODY(8.6), '#3d5c50', 11);
  line(r.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), BODY(8.2, 700), '#12352a', 10.5, 3);
  qrOn(x, r.url, right ? W - L - Q : L, 46, Q);
  x.fillStyle = '#3d5c50';
  x.font = BODY(7, 600);
  put(x, tl('Scan to open it'), right ? W - L - Q : L, 46 + Q + 8, Q, 'c');
  /* Room to write */
  y = Math.max(y + 6, 152);
  x.font = BODY(8.4, 700);
  x.fillStyle = '#12352a';
  put(x, tl('How we make it'), L, y, w);
  x.strokeStyle = '#2b5f8a55';
  x.lineWidth = 0.6;
  for (let q = y + 14; q < H - 14; q += 14) {
    x.beginPath();
    x.moveTo(L, q);
    x.lineTo(W - L, q);
    x.stroke();
  }
  x.fillStyle = '#3d5c50';
  x.font = BODY(6.6, 600);
  put(x, 'KinCooks', L, H - 5, w, 'e');
};

/* A ruled side for shopping and notes. */
const ruledFace = r => async x => {
  const W = 360,
    H = 216,
    L = 16,
    mid = W / 2;
  x.fillStyle = '#fff';
  x.fillRect(0, 0, W, H);
  x.fillStyle = '#12352a';
  x.font = BODY(9.5, 700);
  put(x, tl('What to buy'), L, 20, mid - L * 1.5);
  put(x, tl('Notes'), mid + L / 2, 20, mid - L * 1.5);
  x.strokeStyle = '#2b5f8a55';
  x.lineWidth = 0.6;
  for (let y = 38; y < H - 14; y += 15.5)
    for (const a of [L, mid + L / 2]) {
      x.beginPath();
      x.moveTo(a, y);
      x.lineTo(a + mid - L * 1.5, y);
      x.stroke();
    }
  x.fillStyle = '#3d5c50';
  x.font = BODY(6.6, 600);
  put(x, tl(r.t) + '  ·  ' + r.by, L, H - 5, W - L * 2);
};

/* Every side of one recipe’s card. */
const facesFor = k => {
  const o = cardInfo(k);
  if (!o) return [];
  if (o.c) return cardFaces([{ c: o.c }], cd.theme, 1);
  const n = cnotes[k];
  return [
    linkFace(o.r),
    ...(n?.i || n?.s
      ? cardFaces([{ c: { t: o.r.t, n: o.r.by, i: n.i || '', s: n.s || '', m: [] } }], cd.theme, 1)
      : [ruledFace(o.r)])
  ];
};

/* The card, its print button and the paper menu. */
const cardBox = k => {
  const o = cardInfo(k);
  if (!o) return '';
  const n = cnotes[k] || {};
  return `<section class="card g icbox" data-k="${esc(k)}"><h2>Recipe card</h2><div class="row"><button type="button" class="pri" data-ic="print">Print this card</button><label class="icp">Print on<select data-ic="paper"><option value="card" ${cpaper === 'card' ? 'selected' : ''}>A real 3 × 5 index card</option><option value="letter" ${cpaper === 'letter' ? 'selected' : ''}>Regular paper, with cutting lines</option><option value="a4" ${cpaper === 'a4' ? 'selected' : ''}>A4 paper, with cutting lines</option></select></label></div><button type="button" class="icv" data-ic="big" aria-label="Enlarge the recipe card"><canvas width="1080" height="648"></canvas><span>Tap to make it bigger</span></button><p class="small" id="icMsg" role="status"></p>${
    o.r && !kids
      ? `<details><summary><b>Add your own notes to the card</b></summary><p class="small" style="margin-top:8px">This recipe belongs to ${esc(o.r.by)}, so we don’t copy it here. Write what you need to remember, in your own words. Only you can see it, and it stays on this device.</p><label style="margin-top:8px">What you need, one per line<textarea data-icn="i" rows="4" maxlength="1500">${esc(n.i || '')}</textarea></label><label style="margin-top:8px">How you make it, one step per line<textarea data-icn="s" rows="4" maxlength="3000">${esc(n.s || '')}</textarea></label></details>`
      : ''
  }</section>`;
};

/* Paints one side at a chosen sharpness. */
const paint = async (face, dpi) => {
  const s = sheet(360, 216, dpi);
  await face(s.x);
  return s.c;
};

/* Draws the card on the page. */
let icN = 0;
const drawCard = async () => {
  const b = $('.icbox');
  if (!b) return;
  const n = ++icN;
  await fontsReady();
  const f = facesFor(b.dataset.k);
  if (!f.length) return;
  const c = await paint(f[0], 216),
    o = $('canvas', b);
  if (n !== icN || !o.isConnected) return;
  o.getContext('2d').drawImage(c, 0, 0, o.width, o.height);
  const x = $('.icv span', b);
  x.textContent =
    f.length > 1 ? `Tap to make it bigger and see all ${f.length} sides` : 'Tap to make it bigger';
};

/* The enlarged card. */
const bigCard = async k => {
  const d = $('#dlgCard');
  d.dataset.k = k;
  d.innerHTML = `<div class="row icbar"><button type="button" class="pri" data-ic="print">Print this card</button><button type="button" data-ic="close">Close</button></div><div class="icall"></div><p class="small" id="icMsg2" role="status"></p>`;
  d.showModal();
  for (const [i, f] of facesFor(k).entries()) {
    const c = await paint(f, 300);
    c.setAttribute('role', 'img');
    c.setAttribute('aria-label', i ? `Side ${i + 1} of the card` : 'Front of the card');
    if (d.open && d.dataset.k === k) $('.icall', d).append(c);
  }
};

/* Prints at true size. The page is made in a hidden frame, so nothing else gets printed. */
const printFaces = async (faces, paper) => {
  await fontsReady();
  const [, W, H] = PAPER[paper] || PAPER.card,
    pages = cardPages(faces, paper).slice(0, paper === 'card' ? faces.length : undefined),
    src = [];
  for (const [i, p] of pages.entries()) {
    if (paper !== 'card' && i % 2 && !faces[1]) continue;
    const s = sheet(W, H, 300);
    await p(s.x);
    src.push(s.c.toDataURL('image/png'));
    s.c.width = 0;
  }
  $('#icFrame')?.remove();
  const f = document.createElement('iframe');
  f.id = 'icFrame';
  f.title = 'Recipe card to print';
  f.setAttribute('aria-hidden', 'true');
  f.tabIndex = -1;
  f.style.cssText = 'position:fixed;width:1px;height:1px;right:0;bottom:0;border:0;opacity:0';
  const w = W / 72 + 'in',
    h = H / 72 + 'in';
  f.srcdoc = `<!DOCTYPE html><title>Recipe card</title><style>@page{size:${w} ${h};margin:0}html,body{margin:0;padding:0}img{display:block;width:${w};height:calc(${h} - .01in);break-after:page;object-fit:contain}img:last-child{break-after:auto}</style>${src.map(s => `<img src="${s}" alt="">`).join('')}`;
  const ready = new Promise(ok => (f.onload = ok));
  document.body.append(f);
  await ready;
  await Promise.all([...f.contentDocument.images].map(i => i.decode().catch(() => {})));
  f.contentWindow.focus();
  f.contentWindow.print();
};

/* Buttons on the card. */
document.addEventListener('click', async e => {
  if (e.target.id === 'dlgCard') return e.target.close();
  const b = e.target.closest('button[data-ic]');
  if (!b) return;
  const k = (b.closest('.icbox') || $('#dlgCard')).dataset.k,
    a = b.dataset.ic;
  if (a === 'close') $('#dlgCard').close();
  else if (a === 'big') bigCard(k);
  else if (a === 'print') {
    const m = b.closest('#dlgCard') ? $('#icMsg2') : $('#icMsg');
    b.disabled = true;
    m.textContent = 'Getting it ready…';
    try {
      await printFaces(facesFor(k), cpaper);
      m.textContent =
        cpaper === 'card'
          ? 'In the print window, pick 3 × 5 (or 5 × 3 in) paper, “Actual size,” and no margins.'
          : 'In the print window, pick “Actual size” or 100%, then cut along the lines.';
    } catch {
      m.textContent = 'We couldn’t open the print window. Please try again.';
    }
    b.disabled = false;
  }
});

/* The paper menu. */
document.addEventListener('change', e => {
  if (e.target.dataset.ic === 'paper') {
    cpaper = PAPER[e.target.value] ? e.target.value : 'card';
    save('cardpaper', cpaper);
  }
});

/* Notes for a linked recipe. The card updates as you type. */
let icT;
document.addEventListener('input', e => {
  const n = e.target.dataset.icn;
  if (!n) return;
  const k = e.target.closest('.icbox').dataset.k,
    o = { ...cnotes[k], [n]: e.target.value };
  if (o.i || o.s) cnotes[k] = o;
  else delete cnotes[k];
  save('cardnotes', cnotes);
  clearTimeout(icT);
  icT = setTimeout(drawCard, 400);
});
