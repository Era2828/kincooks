/* ============================================================================
   KINCOOKS  |  MANAGE KIDS (#managekids)
   Where a parent changes a kid’s nickname, age group, cooking level and food preferences, and decides how much
   they can do on their own. It opens with the grown-up PIN, and Kids Mode can’t reach it.
   ============================================================================
   In this file:
     KLEVELS   Cooking levels for kids: [name, hint].
     FREES     What a parent can allow: [key, name, what it does, youngest age, on or off to start].
     realAge   A kid’s age from their age group.
     can       Is this kid allowed to do this? Every Kids Mode check goes through here.
     KSKIP     Foods a kid can’t eat. The names match DIET in 30a-diets.js.
     kidSafe   Is this recipe free of the foods they skip?
     kidPicks  Recipes for this kid, best match first.
     mkOpen    Has the grown-up typed the PIN on this visit?

   THE RULE: a parent can always allow less than these ages, and never more. Heat and blades under 13, public
   posting, accounts and buying are never on the list. Everything here stays on the family’s device.
   ============================================================================ */

/* Cooking levels for kids. */
const KLEVELS = [
  ['Just starting', 'Washing, stirring and tasting.'],
  ['Kitchen helper', 'Follows a short recipe with you.'],
  ['Handy cook', 'Knows the basics and needs fewer reminders.'],
  ['Junior chef', 'Ready to lead a whole dish, with you nearby.']
];

/* What a parent can allow. */
const FREES = [
  ['games', 'Play the games', 'The guessing game and “What additions go good with…”', 5, 1],
  ['write', 'Write their own recipes', 'Saved in their own cookbook. Nobody else sees them.', 5, 1],
  ['circ', 'See recipes from my family circles', 'Only recipes people in your circles have shared.', 5, 0],
  ['plan', 'Give themselves a job', 'They can add their own tasks and cooking projects. You still check them off.', 8, 0],
  ['groc', 'Add to our shopping list', 'Ingredients they pick go on your Shopping List.', 8, 0],
  ['all', 'Browse every recipe', 'The whole collection, without the dishes made with alcohol. Hot and sharp steps are still marked.', 11, 0],
  ['done', 'Finish jobs without my check', 'A job counts as done as soon as they say so.', 11, 0],
  ['hot', 'Hot and sharp jobs, with you beside them', 'Turn this off and those steps stay with you, the same as for younger kids.', 13, 1],
  ['links', 'Open links to other sites without the PIN', 'Like another cook’s version of a recipe. Those sites aren’t made for kids.', 13, 0],
  ['send', 'Send recipes to our circles without the PIN', 'Only to the private circles you’ve joined.', 13, 0]
];

/* A kid’s age from their age group. We never ask for a birthday. */
const realAge = k => ({ '5-7': 5, '8-10': 8, '11-12': 11, '13+': 13 })[k?.a] || 5;

/* Is this kid allowed to do this? Too young always means no, whatever was saved. */
const can = (key, k = kid()) => {
  const f = FREES.find(x => x[0] === key);
  return !!(k && f && realAge(k) >= f[3] && (k.fr?.[key] ?? (key === 'circ' ? kp.share : f[4])));
};

/* Foods a kid can’t eat or doesn’t eat. */
const KSKIP = ['gluten', 'dairy', 'egg', 'treenut', 'peanut', 'soy', 'fish', 'shellfish', 'sesame', 'pork', 'beef', 'veg'];

/* Is this recipe free of the foods they skip? It looks at every ingredient we know of. */
const kidSafe = (r, k) => {
  const no = new Set((k.skip || []).filter(x => DIET[x]).flatMap(x => DIET[x][1].split(' ')));
  if (!no.size) return true;
  const t = r.t.replace(/&amp;/g, '&'),
    has = n => [...(HAS[n.replace('!', '')] || ['?'])];
  return (
    ![...(USUAL[t] || []).flat(), ...inside(r)].some(n => has(n).some(x => no.has(x))) &&
    !cardTags(r).some(x => no.has(x))
  );
};

/* Recipes for this kid, best match first: their level, then the foods and places they like. */
const kidPicks = k => {
  const fit = LEVELS[Math.min(3, k.lv || 0)][2],
    every = can('all', k),
    score = r =>
      fit[hard(r) - 1] +
      ((k.like || []).includes(r.f) ? 3 : 0) +
      ((k.from || []).some(g => (WORLD[g] || []).some(c => (r.cs || []).includes(c))) ? 2 : 0) +
      (r.ing ? 2 : 0);
  return R.filter(r => (r.ing || (every && cardFor(r))) && !cardTags(r).includes('alcohol') && kidSafe(r, k))
    .map((r, i) => [score(r), i, r])
    .sort((a, b) => b[0] - a[0] || a[1] - b[1])
    .map(x => x[2]);
};

/* Has the grown-up typed the PIN on this visit? Kids Mode resets it. */
let mkOpen = 0,
  mkSay = '';

/* Checkboxes that look like pills. */
const mkPills = (name, list, on) =>
  `<div class="pills">${list.map(([v, t]) => `<label><input type="checkbox" name="${name}" value="${esc(v)}" ${(on || []).includes(v) ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>`;

/* One thing a parent can allow. */
const mkFree = (k, [key, n, d, min]) => {
  const ok = realAge(k) >= min;
  return `<label class="row ck mkf${ok ? '' : ' off'}"><input type="checkbox" name="fr" value="${key}" data-min="${min}" ${can(key, k) ? 'checked' : ''} ${ok ? '' : 'disabled'}><span><b>${n}</b><br><span class="small">${d}<span class="mkage"${ok ? ' hidden' : ''}> Opens at ${min === 13 ? '13' : min}.</span></span></span></label>`;
};

Object.assign(V, {
  /* ---- Manage kids (#managekids) ---- */
  managekids() {
    if (!kp.list.length) return V.linkkid();
    const top = `<div class="w sec">${crumbs('kitchen', 'My Cookbook')}<h1 style="margin-top:12px">Manage Kids</h1>`;
    if (kp.pin && !mkOpen)
      return `${top}<div class="card mint g" style="margin-top:22px;max-width:640px"><h2>Grown-ups only</h2><p>Type your PIN to change your kids’ profiles and what they can do.</p><button class="pri" data-mk="open" style="justify-self:start">Type my PIN</button></div></div>`;
    if (!kp.list.some(k => k.id === jkid)) jkid = kp.list[0].id;
    const k = kp.list.find(x => x.id === jkid),
      n = esc(k.n),
      age = AGES.find(a => a[0] === k.a)?.[1] || '',
      old = Date.now() - (k.ck || k.ok || Date.now()) > 365 * 864e5 && k.a !== '13+',
      say = mkSay;
    mkSay = '';
    const picks = kidPicks(k).slice(0, 4);
    return `${top}<p>Change their profile, and give them more room as they grow. You decide when they’re ready.</p>
<div class="chips ttabs" style="margin-top:16px" role="group" aria-label="Choose a kid">${kp.list.map(x => `<button data-mk="pick" data-v="${x.id}" aria-pressed="${x.id === jkid}">${esc(x.n)}</button>`).join('')}<a href="#linkkid">Link Another Kid</a></div>
${say ? `<p role="status" class="mksay"><b>${esc(say)}</b></p>` : ''}${old ? `<div class="card mint" style="margin:16px 0"><p><b>It’s been a year.</b> Is ${n} still ${age}? Change the age group below if they’ve moved up, and see what’s new for them.</p></div>` : ''}
<form class="g" data-mkf="save" data-v="${k.id}" style="margin-top:18px">
<div class="g two" style="align-items:start"><section class="card g"><h2>About ${n}</h2><label>Nickname<input name="n" required maxlength="16" autocomplete="off" value="${n}"></label><p class="small">Just a nickname, please. No last names.</p><fieldset><legend>Age group</legend><div class="ages">${AGES.filter(a => a[0] !== '0')
      .map(([v, t]) => `<label><input type="radio" name="a" value="${v}" ${k.a === v ? 'checked' : ''} required><span>${t}</span></label>`)
      .join('')}</div></fieldset><p class="small">Please keep this true to their age. It decides which jobs are safe for them.</p><label class="row ck"><input type="checkbox" name="big" ${k.big ? 'checked' : ''}> Bigger words and buttons in Kids Mode</label></section>
<section class="card g"><h2>Cooking level</h2><p>Their recipes line up with the best fit first.</p><div class="g mklv" style="gap:10px">${KLEVELS.map(([t, d], i) => `<label class="row ck"><input type="radio" name="lv" value="${i}" ${(k.lv || 0) === i ? 'checked' : ''}><span><b>${t}</b><br><span class="small">${d}</span></span></label>`).join('')}</div></section></div>
<section class="card g"><h2>What they like</h2><fieldset><legend>Favorite foods</legend>${mkPills('like', Object.entries(FOOD).map(([v, x]) => [v, x[0]]), k.like)}</fieldset><fieldset><legend>Cooking they’d love to explore</legend>${mkPills('from', Object.entries(WORLD).filter(([, c]) => c.some(x => inC(x).length)).map(([g]) => [g, g]), k.from)}</fieldset></section>
<section class="card g"><h2>Foods they skip</h2><p>We leave recipes with these out of ${n}’s Pick a recipe page. Recipes you share with them and links you open aren’t checked.</p>${mkPills('skip', KSKIP.map(x => [x, x === 'treenut' ? 'Tree nut-free' : DIET[x][0]]), k.skip)}<p class="small"><b>For an allergy, this is a help and not a guarantee.</b> Check every ingredient and label yourself, every time. This stays on your device and is never sent to us.</p></section>
<section class="card g"><h2>What ${n} can do</h2><p>Turn things on when they’re ready, and off any time. Some open up with age.</p><div class="mkfs">${FREES.map(f => mkFree(k, f)).join('')}</div><div class="card mint"><h3>What never changes</h3>${bul(['Under 13, heat, sharp blades, machines, raw meat and glass stay with a grown-up', 'Nobody under 18 can post publicly, make their own account or buy anything in Kids Mode', 'Leaving Kids Mode always takes your PIN'])}<p class="small" style="margin-top:8px">Stay in the kitchen while they cook, at every age. <a href="#safety">How KinCooks keeps kids safe</a></p></div></section>
<div class="row"><button class="pri">Save ${n}’s profile</button><a class="btn" href="#mykids" data-j="pick" data-v="${k.id}">Give ${n} a job</a></div><p role="status" id="mkMsg" style="font-weight:700"></p></form>
${picks.length ? `<section style="margin-top:36px"><h2>Good next recipes for ${n}</h2><p style="margin-bottom:16px">Picked from their level, likes and the foods they skip.</p><div class="cards grid four">${picks.map(card).join('')}</div></section>` : `<p style="margin-top:30px">Nothing fits every food ${n} skips yet. ${realAge(k) >= 11 ? 'Turn on “Browse every recipe” to give them more.' : 'Write or share a recipe that works for them, and it will show up in their cookbook.'}</p>`}
<div class="g two" style="margin-top:36px;align-items:start"><form class="card g" data-mkf="pin"><h2>${kp.pin ? 'Change my PIN' : 'Set a PIN'}</h2><p>One PIN locks Kids Mode and this page for all your kids.</p><div class="row nw"><label>New PIN<input name="p1" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autocomplete="off"></label><label>Type it again<input name="p2" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autocomplete="off"></label></div><button>Save the PIN</button><p class="small" role="status" id="mkPin"></p></form>
<section class="card g"><h2>When ${n} is older</h2><p>At 18 they can stay linked to you or take their whole cookbook into their own account. <a href="#mykids" data-j="pick" data-v="${k.id}">Plan for that in My Kids</a>.</p><h3>Remove this profile</h3><p class="small">This erases ${n}’s cookbook, badges, jobs and settings from this device. It can’t be undone.</p><button data-p="delkid" data-v="${k.id}" style="justify-self:start">Remove ${n}</button></section></div></div>`;
  }
});

/* Taps on the page. */
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-mk]');
  if (!b || kids) return;
  if (b.dataset.mk === 'pick') {
    jkid = b.dataset.v;
    go(1);
  } else if (b.dataset.mk === 'open') {
    if (await askPin('Type your PIN to manage your kids’ profiles.')) {
      D2().close();
      mkOpen = 1;
      go(1);
    }
  }
});

/* When the age group changes, the switches open or lock right away. */
document.addEventListener('change', e => {
  const f = e.target.closest?.('form[data-mkf=save]');
  if (!f || e.target.name !== 'a') return;
  const age = realAge({ a: e.target.value });
  $$('[name=fr]', f).forEach(x => {
    const min = +x.dataset.min,
      no = age < min;
    if (no) x.checked = false;
    else if (x.disabled && x.value === 'hot') x.checked = true;
    x.disabled = no;
    x.closest('label').classList.toggle('off', no);
    $('.mkage', x.closest('label')).hidden = !no;
  });
});

/* Saving. */
document.addEventListener('submit', async e => {
  const f = e.target,
    w = f.dataset?.mkf;
  if (!w) return;
  e.preventDefault();
  if (kids || (kp.pin && !mkOpen)) return;
  const d = new FormData(f);
  if (w === 'pin') {
    if (d.get('p1') !== d.get('p2')) {
      $('#mkPin').textContent = 'Those PINs don’t match.';
      return;
    }
    if (!kp.pin) {
      if (!(await askGrown('Before you set a PIN, let’s make sure a grown-up is holding the screen.'))) return;
      D2().close();
    }
    await setPin(d.get('p1'));
    keepKp();
    mkOpen = 1;
    mkSay = 'Your PIN is saved.';
    document.activeElement?.blur();
    go(1);
    return;
  }
  const k = kp.list.find(x => x.id === f.dataset.v),
    n = clip(d.get('n'), 16),
    a = d.get('a');
  if (!k || !n || !AGES.some(x => x[0] === a && x[0] !== '0')) return;
  const fr = {},
    on = d.getAll('fr');
  for (const [key, , , min] of FREES) if (realAge({ a }) >= min) fr[key] = on.includes(key) ? 1 : 0;
  const more = on.some(x => !can(x, k)) || realAge({ a }) > realAge(k);
  /* Without a PIN, giving more room takes a grown-up check. */
  if (more && !kp.pin) {
    if (!(await askGrown('Before you give them more room, let’s make sure a grown-up is holding the screen.'))) return;
    D2().close();
  }
  Object.assign(k, {
    n,
    a,
    fr,
    lv: Math.max(0, Math.min(3, +d.get('lv') || 0)),
    like: d.getAll('like').filter(x => FOOD[x]),
    from: d.getAll('from').filter(x => WORLD[x]),
    skip: d.getAll('skip').filter(x => KSKIP.includes(x)),
    big: d.get('big') ? 1 : 0,
    ck: Date.now()
  });
  keepKp();
  mkSay = `${n}’s profile is saved.`;
  document.activeElement?.blur();
  go(1);
  scrollTo(0, 0);
});
