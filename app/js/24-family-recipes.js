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
    return `<div class="w sec"><h1>The family recipe box</h1><p>The stained card in the drawer. The one your uncle won’t write down. Put it here, so it’s never lost and somebody new gets to love it.</p>${a.length ? `<h2 style="margin-top:26px">In the box</h2><div class="cards grid" style="margin-top:14px">${a.map(fam).join('')}</div>` : ''}<div class="g two" style="margin-top:26px;align-items:start"><form class="card g" id="fForm"><h2>Add your recipe</h2>${vr ? `<p class="small">This is your family’s version of <b>${vr.t}</b>.</p>` : ''}<label>What’s it called?<input id="ft" name="t" required minlength="2" maxlength="70" placeholder="Nana’s Sunday beans" value="${vr ? esc('Our ' + vr.t.toLowerCase()) : ''}"></label><label>Main category<select id="fk" name="k" required><option value="">Choose one</option>${Object.entries(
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
    )}</fieldset><label>Which country’s table does it belong to?${countryPick(vr?.cs?.[0])}</label><p class="small" id="fWhere" role="status"></p><div class="row nw"><label>Your name or family name<input id="fn" name="n" required maxlength="40"></label><label>Serves<input name="sv" maxlength="12" placeholder="6"></label></div><label>Where’s it from?<input id="fw" name="w" maxlength="50" placeholder="Oaxaca, by way of Ohio"></label><label>What goes in it?<textarea id="fi" name="i" rows="6" required maxlength="1500" placeholder="One line for each ingredient. Handfuls and pinches are fine."></textarea></label><label>How do you make it?<textarea id="fs" name="s" rows="6" required maxlength="3000" placeholder="One line for each step"></textarea></label><label>Contains (allergens)<input name="al" maxlength="120" placeholder="Wheat, milk, eggs, nuts"></label><label>What’s the story?<textarea id="fy" name="y" rows="2" maxlength="500" placeholder="Who made it, and when?"></textarea></label><label>Got a photo?<input id="fp" name="file" type="file" accept="image/*"></label><label class="hpot" aria-hidden="true">Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label><label class="row ck"><input type="checkbox" name="ok" required> I’m 18 or older. This is my family’s recipe in our own words, the photo is mine, and there are no children’s faces or last names in it. I agree to the <a href="#terms">terms</a> and <a href="#privacy">privacy policy</a>.</label><button class="pri">Add it to the table</button><span id="fMsg" role="status" class="small"></span><p class="small">${db || dbOn() ? 'Other cooks will be able to see this recipe. You can take it down from this device any time.' : 'For now, recipes are saved on your own device, and only you can see them.'}</p></form><section class="g" style="align-content:start"><div class="card mint"><h2>Where will it go?</h2><p>Straight into the category you choose, plus any others that fit. It gets its own page and a recipe card you can print.</p></div>${a.length ? '' : '<div class="card"><h3>The box is empty, for now</h3><p>Every good recipe box starts with one card.</p></div>'}<div class="card"><h2>Does it say “a dollop”?</h2><p>Write it just the way she says it. Your recipe page will show the real amounts too.</p><div class="row" style="margin-top:12px"><a class="btn" href="#words">Grandma’s words</a><button class="man" data-share="app">Invite your family</button></div></div></section></div></div>`;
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
    return `<div class="w sec">${crumbs('box', 'The family recipe box')}${note ? `<p class="card mint" role="status" style="margin-top:14px"><b>${esc(note)}</b></p>` : ''}<div class="rec" style="margin-top:14px"><div class="g"><div>${x.v && okId(x.a) ? media(x, 'art') : famPic(x)}</div><div><h1>${esc(x.t)}</h1><p class="small">${esc(['From ' + (x.n || 'a KinCook'), x.w, x.sv && 'Serves ' + x.sv].filter(Boolean).join(' · '))}</p>${x.y ? `<p style="margin-top:10px">${esc(x.y)}</p>` : ''}${old ? `<p class="small" style="margin-top:8px">Their version of <a href="#recipe-${old.id}">${old.t}</a>.</p>` : ''}<p class="small" style="margin-top:10px">Find it in: ${famPlaces(
      x
    )
      .map(([h, t]) => `<a href="#${h}">${t}</a>`)
      .join(
        ', '
      )}</p><div class="row" style="margin-top:14px"><button class="man" data-p="grabbox" data-v="${+x.at}">Save to my cookbook</button>${x.me ? `<button data-delf="${+x.at}">Remove mine</button>` : ''}</div></div>${cardBox('f:' + famId(x))}</div><div class="g"><section class="card"><h2>What you’ll need</h2><ul class="ing">${li
      .map(l => {
        const r = rough(l),
          vague = wordIn(l)?.w[5];
        return `<li><b>${r.v === l ? '' : esc(r.v || '')}${r.g ? `<br><span class="small">${r.g} g</span>` : ''}</b><span>${esc(l)}${vague && vague !== 'r' ? '<br><span class="small">Our best guess at the real amount.</span>' : ''}</span></li>`;
      })
      .join(
        ''
      )}</ul>${x.al ? `<p class="small" style="margin-top:10px"><b>Contains:</b> ${esc(x.al)}. Always check your labels.</p>` : '<p class="small" style="margin-top:10px">The cook didn’t list allergens. Check every ingredient yourself.</p>'}</section><section class="card"><h2>Here’s how</h2><ol class="steps">${st.map(l => `<li><div>${esc(inText(l.replace(/^\d+[.)]\s*/, '')))}</div></li>`).join('')}</ol></section><p class="small">A home cook shared this one, and we haven’t tested it. Cook meat, poultry, fish and eggs all the way through. ${x.me ? '' : ext(CONTACT, 'Report a problem with this recipe')}</p></div></div></div>`;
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
  $('#fWhere').textContent = w.length ? `It will show up in: ${w.join(', ')}.` : '';
};
document.addEventListener('change', e => {
  const f = e.target.closest?.('#fForm');
  if (f) famWhere(f);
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
    k: FOOD[v.k] ? v.k : 'mains',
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
    if (v.file?.size)
      Object.assign(x, assets ? await send(v.file) : { img: await pack2(v.file, 1000, 240000) });
  } catch (z) {
    b.disabled = false;
    m.textContent = z?.message || 'We couldn’t read that photo. Try another one, or leave it out.';
    return;
  }
  /* Web links are how spam gets in, so the shared table turns them away. */
  if (
    dbOn() &&
    /https?:|www\.|\.(com|net|org|ru|info|xyz|shop)\b|<[a-z/]/i.test(
      [x.t, x.n, x.w, x.sv, x.i, x.s, x.y, x.al].join(' ')
    )
  ) {
    b.disabled = false;
    m.textContent = 'Please take out any web links, then try again.';
    return;
  }
  let note = '';
  if (dbOn()) {
    try {
      const r = await dbSend(x);
      Object.assign(x, { rid: r.rid, key: r.key });
      note = r.live
        ? 'It’s on the table! Everyone can see your recipe now.'
        : 'Thank you! It’s saved here, and everyone will see it once we’ve had a quick look.';
    } catch {
      note = 'It’s saved on this device. We couldn’t reach the shared table, so nobody else can see it yet.';
    }
  }
  const before = mine.f || [];
  mine.f = [...before, x].slice(db ? -12 : -80);
  const ok = await pushMine();
  if (!db && !load('mine', {}).f?.some(y => y.at === x.at)) {
    /* This browser’s storage is full, so try again without the photo. */
    delete x.img;
    save('mine', mine);
    if (!load('mine', {}).f?.some(y => y.at === x.at)) {
      mine.f = before;
      save('mine', mine);
      b.disabled = false;
      m.textContent = 'This device is out of room for more recipes. Remove an old one, then try again.';
      return;
    }
    note = note || 'It’s saved on this device, without the photo, because storage is full.';
  }
  ver = '';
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
