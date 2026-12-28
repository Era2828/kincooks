/* ============================================================================
   KINCOOKS  |  PAGES
   One function for each main page: recipes, countries, Her Handful, Pass the Spoon, festivals, timers and more.
   ============================================================================
   In this file:
     KIN       Family members you can nominate.
     pre, ver  Details carried between pages.
     V         The pages. Each function returns the HTML for one page.
     plate     One plate on the home page table.
     LUCKY     The “Surprise me” plate.
     plates    The table of plates.
     more      Suggested recipes at the bottom of a page.
     PLANS     Job lists for Many Hands: [job, is it for a kid?].
     FEST      The Festival Table: details, plan and kids’ activity for each holiday.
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
      'What sounds good?',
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

  /* ---- Countries (#world) ---- */
  world() {
    return `<div class="w sec"><h1>Around the world</h1><p style="margin-bottom:26px">Food doesn’t care much for borders, and plenty of these dishes have more than one home. Pick a place to start.</p>${Object.entries(
      WORLD
    )
      .map(
        ([g, c]) =>
          `<h2>${g}</h2><div class="ctry">${c
            .map(x => {
              const a = inC(x);
              return `<a href="#country-${slug(x)}">${tile([...a].reverse())}<span><b>${x}</b><br><span class="small">${a.length} recipe${a.length > 1 ? 's' : ''}</span></span></a>`;
            })
            .join('')}</div>`
      )
      .join(
        ''
      )}<div class="card mint"><h2>Don’t see your country?</h2><p style="margin-bottom:14px">We’re only getting started. Add a recipe from home and help fill the map.</p><a class="btn pri" href="#box">Add your recipe</a></div></div>`;
  },

  /* ---- One country (#country) ---- */
  country(id) {
    const c = Object.values(WORLD)
      .flat()
      .find(x => slug(x) === id);
    if (!c) return V.world();
    const g = cuisine(c),
      n = WORLD[g].filter(x => x !== c);
    return `<div class="w sec"><a href="#world">All countries</a><h1 style="margin-top:12px">${c}</h1><p>${g} cooking. Open a dish to read where it came from.</p><div class="cards" style="margin-top:24px">${inC(c).map(card).join('')}</div>${n.length ? `<h2 style="margin-top:40px">Nearby kitchens</h2><div class="ctry">${n.map(x => `<a href="#country-${slug(x)}">${tile(inC(x))}<b>${x}</b></a>`).join('')}</div>` : ''}</div>`;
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
      .filter(k => !P[k][0].startsWith('pexels:'))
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
      )}</ul></section></div><p class="small" style="margin-top:20px">The dish histories are short on purpose. Food stories get retold and argued over, so where something’s a legend, we say so.</p></div>`;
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
      )}${r.e ? ' · ' + EFF[r.e] : ''}${r.time ? ', ' + r.time : ''}</p>${r.d ? `<p style="margin-top:10px">${r.d}</p>` : ''}${kids ? '' : `<p class="stars" style="margin-top:8px">${avg(id)}</p>`}<div class="row" style="margin-top:14px">${keepBtn('r:' + id, 1)}${r.ing ? `<button data-p="shop" data-v="r:${id}">Add to a shopping list</button>` : ''}</div></div>${r.url ? `<a class="btn pri" href="${r.url}" target="_blank" rel="noopener">Get the recipe at ${r.by}</a><p class="small">Recipe credit: ${r.by}, <a href="${r.home || r.url}" target="_blank" rel="noopener">${new URL(r.url).hostname.replace('www.', '')}</a>.${r.pop ? ` Home cooks there gave it ${r.pop[0]} out of 5 across ${r.pop[1]} votes when we looked in December 2026.` : ''}</p>` : '<p class="small">Recipe credit: the KinCooks kitchen.</p>'}${kids ? '' : `<div class="card mint"><h3>Send it to someone you love</h3><div class="share" data-sid="${id}">${shareSet(id).html}</div></div>`}</div>
<div class="g"><section class="card" style="border-color:var(--mango)"><h2>${r.h ? 'A little history' : 'Know the story?'}</h2><p>${r.h || 'Who taught you this dish, and where did it come from? Tell us when you share your version, and we’ll all learn something.'}</p></section>${kids ? '' : yours(r)}${
      r.ing
        ? `<section class="card"><div class="row" style="justify-content:space-between"><h2>What you’ll need</h2><button data-us>${us ? 'Show grams' : 'Show cups'}</button></div><div class="row" style="margin-top:8px"><button data-sv="-1" aria-label="Fewer">−</button><b>${n} ${r.un}</b><button data-sv="1" aria-label="More">+</button>${m !== 1 ? '<button data-sv="0">Reset</button>' : ''}</div><ul class="ing">${r.ing.map(x => `<li><b>${amt(x, m)}</b><span>${x.x}</span></li>`).join('')}</ul><p class="small" style="margin-top:10px"><b>Contains:</b> ${r.al}. Always check your labels.${m > 2 ? ' For big batches, cook in more than one pan and go by how it looks, not only the clock.' : ''}</p></section>
<section class="card"><h2>Here’s how</h2><ol class="steps">${r.st.map(([t, mn, k], x) => `<li><div>${t}${mn ? `<br><button data-timer="${mn}" data-label="${esc(r.t)}, step ${x + 1}">Start ${mn} min timer</button>` : ''}${k ? '<div class="kid" style="padding:8px 14px 5px;margin-top:8px;border-radius:12px"><b>Kid job</b></div>' : kids ? '<p class="small"><b>Grown-up job</b></p>' : ''}</div></li>`).join('')}</ol><div class="row" style="margin-top:18px">${kids ? '' : `<button class="man" data-divvy="${id}">Divvy up these jobs</button>`}</div></section>`
        : `<section class="card"><h2>Before you head over</h2><p>This recipe belongs to ${r.by}, so the full version lives on their site. Read it all the way through first, then come back for a timer and a helper or two.</p><div class="row" style="margin-top:14px"><a class="btn" href="#timers">Open timers</a><a class="btn" href="#hands">Divvy up jobs</a></div></section>`
    }${kids ? '' : reviews(id)}</div></div></div>`;
  },

  /* ---- The family recipe box (#box) ---- */
  box() {
    const vr = rec(ver);
    const a = all()
      .flatMap(u => (u.f || []).map(x => ({ ...x, me: u.id === (uid || 'me') })))
      .sort((a, b) => (+b.at || 0) - (+a.at || 0));
    return `<div class="w sec"><h1>The family recipe box</h1><p>The stained card in the drawer. The one your uncle won’t write down. Put it here, so it’s never lost and somebody new gets to love it.</p><div class="g two" style="margin-top:22px"><form class="card g" id="fForm"><h2>Add your recipe</h2>${vr ? `<p class="small">This is your family’s version of <b>${vr.t}</b>.</p>` : ''}<label>What’s it called?<input id="ft" name="t" required maxlength="70" placeholder="Nana’s Sunday beans" value="${vr ? esc('Our ' + vr.t.toLowerCase()) : ''}"></label><label>What kind of food is it?<select id="fk" name="k">${Object.entries(
      FOOD
    )
      .map(
        ([k, v]) => `<option value="${k}" ${(vr ? vr.f : 'mains') === k ? 'selected' : ''}>${v[0]}</option>`
      )
      .join(
        ''
      )}</select></label><label>Your name or family name<input id="fn" name="n" required maxlength="40"></label><label>Where’s it from?<input id="fw" name="w" maxlength="50" placeholder="Oaxaca, by way of Ohio"></label><label>What goes in it?<textarea id="fi" name="i" rows="4" required maxlength="1200" placeholder="One line for each ingredient"></textarea></label><label>How do you make it?<textarea id="fs" name="s" rows="5" required maxlength="2500"></textarea></label><label>What’s the story?<textarea id="fy" name="y" rows="2" maxlength="500" placeholder="Who made it, and when?"></textarea></label><label>Got a photo or a video?<input id="fp" name="file" type="file" accept="image/*,video/mp4,video/quicktime,video/webm"></label><p class="small">Please share your own recipe and photo, in your own words, and mention common allergens like nuts, milk, eggs or wheat.</p><button class="pri">Put it in the box</button><span id="fMsg" role="status" class="small"></span></form><section><h2>In the box</h2><div class="chain">${a.map(x => `<details class="card"><summary style="cursor:pointer"><b>${esc(x.t)}</b> <span class="small">${esc(x.n)}${x.w ? ', ' + esc(x.w) : ''}</span></summary><div style="white-space:pre-wrap;overflow-wrap:anywhere;margin-top:12px">${media(x, 'fmed')}${x.y ? `<p>${esc(x.y)}</p><br>` : ''}<b>You’ll need</b>\n${esc(x.i)}\n\n<b>Here’s how</b>\n${esc(x.s)}</div><button data-p="grabbox" data-v="${+x.at}" style="margin-top:12px">Save to my cookbook</button> ${x.me ? `<button data-delf="${+x.at}" style="margin-top:12px">Remove mine</button>` : ''}</details>`).join('') || '<div class="card mint"><h3>It’s empty, for now</h3><p>Every good recipe box starts with one card.</p></div>'}</div><div class="row" style="margin-top:14px"><button class="man" data-share="app">Invite your family</button></div></section></div></div>`;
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

  /* ---- Her Handful (#handful) ---- */
  handful() {
    return `<div class="w sec"><h1>Her Handful</h1><p>“How much flour?” “Oh, a handful.” Weigh her handful, her cup or her ladle once, and you’ll have it forever.</p><div class="g two" style="margin-top:22px"><form class="card g" id="mForm"><h2>Weigh it once</h2><label>Whose is it?<input id="mw" name="who" required maxlength="30" placeholder="Grandma"></label><label>What do they measure with?<select id="mt" name="tool"><option>handful</option><option>pinch</option><option>favorite cup</option><option>ladle</option><option>big spoon</option></select></label><label>What’s in it?<input id="mi" name="what" required maxlength="30" placeholder="flour"></label><label>Weigh it three times, in grams<div class="row" style="flex-wrap:nowrap"><input id="g1" name="g1" type="number" min="0.1" max="5000" step="0.1" required aria-label="First try"><input id="g2" name="g2" type="number" min="0.1" max="5000" step="0.1" aria-label="Second try"><input id="g3" name="g3" type="number" min="0.1" max="5000" step="0.1" aria-label="Third try"></div></label><p class="small">Nobody’s handful is the same twice. We’ll use the average.</p><button class="pri">Save this measure</button><a class="btn" href="#measure">Open the measuring calculator</a></form>
<div class="g"><section class="card mint"><h2>Turn it into a recipe</h2><div class="g" style="margin-top:8px"><label>Measure<select id="cm">${meas.map((m, x) => `<option value="${x}">${esc(m.who)}’s ${esc(m.tool)} of ${esc(m.what)}, ${+m.g} g${m.sample ? ' (example)' : ''}</option>`).join('')}</select></label><div class="row" style="flex-wrap:nowrap"><label>How many?<input id="cn" type="number" min="0.25" step="0.25" value="3"></label><label>Feeds<input id="cf" type="number" min="1" value="4"></label><label>Now for<input id="ct" type="number" min="1" value="40"></label></div></div><p class="big" id="cr" style="margin-top:14px"></p><p id="cs"></p></section>
<section class="kid"><h2>Measuring scientist</h2><p>Grab a handful of something dry. Guess what it weighs, then put it on the scale.</p><div class="row" style="flex-wrap:nowrap;margin-top:10px"><label>My guess (g)<input id="kg" type="number" min="0"></label><label>The scale says<input id="kr" type="number" min="0"></label></div><p id="ko" role="status" style="margin-top:10px;font-weight:700"></p></section>
<section class="card"><h3>Your family measures</h3>${meas.map((m, x) => `<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line);padding:8px 0"><span>${esc(m.who)}’s ${esc(m.tool)} of ${esc(m.what)}: <b>${+m.g} g</b>${m.sample ? ' (example)' : ''}</span><button data-delm="${x}" aria-label="Remove">Remove</button></div>`).join('') || '<p class="small">Nothing saved yet.</p>'}</section></div></div>${more('handful')}</div>`;
  },

  /* ---- Pass the Spoon (#pass) ---- */
  pass() {
    const p = all()
      .flatMap(u => (u.p || []).map(x => ({ ...x, me: u.id === (uid || 'me') })))
      .sort((a, b) => (+a.at || 0) - (+b.at || 0));
    return `<div class="w sec"><h1>Pass the Spoon</h1><p>We start with <a href="#recipe-rice-pudding">plain rice pudding</a>. You cook it, change one thing, tell us why, and hand it on. Let’s see where it ends up.</p><div class="g two" style="margin-top:22px"><form class="card g" id="pForm"><h2>Your turn with the spoon</h2><label>Your name or family name<input id="pn" name="n" required maxlength="40"></label><label>Where are you cooking?<input id="pw" name="w" required maxlength="50" placeholder="Leeds, England"></label><label>The one thing you changed<input id="pc" name="c" required maxlength="120" placeholder="Coconut milk instead of dairy"></label><label>Why?<textarea id="py" name="y" rows="2" maxlength="300" placeholder="It’s how my auntie made it on rainy days."></textarea></label><button class="pri">Pass it on</button><span id="pMsg" role="status" class="small"></span></form><section><h2>The spoon’s journey</h2><div class="chain"><div class="card mint"><b>The KinCooks kitchen</b><p>Plain rice pudding, with cinnamon on top.</p></div>${p.map(x => `<div class="card"><b>${esc(x.n)}${x.me ? ' (you)' : ''}</b> <span class="small">${esc(x.w)}</span><p><b>Changed:</b> ${esc(x.c)}</p>${x.y ? `<p>${esc(x.y)}</p>` : ''}</div>`).join('') || '<p class="small">The spoon’s still on our counter. Come and take it.</p>'}</div><div class="row" style="margin-top:14px"><button class="man" data-share="rice-pudding">Invite the next cook</button></div></section></div><section class="kid" style="margin-top:20px"><h2>You choose the change</h2><p>Spin for an idea, then draw a stamp for it in a paper passport.</p><div class="row" style="margin-top:10px"><button data-spin>Give me an idea</button><b id="spin" role="status"></b></div></section>${more('pass')}</div>`;
  },

  /* ---- Culture night (#same) ---- */
  same() {
    const D = R.filter(r => r.c === 'same');
    const per = Math.max(1, Math.ceil(9 / Math.max(1, sel.length)));
    return `<div class="w sec"><h1>Same but Different</h1><p>Everybody makes dumplings. Nobody makes them the same. Invite a few friends, have each one bring theirs, and let the table do the talking.</p><div class="g two" style="margin-top:22px"><section class="card"><h2>Plan a dumpling night</h2><label style="margin:10px 0">How many are coming?<input id="gn" type="number" min="1" max="100" value="${guests}"></label>${D.map(r => `<label class="row" style="font-weight:400;padding:8px 0;flex-wrap:nowrap"><input type="checkbox" data-sel="${r.id}" ${sel.includes(r.id) ? 'checked' : ''} style="width:26px;min-height:26px;flex:none"> ${r.t} <span class="small">${r.w}</span></label>`).join('')}<p class="big" id="sameN" style="margin-top:12px"></p><p id="sameT"></p></section><section class="card mint"><h2>Stories to pass around</h2><ul style="padding-left:20px;margin:10px 0 0"><li>Who taught you to fold these?</li><li>What was the kitchen like?</li><li>What does your family always argue about?</li><li>What do you eat them with that nobody else does?</li><li>What would you put in one if no one was watching?</li></ul></section></div><section class="kid" style="margin-top:20px"><h2>Tasting bingo</h2><p>Tap a square when you’ve done it. Three in a row wins the last dumpling.</p><div class="bingo">${['I tried a new one', 'Mine has 5 folds', 'I asked for a story', 'I liked a surprise', 'I said thank you in a new language', 'I found it on a map', 'I helped set the table', 'I folded one all by myself', 'I’d eat it again'].map(t => `<button aria-pressed="false" data-bingo>${t}</button>`).join('')}</div><p id="bingoMsg" role="status" style="font-weight:700;margin-top:10px"></p></section>${more('same')}</div>`;
  },

  /* ---- Many Hands (#hands) ---- */
  hands() {
    return `<div class="w sec"><h1>Many Hands</h1><p>Tamales for forty? Cookies for the whole class? Tell us who’s in the kitchen and we’ll find everyone something to do.</p><div class="g two" style="margin-top:22px"><section class="card g" style="align-content:start"><h2>Who’s helping?</h2><div>${crew.who.map((p, x) => `<div class="row" style="justify-content:space-between;border-bottom:1px solid var(--line);padding:6px 0"><b>${esc(p.n)}${p.k ? ' <span class="small">(kid)</span>' : ''}</b><button data-delw="${x}" aria-label="Remove ${esc(p.n)}">Remove</button></div>`).join('') || '<p class="small">Add a helper below.</p>'}</div><form id="wForm" class="g"><label>Name<input id="wn" name="n" required maxlength="24"></label><label class="row"><input id="wk" type="checkbox" name="k" style="width:26px;min-height:26px"> This helper is a kid</label><button>Add helper</button></form><label>What are we making?<select id="plan">${Object.entries(
      PLANS
    )
      .map(([k, p]) => `<option value="${k}" ${crew.plan === k ? 'selected' : ''}>${p[0]}</option>`)
      .join(
        ''
      )}</select></label><button class="pri" data-assign>Divvy it up</button></section><section class="card" id="jobs"></section></div>${more('hands')}</div>`;
  },

  /* ---- Festival Table (#festival) ---- */
  festival() {
    const f = FEST[fest.id] || FEST.diwali;
    return `<div class="w sec"><h1>Festival Table</h1><p>Every family keeps a holiday its own way. Here’s a gentle place to start, with a recipe to go with it.</p><div class="chips" style="margin-top:16px">${Object.entries(
      FEST
    )
      .map(([k, v]) => `<button data-fest="${k}" aria-pressed="${fest.id === k}">${v.t}</button>`)
      .join(
        ''
      )}</div><div class="g two"><section class="g" style="align-content:start"><div>${art(rec(f.r).p, f.t, 'wide')}<div style="margin-top:8px">${shot(rec(f.r).p)}</div></div><div><h2>${f.t}</h2><p>${f.d}</p><p style="margin-top:10px"><b>On the table:</b> ${f.m}</p><p style="margin-top:10px"><b>In the air:</b> ${f.s}</p></div><div class="row"><a class="btn pri" href="#recipe-${f.r}">See the recipe</a></div></section><section class="card"><h2>Your calm-kitchen plan</h2><label style="margin-top:8px">When are you celebrating?<input id="fd" type="date" value="${esc(fest.date)}"></label><div class="tl">${f.plan.map(([n, t]) => `<div><b>${when(n)}</b><p>${t}</p></div>`).join('')}</div></section></div><section class="kid" style="margin-top:20px"><h2>One craft, one job, one story</h2><p><b>Make:</b> ${f.kid[0]}</p><p><b>Help:</b> ${f.kid[1]}</p><p><b>Tell:</b> ${f.kid[2]}</p></section><section class="card mint" style="margin-top:20px"><h2>Do you keep this day?</h2><p>We’d much rather hear it from you. Open the recipe and tell us how your family really does it.</p></section>${more('festival')}</div>`;
  },

  /* ---- Kitchen clock (#timers) ---- */
  timers() {
    return `<div class="w sec"><h1>Kitchen clock</h1><p>One timer for the oven, one for the rice, one for whoever is hogging the mixer. Keep this page open so you can hear them.</p><div class="g two" style="margin-top:22px"><form class="card g" id="tForm" style="align-content:start"><h2>Start a timer</h2><label>What’s cooking?<input id="tl" name="l" maxlength="40" placeholder="Bread in the oven"></label><div class="row" style="flex-wrap:nowrap"><label>Hours<input id="th" name="h" type="number" min="0" max="23" value="0"></label><label>Minutes<input id="tmn" name="m" type="number" min="0" max="59" value="10"></label></div><button class="pri">Start</button><div class="row">${[1, 5, 10, 15, 30, 45].map(n => `<button type="button" data-timer="${n}" data-label="${n} minute timer">${n} min</button>`).join('')}</div></form><div class="g" style="align-content:start"><div id="tList" class="g"></div><section class="card mint"><h2>When do I start?</h2><div class="row" style="flex-wrap:nowrap;margin-top:8px"><label>Eat at<input id="eat" type="time" value="18:30"></label><label>It takes (min)<input id="tak" type="number" min="1" value="75"></label></div><p class="big" style="font-size:clamp(30px,6vw,44px);margin-top:12px" id="startAt"></p><p class="small">We added 10 minutes, because somebody always calls right when you start.</p></section></div></div></div>`;
  }
};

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
  `<section style="margin-top:44px"><h2>${c === 'festival' ? 'Dishes worth gathering for' : 'Try one of these'}</h2><div class="cards grid" style="margin-top:14px">${way(c)
    .map(card)
    .join('')}</div></section>`;

/* Job lists for Many Hands: [job, is it for a kid?]. */
const PLANS = {
  tamales: [
    'Tamales',
    [
      ['Soak and dry the corn husks', 1],
      ['Cook the filling', 0],
      ['Beat the masa until it’s fluffy', 0],
      ['Spread masa on the husks', 1],
      ['Spoon in the filling', 1],
      ['Fold and tie', 0],
      ['Load and watch the steamer', 0],
      ['Official tamale counter', 1],
      ['Wash up the first round of bowls', 0]
    ]
  ],
  pierogi: [
    'Pierogi',
    [
      ['Boil and drain the potatoes', 0],
      ['Mash the potatoes', 1],
      ['Fry the onions', 0],
      ['Mix and rest the dough', 0],
      ['Roll the dough thin', 0],
      ['Cut circles with a glass', 1],
      ['Fill and pinch', 1],
      ['Boil in batches', 0],
      ['Line up trays for the freezer', 1]
    ]
  ],
  cookies: [
    'Decorated cookies',
    [
      ['Mix the dough', 0],
      ['Roll it out', 0],
      ['Cut the shapes', 1],
      ['Run the oven', 0],
      ['Mix icing colors', 1],
      ['Decorate', 1],
      ['Sprinkle boss', 1],
      ['Pack the boxes', 0]
    ]
  ],
  dinner: [
    'A regular weeknight dinner',
    [
      ['Wash the vegetables', 1],
      ['Chop', 0],
      ['Cook the main dish', 0],
      ['Stir and taste', 0],
      ['Set the table', 1],
      ['Pour the water', 1],
      ['Clear the plates', 1],
      ['Wash up', 0]
    ]
  ]
};

/* Fill in the details each recipe needs. */
for (const r of R) if (r.st) PLANS[r.id] = [r.t, r.st.map(s => [s[0], s[2]])];

/* The Festival Table: details, plan and kids’ activity for each holiday. */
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
