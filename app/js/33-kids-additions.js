/* ============================================================================
   KINCOOKS  |  WHAT ADDITIONS GO GOOD WITH…
   A Kids Mode game. Type any dish and get ideas for what to add. Nothing typed here is saved or sent.
   ============================================================================
   In this file:
     GOES     Ideas for everyday kid foods. Checked first. Each line: words to look for | ideas.
     GOES_K   Ideas for every kind of dish in 28-country-versions.js. Each line: kinds | ideas.
     goesFix  Fixes small spelling slips, like “spagetti”.
     goesFor  Finds the ideas for a dish. “sure” is false when we don’t know it.
     goesBox  The game, on the Games page.
   ============================================================================ */

/* Everyday foods. The first line that matches wins. */
const GOES = `
hot chocolate|cocoa|hot cocoa | mini marshmallows ; whipped cream ; a sprinkle of cinnamon ; orange peel ; a candy cane to stir with
ants on a log|celery|celery sticks | raisins ; dried cranberries ; cream cheese ; a spoonful of peanut butter ; hummus ; sunflower seeds
apple ?sauce|apples?|bananas?|oranges?|(water)?melons?|grapes|pears?|peach(es)?|mangoe?s?|strawberries|berries|blueberries|pineapple|fruit|kiwis? | a spoonful of yogurt ; a sprinkle of cinnamon ; a squeeze of lime ; shredded coconut ; fresh mint ; a drizzle of honey ; granola
corn|corn on the cob|sweet ?corn | melted butter ; a squeeze of lime ; grated Parmesan ; a sprinkle of paprika ; fresh cilantro ; black beans
cupcakes? | sprinkles ; strawberries ; whipped cream ; lemon peel ; chocolate chips ; shredded coconut ; a spoonful of jam
gumbo|jambalaya|etouffee | rice ; scallions ; okra ; sausage ; a slice of crusty bread ; bell peppers ; potato salad
chips|crisps|potato chips|tortilla chips|pretzels? | salsa ; guacamole ; a yogurt dip ; warm cheese dip ; hummus ; bean dip
fruit salad|fruit cup|fruit bowl | a squeeze of lime ; a spoonful of yogurt ; shredded coconut ; fresh mint ; a drizzle of honey ; a sprinkle of cinnamon ; mini marshmallows
pizza | mushrooms ; sweet corn ; pineapple ; olives ; fresh basil ; bell peppers ; extra cheese ; spinach ; cooked chicken
mac and cheese|mac n cheese|mac & cheese|macaroni | peas ; crunchy breadcrumbs ; broccoli ; cooked bacon bits ; sweet corn ; tomatoes ; a little mustard ; cooked chicken
grilled cheese|cheese toastie|cheese sandwich | tomato slices ; apple slices ; spinach ; a little pesto ; pickles ; ham ; a bowl of tomato soup
(peanut butter|pb).*|jelly sandwich|jam sandwich | banana slices ; a drizzle of honey ; raisins ; apple slices ; a sprinkle of cinnamon ; strawberries ; granola
nuggets?|chicken tenders|chicken fingers|fish sticks|fish fingers | honey mustard ; ketchup ; carrot sticks ; ranch dip ; a squeeze of lemon ; sweet corn ; apple slices
hot ?dogs?|corn ?dogs? | mustard ; sweet relish ; sauerkraut ; shredded cheese ; chopped tomato ; crispy onions ; baked beans
hamburgers?|cheeseburgers?|burgers?|sliders? | pickles ; lettuce ; a slice of tomato ; cheese ; a pineapple ring ; cooked mushrooms ; avocado ; crispy onions
nachos? | beans ; salsa ; sweet corn ; olives ; guacamole ; shredded cheese ; chopped tomato ; a spoonful of sour cream
popcorn | melted butter ; a sprinkle of cinnamon sugar ; grated Parmesan ; a pinch of paprika ; a shake of cocoa ; dried herbs
cereal|granola | banana slices ; blueberries ; strawberries ; raisins ; a spoonful of yogurt ; a sprinkle of cinnamon
oatmeal|oats|porridge|congee|jook|grits|cream of wheat | apple bits ; a sprinkle of cinnamon ; banana slices ; raisins ; a drizzle of maple syrup ; blueberries ; a spoonful of peanut butter
yogurt|yoghurt|parfait | berries ; a drizzle of honey ; granola ; mango ; banana slices ; a sprinkle of cinnamon ; shredded coconut
ice cream|sundae|gelato|sorbet|milkshakes?|frozen yogurt | sprinkles ; strawberries ; banana slices ; crushed cookies ; warm chocolate sauce ; whipped cream ; shredded coconut
jell-?o|jelly|gelatin | fresh berries ; orange pieces ; whipped cream ; banana slices ; mini marshmallows ; peach slices
pop ?tarts?|toast | mashed avocado ; banana slices ; cinnamon sugar ; a spoonful of jam ; cream cheese ; a drizzle of honey ; strawberries
bagels? | cream cheese ; cucumber slices ; tomato slices ; a spoonful of jam ; smoked salmon ; strawberries
sushi|onigiri|kimbap|gimbap|poke | cucumber ; avocado ; sesame seeds ; mango ; carrot sticks ; a little soy sauce
crackers?|cheese|cheese board | apple slices ; cucumber slices ; olives ; a spoonful of jam ; pear slices ; cherry tomatoes, cut up
steaks?|beef|pork chops?|chicken|lamb|sausages?|bacon|meat | a squeeze of lemon ; garlic butter ; fresh parsley ; cooked mushrooms ; a sprinkle of paprika ; barbecue sauce ; roasted carrots
rice | peas ; sweet corn ; a squeeze of lime ; a fried egg ; sesame seeds ; fresh cilantro ; black beans ; a little butter
`
  .trim()
  .split('\n')
  .map(l => {
    const n = l.lastIndexOf(' | ');
    return [
      new RegExp(`^(the |my |a |some |plain |cheesy? |homemade )*(${l.slice(0, n).trim()})$`),
      l.slice(n + 3).split(' ; ')
    ];
  });

/* Every other kind of dish. */
const GOES_K = Object.fromEntries(
  `
ricepudding | orange peel ; coconut milk ; a handful of raisins ; a pinch of cardamom ; mango on top ; crushed pistachios ; a drop of rose water ; a spoonful of cocoa ; berries ; cinnamon
custard tiramisu cheesecake custardtart meringue | strawberries ; crushed cookies ; raspberries ; a sprinkle of cocoa ; mango ; toasted coconut ; whipped cream ; orange peel
cakes | sprinkles ; strawberries ; whipped cream ; lemon peel ; mashed banana in the batter ; chocolate chips ; shredded coconut ; a spoonful of jam
cookies spicecookies | chocolate chips ; oats ; raisins ; orange peel ; shredded coconut ; a pinch of cinnamon ; sprinkles ; dried cranberries
fruitpie fruitbake sweetdumplings | a pinch of cinnamon ; a scoop of vanilla ice cream ; an oat crumble on top ; lemon peel ; berries ; whipped cream ; a little ginger
warmpudding sweetbread | raisins ; a pinch of cinnamon ; blueberries ; chocolate chips ; mashed banana ; orange peel ; a little butter on top
frieddough | cinnamon sugar ; a chocolate dip ; a spoonful of jam ; powdered sugar ; a drizzle of honey ; berries
candy | shredded coconut ; sprinkles ; orange peel ; crushed cookies ; puffed rice cereal ; dried cranberries
pancakes | blueberries ; banana slices ; chocolate chips ; a drizzle of maple syrup ; strawberries ; a spoonful of yogurt ; a pinch of cinnamon ; apple bits
drinks | orange slices ; fresh mint ; frozen berries ; a pinch of cinnamon ; a squeeze of lemon ; cucumber slices ; a little ginger
pasta gnocchi lasagna | peas ; fresh basil ; grated Parmesan ; mushrooms ; spinach ; tomatoes ; meatballs ; crunchy breadcrumbs ; broccoli
noodlesoup stirnoodles | a boiled egg ; sweet corn ; carrots ; bean sprouts ; sesame seeds ; a squeeze of lime ; scallions ; spinach ; tofu cubes
chickensoup stew beetsoup | carrots ; tiny pasta ; a squeeze of lemon ; peas ; fresh dill ; a slice of crusty bread ; potatoes ; a spoonful of sour cream
creamysoup chowder | crunchy croutons ; shredded cheese ; sweet corn ; a swirl of yogurt ; fresh basil ; a slice of crusty bread
beansoup ricebeans | sweet corn ; shredded cheese ; avocado ; a squeeze of lime ; tomatoes ; fresh cilantro ; a spoonful of sour cream ; bell peppers
rice friedrice ricebowl | peas ; sweet corn ; a fried egg ; sesame seeds ; pineapple ; a squeeze of lime ; carrots ; avocado ; edamame
dumplings rolls sausagerolls | a soy sauce dip ; sesame seeds ; scallions ; shredded carrot ; cabbage ; a sweet chili dip ; mushrooms ; a little ginger
tamales savorycorn wraps | avocado ; sweet corn ; salsa ; shredded cheese ; beans ; a squeeze of lime ; shredded lettuce ; mango ; a spoonful of sour cream
handpies savorypie mashpie | peas ; sweet corn ; cheese ; mushrooms ; carrots ; potato ; fresh thyme
cornbread loaf flatbread | melted butter ; a drizzle of honey ; shredded cheese ; garlic and herbs ; sweet corn ; sesame seeds ; a spoonful of jam ; olives
potatobake potatoes | shredded cheese ; scallions ; a spoonful of sour cream ; broccoli ; garlic butter ; a sprinkle of paprika ; sweet corn ; fresh dill
curry | peas ; coconut milk ; mango ; spinach ; a spoonful of yogurt ; chickpeas ; a squeeze of lime ; sweet potato ; warm flatbread
cutlet grill roast | a squeeze of lemon ; barbecue sauce ; garlic butter ; a sprinkle of paprika ; pineapple ; fresh parsley ; roasted carrots ; a little honey
stirfry | sesame seeds ; pineapple ; bell peppers ; broccoli ; baby corn ; a little ginger ; snap peas ; carrots
meatballs | grated Parmesan ; tomato sauce ; fresh parsley ; cheese ; a cucumber yogurt dip ; peas ; mushrooms
seafood oysters | a squeeze of lemon ; fresh dill ; garlic butter ; mango salsa ; peas ; sweet corn ; crunchy breadcrumbs
fritters | applesauce ; a yogurt dip ; a squeeze of lemon ; sweet corn ; fresh herbs ; a sprinkle of paprika
greens cabbagerolls | a squeeze of lemon ; garlic ; grated Parmesan ; sesame seeds ; a little butter ; raisins ; crunchy breadcrumbs ; tomatoes
eggs omelet bakedeggs | cheese ; spinach ; tomatoes ; mushrooms ; bell peppers ; avocado ; chives ; ham ; salsa
dips | carrot sticks ; warm pita ; cucumber slices ; a sprinkle of paprika ; a squeeze of lime ; fresh herbs ; bell pepper strips
salad | cucumber ; sunflower seeds ; orange pieces ; crunchy croutons ; cheese ; avocado ; dried cranberries ; sweet corn ; a boiled egg
sweet | berries ; a pinch of cinnamon ; banana slices ; shredded coconut ; chocolate chips ; whipped cream ; orange peel ; a drizzle of honey
savory | a squeeze of lemon ; shredded cheese ; sweet corn ; fresh herbs ; peas ; garlic butter ; tomatoes ; a sprinkle of paprika
`
    .trim()
    .split('\n')
    .flatMap(l => {
      const [k, v] = l.split(' | ');
      return k.split(' ').map(x => [x, v.split(' ; ')]);
    })
);

/* Things nobody should eat. The game says so and stops. */
const GOES_NO =
  /\b(soaps?|shampoo|slime|glue|paints?|play ?doh?|play ?dough|crayons?|markers?|bleach|detergent|toothpaste|lotion|perfume|batter(y|ies)|magnets?|dirt|sand|rocks?|poop|pee|medicines?|pills?|vitamins?|gumm(y|ies) vitamins?|poison|cleaners?|tide pods?|beer|wine|vodka|alcohol|(dog|cat|fish|pet) food)\b/;

/* How many letters apart are two words? */
const apart = (a, b) => {
  let p = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const q = [i];
    for (let j = 1; j <= b.length; j++)
      q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = q;
  }
  return p[b.length];
};

/* Fixes small spelling slips by finding the closest food word we know. */
let goesWords = null;
const goesFix = t => {
  goesWords ??= [
    ...new Set(
      sameName(
        R.map(r => r.t.replace(/&\w+;/g, ' ')).join(' ') +
          ' pizza macaroni cheese burger hamburger cheeseburger nuggets sandwich spaghetti pancakes waffles cereal oatmeal porridge yogurt popcorn nachos bagel quesadilla burrito taco noodles sushi chicken pudding cookies brownies cupcakes doughnuts smoothie lasagna salad soup steak sausage'
      )
        .split(' ')
        .filter(w => w.length > 3)
    )
  ];
  return t
    .split(' ')
    .map(w => {
      if (w.length < 4 || goesWords.includes(w) || goesWords.includes(w.replace(/s$/, ''))) return w;
      const most = w.length > 6 ? 2 : 1,
        hit = goesWords
          /* Short words only get a missing letter put back, so “soap” never turns into “soup”. */
          .filter(
            x => x[0] === w[0] && Math.abs(x.length - w.length) <= most && (w.length > 4 || x.length > 4)
          )
          .map(x => [apart(w, x), x])
          .sort((a, b) => a[0] - b[0])[0];
      return hit && hit[0] <= most ? hit[1] : w;
    })
    .join(' ');
};

/* Finds the ideas for a dish. */
const goesFor = dish => {
  const t = sameName(dish);
  for (const n of [t, goesFix(t)]) {
    const own = GOES.find(([re]) => re.test(n)),
      r = R.find(x => sameName(x.t) === n),
      k = own ? null : kindOf(n, r?.k),
      a = own ? own[1] : k && GOES_K[k.id];
    if (a) {
      /* Leaves out anything already in the dish’s name, like cheese on a cheese pizza. */
      const left = a.filter(
        x =>
          !sameName(x)
            .split(' ')
            .some(w => w.length > 3 && n.split(' ').includes(w))
      );
      return { sure: true, a: left.length > 2 ? left : a };
    }
  }
  /* Longer names, like “grandpa’s famous pizza”: the last words usually say what it is. */
  const w = goesFix(t).split(' ');
  for (let i = 1; i < w.length; i++) {
    const own = GOES.find(([re]) => re.test(w.slice(i).join(' ')));
    if (own) return { sure: true, a: own[1] };
  }
  return { sure: false, a: [] };
};

/* The game. */
const goesBox = () =>
  `<section class="kid" id="goes"><h2>What additions go good with…</h2><form class="g" data-goes style="gap:12px;margin-top:6px"><label>Type any dish<input name="t" required maxlength="60" list="goesList" autocomplete="off" placeholder="Pancakes"></label><datalist id="goesList">${R.map(r => `<option value="${esc(r.t.replace(/&amp;/g, '&'))}">`).join('')}</datalist><div><button>Give me ideas</button></div></form><div id="goesOut" role="status" style="margin-top:14px"></div></section>`;

/* Shows three ideas at a time, and doesn’t repeat one until they’ve all had a turn. */
let goesNow = { t: '', left: [] };
const goesShow = (dish, kind = '') => {
  const out = $('#goesOut'),
    name = clip(dish, 60),
    key = sameName(name) + '|' + kind;
  if (!sameName(name)) {
    out.innerHTML = '<p>Type the name of a dish first.</p>';
    return;
  }
  if (
    GOES_NO.test(
      sameName(name).replace(
        /\b(dirt|sand|rocks?|beer|wine) (cakes?|cookies?|pudding|bread|candy|cups?|tarts?|chicken)\b/g,
        ''
      )
    )
  ) {
    out.innerHTML =
      '<p><b>Whoa, that’s not for eating!</b> Try a dish you’d find on the table. If someone did eat it, tell a grown-up right now.</p>';
    return;
  }
  const f = kind ? { sure: true, a: GOES_K[kind] } : goesFor(name);
  if (!f.sure) {
    out.innerHTML =
      '<p><b>That’s a new one for us!</b> What does it taste like?</p><div class="row" style="margin-top:10px"><button type="button" data-goesk="sweet">It’s sweet</button><button type="button" data-goesk="savory">It’s not sweet</button></div>';
    return;
  }
  if (goesNow.t !== key || goesNow.left.length < 3)
    goesNow = {
      t: key,
      left: [...f.a]
        .map(x => [Math.random(), x])
        .sort((a, b) => a[0] - b[0])
        .map(x => x[1])
    };
  const got = goesNow.left.splice(0, 3),
    has = ADDS.filter(([, re]) => got.some(x => re.test(x.toLowerCase()))).map(x => x[0]);
  out.innerHTML = `<p>Try one of these with <b>${esc(name)}</b>:</p><ul style="margin:8px 0 0;padding-left:22px;font-weight:700">${got.map(x => `<li>${esc(x[0].toUpperCase() + x.slice(1))}</li>`).join('')}</ul><p class="small" style="margin-top:10px">Ask your grown-up before you add something new. ${has.length ? `These ideas have ${has.join(', ').replace(/, ([^,]*)$/, ' and $1')}, so check` : 'Check'} that nobody eating is allergic.</p>`;
  $('#goes form button').textContent = 'More ideas';
};
document.addEventListener('submit', e => {
  if (!e.target.matches?.('[data-goes]')) return;
  e.preventDefault();
  goesShow(e.target.t.value);
});
document.addEventListener('input', e => {
  if (e.target.closest?.('[data-goes]')) $('button', e.target.form).textContent = 'Give me ideas';
});
document.addEventListener('click', e => {
  const b = e.target.closest?.('[data-goesk]');
  if (b) goesShow($('#goes form').t.value, b.dataset.goesk);
});
