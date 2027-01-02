/* ============================================================================
   KINCOOKS  |  KINCOOKS PRO
   One paid plan opens all three Pro tools: Fridge Assistant, Recipe Calculator and Restrictions Manager.
   Stripe takes the payment, and our server remembers who’s paid. Card numbers never touch this site.
   The tools stay locked until they’re paid for, in Kids Mode too.
   ============================================================================
   In this file:
     PLAN       What it costs.
     PRODS      The three tools: their pages, and what each one does.
     proOn      Can people buy the plan yet? It needs all three Stripe links in 00-database-settings.js.
     pro        What this person has paid for, as the server last told us.
     proHas     Do they have Pro right now?
     proLoad    Asks the server.
     proPage    What you get, what it costs and the buttons (#pro, and one page for each tool).
     proCard    The membership box on the account page.
     proTags    Puts “Pro” beside every link and button that leads to a Pro tool.
   ============================================================================ */

/* The small pictures beside “Problems it solves”. */
const PICO = {
  scale: ['#1f7a4d', '<path d="M17 24h30q-2 12-15 12T17 24z" fill="#ffb938"/><path d="M20 38h24l4 12H16z" fill="#fff"/><circle cx="32" cy="44" r="4" fill="#1f7a4d"/>'],
  butter: ['#2b5f8a', '<path d="M13 42h38v6H13z" fill="#fff"/><path d="M18 27h24l5 4v11H18z" fill="#ffb938"/><path d="M26 27v15M34 27v15" stroke="#fff" stroke-width="2"/>'],
  card: ['#d6382b', '<rect x="14" y="20" width="30" height="26" rx="3" fill="#fff"/><path d="M19 28h17M19 34h12" stroke="#d6382b" stroke-width="3" stroke-linecap="round"/><path d="M33 45l14-17 5 4-14 17-6 2z" fill="#ffb938"/>'],
  cup: ['#1f7a4d', '<path d="M16 19h26l-3 29H19z" fill="#fff"/><path d="M42 25q11 0 9 9t-11 8" fill="none" stroke="#fff" stroke-width="4"/><path d="M21 27h9M22 34h6M22 41h9" stroke="#1f7a4d" stroke-width="3" stroke-linecap="round"/>'],
  crowd: ['#2b5f8a', '<circle cx="20" cy="27" r="6" fill="#ffb938"/><circle cx="44" cy="27" r="6" fill="#ffb938"/><path d="M10 46q0-11 10-11t10 11zM34 46q0-11 10-11t10 11z" fill="#ffb938"/><circle cx="32" cy="24" r="7" fill="#fff"/><path d="M20 49q0-15 12-15t12 15z" fill="#fff"/>'],
  cake: ['#d6382b', '<path d="M13 32l31-12q7 3 7 12z" fill="#fff"/><path d="M13 32h38v15H13z" fill="#ffb938"/><path d="M13 39h38" stroke="#fff" stroke-width="3"/><circle cx="40" cy="18" r="4" fill="#ffb938"/>'],
  heat: ['#1f7a4d', '<path d="M27 18a5 5 0 0 1 10 0v17a9 9 0 1 1-10 0z" fill="#fff"/><circle cx="32" cy="42" r="5" fill="#d6382b"/><path d="M32 24v17" stroke="#d6382b" stroke-width="4" stroke-linecap="round"/><path d="M42 20h6M42 27h4" stroke="#ffb938" stroke-width="3" stroke-linecap="round"/>'],
  salt: ['#2b5f8a', '<path d="M23 23h18l4 27H19z" fill="#fff"/><path d="M23 23q1-9 9-9t9 9z" fill="#ffb938"/><path d="M28 19h.1M32 18h.1M36 19h.1" stroke="#2b5f8a" stroke-width="2.600" stroke-linecap="round"/><path d="M36 32q-7-2-7 2t6 4-1 5-6-1" fill="none" stroke="#2b5f8a" stroke-width="2.600" stroke-linecap="round"/>'],
  pots: ['#d6382b', '<path d="M17 30h30v12q0 6-6 6H23q-6 0-6-6z" fill="#fff"/><path d="M11 33h6M47 33h6" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M16 27h32" stroke="#ffb938" stroke-width="5" stroke-linecap="round"/><path d="M32 22v-4" stroke="#ffb938" stroke-width="6" stroke-linecap="round"/>'],
  list: ['#1f7a4d', '<rect x="18" y="16" width="28" height="34" rx="4" fill="#fff"/><path d="M23 26l2.500 2.500 4-5M23 34l2.500 2.500 4-5M23 42l2.500 2.500 4-5" fill="none" stroke="#1f7a4d" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/><path d="M34 26h7M34 34h7M34 42h7" stroke="#ffb938" stroke-width="3" stroke-linecap="round"/>'],
  serve: ['#2b5f8a', '<path d="M14 42a18 18 0 0 1 36 0z" fill="#fff"/><path d="M11 47h42" stroke="#ffb938" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="21" r="3.500" fill="#ffb938"/>'],
  globe: ['#1f7a4d', '<circle cx="32" cy="32" r="17" fill="#fff"/><path d="M15 32h34M32 15q-11 17 0 34M32 15q11 17 0 34" fill="none" stroke="#1f7a4d" stroke-width="2.600"/><circle cx="42" cy="23" r="5" fill="#ffb938"/>'],
  swap: ['#d6382b', '<path d="M16 26h27M37 18l9 8-9 8" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M48 41H21M27 33l-9 8 9 8" fill="none" stroke="#ffb938" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'],
  look: ['#2b5f8a', '<circle cx="28" cy="28" r="12" fill="#fff"/><path d="M37 37l11 11" stroke="#ffb938" stroke-width="6" stroke-linecap="round"/><path d="M28 34v-9M28 29q-5 0-5-5 5 0 5 5q0-5 5-5 0 5-5 5" fill="#1f7a4d" stroke="#1f7a4d" stroke-width="2"/>']
};
const pico = k => `<svg class="pico" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="${PICO[k][0]}"/>${PICO[k][1]}</svg>`;

/* What it costs, in dollars: one month by itself, every month, or a whole year at once. */
const PLAN = { once: 10, month: 9, year: 96 };

/* The three Pro tools. Each group in “does” is a dropdown: [name, list, photo]. “pages” are the ones that need it, and “open” is where its button goes. */
const PRODS = {
  fridge: {
    name: 'Fridge Assistant',
    page: 'profridge',
    open: 'fridge',
    pages: ['fridge'],
    lead: 'Dinner from what you already have, with no trip to the store.',
    short: 'Finds every dish you can make from what’s in your kitchen.',
    solves: () => [
      ['“There’s nothing to eat”', 'Tick what’s in the fridge and see every dish you can make right now.', 'look'],
      ['You’re one ingredient short', 'It shows what’s missing from each dish, and puts it on your shopping list with a tap.', 'list'],
      ['That half bag of spinach', 'Pick what needs using up first, and it finds dishes that use it.', 'pots'],
      ['Same five dinners again', `It checks ${R.length} recipes from all over the world, so the same chicken can go somewhere new.`, 'globe']
    ],
    does: () => [
      ['Your kitchen', ['Type a whole list at once, or tick things off the shelves', 'Your list is there the next time you open it', 'It knows you have basics, like salt, oil and flour'], 'sk-produce2'],
      ['Finding dishes', ['Every match, sorted by how little you’re missing', 'Choose a meal, a country, a kind of food or how much time you have', 'Tell it what sounds good, and AI puts the closest ones first', 'Works around the dietary needs at your table'], 'sk-table'],
      ['The details', ['Works in any modern browser on a phone, tablet or computer', 'Menus in 44 languages', 'It goes by the ingredients a dish usually has, so always read the full recipe and every label'], 'sk-sift']
    ],
    keep: ['What happens to my fridge list if I stop?', 'It stays saved on your device, and it’s there if you come back.']
  },
  calc: {
    name: 'Recipe Calculator',
    page: 'procalc',
    open: 'measure',
    pages: ['measure', 'words', 'write', 'handful', 'weigh'],
    lead: 'Every amount in every recipe, in numbers you can use. Even the ones your grandma never wrote down.',
    short: 'Turns handfuls, glugs, grams and big crowds into amounts you can use.',
    solves: () => [
      ['“How much is a handful?”', 'Weigh her handful once. It turns into grams and cups in every recipe from then on.', 'scale'],
      ['“Butter, the size of an egg”', 'Type it in and get the real amount. It knows pinches, dollops, glugs, knobs and “a moderate oven.”', 'butter'],
      ['Nobody ever wrote her recipe down', 'Type it the way she says it, and get back a recipe anyone can follow.', 'card'],
      ['The recipe’s in grams, and you own cups', `Convert ${Object.keys(DEN).length} common ingredients, each by its own weight. A cup of flour and a cup of honey aren’t the same.`, 'cup'],
      ['It feeds 4, and 40 are coming', 'Type in the crowd, and it works out the new amount from your own measures.', 'crowd'],
      ['The cake was dry again', 'Baking by weight takes out the guesswork, so it comes out the same each time.', 'cake'],
      ['The oven’s in Celsius', 'Fahrenheit to Celsius and gas mark, without a search.', 'heat'],
      ['“Is that too much salt?”', 'Post the recipe and ask cooks who’ve made it, before you ruin a pot.', 'salt']
    ],
    does: () => [
      ['Convert amounts', [`${Object.keys(DEN).length} ingredients, from masa harina to cocoa`, `${Object.keys(UN).length} units in: ${Object.values(UN).map(u => u[1].replace(/ \(.*/, '')).join(', ')}`, 'Every answer in grams, cups, tablespoons, teaspoons, ounces and milliliters', 'Tells you which measuring cups and spoons to reach for', 'Oven temperatures from 100 to 600°F'], 'sk-measure2'],
      ['Pinches and dollops', [`Knows ${WORDS.length} old measuring words, with the usual range for each`, 'Works on one line or a whole recipe', 'Halves, doubles, triples or quadruples as it goes', 'Explains oven words, like “slow” and “moderate”', 'Save your conversions, or copy them out'], 'sk-knead2'],
      ['Translate a recipe', ['Type a family recipe in her words', 'Get cups, spoons and grams for every line', 'Change any amount before you save it', 'Save it to your cookbook, or ask other cooks to check it', 'Uses your own family’s handfuls when they match', 'A built-in measuring chart does the work, and AI helps in the version hosted in Claude'], 'sk-stir2'],
      ['Our family’s handfuls', ['Save as many family measures as you like: handfuls, mugs, ladles, pinches', 'Step-by-step help for weighing one', 'Resize from any number of people to any other', 'Converts a whole recipe written in her words', 'Your measures show up in the converter too'], 'sk-measure'],
      ['Ask other cooks', ['Post a recipe and ask if the amounts look right', 'See who’d use less, more or the same', 'Read tips from cooks who’ve made it', 'Save any shared recipe to your own cookbook'], 'sk-decorate2'],
      ['The details', ['Works in any modern browser on a phone, tablet or computer', 'Nothing to install or update', 'Your family measures save to your account and follow you to every device', 'Menus in 44 languages', 'Weights are kitchen averages, so scoop gently and level it off'], 'sk-sift']
    ],
    keep: ['What happens to our handfuls if I stop?', 'They stay saved. If you come back, they’re right where you left them.']
  },
  diet: {
    name: 'Restrictions Manager',
    page: 'prodiet',
    open: 'diet',
    pages: ['diet'],
    lead: 'One dinner the whole table can share, whatever everyone can’t eat.',
    short: 'Finds dishes that fit every dietary need at your table.',
    solves: () => [
      ['You’re cooking three dinners a night', 'Put in everybody’s needs at once and get dishes that work for all of them.', 'pots'],
      ['Gluten-free, nut-free and a vegan walk in', 'Stack as many needs as you like. Every dish has to pass every one.', 'list'],
      ['Guests are coming and you’re nervous', 'Pick the meal and the time of day, and have pages of ideas before you’ve found a pen.', 'serve'],
      ['The safe list got boring', `Dishes from ${Object.values(WORLD).flat().filter(c => inC(c).length).length} countries, mixed so you don’t get the same cuisine over and over.`, 'globe'],
      ['“I can’t have that one”', 'Easy trades turn a no into a yes, like tamari for soy sauce or cornstarch for flour.', 'swap'],
      ['Hidden ingredients', 'It knows that soy sauce has wheat, and that many tamales have lard.', 'look']
    ],
    does: () => [
      ['Dietary needs', [`${Object.keys(DIET).length} choices: ${Object.values(DIET).map(d => d[0].replace(/ \(.*/, '').toLowerCase()).join(', ')}`, 'Type in anything else, like kiwi or mushrooms', 'Fixes typos, and warns you when it can’t check for something', 'Pick as many as you need at once'], 'sk-produce2'],
      ['Finding dishes', [`Checks ${R.length} recipes`, 'Choose a meal, a time of day, a country or a whole culture', 'Every match, 25 to a page, with filters for the kind of food and the time you have', 'Tell it what sounds good, and AI puts the closest ones first', 'Suits the cooking level you pick in My Family'], 'sk-table'],
      ['Making it work', ['Shows the trade to make when a dish needs one', 'Links to every full recipe', 'Save any idea to your cookbook', 'New ideas each day'], 'sk-tear'],
      ['The details', ['Works in any modern browser on a phone, tablet or computer', 'Nothing to install or update', 'Dietary needs stay on your device and are never sent to us', 'Menus in 44 languages', 'It goes by the ingredients a dish usually has, so always read the full recipe and every label'], 'sk-produce']
    ],
    keep: ['Can I rely on it for a serious allergy?', 'Use it to find ideas, and never as the final word. It can’t see the brands in your kitchen or changes in a recipe. Read the whole recipe and every label each time.']
  }
};

/* The three ways to pay: [name, price, how it renews, button, what you save, how that’s worked out]. */
const PAYS = {
  once: ['Just one month', `$${PLAN.once}<small> one time</small>`, 'No renewal and nothing to cancel. It simply ends after a month.', 'Get one month'],
  month: ['Monthly', `$${PLAN.month}<small> a month</small>`, `$${PLAN.month} today, then $${PLAN.month} every month by automatic payment until you cancel.`, 'Start monthly', `Save $${PLAN.once - PLAN.month} a month`, 'Compared with buying one month at a time.'],
  year: ['Yearly', `$${PLAN.year / 12}<small> a month</small>`, `$${PLAN.year} today for the whole year, then $${PLAN.year} every year by automatic payment until you cancel. We’ll email you about 30 days before it renews.`, 'Start yearly', `Best value: save $${PLAN.once * 12 - PLAN.year} a year`, `Compared with 12 single months. It’s $${PLAN.month * 12 - PLAN.year} less than a year of the monthly plan.`]
};
const proUrl = u => (/^https:\/\/(buy|billing)\.stripe\.com\/[\w/-]+$/.test(u || '') ? u : ''),
  proLink = k => proUrl(PRO_LINKS[k]),
  proOn = () => acctOn() && Object.keys(PAYS).every(proLink),
  proOf = n => Object.keys(PRODS).find(p => PRODS[p].pages.includes(n)),
  /* “Fridge Assistant, Recipe Calculator and Restrictions Manager” */
  proNames = () => Object.values(PRODS).map(x => x.name).join(', ').replace(/, ([^,]*)$/, ' and $1');

/* What the server last told us, for this account: { pro: { plan, until, renews } }. */
let pro = load('pro', {}),
  proAt = 0,
  proWait = 0;
const proMine = () => (acct && !acct.out && pro.uid === acct.uid && pro.pro) || {},
  proHas = () => Date.parse(proMine().until || 0) > Date.now(),
  proNeeded = () => !proHas(),
  /* A plan that renews has three extra days on it, in case a payment is slow. */
  proEnds = () => new Date(Date.parse(proMine().until || 0) - (proMine().renews ? 3 * 864e5 : 0)),
  proWhen = () => (proMine().renews ? `It renews on or around ${proDay(proEnds())}.` : `It’s yours until ${proDay(proEnds())}.`);

/* Asks the server what this person has. */
const proLoad = async () => {
  if (!acctOn() || !acct || acct.out) return;
  const was = proHas();
  proAt = Date.now();
  try {
    pro = { ...(await acctAsk('rpc/pro_read', {})), uid: acct.uid };
    save('pro', pro);
  } catch {}
  if (was !== proHas() && (proOf(cur) || ['pro', 'procalc', 'prodiet', 'profridge', 'myplans', 'account'].includes(cur)) && !typing()) go(1);
};
const proDay = d => new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

/* After paying, Stripe sends people back to #prothanks. The payment can take a few seconds to arrive. */
const proPoll = async () => {
  if (proWait) return;
  for (proWait = 1; proWait <= 15 && !proHas(); proWait++) {
    await proLoad();
    if (!proHas()) await new Promise(r => setTimeout(r, 2000));
  }
  const late = !proHas();
  proWait = 0;
  if (cur === 'prothanks') {
    save('proLate', late);
    go(1);
  }
};

/* One plan. Paying needs a confirmed email, because that’s where the renewal reminder goes. */
const planCard = k => {
  const [n, price, what, btn, saves, why] = PAYS[k],
    inn = acct && !acct.out;
  return `<article class="card pplan${k === 'year' ? ' mint' : ''}"><h3>${n}</h3><p class="pprice">${price}</p>${saves ? `<p class="psave">${saves}</p><p class="small">${why}</p>` : ''}<p>${what}</p><p><b>All three tools, with no limits.</b></p>${
    !proOn()
      ? '<button disabled>Opening soon</button>'
      : !inn
        ? `<button class="pri" data-pro="join">${btn}</button>`
        : !acct.i?.ok
          ? '<a class="btn pri" href="#account">Confirm your email first</a>'
          : `<a class="btn pri" data-pay="${k}" href="${esc(proLink(k))}?client_reference_id=${encodeURIComponent(acct.uid)}&amp;locked_prefilled_email=${encodeURIComponent(acct.i.email)}">${btn}</a>`
  }</article>`;
};

/* The plans, or what they have. “open” is the tool to offer first. */
const proPlans = open => {
  const inn = acct && !acct.out;
  if (proHas())
    return `<section class="card mint" style="margin-top:20px"><h2>You have KinCooks Pro</h2><p>${proWhen()} All three tools are open.</p><div class="row" style="margin-top:12px">${Object.values(PRODS)
      .map(x => `<a class="btn${!open || open === x ? ' pri' : ''}" href="#${x.open}">Open ${x.name}</a>`)
      .join('')}${proUrl(PRO_LINKS.manage) && proMine().renews ? `<a class="btn" href="${esc(proUrl(PRO_LINKS.manage))}" target="_blank" rel="noopener">Change or cancel</a>` : ''}</div></section>`;
  return `<div class="pplans" id="plans">${Object.keys(PAYS).map(planCard).join('')}</div><p class="small" style="margin-top:12px">${proOn() ? (inn ? 'You’ll pay on Stripe’s secure page, then come right back.' : 'First you’ll make a free account or sign in, then you’ll pay on Stripe’s secure page.') : 'These tools are locked until you have a plan. Plans aren’t on sale yet, and they’re coming soon.'} Cancel any time in <a href="#myplans">My Plans</a>. Prices are in US dollars, and tax may be added. By paying you agree to the <a href="#terms">terms</a>.</p>`;
};
const proAsks = more => [
  ['What do I get?', `All three Pro tools, whichever way you pay: ${proNames()}. Use them as much as you like.`],
  ['Do I need an account?', 'Yes, a free one with your email and a password. It’s how Pro follows you to your phone, tablet and laptop.'],
  ['Will you warn me before a yearly plan renews?', 'Yes. We email the address on your account about 30 days before, with the date and the price.'],
  ['How do I cancel?', 'Open My Plans in the menu under your name and choose Manage my plans. You keep Pro until the end of the time you’ve paid for. The one-month pass ends by itself.'],
  ...more,
  ['Who sees my card?', 'Only Stripe, the company that takes the payment. KinCooks never sees or stores your card number.'],
  ['What’s free?', 'Every recipe, your cookbook, writing down your own recipes, Ingredient Muse, Kitchen Travel Guide, My Family, timers and the rest of Kids Mode.']
];
const proFaq = more =>
  `<section style="margin-top:40px"><h2>FAQs</h2><div class="g" style="gap:10px;margin-top:14px">${proAsks(more).map(([q, a]) => `<details class="card"><summary><b>${q}</b></summary><p style="margin-top:10px">${a}</p></details>`).join('')}</div></section>`;

/* The page for one tool. */
const proPage = p => {
  if (proAt < Date.now() - 60000) proLoad();
  if (acct && !acct.i) acctInfo();
  const x = PRODS[p];
  return `<div class="w sec"><p class="ptag">KinCooks Pro</p><h1>${x.name}</h1><p>${x.lead}</p>${proHas() ? '' : `<p style="margin-top:10px">It comes with ${Object.values(PRODS).filter(y => y !== x).map(y => `<a href="#${y.page}">${y.name}</a>`).join(' and ')} in one plan.</p>`}${proPlans(x)}
<section style="margin-top:40px"><h2>Problems it solves</h2><div class="g two" style="margin-top:14px">${x.solves().map(([h, t, k]) => `<div class="card psolve">${pico(k)}<div><h3>${h}</h3><p>${t}</p></div></div>`).join('')}</div></section>
<section style="margin-top:40px"><h2>Everything it does</h2><div class="regions drops">${x.does().map(([h, l, k]) => drop(art(k, '', ''), h, '', bul(l))).join('')}</div></section>${proFaq([x.keep])}${proHas() ? '' : '<div class="row" style="margin-top:30px"><button class="pri" data-pro="up">See the plans</button></div>'}</div>`;
};

Object.assign(V, {
  /* ---- KinCooks Pro: the plan (#pro), and a page for each tool ---- */
  pro() {
    if (proAt < Date.now() - 60000) proLoad();
    if (acct && !acct.i) acctInfo();
    return `<div class="w sec"><p class="ptag">KinCooks Pro</p><h1>One plan, all three tools</h1><p>${proNames()}, with no limits on how much you use them. Pick how you’d like to pay.</p>${proPlans()}<section style="margin-top:40px"><h2>What’s in it</h2><div class="pplans">${Object.values(PRODS)
      .map(x => `<article class="card pplan"><h3>${x.name}</h3><p>${x.short}</p><a class="btn" href="#${x.page}">See what it does</a></article>`)
      .join('')}</div></section>${proFaq(Object.values(PRODS).map(x => x.keep))}</div>`;
  },
  profridge: () => proPage('fridge'),
  procalc: () => proPage('calc'),
  prodiet: () => proPage('diet'),

  /* ---- Back from paying (#prothanks) ---- */
  prothanks() {
    if (proHas()) {
      save('proLate', false);
      return `<div class="w sec"><h1>You’re in</h1><p>Thank you for supporting KinCooks. All three Pro tools are open on every device where you sign in.</p><div class="row" style="margin-top:18px">${Object.values(PRODS).map(x => `<a class="btn pri" href="#${x.open}">Open ${x.name}</a>`).join('')}</div></div>`;
    }
    const late = load('proLate', false);
    if (!late) setTimeout(proPoll);
    return late
      ? `<div class="w sec"><h1>We’re still waiting on your payment</h1><p>If you’ve paid, please don’t pay again. Some payments take a few minutes. <a href="${CONTACT}" target="_blank" rel="noopener">Tell us</a> if it isn’t here soon, and include the email on your receipt.</p><button class="pri" data-pro="again" style="margin-top:18px">Check again</button></div>`
      : '<div class="w sec"><h1>Thank you!</h1><p role="status">Opening your Pro tools. This takes a few seconds…</p></div>';
  }
});

/* What kids see instead. No prices and nothing to buy. */
const proKid = () => '<div class="w sec"><h1>This one’s locked</h1><p>Ask your grown-up about it. There’s lots more to do in your kitchen.</p><a class="btn pri" href="#kids" style="margin-top:18px">Back to my kitchen</a></div>';

/* A Pro tool’s pages show the plans until someone has Pro. */
for (const p in PRODS)
  for (const k of PRODS[p].pages) {
    const page = V[k];
    V[k] = function (...a) {
      if (proAt < Date.now() - 36e5) proLoad();
      return proNeeded() ? (kids ? (k === 'write' ? V.mine() : proKid()) : proPage(p)) : page.apply(V, a);
    };
  }

/* The membership box on the account page. */
const proCard = () => {
  if (!acct || acct.out || (!proOn() && !proHas())) return '';
  const has = proHas(),
    renews = has && proMine().renews;
  return `<section class="card mint" style="margin-top:20px"><h2>KinCooks Pro</h2><p>${has ? proWhen() : `${proNames()}, in one plan.`}</p><div class="row" style="margin-top:12px">${has ? Object.values(PRODS).map(x => `<a class="btn" href="#${x.open}">${x.name}</a>`).join('') : '<a class="btn pri" href="#pro">See the plans</a>'}${renews && proUrl(PRO_LINKS.manage) ? `<a class="btn" href="${esc(proUrl(PRO_LINKS.manage))}" target="_blank" rel="noopener">Manage my plans</a>` : ''}</div>${renews ? '<p class="small" style="margin-top:10px">Deleting your KinCooks account doesn’t stop the payments. Cancel your plan first.</p>' : ''}</section>`;
};
const accountPage = V.account;
V.account = () => {
  if (proAt < Date.now() - 60000) proLoad();
  if (acct && !acct.i) acctInfo();
  const h = accountPage(),
    i = h.lastIndexOf('</div>');
  return h.slice(0, i) + proCard() + h.slice(i);
};

/* Taps. */
document.addEventListener('click', e => {
  const pay = e.target.closest('[data-pay]');
  if (pay) {
    save('proLate', false);
    return;
  }
  const b = e.target.closest('[data-pro]');
  if (!b) return;
  const a = b.dataset.pro;
  if (a === 'join') {
    save('prowant', 'pro');
    location.hash = 'account';
  } else if (a === 'up') $('#plans')?.scrollIntoView({ behavior: 'smooth' });
  else if (a === 'again') {
    save('proLate', false);
    go(1);
  }
});

/* Puts “Pro” beside every link and button that leads to a Pro tool. Runs whenever the page changes. */
const PROGO = [
  ...Object.values(PRODS).flatMap(x => x.pages.map(k => `a[href="#${k}"]`)),
  'button[data-p="askcooks"]',
  '.htool[data-pro-tool] summary',
  'label:has(> input[name="pub"])'
].join();
const proTags = () => {
  if (kids) return;
  for (const a of $$(PROGO)) {
    if (a.closest('.rct') || $('.pro', a)) continue;
    const at = a.matches('summary') ? a.querySelector('.spn') : a.querySelector('b,h3') || a,
      i = document.createElement('i');
    i.className = 'pro';
    i.textContent = 'Pro';
    i.translate = false;
    at.append(' ', i);
  }
  const t = proOf(cur) && !$('.ptag') && $('#view h1');
  if (t && !$('.pro', t)) t.insertAdjacentHTML('beforeend', ' <i class="pro" translate="no">Pro</i>');
};
let proTick = 0;
new MutationObserver(() => {
  cancelAnimationFrame(proTick);
  proTick = requestAnimationFrame(proTags);
}).observe(document.body, { childList: true, subtree: true });
