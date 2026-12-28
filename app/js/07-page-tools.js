/* ============================================================================
   KINCOOKS  |  PAGE TOOLS
   Runs after a page draws: search and filter, the handful calculator, job lists and kitchen timers.
   ============================================================================
   In this file:
     list    Applies the search and filters, then draws the recipe grid.
     cols    How many columns the grid has.
     fill    Fills empty spots at the end of a grid.
     rz      Waits for resizing to finish.
     calc    Her Handful: turns handfuls into grams for any crowd.
     guess   The kids’ weight guessing game.
     same    Dumpling night: how many to make.
     jobs    Draws the job list.
     assign  Shares out the jobs. Kids get the safe ones.
     start   Works out when to start cooking.
     left    Seconds left on a timer.
     drawT   Draws the timers.
     ac      The browser’s sound system.
     beep    The alarm sound.
     addT    Starts a timer.
     tick    Runs twice a second to update the timers.
   ============================================================================ */

/* Applies the search and filters, then draws the recipe grid. */
function list() {
  const q = ($('#q')?.value || '').toLowerCase().trim(),
    ws = q.split(/\s+/).filter(Boolean),
    c = flt.country,
    hit = t =>
      ws.every(
        w =>
          t.toLowerCase().includes(w) ||
          (w.length > 3 && w.endsWith('s') && t.toLowerCase().includes(w.slice(0, -1)))
      );
  const a =
    flt.only === 'family'
      ? []
      : R.filter(
          r =>
            (!flt.meal || r.m.includes(flt.meal)) &&
            (!flt.food || r.f === flt.food) &&
            (flt.only !== 'cooks' || r.who) &&
            (flt.only !== 'photo' || r.b || P[r.p] || pics(r.id).some(x => !x.v)) &&
            (!c ||
              (c[0] === '@' ? r.cs.some(x => (WORLD[c.slice(1)] || []).includes(x)) : r.cs.includes(c))) &&
            hit(
              [
                r.t,
                r.w,
                r.by || 'KinCooks',
                r.d,
                r.h,
                ...r.cs,
                ...r.cs.map(cuisine),
                FOOD[r.f][0],
                ...r.m
              ].join(' ')
            )
        ).sort((x, y) => (y.b ? 1 : 0) - (x.b ? 1 : 0) || (P[y.p] ? 1 : 0) - (P[x.p] ? 1 : 0));
  const fm =
    flt.only === 'cooks'
      ? []
      : famIn({ food: flt.food, meal: flt.meal, country: c }).filter(
          x =>
            (flt.only !== 'photo' || hasPic(x)) &&
            hit(
              [x.t, x.n, x.w, x.y, 'family', ...famFoods(x).map(k => FOOD[k][0]), ...(x.m || []), ...(x.cs || [])].join(' ')
            )
        );
  const n = a.length + fm.length;
  $('#cnt').textContent = n + (n === 1 ? ' recipe' : ' recipes');
  const all2 = [...fm.map(fam), ...a.map(card)],
    co = cols($('#list')) || 1;
  let cut = Math.min(shown, all2.length);
  if (cut < all2.length) cut -= cut % co;
  $('#list').innerHTML =
    all2.slice(0, cut).join('') ||
    '<p>Nothing like that yet. Try another word, or be the one who adds it.</p>';
  $('#more').hidden = cut >= all2.length;
  famPics();
  fill();
}

/* How many columns the grid has. */
function cols(e) {
  return e ? getComputedStyle(e).gridTemplateColumns.split(' ').length : 1;
}

/* Fills empty spots at the end of a grid. */
function fill() {
  $$('.cards:not(.sk)').forEach(e => {
    if (!e.offsetParent) return;
    $('.fill', e)?.remove();
    const c = cols(e),
      n = e.querySelectorAll('.rc').length,
      m = (c - (n % c)) % c;
    if (!n || !m || c < 2) return;
    const d = document.createElement('div');
    d.className = 'fill';
    d.style.gridColumn = 'span ' + m;
    d.innerHTML =
      '<h3>What’s missing? Yours.</h3><p>Add the one your family makes, or nominate the cook who makes it best.</p><div class="row"><a class="btn pri" href="#box">Add your recipe</a><button data-nom="" data-dish="">Nominate a cook</button></div>';
    e.append(d);
  });
}

/* Waits for resizing to finish. */
let rz;

/* Refits the recipe grid when the window changes size. */
addEventListener('resize', () => {
  clearTimeout(rz);
  rz = setTimeout(() => ($('#list') ? list() : fill()), 120);
});

/* Her Handful: turns handfuls into grams for any crowd. */
function calc() {
  const m = meas[+$('#cm').value];
  if (!m) {
    $('#cr').textContent = '';
    $('#cs').textContent = 'Save a measure first, then we’ll do the sums.';
    return;
  }
  const n = +$('#cn').value || 0,
    f = +$('#cf').value || 1,
    t = +$('#ct').value || 1,
    g = (m.g * n * t) / f;
  $('#cr').textContent = g >= 1000 ? (g / 1000).toFixed(2) + ' kg' : Math.round(g) + ' g';
  $('#cs').textContent =
    `of ${m.what} for ${t}. That’s ${m.who}’s ${m.tool}, ${Math.round(((n * t) / f) * 10) / 10} times over.`;
}

/* The kids’ weight guessing game. */
function guess() {
  const a = $('#kg').value,
    b = $('#kr').value;
  if (!a || !b) {
    $('#ko').textContent = '';
    return;
  }
  const d = Math.abs(a - b);
  $('#ko').textContent =
    d < 1
      ? 'Exactly right! Are you magic?'
      : d <= b * 0.1
        ? `Only ${Math.round(d)} g off. Superb science.`
        : `${Math.round(d)} g off. Good guess. Try again!`;
}

/* Dumpling night: how many to make. */
function same() {
  const k = Math.max(1, sel.length),
    per = Math.ceil(9 / k);
  $('#sameN').textContent = sel.length ? per * guests + ' of each' : '';
  $('#sameT').textContent = sel.length
    ? `That gives everyone about ${per * k} dumplings: ${per} from each of ${k} ${k > 1 ? 'cooks' : 'cook'}. Hungry crowd? Make a few more.`
    : 'Pick at least one dumpling.';
}

/* Draws the job list. */
function jobs() {
  const j = crew.jobs;
  $('#jobs').innerHTML = j.length
    ? `<h2>Who’s doing what</h2><p class="small">Tap a name to swap. Kid jobs go to kids first. Heat, knives, raw meat and machines stay with grown-ups.</p>${j.map((x, n) => `<div class="job ${x.ok ? 'ok' : ''}"><input type="checkbox" data-ok="${n}" ${x.ok ? 'checked' : ''} aria-label="Done"><span>${esc(x.t)}</span><select data-who="${n}" aria-label="Who">${crew.who.map(p => `<option ${p.n === x.w ? 'selected' : ''} ${p.k && risks(x.t).length ? 'disabled' : ''}>${esc(p.n)}</option>`).join('')}</select></div>`).join('')}<p style="margin-top:14px;font-weight:700" id="jd"></p>`
    : '<h2>Who’s doing what</h2><p>Your job list will show up here. Add your helpers, pick a dish and tap “Divvy it up.”</p>';
  if (j.length)
    $('#jd').textContent = j.every(x => x.ok)
      ? 'All done. Sit down, everybody. You earned it.'
      : `${j.filter(x => x.ok).length} of ${j.length} done`;
}

/* Shares out the jobs. Kids get the safe ones. */
function assign() {
  const p = PLANS[crew.plan] || PLANS.tamales,
    K = crew.who.filter(x => x.k),
    A = crew.who.filter(x => !x.k);
  let a = 0,
    k = 0;
  crew.jobs = p[1].map(([t, kid]) => {
    const L = kid && K.length && !risks(t).length ? K : A.length ? A : null;
    return { t, w: L ? (L === K ? L[k++ % L.length].n : L[a++ % L.length].n) : '', ok: 0 };
  });
  save('crew', crew);
  jobs();
  if (!A.length)
    $('#jobs').insertAdjacentHTML(
      'beforeend',
      '<p style="color:var(--redt);font-weight:700">Add a grown-up for the hot and sharp jobs.</p>'
    );
}

/* Works out when to start cooking. */
function start() {
  const [h, m] = $('#eat').value.split(':').map(Number);
  if (isNaN(h)) return;
  let x = (((h * 60 + m - (+$('#tak').value || 0) - 10) % 1440) + 1440) % 1440;
  const d = new Date(2000, 0, 1, Math.floor(x / 60), x % 60);
  $('#startAt').textContent = 'Start at ' + d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

/* Seconds left on a timer. */
const left = t => (t.run ? (t.end - Date.now()) / 1000 : t.left);

/* Draws the timers. */
function drawT() {
  const e = $('#tList');
  if (!e) return;
  e.innerHTML =
    timers
      .map(
        t =>
          `<div class="card tm ${t.rang ? 'done' : ''}" data-t="${t.id}"><div><b>${esc(t.l)}</b><div class="big">${fmt(left(t))}</div></div><div class="row">${t.rang ? '' : `<button data-tp>${t.run ? 'Pause' : 'Resume'}</button>`}<button data-t1>+1 min</button><button data-tx>${t.rang ? 'Done' : 'Cancel'}</button></div></div>`
      )
      .join('') ||
    '<div class="card"><h3>No timers running</h3><p>All quiet. Pour yourself a cup of tea.</p></div>';
}

/* The browser’s sound system. */
let ac;

/* The alarm sound. */
const beep = () => {
  try {
    ac ??= new AudioContext();
    ac.resume();
    [0, 0.3, 0.6, 1.2, 1.5, 1.8].forEach(d => {
      const o = ac.createOscillator(),
        g = ac.createGain();
      o.frequency.value = 880;
      g.gain.setValueAtTime(0.25, ac.currentTime + d);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + d + 0.25);
      o.connect(g).connect(ac.destination);
      o.start(ac.currentTime + d);
      o.stop(ac.currentTime + d + 0.26);
    });
  } catch {}
};

/* Starts a timer. */
function addT(min, l) {
  try {
    ac ??= new AudioContext();
    ac.resume();
  } catch {}
  timers.push({
    id: Date.now() + '' + Math.random().toString(36).slice(2, 5),
    l: l || 'Kitchen timer',
    run: 1,
    end: Date.now() + min * 60000,
    left: min * 60
  });
  save('timers', timers);
  drawT();
}

/* Runs twice a second to update the timers. */
function tick() {
  let ch = 0;
  for (const t of timers) {
    if (t.run && left(t) <= 0) {
      t.run = 0;
      t.left = 0;
      t.rang = 1;
      ch = 1;
      $('#alarm').hidden = false;
      $('#alarmText').textContent = t.l + ' is ready!';
      beep();
    }
  }
  if (ch) {
    save('timers', timers);
    drawT();
  } else
    for (const t of timers) {
      const e = $(`[data-t="${t.id}"] .big`);
      if (e) e.textContent = fmt(left(t));
    }
  const n = timers.filter(t => t.run);
  document.title = n.length ? fmt(Math.min(...n.map(left))) + ' KinCooks' : 'KinCooks';
}
