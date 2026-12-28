/* ============================================================================
   KINCOOKS  |  FAMILY RECIPES
   The form for adding a family recipe, a page for each one, and how they join every category.
   ============================================================================
   In this file:
     famId     A family recipe’s web address.
     famBy     Finds a family recipe by its address.
     famFoods  Every kind of food it belongs to: the main one, then the extras.
     famIn     Family recipes in one category, meal or country.
     hasPic    Does it have a photo?
     famPic    Its photo, or a drawing.
     famPics   Loads database photos as they scroll into view.
     famFiles  The photos picked for the form, up to 10.
     famShots  Small previews of those photos.
     famMore   The rest of a recipe’s photos.
     famStars  A shared recipe’s average rating.
     famRate   The stars you tap to rate a shared recipe.
     famPre    A dish on its way from Culture Night to the form.
     ADD_NO    What to say when a recipe can’t be added.
     VID_NO    What to say when a video can’t be added.
     famNote   The message shown after you add a recipe.
     countryPick  The country menu.
   ============================================================================ */

/* A family recipe’s web address. */
const famId = x => x.rid || 'a' + x.at;

/* Finds a family recipe by its address. */
const famBy = id => from('f').find(x => famId(x) === id || 'a' + x.at === id);

/* Every kind of food it belongs to: the main one, then the extras. */
const famFoods = x => [...new Set([x.k, ...(x.also || [])])].filter(k => FOOD[k]);

/* Family recipes in one category, meal or country, newest first. */
const famIn = ({ food, meal, country: c }) =>
  from('f')
    .filter(
      x =>
        (!food || famFoods(x).includes(food)) &&
        (!meal || (x.m || []).includes(meal)) &&
        (!c ||
          (c[0] === '@'
            ? (x.cs || []).some(y => (WORLD[c.slice(1)] || []).includes(y))
            : (x.cs || []).includes(c)))
    )
    .sort((a, b) => (+b.at || 0) - (+a.at || 0));

/* Does it have a photo? */
const hasPic = x => !!((okId(x.a) && !x.v) || okPic(x.img) || x.hp);

/* Its photo, or a drawing. */
const famPic = (x, c = 'art') =>
  okId(x.a) && !x.v
    ? media(x, c)
    : okPic(x.img)
      ? `<img class="${c}" src="${okPic(x.img)}" loading="lazy" alt="${esc(x.t)}">`
      : `<span class="fph" ${x.hp ? `data-fph="${esc(x.rid)}" data-alt="${esc(x.t)}"` : ''}>${drawn(FOOD[x.k] ? x.k : 'sweets', c)}</span>`;

/* Loads database photos as they scroll into view. */
const seen =
  'IntersectionObserver' in window
    ? new IntersectionObserver(l =>
        l.forEach(async ({ isIntersecting, target: t }) => {
          if (!isIntersecting) return;
          seen.unobserve(t);
          const s = await dbPhoto(t.dataset.fph);
          if (s) t.innerHTML = `<img class="art" src="${s}" alt="${esc(t.dataset.alt)}">`;
        })
      )
    : null;
const famPics = () => seen && $$('[data-fph]').forEach(t => seen.observe(t));

/* The photos picked for the form, up to 10. The first one is the cover. */
const FAM_MAX = 10;
let famFiles = [];

/* Small previews of those photos. */
const famShots = m => {
  const b = $('#fShots');
  if (!b) return;
  b.innerHTML = famFiles
    .map(
      (x, n) =>
        `<li><img src="${x.u}" alt="Photo ${n + 1}"><button type="button" data-fdrop="${n}" aria-label="Take out photo ${n + 1}">×</button>${n ? '' : '<span>Cover</span>'}</li>`
    )
    .join('');
  $('#fCount').textContent = m || (famFiles.length ? `${famFiles.length} of ${FAM_MAX} photos` : '');
};

/* The rest of a recipe’s photos. Tap one to see it big. */
const famMore = async x => {
  const b = $('#fMore');
  if (!b) return;
  const a = (x.imgs || []).map(okPic).filter(Boolean);
  if (!a.length && x.rid && x.pn > 1) a.push(...(await dbMore(x.rid)));
  if (!a.length || !b.isConnected) return;
  b.innerHTML = a
    .slice(0, FAM_MAX - 1)
    .map(
      (s, n) =>
        `<button type="button" data-fbig aria-label="See photo ${n + 2} of ${esc(x.t)} big"><img src="${s}" alt=""></button>`
    )
    .join('');
};

/* A shared recipe’s average rating. Your own copy doesn’t know it, so this asks the shared table’s copy. */
const famStars = x => {
  const y = (x.rid && posted.find(z => z.rid === x.rid)) || x;
  return y.rc ? `★ ${(y.rs / y.rc).toFixed(1)} (${y.rc})` : '';
};

/* The stars you tap to rate a shared recipe. You can’t rate your own. */
const famRate = (x, m = '') => {
  if (!x.rid || !dbOn() || kids) return '';
  const s = x.me ? 0 : +load('rated', {})[x.rid] || 0,
    a = famStars(x);
  return `<section class="card" id="fRate" data-id="${esc(x.rid)}"><h2>${x.me ? 'What cooks think' : 'Did you make it?'}</h2>${a ? `<p class="stars">${a}</p>` : `<p>${x.me ? 'No ratings yet. Share it with someone who’d love it.' : 'Be the first to rate it.'}</p>`}${x.me ? '' : `<fieldset class="rate"><legend>${s ? 'Your rating. Tap to change it' : 'Tap a star to rate it'}</legend>${[1, 2, 3, 4, 5].map(n => `<label class="${n <= s ? 'f' : ''}"><input type="radio" name="fstar" value="${n}" ${n === s ? 'checked' : ''} aria-label="${n} star${n > 1 ? 's' : ''}">${starSvg}</label>`).join('')}</fieldset>`}<p class="small" role="status">${esc(m)}</p></section>`;
};

/* A dish on its way from Culture Night to the form. */
let famPre = null;

/* What to say when a recipe can’t be added. */
const ADD_NO = {
  empty: 'Please fill in the name, the ingredients and the steps.',
  contact: 'Please take out any web links, emails, phone numbers and @names, then try again.',
  spam: 'This reads like an ad, so we can’t add it. If it’s a real recipe, take out anything that isn’t about the food.',
  rude: 'Please take out the rude words, then try again.',
  unsafe: 'Something in here isn’t safe to eat or share, so we can’t add it.',
  ingredients: 'We couldn’t find any food in the ingredients. List what goes in it, one thing on each line.',
  steps: 'We couldn’t find any cooking in the steps. Tell us how to make it, like “mix”, “bake” or “simmer.”',
  title: 'That name doesn’t tell us what the dish is. Try something like “Nana’s Sunday beans.”',
  notfood: 'This doesn’t look like a recipe to us. Add a bit more about the food and how to make it.',
  language: 'Our checker reads English best. Please add the ingredients in English too, then try again.',
  twin: 'This recipe is already on the table. Thank you!',
  big: 'Those photos are too big to send. Take a few out, then try again.'
};

/* What to say when a video can’t be added. */
const VID_NO = {
  link: 'That doesn’t look like a YouTube video link. Copy it from the Share button and try again.',
  notfood:
    'That video doesn’t look like it’s about food, so we can’t add it. Try another one, or leave it out.',
  missing: 'We couldn’t find that video. Make sure it’s public, or leave it out.',
  untitled:
    'We can’t tell what that video is about, so we can’t add it. TikTok doesn’t share that with us. Try a YouTube link, or leave it out.',
  busy: 'We couldn’t check that video right now. Try again in a minute, or leave it out and add your recipe without it.'
};

/* The message shown after you add a recipe. */
let famNote = '';

/* The country menu. */
const countryPick = v =>
  `<select name="c"><option value="">Pick one, if it fits</option>${Object.entries(WORLD)
    .map(
      ([g, c]) =>
        `<optgroup label="${g}">${c.map(x => `<option ${x === v ? 'selected' : ''}>${x}</option>`).join('')}</optgroup>`
    )
    .join('')}</select>`;

/* Tick boxes that look like buttons. */
const pills = (name, list, on = []) =>
  `<div class="pills">${list.map(([k, t]) => `<label data-pk="${k}"><input type="checkbox" name="${name}" value="${k}" ${on.includes(k) ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>`;

/* Names of the places a recipe shows up. */
const famPlaces = x => [
  ...famFoods(x).map(k => [`food-${k}`, FOOD[k][0]]),
  ...(x.m || []).filter(k => MEAL[k]).map(k => [`meal-${k}`, MEAL[k][0]]),
  ...(x.cs || []).filter(cuisine).map(c => [`country-${slug(c)}`, c])
];

/* More pages, added to V from 06-pages.js. */
Object.assign(V, {
  /* ---- The family recipe box and its form (#box) ---- */
  box() {
    const vr = rec(ver),
      a = famIn({});
    setTimeout(() => famFiles.length && famShots());
    return `<div class="w sec"><h1>The family recipe box</h1><p>The stained card in the drawer. The one your uncle won’t write down. Put it here, so it’s never lost and somebody new gets to love it.</p>${a.length ? `<h2 style="margin-top:26px">In the box</h2><div class="cards grid" style="margin-top:14px">${a.map(fam).join('')}</div>` : ''}<div class="g two" style="margin-top:26px;align-items:start"><form class="card g" id="fForm"><h2>Add your recipe</h2>${vr ? `<p class="small">This is your family’s version of <b>${vr.t}</b>.</p>` : ''}<label>What’s it called?<input id="ft" name="t" required minlength="2" maxlength="70" placeholder="Nana’s Sunday beans" value="${vr ? esc('Our ' + vr.t.toLowerCase()) : esc(famPre?.t || '')}"></label><label>Main category<select id="fk" name="k" ${dbOn() ? '' : 'required'}><option value="">${dbOn() ? 'Pick it for me' : 'Choose one'}</option>${Object.entries(
      FOOD
    )
      .map(([k, v]) => `<option value="${k}" ${vr?.f === k ? 'selected' : ''}>${v[0]}</option>`)
      .join('')}</select></label><fieldset><legend>Does it fit anywhere else? Pick up to 5</legend>${pills(
      'also',
      Object.entries(FOOD).map(([k, v]) => [k, v[0]])
    )}</fieldset><fieldset><legend>When do you make it?</legend>${pills(
      'm',
      Object.entries(MEAL).map(([k, v]) => [k, v[0]]),
      vr ? vr.m : []
    )}</fieldset><label>Which country’s table does it belong to?${countryPick(vr?.cs?.[0] || famPre?.c)}</label><p class="small" id="fWhere" role="status"></p><div class="row nw"><label>Your name or family name<input id="fn" name="n" required maxlength="40"></label><label>Serves<input name="sv" maxlength="12" placeholder="6"></label></div><label>Where’s it from?<input id="fw" name="w" maxlength="50" placeholder="Oaxaca, by way of Ohio"></label><label>What goes in it?<textarea id="fi" name="i" rows="6" required maxlength="1500" placeholder="One line for each ingredient. Handfuls and pinches are fine."></textarea></label><label>How do you make it?<textarea id="fs" name="s" rows="6" required maxlength="3000" placeholder="One line for each step"></textarea></label><label>Contains (allergens)<input name="al" maxlength="120" placeholder="Wheat, milk, eggs, nuts"></label><label>What’s the story?<textarea id="fy" name="y" rows="2" maxlength="500" placeholder="Who made it, and when?"></textarea></label><label>Got photos? Add up to ${assets ? 'one' : FAM_MAX}<input id="fp" name="file" type="file" accept="image/*" ${assets ? '' : 'multiple'}></label><ul class="fshots" id="fShots"></ul><p class="small" id="fCount" role="status"></p>${dbOn() ? `<label>Got a video of it? Paste a YouTube link<input id="fv" name="v" inputmode="url" maxlength="300" placeholder="https://www.youtube.com/…" value="${esc(famPre?.v || '')}"></label><p class="small">We send the link to YouTube to get its title, and AI checks that it’s about food before it’s added. TikTok doesn’t let us check, so we can’t take those here.</p>` : ''}<label class="hpot" aria-hidden="true">Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label><label class="row ck"><input type="checkbox" name="ok" required><span>I’m 18 or older. This is my family’s recipe in our own words, the photos are mine, and there are no children’s faces or last names in them. I agree to the <a href="#terms">terms</a> and <a href="#privacy">privacy policy</a>.</span></label><button class="pri">Add it to the table</button><span id="fMsg" role="status" class="small"></span><p class="small">${db || dbOn() ? 'Other cooks will be able to see this recipe. You can take it down from this device any time.' : 'For now, recipes are saved on your own device, and only you can see them.'}</p></form><section class="g" style="align-content:start"><div class="card mint"><h2>Where will it go?</h2><p>${dbOn() ? 'AI reads every recipe first. It keeps out spam and anything that isn’t food, then puts yours in every section where it fits. Other cooks can rate it and save it to their cookbooks.' : 'Straight into the category you choose, plus any others that fit.'} It gets its own page and a recipe card you can print.</p></div>${a.length ? '' : '<div class="card"><h3>The box is empty, for now</h3><p>Every good recipe box starts with one card.</p></div>'}<div class="card"><h2>Does it say “a dollop”?</h2><p>Write it just the way she says it. Your recipe page will show the real amounts too.</p><div class="row" style="margin-top:12px"><a class="btn" href="#words">Grandma’s words</a><button class="man" data-share="app">Invite your family</button></div></div></section></div></div>`;
  },

  /* ---- One family recipe (#family) ---- */
  family(id) {
    const x = famBy(id);
    if (!x) return V.box();
    const li = String(x.i || '')
        .split('\n')
        .map(l => l.trim())
        .filter(Boolean),
      st = String(x.s || '')
        .split('\n')
        .map(l => l.trim())
        .filter(Boolean),
      old = rec(x.of);
    const note = famNote;
    famNote = '';
    setTimeout(() => famMore(x));
    return `<div class="w sec">${crumbs('box', 'The family recipe box')}${note ? `<p class="card mint" role="status" style="margin-top:14px"><b>${esc(note)}</b></p>` : ''}<div class="rec" style="margin-top:14px"><div class="g"><div><div id="fBig">${x.v && okId(x.a) ? media(x, 'art') : famPic(x)}</div><div class="fmore" id="fMore"></div>${vidBox({ v: x.vid }, x.t)}</div><div><h1>${esc(x.t)}</h1><p class="small">${esc(['From ' + (x.n || 'a KinCook'), x.w, x.sv && 'Serves ' + x.sv].filter(Boolean).join(' · '))}</p>${x.y ? `<p style="margin-top:10px">${esc(x.y)}</p>` : ''}${old ? `<p class="small" style="margin-top:8px">Their version of <a href="#recipe-${old.id}">${old.t}</a>.</p>` : ''}<p class="small" style="margin-top:10px">Find it in: ${famPlaces(
      x
    )
      .map(([h, t]) => `<a href="#${h}">${t}</a>`)
      .join(
        ', '
      )}</p><div class="row" style="margin-top:14px"><button class="man" data-p="grabbox" data-v="${+x.at}">Save to my cookbook</button>${famStars(x) ? `<span class="stars">${famStars(x)}</span>` : ''}${x.me ? `<button data-delf="${+x.at}">Remove mine</button>` : ''}</div></div>${cardBox('f:' + famId(x))}</div><div class="g"><section class="card"><h2>What you’ll need</h2><ul class="ing">${li
      .map(l => {
        const r = rough(l),
          vague = wordIn(l)?.w[5];
        return `<li><b>${r.v === l ? '' : esc(r.v || '')}${r.g ? `<br><span class="small">${r.g} g</span>` : ''}</b><span>${esc(l)}${vague && vague !== 'r' ? '<br><span class="small">Our best guess at the real amount.</span>' : ''}</span></li>`;
      })
      .join(
        ''
      )}</ul>${x.al ? `<p class="small" style="margin-top:10px"><b>Contains:</b> ${esc(x.al)}. Always check your labels.</p>` : '<p class="small" style="margin-top:10px">The cook didn’t list allergens. Check every ingredient yourself.</p>'}</section><section class="card"><h2>Here’s how</h2><ol class="steps">${st.map(l => `<li><div>${esc(inText(l.replace(/^\d+[.)]\s*/, '')))}</div></li>`).join('')}</ol></section>${famRate(x)}<p class="small">A home cook shared this one, and we haven’t tested it. Cook meat, poultry, fish and eggs all the way through. ${x.me ? '' : ext(CONTACT, 'Report a problem with this recipe')}</p></div></div>${versions(x)}</div>`;
  }
});

/* The form’s category boxes: hides the main one from the extras, and says where the recipe will go. */
const famWhere = f => {
  const k = f.k.value;
  $$('[name=also]', f).forEach(b => {
    b.closest('label').hidden = b.value === k;
    if (b.value === k) b.checked = false;
  });
  const on = $$('[name=also]:checked', f);
  $$('[name=also]', f).forEach(b => (b.disabled = !b.checked && on.length >= 5));
  const w = [
    ...(FOOD[k] ? [FOOD[k][0]] : []),
    ...on.map(b => FOOD[b.value][0]),
    ...$$('[name=m]:checked', f).map(b => MEAL[b.value][0]),
    ...(f.c.value ? [f.c.value] : [])
  ];
  $('#fWhere').textContent = w.length
    ? `It will show up in: ${w.join(', ')}.${dbOn() ? ' AI adds any others that fit.' : ''}`
    : '';
};
document.addEventListener('change', e => {
  const f = e.target.closest?.('#fForm');
  if (f) famWhere(f);
  if (e.target.id === 'fp' && !assets) {
    const a = [...e.target.files].filter(x => x.type.startsWith('image/')),
      room = FAM_MAX - famFiles.length;
    famFiles.push(...a.slice(0, room).map(x => ({ f: x, u: URL.createObjectURL(x) })));
    e.target.value = '';
    famShots(
      a.length > room
        ? `${FAM_MAX} photos is the most a recipe can have, so we kept the first ${FAM_MAX}.`
        : ''
    );
  }
});

/* Taking a photo out of the form, and seeing one big on a recipe’s page. */
document.addEventListener('click', e => {
  const d = e.target.closest('[data-fdrop]'),
    g = e.target.closest('[data-fbig]');
  if (d) {
    famFiles.splice(+d.dataset.fdrop, 1).forEach(x => URL.revokeObjectURL(x.u));
    famShots();
    $('#fp')?.focus();
  } else if (g) {
    const a = $('#fBig img'),
      b = $('img', g);
    if (a) [a.src, b.src] = [b.src, a.src];
  }
});

/* Rating a shared recipe. */
document.addEventListener('change', async e => {
  if (e.target.name !== 'fstar' || kids) return;
  const b = e.target.closest('#fRate'),
    x = famBy(b.dataset.id),
    n = +e.target.value;
  if (!x) return;
  $$('.rate label', b).forEach((l, i) => l.classList.toggle('f', i < n));
  $$('input', b).forEach(i => (i.disabled = true));
  let m = 'Thank you! Your rating is in.';
  try {
    await dbRate(x, n);
  } catch (z) {
    m = /[.]$/.test(z?.message) ? z.message : 'We couldn’t save that. Try again in a minute.';
  }
  b.outerHTML = famRate(famBy(b.dataset.id) || x, m);
  $(`#fRate input[value="${n}"]`)?.focus();
});

/* Adding a family recipe. */
document.addEventListener('submit', async e => {
  const f = e.target;
  if (f.id !== 'fForm') return;
  e.preventDefault();
  if (kids) return;
  const d = new FormData(f),
    v = Object.fromEntries(d),
    m = $('#fMsg'),
    b = $('button.pri', f);
  if (v.website) return;
  b.disabled = true;
  m.textContent = 'Saving…';
  const x = {
    k: FOOD[v.k] ? v.k : dbOn() ? '' : 'mains',
    also: d
      .getAll('also')
      .filter(k => FOOD[k] && k !== v.k)
      .slice(0, 5),
    m: d.getAll('m').filter(k => MEAL[k]),
    cs: cuisine(v.c) ? [v.c] : [],
    ...(ver ? { of: ver } : {}),
    t: clip(v.t, 70),
    n: clip(v.n, 40),
    w: clip(v.w, 50),
    sv: clip(v.sv, 12),
    i: clip(v.i, 1500),
    s: clip(v.s, 3000),
    al: clip(v.al, 120),
    y: clip(v.y, 500),
    ok: TERMS_DATE,
    at: Date.now()
  };
  try {
    if (assets && v.file?.size) Object.assign(x, await send(v.file));
    else if (!assets && famFiles.length) {
      const a = [];
      for (const [n, y] of famFiles.slice(0, FAM_MAX).entries()) {
        m.textContent = `Getting photo ${n + 1} of ${famFiles.length} ready…`;
        a.push(await pack2(y.f, n ? 900 : 1000, n ? 110000 : 240000));
      }
      x.img = a[0];
      if (a[1]) x.imgs = a.slice(1);
      x.pn = a.length;
    }
  } catch (z) {
    b.disabled = false;
    m.textContent = z?.message || 'We couldn’t read one of those photos. Take it out, or try another one.';
    return;
  }
  /* A video has to be about food. Our server checks, and the database won’t take one it hasn’t checked. */
  if (dbOn() && v.v?.trim()) {
    let r;
    m.textContent = 'Checking your video…';
    try {
      r = vidOf(v.v) ? await dbVideo(vidOf(v.v).u) : { reason: 'link' };
    } catch {
      r = { reason: 'busy' };
    }
    if (!r.ok) {
      b.disabled = false;
      m.textContent = VID_NO[r.reason] || VID_NO.busy;
      return;
    }
    x.vid = r.url;
  }
  let note = '';
  if (dbOn()) {
    m.textContent = 'AI is reading your recipe and finding the right sections…';
    try {
      const r = await dbSend(x);
      if (r.no && r.no !== 'busy') {
        b.disabled = false;
        m.textContent = ADD_NO[r.no] || r.message || 'We couldn’t add that. Check your recipe and try again.';
        return;
      }
      if (r.no) throw new Error();
      Object.assign(x, { k: r.to.category, also: r.to.also, m: r.to.meals, cs: r.to.countries });
      Object.assign(x, { rid: r.rid, key: r.key });
      /* The database has the extra photos now, so this device doesn’t need its own copies. */
      if (x.imgs) dbMores[r.rid] = Promise.resolve(x.imgs);
      delete x.imgs;
      note = r.live
        ? `It’s on the table! Everyone can see it, rate it and save it. We put it in: ${famPlaces(x)
            .map(y => y[1])
            .join(', ')}.`
        : 'Thank you! It’s saved here, and everyone will see it once we’ve had a quick look.';
    } catch {
      x.k = x.k || 'mains';
      note = 'It’s saved on this device. We couldn’t reach the shared table, so nobody else can see it yet.';
    }
  }
  const before = mine.f || [];
  mine.f = [...before, x].slice(db ? -12 : -80);
  const ok = await pushMine();
  if (!db && !load('mine', {}).f?.some(y => y.at === x.at)) {
    /* This browser’s storage is full, so try again with one photo, then with none. */
    delete x.imgs;
    save('mine', mine);
    if (!load('mine', {}).f?.some(y => y.at === x.at)) {
      delete x.img;
      save('mine', mine);
    }
    if (!load('mine', {}).f?.some(y => y.at === x.at)) {
      mine.f = before;
      save('mine', mine);
      b.disabled = false;
      m.textContent = 'This device is out of room for more recipes. Remove an old one, then try again.';
      return;
    }
    note = note || 'It’s saved on this device, but storage is full, so we had to leave photos out.';
  }
  famFiles.forEach(y => URL.revokeObjectURL(y.u));
  famFiles = [];
  ver = '';
  famPre = null;
  famNote = note || (ok ? 'It’s on the table for everyone. Thank you!' : 'Added! It’s saved on this device.');
  document.activeElement?.blur();
  location.hash = 'family-' + famId(x);
});

/* Taking down your own recipe. */
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-delf]');
  if (!b || kids) return;
  if (!b.dataset.sure) {
    b.dataset.sure = 1;
    b.textContent = 'Tap again to remove it';
    return;
  }
  const x = (mine.f || []).find(y => String(y.at) === b.dataset.delf);
  if (!x) return;
  if (x.rid && x.key && dbOn()) {
    b.disabled = true;
    try {
      await dbDrop(x);
      posted = posted.filter(y => y.rid !== x.rid);
    } catch {
      b.disabled = false;
      delete b.dataset.sure;
      b.textContent = 'We couldn’t reach the database. Try again';
      return;
    }
  }
  if (x.a && assets) assets.delete(x.a).catch(() => {});
  mine.f = mine.f.filter(y => y !== x);
  pushMine();
  location.hash = 'box';
});
