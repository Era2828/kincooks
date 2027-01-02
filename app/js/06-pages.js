/* ============================================================================
   KINCOOKS  |  PAGES
   One function for each main page: recipes, countries, Her Handful, Traveling Dishes, festivals, timers and more.
   ============================================================================
   In this file:
     KIN       Family members you can nominate.
     pre, ver  Details carried between pages.
     V         The pages. Each function returns the HTML for one page.
     plate     One plate on the home page table.
     LUCKY     The “Surprise me” plate.
     plates    The table of plates.
     more      Suggested recipes at the bottom of a page.
     PLANS     Job lists for Meal Task Manager: [job, is it for a kid?].
     FEST      The Holiday Features: details, plan and kids’ activity for each holiday.
     when      A plan date in words.
   ============================================================================ */

/* Family members you can nominate. */
const KIN = [
  'Grandma',
  'Grandpa',
  'Mom',
  'Dad',
  'Aunt',
  'Uncle',
  'Sister',
  'Brother',
  'Cousin',
  'My kid',
  'Family friend'
];

/* Details carried between pages. */
let pre = {},
  ver = '';

/*
 * The pages. Each function returns the HTML for one page.
 * The name matches the web address, so #timers calls V.timers().
 */
const V = {
  /* ---- All recipes (#recipes) ---- */
  recipes() {
    return browse(
      'Search recipes',
      'Well-loved recipes from cooks around the world, plus the ones your families bring. Tap a photo, make it, then show us yours.'
    );
  },

  /* ---- One meal, such as breakfast (#meal) ---- */
  meal(id) {
    Object.assign(flt, { meal: MEAL[id] ? id : '', food: '', country: '', only: '' });
    return browse(
      MEAL[id] ? MEAL[id][0] : 'What sounds good?',
      'Pick one, make it your way, and tell us what your family changed.'
    );
  },

  /* ---- One kind of food (#food) ---- */
  food(id) {
    const f = FOOD[id];
    if (!f) return V.recipes();
    Object.assign(flt, { meal: '', food: id, country: '', only: '' });
    return browse(f[0], f[1], {
      back: '<a href="#home">Back to the table</a>',
      extra: `<div class="row" style="margin-top:14px"><button data-nom="" data-dish="">Nominate a family cook</button></div>`,
      after: plates('More on the table', id)
    });
  },

  /* ---- One part of the world, such as African (#region) ---- */
  region(id) {
    const g = Object.keys(WORLD).find(x => slug(x) === id);
    if (!g) return V.recipes();
    Object.assign(flt, { meal: '', food: '', country: '@' + g, only: '' });
    return browse(`${g} recipes`, `Dishes from ${[...WORLD[g]].filter(x => inC(x).length).join(', ')}. Search them, or pick one kind of food.`, {
      back: '<a href="#world">All countries</a>'
    });
  },

  /* ---- One country (#country) ---- */
  country(id) {
    const c = Object.values(WORLD)
      .flat()
      .find(x => slug(x) === id);
    if (!c) return V.recipes();
    const g = cuisine(c),
      n = WORLD[g].filter(x => x !== c);
    return `<div class="w sec"><a href="#world">All countries</a><h1 style="margin-top:12px">${c}</h1><p>${g} cooking. Open a dish to read where it came from.</p><div class="cards" style="margin-top:24px">${[...famIn({ country: c }).map(fam), ...inC(c).map(card)].join('')}</div>${n.length ? `<h2 style="margin-top:40px">Nearby kitchens</h2><div class="ctry">${n.map(x => `<a href="#country-${slug(x)}">${tile(inC(x))}<b>${x}</b></a>`).join('')}</div>` : ''}</div>`;
  },

  /* ---- Thank-yous and photo credits (#credits) ---- */
  credits() {
    const by = {};
    R.filter(x => x.url).forEach(x => (by[x.by] ??= []).push(x));
    return `<div class="w sec"><h1>Thank you, cooks</h1><p>KinCooks wouldn’t be much of a table without these people. Every linked recipe belongs to the cook or site that wrote it. Please visit them, leave them a kind comment and buy their cookbooks.</p><div class="g two" style="margin-top:24px;align-items:start"><section class="card"><h2>Recipes</h2><ul class="cred">${Object.entries(
      by
    )
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(
        ([n, a]) =>
          `<li><b>${n}</b><br>${a.map(x => `<a href="${x.url}" target="_blank" rel="noopener">${x.t}</a>`).join(', ')}</li>`
      )
      .join('')}<li><b>The KinCooks kitchen</b><br>${R.filter(x => !x.url)
      .map(x => `<a href="#recipe-${x.id}">${x.t}</a>`)
      .join(
        ', '
      )}</li></ul><p class="small" style="margin-top:14px">KinCooks isn’t connected to or endorsed by these sites. Is one of these yours, and you’d like it changed or taken down? Just ask.</p></section><section class="card"><h2>Photos</h2><h3 style="margin-top:20px">From Wikimedia Commons</h3><p>Shared by the photographers under the licenses shown. We cropped them to fit, and the cropped versions carry the same license. They show the dish or a close relative, not the exact recipe we link to.</p><ul class="cred">${Object.keys(
      P
    )
      .filter(k => !/^(pexels|wp):/.test(P[k][0]))
      .map(
        k =>
          `<li><a href="${file(k)}" target="_blank" rel="noopener">${esc(P[k][0].replace(/\.\w+$/, ''))}</a><br>${esc(P[k][1])}, ${lic(P[k][2]) ? `<a href="${lic(P[k][2])}" target="_blank" rel="noopener">${P[k][2]}</a>` : P[k][2]}</li>`
      )
      .join(
        ''
      )}</ul><h3 style="margin-top:20px">From Pexels</h3><p>Used under the Pexels License. They show the dish or a close relative, not the exact recipe we link to.</p><ul class="cred">${Object.keys(
      P
    )
      .filter(k => P[k][0].startsWith('pexels:'))
      .map(
        k =>
          `<li><a href="${file(k)}" target="_blank" rel="noopener">${esc(R.find(r => r.p === k)?.t || 'Photo')}</a><br>${esc(P[k][1])}</li>`
      )
      .join(
        ''
      )}</ul><h3 style="margin-top:20px">Made with AI</h3><p>Where we couldn’t find a free photo of the right dish, we made a picture of it with AI.</p><ul class="cred">${R.filter(r => AI[r.p])
      .map(r => `<li><a href="#recipe-${r.id}">${esc(r.t)}</a></li>`)
      .join('')}</ul></section></div><p class="small" style="margin-top:20px">The dish histories are short on purpose. Food stories get retold and argued over, so where something’s a legend, we say so.</p></div>`;
  },

  /* ---- A single recipe (#recipe) ---- */
  recipe(id) {
    const r = rec(id);
    if (!r) return kids ? V.krec() : V.recipes();
    const n = serv[id] || r.s,
      m = n / (r.s || 1);
    return `<div class="w sec"><a href="#${kids ? 'krec' : 'recipes'}">All recipes</a><div class="rec" style="margin-top:14px"><div class="g"><div>${pic(r, r.b ? 'art tall' : 'art')}<div style="margin-top:8px">${r.b ? `<p class="small">Photo: <a href="${r.url}" target="_blank" rel="noopener">${r.by}</a>, shared under <a href="${SITE[r.id[0]][2]}" target="_blank" rel="noopener">their photo policy</a>.</p>` : P[r.p] ? shot(r.p) : '<p class="small">Our own drawing. Made this one? Yours could be the first photo.</p>'}</div></div><div><h1>${r.t}</h1><p class="small">${r.w ? r.w + ' · ' : ''}<a href="#food-${r.f}">${FOOD[r.f][0]}</a>${r.cs
      .filter(cuisine)
      .map(c => ` · <a href="#country-${slug(c)}">More from ${c}</a>`)
      .join(
        ''
      )}${r.e ? ' · ' + EFF[r.e] : ''}${r.time ? ', ' + r.time : ''}</p>${r.d ? `<p style="margin-top:10px">${r.d}</p>` : ''}${kids ? '' : `<p class="stars" style="margin-top:8px">${avg(id)}</p>`}<div class="row" style="margin-top:14px">${keepBtn('r:' + id, 1)}${r.ing ? `<button data-p="shop" data-v="r:${id}">Add to a shopping list</button>` : ''}</div></div>${r.url ? `<a class="btn pri" href="${r.url}" target="_blank" rel="noopener">Get the recipe ${r.who ? 'from' : 'at'} ${r.by}</a><p class="small">Recipe credit: ${r.who ? `<a href="${r.prof}" target="_blank" rel="noopener">${r.who}</a>, a home cook on Food.com` : r.by}, <a href="${r.home || r.url}" target="_blank" rel="noopener">${new URL(r.url).hostname.replace('www.', '')}</a>.${r.pop ? ` Home cooks there gave it ${r.pop[0]} out of 5 across ${r.pop[1]} votes when we looked in December 2026.` : ''}${r.rv ? ` It had ${r.rv.toLocaleString('en-US')} reviews there when we looked in December 2026.` : ''}</p>` : '<p class="small">Recipe credit: the KinCooks kitchen.</p>'}${cardBox('r:' + id)}${kids ? '' : `<div class="card mint"><h3>Send it to someone you love</h3><div class="share" data-sid="${id}">${shareSet(id).html}</div></div>`}</div>
<div class="g"><section class="card" style="border-color:var(--mango)"><h2>${r.h ? 'A little history' : 'Know the story?'}</h2><p>${r.h || 'Who taught you this dish, and where did it come from? Tell us when you share your version, and we’ll all learn something.'}</p></section>${kids ? '' : yours(r)}${
      r.ing
        ? `<section class="card"><div class="row" style="justify-content:space-between"><h2>What you’ll need</h2><button data-us>${us ? 'Show grams' : 'Show cups'}</button></div><div class="row" style="margin-top:8px"><button data-sv="-1" aria-label="Fewer">−</button><b>${n} ${r.un}</b><button data-sv="1" aria-label="More">+</button>${m !== 1 ? '<button data-sv="0">Reset</button>' : ''}</div><ul class="ing">${r.ing.map(x => `<li><b>${amt(x, m)}</b><span>${x.x}</span></li>`).join('')}</ul><p class="small" style="margin-top:10px"><b>Contains:</b> ${r.al}. Always check your labels.${m > 2 ? ' For big batches, cook in more than one pan and go by how it looks, not only the clock.' : ''}</p></section>
<section class="card"><h2>Here’s how</h2><ol class="steps">${r.st.map(([t, mn, k], x) => `<li id="st${x}"><div>${t}${mn ? `<br><button data-timer="${mn}" data-label="${esc(r.t)}, step ${x + 1}">Start ${mn} min timer</button>` : ''}${kidTag(k, t, `recipe:${id}:${x}`)}</div></li>`).join('')}</ol><div class="row" style="margin-top:18px">${kids ? '' : `<button class="man" data-divvy="${id}">Divvy up these jobs</button>`}</div></section>`
        : `<section class="card"><h2>Before you head over</h2><p>This recipe belongs to ${r.who || r.by}, so the full version lives on ${r.who ? 'Food.com' : 'their site'}. Read it all the way through first, then come back for a timer and a helper or two.</p><div class="row" style="margin-top:14px"><a class="btn" href="#timers">Open timers</a><a class="btn" href="#hands">Divvy up jobs</a></div></section>`
    }${kids ? '' : planBox(r) + reviews(id)}</div></div>${versions(r)}</div>`;
  },

  /* ---- Nominate a family cook (#today) ---- */
  today() {
    const n = from('nm').sort((a, b) => (+b.at || 0) - (+a.at || 0));
    return `<div class="w sec"><h1>There’s a seat at the table</h1><p style="margin-bottom:22px">Every day we put one family’s recipe front and center. Nominate your mom, your grandpa, the aunt who never measures. If somebody in your family makes a dish that means home, they’ve earned the best seat.</p>${todayCard()}<div class="g two" style="margin-top:24px"><form class="card g" id="nForm"><h2>Nominate someone you love</h2><label>Who are they to you?<select id="nk" name="k"><option value="">Me, this one’s mine</option>${KIN.map(k => `<option ${pre.k === k ? 'selected' : ''}>${k}</option>`).join('')}</select></label><label>What’s their dish?<input id="nd" name="d" required maxlength="70" placeholder="Aunt Rosa’s Sunday sauce" value="${esc(pre.d || '')}"></label><label>Whose is it?<input id="nn" name="n" required maxlength="50" placeholder="The Rossi family"></label><label>Where are they?<input id="nw" name="w" maxlength="50" placeholder="Newark, New Jersey"></label><label>Why does it deserve the seat?<textarea id="ny" name="y" rows="3" required maxlength="400"></textarea></label><p class="small">Nominating somebody else? Ask them first. Leave out last names of children, addresses and anything private.</p><button class="pri">Save them a seat</button><span id="nMsg" role="status" class="small"></span></form><section><h2>In line for the seat</h2><p>The seat goes around in turn, one family a day.</p><div class="chain">${n.map(x => `<div class="card"><b>${esc(x.d)}</b> <span class="small">${esc(x.n)}${x.w ? ', ' + esc(x.w) : ''}</span>${KIN.includes(x.k) ? `<p class="small">Nominated with love for ${x.k === 'My kid' ? 'their kid' : 'their ' + x.k.toLowerCase()}</p>` : ''}<p>${esc(x.y)}</p>${x.me ? `<button data-dela="nm" data-at="${+x.at}" style="margin-top:8px">Remove mine</button>` : ''}</div>`).join('') || '<p class="small">Nobody’s in line yet. Go on, be first.</p>'}</div></section></div></div>`;
  },

  /* ---- Measuring wins and fails (#wall) ---- */
  wall(k) {
    const w = k === 'win',
      a = from('wl')
        .filter(x => x.k === (w ? 'win' : 'fail'))
        .sort((a, b) => (+b.at || 0) - (+a.at || 0));
    return `<div class="w sec"><h1>${w ? 'Measuring wins' : 'Measuring fails'}</h1><p>${w ? 'You finally got Grandma’s handful right. You doubled it and it worked. Take a bow.' : 'Tablespoon, teaspoon, what’s the difference? Everything. We’ve all been there, so come and laugh with us.'}</p><div class="chips" style="margin-top:16px"><a class="btn" href="#wall-win">Wins</a><a class="btn" href="#wall-fail">Fails</a><a class="btn" href="#handful">Weigh a handful</a></div><div class="g two" style="margin-top:14px"><form class="card g" id="wlForm" data-k="${w ? 'win' : 'fail'}"><h2>${w ? 'Tell us your win' : 'Confess your fail'}</h2><label>Your name or family name<input id="wln" name="n" required maxlength="40"></label><label>What happened?<textarea id="wlt" name="t" rows="4" required maxlength="500" placeholder="${w ? 'Three handfuls came to 126 grams, and it tasted just like hers.' : 'I read “1 tsp salt” as “1 tbsp.” The dog wouldn’t eat it.'}"></textarea></label><button class="pri">${w ? 'Share the win' : 'Share the fail'}</button><span id="wlMsg" role="status" class="small"></span></form><section class="chain" style="margin-top:0">${a.map(x => `<div class="card"><b>${esc(x.n)}</b><p>${esc(x.t)}</p>${x.me ? `<button data-dela="wl" data-at="${+x.at}" style="margin-top:8px">Remove mine</button>` : ''}</div>`).join('') || `<div class="card mint"><h3>${w ? 'No wins yet' : 'No fails yet'}</h3><p>${w ? 'Somebody has to be first.' : 'We don’t believe it for a second.'}</p></div>`}</section></div></div>`;
  },

  /* ---- Recipe Calculator: our family’s handfuls (#handful) ---- */
  handful() {
    return `<div class="w sec">${rcTop('handful', '“How much flour?” “Oh, a handful.” Weigh her handful, her cup or her ladle once, and you’ll have it forever. It shows up under Convert amounts too.')}<section class="card mint" style="margin-top:22px"><h2>How to turn a handful into a real amount</h2><ol class="steps" style="margin-top:8px"><li><div>Put an empty bowl on a kitchen scale and press “tare” or “zero.” No scale? Get out your measuring cups.</div></li><li><div>Ask her to grab a handful the way she always does. Don’t let her measure it, just let her cook.</div></li><li><div>Drop it in the bowl and write down the number. With cups, scoop it into a cup and level it off.</div></li><li><div>Do it two more times. We’ll use the average.</div></li><li><div>Save it below. From then on, every “handful” in her recipes turns into her own real amount.</div></li></ol><p>Can’t ask her? The converter uses a common average, and it knows pinches, dollops and glugs too. <a href="#words">See what every word means.</a></p></section><div class="g two" style="margin-top:22px"><form class="card g" id="mForm"><h2>Weigh it once</h2><label>Whose is it?<input id="mw" name="who" required maxlength="30" placeholder="Grandma"></label><label>What do they measure with?<select id="mt" name="tool"><option>handful</option><option>pinch</option><option>dollop</option><option>glug</option><option>knob</option><option>teacup</option><option>glass</option><option>ladle</option><option>big spoon</option><option>favorite cup</option></select></label><label>What’s in it?<input id="mi" name="what" required maxlength="30" placeholder="flour"></label><label>Measured in<select name="gu"><option value="g">Grams, on a scale</option><option value="cup">Cups</option><option value="tbsp">Tablespoons</option><option value="tsp">Teaspoons</option></select></label><label>Measure it three times<div class="row" style="flex-wrap:nowrap"><input id="g1" name="g1" type="number" min="0.1" max="5000" step="0.1" required aria-label="First try"><input id="g2" name="g2" type="number" min="0.1" max="5000" step="0.1" aria-label="Second try"><input id="g3" name="g3" type="number" min="0.1" max="5000" step="0.1" aria-label="Third try"></div></label><p class="small">Nobody’s handful is the same twice. We’ll use the average.</p><button class="pri">Save this measure</button><p class="small" role="status" id="mMsg"></p><a class="btn" href="#measure">Open the measuring calculator</a></form>
<div class="g"><section class="card mint"><h2>Turn it into a recipe</h2><div class="g" style="margin-top:8px"><label>Measure<select id="cm">${meas.map((m, x) => `<option value="${x}">${esc(m.who)}’s ${esc(m.tool)} of ${esc(m.what)}, ${+m.g} g${m.sample ? ' (example)' : ''}</option>`).join('')}</select></label><div class="row" style="flex-wrap:nowrap"><label>How many?<input id="cn" type="number" min="0.25" step="0.25" value="3"></label><label>Feeds<input id="cf" type="number" min="1" value="4"></label><label>Now for<input id="ct" type="number" min="1" value="40"></label></div></div><p class="big" id="cr" style="margin-top:14px"></p><p id="cs"></p></section>
<section class="kid"><h2>Measuring scientist</h2><p>Grab a handful of something dry. Guess what it weighs, then put it on the scale.</p><div class="row" style="flex-wrap:nowrap;margin-top:10px"><label>My guess (g)<input id="kg" type="number" min="0"></label><label>The scale says<input id="kr" type="number" min="0"></label></div><p id="ko" role="status" style="margin-top:10px;font-weight:700"></p></section>
<section class="card"><h3>Your family measures</h3>${meas.map((m, x) => `<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line);padding:8px 0"><span>${esc(m.who)}’s ${esc(m.tool)} of ${esc(m.what)}: <b>${+m.g} g</b>${m.sample ? ' (example)' : ''}</span><button data-delm="${x}" aria-label="Remove">Remove</button></div>`).join('') || '<p class="small">Nothing saved yet.</p>'}</section></div></div><div style="margin-top:20px">${gwBox('me', 'Now convert her whole recipe', 'Paste it in the way she wrote it. Your saved family measures are used first.')}</div>${more('handful')}</div>`;
  },

  /* ---- Traveling Dishes (#pass) ---- */
  pass() {
    const p = all()
        .flatMap(u => (u.p || []).map(x => ({ ...x, me: u.id === (uid || 'me') })))
        .sort((a, b) => (+b.at || 0) - (+a.at || 0)),
      v = from('f').filter(x => x.of);
    return `<div class="w sec"><h1>Traveling Dishes</h1><p>Pick any dish you love. Cook it, change something, tell us why, and pass it on to the next kitchen. Breakfast, dinner, dessert or a midnight snack, it all counts.</p><section class="card mint" style="margin-top:22px"><h2>Make it your own</h2><p>Keep the tradition going and let’s find new ways to make the food we love even more exciting! That’s what this community is all about. We want you to feel comfortable to experiment in the kitchen, and sharing your family’s way of making it encourages others to spice things up too!</p><p style="margin-top:10px">Tell us if there is a trick to it. You can upload photos and even a video if needed to illustrate. The more information the better, so don’t hold back! We love to see your ideas. Let’s change the way people see food together!</p><div class="row" style="margin-top:14px"><a class="btn pri" href="#box">Share a recipe with photos or a video</a><a class="btn" href="#recipes">Find a dish to change</a></div><p class="small" style="margin-top:10px">Add up to 10 photos and a YouTube link. You can also open any recipe and tap “Write up your own version.”</p></section><h2 style="margin-top:34px">Need an idea?</h2><p>Hover over either side to move along, or swipe on a phone. Tap a dish to see how it’s made.</p></div>${slides(INSPIRE)}<div class="w sec" style="padding-top:26px"><div class="g two"><form class="card g" id="pForm"><h2>What did you change?</h2><label>What dish did you make?<input id="pd" name="d" required maxlength="70" placeholder="Chicken enchiladas"></label><label>Your name or family name<input id="pn" name="n" required maxlength="40"></label><label>Where are you cooking?<input id="pw" name="w" required maxlength="50" placeholder="Leeds, England"></label><label>What did you change?<input id="pc" name="c" required maxlength="120" placeholder="Roasted sweet potato instead of chicken"></label><label>Why?<textarea id="py" name="y" rows="2" maxlength="300" placeholder="My sister stopped eating meat, and now everybody asks for these."></textarea></label><label>Is there a trick to it?<textarea id="pk" name="k" rows="2" maxlength="300" placeholder="Warm the tortillas first so they don’t crack."></textarea></label><button class="pri">Pass it on</button><span id="pMsg" role="status" class="small"></span></form><section><h2>Where dishes have been</h2><div class="chain">${p.map(x => `<div class="card"><b>${esc(x.d || 'A family dish')}</b> <span class="small">${esc(x.n)}${x.me ? ' (you)' : ''}, ${esc(x.w)}</span><p><b>Changed:</b> ${esc(x.c)}</p>${x.y ? `<p>${esc(x.y)}</p>` : ''}${x.k ? `<p><b>The trick:</b> ${esc(x.k)}</p>` : ''}</div>`).join('') || '<div class="card mint"><b>Nobody’s passed one on yet</b><p>Go first. Swap a spice, trade a filling or try your grandma’s shortcut, then tell us how it went.</p></div>'}</div><div class="row" style="margin-top:14px"><button class="man" data-share="">Invite the next cook</button></div></section></div>${v.length ? `<section style="margin-top:40px"><h2>Family versions</h2><div class="cards grid" style="margin-top:14px">${v.map(fam).join('')}</div></section>` : ''}</div>`;
  },

  /* ---- Meal Task Manager (#hands) ---- */
  hands() {
    return `<div class="w sec"><h1>Meal Task Manager</h1><p>Tamales for forty? Cookies for the whole class? Tell us who’s in the kitchen and we’ll find everyone something to do.</p><div class="g two" style="margin-top:22px"><section class="card g" style="align-content:start"><h2>Who’s helping?</h2><div>${crew.who.map((p, x) => `<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line);padding:6px 0"><b>${esc(p.n)}${p.k ? ' <span class="small">(kid)</span>' : ''}</b><button data-delw="${x}" aria-label="Remove ${esc(p.n)}">Remove</button></div>`).join('') || '<p class="small">Add a helper below.</p>'}</div><form id="wForm" class="g"><label>Name<input id="wn" name="n" required maxlength="24"></label><label class="row"><input id="wk" type="checkbox" name="k" style="width:26px;min-height:26px"> This helper is a kid</label><button>Add helper</button></form><label>What are we making?<select id="plan">${Object.entries(
      PLANS
    )
      .map(([k, p]) => `<option value="${k}" ${crew.plan === k ? 'selected' : ''}>${p[0]}</option>`)
      .join(
        ''
      )}</select></label><button class="pri" data-assign>Divvy it up</button></section><section class="card" id="jobs"></section></div>${more('hands')}</div>`;
  },

  /* ---- Kitchen clock (#timers) ---- */
  timers() {
    return `<div class="w sec"><h1>Kitchen clock</h1><p>One timer for the oven, one for the rice, one for whoever is hogging the mixer. Keep this page open so you can hear them.</p><div class="g two" style="margin-top:22px"><form class="card g" id="tForm" style="align-content:start"><h2>Start a timer</h2><label>What’s cooking?<input id="tl" name="l" maxlength="40" placeholder="Bread in the oven"></label><div class="row" style="flex-wrap:nowrap"><label>Hours<input id="th" name="h" type="number" min="0" max="23" value="0"></label><label>Minutes<input id="tmn" name="m" type="number" min="0" max="59" value="10"></label></div><button class="pri">Start</button><div class="row">${[1, 5, 10, 15, 30, 45].map(n => `<button type="button" data-timer="${n}" data-label="${n} minute timer">${n} min</button>`).join('')}</div></form><div class="g" style="align-content:start"><div id="tList" class="g"></div><section class="card mint"><h2>When do I start?</h2><div class="row" style="flex-wrap:nowrap;margin-top:8px"><label>Eat at<input id="eat" type="time" value="18:30"></label><label>It takes (min)<input id="tak" type="number" min="1" value="75"></label></div><p class="big" style="font-size:clamp(30px,6vw,44px);margin-top:12px" id="startAt"></p><p class="small">We added 10 minutes, because somebody always calls right when you start.</p></section></div></div></div>`;
  }
};

/* The dishes in the Traveling Dishes photo row: different countries, and every time of day. */
const INSPIRE = [
  ['F-turkish-eggs', 'Breakfast'],
  ['F-korean-tacos', 'Lunch'],
  ['F-moroccan-lamb-tagine', 'Dinner'],
  ['F-berry-tart-with-shortbread-crust', 'Dessert'],
  ['F-pineapple-fried-rice', 'Dinner'],
  ['C-best-frittata-recipe', 'Brunch'],
  ['F-shrimp-ceviche-verde', 'Appetizer'],
  ['F-thai-green-curry', 'Dinner'],
  ['F-strawberry-shortcake', 'Dessert'],
  ['borscht', 'Lunch'],
  ['F-how-to-make-pupusas', 'Dinner'],
  ['C-veggie-breakfast-sandwich-recipe', 'Breakfast'],
  ['F-spanakopita-pie', 'Lunch'],
  ['F-chicken-korma', 'Dinner'],
  ['C-crispy-falafel-recipe', 'Snack'],
  ['F-mini-pavlovas-with-strawberry-rhubarb-mint', 'Dessert'],
  ['F-brazilian-fish-stew-aka-moqueca', 'Dinner'],
  ['F-longevity-noodles', 'Lunch'],
  ['F-cioppino-recipe', 'Dinner'],
  ['F-tiramisu', 'Dessert']
];

/* A row of photos that slides when you hover over either side. */
const slides = a =>
  `<section class="slides" aria-label="Dishes for inspiration"><button type="button" class="sl-l" data-slide="-1" aria-label="See earlier dishes">‹</button><div class="strip" id="strip" tabindex="0" role="group" aria-label="Dishes for inspiration">${a
    .map(([id, when]) => [rec(id), when])
    .filter(([r]) => r && P[r.p])
    .map(([r, when]) => `<a href="#recipe-${r.id}">${art(r.p, r.t, '')}<span><b>${r.t}</b><small>${r.w ? r.w + ' · ' : ''}${when}</small></span></a>`)
    .join('')}</div><button type="button" class="sl-r" data-slide="1" aria-label="See more dishes">›</button></section>`;

/* Hovering moves the row, faster near the edge. A tap or Enter jumps along. */
let slideBy = 0;
const slideStep = () => {
  const s = $('#strip');
  if (!slideBy || !s) return (slideBy = 0);
  s.scrollLeft += slideBy;
  requestAnimationFrame(slideStep);
};
document.addEventListener('pointermove', e => {
  const b = e.pointerType === 'mouse' && e.target.closest?.('[data-slide]'),
    was = slideBy;
  if (!b || matchMedia('(prefers-reduced-motion: reduce)').matches) return (slideBy = 0);
  const r = b.getBoundingClientRect(),
    d = +b.dataset.slide,
    near = d > 0 ? (e.clientX - r.left) / r.width : (r.right - e.clientX) / r.width;
  slideBy = d * (3 + 9 * Math.min(1, Math.max(0, near)));
  if (!was) requestAnimationFrame(slideStep);
});
document.addEventListener('pointerleave', () => (slideBy = 0));
document.addEventListener('click', e => {
  const b = e.target.closest('[data-slide]'),
    s = $('#strip');
  if (!b || !s) return;
  slideBy = 0;
  s.scrollBy({ left: b.dataset.slide * s.clientWidth * 0.8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});

/* One plate on the home page table. */
const plate = ([k, f]) => `<a class="pl" href="#food-${k}"><span>${plateSvg(DRAW[k])}</span>${f[0]}</a>`;

/* The “Surprise me” plate. */
const LUCKY =
  '<button class="pl" data-lucky><span><svg viewBox="10 10 180 184" aria-hidden="true"><circle cx="100" cy="107" r="85" fill="#12352a33"/><circle cx="100" cy="100" r="84" fill="#fff"/><path d="M36 122a64 60 0 0 1 128 0z" fill="#d6382b"/><rect x="26" y="121" width="148" height="13" rx="6.500" fill="#12352a"/><circle cx="100" cy="56" r="9" fill="#12352a"/><path d="M86 90c0-15 27-15 27 0 0 10-13 9-13 18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="116" r="4" fill="#fff"/></svg></span>Surprise me</button>';

/* The table of plates. */
const plates = (t, not) =>
  `<h2 style="margin-top:44px">${t}</h2><div class="table" style="margin-top:14px">${Object.entries(FOOD).map(plate).join('')}${LUCKY}</div>`;

/* Suggested recipes at the bottom of a page. */
const more = c =>
  `<section style="margin-top:44px"><h2>${c === 'festival' ? 'Dishes worth gathering for' : c === 'same' ? 'A taste of everywhere' : 'Try one of these'}</h2><div class="cards grid" style="margin-top:14px">${way(
    c
  )
    .map(card)
    .join('')}</div></section>`;

/* Job lists for Meal Task Manager: [job, is it for a kid?]. */
const PLANS = {
  tamales: [
    'Tamales',
    [
      ['Soak the corn husks in hot water', 0],
      ['Pat the cooled husks dry with a towel', 1],
      ['Cook the filling', 0],
      ['Beat the masa with the mixer until it’s fluffy', 0],
      ['Spread masa on the husks', 1],
      ['Spoon in the filling, once it has cooled', 1],
      ['Fold and tie them', 0],
      ['Load the steamer and watch the heat', 0],
      ['Official tamale counter', 1],
      ['Wash up the first round, knives too', 0]
    ]
  ],
  pierogi: [
    'Pierogi',
    [
      ['Boil and drain the potatoes', 0],
      ['Mash the potatoes, once they’re cool to touch', 1],
      ['Fry the onions', 0],
      ['Mix and rest the dough', 0],
      ['Roll the dough thin', 0],
      ['Press out circles with a cookie cutter', 1],
      ['Fill and pinch', 1],
      ['Boil in batches', 0],
      ['Line up trays for the freezer', 1]
    ]
  ],
  cookies: [
    'Decorated cookies',
    [
      ['Beat the butter and sugar with the mixer', 0],
      ['Stir in the flour', 1],
      ['Roll it out', 1],
      ['Press out shapes with cookie cutters', 1],
      ['Run the oven', 0],
      ['Stir the icing colors', 1],
      ['Decorate, once they’re cool', 1],
      ['Sprinkle boss', 1],
      ['Pack the boxes', 1]
    ]
  ],
  dinner: [
    'A regular weeknight dinner',
    [
      ['Wash the vegetables', 1],
      ['Chop with the sharp knife', 0],
      ['Cook the main dish', 0],
      ['Stir the hot pan and taste', 0],
      ['Set the table', 1],
      ['Pour the cold water', 1],
      ['Clear the plates', 1],
      ['Wash the knives and hot pans', 0]
    ]
  ]
};

/* Fill in the details each recipe needs. */
for (const r of R) if (r.st) PLANS[r.id] = [r.t, r.st.map(s => [s[0], s[2]])];

/* The Holiday Features: details, plan and kids’ activity for each holiday. */
const FEST = {
  diwali: {
    t: 'Diwali',
    k: 'ball',
    bg: '#6a4b9a',
    r: 'ladoo',
    d: 'The festival of lights, kept by Hindu, Jain and Sikh families and many others. Homes glow with small lamps, and boxes of sweets go back and forth between neighbors.',
    m: 'coconut ladoo, something salty to go with the sweets, and hot tea.',
    s: 'devotional songs, then Bollywood favorites once the cousins arrive.',
    plan: [
      [-7, 'Write the guest list and order sweets boxes.'],
      [-3, 'Shop for coconut, condensed milk and cardamom.'],
      [-1, 'Roll the ladoo and chill them. Tidy the front step.'],
      [0, 'Set out lamps safely, away from curtains and small hands. Deliver sweets next door.']
    ],
    kid: [
      'A paper lantern to hang in the window.',
      'Roll the ladoo in coconut.',
      'Ask someone about the brightest Diwali they remember.'
    ]
  },
  eid: {
    t: 'Eid al-Fitr',
    k: 'maam',
    bg: '#1f7a4d',
    r: 'maamoul',
    d: 'The celebration at the end of Ramadan. After a month of fasting there are morning prayers, visits, new clothes and plates of buttery cookies. The date depends on the moon.',
    m: 'date-filled ma’amoul, fresh fruit, and coffee or mint tea.',
    s: 'takbirat in the morning, and oud or family favorites in the afternoon.',
    plan: [
      [-7, 'Find a cookie mold, or plan to use a fork.'],
      [-3, 'Shop for semolina, dates and good butter.'],
      [-2, 'Bake with company. Many hands make light work.'],
      [0, 'Fill a plate for every visitor, and one for a neighbor.']
    ],
    kid: [
      'A crescent moon garland.',
      'Press patterns into the cookies.',
      'Ask what someone’s first Eid morning felt like.'
    ]
  },
  muertos: {
    t: 'Día de los Muertos',
    k: 'bun',
    bg: '#c65a1e',
    r: 'pan-de-muerto',
    d: 'On November 1 and 2, Mexican families welcome back the memory of people they love, with photos, marigolds, candles and a sweet, orange-scented bread.',
    m: 'pan de muerto, hot chocolate, and a favorite dish of someone you miss.',
    s: 'the songs they used to sing. Mariachi or son jarocho if you’re not sure.',
    plan: [
      [-7, 'Gather photos and stories.'],
      [-2, 'Shop for flour, oranges, anise and flowers.'],
      [-1, 'Make the dough. It likes a slow, overnight rise.'],
      [0, 'Bake, brush with butter and sugar, and share it while you tell stories.']
    ],
    kid: [
      'Paper marigolds from tissue paper.',
      'Sprinkle the sugar.',
      'Tell a funny story about someone in a photo.'
    ]
  },
  jul: {
    t: 'Danish Christmas Eve',
    k: 'bowl',
    bg: '#a9354b',
    r: 'risalamande',
    d: 'In Denmark, Christmas dinner ends with cold rice pudding, warm cherry sauce and a game. One whole almond is hidden in the bowl, and whoever finds it wins a small present.',
    m: 'risalamande with cherry sauce, after a long and happy dinner.',
    s: 'carols, sung while walking around the tree hand in hand.',
    plan: [
      [-7, 'Pick a small almond prize.'],
      [-2, 'Shop for rice, cream, almonds and cherries.'],
      [-1, 'Cook the rice porridge and chill it.'],
      [
        0,
        'Fold in the cream, hide the almond and warm the cherries. Skip the nut if there are allergies or very little ones.'
      ]
    ],
    kid: [
      'Woven paper hearts.',
      'Hide the almond and keep a straight face.',
      'Ask everyone about the best present they ever gave.'
    ]
  }
};

/* A plan date in words. */
const when = n => {
  const l = n === 0 ? 'The day' : n === -1 ? 'The day before' : -n + ' days before';
  if (!/^\d{4}-\d\d-\d\d$/.test(fest.date)) return l;
  const [y, m, d] = fest.date.split('-').map(Number);
  return (
    l +
    ', ' +
    new Date(y, m - 1, d + n).toLocaleDateString(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    })
  );
};
