/* ============================================================================
   KINCOOKS  |  KITCHEN TRAVEL GUIDE (#same)
   Tell the guide where you want to eat, and it plans a route of dishes, says hello in the local language,
   walks you from stop to stop and stamps your passport. Nothing here is sent anywhere.
   ============================================================================
   In this file:
     LOCAL      For each country: hello, how to say it, thank you, how to say it, a table custom, flavors to know.
     NEARBY     Every other country’s part of the world, by country code, so the guide can take you close by.
     KINDS_T    Kinds of trip. EASE is how hard the cooking is.
     SLOTS      What each part of the meal can be.
     hearTrip   Reads a sentence like “Thai dinner for 4” and turns it into a trip.
     tourFill   Picks the stops. Gaps are filled from neighboring countries.
     swapStop   Trades one stop for another that fits the same part of the meal.
     stopSay    What the guide says at a stop.
     GUIDE      The guide’s picture: a spoon in a sun hat.
     cnMenu     The route, one stop open at a time.
     stampBox    The passport and its stamps.
   Customs and phrases are short on purpose. Every family and region does things its own way.
   ============================================================================ */

const LOCAL = Object.fromEntries(
  `Ethiopia|Selam|seh-LAHM|Ameseginalehu|ah-meh-seh-geh-NAH-leh-hoo|Dishes share one big round of injera. Tear off a piece and scoop with your right hand.|berbere, spiced butter, teff, lentils
Ghana|Akwaaba|ah-KWAH-bah|Medaase|meh-DAH-seh|Akwaaba means welcome, and there’s usually enough in the pot for whoever walks in.|tomato, ginger, chiles, plantain
Kenya|Habari|hah-BAH-ree|Asante|ah-SAHN-teh|Chapati does the work of a spoon. Tear it and scoop up the stew.|coconut milk, cumin, maize, greens
Mozambique|Olá|oh-LAH|Obrigado|oh-bree-GAH-doo|Peri-peri sauce goes on the table, so everyone picks their own heat.|peri-peri chiles, lemon, garlic, coconut
Nigeria|Ẹ káàbọ̀|eh KAH-boh|Ẹ ṣé|eh SHAY|Jollof rice turns up at weddings, birthdays and just about every party.|tomato, red pepper, curry powder, thyme
Senegal|Salaam aleekum|sah-LAHM ah-LAY-koom|Jërëjëf|jeh-reh-JEF|Everyone sits around one big bowl and eats from the part in front of them.|fish, peanuts, tomato, rice
South Africa|Sawubona|sah-woo-BOH-nah|Ngiyabonga|ngee-yah-BOHN-gah|A braai, or barbecue, is a whole afternoon and not just a meal.|curry powder, chutney, cinnamon, peri-peri
Egypt|Ahlan|AH-lan|Shukran|SHOOK-rahn|Flatbread is often the spoon, for beans, dips and stews.|cumin, garlic, lentils, fava beans
Iran|Salaam|sah-LAHM|Mamnoon|mam-NOON|The crispy rice from the bottom of the pot, tahdig, is the piece everybody wants.|saffron, dried lime, fresh herbs, pomegranate
Lebanon|Marhaba|MAR-hah-bah|Shukran|SHOOK-rahn|Mezze means lots of small plates, shared slowly.|lemon, tahini, parsley, za’atar
Morocco|Salam|sah-LAHM|Shukran|SHOOK-rahn|Mint tea is how you welcome a guest.|cumin, ginger, cinnamon, preserved lemon
Syria|Marhaba|MAR-hah-bah|Shukran|SHOOK-rahn|The table fills up with small plates to share before the main dish.|Aleppo pepper, pomegranate molasses, walnuts
Tunisia|Aslema|ahs-LEH-mah|Shukran|SHOOK-rahn|Harissa, a chile paste, is on nearly every table.|harissa, caraway, olive oil, tomato
Greece|Yassas|YAH-sahss|Efcharistó|ef-hah-ree-STOH|Plates go in the middle, and everybody reaches.|oregano, lemon, olive oil, feta
Italy|Buonasera|bwoh-nah-SEH-rah|Grazie|GRAHT-see-eh|Pasta is usually its own course, before the meat or fish.|olive oil, garlic, basil, Parmesan
Portugal|Olá|oh-LAH|Obrigado|oh-bree-GAH-doo|Many meals start with bread and olives already on the table.|olive oil, garlic, paprika, bay leaf
Spain|Hola|OH-lah|Gracias|GRAH-thee-ahs|Dinner is late, often nine o’clock or after. Small plates fill the gap.|smoked paprika, saffron, olive oil, garlic
Türkiye|Merhaba|mehr-hah-BAH|Teşekkürler|teh-shek-kewr-LEHR|Tea comes in small tulip-shaped glasses, all day long.|yogurt, mint, sumac, red pepper
Denmark|Hej|hi|Tak|tahk|One whole almond hides in the Christmas rice pudding. Whoever finds it wins a prize.|butter, almonds, cherries, cardamom
France|Bonjour|bohn-ZHOOR|Merci|mehr-SEE|Bread sits right on the table, beside your plate.|butter, shallots, thyme, Dijon mustard
Germany|Guten Tag|GOO-ten tahk|Danke|DAHN-keh|Afternoon coffee and cake is its own small meal.|mustard, caraway, cherries, potatoes
Ireland|Dia duit|DEE-uh gwit|Go raibh maith agat|guh rev MAH ah-gut|Soda bread rises with buttermilk and baking soda, so there’s no waiting on yeast.|butter, potatoes, buttermilk, oats
Sweden|Hej|hay|Tack|tahk|Fika is a daily break for coffee and something sweet.|dill, lingonberries, allspice, cream
United Kingdom|Hello|you know this one|Ta|tah|Sunday roast is the meal the whole family shows up for.|mustard, Worcestershire sauce, butter, peas
Hungary|Szia|SEE-yah|Köszönöm|KUH-suh-nuhm|Goulash is a soup here, thinner than you might expect.|paprika, onions, sour cream, caraway
Poland|Cześć|cheshch|Dziękuję|jen-KOO-yeh|On Christmas Eve, dinner starts when someone spots the first star.|dill, sour cream, mushrooms, cabbage
Russia|Zdravstvuyte|ZDRAST-vooy-tyeh|Spasibo|spah-SEE-bah|Soup is often the first course at lunch.|dill, beets, sour cream, buckwheat
Ukraine|Pryvit|prih-VEET|Dyakuyu|DYAH-koo-yoo|Borscht comes with a spoon of sour cream, and often garlic rolls.|beets, dill, garlic, sour cream
Afghanistan|Salaam|sah-LAHM|Tashakor|tah-shah-KOR|Meals are often shared on a cloth spread out on the floor.|cardamom, cumin, raisins, yogurt
India|Namaste|nah-mah-STAY|Dhanyavaad|dhun-yah-VAHD|The cooking changes from state to state, and many people eat with their right hand.|cumin, turmeric, ginger, garam masala
Nepal|Namaste|nah-mah-STAY|Dhanyabaad|dhun-yah-BAHD|Momo always travel with a dipping sauce.|ginger, cumin, garlic, tomato
Uzbekistan|Assalomu alaykum|ah-sah-LOH-moo ah-LIE-koom|Rahmat|rah-MAHT|Bread is treated with respect, and never set down upside down.|cumin, carrots, onions, raisins
China|Nǐ hǎo|nee how|Xièxie|shyeh-shyeh|Dishes go in the middle, and everyone has their own bowl of rice.|soy sauce, ginger, scallions, sesame oil
Indonesia|Halo|HAH-loh|Terima kasih|teh-REE-mah KAH-see|Eat with a spoon and fork. The spoon goes in your right hand.|sweet soy sauce, shallots, lemongrass, chiles
Japan|Konnichiwa|kohn-NEE-chee-wah|Arigatō|ah-ree-GAH-toh|Before the first bite, people say itadakimasu (ee-tah-dah-kee-mahss), a thank-you for the meal.|soy sauce, miso, rice vinegar, sesame
Malaysia|Selamat datang|seh-LAH-maht DAH-tahng|Terima kasih|teh-REE-mah KAH-see|At the food stalls, everybody orders something different and shares.|coconut milk, lemongrass, curry, lime
Philippines|Kumusta|koo-moos-TAH|Salamat|sah-LAH-maht|Rice comes with almost every meal, breakfast too.|vinegar, soy sauce, garlic, tamarind
South Korea|Annyeonghaseyo|ahn-nyung-hah-seh-yoh|Gamsahamnida|gahm-sah-hahm-nee-dah|Small side dishes are for everyone. Wait for the oldest person to take the first bite.|gochujang, sesame oil, garlic, kimchi
Thailand|Sawasdee|sah-waht-DEE|Khop khun|kawp KOON|Eat with a spoon, and use the fork to push food onto it.|fish sauce, lime, lemongrass, chiles
Vietnam|Xin chào|sin chow|Cảm ơn|gahm uhn|A plate of fresh herbs sits on the table, so you can finish your own bowl.|fish sauce, lime, mint, star anise
Argentina|Hola|OH-lah|Gracias|GRAH-see-ahs|Sunday is for asado, meat cooked slowly over a fire.|oregano, parsley, garlic, dulce de leche
Brazil|Oi|oy|Obrigado|oh-bree-GAH-doo|Lunch is the big meal of the day for many families.|coconut milk, lime, black beans, cilantro
Chile|Hola|OH-lah|Gracias|GRAH-see-ahs|Once (OHN-seh) is an evening tea with bread, and plenty of people skip dinner for it.|corn, basil, cumin, onions
Cuba|Hola|OH-lah|Gracias|GRAH-see-ahs|Black beans and rice show up next to almost everything.|sour orange, garlic, cumin, oregano
El Salvador|Hola|OH-lah|Gracias|GRAH-see-ahs|Pupusas are eaten with your hands, with cabbage slaw on top.|corn, beans, cheese, cabbage
Jamaica|Wah gwaan|wah gwahn|Thanks|you know this one|Sunday dinner often means rice and peas, and the “peas” are kidney beans.|allspice, thyme, hot peppers, coconut milk
Mexico|Hola|OH-lah|Gracias|GRAH-see-ahs|Say buen provecho (bwen proh-VEH-choh) to anyone who’s eating.|corn, chiles, lime, cilantro
Peru|Hola|OH-lah|Gracias|GRAH-see-ahs|Ceviche is a lunch dish here, while the fish is at its freshest.|yellow chiles, lime, cilantro, potatoes
United States|Hey, y’all|hay yawl|Thank you|you know this one|It’s a different menu in every state, from gumbo in Louisiana to chowder in New England.|butter, corn, maple syrup, barbecue sauce
Australia|G’day|guh-DAY|Ta|tah|“Bring a plate” on an invitation means bring food to share.|passionfruit, macadamias, golden syrup, lamb`
    .split('\n')
    .map(l => {
      const [c, ...x] = l.split('|');
      return [c, x];
    })
);

/* Countries we don’t have recipes from yet, by part of the world. */
const NEARBY = {
  African:
    'AO BJ BW BF BI CV CM CF TD KM CG CD CI DJ GQ ER SZ GA GM GN GW LS LR MG MW ML MR MU NA NE RW ST SC SL SO SS SD TZ TG UG ZM ZW',
  'Middle Eastern and North African': 'DZ BH IQ IL JO KW LY OM PS QA SA AE YE',
  Mediterranean: 'AL AD HR CY MT ME SM SI MC BA MK',
  'Western European and Nordic': 'AT BE FI IS LI LU NL NO CH',
  'Eastern European': 'AM BY BG CZ EE GE LV LT MD RO RS SK AZ',
  'South and Central Asian': 'AF BD BT KZ KG MV PK LK TJ TM',
  'East and Southeast Asian': 'BN KH LA MN MM KP SG TW TL',
  'Latin American and Caribbean':
    'AG BS BB BZ BO CO CR DM DO EC GD GT GY HT HN NI PA PY KN LC VC SR TT UY VE',
  'North American': 'CA',
  Oceanian: 'FJ KI MH FM NR NZ PW PG WS SB TO TV VU'
};
const nearby = name => {
  const t = plainT(name);
  try {
    const n = new Intl.DisplayNames(['en'], { type: 'region' });
    for (const [g, l] of Object.entries(NEARBY))
      for (const c of l.split(' ')) if (plainT(n.of(c)) === t) return [n.of(c), g];
  } catch {}
  return null;
};

/* Words without accents or capitals. */
const plainT = t =>
  String(t || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/* Kinds of trip: [name, what you get]. */
const KINDS_T = {
  dinner: ['Full dinner', 'A starter, a main and something sweet'],
  quick: ['Weeknight stop', 'On the table in under an hour'],
  small: ['Street food crawl', 'Little bites to share'],
  breakfast: ['Breakfast', 'The morning side of town'],
  sweet: ['Dessert trail', 'Sweets at every stop'],
  feast: ['Holiday feast', 'What goes on the big table']
};
const EASE = { 1: 'Easy stroll', 2: 'Scenic route', 3: 'Big adventure' };

/* What each part of the meal can be. */
const SLOTS = {
  starter: r => ['apps', 'soups', 'dumplings'].includes(r.f),
  main: r => ['mains', 'dinners', 'casseroles', 'rice', 'wraps'].includes(r.f) || (r.f === 'pies' && !isSweet(r)),
  side: r => ['bread', 'rice', 'apps', 'soups'].includes(r.f),
  sweet: r => isSweet(r) || ['cakes', 'cookies', 'sweets'].includes(r.f),
  bite: r => ['apps', 'dumplings', 'wraps'].includes(r.f),
  morning: r => r.m.includes('breakfast'),
  quick: r => {
    const c = cardFor(r);
    return c && !SLOTS.sweet(r) && c.p + c.c <= 55 && waitOf(c) < 60;
  }
};
const PLANS_T = {
  dinner: [0, ['main'], ['main', 'sweet'], ['starter', 'main', 'sweet'], ['starter', 'main', 'side', 'sweet'], ['starter', 'main', 'main', 'side', 'sweet'], ['starter', 'starter', 'main', 'main', 'side', 'sweet']],
  quick: 'quick',
  small: 'bite',
  breakfast: 'morning',
  sweet: 'sweet'
};
PLANS_T.feast = PLANS_T.dinner;
const COURSE_T = { starter: 'First bite', main: 'The main event', side: 'On the side', sweet: 'Something sweet', bread: 'On the side', bite: 'Small plate', morning: 'Good morning', quick: 'Quick stop' };

/* The trip being planned. */
const trip = () => ({ to: '', kind: 'dinner', ease: 2, stops: 4, ...(cn.trip || {}) });
/* Where a trip goes, in words. */
const toName = to => (!to ? 'Around the world' : to[0] === '@' ? to.slice(1) + ' kitchens' : to);

/* Finds a place in what someone typed: a country, its people or food (“Thai”), or a part of the world. */
const findPlace = text => {
  const t = ' ' + plainT(text) + ' ',
    has = w => w && t.includes(' ' + plainT(w) + ' ');
  if (/ (around the world|everywhere|anywhere|world) /.test(t)) return { to: '' };
  const c = Object.values(WORLD)
    .flat()
    .find(x => has(x) || has(ADJ[x]));
  if (c) return { to: c };
  const a = Object.keys(ALSO).find(has);
  if (a && a !== 'us') return { to: ALSO[a] };
  const people = { mexicans: 'Mexico', english: 'United Kingdom', scottish: 'United Kingdom', persian: 'Iran', hawaiian: 'United States', southern: 'United States', cajun: 'United States' },
    p = Object.keys(people).find(has);
  if (p) return { to: people[p] };
  const g = { African: 'african|africa', 'Middle Eastern and North African': 'middle eastern|middle east|north african|arab', Mediterranean: 'mediterranean', 'Western European and Nordic': 'nordic|scandinavian|western european|europe|european', 'Eastern European': 'eastern european|slavic', 'South and Central Asian': 'south asian|central asian', 'East and Southeast Asian': 'asian|asia|southeast asian|east asian', 'Latin American and Caribbean': 'latin|latin american|south american|south america|caribbean|central american', Oceanian: 'pacific|oceania' },
    r = Object.keys(g)
      .flatMap(k => g[k].split('|').map(w => [w, k]))
      .sort((x, y) => y[0].length - x[0].length)
      .find(([w]) => has(w));
  if (r) return { to: '@' + r[1] };
  const n = NATIONS.find(has),
    near = n && nearby(n);
  return near ? { to: '@' + near[1], near: near[0] } : null;
};

/* Reads a sentence like “easy Thai dinner for 4”. Returns what it understood, or null if it can’t find a place. */
const hearTrip = text => {
  const t = plainT(text),
    p = findPlace(text);
  if (!p) return null;
  const o = { kind: 'dinner', ease: 2, stops: 4, near: '', ...p },
    n = t.match(/(?:for|feed|feeds|with)? ?\b(\d{1,3}|two|three|four|five|six|seven|eight|ten|twelve)\b(?! (?:stops?|dishes|minutes|min))/),
    s = t.match(/\b([1-6]|one|two|three|four|five|six) (?:stops?|dishes|dish|courses?)\b/),
    num = x => ({ one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, ten: 10, twelve: 12 })[x] || +x;
  if (/breakfast|brunch|morning/.test(t)) o.kind = 'breakfast';
  else if (/dessert|sweet|bak(e|ing)|treat/.test(t)) o.kind = 'sweet';
  else if (/snack|street|tapas|mezze|small plate|appetizer|bites/.test(t)) o.kind = 'small';
  else if (/holiday|feast|christmas|new year|eid|diwali|easter/.test(t)) o.kind = 'feast';
  else if (/quick|fast|weeknight|30 min|tonight/.test(t)) o.kind = 'quick';
  else if (/dinner|supper|meal|lunch/.test(t)) o.kind = 'dinner';
  if (/easy|simple|beginner/.test(t)) o.ease = 1;
  else if (/hard|challenge|fancy|adventure|impress/.test(t)) o.ease = 3;
  if (s) o.stops = num(s[1]);
  if (n && num(n[1]) > 0) o.g = Math.min(200, num(n[1]));
  return o;
};

/* How well a recipe suits the kind of cooking they asked for, with a little luck mixed in. */
const tourScore = (r, t) =>
  Math.random() * 3 +
  { 1: [4, 0, -8], 2: [0.5, 1, -1], 3: [-2, 1, 4] }[t.ease][hard(r) - 1] +
  (t.kind === 'feast' && r.m.includes('holiday') ? 5 : 0);

/* One dish for a part of the meal. Looks in the country first, then next door. */
const pickStop = (slot, t, had) => {
  const ok = r => SLOTS[slot](r) && !had.has(r.id) && P[r.p],
    best = l => l.map(r => [tourScore(r, t), r]).sort((a, b) => b[0] - a[0])[0]?.[1],
    one = t.to && t.to[0] !== '@',
    group = one ? cuisine(t.to) : t.to.slice(1),
    lands = new Set([...had.values()].map(r => r.cs[0])),
    fresh = l => {
      const n = l.filter(r => !lands.has(r.cs[0]));
      return n.length ? n : l;
    };
  if (one) {
    const kinds = new Set([...had.values()].map(r => r.f)),
      home = inC(t.to).filter(ok),
      other = home.filter(r => !kinds.has(r.f));
    return (
      best(other.length ? other : home) ||
      best(R.filter(r => ok(r) && r.cs[0] && cuisine(r.cs[0]) === group)) ||
      best(R.filter(r => ok(r) && r.cs[0]))
    );
  }
  return (
    best(fresh(R.filter(r => ok(r) && r.cs[0] && (!group || cuisine(r.cs[0]) === group)))) ||
    best(fresh(R.filter(r => ok(r) && r.cs[0])))
  );
};

/* Plans the route. The old one is kept, in case they want it back. */
const tourFill = t => {
  const plan = PLANS_T[t.kind],
    slots = typeof plan === 'string' ? Array(t.stops).fill(plan) : plan[t.stops],
    had = new Map(),
    d = [];
  for (const s of slots) {
    const r = pickStop(s, t, had);
    if (!r) continue;
    had.set(r.id, r);
    d.push({ k: 'r:' + r.id, who: '', s });
  }
  if (!d.length) return 0;
  /* If nothing came from the country itself, save a spot for one of its own dishes. */
  if (t.to && t.to[0] !== '@' && !['breakfast', 'sweet'].includes(t.kind) && ![...had.values()].some(r => r.cs.includes(t.to))) {
    const own = mixUp(inC(t.to).filter(r => P[r.p])).sort((a, b) => SLOTS.main(b) - SLOTS.main(a))[0];
    if (own) d[Math.min(1, d.length - 1)] = { k: 'r:' + own.id, who: '' };
  }
  if (cn.trip || cn.n) {
    cn.old = cn.d;
    cn.oldN = cn.n;
    cn.oldT = cn.trip;
  }
  cn.trip = t;
  cn.d = d;
  cn.at = 0;
  cn.idea = '';
  cn.n = t.to ? (t.to[0] === '@' ? `A tour of ${t.to.slice(1)} kitchens` : `A trip to ${/^(United|Philippines)/.test(t.to) ? 'the ' : ''}${t.to}`) : 'A trip around the world';
  cn.place = t.to;
  cn.food = cn.meal = '';
  cn.see = 0;
  if (t.g) cn.g = t.g;
  delete cn.trip.g;
  cnSave();
  return d.length;
};

/* Trades one stop for another that fits the same part of the meal. */
const swapStop = n => {
  const d = cn.d[n],
    x = dishOf(d),
    had = new Map(cn.d.filter(y => y.k.startsWith('r:')).map(y => [y.k.slice(2), rec(y.k.slice(2))]).filter(y => y[1])),
    c = courseOf(x),
    r = pickStop(d.s || { bread: 'side', sweet: 'sweet', starter: 'starter' }[c] || 'main', trip(), had);
  if (r) cn.d[n] = { k: 'r:' + r.id, who: d.who || '', s: d.s };
  return !!r;
};

/* What the guide says at a stop: the dish’s own story when we know it, or a line for that part of the meal. */
const SAYS = {
  starter: ['We’ll start small, so nobody spoils their dinner.', 'Set this out first and let people pick while you finish the rest.', 'A little something to wake everyone up.'],
  main: ['This is what we came for. Clear some room on the table.', 'Put this one right in the middle and let everyone dig in.', 'Take your time here. It’s the heart of the trip.'],
  side: ['Keep this close. You’ll want it for scooping and soaking up.', 'It goes with everything else on the route.', 'Don’t skip this one. It pulls the plate together.'],
  sweet: ['Save room. This is how we end the day.', 'Put the kettle on. This one goes with a story.', 'One more stop before we head home.']
};
const stopSay = (d, x, n) => {
  const r = d.k.startsWith('r:') && rec(d.k.slice(2));
  if (r?.h) return r.h;
  if (r?.d) return r.d;
  const c = { bread: 'side', bite: 'starter', morning: 'starter', quick: 'main' }[d.s || courseOf(x)] || d.s || courseOf(x),
    l = SAYS[c] || SAYS.main;
  return l[(n + x.t.length) % l.length];
};

/* The guide: a wooden spoon in a sun hat. */
const GUIDE = `<svg class="kguide" viewBox="0 0 120 170" aria-hidden="true"><path d="M52 92h16l4 66q0 8-12 8t-12-8z" fill="#c9873f"/><ellipse cx="60" cy="68" rx="34" ry="40" fill="#e2a55b"/><ellipse cx="60" cy="71" rx="26" ry="31" fill="#f3c684"/><circle cx="50" cy="68" r="3.600" fill="#12352a"/><circle cx="70" cy="68" r="3.600" fill="#12352a"/><path d="M49 80q11 11 22 0" fill="none" stroke="#12352a" stroke-width="3.400" stroke-linecap="round"/><circle cx="43" cy="77" r="4.500" fill="#d6382b" opacity=".35"/><circle cx="77" cy="77" r="4.500" fill="#d6382b" opacity=".35"/><path d="M10 47q50-20 100 0-6 9-50 9T10 47z" fill="#fff3d6" stroke="#12352a" stroke-width="2.500"/><path d="M33 42q2-32 27-32t27 32q-27-9-54 0z" fill="#fff3d6" stroke="#12352a" stroke-width="2.500"/><path d="M33 42q27-9 54 0l-.6-8q-26-8-52.800 0z" fill="#d6382b"/><path d="M44 102q16 9 32 0l3 10q-19 10-38 0z" fill="#ffb938" stroke="#12352a" stroke-width="2"/><path d="M68 111l15 18-13-3-6 9-4-22z" fill="#ffb938" stroke="#12352a" stroke-width="2" stroke-linejoin="round"/></svg>`;

/* A speech bubble beside the guide. */
const guideSays = (t, id = '') => `<div class="ksay">${GUIDE}<p ${id ? `id="${id}" role="status"` : ''}>${t}</p></div>`;

/* The route, one stop open at a time, with who’s bringing what. */
const cnMenu = () => {
  const a = cnDishes(),
    t = trip();
  if (!a.length) return '<div class="card mint"><h3>No stops yet</h3><p>Tell the guide where to go, or add a dish below.</p></div>';
  const at = Math.min(cn.at || 0, a.length - 1);
  return `<ol class="kroute">${a
    .map(({ d, n, x }, i) => {
      const ti = esc(x.t),
        r = d.k.startsWith('r:') && rec(d.k.slice(2)),
        c = r && cardFor(r),
        hop = r && t.to && t.to[0] !== '@' && !r.cs.includes(t.to) && r.cs[0],
        land = r && r.cs[0],
        label = COURSE_T[d.s || courseOf(x)] || 'Stop',
        open = i === at;
      return `<li class="${open ? 'on' : ''}"><button type="button" class="kstop" data-kt="at" data-v="${i}" aria-expanded="${open}"><span class="kn">${i + 1}</span><span><small>Stop ${i + 1}: ${label}${hop ? `, a short hop to ${esc(hop)}` : ''}</small><b>${ti}</b></span>${open ? '' : cnThumb(d, x)}</button>${
        open
          ? `<div class="kopen"><div class="kpic">${r ? `<a href="${x.h}">${pic(r)}</a>` : cnThumb(d, x)}</div><div class="g"><div class="kq"><p>${stopSay(d, x, n)}</p></div><p class="small">${esc([x.w, x.kl || FOOD[x.f][0]].filter(Boolean).join(' · '))}${c ? `<br>${mins(c.p + c.c)} of cooking. ${['Easy going', 'Takes a little practice', 'A climb, and worth it'][hard(r) - 1]}.` : ''}</p><p class="cnq">Make ${howMuch(x)}</p><div class="row">${x.h ? `<a class="btn pri" href="${x.h}">Open the recipe</a>` : ''}${r ? `<button type="button" data-kt="swap" data-v="${n}">Try a different dish</button>` : ''}<button type="button" data-cn="del" data-v="${n}" aria-label="Skip ${ti}">Skip this stop</button></div><label class="cnwho">Who’s cooking this one?<input data-cnw="${n}" maxlength="40" value="${esc(d.who || '')}" placeholder="Me, or someone who’s coming"></label>${land ? `<label class="row ck"><input type="checkbox" data-kstamp="${esc(land)}" ${passport[land] ? 'checked' : ''}> We cooked it. Stamp my passport for ${esc(land)}</label>` : ''}<div class="cnm">${vidBox(d, x.t)}${dbOn() && String(d.k).startsWith('x:') ? `<button type="button" data-cn="share" data-v="${n}" style="justify-self:start">Share the recipe with everyone</button>` : ''}<details><summary>${cnPix[d.k] || d.v ? 'Change the photo or video' : 'Add your photo or a video'}</summary><div class="g" style="margin-top:12px"><label>Your photo of ${ti}<input type="file" accept="image/*" data-cnp="${n}"></label>${cnPix[d.k] ? `<button type="button" data-cn="nopic" data-v="${n}" style="justify-self:start">Take my photo off</button>` : ''}<label>YouTube or TikTok link<input type="url" inputmode="url" maxlength="300" data-cnv="${n}" value="${esc(d.v || '')}" placeholder="Paste a link"></label><p class="small" role="status" data-cnx="${n}"></p></div></details></div><div class="row kgo">${i ? `<button type="button" data-kt="at" data-v="${i - 1}">Back a stop</button>` : ''}${i < a.length - 1 ? `<button type="button" class="man" data-kt="at" data-v="${i + 1}">Next stop: ${esc(a[i + 1].x.t)}</button>` : '<a class="btn man" href="#same" data-kt="pack">Last stop. Let’s pack</a>'}</div></div></div>`
          : ''
      }</li>`;
    })
    .join('')}</ol>`;
};

/* The passport: a stamp for every country you’ve cooked from. This device only. */
let passport = load('passport', {});
const stampBox = () => {
  const l = Object.keys(passport).sort((a, b) => passport[a] - passport[b]),
    all = Object.values(WORLD).flat().filter(c => inC(c).length).length;
  return `<h2>My passport</h2><p>${l.length ? `${l.length} of ${all} countries so far.` : `Cook a dish, tick “We cooked it,” and its country gets stamped here. There are ${all} to collect.`}</p>${l.length ? `<ul class="kstamps">${l.map((c, i) => `<li style="--r:${[-8, 5, -3, 9, -6][i % 5]}deg;--c:${['var(--redt)', 'var(--green)', '#2b5f8a'][i % 3]}"><b>${esc(c)}</b><small>${new Date(passport[c]).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</small></li>`).join('')}</ul>` : ''}`;
};

/* Everything about the place: hello, thank you, a custom and the flavors. */
const arrival = () => {
  const t = trip(),
    l = LOCAL[t.to],
    say = t.near
      ? `We don’t have recipes from ${esc(t.near)} yet, so I’ve planned some stops close by. Know a dish from there? <a href="#box">Be the first to add it</a>.`
      : l && !cn.d.some(d => d.k.startsWith('r:') && rec(d.k.slice(2))?.cs.includes(t.to))
        ? `<b lang="und" translate="no">${l[0]}!</b> I don’t have ${{ breakfast: 'breakfasts', sweet: 'desserts' }[t.kind] || 'dishes'} from ${esc(t.to)} yet, so these stops are close by. Know one? <a href="#box">Add it for everyone</a>.`
      : l
        ? `<b lang="und" translate="no">${l[0]}!</b> Welcome to ${esc(cn.n.replace(/^A trip to /, ''))}. Here’s what I’ve planned for us.`
        : t.to
          ? `Welcome! We’ll visit a different kitchen at every stop.`
          : 'Keep your passport out. Every stop is a new country.';
  return `${guideSays(say, 'ktSay')}${l && !t.near ? `<dl class="kfacts"><div><dt>Say hello</dt><dd translate="no">${l[0]}</dd><p class="small">${l[1]}</p></div><div><dt>Say thank you</dt><dd translate="no">${l[2]}</dd><p class="small">${l[3]}</p></div><div><dt>At the table</dt><p>${l[4]}</p></div><div><dt>Flavors to know</dt><p>${l[5][0].toUpperCase() + l[5].slice(1)}</p></div></dl>` : ''}`;
};

/* The ticket across the top of the route. */
const ticket = () => {
  const t = trip(),
    n = cnDishes().length;
  return `<div class="kticket"><div><small>From</small><b>Your kitchen</b></div><svg viewBox="0 0 120 24" aria-hidden="true"><path d="M4 12h96" stroke="currentColor" stroke-width="2.500" stroke-dasharray="2 8" stroke-linecap="round"/><path d="M98 4l16 8-16 8 4-8z" fill="currentColor"/></svg><div><small>To</small><b>${esc(cn.trip ? t.near || toName(t.to) : cn.n || 'Your own route')}</b></div><div><small>Trip</small><b>${cn.trip ? KINDS_T[t.kind][0] : 'Your picks'}</b></div><div><small>Stops</small><b>${n}</b></div><div><small>Travelers</small><b id="ktG">${cn.g}</b></div></div>`;
};

/* Does this person have a route yet? */
const hasRoute = () => !!(cn.trip || cn.n || cn.idea || cn.d.map(d => d.k).join() !== 'r:momo,r:jollof,r:tres-leches');

/* The route and everything that goes with it. */
const routeBox = () =>
  !hasRoute()
    ? ''
    : `${ticket()}${cn.trip ? arrival() : ''}<div class="row" style="margin:20px 0"><h2 style="flex:1 1 260px">${esc(cn.n || 'Our route')}</h2>${cn.trip ? '<button type="button" data-kt="again">Plan it again</button>' : ''}<button type="button" data-cn="back" ${cn.old ? '' : 'hidden'}>Bring back my last route</button></div><div id="cnMenu">${cnMenu()}</div>
<section class="card mint g" id="ktPack" style="margin-top:24px"><h2>Pack your bags</h2><div class="cnf"><label>What are you calling this trip?<input id="cnName" maxlength="60" value="${esc(cn.n)}" placeholder="Saturday in Seoul"></label><label>How many travelers?<input id="gn" type="number" min="1" max="200" value="${cn.g}"></label><label>How hungry?<select id="cnHun">${opts(
        [
          ['0.75', 'Just a taste of each'],
          ['1', 'A regular dinner'],
          ['1.3', 'Very hungry']
        ],
        String(cn.h)
      )}</select></label></div><div class="row"><button type="button" class="pri" data-kt="shop">Add it all to my Shopping List</button><button type="button" class="man" data-cn="copy">Copy the plan to send</button><button type="button" data-cn="clear">Clear the route</button></div><p class="small" role="status" id="ktMsg">Amounts are friendly guesses, with everyone trying a bit of everything. Your list uses each recipe’s own amounts, so check how many it feeds.</p></section>`;

/* The radio buttons on the form. */
const ktPills = (name, a, v) =>
  `<div class="pills kpills">${a.map(([k, n, d]) => `<label><input type="radio" name="${name}" value="${k}" ${String(k) === String(v) ? 'checked' : ''}><span>${n}${d ? `<small>${d}</small>` : ''}</span></label>`).join('')}</div>`;

/* Countries to tap, for one part of the world. */
const landCards = g =>
  `<div class="ctry">${WORLD[g]
    .filter(c => inC(c).length)
    .map(c => `<button type="button" data-kt="to" data-v="${c}" aria-pressed="${trip().to === c}">${tile([...inC(c)].reverse())}<span><b>${c}</b><br><span class="small" translate="no">${LOCAL[c]?.[0] || ''}</span></span></button>`)
    .join('')}</div>`;
let ktArea = '';

Object.assign(V, {
  /* ---- Kitchen Travel Guide (#same) ---- */
  same() {
    const t = trip();
    ktArea ||= (t.to && (t.to[0] === '@' ? t.to.slice(1) : cuisine(t.to))) || 'Mediterranean';
    return `<div class="khero"><div class="w"><h1>Kitchen Travel Guide</h1>${guideSays(hasRoute() ? 'Welcome back! Where to next?' : 'Hi, I’m your guide. Tell me where you’d like to eat, and I’ll plan the trip.', 'ktHi')}<form id="ktAsk" class="find"><label class="sr" for="ktT">Where would you like to go?</label><input id="ktT" name="t" maxlength="80" autocomplete="off" placeholder="Easy Thai dinner for 4"><button class="pri">Take me there</button></form><p class="small">Try a country, a kind of food or a whole sentence, like “Greek breakfast” or “Mexican dessert for 8.”</p></div></div>
<div class="w sec" style="padding-top:28px"><details class="card kform" id="ktForm" ${hasRoute() ? '' : 'open'}><summary><b>Or plan it step by step</b></summary><form class="g" id="ktPlan"><fieldset><legend>1. Where to?</legend><p id="ktTo" class="kto">${esc(t.near || toName(t.to))}</p><div class="row"><button type="button" data-kt="to" data-v="">Around the world</button><button type="button" data-kt="lucky">Surprise me</button></div><div class="chips wrap" role="group" aria-label="Parts of the world" style="margin-top:14px">${Object.keys(WORLD)
      .map(g => `<button type="button" data-kt="area" data-v="${g}" aria-pressed="${g === ktArea}">${g}</button>`)
      .join('')}</div><div id="ktLands">${landCards(ktArea)}</div></fieldset>
<fieldset><legend>2. What kind of trip?</legend>${ktPills('kind', Object.entries(KINDS_T).map(([k, v]) => [k, v[0], v[1]]), t.kind)}</fieldset>
<div class="g two"><fieldset><legend>3. How hard should the cooking be?</legend>${ktPills('ease', Object.entries(EASE), t.ease)}</fieldset><div class="cnf"><label>How many stops?<select name="stops">${opts([1, 2, 3, 4, 5, 6].map(n => [String(n), n === 1 ? '1 dish' : n + ' dishes']), String(t.stops))}</select></label><label>How many travelers?<input name="g" type="number" min="1" max="200" value="${cn.g}"></label></div></div>
<button class="pri" style="justify-self:start">Plan my trip</button></form>
<div class="cnh g"><h3>Or take a ready-made tour</h3><div class="cnf"><label>Theme<select id="cnIdea"><option value="">Choose a theme</option><optgroup label="Mix it up">${opts(Object.entries(IDEAS), cn.idea)}</optgroup><optgroup label="Themed cooking nights">${nightOpts('cook')}</optgroup><optgroup label="Cuisine nights">${nightOpts('cuisine')}</optgroup><optgroup label="Holiday spreads">${nightOpts('holiday')}</optgroup><optgroup label="One food, many countries">${opts(
      Object.entries(FOOD)
        .filter(([f]) => new Set(R.filter(r => r.f === f && r.cs[0]).map(r => r.cs[0])).size > 2)
        .map(([f, v]) => ['same:' + f, v[0] + ' from everywhere']),
      cn.idea
    )}</optgroup></select></label><button type="button" data-cn="fill">Take this tour</button></div><p id="cnTip" class="cntip" role="status">${esc(ideaTip(cn.idea))}</p></div></details>
<div id="ktRoute" style="margin-top:28px">${routeBox()}</div>
<section id="ktPass" class="card g" style="margin-top:24px">${stampBox()}</section>
<details class="card kform" style="margin-top:24px"><summary><b>Add your own stops</b></summary><div class="g two" style="align-items:start;margin-top:16px"><div class="g"><h3>From KinCooks</h3><div class="cnf"><div class="g cnt"><label>Where’s it from?<select data-cnf="place"><option value="">Anywhere in the world</option><option value="~" ${cn.place === '~' ? 'selected' : ''}>Type a country or place…</option>${placeOpts(cn.place)}</select></label><label data-typed="place" ${cn.place === '~' ? '' : 'hidden'}>Type the country or place<input data-cnt="placeT" list="cnNations" maxlength="40" value="${esc(cn.placeT || '')}" placeholder="The Philippines" autocomplete="off"></label></div><div class="g cnt"><label>What kind of food?<select data-cnf="food"><option value="">Any kind</option><option value="~" ${cn.food === '~' ? 'selected' : ''}>Type a kind of food…</option>${kindOpts(cn.food)}</select></label><label data-typed="food" ${cn.food === '~' ? '' : 'hidden'}>Type the kind of food<input data-cnt="foodT" maxlength="40" value="${esc(cn.foodT || '')}" placeholder="Noodles, pancakes, street food" autocomplete="off"></label></div><label>For which meal?<select data-cnf="meal"><option value="">Any meal</option>${opts(
      Object.entries(MEAL).map(([k, v]) => [k, v[0]]),
      cn.meal
    )}</select></label></div><div id="cnPick" class="g">${cnPicker()}</div>
<div class="cnh g"><h3>A whole holiday spread</h3><div class="cnf"><label>Which holiday?<select id="cnHol"><option value="">Choose a holiday table</option>${nightOpts('holiday')}</select></label><button type="button" data-cn="spread">Add the whole spread</button></div><p class="small" id="cnHolMsg" role="status"></p></div></div>
<form id="cnOwn" class="g"><h3>A dish from your family</h3><label>What’s the dish?<input name="t" required maxlength="70" placeholder="Auntie’s pancit"></label><div class="cnf"><label>Where’s it from?<input name="w" list="cnNations" maxlength="40" value="${cn.place === '~' ? esc(cn.placeT || '') : ''}" placeholder="Type any country" autocomplete="off"></label><label>What kind of food?<select name="f">${kindOpts('mains')}<option value="~">Type a kind of food…</option></select></label><label hidden data-typed="own">Type the kind of food<input name="fl" maxlength="40" placeholder="Street food"></label></div><label>Got a photo?<input name="file" type="file" accept="image/*"></label><label>YouTube or TikTok video<input name="v" type="url" inputmode="url" maxlength="300" placeholder="Paste a link, if there is one"></label><button class="pri">Add my dish</button><p class="small" role="status" id="cnOwnMsg"></p><p class="small">Your photos stay on this device. Use your own, and leave children’s faces out. Want everyone to have the recipe? <a href="#box">Share it in the family recipe box</a>.</p></form></div><datalist id="cnNations">${NATIONS.map(c => `<option value="${esc(c)}"></option>`).join('')}</datalist></details>
<div class="g two" style="margin-top:24px;align-items:start"><section class="card mint g"><h2>Stories for the ride</h2><div id="cnAsk">${cnAsk()}</div><div class="row"><button type="button" data-cn="ask">Different questions</button></div></section>
<section class="kid"><h2>Travel bingo</h2><p>Tap a square when you’ve done it. Three in a row wins the last bite.</p><div class="bingo">${['I tried a new dish', 'I tried two countries', 'I asked for a story', 'I liked a surprise', 'I said thank you in a new language', 'I found it on a map', 'I helped set the table', 'I guessed an ingredient', 'I’d eat it again'].map(x => `<button aria-pressed="false" data-bingo>${x}</button>`).join('')}</div><p id="bingoMsg" role="status" style="font-weight:700;margin-top:10px"></p></section></div>
<section id="cnSee" style="margin-top:40px">${cnSee()}</section></div>`;
  }
});

/* Redraws the parts that change, so nobody loses what they’re typing. */
const cnDraw = () => {
  cnSave();
  if (cur !== 'same') return;
  $('#ktRoute').innerHTML = routeBox();
  $('#cnPick').innerHTML = cnPicker();
  $('#cnAsk').innerHTML = cnAsk();
  famPics();
};

/* Draws a new trip and goes to it. */
const ktGo = t => {
  const ok = tourFill({ ...t, ease: +t.ease || 2, stops: Math.min(6, Math.max(1, +t.stops || 4)) });
  if (!ok) {
    $('#ktHi').textContent = 'I couldn’t find enough dishes for that one. Try another kind of trip, or a place nearby.';
    $('#ktHi').scrollIntoView({ block: 'center' });
    return;
  }
  ktArea = '';
  go(1);
  $('#ktForm').open = false;
  const r = $('#ktRoute');
  r.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  r.setAttribute('tabindex', '-1');
  r.focus({ preventScroll: true });
};

/* Reads the step-by-step form. */
let ktPickTo = null;
const ktRead = () => {
  const d = new FormData($('#ktPlan')),
    t = trip();
  return {
    to: ktPickTo ?? t.to,
    near: ktPickTo == null ? t.near || '' : '',
    kind: KINDS_T[d.get('kind')] ? d.get('kind') : 'dinner',
    ease: +d.get('ease'),
    stops: +d.get('stops'),
    g: Math.min(200, Math.max(1, Math.round(+d.get('g')) || 1))
  };
};

document.addEventListener('submit', e => {
  if (e.target.id === 'ktAsk') {
    e.preventDefault();
    const v = e.target.t.value.trim(),
      t = v && hearTrip(v);
    ktPickTo = null;
    if (t) ktGo(t);
    else {
      $('#ktHi').textContent = v
        ? `I don’t know the way to “${v}” yet. Name a country or a part of the world, or pick one below.`
        : 'Just name a place. “Italy” is enough to get us moving.';
      $('#ktForm').open = true;
      e.target.t.focus();
    }
  } else if (e.target.id === 'ktPlan') {
    e.preventDefault();
    const t = ktRead();
    ktPickTo = null;
    ktGo(t);
  }
});

document.addEventListener('click', e => {
  const b = e.target.closest('[data-kt]');
  if (!b || cur !== 'same') return;
  const { kt: a, v } = b.dataset;
  if (a === 'to') {
    ktPickTo = v;
    $('#ktTo').textContent = toName(v);
    $$('[data-kt=to]').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === v));
  } else if (a === 'area') {
    ktArea = v;
    $$('[data-kt=area]').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === v));
    $('#ktLands').innerHTML = landCards(v);
  } else if (a === 'lucky') {
    const l = Object.values(WORLD)
      .flat()
      .filter(c => inC(c).length > 2 && c !== trip().to);
    const t = ktRead();
    ktPickTo = null;
    ktGo({ ...t, near: '', to: l[Math.floor(Math.random() * l.length)] });
  } else if (a === 'at') {
    cn.at = +v;
    cnSave();
    $('#cnMenu').innerHTML = cnMenu();
    famPics();
    const li = $('.kroute li.on');
    li.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    $('.kstop', li).focus({ preventScroll: true });
  } else if (a === 'swap') {
    if (swapStop(+v)) cnDraw();
    else say(b, 'That’s the only one like it');
  } else if (a === 'again') ktGo(trip());
  else if (a === 'pack') {
    e.preventDefault();
    $('#ktPack').scrollIntoView({ behavior: 'smooth' });
  } else if (a === 'shop') {
    const q = listFor('', 'Shopping', 'me'),
      l = cn.d.map(d => [d, cardOf(d.k)]).filter(x => x[1]?.i);
    l.forEach(([, c]) =>
      c.i
        .split('\n')
        .map(x => x.trim())
        .filter(Boolean)
        .forEach(t => q.i.push({ t: clip(t, 140) }))
    );
    const over = q.i.length > 150;
    q.i = q.i.slice(-150);
    keepSt('me');
    $('#ktMsg').innerHTML = l.length
      ? `Packed! ${l.length} ${l.length === 1 ? 'recipe is' : 'recipes are'} on your <a href="#shopping">Shopping List</a>.${over ? ' The list was full, so the oldest items came off.' : ''}`
      : 'There’s no ingredient list for these dishes yet.';
  }
});

/* Stamps, and the traveler count on the ticket. */
document.addEventListener('change', e => {
  const c = e.target.dataset?.kstamp;
  if (!c) return;
  if (e.target.checked) passport[c] = Date.now();
  else delete passport[c];
  save('passport', passport);
  $('#ktPass').innerHTML = stampBox();
});
document.addEventListener('input', e => {
  if (e.target.id === 'gn' && $('#ktG')) setTimeout(() => ($('#ktG').textContent = cn.g));
});
