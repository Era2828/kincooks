/* ============================================================================
   KINCOOKS  |  MY FAMILY
   Profiles for the grown-ups at home, linked to each other and to the kids, with a cooking level for each one.
   Everything here stays on this device, the same as kids’ profiles.
   ============================================================================
   In this file:
     ROLES     Who someone can be.
     LEVELS    Cooking levels: [name, hint, which recipes, easiest to hardest].
     HARD      Recipes that take practice. EASYR are the easy ones. The rest are in the middle.
     WOW       Easy dishes that look like you worked all day, and why.
     PRO       Big dishes for expert cooks, and what they test.
     hard      How hard a recipe is, from 1 to 3.
     fm        The family: everyone’s profile and who’s cooking now.
     lift      Nudges recipes at the cook’s level toward the top, on every idea page.
     famPicks  Recipes picked for one person.
     plan      The start-to-finish plan, with more help for new cooks.
     usTab     The My Family tab in My Cookbook.
   ============================================================================ */

/* Who someone can be. */
const ROLES = ['Dad', 'Mom', 'Stepdad', 'Stepmom', 'Grandpa', 'Grandma', 'Uncle', 'Aunt', 'Another grown-up'];

/* Cooking levels. The last part is how well easy, medium and hard recipes suit them. */
const LEVELS = [
  ['Never cooked', 'Cereal counts, right?', [3, -3, -9]],
  ['Beginner', 'I can follow a recipe if it’s simple.', [2.5, 0, -6]],
  ['Done some minor cooking', 'Eggs, pasta and the grill are fine.', [1.5, 1.5, -2]],
  ['Intermediate', 'I cook most weeks and like to try things.', [0, 2, 0.5]],
  ['Expert chef', 'Bring on the three-day recipe.', [-2.5, 0.5, 3]]
];

/* Recipes that take practice, by words in the name. */
const HARD =
  /tamales|croissant|wellington|xiaolongbao|har gow|ham sui gok|crystal dumplings|siu mai|zongzi|b[ûu]che|napoleon|kyiv|medovik|mole poblano|tres leches|sourdough|biryani|paella|moussaka$|pastitsio|cassoulet|kibbeh|pierogi|pelmeni|vareniki|momo$|jiaozi|potstickers|gnocchi with mushroom|potato gnocchi|malfatti|macaroni|pavlova|black forest|bouillabaisse|cioppino|laksa|khao soi|chicken pho|thieboudienne|ma.amoul|pan de muerto|paska|pide|injera|alfajores|koeksisters|umm ali|lamb kleftiko|roast turkey|seafood platter|pozole|cabbage rolls|goł|holubtsi|lasagna$|bobotie|empanadas mendocinas|eggs benedict|mignonette|three sauces|deep-fried oysters|fried oysters|flan p|salted caramel tart|milk tart|fruit cake|pumpkin cheesecake|basque|piroshki|samosas|tahdig|fesenjan|jollof for a crowd|rendang|naan|ricciarelli|torte|lamingtons|spanakopita|moin moin|cinnamon rolls/i;

/* The easy ones. */
const EASYR =
  /scrambled|fried eggs|poached eggs|baked eggs|egg sandwich|omelette|egg bites|egg muffins|breakfast muffins|frittata|strata|dip|hummus|baba|tzatziki|skordalia|cranberry sauce|pan con tomate|garlic bread|banana bread|soda bread|cornbread|quick bread|focaccia|no-knead crusty|chia|pudding cups|pudding pots|rice pudding|no-bake|ladoo|arroz con leche|kheer|mousse|crisp$|cobbler|baked apples|cookies|shortbread|blossoms|snickerdoodles|biscuits|tomato soup|lentil soup|broccoli soup|pumpkin soup|corn soup|potato soup|mushroom soup|minestrone|fried rice|spanish rice|rice and peas|chicken and rice|middle eastern rice|garlic noodles|sesame noodles|soba|pasta bake|mac and cheese|tuna mornay|potato bake|chickpea curry|dal$|shakshuka|turkish eggs|chilaquiles|breakfast tacos|burritos|quesad|enchiladas$|chili$|wings|garlic mushrooms|garlic prawns|garlic shrimp|gambas|saganaki|chimichurri|barramundi|sumac chicken|mojo chicken|shawarma bowls|rice bowls|stir.fry|beef and broccoli|bourbon chicken|salad|lettuce wraps|ceviche|tostadas|patatas|sukuma|githeri|mujadara|meatloaf|sheet-pan|pancakes|pikelets|french toast|baked feta|mum’s chicken|caprese|stuffed mushrooms|lemon bars|pound cake|banana cake|carrot cake|party pies|zucchini slice|peruvian chicken|berbere|tostones/i;

/* How hard a recipe is, from 1 to 3. */
const hard = r => r.e || (HARD.test(r.t) ? 3 : EASYR.test(r.t) ? 1 : 2);

/* Easy dishes that look like you worked all day, and why. */
const WOW = {
  'Baked feta dip with cherry tomatoes': 'Everything goes in one dish and the oven does the rest. It comes out bubbling.',
  'Chocolate mousse': 'It looks like a restaurant dessert, and you make it the day before.',
  Shakshuka: 'One pan, straight to the table. Nobody guesses it’s only eggs and tomatoes.',
  'Gambas al ajillo, Spanish garlic shrimp': 'Ten minutes in a pan, and the whole house smells amazing.',
  'Creamy garlic prawns': 'A fancy-looking sauce that’s mostly stirring.',
  'Chocolate pudding pots': 'Serve it in little glasses and it looks like you planned for days.',
  'Easy soda bread': 'Homemade bread with no yeast and no waiting.',
  'No-knead crusty bread': 'Stir it at night, bake it tomorrow. It cracks like bakery bread.',
  'Easy beef and broccoli stir-fry': 'Faster than takeout, and you cooked it.',
  'Sumac chicken': 'One pan, a bright pink spice and crispy skin.',
  'Berbere baked potatoes': 'Plain potatoes with an Ethiopian spice mix. People always ask what’s on them.',
  'Apple crisp': 'All the best parts of apple pie, with no crust to roll.',
  Hummus: 'Five minutes in a blender, and better than the tub.',
  'Stuffed mushrooms': 'Little bites that look like a party.',
  'Spanish garlic mushrooms': 'A tapas-bar dish with about five ingredients.',
  'Turkish eggs': 'A brunch-menu dish that’s really eggs on yogurt.',
  'Award winning chili': 'Hard to ruin, and it’s even better the next day.',
  'Best banana bread': 'One bowl, and the kids can mash.',
  'Peruvian chicken with green sauce': 'The sauce is a blender job, and it steals the show.',
  'Strawberry cobbler': 'Pour, scatter and bake. Serve it warm.'
};

/* Big dishes for expert cooks, and what they test. */
const PRO = {
  'Beef Wellington': 'Your timing. The pastry and the beef have to finish together.',
  'Soup dumplings (xiaolongbao)': 'Your pleats, and a broth that sets so you can wrap it.',
  Croissants: 'Patience and cold butter, over two days.',
  'Mole poblano': 'Balance. Toasted chiles, nuts and chocolate all have to agree.',
  'Seafood paella': 'Heat control, for a golden crust that isn’t burnt.',
  'Chicken cassoulet': 'Slow layering. Give it a whole day.',
  'Har gow shrimp dumplings': 'Thin, see-through wrappers, folded while they’re warm.',
  'Kyiv cake': 'Meringue, buttercream and a steady hand.',
  'Medovik honey cake': 'Ten thin layers, all the same size.',
  'Bûche de Noël': 'A sponge that rolls without cracking.',
  'Chicken biryani': 'Layers of rice and chicken that finish at the same moment.',
  'Khao soi': 'A curry base from scratch, and two kinds of noodles.',
  'Sourdough bread': 'Reading the dough and not the clock.',
  Thieboudienne: 'Stuffed fish, vegetables and rice, all from one pot.',
  Kibbeh: 'Shaping a shell thin enough to crisp.',
  Tamales: 'Light, airy masa, and enough stamina to wrap 40.',
  'Tahdig crispy rice': 'The flip. Everyone’s watching.',
  'Homemade potato gnocchi': 'A light touch. Too much flour and they’re bricks.',
  'Napoleon cake': 'Crisp layers that stay crisp under custard.',
  Injera: 'A batter that ferments for days and bubbles on cue.'
};

/* The family: everyone’s profile, and who’s cooking now. */
let fm = { list: [], on: '', ...load('family', {}) },
  fmEdit = '',
  fmTurn = 0,
  plans = load('plans', {});
const fmSave = () => save('family', fm),
  fmOn = () => (kids ? null : fm.list.find(p => p.id === fm.on)),
  fmName = p => NM(p.n),
  /* Linked both ways. */
  fmLinks = p => fm.list.filter(q => q.id !== p.id && (p.with.includes(q.id) || q.with.includes(p.id)));

/* Nudges recipes at the cook’s level toward the top. Used by the fridge and diet pages too. */
const lift = id => {
  const p = fmOn(),
    r = p && rec(id);
  return r ? LEVELS[p.lv][2][hard(r) - 1] : 0;
};

/* Recipes picked for one person: the show-stoppers for their level first. */
const famPicks = (p, n = 6) => {
  const fit = LEVELS[p.lv][2],
    list = p.lv < 3 ? WOW : p.lv === 4 ? PRO : {},
    seen = new Set();
  const rows = R.filter(r => {
    const t = r.t.replace(/&amp;/g, '&');
    return !seen.has(t) && seen.add(t) && (!Object.keys(list).length || list[t]);
  })
    .filter(r => !dnOn() || fits({ ...r, need: USUAL[r.t.replace(/&amp;/g, '&')] || [] }))
    .map(r => ({ r, f: r.f, cs: r.cs, why: list[r.t.replace(/&amp;/g, '&')], score: fit[hard(r) - 1] + daily(r.id + fmTurn) * 3 }));
  return mix(rows, n, 2);
};
const famCard = ({ r, why }, p) =>
  `<article class="rc frc"><a class="go" href="#recipe-${r.id}">${pic(r)}<div class="in"><h3>${r.t}</h3><p class="small">${[r.w, EFF[hard(r)]].filter(Boolean).join(' · ')}</p></div></a><div class="frd">${why ? `<p><b>${p.lv === 4 ? 'What it tests:' : 'Why it impresses:'}</b> ${why}</p>` : ''}<div class="row"><button class="pri" data-fm="plan" data-v="${r.id}">${p.lv < 3 ? 'Plan it with me' : 'Plan it'}</button>${keepBtn('r:' + r.id)}</div></div></article>`;

/* ---- The start-to-finish plan (#plan) ---- */

/* The steps. “t” is minutes before eating. New cooks (levels 0 and 1) get the “help” line. */
const planSteps = (r, lv, mins) => {
  const need = (USUAL[r.t.replace(/&amp;/g, '&')] || []).map(a => a[0].replace('!', '')),
    meat = need.flatMap(n => [...(HAS[n] || [])]),
    bake = ['bread', 'cakes', 'cookies', 'pies', 'casseroles'].includes(r.f) || /bake|roast/i.test(r.t),
    prep = lv < 2 ? 40 : lv === 2 ? 25 : 15,
    safe = need.some(n => /chicken|turkey/.test(n))
      ? 'Chicken and turkey are done at 165°F / 74°C in the thickest part.'
      : need.some(n => /^ground|sausage|chorizo/.test(n))
        ? 'Ground meat is done at 160°F / 71°C.'
        : meat.includes('fish')
          ? 'Fish is done at 145°F / 63°C, when it flakes with a fork.'
          : meat.includes('shellfish')
            ? 'Shrimp are done when they’re pink, curled and no longer see-through.'
            : meat.includes('meat')
              ? 'Whole cuts of beef, pork and lamb are safe at 145°F / 63°C, after resting for 3 minutes.'
              : '',
    s = [
      ['The day before', null, 'Read the whole recipe, start to finish.', 'Then read it again. Look up any word you don’t know. “Simmer” means small, lazy bubbles. “Boil” means big, busy ones. “Dice” means small cubes.'],
      ['The day before', null, `Check what you have, then shop. You’ll probably need ${need.join(', ') || 'what’s in the recipe'}.`, 'Check the salt, oil and spices too. Buy a little extra of anything you might burn, like garlic.'],
      ...(lv < 2 ? [['The day before', null, 'Tell everyone when dinner is, and pick something easy to go with it.', 'A bagged salad or good bread counts. One new dish at a time is plenty.']] : []),
      ['Get ready', mins + prep, 'Clear the counter, wash your hands and get out every pan and tool.', 'An empty sink and an empty trash can make everything easier. Keep a damp towel under the cutting board so it can’t slide.'],
      ['Get ready', mins + prep - 5, 'Measure and chop everything before you turn on the heat.', 'Put it all in little bowls, in the order you’ll use it. This is the one trick that makes new cooks look calm. Curl your fingertips in when you chop, and don’t rush.'],
      ...(bake ? [['Get ready', mins + 15, 'Turn on the oven so it’s hot when you’re ready.', 'Move the rack to the middle first. Most ovens need about 15 minutes to heat up.']] : []),
      ...(meat.includes('meat') || meat.includes('fish') || meat.includes('shellfish')
        ? [['Get ready', mins + 5, 'Keep raw meat and fish on their own board.', 'Wash your hands, the knife and the board before they touch anything else.']]
        : []),
      ['Cook', mins, 'Start cooking, and set a timer for each step.', 'Medium heat is your friend. If it’s smoking, turn it down or slide the pan off. You can always cook something longer, but you can’t unburn it.'],
      ['Cook', Math.max(10, Math.round(mins / 2)), 'Wash up while it cooks.', 'Your future self will thank you. Stay near the stove, though.'],
      ['Cook', 10, `Taste it${safe ? ' once it’s cooked through' : ''}.`, 'Flat? Add a pinch of salt. Heavy? Add a squeeze of lemon. Too salty? Add a splash of water or cream.'],
      ...(safe ? [['Cook', 8, `Check it’s done. ${safe}`, 'A cheap thermometer takes away all the guessing.']] : []),
      ['Serve', 5, 'Let it rest a few minutes while someone sets the table.', 'Resting keeps meat juicy, and it gives you time to breathe.'],
      ['Serve', 0, 'Add something fresh on top and bring it out.', 'Chopped herbs, a lemon wedge or a little cheese makes it look finished. Wipe the edge of the plate like the pros do.'],
      ['After', null, 'Write down one thing you’d change, and put the leftovers away within 2 hours.', 'Take a photo first. You made that.']
    ];
  if (lv === 4)
    s.splice(2, 0, [
      'The day before',
      null,
      'Get ahead: make your stock, marinades, doughs and fillings.',
      ''
    ]);
  return s;
};
const clock = (at, back) => {
  const [h, m] = at.split(':').map(Number),
    x = (((h * 60 + m - back) % 1440) + 1440) % 1440;
  return new Date(2000, 0, 1, Math.floor(x / 60), x % 60).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
};

/* The page. */
V.plan = id => {
  const r = rec(id),
    p = fmOn();
  if (!r) return V.recipes();
  const o = { at: '18:00', mins: MINS[r.t.replace(/&amp;/g, '&')] || (r.time ? 60 : 45), lv: p ? p.lv : 1, done: [], ...(plans[id] || {}) };
  if (p && plans[id]?.lv == null) o.lv = p.lv;
  const s = planSteps(r, +o.lv, +o.mins);
  let last = '';
  return `<div class="w sec"><a href="#recipe-${id}">Back to ${r.t}</a><h1 style="margin-top:12px">${p ? `${fmName(p)}’s plan` : 'Your plan'}: ${r.t}</h1><p>${+o.lv < 2 ? 'One step at a time, from “what do I buy?” to “who made this?” You’ve got this.' : 'Everything in order, so it all lands on the table together.'}</p><section class="card mint" style="margin-top:20px"><div class="g dgrid" style="margin-top:0"><label>When do you want to eat?<input type="time" data-plan="at" data-v="${id}" value="${esc(o.at)}" required></label><label>Cooking time in the recipe (minutes)<input type="number" min="5" max="720" step="5" data-plan="mins" data-v="${id}" value="${+o.mins}"></label><label>Cooking level<select data-plan="lv" data-v="${id}">${LEVELS.map((l, i) => `<option value="${i}" ${+o.lv === i ? 'selected' : ''}>${l[0]}</option>`).join('')}</select></label></div><p class="small" style="margin-top:12px">${r.url ? `Look up the cooking time in <a href="${r.url}" target="_blank" rel="noopener">the recipe</a> and put it here. We’ve guessed for now.` : 'Change the cooking time if your recipe says something different.'}</p><div class="row" style="margin-top:12px"><button data-fm="shop" data-v="${id}">Add the main ingredients to my shopping list</button><a class="btn" href="#timers">Open timers</a></div></section><div class="plan">${s
    .map(([w, t, x, help], i) => {
      const h = w !== last ? `<h2>${w}</h2>` : '';
      last = w;
      return `${h}<label class="pstep ${o.done.includes(i) ? 'done' : ''}"><input type="checkbox" data-plan="step" data-v="${id}" value="${i}" ${o.done.includes(i) ? 'checked' : ''}><span>${t == null ? '' : `<b>${t ? clock(o.at, t) : clock(o.at, 0)}</b> `}${x}${+o.lv < 2 && help ? `<span class="small">${help}</span>` : ''}</span></label>`;
    })
    .join('')}</div></div>`;
};

/* The box on a recipe page, for new cooks or whoever’s cooking now. */
const planBox = r => {
  const p = fmOn();
  return `<section class="card mint"><h2>${p ? `Cooking tonight, ${fmName(p)}?` : 'New to cooking?'}</h2><p>${p && p.lv > 2 ? 'Set a dinner time and we’ll work backward from it.' : 'We’ll walk you through it from the shopping to the table, with the times worked out.'} ${hard(r) === 3 && p && p.lv < 2 ? '<b>This one takes practice,</b> so maybe save it for later.' : ''}</p><button class="pri" data-fm="plan" data-v="${r.id}" style="margin-top:12px">Plan it start to finish</button></section>`;
};

/* ---- The My Family tab ---- */
const fmTicks = (p, name, l, has) =>
  l.length
    ? `<fieldset class="fmlink"><legend>${name}</legend><div class="pills">${l.map(x => `<label><input type="checkbox" name="${has === 'kids' ? 'kid' : 'with'}" value="${esc(x.id)}" ${p ? (has === 'kids' ? p.kids.includes(x.id) : fmLinks(p).some(q => q.id === x.id)) ? 'checked' : '' : 'checked'}><span translate="no">${esc(x.n)}</span></label>`).join('')}</div></fieldset>`
    : '';
const fmForm = p => {
  const others = fm.list.filter(x => x.id !== p?.id),
    role = p?.role || (fm.list.some(x => x.role === 'Dad') ? (fm.list.some(x => x.role === 'Mom') ? 'Grandma' : 'Mom') : 'Dad');
  return `<form class="card mint g" data-ff="save" data-v="${p?.id || ''}" style="margin-top:18px;max-width:680px"><h2>${p ? `Change ${fmName(p)}’s profile` : fm.list.length ? 'Add another grown-up' : 'Make a profile'}</h2><div class="g dgrid" style="margin-top:0"><label>Who’s this?<select name="role">${ROLES.map(x => `<option ${x === role ? 'selected' : ''}>${x}</option>`).join('')}</select></label><label>What do we call them?<input name="n" required maxlength="30" autocomplete="off" value="${esc(p?.n || '')}" placeholder="Dad"></label></div><fieldset class="fmlv"><legend>How much have they cooked?</legend>${LEVELS.map((l, i) => `<label><input type="radio" name="lv" value="${i}" ${i === (p ? p.lv : 1) ? 'checked' : ''}><span><b>${l[0]}</b><span class="small">${l[1]}</span></span></label>`).join('')}</fieldset>${fmTicks(p, 'Link with these grown-ups', others, 'with')}${fmTicks(p, 'Link with these kids', kp.list, 'kids')}${kp.list.length ? '' : '<p class="small">No kids’ profiles on this device yet. <a href="#linkkid">Link a kid’s profile</a>, then come back and connect them.</p>'}<div class="row"><button class="pri">Save this profile</button>${fm.list.length ? '<button type="button" data-fm="cancel">Cancel</button>' : ''}</div></form>`;
};
const fmBox = p => {
  const on = fm.on === p.id,
    with_ = fmLinks(p),
    ks = kp.list.filter(k => p.kids.includes(k.id));
  return `<article class="card kin${on ? ' mint' : ''}"><div class="kinh"><span class="face" aria-hidden="true">${esc([...p.n][0]?.toUpperCase() || '?')}</span><div><h3>${fmName(p)}</h3><p class="small">${esc(p.role)} · ${LEVELS[p.lv][0]}</p></div></div><p class="small">${with_.length || ks.length ? `Linked with ${[...with_, ...ks].map(x => NM(x.n)).join(', ')}` : 'Not linked with anyone yet'}</p><div class="row">${on ? '<b>Cooking now</b><button data-fm="off">Stop</button>' : `<button class="pri" data-fm="on" data-v="${p.id}"><span>Cook as ${fmName(p)}</span></button>`}<button data-fm="edit" data-v="${p.id}" aria-label="Change ${esc(p.n)}’s profile">Change</button></div></article>`;
};
const usTab = () => {
  const p = fmOn(),
    ed = fm.list.find(x => x.id === fmEdit);
  const head =
    '<h2 style="margin-top:20px">Everybody cooks here</h2><p>Make a profile for Dad, Mom or any grown-up at home and link them with each other and the kids. Pick a cooking level, and the recipes and tips change to match.</p>';
  if (!fm.list.length || fmEdit) return head + fmForm(ed);
  const ks = p ? kp.list.filter(k => p.kids.includes(k.id)) : [];
  return `${head}<div class="g kins">${fm.list.map(fmBox).join('')}</div><div class="row" style="margin-top:16px"><button data-fm="new">Add another grown-up</button></div>${
    p
      ? `<section style="margin-top:34px"><h2>${p.lv < 3 ? `Easy wins for ${fmName(p)}` : p.lv === 4 ? `Worthy of Chef ${fmName(p)}` : `Picked for ${fmName(p)}`}</h2><p>${['You only need a pan and a little nerve. Each one looks harder than it is.', 'Simple steps, big applause.', 'A small stretch, and nobody will know.', 'Enough going on to keep it interesting.', 'These take skill, time and good knives.'][p.lv]}</p><div class="cards grid" style="margin-top:14px">${famPicks(p).map(x => famCard(x, p)).join('')}</div><button data-fm="turn" style="margin-top:16px">Show me different ones</button></section>${
          ks.length
            ? `<section class="card" style="margin-top:28px"><h2>Cook with the kids</h2><p>Give ${ks.map(k => NM(k.n)).join(' and ')} a job, or share a recipe you can make together.</p><div class="row" style="margin-top:12px">${ks.map(k => `<button data-fm="kid" data-v="${k.id}"><span>${NM(k.n)}’s jobs${jobsOf(k.id, ['check']).length ? ` (${jobsOf(k.id, ['check']).length} to check)` : ''}</span></button>`).join('')}</div></section>`
            : ''
        }`
      : '<div class="card mint" style="margin-top:22px"><h3>Who’s cooking tonight?</h3><p>Tap “Cook as” on a profile to see recipes at their level.</p></div>'
  }<section class="card" style="margin-top:28px"><h3>Does someone have their own phone?</h3><p>These profiles stay on this device. To share cookbooks between two phones, each person makes a free account, then you send an invite from My People. Kids’ profiles never leave the device they’re on.</p><div class="row" style="margin-top:12px"><button data-p="ktab" data-v="kin">Go to My People</button></div></section>`;
};

/* Redraws after a change. The button for whoever’s cooking shows on the home page too. */
const fmGo = () => {
  fmSave();
  go(1);
};
const fmHome = () => {
  const b = $('#pickFor'),
    p = fmOn();
  if (!b) return;
  b.hidden = !p;
  b.innerHTML = p
    ? `<h2>${p.lv < 3 ? 'Easy wins' : p.lv === 4 ? 'A challenge' : 'Picked'} for ${fmName(p)}</h2><p style="margin-bottom:20px">${LEVELS[p.lv][0]}? These suit you.</p><div class="cards grid four">${famPicks(p, 4).map(x => famCard(x, p)).join('')}</div><div class="row" style="margin-top:22px"><button data-fm="tab">See more, or change who’s cooking</button></div>`
    : '';
};

/* Saving a profile. Links work both ways. */
document.addEventListener('submit', e => {
  const f = e.target;
  if (f.dataset?.ff !== 'save') return;
  e.preventDefault();
  const d = new FormData(f),
    id = f.dataset.v || nid(),
    p = {
      id,
      role: ROLES.includes(d.get('role')) ? d.get('role') : 'Another grown-up',
      n: clip(d.get('n'), 30) || d.get('role'),
      lv: Math.min(4, Math.max(0, +d.get('lv') || 0)),
      with: d.getAll('with'),
      kids: d.getAll('kid')
    },
    i = fm.list.findIndex(x => x.id === id);
  if (i < 0) fm.list.push(p);
  else fm.list[i] = p;
  fm.list.forEach(q => {
    if (q.id !== id) q.with = p.with.includes(q.id) ? [...new Set([...q.with, id])] : q.with.filter(x => x !== id);
  });
  fm.on = id;
  fmEdit = '';
  fmGo();
});

/* Changing the plan. */
document.addEventListener('change', e => {
  const t = e.target,
    k = t.dataset?.plan;
  if (!k) return;
  const o = (plans[t.dataset.v] ||= { done: [] });
  if (k === 'step') {
    o.done = t.checked ? [...new Set([...o.done, +t.value])] : o.done.filter(x => x !== +t.value);
    t.closest('.pstep').classList.toggle('done', t.checked);
  } else {
    if (k === 'at' && !/^\d\d:\d\d$/.test(t.value)) return;
    o[k] = k === 'mins' ? Math.min(720, Math.max(5, +t.value || 45)) : k === 'lv' ? +t.value : t.value;
    if (k === 'lv') o.done = [];
  }
  save('plans', plans);
  if (k !== 'step') go(1);
});

/* Taps. */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-fm]');
  if (!b || kids) return;
  const { fm: a, v } = b.dataset;
  if (a === 'plan') location.hash = 'plan-' + v;
  else if (a === 'tab') {
    ktab = 'us';
    location.hash = 'kitchen';
  } else if (a === 'kid') {
    jkid = v;
    ktab = 'mk';
    go();
  } else if (a === 'shop') {
    const s = st(),
      need = (USUAL[rec(v).t.replace(/&amp;/g, '&')] || []).map(x => x[0].replace('!', ''));
    let l = s.lists.find(x => x.n === 'Shopping');
    if (!l) s.lists.push((l = { id: nid(), n: 'Shopping', i: [] }));
    for (const t of need) if (!l.i.some(x => x.t === t && !x.ok)) l.i.push({ t, ok: 0 });
    keepSt();
    b.textContent = 'Added to “Shopping”';
    b.disabled = true;
  } else {
    if (a === 'on') fm.on = v;
    else if (a === 'off') fm.on = '';
    else if (a === 'new') fmEdit = 'new';
    else if (a === 'edit') fmEdit = v;
    else if (a === 'cancel') fmEdit = '';
    else if (a === 'turn') fmTurn++;
    fmGo();
  }
});
