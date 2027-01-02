/* ============================================================================
   KINCOOKS  |  BUSY NIGHTS
   Recipes for people in a hurry: by time, steps, ingredients, cost and cleanup.
   ============================================================================
   In this file:
     MINS      About how long each dish takes from start to finish. Our estimates, in minutes.
     FEW       Dishes with only a few steps.
     ONEPOT    Dishes made in one pot, pan or bowl.
     HANDSOFF  Dishes that cook by themselves while you do something else.
     FAMILIAR  Easy-to-find ingredients. LOWCOST are the ones that don’t cost much.
     SPICED    Dishes left out of Familiar favorites because of their spices.
     BUSY      The eight sections: [name, short line, which recipes, photo].
     busyOf    Every recipe in one section.
     V.busy    The page for each one.

   When you add a recipe, add it to MINS with an honest time. The others work out from there.
   ============================================================================ */

/* About how long each dish takes, from start to finish. */
const MINS = Object.fromEntries(
  Object.entries({
    10: 'Scrambled eggs|Perfect scrambled eggs|Crispy fried eggs|Poached eggs|Fluffy egg white omelette|Hummus|Tzatziki|Whipped feta dip|Smoked salmon dip|Pan con tomate|Egg fried rice|Skordalia garlic dip',
    15: 'Turkish eggs|Egg sandwich|Veggie breakfast sandwich|Sausage and egg muffin|Garlic noodles|Sesame soba noodles|Veggie sesame noodles|Kimchi fried rice|7-layer dip|French onion dip|Spanish garlic mushrooms|Gambas al ajillo, Spanish garlic shrimp|Chimichurri shrimp|Creamy garlic prawns|Chorizo bites|Ful mudammas|Tuna tostadas|Fattoush salad|Prawn, mango and avocado salad|Cranberry sauce|Garlic bread|Beef fried rice|No-bake coconut sweets',
    20: 'Chilaquiles|Chorizo and egg breakfast tacos|Buttermilk pancakes|Pikelets|Egg foo young|Chicken fried rice|Thai fried rice|Nasi goreng|Veggie nasi goreng|Pad see ew|Pad woon sen|Lo mein with vegetables|Drunken noodles|Mongolian beef noodles|Hokkien noodles|Chicken lettuce wraps|Quick chickpea curry|Chicken and sweet corn soup|Spicy wontons in chilli sauce|Queso dip|Sheet-pan baked eggs|Shrimp saganaki|Lemonade scones|Coconut ladoo',
    25: 'Shakshuka|Caprese baked eggs|Baked eggs with spinach and mushrooms|Frittata, your way|Pineapple fried rice|Thai pineapple fried rice|Lo mein|Crispy chow mein|Singapore noodles|Singapore chicken noodles|Mie goreng|Sichuan pork noodles|Beef and broccoli stir-fry|Beef bulgogi|Japanese Mum’s chicken|Tom yum soup|Crispy pan-fried gnocchi with veggies|Sukuma wiki greens|Crispy Korean pancakes|Baked barramundi|Peanut butter cookies|Deviled eggs|Dan dan noodles|Okroshka cold soup',
    30: 'Pad thai|Beef bulgogi rice bowls|Bourbon chicken|Classic tomato soup|Creamy broccoli soup|Creamy Cajun chicken pasta|Shrimp ceviche verde|Spinach artichoke dip|Hot corn dip|Hot buffalo chicken dip|Baked feta with harissa chickpeas|Vegetarian breakfast burritos|Frittata egg muffins|Bacon and egg breakfast muffins|Afghan chickpea curry|Brazilian coconut chickpea curry|Chocolate chip cookies|One-bowl vegan chocolate chip cookies|One-bowl snickerdoodles|Salmorejo, chilled tomato soup|Curried sausages|Thai green curry|Panang curry|Syrniki cheese pancakes|Goan fish curry|Choc chip peanut butter cookies|Stovetop rice pudding',
    40: 'Baked feta dip with cherry tomatoes|Stuffed mushrooms|Tofu shawarma bowls|Peruvian burritos|Shrimp po’ boys|Sumac chicken|Chicken tikka masala|Butter chicken|Palak paneer|Chana aloo curry|Beef stroganoff|Spanish rice|Middle Eastern rice|One-pot Mexican chicken and rice|One-pan Mexican chicken and rice|Mushroom soup|Pumpkin soup|Leek and potato soup|Thai coconut pumpkin soup|Egg bites|Flour tortillas|Easy soft flatbread|Monster cookies|Snickerdoodles|Cornbread muffins|Mexican wedding cookies|Brown butter oatmeal cookies|Soft oatmeal raisin cookies|Bulgogi chicken tacos|Korean meatballs|Zucchini fritters|Pakora|Rissoles|Keftedes|Jamaican rice and peas|Bibimbap|Kedgeree|Arroz con leche|Creamy cinnamon rice pudding|Chicken satay curry|Lasagna soup|Moqueca fish stew|Chicken gyros|Qeema|Dal|Aloo paratha|Anzac biscuits|Japchae',
    50: 'Best lentil soup|Lentil soup|Minestrone with kale|Minestrone|Tortilla soup|Chicken tortilla soup|Enchiladas verdes|Easy chicken enchiladas|Veggie black bean enchiladas|Chicken pasta bake|Tuna noodle casserole|Oven-baked chicken and rice|Portuguese chicken and rice|Spaghetti with meat sauce|Classic beef chili|Baked vegetable frittata|Kuku sabzi|Zucchini slice|Apple crisp|Mixed berry crisp|Peach crisp|Strawberry cobbler|Blueberry cobbler|Zesty lemon bars|Classic cornbread|Easy soda bread|Irish soda bread|Patatas bravas|Baked tostones|Berbere baked potatoes|Chicken Parmesan|Baked butter chicken|Baked mac and cheese|Classic meatloaf|Chicken korma|Classic jollof rice|Italian wedding soup|Kuku paka chicken curry|Sticky chicken wings|Mujadara|Baked eggplant tikka masala|Peri-peri grilled chicken|Baba ganoush|Fish chowder|Potato latkes|Baked apples|Chocolate crinkle cookies|Zaalouk|Cottage pie'
  }).flatMap(([m, l]) => l.split('|').map(t => [t, +m]))
);

/* Our cards have a time for every dish, plus any chilling, rising or marinating the cook has to wait for. */
const waitOf = c =>
  Math.max(
    0,
    ...c.t.join(' ').split(/(?<=\.) /).map(s => {
      if (!/chill|rest |rest$|rise|marinat|freeze|soak|dry |leave|overnight|let it|mix .* hour/i.test(s)) return 0;
      const m = s.match(/(\d+½?|½)(?: to (\d+))? (minute|hour|day)/);
      return /overnight/i.test(s) ? 480 : m ? parseFloat(m[1].replace('½', '.5')) * { minute: 1, hour: 60, day: 1440 }[m[3]] : 0;
    }),
    /soaked overnight|soaked and/.test(c.i.join()) ? 480 : 0
  );
for (const [t, c] of Object.entries(CARD)) MINS[t] = c.p + c.c + (waitOf(c) > c.p ? waitOf(c) : 0);

/* Dishes with only a few steps. */
const FEW = new Set(
  'Scrambled eggs|Perfect scrambled eggs|Crispy fried eggs|Poached eggs|Egg sandwich|Sheet-pan baked eggs|Turkish eggs|Hummus|Tzatziki|Whipped feta dip|Smoked salmon dip|7-layer dip|French onion dip|Pan con tomate|Garlic bread|Garlic noodles|Sesame soba noodles|Spanish garlic mushrooms|Gambas al ajillo, Spanish garlic shrimp|Chorizo bites|Cranberry sauce|Oven-baked chicken and rice|One-pot Mexican chicken and rice|One-pan Mexican chicken and rice|Baked feta dip with cherry tomatoes|Baked feta with harissa chickpeas|Lemonade scones|Peanut butter cookies|No-bake coconut sweets|Coconut ladoo|Chia pudding with yogurt|Strawberries and cream chia pudding|Overnight chocolate chia pudding|Mocha chia pudding|Quick chickpea curry|Easy soda bread|No-knead crusty bread|Baked barramundi|Classic tomato soup|Potato bake|Baked apples|Strawberry cobbler|Queso dip|Sumac chicken|Shortbread|Banana bread|Stovetop rice pudding|Hot buffalo chicken dip|Spinach artichoke dip|Frittata, your way|Jamaican rice and peas|Lentil soup|Sticky chicken wings|Ful mudammas'.split(
    '|'
  )
);

/* Dishes made in one pot, pan or bowl. */
const ONEPOT = new Set(
  'Shakshuka|One-pot Mexican chicken and rice|One-pan Mexican chicken and rice|Oven-baked chicken and rice|Portuguese chicken and rice|Spanish rice|Classic jollof rice|Ghana jollof rice|Jamaican rice and peas|Lentil soup|Best lentil soup|Minestrone|Minestrone with kale|Classic tomato soup|Classic beef chili|Lasagna soup|Vegetable beef soup|Old-fashioned vegetable beef soup|Leek and potato soup|Creamy broccoli soup|Chicken and sweet corn soup|Tortilla soup|Chicken tortilla soup|Quick chickpea curry|Afghan chickpea curry|Brazilian coconut chickpea curry|Hungarian goulash|Harira|Githeri corn and beans|Maafe peanut stew|Persian chicken and rice|Egg fried rice|Chicken fried rice|Kimchi fried rice|Beef fried rice|Frittata, your way|Curried sausages|Portuguese chicken and potato bake|Crispy pan-fried gnocchi with veggies|Sukuma wiki greens|Shrimp saganaki|Creamy garlic prawns|Mushroom soup|Pumpkin soup|Pea and ham soup|One-bowl vegan chocolate chip cookies|One-bowl snickerdoodles|Yassa chicken|Sheet-pan baked eggs|Baked feta with harissa chickpeas'.split(
    '|'
  )
);

for (const [t, c] of Object.entries(CARD)) if (c.t.length <= 3 && c.i.length <= 8) FEW.add(t);
'Chicken and sausage jambalaya|Shrimp boil|Pot roast|Coconut rice|Beef plov|Zuppa Toscana|Loaded potato soup|Corn chowder|Cabbage soup|Pasta e fagioli|Chicken noodle soup|Brunswick stew|Miso soup|Chicken adobo'.split('|').forEach(t => ONEPOT.add(t));

/* Dishes that cook by themselves while you do something else. */
const HANDSOFF = new Set(
  'Oven-baked chicken and rice|Portuguese chicken and potato bake|Moroccan baked chicken with chickpeas|Baked butter chicken|Lamb tagine|Beef tagine|Hungarian goulash|Classic beef chili|Pea and ham soup|Lentil soup|Vegetable beef soup|Old-fashioned vegetable beef soup|No-knead crusty bread|Overnight chocolate chia pudding|Mocha chia pudding|Strawberries and cream chia pudding|Chia pudding with yogurt|Breakfast strata|Breakfast casserole|Potato bake|Scalloped potatoes|Chicken pasta bake|Baked mac and cheese|Classic meatloaf|Roast lamb with gravy|Cuban mojo chicken|Sticky chicken wings|Sheet-pan baked eggs|Baked feta dip with cherry tomatoes|Chicken cassoulet|Baked apples|Apple crisp|Banana bread|Chocolate mousse|Tandoori chicken|Shish tawook|Peri-peri grilled chicken|Maafe peanut stew|Sweet potato casserole|Vegetarian enchilada casserole|Berbere baked potatoes|Massaman curry'.split(
    '|'
  )
);

'Pork carnitas|Pot roast|BBQ ribs|Red beans and rice|Beef stew|Birria|Pasta Bolognese|Prime rib|Southern collard greens|Glazed baked ham|Roast chicken|Braised lamb shanks|Irish stew'.split('|').forEach(t => HANDSOFF.add(t));

/* Easy-to-find ingredients. */
const FAMILIAR = new Set(
  'eggs|milk|butter|cheese|cheddar|mozzarella|parmesan|cream cheese|sour cream|yogurt|chicken|ground beef|ground pork|bacon|ham|sausage|tuna|ground turkey|onion|garlic|potato|carrot|celery|tomato|bell pepper|broccoli|corn|peas|green beans|lettuce|cucumber|spinach|mushrooms|apple|banana|lemon|lime|strawberries|blueberries|berries|orange|rice|pasta|bread|tortillas|breadcrumbs|crackers|black beans|kidney beans|beans|refried beans|white beans|oats|broth|peanut butter|jam|honey|maple syrup|soy sauce|mayonnaise|hot sauce|chocolate|cocoa|raisins|cornmeal|cookies|cabbage|scallions|herbs|cream|english muffins|pie crust|cinnamon|vanilla|cornstarch|molasses'.split(
    '|'
  )
);

/* The ones that don’t cost much. */
const LOWCOST = new Set(
  'eggs|milk|butter|cheese|cheddar|yogurt|chicken|ground beef|ground turkey|sausage|tuna|onion|garlic|potato|carrot|celery|tomato|cabbage|corn|peas|green beans|bell pepper|spinach|kale|collard greens|apple|banana|lemon|lime|rice|pasta|egg noodles|bread|pita|tortillas|breadcrumbs|cornmeal|black beans|kidney beans|white beans|refried beans|beans|chickpeas|lentils|split peas|black-eyed peas|oats|broth|peanut butter|soy sauce|herbs|scallions|ginger|hot sauce|chili|zucchini|cocoa|raisins|sour cream|buttermilk|plantain|sweet potato|mayonnaise|cornstarch|ginger'.split(
    '|'
  )
);

/* Can every main ingredient come from this list? */
const busyName = r => r.t.replace(/&amp;/g, '&');
const allIn = (r, set) => (USUAL[busyName(r)] || []).every(a => a.some(x => set.has(x.replace('!', ''))));
const notFussy = r => hard(r) < 3;

/* Dishes whose spices or sauces can take a special trip, even when the rest is familiar. */
const SPICED =
  /doro wat|berbere|sumac|vindaloo|bunny chow|qeema|kofta|maafe|chin chin|pryaniki|thai pork|bulgogi|nasi goreng|bibimbap|jollof|yassa|githeri|salmorejo|tikka|butter chicken|tawook|bobotie|malva|green borscht|peruvian burritos|cardamom|korean/i;

/* The eight sections: [name, short line, which recipes, photo, introduction]. */
const BUSY = {
  15: ['5 to 15 minutes', 'Faster than the drive-through.', r => MINS[busyName(r)] <= 15, 'F-turkish-eggs', 'Everyone’s hungry and nobody planned. These are on the table in about 15 minutes or less.'],
  30: ['30 minutes', 'From “what’s for dinner?” to done.', r => MINS[busyName(r)] <= 30 && MINS[busyName(r)] > 15, 'F-lo-mein', 'One episode of something, and dinner’s ready.'],
  60: ['Under an hour', 'Homemade, on a weeknight.', r => MINS[busyName(r)] < 60 && MINS[busyName(r)] > 30, 'C-vegetarian-enchiladas-recipe', 'A little more time and a lot more flavor. Most of it is oven or simmering time.'],
  steps: ['Just a few steps', 'Short enough to remember.', r => FEW.has(busyName(r)), '', 'No page-long instructions. Mix, cook, eat.'],
  easy: ['Familiar favorites', 'Simple ingredients, no special trip.', r => notFussy(r) && !SPICED.test(r.t) && allIn(r, FAMILIAR), '', 'Comfort food made with easy-to-find ingredients. Missing one? There’s nearly always a swap.'],
  budget: ['Big on flavor, small on cost', 'Feed everybody for less.', r => notFussy(r) && !r.m.includes('dessert') && allIn(r, LOWCOST), '', 'Rice, beans, eggs, potatoes and pasta do the heavy lifting here. Great for stretching a grocery trip.'],
  pot: ['One pot, one pan', 'Hardly any dishes.', r => ONEPOT.has(busyName(r)), '', 'It all cooks together, so there’s only one thing to scrub.'],
  off: ['Set it and walk away', 'Help with homework while it cooks.', r => HANDSOFF.has(busyName(r)), '', 'A few minutes of prep, then the oven, the stove or the fridge does the rest.']
};

/* Every recipe in one section, mixed so the countries take turns. */
const busyOf = k => {
  const seen = new Set();
  return R.filter(r => {
    const t = busyName(r);
    return !seen.has(t) && seen.add(t) && BUSY[k][2](r);
  });
};
let busyMeal = '',
  busyShow = 24;

/* One recipe, with its time. */
const busyCard = r => {
  const m = MINS[busyName(r)];
  return card(r).replace('<div class="in">', `<div class="in">${m ? `<p class="mins">About ${m} min</p>` : ''}`);
};

/* The page (#busy-15, #busy-easy and so on). */
V.busy = k => {
  if (!BUSY[k]) k = '15';
  const [n, , , , intro] = BUSY[k],
    all = busyOf(k),
    meals = Object.keys(MEAL).filter(m => ['breakfast', 'lunch', 'dinner', 'appetizers', 'dessert'].includes(m) && all.some(r => r.m.includes(m)));
  if (!meals.includes(busyMeal)) busyMeal = '';
  const l = all.filter(r => !busyMeal || r.m.includes(busyMeal)),
    rows = mix(
      l.map(r => ({ r, f: r.f, cs: r.cs, score: daily(r.id) * 2 + lift(r.id) * 0.5 })),
      busyShow,
      1.5
    );
  return `<div class="w sec"><p class="ptag">Busy nights</p><h1>${n}</h1><p>${intro}</p><nav class="chips wrap rct" aria-label="Busy nights">${Object.entries(
    BUSY
  )
    .map(([x, v]) => `<a class="btn" href="#busy-${x}" ${x === k ? 'aria-current="page"' : ''}>${v[0]}</a>`)
    .join('')}</nav><label style="max-width:280px;display:block;margin-top:20px">Meal<select id="busyMeal" data-v="${k}"><option value="">Any meal</option>${meals
    .map(m => `<option value="${m}" ${busyMeal === m ? 'selected' : ''}>${MEAL[m][0]}</option>`)
    .join('')}</select></label><p role="status" class="cnt">${l.length} recipe${l.length === 1 ? '' : 's'}</p><div class="cards grid">${rows.map(x => busyCard(x.r)).join('')}</div>${l.length > busyShow ? `<div style="text-align:center;margin-top:26px"><button class="pri" data-busy="more">Show more recipes</button></div>` : ''}<p class="small" style="margin-top:28px">Times are our best estimates and include prep. Yours may run longer the first time, so check the full recipe before you start.</p></div>`;
};
document.addEventListener('change', e => {
  if (e.target.id !== 'busyMeal') return;
  busyMeal = e.target.value;
  busyShow = 24;
  go(1);
  $('#busyMeal')?.focus();
});
document.addEventListener('click', e => {
  if (e.target.closest('[data-busy]')) {
    busyShow += 24;
    go(1);
  } else if (e.target.closest('a[href^="#busy-"]')) busyShow = 24;
});

/* The home page section. Each tile gets its own photo. */
const busyHome = () => {
  const b = $('#busyBox');
  if (!b || b.innerHTML) return;
  const used = new Set();
  b.innerHTML = Object.entries(BUSY)
    .map(([k, [n, line, , want]]) => {
      const l = busyOf(k),
        r = (want && l.find(x => x.id === want)) || l.find(x => P[x.p] && !used.has(x.p) && !used.has(x.f) && !x.m.includes('dessert')) || l.find(x => P[x.p] && !used.has(x.p));
      if (r) used.add(r.p).add(r.f);
      return `<a href="#busy-${k}">${r ? art(r.p, '', '') : drawn('bowl', '')}<b>${n}</b><span>${line}</span><i>${l.length} recipes</i></a>`;
    })
    .join('');
};
