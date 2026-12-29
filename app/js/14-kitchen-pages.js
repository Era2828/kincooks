/* ============================================================================
   KINCOOKS  |  MY COOKBOOK: PAGES
   My Cookbook, libraries, recipe translator, Weigh in, and every Kids Mode page.
   ============================================================================
   In this file:
     SURE          How sure we are about a measurement.
     trOut         The measured recipe, ready to edit.
     askCard       One recipe on the Weigh in page, with its advice form.
     crumbs        A “back” link.
     TOOLS, kTabs  The Kitchen Tools: [page, name, what it does, drawing].
     famTab        The Family tab: circles, codes and shared recipes.
     listTab       The Lists tab.
   ============================================================================ */

/* How sure we are about a measurement. */
const SURE = { high: 'Pretty sure', medium: 'Good guess', low: 'Please check' };

/* The measured recipe, ready to edit. */
const trOut = () =>
  tr?.out
    ? `<section class="card" id="trOut"><h2>Here it is, measured</h2><p>${tr.out.ai ? 'Claude worked these out. ' : 'We worked these out from our measuring chart. '}Fix anything that looks wrong. You know this dish best.</p><form class="g" data-pf="trsave" style="margin-top:12px"><div class="mt">${tr.out.items.map((x, n) => `<div class="mi"><p><b>${esc(x.o)}</b> <span class="tag ${x.sure}">${SURE[x.sure]}</span></p><div class="row nw"><label>Measure<input name="v${n}" maxlength="80" value="${esc(x.v)}"></label><label class="gw">Grams<input name="g${n}" type="number" min="0" step="0.1" value="${x.g || ''}"></label></div>${x.note ? `<p class="small">${esc(x.note)}</p>` : ''}</div>`).join('')}</div><label>Here’s how<textarea name="s" rows="8" maxlength="3000">${esc(tr.out.steps.length ? tr.out.steps.map((x, n) => `${n + 1}. ${x}`).join('\n') : tr.s)}</textarea></label><label>Contains (allergens)<input name="al" maxlength="120" value="${esc(tr.out.al || '')}" placeholder="Wheat, milk"></label>${tr.out.tip ? `<p class="card mint">${esc(tr.out.tip)}</p>` : ''}<label>Keep it in<select name="lib"><option value="">My recipes</option>${st()
        .libs.map(l => `<option value="${l.id}">${esc(l.n)}</option>`)
        .join(
          ''
        )}</select></label>${kids ? '' : `<label class="row ck"><input type="checkbox" name="pub" ${tr.pub ? 'checked' : ''}> Ask other cooks to weigh in. Everyone on KinCooks will see this recipe.</label>`}<div class="row"><button class="pri">Save this recipe</button></div><p class="small" role="status" id="tsMsg"></p></form></section>`
    : '';

/* One recipe on the Weigh in page, with its advice form. */
const askCard = x => {
  const a = weighsOn(x.id),
    h = { less: 0, right: 0, more: 0 };
  a.forEach(y => h[y.h] != null && h[y.h]++);
  const mineA = a.some(y => y.me);
  return `<details class="card" ${ver === x.id ? 'open' : ''}><summary><b>${esc(x.t)}</b> <span class="small">${esc(x.n)}${a.length ? `, ${a.length} ${a.length === 1 ? 'cook has' : 'cooks have'} weighed in` : ', be the first to weigh in'}</span></summary><div style="margin-top:12px"><ul class="ing">${(
    x.m || []
  )
    .slice(0, 40)
    .map(
      y =>
        `<li><b>${esc(y.v || '?')}${+y.g ? `<br><span class="small">${+y.g} g</span>` : ''}</b><span>${esc(y.o)}</span></li>`
    )
    .join(
      ''
    )}</ul><p style="white-space:pre-wrap;margin-top:12px;overflow-wrap:anywhere">${esc(x.s)}</p>${x.al ? `<p class="small" style="margin-top:8px"><b>Contains:</b> ${esc(x.al)}</p>` : ''}${
    (x.as || []).length
      ? `<div class="card mint" style="margin-top:14px"><h3>The cook would love to know</h3><ul style="margin:8px 0 0;padding-left:20px">${x.as
          .slice(0, 3)
          .map(y => `<li>${esc(y)}</li>`)
          .join('')}</ul></div>`
      : ''
  }${a.length ? `<h3 style="margin-top:18px">What other cooks say</h3><p class="small">${h.right} said the amounts are just right, ${h.less} would use less, ${h.more} would use more.</p>${a.map(y => `<div class="rev"><b>${esc(y.n)}</b> <span class="small">${y.made ? 'has made this' : 'has a tip'}</span><p>${esc(y.t)}</p>${y.me ? `<button data-dela="ad" data-at="${+y.at}">Remove mine</button>` : ''}</div>`).join('')}` : ''}${x.me ? `<button data-dela="q" data-at="${+x.at}" style="margin-top:14px">Take my recipe down</button>` : mineA ? '' : `<form class="g" data-pf="advice" data-v="${esc(x.id)}" style="margin-top:18px"><h3>Have you made this? Weigh in.</h3><p class="small">Your “a bit more flour than that” could save somebody’s Sunday.</p><label>Your name or family name<input name="n" required maxlength="40"></label><label>Have you made it?<select name="made"><option value="1">Yes, I’ve made this dish</option><option value="">Not yet, but I have a tip</option></select></label><label>How do the amounts look?<select name="h"><option value="right">Just right</option><option value="less">I’d use less</option><option value="more">I’d use more</option></select></label><label>Your advice<textarea name="t" rows="3" required maxlength="500" placeholder="Go easy on the salt until the beans are soft."></textarea></label><button class="pri">Share my advice</button></form>`}<div class="row" style="margin-top:14px"><button data-p="grabq" data-v="${esc(x.id)}">Save to my cookbook</button></div></div></details>`;
};

/* A “back” link. */
const crumbs = (a, b) => `<a href="#${a}">${b}</a>`;

/* The Kitchen Tools: [page, name, what it does, drawing]. */
const TOOLS = () =>
    kids
      ? [
          ['words', 'Grandma’s Words', 'What’s a smidgen? What’s a glug? Find out.', 'loaf'],
          ['measure', 'Measuring Lab', 'See what cups and spoons turn into.', 'rice'],
          ['skills', 'Show Me How', 'Step-by-step pictures for kitchen jobs.', 'cookie'],
          ['timers', 'Timers', 'Set one, or lots.', 'egg']
        ]
      : [
          ['fridge', 'What’s in My Fridge?', 'Tell us what you have and we’ll find a dish.', 'egg'],
          [
            'measure',
            'Measuring Calculator',
            'Cups to grams, handfuls to spoons, and oven temperatures.',
            'rice'
          ],
          ['words', 'Grandma’s Words', 'Pinches, dollops and glugs in real amounts, for a whole recipe.', 'pie'],
          ['write', 'Recipe Translator', 'Turn “a handful” into amounts anyone can follow.', 'loaf'],
          ['weigh', 'Weigh In', 'Help other cooks get their amounts just right.', 'soup'],
          ['handful', 'Her Handful', 'Weigh Grandma’s handful once and keep it for good.', 'bowl'],
          ['skills', 'Kids’ How-To Guides', 'Safe jobs by age, with photos of every one.', 'cookie'],
          ['timers', 'Timers', 'One for the oven, one for the rice, all at once.', 'egg']
        ],
  kTabs = () =>
    `<div class="chips" style="margin-top:18px">${[['box', kids ? 'My Recipe Box' : 'Recipe Box'], ['libs', Books()], ['fav', 'Favorites'], ['lists', 'Lists'], ...(kids && !kp.share ? [] : [['fam', 'Family']]), ['all', 'Everything']].map(([k, n]) => `<button data-p="ktab" data-v="${k}" aria-pressed="${ktab === k}">${n}</button>`).join('')}</div>`;

/* The Family tab: circles, codes and shared recipes. */
const famTab = () => {
  const cs = ST.me.circles;
  return `${kids ? '' : `<div class="g two"><section class="card g" style="align-content:start"><h2>Your circles</h2>${cs.map((c, n) => `<div class="cir"><b>${esc(c.n)}</b><p>Family code: <code>${esc(c.code)}</code></p><div class="row"><button data-p="copycirc" data-v="${n}">Copy the invite</button><button data-p="leave" data-v="${n}">Leave</button></div></div>`).join('') || '<p>Make a circle for your family or friends, then send them the code. Only people with the code can read what you share in it.</p>'}<form class="g" data-pf="mkcirc"><label>Name a new circle<input name="n" required maxlength="40" placeholder="The Rivera cousins"></label><button class="pri">Make a circle</button></form></section><section class="card g" style="align-content:start"><h2>Got a code?</h2><form class="g" data-pf="joincirc"><label>Family code<input name="c" required maxlength="20" placeholder="abcd-efgh-jkmn" autocapitalize="none" autocomplete="off"></label><label>What should we call this circle?<input name="n" required maxlength="40" placeholder="Mom’s side"></label><button>Join the circle</button></form><form class="g" data-pf="incode"><label>Or paste a recipe code<textarea name="c" rows="2" required placeholder="KIN1.…"></textarea></label><button>Add that recipe</button></form><p class="small" id="fcMsg" role="status"></p></section></div>`}<h2 style="margin-top:34px">Shared with you</h2><div class="chain">${feed.map(x => `<div class="card"><div class="row" style="justify-content:space-between"><div><h3>${esc(x.c.t)}</h3><p class="small">${x.me ? 'You' : esc(x.by || 'Someone')}${x.kid ? ', a Little KinCook,' : ''} shared this with ${esc(x.circle)}</p></div><div class="row"><button data-p="peek" data-v="${esc(x.iv)}">Read it</button>${x.me ? (kids ? '' : `<button data-p="unsend" data-v="${esc(x.iv)}">Take it back</button>`) : `<button class="man" data-p="grabf" data-v="${esc(x.iv)}">Save it</button>`}</div></div>${x.note ? `<p style="margin-top:8px">“${esc(x.note)}”</p>` : ''}</div>`).join('') || `<div class="card mint"><h3>Nothing here yet</h3><p>${kids ? 'When your family shares a recipe, it lands here.' : 'Open any of your own recipes, tap Organize, and send it to a circle.'}</p></div>`}</div>`;
};

/* The Lists tab. */
const listTab = () => {
  const s = st();
  return `<form class="row nw" data-pf="newlist" style="max-width:520px;margin:6px 0 20px"><input name="n" required maxlength="40" aria-label="New list name" placeholder="${kids ? 'Things to try' : 'Shopping for Saturday'}"><button class="pri">New list</button></form><div class="g two">${s.lists.map(l => `<section class="card"><div class="row" style="justify-content:space-between"><h2>${esc(l.n)}</h2><button data-p="dellist" data-l="${l.id}" aria-label="Delete the list ${esc(l.n)}">Delete</button></div>${l.i.map((x, n) => `<div class="li"><label class="row ck ${x.ok ? 'done' : ''}"><input type="checkbox" data-pc="tick" data-l="${l.id}" data-v="${n}" ${x.ok ? 'checked' : ''}> ${x.k && item(x.k) ? `<a href="${item(x.k).h}">${esc(x.t)}</a>` : esc(x.t)}</label><button data-p="delli" data-l="${l.id}" data-v="${n}" aria-label="Remove ${esc(x.t)}">×</button></div>`).join('') || '<p class="small">Nothing on it yet.</p>'}<form class="row nw" data-pf="addli" data-l="${l.id}" style="margin-top:12px"><input name="t" required maxlength="100" aria-label="Add to ${esc(l.n)}" placeholder="${kids ? 'Make pancakes' : '2 onions'}"><button>Add</button></form></section>`).join('') || `<div class="card mint"><h3>No lists yet</h3><p>${kids ? 'Make one for things you want to cook.' : 'Keep a shopping list, a “want to make” list, or the menu for Sunday.'}</p></div>`}</div>`;
};

/* More pages, added to V from 06-pages.js. */
Object.assign(V, {
  /* ---- My Cookbook (#kitchen) ---- */
  kitchen() {
    const s = st(),
      ev = everything();
    return `<div class="w sec"><h1>${kids ? esc(kid().n) + '’s Cookbook' : 'My Cookbook'}</h1><p>${kids ? 'Your own recipe books. Fill them up however you like.' : 'Your own recipe shelves, set up your way. Save anything you like, make libraries, keep lists and share with the people you cook for.'}</p><p class="small" style="margin-top:6px">${where()}</p>${kTabs()}
${ktab === 'box' ? boxTab() : ''}${ktab === 'libs' ? `<div class="libs">${s.libs.map((l, n) => `<article class="lib" style="--c:${COL[l.c % COL.length]}"><a href="#lib-${l.id}"><span>${inLib(l.id).length}</span><b>${esc(l.n)}</b></a><div class="row"><button data-p="libup" data-v="${n}" aria-label="Move ${esc(l.n)} earlier" ${n ? '' : 'disabled'}>←</button><button data-p="libdn" data-v="${n}" aria-label="Move ${esc(l.n)} later" ${n < s.libs.length - 1 ? '' : 'disabled'}>→</button></div></article>`).join('')}<form class="lib new g" data-pf="newlib"><label>${kids ? 'Make a new book' : 'Start a new library'}<input name="n" required maxlength="40" placeholder="${kids ? 'Snacks I love' : 'Grandma’s holiday table'}"></label><button class="pri">Make it</button></form></div><div class="card mint" style="margin-top:26px"><div class="row" style="justify-content:space-between"><div><h3>${kids ? 'Got your own recipe?' : 'Have a recipe of your own?'}</h3><p>${kids ? 'Write it down and we’ll help you measure it.' : 'Type it in, handfuls and all. We’ll turn it into real measurements.'}</p></div><a class="btn pri" href="#write">Write a recipe</a></div></div>` : ''}
${
  ktab === 'fav'
    ? `<div class="cards grid">${
        Object.keys(s.fav)
          .filter(k => s.fav[k])
          .map(k => item(k))
          .filter(Boolean)
          .map(x => tileOf(x))
          .join('') ||
        '<div class="card mint"><h3>No favorites yet</h3><p>Tap the heart on any recipe.</p></div>'
      }</div>`
    : ''
}
${ktab === 'all' ? `<div class="cards grid">${ev.map(x => tileOf(x)).join('') || `<div class="card mint"><h3>It’s quiet in here</h3><p>Tap the heart on a recipe, or <a href="#write">write your own</a>.</p></div>`}</div>` : ''}
${ktab === 'lists' ? listTab() : ''}${ktab === 'fam' && !(kids && !kp.share) ? famTab() : ''}<div style="margin-top:26px">${gwBox()}</div>${kidsCard()}${printCard()}</div>`;
  },

  /* ---- One library (#lib) ---- */
  lib(id) {
    const s = st(),
      l = s.libs.find(x => x.id === id);
    if (!l) return V.kitchen();
    const a = inLib(id),
      rest = everything().filter(x => !a.some(y => y.k === x.k));
    return `<div class="w sec">${crumbs('kitchen', Books())}<h1 style="margin-top:12px">${esc(l.n)}</h1><div class="cards grid" style="margin-top:20px">${a.map(x => tileOf(x, id)).join('') || '<div class="card mint"><h3>Ready for its first recipe</h3><p>Add one below, or tap the heart on any recipe.</p></div>'}</div>${rest.length ? `<h2 style="margin-top:36px">Add from what you’ve saved</h2><div class="row" style="margin-top:12px">${rest.map(x => `<button data-p="addput" data-v="${esc(x.k)}" data-l="${id}">+ ${x.r ? x.r.t : esc(x.t)}</button>`).join('')}</div>` : ''}<section class="card" style="margin-top:36px;max-width:620px"><h3>Change this ${book()}</h3><form class="row nw" data-pf="renlib" data-l="${id}" style="margin:12px 0"><input name="n" required maxlength="40" aria-label="Name" value="${esc(l.n)}"><button>Rename</button></form><div class="row" role="group" aria-label="Color">${COL.map((c, n) => `<button class="sw" data-p="libcol" data-l="${id}" data-v="${n}" aria-pressed="${l.c % COL.length === n}" aria-label="Color ${n + 1}" style="background:${c}"></button>`).join('')}</div><button data-p="dellib" data-l="${id}" style="margin-top:14px">Delete this ${book()}</button><p class="small">The recipes stay in your cookbook.</p></section></div>`;
  },

  /* ---- One of your own recipes (#card) ---- */
  card(id) {
    const c = st().cards[id];
    if (!c) return V.kitchen();
    return `<div class="w sec">${crumbs('kitchen', 'My Cookbook')}<div class="rec" style="margin-top:14px"><div class="g"><div>${drawn(FOOD[c.k] ? c.k : 'mains')}</div><div><h1>${esc(c.t)}</h1><p class="small">${esc([c.n && 'From ' + c.n, c.w, c.sv && 'Serves ' + c.sv].filter(Boolean).join(' · '))}</p>${c.y ? `<p style="margin-top:10px">${esc(c.y)}</p>` : ''}</div><div class="row">${keepBtn('c:' + id, 1)}<button data-p="shop" data-v="c:${id}">Add to a shopping list</button></div>${cardBox('c:' + id)}</div><div class="g"><section class="card"><h2>What you’ll need</h2>${c.m?.length ? `<ul class="ing">${c.m.map(x => `<li><b>${esc(x.v || 'to taste')}${x.g ? `<br><span class="small">${x.g} g</span>` : ''}</b><span>${esc(x.o)}${x.note ? `<br><span class="small">${esc(x.note)}</span>` : ''}</span></li>`).join('')}</ul>` : `<p style="white-space:pre-wrap;margin-top:10px">${esc(c.i)}</p>`}${c.al ? `<p class="small" style="margin-top:10px"><b>Contains:</b> ${esc(c.al)}. Always check your labels.</p>` : ''}</section><section class="card"><h2>Here’s how</h2><p style="white-space:pre-wrap;margin-top:10px;overflow-wrap:anywhere">${kids ? String(c.s || '').split('\n').map(kidLine).join('\n') : esc(c.s)}</p></section>${kids ? '' : `<section class="card mint"><h3>Not sure about the amounts?</h3><p>Ask cooks who’ve made this dish to weigh in.</p><div class="row" style="margin-top:12px"><button data-p="askcooks" data-v="${id}">Ask the cooks</button></div></section>`}<button data-p="delcard" data-v="${id}" style="justify-self:start">Delete this recipe</button></div></div></div>`;
  },

  /* ---- Kitchen Tools (#tools) ---- */
  tools() {
    return `<div class="w sec"><h1>Kitchen Tools</h1><p>${kids ? 'Measure it, then time it.' : 'Measuring and timing, all in one place.'}</p><div class="kgrid tgrid">${TOOLS()
      .map(([h, t, d, g]) => `<a href="#${h}">${plateSvg(g)}<b>${t}</b><span class="small">${d}</span></a>`)
      .join('')}</div></div>`;
  },

  /* ---- Measuring Calculator (#measure) ---- */
  measure() {
    const [n, ing, u] = load('conv', [1, 'All-purpose flour', 'cup']);
    return `<div class="w sec"><h1>${kids ? 'Measuring Lab' : 'Measuring Calculator'}</h1><p>${kids ? 'Cups, spoons, grams and handfuls. Pick something and see what it turns into.' : 'Cups to grams, handfuls to spoons. Pick what you’ve got and see it every way.'}</p><div class="g two" style="margin-top:22px;align-items:start"><section class="card g"><h2>${kids ? 'What are we measuring?' : 'Convert an ingredient'}</h2><label>Ingredient<select id="xi">${Object.keys(
      DEN
    )
      .map(k => `<option ${k === ing ? 'selected' : ''}>${k}</option>`)
      .join(
        ''
      )}</select></label><div class="row nw"><label>How many?<input id="xn" type="number" min="0" step="any" value="${+n || 1}"></label><label>Of what?<select id="xu">${Object.entries(
      UN
    )
      .map(([k, v]) => `<option value="${k}" ${k === u ? 'selected' : ''}>${v[1]}</option>`)
      .join(
        ''
      )}${meas.filter(m => !m.sample).length && !kids ? `<optgroup label="Your family measures">${meas.map((m, x) => (m.sample ? '' : `<option value="m:${x}" ${u === 'm:' + x ? 'selected' : ''}>${esc(m.who)}’s ${esc(m.tool)} (${+m.g} g)</option>`)).join('')}</optgroup>` : ''}</select></label></div><p class="small">Cup weights change with how you scoop. Spoon flour into the cup and level it off for the closest match.</p></section><section class="card mint" aria-live="polite" id="xo"></section></div>
<div class="g two" style="margin-top:20px;align-items:start"><section class="card"><h2>Oven temperature</h2><label style="margin-top:8px">Degrees Fahrenheit<input id="tf" type="number" min="100" max="600" step="5" value="350"></label><p class="big" id="to" style="font-size:clamp(28px,5vw,40px);margin-top:12px" aria-live="polite"></p>${kids ? '<p class="small">Ovens are a grown-up job. You read the number, they turn the knob.</p>' : ''}</section><section class="card" style="border-color:var(--mango)"><h2>${kids ? 'Write your own recipe' : 'Got a whole recipe to measure?'}</h2><p>${kids ? 'Tell us what goes in it, and we’ll help you find the real amounts.' : 'Type it the way you’d say it, “a handful of this, a glug of that,” and get real amounts back.'}</p><div class="row" style="margin-top:14px"><a class="btn pri" href="#write">${kids ? 'Write it down' : 'Translate a recipe'}</a>${kids ? '<a class="btn" href="#games">Play the guessing game</a><a class="btn" href="#words">What’s a dollop?</a>' : '<a class="btn" href="#words">Grandma’s words</a>' + '<a class="btn" href="#handful">Weigh a handful</a><a class="btn" href="#weigh">Ask the cooks</a>'}</div></section></div></div>`;
  },

  /* ---- Recipe Translator (#write) ---- */
  write() {
    tr ??= { t: '', n: kids ? kid().n : '', sv: '', k: 'mains', i: '', s: '', y: '' };
    return `<div class="w sec"><h1>${kids ? 'Write your recipe' : 'From “a handful” to real amounts'}</h1><p>${kids ? 'What do you put in it? What do you do first? Write it your way.' : 'Type the recipe the way your family says it. Claude turns it into cups, spoons and grams, and you get the last word.'}</p><div class="g two" style="margin-top:22px;align-items:start"><form class="card g" data-pf="translate"><label>What’s it called?<input name="t" required maxlength="70" value="${esc(tr.t)}" placeholder="${kids ? 'My super pancakes' : 'Nana’s Sunday beans'}"></label><div class="row nw"><label>${kids ? 'Made by' : 'Whose recipe is it?'}<input name="n" maxlength="40" value="${esc(tr.n)}" placeholder="${kids ? 'Your nickname' : 'Nana'}"></label><label>Feeds<input name="sv" maxlength="12" value="${esc(tr.sv)}" placeholder="4"></label></div><label>What kind of food is it?<select name="k">${Object.entries(
      FOOD
    )
      .map(([k, v]) => `<option value="${k}" ${tr.k === k ? 'selected' : ''}>${v[0]}</option>`)
      .join(
        ''
      )}</select></label><label>What goes in it? One thing on each line.<textarea name="i" rows="7" required maxlength="1500" placeholder="2 handfuls of flour\na pinch of salt\na knob of butter\nhalf a glass of milk">${esc(tr.i)}</textarea></label><label>How do you make it?<textarea name="s" rows="6" required maxlength="2500" placeholder="Mix it with your hands until it feels like an earlobe…">${esc(tr.s)}</textarea></label><label>${kids ? 'Anything else?' : 'What’s the story?'}<textarea name="y" rows="2" maxlength="500">${esc(tr.y)}</textarea></label>${kids ? '' : `<label class="row ck"><input type="checkbox" name="pub" ${tr.pub ? 'checked' : ''}> When I save it, ask other cooks to weigh in</label>`}<div class="row"><button class="pri" name="go" value="ai">${kids ? 'Ask my grown-up to measure it' : 'Turn it into real measurements'}</button><button name="go" value="chart">Use the chart only</button></div><p class="small">${kids ? 'A grown-up PIN is needed, because this part uses Claude.' : 'This uses Claude on your own account, and it will ask you first. “Use the chart only” works without it.'}</p><p role="status" id="trMsg" class="small"></p></form><div class="g" style="align-content:start">${trOut() || `<section class="card mint"><h2>What you’ll get</h2><ul class="ing"><li><b>⅔ cup<br><span class="small">80 g</span></b><span>2 handfuls of flour</span></li><li><b>a pinch</b><span>a pinch of salt</span></li><li><b>2 tbsp<br><span class="small">28 g</span></b><span>a knob of butter</span></li></ul><p class="small" style="margin-top:10px">An example. Yours will show up here, ready to edit.</p></section>`}${kids ? '' : '<section class="card"><h3>Weighed Grandma’s handful already?</h3><p>We’ll use your saved <a href="#handful">family measures</a> when they match.</p></section>'}</div></div></div>`;
  },

  /* ---- Weigh in: advice from other cooks (#weigh) ---- */
  weigh() {
    const a = listWeighs();
    return `<div class="w sec"><h1>Weigh In</h1><p>These cooks turned a “handful of this” into real numbers. If you’ve made the dish, tell them how close they got. Kind and useful is the house style.</p><div class="row" style="margin:18px 0 24px"><a class="btn pri" href="#write">Add my recipe</a><a class="btn" href="#measure">Measuring calculator</a></div><div class="chain">${a.map(askCard).join('') || '<div class="card mint"><h3>Nobody’s asking yet</h3><p>Translate one of your family’s recipes and ask the first question.</p></div>'}</div></div>`;
  },

  /* ---- Kids’ home page (#kids) ---- */
  kids() {
    if (!kids) return kGate();
    const s = st(),
      k = kid(),
      nb = Object.keys(BADGES).filter(b => s.badges[b]).length;
    return `<div class="w sec"><p style="font-weight:700">Little KinCooks in Training</p><h1>Hi, ${esc(k.n)}!</h1><p>${k.a === '5-7' ? 'Grab your grown-up. You’re the cook, they’re the helper with hot and sharp things.' : 'What are we cooking today? Hot and sharp things are always a grown-up job.'}</p><div class="kgrid">${[
      ['krec', 'bowl', 'Pick a recipe'],
      ['kitchen', 'cookie', 'My Cookbook'],
      ['write', 'loaf', 'Write a recipe'],
      ['tools', 'rice', 'Kitchen Tools'],
      ['words', 'soup', 'What’s a dollop?'],
      ['skills', 'dump', 'Show me how'],
      ['games', 'ball', 'Play a game'],
      [
        'jobs',
        'cake',
        jobsOf(kcur, ['todo']).length ? `My Jobs (${jobsOf(kcur, ['todo']).length})` : 'My Jobs'
      ]
    ]
      .map(([h, g, t]) => `<a href="#${h}">${plateSvg(g)}<b>${t}</b></a>`)
      .join(
        ''
      )}</div><section class="kid" style="margin-top:26px"><h2>Before you start</h2><ol style="margin:8px 0 0;padding-left:22px"><li>Wash your hands.</li><li>Tie back long hair.</li><li>Tell your grown-up what you’re making.</li><li>Ask if anyone has a food allergy.</li></ol></section><section class="card" style="margin-top:20px"><h2>Training badges</h2><p>${nb === 6 ? 'You did it! You’re a full-fledged KinCook.' : `${nb} of 6 so far.`}</p><div class="bdg">${Object.entries(
      BADGES
    )
      .map(
        ([b, [t, h]]) =>
          `<div class="${s.badges[b] ? 'got' : ''}"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="28" fill="${s.badges[b] ? '#ffb938' : '#b9d9bd'}"/><circle cx="30" cy="30" r="13" fill="${s.badges[b] ? '#d6382b' : '#fff'}"/></svg><b>${t}</b><span class="small">${s.badges[b] ? 'Earned!' : h}</span></div>`
      )
      .join(
        ''
      )}</div></section>${kp.share && feed.length ? `<section class="card mint" style="margin-top:20px"><h2>From your family</h2><p>${feed.length} recipe${feed.length > 1 ? 's' : ''} shared with you.</p><button class="man" data-p="ktab" data-v="fam" data-go="kitchen" style="margin-top:10px">Take a look</button></section>` : ''}</div>`;
  },

  /* ---- Kids’ recipes (#krec) ---- */
  krec() {
    return `<div class="w sec"><h1>Pick a recipe</h1><p>Every one has jobs just for you. Read it together before you start.</p><div class="cards grid" style="margin-top:22px">${R.filter(
      r => r.ing
    )
      .map(
        r =>
          `<article class="rc"><a class="go" href="#recipe-${r.id}">${pic(r)}<div class="in"><h3>${r.t}</h3><p class="small">${(n => n + (n === 1 ? ' kid job' : ' kid jobs'))(r.st.filter(x => x[2]).length)}</p></div></a><div class="row">${keepBtn('r:' + r.id)}</div></article>`
      )
      .join('')}</div></div>`;
  },

  /* ---- Kids’ games (#games) ---- */
  games() {
    return `<div class="w sec"><h1>Games</h1><div class="g" style="margin-top:18px"><section class="kid"><h2>Measuring scientist</h2><p>Grab a handful of something dry. Guess what it weighs, then put it on the scale.</p><div class="row nw" style="margin-top:10px"><label>My guess (g)<input id="kg" type="number" min="0"></label><label>The scale says<input id="kr" type="number" min="0"></label></div><p id="ko" role="status" style="margin-top:10px;font-weight:700"></p></section><section class="kid"><h2>You choose the change</h2><p>Spin for an idea to add to rice pudding.</p><div class="row" style="margin-top:10px"><button data-spin>Give me an idea</button><b id="spin" role="status"></b></div></section><section class="kid"><h2>Tasting bingo</h2><p>Tap a square when you’ve done it. Three in a row wins.</p><div class="bingo">${['I tried a new one', 'I washed my hands', 'I asked for a story', 'I liked a surprise', 'I said thank you to the cook', 'I found it on a map', 'I helped set the table', 'I stirred the cold batter', 'I’d eat it again'].map(t => `<button aria-pressed="false" data-bingo>${t}</button>`).join('')}</div><p id="bingoMsg" role="status" style="font-weight:700;margin-top:10px"></p></section></div></div>`;
  }
});
