/* ============================================================================
   KINCOOKS  |  SAVED DATA AND BUILDING BLOCKS
   What the app remembers, plus the small reusable pieces: recipe cards, sharing, stars and reviews.
   ============================================================================
   In this file:
     from                Gathers one kind of post from every cook.
     dayNo               A number for today, used to rotate the daily seat.
     today               Whose recipe has the seat today.
     todayCard           The “Today’s seat at the table” card.
     rec                 Finds a recipe by its id.
     kids, timers, crew  Everything the app remembers between visits.
     all                 Every cook’s posts, including yours.
     revs                Reviews for one recipe.
     avg                 A recipe’s average rating.
     pushMine            Saves your posts for everyone to see.
     pics                Family photos of one recipe.
     card                A recipe card, as seen in every grid.
     fam                 A card for a recipe from the family recipe box.
     browse              The recipe page: search box, filters and grid.
     frac                Shows 0.5 as ½.
     amt                 An ingredient amount, in cups or grams.
     fmt                 Seconds as minutes and hours.
     shareSet            The share buttons and their message.
     starSvg             One rating star.
     reviews             The review form and the list of reviews.
     yours               The “Show us yours” photo section.
   ============================================================================ */

/* Gathers one kind of post from every cook. */
const from = k => all().flatMap(u => (u[k] || []).map(x => ({ ...x, me: u.id === (uid || 'me') })));

/* A number for today, used to rotate the daily seat. */
const dayNo = () => {
  const d = new Date();
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
};

/* Whose recipe has the seat today. */
const today = () => {
  const n = from('nm').sort((a, b) => (+a.at || 0) - (+b.at || 0) || String(a.d).localeCompare(b.d)),
    S = R.filter(r => r.st);
  return n.length ? { nom: n[dayNo() % n.length] } : { r: S[dayNo() % S.length] };
};

/* The “Today’s seat at the table” card. */
const todayCard = () => {
  const t = today();
  return `<div class="card mint"><div class="g two" style="align-items:center"><div><p style="font-weight:700">Today’s seat at the table</p>${t.nom ? `<h2>${esc(t.nom.d)}</h2><p>From <b>${esc(t.nom.n)}</b>${t.nom.w ? ', ' + esc(t.nom.w) : ''}</p><p style="margin-top:8px">${esc(t.nom.y)}</p>` : `<h2>${t.r.t}</h2><p>From the KinCooks kitchen, until a family takes the seat. ${t.r.d}</p>`}</div><div class="row">${t.r ? `<a class="btn pri" href="#recipe-${t.r.id}">Make it today</a>` : ''}<a class="btn ${t.r ? '' : 'pri'}" href="#today">Nominate a family cook</a><button data-share="${t.r ? t.r.id : 'app'}">Share it</button></div></div></div>`;
};

/* Finds a recipe by its id. */
const rec = id => R.find(r => r.id === id);

/* Everything the app remembers between visits. */
let kids = load('kids', false),
  timers = load('timers', []),
  crew = load('crew', {
    who: [
      { n: 'Grandma', k: 0 },
      { n: 'Dad', k: 0 },
      { n: 'Maya', k: 1 }
    ],
    plan: 'tamales',
    jobs: []
  }),
  meas = load('meas', [{ who: 'Grandma', tool: 'handful', what: 'flour', g: 42, sample: 1 }]),
  mine = load('mine', { r: {}, p: [] }),
  others = [],
  posted = [],
  db = null,
  uid = null,
  serv = {},
  us = load('us', true),
  fest = load('fest', { id: 'diwali', date: '' }),
  draft = load('draft', {});


/* Every cook’s posts, including yours. “posted” holds family recipes from the shared database. */
const all = () => {
  const own = new Set((mine.f || []).map(x => x.rid).filter(Boolean)),
    f = posted.filter(x => !own.has(x.rid));
  return [...others, ...(f.length ? [{ id: 'posted', f }] : []), { id: uid || 'me', ...mine }];
};

/* Reviews for one recipe. */
const revs = id =>
  all()
    .flatMap(u => (u.r && u.r[id] ? [{ ...u.r[id], me: u.id === (uid || 'me') }] : []))
    .filter(r => +r.s >= 1)
    .sort((a, b) => (+b.at || 0) - (+a.at || 0));

/* A recipe’s average rating. */
const avg = id => {
  const v = revs(id);
  return v.length
    ? `★ ${(v.reduce((a, r) => a + Math.min(5, +r.s), 0) / v.length).toFixed(1)} (${v.length})`
    : 'Be the first to rate';
};

/* Saves your posts for everyone to see. */
async function pushMine() {
  save('mine', mine);
  if (!db || !uid) return false;
  try {
    await db.doc('reviews/' + uid).set(JSON.parse(JSON.stringify(mine)));
    return true;
  } catch {
    return false;
  }
}

/* Family photos of one recipe. */
const pics = id =>
  from('ph')
    .filter(x => x.r === id)
    .sort((a, b) => (+b.at || 0) - (+a.at || 0));

/* A recipe card, as seen in every grid. */
const card = r => {
  const u = pics(r.id).length;
  return `<article class="rc"><a class="go" href="#recipe-${r.id}">${pic(r)}<div class="in"><h3>${r.t}</h3>${r.w ? `<p class="small">${r.w}</p>` : ''}</div></a><p class="by small">${r.url ? r.who
          ? `Recipe: <a href="${r.prof}" target="_blank" rel="noopener">${r.who}</a> on <a href="${r.url}" target="_blank" rel="noopener">Food.com</a>`
          : `${r.b ? 'Photo and recipe' : 'Recipe'}: <a href="${r.url}" target="_blank" rel="noopener">${r.by}</a>` : 'A KinCooks starter'}</p><div class="row"><a class="yours" href="#recipe-${r.id}" data-to="yours">${u ? u + (u === 1 ? ' family photo' : ' family photos') : 'Add your photo'}</a><span class="row" style="padding:0;flex-wrap:nowrap">${keepBtn('r:' + r.id)}<button data-share="${r.id}" aria-label="Share ${esc(r.t)}">Share</button></span></div></article>`;
};

/* A card for a recipe from the family recipe box. */
const fam = x =>
  `<article class="rc fam"><a class="go" href="#family-${famId(x)}">${famPic(x)}<div class="in"><h3>${esc(x.t)}</h3><p class="small">${esc(x.n)}${x.w ? ', ' + esc(x.w) : ''}</p></div></a><p class="by small">From the family recipe box${x.me ? ', added by you' : ''}</p><div class="row"><span class="stars">${famStars(x)}</span>${kids ? '' : `<button data-p="grabbox" data-v="${+x.at}" aria-label="Save ${esc(x.t)} to my cookbook">Save</button>`}</div></article>`;

/* The recipe page: search box, filters and grid. */
const browse = (h, p, o = {}) => {
  const op = (a, v) =>
    a
      .map(([k, n]) => `<option value="${k}" ${String(v) === String(k) ? 'selected' : ''}>${n}</option>`)
      .join('');
  return `<div class="w sec">${o.back || ''}<h1>${h}</h1><p>${p}</p>${o.extra || ''}<div class="find"><label class="sr" for="q">Search recipes</label><input id="q" type="search" placeholder="Search ${R.length} recipes: dumplings, Mexico, lemon…" autocomplete="off"><a class="btn pri" href="#box">Add your recipe</a></div><div class="chips"><button data-kind="" aria-pressed="${!flt.food}">Everything</button>${Object.entries(
    FOOD
  )
    .map(([k, v]) => `<button data-kind="${k}" aria-pressed="${flt.food === k}">${v[0]}</button>`)
    .join('')}</div><div class="fil"><label>Meal<select data-f="meal"><option value="">Any meal</option>${op(
    Object.entries(MEAL).map(([k, v]) => [k, v[0]]),
    flt.meal
  )}</select></label><label>Country or cuisine<select data-f="country"><option value="">Everywhere</option>${Object.entries(
    WORLD
  )
    .map(
      ([g, c]) =>
        `<optgroup label="${g}"><option value="@${g}" ${flt.country === '@' + g ? 'selected' : ''}>All ${g}</option>${op(
          c.map(x => [x, x]),
          flt.country
        )}</optgroup>`
    )
    .join('')}</select></label><label>Show<select data-f="only">${op(
    [
      ['', 'All recipes'],
      ['modern', 'Modern favorites'],
      ['full', 'Written out in full here'],
      ['photo', 'With a photo'],
      ['family', 'Family recipes'],
      ['cooks', 'From home cooks on Food.com']
    ],
    flt.only
  )}</select></label></div><p id="cnt" role="status" class="cnt"></p><div class="cards grid" id="list"></div><div style="text-align:center;margin-top:26px"><button id="more" class="pri" data-more hidden>Show more recipes</button></div>${o.after || ''}</div>`;
};

/* Shows 0.5 as ½. */
const frac = n => {
  if (n >= 20) return String(Math.round(n));
  const w = Math.floor(n + 0.04),
    f = n - w;
  const t = [
    [0, ''],
    [0.25, '¼'],
    [0.333, '⅓'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
    [1, '']
  ].reduce((a, b) => (Math.abs(b[0] - f) < Math.abs(a[0] - f) ? b : a));
  const W = t[0] === 1 ? w + 1 : w;
  return (W || '') + t[1] || 'a little';
};

/* An ingredient amount, in cups or grams. */
const amt = (x, m) => {
  const u = us && x.uu ? [x.us * m, x.uu] : [x.n * m, x.u];
  return u[1] === 'g' || u[1] === 'ml'
    ? Math.round(u[0] / 5) * 5 + ' ' + u[1]
    : u[1] === 'oz'
      ? u[0].toFixed(1) + ' oz'
      : (frac(u[0]) + ' ' + u[1]).trim();
};

/* Seconds as minutes and hours. */
const fmt = s => {
  s = Math.max(0, Math.ceil(s));
  const h = Math.floor(s / 3600),
    m = Math.floor((s % 3600) / 60);
  return (h ? h + ':' : '') + String(m).padStart(h ? 2 : 1, '0') + ':' + String(s % 60).padStart(2, '0');
};

/* The share buttons and their message. */
const shareSet = id => {
  const r = rec(id),
    url = r ? r.url || APP + '#recipe-' + r.id : APP,
    txt = r
      ? `We’re making ${r.t} (${r.w}). Come cook it with us and tell me what you’d change!`
      : 'I found a cozy place to swap family recipes. Come cook with us on KinCooks!';
  const u = encodeURIComponent(url),
    t = encodeURIComponent(txt);
  return {
    url,
    txt,
    html: `<button class="pri" data-copy>Copy link</button><a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=${t}%20${u}">WhatsApp</a><a class="btn" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=${u}">Facebook</a><a class="btn" target="_blank" rel="noopener" href="https://www.pinterest.com/pin/create/button/?url=${u}&description=${t}">Pinterest</a><a class="btn" target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=${t}&url=${u}">X</a><a class="btn" target="_blank" rel="noopener" href="https://www.reddit.com/submit?url=${u}&title=${t}">Reddit</a><a class="btn" target="_blank" rel="noopener" href="https://t.me/share/url?url=${u}&text=${t}">Telegram</a><a class="btn" href="sms:?&body=${t}%20${u}">Text</a><a class="btn" href="mailto:?subject=${encodeURIComponent(r ? r.t : 'KinCooks')}&body=${t}%20${u}">Email</a>`
  };
};

/* One rating star. */
const starSvg =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.2 6.6.8-4.9 4.6 1.3 6.7L12 17.4l-5.9 3.4 1.3-6.7L2.5 9.500l6.6-.8z"/></svg>';

/* The review form and the list of reviews. */
const reviews = id => {
  const m = mine.r[id] || {},
    d = draft[id] || {},
    s = +(d.s ?? m.s ?? 0),
    v = revs(id);
  return `<section class="card" id="revs"><h2>Tell us what you think</h2><p>Did they ask for seconds? Did you swap something? We’d love to hear it, and so would the next cook.</p>
<form id="revForm" data-id="${id}" style="margin-top:12px"><fieldset class="rate"><legend>Your rating</legend>${[1, 2, 3, 4, 5].map(n => `<label class="${n <= s ? 'f' : ''}"><input type="radio" name="s" value="${n}" ${n === s ? 'checked' : ''} aria-label="${n} star${n > 1 ? 's' : ''}">${starSvg}</label>`).join('')}</fieldset>
<div class="g"><label>Your name or family name<input id="rn" name="n" maxlength="40" value="${esc(d.n ?? m.n ?? '')}" placeholder="The Rivera kitchen"></label><label>How did it go?<textarea id="rt" name="t" rows="2" maxlength="600" placeholder="We ate it standing up at the stove…">${esc(d.t ?? m.t ?? '')}</textarea></label><label>What did you add or change?<textarea id="ra" name="a" rows="2" maxlength="600" placeholder="A little orange zest, because my mom always did.">${esc(d.a ?? m.a ?? '')}</textarea></label></div>
<div class="row" style="margin-top:14px"><button class="pri">${m.s ? 'Update my review' : 'Share my review'}</button><span id="revMsg" role="status" class="small"></span></div></form>
<div id="revList" style="margin-top:16px">${v.length ? v.map(r => `<div class="rev"><b>${esc(r.n || 'A KinCook')}${r.me ? ' (you)' : ''}</b> <span class="stars" aria-label="${+r.s} out of 5">${'★'.repeat(Math.min(5, Math.max(1, Math.round(+r.s))))}</span>${r.t ? `<p>${esc(r.t)}</p>` : ''}${r.a ? `<p><b>Added:</b> ${esc(r.a)}</p>` : ''}</div>`).join('') : '<p class="small">No reviews yet. Save us a seat and go first.</p>'}</div></section>`;
};

/* The “Show us yours” photo section. */
const yours = r => {
  const v = pics(r.id),
    f = from('f').filter(x => x.of === r.id);
  return `<section class="card mint" id="yours"><h2>Your turn. Show us yours.</h2><p>Burnt edges welcome. Add a photo or a short video of your ${r.t.toLowerCase().startsWith('jb') ? 'version' : 'version'}, and tell us what your family does differently.</p>${v.length ? `<div class="gal">${v.map(x => `<figure>${media(x)}<figcaption><b>${esc(x.n || 'A KinCook')}</b>${x.c ? `<br>${esc(x.c)}` : ''}${x.me ? `<br><button data-delph="${+x.at}">Remove mine</button>` : ''}</figcaption></figure>`).join('')}</div>` : ''}<form id="phForm" data-id="${r.id}" class="g" style="margin-top:14px"><label>Photo or video<input id="phf" name="file" type="file" accept="image/*,video/mp4,video/quicktime,video/webm" required></label><label>Your name or family name<input id="phn" name="n" maxlength="40" placeholder="The Rivera kitchen"></label><label>What did you change?<input id="phc" name="c" maxlength="160" placeholder="Extra garlic, no regrets"></label><p class="small">Only share photos and videos you took yourself, and keep children’s faces and last names out. Videos can be up to 30 MB.</p><div class="row"><button class="pri">Share it</button><a class="btn" href="#box" data-ver="${r.id}">Write up your own version</a></div><span id="phMsg" role="status" class="small"></span></form>${f.length ? `<h3 style="margin-top:18px">Family versions</h3><ul>${f.map(x => `<li><a href="#family-${famId(x)}">${esc(x.t)}</a> by ${esc(x.n)}</li>`).join('')}</ul>` : ''}</section><section class="card nomc"><h2>Does someone in your family make this best?</h2><p>Mom, Dad, Grandpa, the cousin with the secret ingredient. Nominate them for a day in the best seat at our table.</p><div class="row" style="margin-top:12px"><button class="pri" data-nom="" data-dish="${esc(r.t)}">Nominate them</button></div></section>`;
};
