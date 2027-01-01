/* ============================================================================
   KINCOOKS  |  RECIPES
   Every recipe in the app: our own, then the linked recipes from other cooks, with their countries, meals and histories.
   ============================================================================
   In this file:
     CATS  The five ways to cook together.
     i     One ingredient: amount, unit, name, US amount, US unit.
     R     Our own recipes, then a few favorites from other sites.
     X     Extra details for the recipes above.
     SITE  Sites we link to: [name, address, photo policy].
     N     Linked recipes: [site, address, dish, kind, country, meals, photo, width, height].
     N2    More linked recipes, in the same order.
     N3    Traditional dishes from regions that needed more, in the same order.
     NH    Short dish histories.
     PX    Which stock photo goes with which recipe.
     way   Every recipe for one of the five ways to cook together.
   ============================================================================ */

/* The five ways to cook together. */
const CATS = {
  handful: ['Recipe Calculator', 'For the recipes nobody ever measured.', 'chapati'],
  pass: ['Traveling Dishes', 'One recipe, handed from home to home.', 'sutlac'],
  same: ['Culture Night', 'Plan a dinner with dishes from anywhere.', 'momo'],
  hands: ['Meal Task Manager', 'Big cooking days with a job for everyone.', 'pierogi'],
  festival: ['Holiday Features', 'The dishes that make a day a holiday.', 'maamoul']
};

/* One ingredient: amount, unit, name, US amount, US unit. */
const i = (n, u, x, us, uu) => ({ n, u, x, us, uu });

/*
 * Our own recipes, then a few favorites from other sites.
 * t title, w place, s servings, ing ingredients, st steps [text, timer minutes, kid job].
 */
const R = [
  {
    id: 'soda-bread',
    c: 'handful',
    k: 'loaf',
    t: 'Easy soda bread',
    w: 'Ireland',
    s: 8,
    un: 'slices',
    time: '1 hr',
    al: 'Wheat, milk',
    d: 'Four ingredients and no waiting around. It’s the bread that forgives you, which makes it just right for testing a family handful.',
    ing: [
      i(450, 'g', 'plain flour, plus extra for dusting', 3.75, 'cups'),
      i(1, 'tsp', 'baking soda'),
      i(1, 'tsp', 'fine salt'),
      i(400, 'ml', 'buttermilk', 1.667, 'cups')
    ],
    st: [
      ['Heat the oven to 425°F / 220°C. Dust a baking tray with flour.', 0, 0],
      ['Stir the flour, baking soda and salt together in your biggest bowl.', 0, 'stir'],
      [
        'Make a well, pour in most of the buttermilk and mix with one hand until it’s shaggy. Add the rest if it’s dry.',
        0,
        'knead'
      ],
      [
        'Tip it out and pat into a round about 1½ inches (4 cm) high. Don’t knead it. Cut a deep cross on top.',
        0,
        0
      ],
      ['Bake for 15 minutes.', 15, 0],
      [
        'Turn down to 400°F / 200°C and bake 20 to 25 minutes more, until it sounds hollow when tapped underneath.',
        22,
        0
      ],
      ['Cool on a rack for 20 minutes. Then butter, lots of it.', 20, 0]
    ]
  },
  {
    id: 'rice-pudding',
    c: 'pass',
    k: 'bowl',
    t: 'Stovetop rice pudding',
    w: 'Everywhere',
    s: 4,
    un: 'bowls',
    time: '55 min',
    al: 'Milk',
    d: 'Plain on purpose. This is the starting point. Change one thing, tell us why, and hand the spoon to someone else.',
    ing: [
      i(100, 'g', 'short-grain rice', 0.5, 'cup'),
      i(900, 'ml', 'whole milk', 3.75, 'cups'),
      i(50, 'g', 'sugar', 0.25, 'cup'),
      i(1, 'tsp', 'vanilla'),
      i(0.5, 'tsp', 'cinnamon'),
      i(1, 'pinch', 'salt')
    ],
    st: [
      [
        'Put the rice, milk, sugar and salt in a heavy pot. Bring it to a gentle bubble over medium heat, stirring.',
        0,
        0
      ],
      [
        'Turn the heat to low. Simmer 35 to 40 minutes, stirring every few minutes so it doesn’t catch.',
        38,
        0
      ],
      ['Take it off the heat while it’s still a bit loose. Stir in the vanilla.', 0, 0],
      ['Rest for 10 minutes. It thickens as it sits.', 10, 0],
      ['Spoon into bowls and let it cool until it’s only just warm.', 0, 0],
      ['Shake cinnamon on top.', 0, 'decorate']
    ]
  },
  {
    id: 'three-dumplings',
    c: 'same',
    k: 'dump',
    t: 'Dumplings, three fillings',
    w: 'Inspired by many places',
    s: 4,
    un: 'people',
    time: '1 hr 15',
    al: 'Wheat, soy, sesame, milk',
    d: 'One wrapper, three fillings, no arguments. Pork, tofu and cheesy potato, about 36 in all. Your folds don’t have to be pretty.',
    ing: [
      i(36, '', 'round dumpling wrappers'),
      i(150, 'g', 'ground pork', 5.3, 'oz'),
      i(150, 'g', 'firm tofu, crumbled', 5.3, 'oz'),
      i(150, 'g', 'mashed potato, cooled', 0.667, 'cup'),
      i(40, 'g', 'grated cheddar', 0.333, 'cup'),
      i(200, 'g', 'cabbage, finely chopped', 2, 'cups'),
      i(3, '', 'green onions, sliced'),
      i(2, 'tbsp', 'soy sauce'),
      i(1, 'tbsp', 'sesame oil'),
      i(1, 'tsp', 'grated ginger')
    ],
    st: [
      ['Mix the cabbage, green onions, soy sauce, sesame oil and ginger. Split between two bowls.', 0, 'stir'],
      ['Stir the pork into one bowl and the tofu into the other. Wash your hands after the pork.', 0, 0],
      ['Mix the cooled potato and cheddar in a third bowl.', 0, 'mash'],
      ['Fill the pork dumplings. Raw pork is for grown-up hands, so wash up right after.', 0, 0],
      [
        'Put a teaspoon of tofu or potato filling on each wrapper. Wet the edge, fold and press it shut.',
        0,
        'fold'
      ],
      [
        'Steam in batches on parchment for 10 minutes. The pork ones are done at 165°F / 74°C in the middle.',
        10,
        0
      ],
      ['Lift the dumplings out onto a plate and let the steam settle.', 0, 0],
      ['Set out the plates and the soy sauce. Guess each filling before you bite.', 0, 'table']
    ]
  },
  {
    id: 'sugar-cookies',
    c: 'hands',
    k: 'cookie',
    t: 'Decorate-together cookies',
    w: 'United States',
    s: 24,
    un: 'cookies',
    time: '2 hr 15',
    al: 'Wheat, milk, egg',
    d: 'Half the fun is the mess. Roll, cut, bake, then clear the table and let everybody loose with the icing.',
    ing: [
      i(340, 'g', 'plain flour', 2.75, 'cups'),
      i(1, 'tsp', 'baking powder'),
      i(0.25, 'tsp', 'salt'),
      i(225, 'g', 'soft butter', 1, 'cup'),
      i(200, 'g', 'sugar', 1, 'cup'),
      i(1, '', 'egg'),
      i(2, 'tsp', 'vanilla'),
      i(240, 'g', 'powdered sugar, for icing', 2, 'cups'),
      i(3, 'tbsp', 'milk, for icing')
    ],
    st: [
      ['Beat the butter and sugar until fluffy. Beat in the egg and vanilla.', 0, 0],
      [
        'Stir in the flour, baking powder and salt to make a soft dough. No tasting yet: it has raw egg and flour in it. Wash your hands when you’re done.',
        0,
        'stir'
      ],
      ['Flatten into two discs, wrap and chill for 1 hour.', 60, 0],
      ['Heat the oven to 350°F / 175°C.', 0, 0],
      ['Roll the dough ¼ inch (6 mm) thick and press out shapes with cookie cutters.', 0, 'cutter'],
      ['Bake 9 to 11 minutes, until the edges just start to color.', 10, 0],
      ['Cool completely, about 30 minutes.', 30, 0],
      ['Whisk the powdered sugar and milk into icing. Decorate like nobody’s judging.', 0, 'decorate']
    ]
  },
  {
    id: 'coconut-sweets',
    c: 'festival',
    k: 'ball',
    t: 'No-bake coconut sweets',
    w: 'Inspired by Indian ladoo',
    s: 20,
    un: 'sweets',
    time: '1 hr',
    al: 'Milk, coconut',
    d: 'No oven and no stove, so little hands can do nearly all of it. Lovely for Diwali, or any Tuesday that needs a treat.',
    ing: [
      i(200, 'g', 'fine dried unsweetened coconut', 2.25, 'cups'),
      i(240, 'g', 'sweetened condensed milk', 0.75, 'cup'),
      i(0.5, 'tsp', 'ground cardamom'),
      i(1, 'pinch', 'salt'),
      i(50, 'g', 'more coconut, for rolling', 0.5, 'cup')
    ],
    st: [
      ['Stir the coconut, condensed milk, cardamom and salt until it holds together.', 0, 'stir'],
      ['Chill for 20 minutes so it’s easier to roll.', 20, 0],
      ['Roll spoonfuls into balls. Damp hands help.', 0, 'balls'],
      ['Roll each ball in the extra coconut.', 0, 'balls'],
      ['Chill 30 minutes, then share. Keep them in the fridge and eat within 4 days.', 30, 0]
    ]
  },
  ...[
    [
      'irish-soda',
      'handful',
      'loaf',
      'Irish soda bread',
      'Ireland',
      'RecipeTin Eats',
      'https://www.recipetineats.com/no-yeast-bread-irish-soda-bread/',
      'A no-yeast loaf for the day you run out of bread.'
    ],
    [
      'chapati',
      'handful',
      'flat',
      'East African chapati',
      'Kenya, Tanzania, Uganda',
      'Immaculate Bites',
      'https://www.africanbites.com/east-african-chapati/',
      'Soft, layered flatbread for scooping up stew.'
    ],
    [
      'tortillas',
      'handful',
      'flat',
      'Flour tortillas',
      'Mexico and the border',
      'Muy Bueno',
      'https://muybuenoblog.com/homemade-flour-tortillas-video',
      'From a cook raised in El Paso, who learned at her mother’s and grandmother’s side.'
    ],
    [
      'flatbreads',
      'handful',
      'flat',
      'Flatbreads of the world',
      'India, Ethiopia, Lebanon and more',
      'SBS Food',
      'https://www.sbs.com.au/food/article/around-the-world-in-flatbread/qbmfl18gl',
      'A tour of about twenty places and the flatbreads they love. Pick one you’ve never tried.'
    ],
    [
      'kheer',
      'pass',
      'bowl',
      'Rice kheer',
      'India',
      'Swasthi’s Recipes',
      'https://www.indianhealthyrecipes.com/rice-kheer-recipe/',
      'Fragrant rice pudding for celebrations.'
    ],
    [
      'risalamande',
      'pass',
      'bowl',
      'Risalamande',
      'Denmark',
      'Denmark.dk',
      'https://denmark.dk/people-and-culture/christmas-recipes/risalamande',
      'Christmas pudding with one whole almond hidden inside. Find it and win a prize.'
    ],
    [
      'sutlac',
      'pass',
      'bowl',
      'Fırın sütlaç',
      'Türkiye',
      'Özlem’s Turkish Table',
      'https://ozlemsturkishtable.com/2020/11/turkish-baked-rice-pudding-ozlem-turkish-table-apron-and-online-classes/',
      'Rice pudding finished in the oven.'
    ],
    [
      'arroz-con-leche',
      'pass',
      'bowl',
      'Arroz con leche',
      'Spain and Latin America',
      'Mahatma Rice',
      'https://mahatmarice.com/recipes/arroz-con-leche/',
      'Sweet, milky and full of cinnamon.'
    ],
    [
      'jiaozi',
      'same',
      'dump',
      'Family jiaozi',
      'China',
      'The Woks of Life',
      'https://thewoksoflife.com/dumpling-recipe-youll-ever-need/',
      'The one dumpling recipe this family says you’ll need.'
    ],
    [
      'momo',
      'same',
      'dump',
      'Momo',
      'Nepal',
      'Smithsonian APA Center',
      'https://apa.si.edu/picklesandtea/momos-nepali-dumpling/',
      'Nepal’s dumplings, with the story behind them.'
    ],
    [
      'pierogi-ruskie',
      'same',
      'dump',
      'Pierogi with potato and cheese',
      'Poland',
      'Polonist',
      'https://www.polonist.com/pierogi-ruskie-potato-cheese/',
      'Potato and cheese, the way Poland loves them.'
    ],
    [
      'dumpling-world',
      'same',
      'dump',
      'Pelmeni and more dumplings',
      'Russia, China, Cambodia',
      'Grantourismo',
      'https://grantourismotravels.com/best-dumpling-recipes/',
      'A whole collection to wander through, pelmeni included.'
    ],
    [
      'tamales',
      'hands',
      'tam',
      'Tamales',
      'Mexico',
      'Tastes Better From Scratch',
      'https://tastesbetterfromscratch.com/mexican-tamales',
      'She learned these from an older woman in Puebla. Best with a full kitchen.'
    ],
    [
      'pierogi-day',
      'hands',
      'dump',
      'Pierogi for the freezer',
      'Poland',
      'RecipeTin Eats',
      'https://www.recipetineats.com/pierogi-ruskie-polish-dumplings/',
      'A good weekend project with company.'
    ],
    [
      'cutout-cookies',
      'hands',
      'cookie',
      'Cut-out sugar cookies',
      'United States',
      'Sally’s Baking Addiction',
      'https://sallysbakingaddiction.com/best-sugar-cookies/',
      'Cookies made for cutters and icing.'
    ],
    [
      'party-jollof',
      'hands',
      'rice',
      'Party jollof for a crowd',
      'Nigeria',
      'The Pretend Chef',
      'https://thepretendchef.com/smoky-party-jollof-rice/',
      'Smoky rice for 100 guests, with honest talk about how big a pot you’ll need.'
    ],
    [
      'ladoo',
      'festival',
      'ball',
      'Coconut ladoo',
      'India, for Diwali',
      'Swasthi’s Recipes',
      'https://indianhealthyrecipes.com/coconut-ladoo-coconut-balls-recipe',
      'Sweet coconut balls for the festival of lights.'
    ],
    [
      'maamoul',
      'festival',
      'maam',
      'Ma’amoul',
      'The Levant, for Eid',
      'NPR',
      'https://www.npr.org/2022/05/02/1095611196/for-many-arab-muslims-celebrating-the-end-of-ramadan-its-not-eid-without-maamoul',
      'Chef Reem Assil on the cookies, and why Eid isn’t Eid without them.'
    ],
    [
      'pan-de-muerto',
      'festival',
      'bun',
      'Pan de muerto',
      'Mexico, for Día de los Muertos',
      'King Arthur Baking',
      'https://www.kingarthurbaking.com/recipes/pan-de-muerto-day-of-the-dead-bread-recipe',
      'Pati Jinich’s sweet bread for the Day of the Dead.'
    ],
    [
      'jollof',
      'festival',
      'rice',
      'Classic jollof rice',
      'Nigeria, for any celebration',
      'Food52',
      'https://food52.com/recipes/61557-classic-nigerian-jollof-rice',
      'The home-kitchen version of the party classic.'
    ],
    [
      'croissants',
      'hands',
      '',
      'Croissants',
      'France',
      'Sally’s Baking Addiction',
      'https://sallysbakingaddiction.com/homemade-croissants/',
      'Butter, dough, fold, rest, repeat. It takes a couple of days, and it’s worth bragging about.'
    ],
    [
      'tres-leches',
      'hands',
      '',
      'Classic tres leches cake',
      'Mexico',
      'Rick Bayless',
      'https://www.rickbayless.com/recipe/classic-tres-leches-cake/',
      'Sponge cake that drinks up three kinds of milk. This is the dressed-up bakery version, with layers and fruit.'
    ],
    [
      'apple-pie',
      'hands',
      '',
      'Apple pie',
      'United States',
      'Natasha’s Kitchen',
      'https://natashaskitchen.com/apple-pie-recipe/',
      'A lattice-top pie with a buttery sauce cooked for the apples.'
    ],
    [
      'buche',
      'festival',
      '',
      'Bûche de Noël',
      'France, for Christmas',
      'Sally’s Baking Addiction',
      'https://sallysbakingaddiction.com/buche-de-noel-yule-log/',
      'A rolled cake dressed up as a log. Kids can be in charge of the forest.'
    ],
    [
      'moussaka',
      'hands',
      '',
      'Moussaka',
      'Greece',
      'Once Upon a Chef',
      'https://www.onceuponachef.com/recipes/moussaka.html',
      'Eggplant, potatoes, warmly spiced beef and a creamy top.'
    ],
    [
      'bobotie',
      'same',
      '',
      'Bobotie',
      'South Africa',
      'Immaculate Bites',
      'https://www.africanbites.com/bobotie/',
      'Mild curried mince baked under a golden egg custard.'
    ],
    [
      'paella',
      'hands',
      '',
      'Seafood paella',
      'Spain',
      'Spanish Sabores',
      'https://spanishsabores.com/seafood-paella-recipe/',
      'Saffron rice with the good crispy bits on the bottom. Don’t stir it. We mean it.'
    ],
    [
      'biryani',
      'festival',
      '',
      'Chicken biryani',
      'India',
      'RecipeTin Eats',
      'https://www.recipetineats.com/biryani/',
      'Spiced chicken cooked under a blanket of fragrant rice.'
    ],
    [
      'borscht',
      'pass',
      '',
      'Borscht',
      'Ukraine',
      'Natasha’s Kitchen',
      'https://natashaskitchen.com/classic-russian-borscht-recipe/',
      'Ruby-red beet soup with sour cream and dill. Even better tomorrow.'
    ],
    [
      'harira',
      'festival',
      '',
      'Harira',
      'Morocco, often for Ramadan',
      'The Mediterranean Dish',
      'https://themediterraneandish.com/harira-recipe',
      'Tomato, lentil and chickpea soup with warm spices. This version has no meat.'
    ],
    [
      'pad-thai',
      'same',
      '',
      'Pad thai',
      'Thailand',
      'RecipeTin Eats',
      'https://www.recipetineats.com/chicken-pad-thai/',
      'Sweet, sour and salty noodles. Have everything chopped before you turn on the heat.'
    ],
    [
      'mole',
      'festival',
      '',
      'Mole poblano',
      'Mexico',
      'Tastes Better From Scratch',
      'https://tastesbetterfromscratch.com/mole-sauce',
      'Toasted chiles, nuts, seeds and spices blended into one deep, dark sauce.'
    ],
    [
      'wellington',
      'festival',
      '',
      'Beef Wellington',
      'United Kingdom, for holidays',
      'Tyler Florence, Food Network',
      'https://www.foodnetwork.com/recipes/tyler-florence/the-ultimate-beef-wellington-recipe2-1952280',
      'Beef and mushrooms wrapped in golden pastry. A real showstopper.'
    ],
    [
      'shakshuka',
      'handful',
      '',
      'Shakshuka',
      'Tunisia and North Africa',
      'Love and Lemons',
      'https://loveandlemons.com/shakshuka-recipe',
      'Eggs poached right in a peppery tomato sauce. Bring bread.'
    ],
    [
      'chilaquiles',
      'handful',
      '',
      'Chilaquiles',
      'Mexico',
      'Spoon Fork Bacon',
      'https://www.spoonforkbacon.com/chilaquiles/',
      'Crisp tortillas in smoky red sauce, with a fried egg on top.'
    ],
    [
      'empanadas',
      'hands',
      '',
      'Beef empanadas',
      'Argentina',
      'Tastes Better From Scratch',
      'https://tastesbetterfromscratch.com/?p=28252',
      'Beef, egg and olives tucked into pastry. Great for a crowd.'
    ],
    [
      'spanakopita',
      'festival',
      '',
      'Spanakopita',
      'Greece',
      'The Mediterranean Dish',
      'https://www.themediterraneandish.com/spanakopita-recipe-greek-spinach-pie',
      'Spinach and feta between crackly sheets of phyllo.'
    ],
    [
      'alfajores',
      'hands',
      '',
      'Chocolate alfajores',
      'Argentina',
      'Saveur',
      'https://www.saveur.com/recipes/classic-alfajores-recipe',
      'Two cookies, dulce de leche in the middle, chocolate all over.'
    ]
  ].map(([id, c, k, t, w, by, url, d]) => ({ id, c, k, t, w, by, url, d }))
];

/* Extra details for the recipes above. */
const X = {
  'soda-bread': {
    p: 'loaf',
    f: 'bread',
    m: ['breakfast', 'lunch'],
    cs: ['Ireland'],
    e: 1,
    h: 'Baking soda reached Irish kitchens in the 1800s and suited them perfectly. Local soft wheat was tricky with yeast, buttermilk was easy to come by, and a lidded pot over the fire could do the baking. The cross helps the thick middle cook. Some families say it lets the fairies out.'
  },
  'irish-soda': {
    p: 'farl',
    f: 'bread',
    m: ['breakfast', 'lunch'],
    cs: ['Ireland'],
    e: 1,
    h: 'In the north of Ireland the same dough is often flattened, cut in four and cooked on a griddle. Each piece is a farl, from an old Scots word for a fourth part.'
  },
  chapati: {
    p: 'chapati',
    f: 'bread',
    m: ['lunch', 'dinner'],
    cs: ['Kenya'],
    e: 2,
    h: 'Chapati crossed the ocean with people from India. Many came to East Africa in the late 1800s to work on the railway from Mombasa. Kenyan cooks made it their own: richer, layered, and a treat for guests and Christmas.'
  },
  tortillas: {
    p: 'tortilla',
    f: 'bread',
    m: ['breakfast', 'lunch', 'dinner'],
    cs: ['Mexico'],
    e: 1,
    h: 'Corn tortillas go back thousands of years in Mexico. Wheat came with the Spanish in the 1500s and grew well in the dry north, so that’s where the flour tortilla found its home.'
  },
  flatbreads: {
    p: 'flatbread',
    f: 'bread',
    m: ['lunch', 'appetizers'],
    cs: ['India', 'Ethiopia', 'Lebanon'],
    e: 2,
    h: 'Flatbread may be the oldest bread there is. Archaeologists in Jordan found crumbs of it, about 14,000 years old, from before people farmed grain.'
  },
  'rice-pudding': {
    p: 'pudding',
    f: 'sweets',
    m: ['dessert'],
    cs: ['Around the world'],
    e: 1,
    h: 'Almost everywhere rice traveled, somebody cooked it in milk. In medieval Europe rice was a costly import, so a bowl of this was a rich person’s treat.'
  },
  kheer: {
    p: 'kheer',
    f: 'sweets',
    m: ['dessert', 'holiday'],
    cs: ['India'],
    e: 1,
    h: 'The name comes from a Sanskrit word for milk. Versions of it are offered in temples and served at weddings and births. In the south you’ll hear it called payasam.',
    pop: ['5', '264']
  },
  risalamande: {
    p: 'risalamande',
    f: 'sweets',
    m: ['dessert', 'holiday'],
    cs: ['Denmark'],
    e: 2,
    h: 'The name is borrowed from French, riz à l’amande, or rice with almonds. The dish itself is Danish, and so is the almond hunt. The polite thing is to hide the almond in your cheek until everyone’s finished looking.'
  },
  sutlac: {
    p: 'sutlac',
    f: 'sweets',
    m: ['dessert'],
    cs: ['Türkiye'],
    e: 2,
    h: 'Süt means milk in Turkish. Rice puddings were made in the Ottoman palace kitchens, and the oven-baked one gets its spotted brown top from fierce heat.'
  },
  'arroz-con-leche': {
    p: 'arroz',
    f: 'sweets',
    m: ['dessert'],
    cs: ['Spain', 'Mexico'],
    e: 1,
    h: 'Rice and sugar were grown in Spain under Moorish rule in the Middle Ages. Spanish settlers later carried the pudding across the Atlantic, where nearly every country gave it a twist.'
  },
  'three-dumplings': {
    p: 'gyoza',
    f: 'dumplings',
    m: ['lunch', 'dinner', 'appetizers'],
    cs: ['Around the world'],
    e: 2,
    h: 'No single country can claim the dumpling. Wrapping a bit of filling in dough stretches a little food a long way, and cooks all over the world worked that out for themselves.'
  },
  jiaozi: {
    p: 'jiaozi',
    f: 'dumplings',
    m: ['dinner', 'appetizers', 'holiday'],
    cs: ['China'],
    e: 2,
    h: 'Legend credits a doctor, Zhang Zhongjing, who is said to have fed them to people with frostbitten ears. Families in northern China fold them for Lunar New Year. Their shape is like old silver ingots, for luck.'
  },
  momo: {
    p: 'momo',
    f: 'dumplings',
    m: ['lunch', 'appetizers'],
    cs: ['Nepal'],
    e: 2,
    h: 'Momo have Tibetan roots. The usual story is that Newar traders brought them home to the Kathmandu Valley, where local spices and a bright chutney joined in.'
  },
  'pierogi-ruskie': {
    p: 'pierogi',
    f: 'dumplings',
    m: ['lunch', 'dinner'],
    cs: ['Poland'],
    e: 2,
    h: '“Ruskie” doesn’t mean Russian. It points to Ruthenia, an old region that today lies partly in Poland and mostly in Ukraine.'
  },
  'dumpling-world': {
    p: 'pelmeni',
    f: 'dumplings',
    m: ['lunch', 'dinner'],
    cs: ['Russia', 'China'],
    e: 2,
    h: 'Pelmeni probably get their name from words meaning “ear bread” in languages of the Ural region. In Siberia, people made them by the hundred and let the winter be the freezer.'
  },
  tamales: {
    p: 'tamal',
    f: 'wraps',
    m: ['dinner', 'holiday'],
    cs: ['Mexico'],
    e: 3,
    h: 'People in Mexico and Central America were making tamales thousands of years ago. Wrapped in a husk or leaf, they were a perfect packed lunch. Many families still make them for Christmas and for Candlemas on February 2.'
  },
  'pierogi-day': {
    p: 'pierogi',
    f: 'dumplings',
    m: ['dinner', 'holiday'],
    cs: ['Poland'],
    e: 3,
    h: 'Recipes for pierogi appear in Poland’s first printed cookbook, from 1682. Meatless ones with cabbage and mushroom are a Christmas Eve favorite.'
  },
  'sugar-cookies': {
    p: 'cookies',
    f: 'cookies',
    m: ['dessert', 'holiday'],
    cs: ['United States'],
    e: 2,
    h: 'Moravian settlers in Nazareth, Pennsylvania, are often credited with an early American sugar cookie in the 1700s.'
  },
  'cutout-cookies': {
    p: 'treecookies',
    f: 'cookies',
    m: ['dessert', 'holiday'],
    cs: ['United States'],
    e: 2,
    h: 'Shaped holiday cookies have deep roots in German-speaking Europe. Inexpensive tin cutters imported from Germany helped make them an American habit in the late 1800s.'
  },
  'party-jollof': {
    p: 'partyjollof',
    f: 'rice',
    m: ['dinner', 'holiday'],
    cs: ['Nigeria'],
    e: 3,
    h: 'Big Nigerian parties cook jollof in huge pots over firewood. The bottom layer catches a little, and that smoky taste is what everyone hopes for.'
  },
  'coconut-sweets': {
    p: 'coconut',
    f: 'sweets',
    m: ['dessert', 'holiday'],
    cs: ['India'],
    e: 1,
    h: 'Ladoo are ancient. This shortcut is newer: canned condensed milk, patented in the 1850s, already has the milk cooked down and the sugar added.'
  },
  ladoo: {
    p: 'ladoo',
    f: 'sweets',
    m: ['dessert', 'holiday'],
    cs: ['India'],
    e: 1,
    h: 'Early ladoo were as much medicine as treat, made with things like sesame and raw sugar. Coconut ones are loved along the coasts, where the palms grow.'
  },
  maamoul: {
    p: 'maamoul',
    f: 'cookies',
    m: ['dessert', 'holiday'],
    cs: ['Lebanon'],
    e: 3,
    h: 'The pretty patterns come from carved wooden molds passed down in families. Muslims bake them for Eid, Christians for Easter and Jewish families for Purim.'
  },
  'pan-de-muerto': {
    p: 'muerto',
    f: 'bread',
    m: ['breakfast', 'holiday'],
    cs: ['Mexico'],
    e: 3,
    h: 'The Day of the Dead blends ancient Mexican remembrance with Catholic feast days. Wheat bread came with the Spanish. The knobs on top are usually said to be bones.'
  },
  jollof: {
    p: 'jollof',
    f: 'rice',
    m: ['lunch', 'dinner', 'holiday'],
    cs: ['Nigeria'],
    e: 2,
    h: 'Jollof is named for the Wolof people and the old Jolof Empire in what is now Senegal. It spread across West Africa. Whose is best? Ask a Nigerian and a Ghanaian, then stand back.'
  },
  croissants: {
    p: 'croissant',
    f: 'bread',
    m: ['breakfast', 'holiday'],
    cs: ['France'],
    e: 3,
    h: 'The croissant’s grandparent is the kipferl, a crescent roll from Austria. A Viennese bakery opened in Paris around 1838 and Parisians fell for it. The flaky, folded version came later.'
  },
  'tres-leches': {
    p: 'tresleches',
    f: 'cakes',
    m: ['dessert', 'holiday'],
    cs: ['Mexico'],
    e: 3,
    h: 'Mexico and Nicaragua both claim it, and no one knows for sure. Recipes on canned milk labels in the 1900s helped it travel all over Latin America.'
  },
  'apple-pie': {
    p: 'applepie',
    f: 'cakes',
    m: ['dessert', 'holiday'],
    cs: ['United States'],
    e: 2,
    h: 'As American as apple pie? The English were writing down apple pie recipes in the 1300s. Colonists brought the trees and the habit with them.',
    pop: ['4.98', '3,250']
  },
  buche: {
    p: 'buche',
    f: 'cakes',
    m: ['dessert', 'holiday'],
    cs: ['France'],
    e: 3,
    h: 'Families in Europe once burned a big log through Christmas for luck. As hearths got smaller, the log turned into cake. French bakers were making them by the late 1800s.'
  },
  moussaka: {
    p: 'moussaka',
    f: 'casseroles',
    m: ['dinner', 'holiday'],
    cs: ['Greece'],
    e: 3,
    h: 'Eggplant dishes with this name are found all over the Middle East and the Balkans. The creamy white top is widely credited to the Greek chef Nikolaos Tselementes in the 1920s.'
  },
  bobotie: {
    p: 'bobotie',
    f: 'casseroles',
    m: ['lunch', 'dinner'],
    cs: ['South Africa'],
    e: 2,
    h: 'Bobotie is closely tied to the Cape Malay community, whose ancestors were brought to the Cape by the Dutch from Southeast Asia, many of them enslaved. Their spices shaped South African cooking.'
  },
  paella: {
    p: 'paella',
    f: 'rice',
    m: ['lunch', 'dinner', 'holiday'],
    cs: ['Spain'],
    e: 3,
    h: 'The dish is named after its pan. It began as a midday meal for farm workers near Valencia, with rabbit, chicken and beans. Seafood came along later, on the coast.'
  },
  biryani: {
    p: 'biryani',
    f: 'rice',
    m: ['dinner', 'holiday'],
    cs: ['India'],
    e: 3,
    h: 'The name comes from a Persian word for frying or roasting. Biryani grew up in the royal kitchens of Mughal India and Hyderabad, where pots were sealed with dough to trap the steam.',
    pop: ['4.96', '319']
  },
  borscht: {
    p: 'borscht',
    f: 'soups',
    m: ['lunch', 'dinner'],
    cs: ['Ukraine'],
    e: 2,
    h: 'The first borscht was a sour soup made from a wild plant called hogweed. Beets came later. In 2022 UNESCO added Ukraine’s borscht-making to its list of heritage that needs safeguarding.',
    pop: ['4.95', '836']
  },
  harira: {
    p: 'harira',
    f: 'soups',
    m: ['lunch', 'dinner', 'holiday'],
    cs: ['Morocco'],
    e: 2,
    h: 'The name is related to the Arabic word for silk, for its smooth texture. In Morocco it’s a favorite way to break the day’s fast during Ramadan.',
    pop: ['4.89', '186']
  },
  'pad-thai': {
    p: 'padthai',
    f: 'mains',
    m: ['lunch', 'dinner'],
    cs: ['Thailand'],
    e: 2,
    h: 'This one’s younger than you’d think. Thailand’s government promoted noodles in the 1930s and 40s, as part of building a national identity, and pad thai took off.',
    pop: ['4.93', '453']
  },
  mole: {
    p: 'mole',
    f: 'mains',
    m: ['dinner', 'holiday'],
    cs: ['Mexico'],
    e: 3,
    h: 'Mole comes from molli, the Nahuatl word for sauce. A well-loved legend says nuns in a Puebla convent made this one for a visiting archbishop. The chiles and seeds are far older than that.',
    pop: ['5', '163']
  },
  wellington: {
    p: 'wellington',
    f: 'mains',
    m: ['dinner', 'holiday'],
    cs: ['United Kingdom'],
    e: 3,
    h: 'Was it named for the Duke of Wellington? Maybe. Nobody has proved it, and the name only shows up in print long after he’d died. Meat baked in pastry is much older.'
  },
  shakshuka: {
    p: 'shakshuka',
    f: 'eggs',
    m: ['breakfast', 'lunch'],
    cs: ['Tunisia'],
    e: 1,
    h: 'Tomatoes and peppers reached North Africa from the Americas, and cooks there made this out of them. Jewish families from Tunisia and Libya later made it famous in Israel.',
    pop: ['4.96', '189']
  },
  chilaquiles: {
    p: 'chilaquiles',
    f: 'eggs',
    m: ['breakfast'],
    cs: ['Mexico'],
    e: 1,
    h: 'A clever way to use up yesterday’s tortillas. The name comes from Nahuatl, the language of the Aztecs, and recipes were in print by the 1800s.'
  },
  empanadas: {
    p: 'empanada',
    f: 'wraps',
    m: ['lunch', 'appetizers', 'holiday'],
    cs: ['Argentina'],
    e: 2,
    h: 'The name comes from a Spanish word for wrapping in bread. A cookbook from Catalonia had them by 1520. In Argentina, each province has its own filling, and its own opinion.',
    pop: ['5', '152']
  },
  spanakopita: {
    p: 'spanakopita',
    f: 'casseroles',
    m: ['lunch', 'appetizers', 'holiday'],
    cs: ['Greece'],
    e: 2,
    h: 'Spanaki is spinach and pita is pie. Thin, layered pastry has been made around the eastern Mediterranean for centuries. During Lent, many cooks leave out the cheese.',
    pop: ['4.75', '227']
  },
  alfajores: {
    p: 'alfajor',
    f: 'cookies',
    m: ['dessert'],
    cs: ['Argentina'],
    e: 3,
    h: 'The name is Arabic, from Moorish Spain, where the sweet was made with honey and nuts. In South America it met dulce de leche, and that was that.'
  }
};

/* Fill in the details each recipe needs. */
R.forEach(x => Object.assign(x, X[x.id]));

/* Sites we link to: [name, address, photo policy]. */
const SITE = {
  i: ['Immaculate Bites', 'https://www.africanbites.com/'],
  n: ['Natasha’s Kitchen', 'https://natashaskitchen.com/'],
  d: ['The Mediterranean Dish', 'https://www.themediterraneandish.com/'],
  r: ['RecipeTin Eats', 'https://www.recipetineats.com/'],
  w: ['The Woks of Life', 'https://thewoksoflife.com/'],
  m: ['Mexico in My Kitchen', 'https://www.mexicoinmykitchen.com/'],
  k: ['Kevin Is Cooking', 'https://keviniscooking.com/'],
  F: [
    'Feasting at Home',
    'https://www.feastingathome.com/',
    'https://www.feastingathome.com/photo-recipe-policy/'
  ],
  C: [
    'Cookie and Kate',
    'https://cookieandkate.com/',
    'https://cookieandkate.com/cookie-and-kates-photo-and-recipe-policy/'
  ],
  B: ['Minimalist Baker', 'https://minimalistbaker.com/']
};

/* Linked recipes: [site, address, dish, kind, country, meals, photo, width, height]. */
const N = [
  [
    'r',
    'vegetable-dumplings-potstickers',
    'dumplings',
    'Vegetable potstickers',
    'China',
    ['lunch', 'dinner', 'appetizers']
  ],
  [
    'r',
    'malfatti-italian-spinach-ricotta-dumplings',
    'dumplings',
    'Malfatti, spinach ricotta dumplings',
    'Italy',
    ['lunch', 'dinner', 'appetizers']
  ],
  [
    'r',
    'siu-mai-shumai-steamed-dumplings',
    'dumplings',
    'Siu mai',
    'China',
    ['lunch', 'dinner', 'appetizers']
  ],
  [
    'r',
    'potstickers-chinese-pan-fried-dumplings',
    'dumplings',
    'Pork potstickers',
    'China',
    ['lunch', 'dinner', 'appetizers']
  ],
  [
    'r',
    'gyoza-japanese-dumplings-potstickers',
    'dumplings',
    'Gyoza',
    'Japan',
    ['lunch', 'dinner', 'appetizers']
  ],
  [
    'r',
    'spicy-wontons-in-chilli-sauce-din-tai-fung',
    'dumplings',
    'Spicy wontons in chilli sauce',
    'China',
    ['lunch', 'dinner', 'appetizers']
  ],
  [
    'r',
    'easy-ricotta-gnocchi-with-creamy-mushroom-sauce',
    'dumplings',
    'Ricotta gnocchi with mushroom sauce',
    'Italy',
    ['lunch', 'dinner', 'appetizers']
  ],
  [
    'w',
    'pork-dill-dumplings',
    'dumplings',
    'Pork and dill dumplings',
    'China',
    ['lunch', 'dinner', 'appetizers']
  ],
  [
    'w',
    'chinese-chicken-dumplings',
    'dumplings',
    'Chicken dumplings',
    'China',
    ['lunch', 'dinner', 'appetizers']
  ],
  [
    'w',
    'pork-chive-dumplings',
    'dumplings',
    'Pork and chive dumplings',
    'China',
    ['lunch', 'dinner', 'appetizers']
  ],
  ['w', 'chinese-beef-dumplings', 'dumplings', 'Beef dumplings', 'China', ['lunch', 'dinner', 'appetizers']],
  [
    'w',
    'steamed-crystal-dumplings',
    'dumplings',
    'Steamed crystal dumplings',
    'China',
    ['lunch', 'dinner', 'appetizers']
  ],
  [
    'w',
    'steamed-shanghai-soup-dumplings-xiaolongbao',
    'dumplings',
    'Soup dumplings (xiaolongbao)',
    'China',
    ['lunch', 'dinner', 'appetizers']
  ],
  ['w', 'har-gow', 'dumplings', 'Har gow shrimp dumplings', 'China', ['lunch', 'dinner', 'appetizers']],
  ['w', 'ham-sui-gok', 'dumplings', 'Ham sui gok', 'China', ['lunch', 'dinner', 'appetizers']],
  [
    'w',
    'sichuan-spicy-wontons',
    'dumplings',
    'Sichuan spicy wontons',
    'China',
    ['lunch', 'dinner', 'appetizers']
  ],
  ['w', 'pan-fried-wontons', 'dumplings', 'Pan-fried wontons', 'China', ['lunch', 'dinner', 'appetizers']],
  [
    'w',
    'sticky-rice-dumpling-shanghai-pork-zongzi',
    'dumplings',
    'Shanghai pork zongzi',
    'China',
    ['lunch', 'dinner', 'appetizers', 'holiday']
  ],
  [
    'F',
    'homemade-potato-gnocchi',
    'dumplings',
    'Homemade potato gnocchi',
    'Italy',
    ['lunch', 'dinner', 'appetizers'],
    'b-7g7p2c',
    640,
    960
  ],
  [
    'F',
    'pan-fried-gnocchi',
    'dumplings',
    'Crispy pan-fried gnocchi with veggies',
    'Italy',
    ['lunch', 'dinner', 'appetizers'],
    'b-hdao8i',
    640,
    960
  ],
  [
    'F',
    'baked-gnocchi-with-kale-sausage',
    'dumplings',
    'Baked gnocchi with kale and sausage',
    'Italy',
    ['lunch', 'dinner', 'appetizers'],
    'b-9c98s5',
    640,
    960
  ],
  [
    'F',
    'gnocchi-with-mushrooms',
    'dumplings',
    'Gnocchi with fennel and mushrooms',
    'Italy',
    ['lunch', 'dinner', 'appetizers'],
    'b-n1uiz8',
    640,
    960
  ],
  ['r', 'banana-bread-recipe', 'bread', 'JB’s banana bread', '', ['breakfast', 'lunch']],
  [
    'r',
    'cheese-herb-garlic-quick-bread',
    'bread',
    'Cheese, herb and garlic quick bread',
    '',
    ['breakfast', 'lunch']
  ],
  ['r', 'cinnamon-apple-bread', 'bread', 'Cinnamon apple bread', '', ['breakfast', 'lunch']],
  ['r', 'pide-turkish-flat-bread', 'bread', 'Pide', 'Türkiye', ['breakfast', 'lunch']],
  ['r', 'easy-yeast-bread-recipe-no-knead', 'bread', 'No-knead crusty bread', '', ['breakfast', 'lunch']],
  ['r', 'cornbread-muffins', 'bread', 'Cornbread muffins', 'United States', ['breakfast', 'lunch']],
  ['r', 'garlic-bread', 'bread', 'Garlic bread', '', ['breakfast', 'lunch']],
  [
    'r',
    'cheese-garlic-crack-bread-pull-apart-bread',
    'bread',
    'Cheese and garlic pull-apart bread',
    '',
    ['breakfast', 'lunch']
  ],
  ['r', 'easy-soft-flatbread-yeast', 'bread', 'Easy soft flatbread', '', ['breakfast', 'lunch']],
  [
    'r',
    'aloo-paratha-indian-potato-stuffed-flatbread',
    'bread',
    'Aloo paratha',
    'India',
    ['breakfast', 'lunch']
  ],
  ['r', 'no-knead-cinnamon-rolls', 'bread', 'No-knead cinnamon rolls', '', ['breakfast', 'lunch', 'holiday']],
  ['r', 'soft-no-knead-dinner-rolls', 'bread', 'Soft dinner rolls', '', ['breakfast', 'lunch', 'holiday']],
  ['F', 'focaccia', 'bread', 'Focaccia', 'Italy', ['breakfast', 'lunch'], 'b-42z7s6', 640, 960],
  [
    'F',
    'manoushe-recipe',
    'bread',
    'Man’oushe with za’atar',
    'Lebanon',
    ['breakfast', 'lunch'],
    'b-mkh1m2',
    640,
    960
  ],
  ['F', 'sourdough-bread', 'bread', 'Sourdough bread', '', ['breakfast', 'lunch'], 'b-y2lq9q', 640, 960],
  [
    'F',
    'cornbread-recipe',
    'bread',
    'Classic cornbread',
    'United States',
    ['breakfast', 'lunch'],
    'b-06s2lx',
    640,
    960
  ],
  [
    'F',
    'jalapeno-cheddar-cheese-bread',
    'bread',
    'Jalapeño cheddar sourdough',
    '',
    ['breakfast', 'lunch'],
    'b-m19zgi',
    640,
    638
  ],
  ['F', 'pumpkin-bread', 'bread', 'Double spice pumpkin bread', '', ['breakfast', 'lunch', 'holiday']],
  ['r', 'tres-leches-cake', 'cakes', 'Tres leches cake', 'Mexico', ['dessert', 'holiday']],
  ['r', 'french-apple-cake-recipe', 'cakes', 'French apple cake', 'France', ['dessert']],
  ['r', 'birthday-cake', 'cakes', 'Birthday cake', '', ['dessert']],
  ['r', 'pistachio-cake', 'cakes', 'Pistachio cake', '', ['dessert']],
  ['r', 'basque-cheesecake', 'cakes', 'Basque cheesecake', 'Spain', ['dessert']],
  ['r', 'hot-chocolate-fudge-cake', 'cakes', 'Hot chocolate fudge cake', '', ['dessert']],
  ['r', 'honey-cake', 'cakes', 'Honey cake', '', ['dessert', 'holiday']],
  ['r', 'black-forest-cake', 'cakes', 'Black Forest cake', 'Germany', ['dessert', 'holiday']],
  ['r', 'pineapple-upside-down-cake', 'cakes', 'Pineapple upside-down cake', 'United States', ['dessert']],
  ['r', 'flourless-orange-cake', 'cakes', 'Whole orange cake', '', ['dessert']],
  [
    'r',
    'christmas-cake-moist-easy-fruit-cake',
    'cakes',
    'Christmas fruit cake',
    'United Kingdom',
    ['dessert', 'holiday']
  ],
  [
    'r',
    'coffee-cake-with-cinnamon-streusel',
    'cakes',
    'Coffee cake with cinnamon streusel',
    'United States',
    ['dessert']
  ],
  ['r', 'apple-pie-recipe', 'cakes', 'Apple pie', 'United States', ['dessert', 'holiday']],
  ['r', 'pumpkin-pie', 'cakes', 'Pumpkin pie', 'United States', ['dessert', 'holiday']],
  ['r', 'pecan-pie', 'cakes', 'Pecan pie', 'United States', ['dessert', 'holiday']],
  ['r', 'chocolate-cream-pie', 'cakes', 'Chocolate cream pie', 'United States', ['dessert']],
  ['r', 'best-pound-cake', 'cakes', 'Pound cake', '', ['dessert']],
  [
    'F',
    'carrot-cake-recipe',
    'cakes',
    'Homemade carrot cake',
    '',
    ['dessert', 'holiday'],
    'b-w3tccg',
    640,
    960
  ],
  [
    'F',
    'strawberry-shortcake',
    'cakes',
    'Homemade strawberry shortcake',
    'United States',
    ['dessert'],
    'b-ktaj4h',
    640,
    960
  ],
  ['F', 'apple-cake', 'cakes', 'Cardamom apple cake', '', ['dessert'], 'b-k2fp6e', 640, 960],
  [
    'F',
    'vegan-meyer-lemon-coconut-bundt-cake',
    'cakes',
    'Lemon bundt cake',
    '',
    ['dessert'],
    'b-8sgxnd',
    640,
    960
  ],
  ['F', 'olive-oil-cake', 'cakes', 'Olive oil cake', '', ['dessert'], 'b-uh9n8f', 640, 960],
  ['F', 'pumpkin-cheesecake', 'cakes', 'Pumpkin cheesecake', 'United States', ['dessert', 'holiday']],
  ['r', 'chocolate-crinkle-cookies', 'cookies', 'Chocolate crinkle cookies', '', ['dessert', 'holiday']],
  ['r', 'choc-chip-peanut-butter-cookies', 'cookies', 'Choc chip peanut butter cookies', '', ['dessert']],
  [
    'r',
    'the-chocolate-chip-cookies-of-my-dreams',
    'cookies',
    'Chocolate chip cookies',
    'United States',
    ['dessert']
  ],
  ['r', 'nutella-stuffed-cookies', 'cookies', 'Hazelnut-stuffed cookies', '', ['dessert']],
  ['r', 'cretan-biscuits-greek-almond-cookies', 'cookies', 'Cretan almond cookies', 'Greece', ['dessert']],
  ['r', 'brown-butter-oatmeal-choc-chip-cookies', 'cookies', 'Brown butter oatmeal cookies', '', ['dessert']],
  [
    'r',
    'christmas-cookies-vanilla-biscuits',
    'cookies',
    'Vanilla Christmas cookies',
    '',
    ['dessert', 'holiday']
  ],
  [
    'r',
    'oatmeal-raisin-cookie-soft-chewy',
    'cookies',
    'Soft oatmeal raisin cookies',
    'United States',
    ['dessert']
  ],
  [
    'r',
    'italian-almond-cookies-ricciarelli',
    'cookies',
    'Ricciarelli almond cookies',
    'Italy',
    ['dessert', 'holiday']
  ],
  ['r', 'shortbread-cookies', 'cookies', 'Shortbread', 'United Kingdom', ['dessert', 'holiday']],
  [
    'r',
    'best-easy-peanut-butter-cookies',
    'cookies',
    'Easy peanut butter cookies',
    'United States',
    ['dessert']
  ],
  [
    'r',
    'white-chocolate-macadamia-nut-cookies',
    'cookies',
    'White chocolate macadamia cookies',
    '',
    ['dessert']
  ],
  ['r', 'gingerbread-men', 'cookies', 'Gingerbread men', '', ['dessert', 'holiday']],
  [
    'B',
    'classic-vegan-chocolate-chip-cookies-1-bowl',
    'cookies',
    'One-bowl vegan chocolate chip cookies',
    '',
    ['dessert']
  ],
  [
    'B',
    'gluten-free-chocolate-crinkle-cookies-vegan',
    'cookies',
    'Gluten-free crinkle cookies',
    '',
    ['dessert', 'holiday']
  ],
  ['B', '1-bowl-snickerdoodle-cookies-vegan-gf', 'cookies', 'One-bowl snickerdoodles', '', ['dessert']],
  ['B', 'easy-lemon-cookies-vegan-gf', 'cookies', 'Easy lemon cookies', '', ['dessert']],
  [
    'C',
    'mexican-wedding-cookies',
    'cookies',
    'Mexican wedding cookies',
    'Mexico',
    ['dessert', 'holiday'],
    'b-6tuw6c',
    640,
    960
  ],
  [
    'C',
    'peanut-butter-blossoms',
    'cookies',
    'Peanut butter blossoms',
    'United States',
    ['dessert', 'holiday'],
    'b-wfz5jy',
    640,
    960
  ],
  [
    'C',
    'thumbprint-cookies-recipe',
    'cookies',
    'Thumbprint cookies',
    '',
    ['dessert', 'holiday'],
    'b-hnzl4b',
    640,
    960
  ],
  [
    'C',
    'monster-cookies-recipe',
    'cookies',
    'Monster cookies',
    'United States',
    ['dessert'],
    'b-20xxy9',
    640,
    960
  ],
  [
    'C',
    'healthy-gingerbread-cookies',
    'cookies',
    'Healthier gingerbread cookies',
    '',
    ['dessert', 'holiday'],
    'b-7e1f9v',
    640,
    960
  ],
  ['r', 'lasagna', 'casseroles', 'Lasagna', 'Italy', ['dinner']],
  ['r', 'chicken-lasagna', 'casseroles', 'White chicken lasagna', '', ['dinner']],
  ['r', 'chicken-pasta-bake', 'casseroles', 'Chicken pasta bake', '', ['dinner']],
  ['r', 'baked-mac-and-cheese', 'casseroles', 'Baked mac and cheese', 'United States', ['dinner', 'holiday']],
  [
    'r',
    'one-pan-portuguese-chicken-and-potato-bake',
    'casseroles',
    'Portuguese chicken and potato bake',
    'Portugal',
    ['dinner']
  ],
  ['r', 'cottage-pie', 'casseroles', 'Cottage pie', 'United Kingdom', ['dinner']],
  ['r', 'shepherds-pie', 'casseroles', 'Shepherd’s pie', 'United Kingdom', ['dinner']],
  ['r', 'chicken-pot-pie', 'casseroles', 'Chicken pot pie', 'United States', ['dinner']],
  ['r', 'fish-pie', 'casseroles', 'Fish pie', 'United Kingdom', ['dinner']],
  [
    'r',
    'pastel-de-choclo-chilean-corn-and-beef-casserole',
    'casseroles',
    'Pastel de choclo',
    'Chile',
    ['dinner']
  ],
  [
    'r',
    'chicken-beans-casserole-chicken-cassoulet-recipe',
    'casseroles',
    'Chicken cassoulet',
    'France',
    ['dinner']
  ],
  ['r', 'tuna-mornay-casserole-pasta-bake', 'casseroles', 'Tuna mornay', 'Australia', ['dinner']],
  ['r', 'green-bean-casserole', 'casseroles', 'Green bean casserole', 'United States', ['dinner', 'holiday']],
  ['r', 'creamy-corn-casserole', 'casseroles', 'Corn casserole', 'United States', ['dinner', 'holiday']],
  ['r', 'mexican-lasagna-enchilada-stack', 'casseroles', 'Mexican lasagna', '', ['dinner']],
  ['r', 'baked-spinach-ricotta-rotolo', 'casseroles', 'Spinach and ricotta rotolo', 'Italy', ['dinner']],
  ['F', 'lasagna-recipe', 'casseroles', 'Classic lasagna', 'Italy', ['dinner'], 'b-037s6h', 640, 960],
  [
    'F',
    'vegetable-lasagna',
    'casseroles',
    'Roasted vegetable lasagna',
    'Italy',
    ['dinner'],
    'b-5si4wh',
    640,
    960
  ],
  [
    'F',
    'eggplant-parmesan',
    'casseroles',
    'Crispy eggplant Parmesan',
    'Italy',
    ['dinner'],
    'b-nz1mdg',
    640,
    960
  ],
  [
    'F',
    'classic-green-bean-casserole',
    'casseroles',
    'Homemade green bean casserole',
    'United States',
    ['dinner', 'holiday'],
    'b-x8ou3k',
    640,
    960
  ],
  ['F', 'enchilada-casserole', 'casseroles', 'Vegetarian enchilada casserole', 'Mexico', ['dinner']],
  [
    'F',
    'sweet-potato-casserole',
    'casseroles',
    'Sweet potato casserole',
    'United States',
    ['dinner', 'holiday']
  ],
  [
    'C',
    'baked-mostaccioli',
    'casseroles',
    'Baked mostaccioli with eggplant',
    'Italy',
    ['dinner'],
    'b-jnvdw0',
    640,
    960
  ],
  [
    'r',
    'korean-beef-bulgogi-rice-bowls-the-easy-way',
    'rice',
    'Beef bulgogi rice bowls',
    'South Korea',
    ['lunch', 'dinner']
  ],
  [
    'r',
    'portuguese-chicken-and-rice-one-pot-recipe',
    'rice',
    'Portuguese chicken and rice',
    'Portugal',
    ['lunch', 'dinner']
  ],
  [
    'r',
    'jamaican-rice-and-peas',
    'rice',
    'Jamaican rice and peas',
    'Jamaica',
    ['lunch', 'dinner', 'holiday']
  ],
  [
    'r',
    'one-pot-mexican-chicken-rice',
    'rice',
    'One-pot Mexican chicken and rice',
    'Mexico',
    ['lunch', 'dinner']
  ],
  ['r', 'korean-kimchi-fried-rice', 'rice', 'Kimchi fried rice', 'South Korea', ['lunch', 'dinner']],
  ['r', 'pineapple-fried-rice-thai', 'rice', 'Pineapple fried rice', 'Thailand', ['lunch', 'dinner']],
  ['r', 'oven-baked-chicken-and-rice', 'rice', 'Oven-baked chicken and rice', '', ['lunch', 'dinner']],
  ['r', 'chicken-fried-rice', 'rice', 'Chicken fried rice', 'China', ['lunch', 'dinner']],
  ['r', 'thai-chicken-fried-rice', 'rice', 'Thai fried rice', 'Thailand', ['lunch', 'dinner']],
  ['r', 'nasi-goreng-indonesian-fried-rice', 'rice', 'Nasi goreng', 'Indonesia', ['lunch', 'dinner']],
  ['r', 'bibimbap', 'rice', 'Bibimbap', 'South Korea', ['lunch', 'dinner']],
  ['r', 'egg-fried-rice', 'rice', 'Egg fried rice', 'China', ['lunch', 'dinner']],
  ['r', 'jewelled-rice-pilaf', 'rice', 'Jewelled rice pilaf', 'Iran', ['lunch', 'dinner', 'holiday']],
  ['r', 'kedgeree', 'rice', 'Kedgeree', 'United Kingdom', ['lunch', 'dinner']],
  ['r', 'beef-fried-rice', 'rice', 'Beef fried rice', 'China', ['lunch', 'dinner']],
  [
    'r',
    'one-pot-moussaka-beef-rice-pilaf',
    'rice',
    'Moussaka beef and rice pilaf',
    'Greece',
    ['lunch', 'dinner']
  ],
  ['F', 'spanish-rice', 'rice', 'Spanish rice', 'Mexico', ['lunch', 'dinner'], 'b-3jzqp1', 640, 960],
  [
    'F',
    'pineapple-fried-rice',
    'rice',
    'Thai pineapple fried rice',
    'Thailand',
    ['lunch', 'dinner'],
    'b-ylgk0v',
    640,
    960
  ],
  [
    'F',
    'nasi-goreng-indonesian-fried-rice',
    'rice',
    'Veggie nasi goreng',
    'Indonesia',
    ['lunch', 'dinner'],
    'b-wkdago',
    640,
    960
  ],
  [
    'F',
    'middle-eastern-rice',
    'rice',
    'Middle Eastern rice',
    'Lebanon',
    ['lunch', 'dinner'],
    'b-g2m4as',
    640,
    960
  ],
  [
    'F',
    'persian-chicken-with-chelow-and-yogurt-sauce',
    'rice',
    'Persian chicken and rice',
    'Iran',
    ['lunch', 'dinner', 'holiday'],
    'b-bfudd2',
    640,
    960
  ],
  [
    'F',
    'mexican-chicken-and-rice',
    'rice',
    'One-pan Mexican chicken and rice',
    'Mexico',
    ['lunch', 'dinner'],
    'b-6zi3ie',
    640,
    960
  ],
  ['r', 'hungarian-goulash-recipe', 'soups', 'Hungarian goulash', 'Hungary', ['lunch', 'dinner']],
  [
    'r',
    'moroccan-harira-soup-with-lamb',
    'soups',
    'Harira with lamb',
    'Morocco',
    ['lunch', 'dinner', 'holiday']
  ],
  ['r', 'minestrone-soup', 'soups', 'Minestrone', 'Italy', ['lunch', 'dinner']],
  ['r', 'vietnamese-chicken-pho-soup-pho-ga', 'soups', 'Chicken pho', 'Vietnam', ['lunch', 'dinner']],
  ['r', 'classic-pumpkin-soup', 'soups', 'Pumpkin soup', '', ['lunch', 'dinner']],
  ['r', 'lentil-soup', 'soups', 'Lentil soup', '', ['lunch', 'dinner']],
  ['r', 'leek-and-potato-soup', 'soups', 'Leek and potato soup', 'France', ['lunch', 'dinner']],
  ['r', 'vegetable-beef-soup', 'soups', 'Vegetable beef soup', '', ['lunch', 'dinner']],
  ['r', 'pea-and-ham-soup', 'soups', 'Pea and ham soup', 'United Kingdom', ['lunch', 'dinner']],
  ['r', 'easy-broccoli-cheese-soup', 'soups', 'Creamy broccoli soup', '', ['lunch', 'dinner']],
  ['r', 'tom-yum-soup-thai', 'soups', 'Tom yum soup', 'Thailand', ['lunch', 'dinner']],
  ['r', 'laksa-soup', 'soups', 'Laksa noodle soup', 'Malaysia', ['lunch', 'dinner']],
  ['r', 'fish-chowder-soup', 'soups', 'Fish chowder', 'United States', ['lunch', 'dinner']],
  ['r', 'thai-coconut-pumpkin-soup', 'soups', 'Thai coconut pumpkin soup', 'Thailand', ['lunch', 'dinner']],
  [
    'r',
    'chicken-and-sweet-corn-soup-with-noodles',
    'soups',
    'Chicken and sweet corn soup',
    'China',
    ['lunch', 'dinner']
  ],
  ['r', 'mushroom-soup', 'soups', 'Mushroom soup', '', ['lunch', 'dinner']],
  [
    'F',
    'italian-wedding-soup',
    'soups',
    'Italian wedding soup',
    'Italy',
    ['lunch', 'dinner'],
    'b-68t2fe',
    640,
    960
  ],
  [
    'F',
    'thai-coconut-noodle-soup-khao-soi',
    'soups',
    'Khao soi',
    'Thailand',
    ['lunch', 'dinner'],
    'b-xpyl7e',
    640,
    960
  ],
  [
    'F',
    'minestrone-soup',
    'soups',
    'Minestrone with kale',
    'Italy',
    ['lunch', 'dinner'],
    'b-nl89fi',
    640,
    960
  ],
  ['F', 'lasagna-soup', 'soups', 'Lasagna soup', 'United States', ['lunch', 'dinner'], 'b-3v4up4', 640, 960],
  [
    'C',
    'best-lentil-soup-recipe',
    'soups',
    'Best lentil soup',
    '',
    ['lunch', 'dinner'],
    'b-k6rwuy',
    640,
    960
  ],
  [
    'C',
    'vegetarian-tortilla-soup',
    'soups',
    'Tortilla soup',
    'Mexico',
    ['lunch', 'dinner'],
    'b-rf4ucz',
    640,
    960
  ],
  ['C', 'classic-tomato-soup-recipe', 'soups', 'Classic tomato soup', '', ['lunch', 'dinner']],
  [
    'r',
    'one-pan-mongolian-beef-noodles-with-broccoli',
    'mains',
    'Mongolian beef noodles',
    '',
    ['lunch', 'dinner']
  ],
  ['r', 'thai-glass-noodles-pad-woon-sen', 'mains', 'Pad woon sen', 'Thailand', ['lunch', 'dinner']],
  ['r', 'hokkien-noodles', 'mains', 'Hokkien noodles', 'Malaysia', ['lunch', 'dinner']],
  [
    'r',
    'singapore-vermicelli-noodles-with-chicken',
    'mains',
    'Singapore chicken noodles',
    '',
    ['lunch', 'dinner']
  ],
  ['r', 'garlic-noodles', 'mains', 'Garlic noodles', 'United States', ['lunch', 'dinner']],
  ['r', 'japchae-korean-noodles', 'mains', 'Japchae', 'South Korea', ['lunch', 'dinner', 'holiday']],
  [
    'r',
    'vietnamese-pork-noodle-bowls',
    'mains',
    'Lemongrass pork noodle bowls',
    'Vietnam',
    ['lunch', 'dinner']
  ],
  ['r', 'spicy-sichuan-pork-noodles', 'mains', 'Sichuan pork noodles', 'China', ['lunch', 'dinner']],
  ['r', 'thai-stir-fried-noodles-pad-see-ew', 'mains', 'Pad see ew', 'Thailand', ['lunch', 'dinner']],
  ['r', 'mie-goreng', 'mains', 'Mie goreng', 'Indonesia', ['lunch', 'dinner']],
  ['r', 'dan-dan-noodles-spicy-sichuan-noodles', 'mains', 'Dan dan noodles', 'China', ['lunch', 'dinner']],
  ['r', 'lo-mein-noodles', 'mains', 'Lo mein', 'China', ['lunch', 'dinner']],
  ['r', 'crispy-noodles-with-chicken', 'mains', 'Crispy chow mein', 'China', ['lunch', 'dinner']],
  ['r', 'one-pan-baked-butter-chicken', 'mains', 'Baked butter chicken', 'India', ['lunch', 'dinner']],
  [
    'r',
    'one-tray-moroccan-baked-chicken-with-chickpeas',
    'mains',
    'Moroccan baked chicken with chickpeas',
    'Morocco',
    ['lunch', 'dinner']
  ],
  ['r', 'pasta-alla-norma-eggplant-pasta', 'mains', 'Pasta alla Norma', 'Italy', ['lunch', 'dinner']],
  [
    'F',
    'longevity-noodles',
    'mains',
    'Longevity noodles',
    'China',
    ['lunch', 'dinner', 'holiday'],
    'b-rkoqaj',
    640,
    960
  ],
  [
    'F',
    'drunken-noodles-pad-kee-mao',
    'mains',
    'Drunken noodles',
    'Thailand',
    ['lunch', 'dinner'],
    'b-2ea9s8',
    640,
    960
  ],
  [
    'F',
    'singapore-noodles',
    'mains',
    'Singapore noodles',
    'China',
    ['lunch', 'dinner'],
    'b-jf4oaq',
    640,
    960
  ],
  [
    'F',
    'soba-noodles-recipe',
    'mains',
    'Sesame soba noodles',
    'Japan',
    ['lunch', 'dinner'],
    'b-sg1e2l',
    640,
    960
  ],
  ['F', 'lo-mein', 'mains', 'Lo mein with vegetables', 'China', ['lunch', 'dinner'], 'b-2efki8', 640, 960],
  [
    'C',
    'veggie-sesame-noodles-recipe',
    'mains',
    'Veggie sesame noodles',
    '',
    ['lunch', 'dinner'],
    'b-njytcn',
    640,
    960
  ],
  ['m', 'homemade-beef-tamales-recipe', 'wraps', 'Beef tamales', 'Mexico', ['lunch', 'dinner', 'holiday']],
  ['m', 'pork-tamales', 'wraps', 'Pork tamales rojos', 'Mexico', ['lunch', 'dinner', 'holiday']],
  ['m', 'tamales-de-rajas-con-queso', 'wraps', 'Tamales de rajas', 'Mexico', ['lunch', 'dinner', 'holiday']],
  [
    'm',
    'tamales-chicken-in-green-salsa',
    'wraps',
    'Chicken tamales with green salsa',
    'Mexico',
    ['lunch', 'dinner', 'holiday']
  ],
  [
    'm',
    'black-beans-tamales-recipe',
    'wraps',
    'Black bean tamales',
    'Mexico',
    ['lunch', 'dinner', 'holiday']
  ],
  [
    'm',
    'easy-sweet-corn-tamales-recipe',
    'wraps',
    'Sweet corn tamales',
    'Mexico',
    ['lunch', 'dinner', 'holiday']
  ],
  ['m', 'mexican-sweet-tamales', 'wraps', 'Sweet tamales', 'Mexico', ['lunch', 'dinner', 'holiday']],
  [
    'm',
    'tamales-huastecos',
    'wraps',
    'Tamales huastecos in banana leaves',
    'Mexico',
    ['lunch', 'dinner', 'holiday']
  ],
  ['m', 'chocolate-tamales-recipe', 'wraps', 'Chocolate tamales', 'Mexico', ['lunch', 'dinner', 'holiday']],
  ['m', 'vegan-tamales', 'wraps', 'Vegan tamales', 'Mexico', ['lunch', 'dinner', 'holiday']],
  [
    'm',
    'fried-corn-empanadas-with-cheese',
    'wraps',
    'Fried corn empanadas with cheese',
    'Mexico',
    ['lunch', 'dinner']
  ],
  ['m', 'tuna-empanadas', 'wraps', 'Tuna empanadas', 'Mexico', ['lunch', 'dinner']],
  ['m', 'crab-empanadas-recipe', 'wraps', 'Crab empanadas', 'Mexico', ['lunch', 'dinner']],
  [
    'm',
    'empanadas-de-calabaza-pumpkin-turnover',
    'wraps',
    'Pumpkin empanadas',
    'Mexico',
    ['lunch', 'dinner', 'holiday']
  ],
  ['k', 'empanadas-mendocinas', 'wraps', 'Empanadas mendocinas', 'Argentina', ['lunch', 'dinner']],
  [
    'k',
    'sweet-pineapple-tamales-tamales-de-pina',
    'wraps',
    'Sweet pineapple tamales',
    'Mexico',
    ['lunch', 'dinner', 'holiday']
  ],
  [
    'k',
    'green-chicken-tamales-tamales-verdes-de-pollo',
    'wraps',
    'Green chili chicken tamales',
    'Mexico',
    ['lunch', 'dinner', 'holiday']
  ],
  ['k', 'rhubarb-baked-empanadas', 'wraps', 'Baked rhubarb empanadas', '', ['lunch', 'dinner']],
  [
    'r',
    'polish-cabbage-rolls-golabki-recipe',
    'wraps',
    'Cabbage rolls (gołąbki)',
    'Poland',
    ['lunch', 'dinner', 'holiday']
  ],
  [
    'r',
    'vietnamese-rice-paper-rolls-spring-rolls',
    'wraps',
    'Rice paper rolls',
    'Vietnam',
    ['lunch', 'dinner']
  ],
  ['r', 'spring-rolls', 'wraps', 'Spring rolls', 'China', ['lunch', 'dinner', 'holiday']],
  [
    'F',
    'smoked-chicken-enchiladas',
    'wraps',
    'Enchiladas verdes',
    'Mexico',
    ['lunch', 'dinner'],
    'b-yyn3qd',
    640,
    960
  ],
  [
    'F',
    'simple-chicken-enchiladas',
    'wraps',
    'Easy chicken enchiladas',
    'Mexico',
    ['lunch', 'dinner'],
    'b-60cz5e',
    640,
    960
  ],
  [
    'C',
    'vegetarian-enchiladas-recipe',
    'wraps',
    'Veggie black bean enchiladas',
    'Mexico',
    ['lunch', 'dinner'],
    'b-dtgk94',
    640,
    960
  ],
  [
    'C',
    'vegetarian-breakfast-burritos-recipe',
    'wraps',
    'Vegetarian breakfast burritos',
    '',
    ['lunch', 'dinner', 'breakfast'],
    'b-podc9y',
    640,
    960
  ],
  ['r', 'devilled-eggs', 'eggs', 'Devilled eggs', '', ['breakfast', 'appetizers']],
  ['r', 'egg-sandwich', 'eggs', 'Egg sandwich', '', ['breakfast']],
  ['r', 'shirred-eggs-baked-eggs', 'eggs', 'Baked eggs with spinach and mushrooms', '', ['breakfast']],
  ['r', 'fluffy-egg-white-omelette', 'eggs', 'Fluffy egg white omelette', '', ['breakfast']],
  ['r', 'eggs-benedict', 'eggs', 'Eggs Benedict', 'United States', ['breakfast', 'holiday']],
  ['r', 'poached-eggs', 'eggs', 'Poached eggs', '', ['breakfast']],
  ['r', 'scrambled-eggs', 'eggs', 'Scrambled eggs', '', ['breakfast']],
  ['r', 'bacon-egg-breakfast-muffins', 'eggs', 'Bacon and egg breakfast muffins', '', ['breakfast']],
  ['r', 'homemade-sausage-egg-mcmuffin', 'eggs', 'Sausage and egg muffin', 'United States', ['breakfast']],
  ['r', 'healthy-egg-muffins', 'eggs', 'Frittata egg muffins', '', ['breakfast']],
  ['r', 'egg-foo-young', 'eggs', 'Egg foo young', 'China', ['breakfast']],
  ['r', 'shakshuka-baked-eggs', 'eggs', 'Shakshuka', 'Tunisia', ['breakfast']],
  ['r', 'caprese-baked-eggs', 'eggs', 'Caprese baked eggs', '', ['breakfast']],
  [
    'r',
    'mexican-breakfast-tacos-chorizo-and-egg',
    'eggs',
    'Chorizo and egg breakfast tacos',
    'Mexico',
    ['breakfast']
  ],
  ['r', 'baked-vegetable-frittata', 'eggs', 'Baked vegetable frittata', 'Italy', ['breakfast']],
  [
    'r',
    'sausage-bacon-country-breakfast-casserole',
    'eggs',
    'Country breakfast casserole',
    'United States',
    ['breakfast', 'holiday']
  ],
  ['F', 'turkish-eggs', 'eggs', 'Turkish eggs', 'Türkiye', ['breakfast'], 'b-vfp06d', 640, 960],
  ['F', 'baked-eggs', 'eggs', 'Sheet-pan baked eggs', '', ['breakfast'], 'b-mmgbsf', 640, 960],
  [
    'F',
    'breakfast-strata-with-mushrooms-caramelized-onions-goat-cheese-thyme',
    'eggs',
    'Breakfast strata',
    '',
    ['breakfast', 'holiday'],
    'b-zqjqy4',
    640,
    960
  ],
  ['C', 'perfect-scrambled-eggs', 'eggs', 'Perfect scrambled eggs', '', ['breakfast'], 'b-jky69y', 640, 960],
  ['C', 'egg-bites', 'eggs', 'Egg bites', '', ['breakfast'], 'b-btqg69', 640, 960],
  ['C', 'favorite-fried-eggs-recipe', 'eggs', 'Crispy fried eggs', '', ['breakfast']],
  ['C', 'best-frittata-recipe', 'eggs', 'Frittata, your way', 'Italy', ['breakfast']],
  ['C', 'veggie-breakfast-sandwich-recipe', 'eggs', 'Veggie breakfast sandwich', '', ['breakfast']],
  ['r', 'lemon-delicious-pudding', 'sweets', 'Lemon delicious pudding', 'Australia', ['dessert']],
  ['r', 'chocolate-pudding-pots', 'sweets', 'Chocolate pudding pots', '', ['dessert']],
  ['r', 'thai-black-sticky-rice-pudding', 'sweets', 'Black sticky rice pudding', 'Thailand', ['dessert']],
  ['r', 'bread-and-butter-pudding', 'sweets', 'Bread and butter pudding', 'United Kingdom', ['dessert']],
  ['r', 'creamy-cinnamon-rice-pudding', 'sweets', 'Creamy cinnamon rice pudding', '', ['dessert']],
  [
    'r',
    'self-saucing-butterscotch-pudding',
    'sweets',
    'Self-saucing butterscotch pudding',
    'Australia',
    ['dessert']
  ],
  ['r', 'sticky-toffee-pudding', 'sweets', 'Sticky date pudding', 'United Kingdom', ['dessert', 'holiday']],
  [
    'r',
    'chocolate-self-saucing-pudding',
    'sweets',
    'Chocolate self-saucing pudding',
    'Australia',
    ['dessert']
  ],
  ['r', 'chocolate-mousse', 'sweets', 'Chocolate mousse', 'France', ['dessert', 'holiday']],
  ['B', 'strawberry-chia-pudding', 'sweets', 'Strawberries and cream chia pudding', '', ['dessert']],
  ['B', 'creamy-mocha-chia-pudding', 'sweets', 'Mocha chia pudding', '', ['dessert']],
  ['B', 'creamy-vegan-rice-pudding', 'sweets', 'Vegan rice pudding', '', ['dessert']],
  ['B', 'vegan-tiramisu-pudding', 'sweets', 'Vegan tiramisu pudding cups', '', ['dessert']],
  ['B', 'vegan-peanut-butter-banana-pudding', 'sweets', 'Peanut butter banana pudding', '', ['dessert']],
  [
    'B',
    'overnight-chocolate-chia-seed-pudding',
    'sweets',
    'Overnight chocolate chia pudding',
    '',
    ['dessert']
  ],
  [
    'F',
    'cardamom-latte-panna-cotta',
    'sweets',
    'Cardamom panna cotta',
    'Italy',
    ['dessert', 'holiday'],
    'b-s1f2b5',
    640,
    960
  ],
  ['F', 'chia-pudding', 'sweets', 'Chia pudding with yogurt', '', ['dessert'], 'b-rbzugr', 640, 960],
  ['C', 'baked-apples-recipe', 'sweets', 'Baked apples', '', ['dessert', 'holiday'], 'b-bbe67g', 640, 960]
];

/* More linked recipes, in the same order. */
const N2 = [
  [
    'F',
    'apple-pie-recipe',
    'pies',
    'Double-crust apple pie',
    'United States',
    ['dessert', 'holiday'],
    'b-5ntxmr',
    640,
    960
  ],
  ['F', 'blackberry-pie', 'pies', 'Blackberry pie', 'United States', ['dessert'], 'b-gathde', 640, 960],
  ['F', 'peach-skillet-pie', 'pies', 'Peach skillet pie', 'United States', ['dessert'], 'b-q3xsey', 640, 960],
  [
    'F',
    'rustic-strawberry-galette-with-seeded-rye-crust',
    'pies',
    'Strawberry galette',
    'France',
    ['dessert'],
    'b-bcm9az',
    640,
    960
  ],
  ['F', 'plum-galette', 'pies', 'Plum galette', 'France', ['dessert'], 'b-xpcram', 640, 960],
  [
    'F',
    'berry-tart-with-shortbread-crust',
    'pies',
    'Summer berry tart',
    '',
    ['dessert'],
    'b-f8ugua',
    640,
    960
  ],
  ['F', 'rhubarb-tart', 'pies', 'Rhubarb tart', '', ['dessert'], 'b-pkiwm0', 640, 960],
  [
    'C',
    'naturally-sweetened-pecan-pie-recipe',
    'pies',
    'Maple pecan pie',
    'United States',
    ['dessert', 'holiday'],
    'b-7bbn50',
    640,
    960
  ],
  ['F', 'tomato-tart', 'pies', 'Tomato tart', 'France', ['dinner', 'lunch'], 'b-zgdlop', 640, 960],
  [
    'F',
    'chicken-pot-pie-with-biscuits',
    'pies',
    'Chicken pot pie with biscuits',
    'United States',
    ['dinner', 'lunch'],
    'b-n64jar',
    640,
    960
  ],
  ['F', 'spanakopita-pie', 'pies', 'Spanakopita pie', 'Greece', ['dinner', 'lunch'], 'b-i6vx2f', 640, 960],
  [
    'F',
    'cottage-pie',
    'pies',
    'Cottage pie with caramelized onions',
    'United Kingdom',
    ['dinner', 'lunch'],
    'b-3zddyb',
    640,
    960
  ],
  ['r', 'lemon-tart', 'pies', 'Lemon tart', 'France', ['dessert']],
  ['r', 'easy-french-apple-tart', 'pies', 'French apple tart', 'France', ['dessert']],
  ['r', 'flan-patissier-french-custard-tart', 'pies', 'Flan pâtissier', 'France', ['dessert']],
  ['r', 'blueberry-tart-with-almond-filling', 'pies', 'Blueberry almond tart', '', ['dessert']],
  ['r', 'pistachio-pear-tart', 'pies', 'Pistachio pear tart', '', ['dessert']],
  ['r', 'salted-caramel-tart', 'pies', 'Salted caramel tart', '', ['dessert']],
  ['r', 'peanut-butter-caramel-pie', 'pies', 'Peanut butter caramel pie', 'United States', ['dessert']],
  ['r', 'family-meat-pie', 'pies', 'Family meat pie', 'Australia', ['dinner', 'lunch']],
  ['r', 'chicken-and-leek-pie', 'pies', 'Chicken and leek pie', 'United Kingdom', ['dinner', 'lunch']],
  ['r', 'french-mushroom-tart', 'pies', 'French mushroom tart', 'France', ['dinner', 'lunch']],
  ['C', 'raspberry-hand-pies-recipe', 'pies', 'Raspberry hand pies', '', ['dessert']],
  ['F', 'vegan-tart', 'pies', 'Vegan berry tart', '', ['dessert']],
  ['F', 'roasted-fig-tart-with-honey-and-mascarpone', 'pies', 'Fresh fig tart', '', ['dessert']],
  ['F', 'asparagus-tart', 'pies', 'Asparagus tart', '', ['dinner', 'lunch']],
  [
    'F',
    'easy-flourless-chocolate-torte',
    'cakes',
    'Flourless chocolate torte',
    '',
    ['dessert', 'holiday'],
    'b-rjpr1v',
    640,
    960
  ],
  ['F', 'lemon-poppy-seed-cake', 'cakes', 'Lemon poppy seed cake', '', ['dessert']],
  ['F', 'blueberry-coffee-cake', 'cakes', 'Blueberry coffee cake', 'United States', ['dessert']],
  ['F', 'huckleberry-cake', 'cakes', 'Huckleberry cake', '', ['dessert']],
  ['F', 'cranberry-cake', 'cakes', 'Cranberry cake', '', ['dessert', 'holiday']],
  ['F', 'zesty-lemon-bars', 'sweets', 'Zesty lemon bars', 'United States', ['dessert'], 'b-rmja86', 640, 960],
  [
    'F',
    'strawberry-cobbler',
    'sweets',
    'Strawberry cobbler',
    'United States',
    ['dessert'],
    'b-ey7fg0',
    640,
    960
  ],
  [
    'F',
    'blueberry-cobbler',
    'sweets',
    'Blueberry cobbler',
    'United States',
    ['dessert'],
    'b-3fjp2w',
    640,
    960
  ],
  ['F', 'strawberry-tiramisu', 'sweets', 'Strawberry tiramisu', 'Italy', ['dessert'], 'b-guqytg', 640, 960],
  ['F', 'tiramisu', 'sweets', 'Tiramisù', 'Italy', ['dessert', 'holiday'], 'b-0dv7l9', 640, 960],
  ['F', 'cherry-clafoutis', 'sweets', 'Cherry clafoutis', 'France', ['dessert'], 'b-xic6zi', 640, 960],
  [
    'F',
    'apple-crisp',
    'sweets',
    'Apple crisp',
    'United States',
    ['dessert', 'holiday'],
    'b-t2vt11',
    640,
    960
  ],
  [
    'F',
    'mini-pavlovas-with-strawberry-rhubarb-mint',
    'sweets',
    'Pavlova',
    'Australia',
    ['dessert', 'holiday'],
    'b-fcrcih',
    640,
    960
  ],
  [
    'C',
    'mixed-berry-crisp-recipe',
    'sweets',
    'Mixed berry crisp',
    'United States',
    ['dessert'],
    'b-o8sx9e',
    640,
    960
  ],
  ['F', 'ice-cream', 'sweets', 'Homemade ice cream', '', ['dessert']],
  ['C', 'gluten-free-peach-crisp-recipe', 'sweets', 'Peach crisp', 'United States', ['dessert']],
  ['C', 'strawberry-rhubarb-crisp', 'sweets', 'Strawberry rhubarb crisp', '', ['dessert']],
  [
    'F',
    'shrimp-ceviche-verde',
    'apps',
    'Shrimp ceviche verde',
    'Mexico',
    ['appetizers'],
    'b-ybpjrb',
    640,
    960
  ],
  [
    'F',
    'korean-meatballs-recipe',
    'apps',
    'Korean meatballs',
    'South Korea',
    ['appetizers'],
    'b-54tucf',
    640,
    960
  ],
  [
    'F',
    'sticky-asian-chicken-wings',
    'apps',
    'Sticky chicken wings',
    '',
    ['appetizers'],
    'b-i7d6ef',
    640,
    960
  ],
  [
    'F',
    'stuffed-mushrooms',
    'apps',
    'Stuffed mushrooms',
    '',
    ['appetizers', 'holiday'],
    'b-hu2dgh',
    640,
    960
  ],
  ['F', 'tuna-tostada', 'apps', 'Tuna tostadas', 'Mexico', ['appetizers'], 'b-uqh4z6', 640, 960],
  ['F', 'whipped-feta', 'apps', 'Whipped feta dip', 'Greece', ['appetizers'], 'b-0frjnj', 640, 960],
  [
    'F',
    'baked-feta-with-chickpeas',
    'apps',
    'Baked feta with harissa chickpeas',
    '',
    ['appetizers'],
    'b-3ycp49',
    640,
    960
  ],
  ['F', 'lettuce-wraps', 'apps', 'Chicken lettuce wraps', 'China', ['appetizers'], 'b-tvka1x', 640, 960],
  ['F', 'shrimp-saganaki', 'apps', 'Shrimp saganaki', 'Greece', ['appetizers'], 'b-wvrbh4', 640, 960],
  ['C', '7-layer-dip-recipe', 'apps', '7-layer dip', 'United States', ['appetizers'], 'b-xlx0gq', 640, 960],
  [
    'C',
    'baked-feta-dip-recipe',
    'apps',
    'Baked feta dip with cherry tomatoes',
    '',
    ['appetizers'],
    'b-azpzfn',
    640,
    960
  ],
  ['C', 'crispy-falafel-recipe', 'apps', 'Crispy falafel', 'Lebanon', ['appetizers'], 'b-wgki6r', 640, 956],
  ['r', 'spinach-and-artichoke-dip', 'apps', 'Spinach artichoke dip', 'United States', ['appetizers']],
  ['r', 'hot-buffalo-chicken-dip', 'apps', 'Hot buffalo chicken dip', 'United States', ['appetizers']],
  ['r', 'queso-dip-mexican-cheese-dip', 'apps', 'Queso dip', 'Mexico', ['appetizers']],
  ['r', 'homemade-french-onion-dip', 'apps', 'French onion dip', 'United States', ['appetizers']],
  ['r', 'hot-corn-dip', 'apps', 'Hot corn dip', '', ['appetizers']],
  ['r', 'smoked-salmon-dip', 'apps', 'Smoked salmon dip', '', ['appetizers', 'holiday']],
  ['r', 'greek-zucchini-tots-mini-fritters', 'apps', 'Greek zucchini tots', 'Greece', ['appetizers']],
  ['r', 'greek-meatballs', 'apps', 'Keftedes', 'Greece', ['appetizers']],
  ['r', 'pakora-indian-vegetable-fritters', 'apps', 'Pakora', 'India', ['appetizers']],
  ['r', 'spinach-ricotta-puffs', 'apps', 'Spinach and ricotta puffs', '', ['appetizers']],
  [
    'r',
    'crispy-thai-pork-bites-with-sweet-chilli-sauce',
    'apps',
    'Crispy Thai pork bites',
    'Thailand',
    ['appetizers']
  ],
  ['r', 'chorizo-bites-in-sweet-spicy-sauce', 'apps', 'Chorizo bites', 'Spain', ['appetizers']],
  ['r', 'crispy-korean-pancakes', 'apps', 'Crispy Korean pancakes', 'South Korea', ['appetizers']],
  ['C', 'baked-tostones-recipe', 'apps', 'Baked tostones', 'Cuba', ['appetizers']],
  ['C', 'baked-jalapeno-poppers-recipe', 'apps', 'Baked jalapeño poppers', 'United States', ['appetizers']],
  ['F', 'skordalia', 'apps', 'Skordalia garlic dip', 'Greece', ['appetizers']],
  ['F', 'chimichurri-shrimp', 'apps', 'Chimichurri shrimp', 'Argentina', ['appetizers']],
  [
    'F',
    'moroccan-lamb-tagine',
    'dinners',
    'Lamb tagine',
    'Morocco',
    ['dinner', 'holiday'],
    'b-juun99',
    640,
    960
  ],
  ['F', 'chicken-korma', 'dinners', 'Chicken korma', 'India', ['dinner'], 'b-8ms3f3', 640, 960],
  [
    'F',
    'baked-eggplant-tikka-masala',
    'dinners',
    'Baked eggplant tikka masala',
    'India',
    ['dinner'],
    'b-k9asgz',
    640,
    960
  ],
  ['F', 'massaman-curry', 'dinners', 'Massaman curry', 'Thailand', ['dinner'], 'b-c24hrn', 640, 960],
  ['F', 'thai-green-curry', 'dinners', 'Thai green curry', 'Thailand', ['dinner'], 'b-oz0kzj', 640, 960],
  [
    'F',
    'grilled-jerk-chicken-and-peach-skewers',
    'dinners',
    'Jerk chicken and peach skewers',
    'Jamaica',
    ['dinner'],
    'b-dy6lee',
    640,
    960
  ],
  [
    'F',
    'cuban-chicken-with-chili-roasted-yams',
    'dinners',
    'Cuban mojo chicken',
    'Cuba',
    ['dinner'],
    'b-3n260h',
    640,
    960
  ],
  [
    'F',
    'brazilian-fish-stew-aka-moqueca',
    'dinners',
    'Moqueca fish stew',
    'Brazil',
    ['dinner'],
    'b-g4ggns',
    640,
    960
  ],
  [
    'F',
    'grilled-peruvian-chicken-with-green-sauce',
    'dinners',
    'Peruvian chicken with green sauce',
    'Peru',
    ['dinner'],
    'b-1exa2b',
    640,
    960
  ],
  [
    'F',
    'how-to-make-pupusas',
    'dinners',
    'Pupusas with curtido',
    'El Salvador',
    ['dinner'],
    'b-jtphtq',
    640,
    960
  ],
  ['F', 'korean-tacos', 'dinners', 'Bulgogi chicken tacos', 'South Korea', ['dinner'], 'b-n1tuao', 640, 960],
  [
    'F',
    'sumac-chicken-with-meyer-lemons',
    'dinners',
    'Sumac chicken',
    'Lebanon',
    ['dinner'],
    'b-hazzdi',
    640,
    960
  ],
  ['F', 'tofu-shawarma-bowls', 'dinners', 'Tofu shawarma bowls', 'Lebanon', ['dinner'], 'b-eoy8y2', 640, 960],
  ['F', 'chickpea-curry', 'dinners', 'Quick chickpea curry', 'India', ['dinner'], 'b-n0ip9v', 640, 960],
  [
    'F',
    'berbere-potatoes',
    'dinners',
    'Berbere baked potatoes',
    'Ethiopia',
    ['dinner'],
    'b-ogun87',
    640,
    960
  ],
  ['r', 'african-chicken-curry-kuku-paka', 'dinners', 'Kuku paka chicken curry', 'Kenya', ['dinner']],
  ['r', 'melting-afghani-chickpea-curry', 'dinners', 'Afghan chickpea curry', 'Afghanistan', ['dinner']],
  ['r', 'lamb-korma-curry', 'dinners', 'Lamb korma', 'India', ['dinner']],
  ['r', 'palak-paneer-indian-spinach-curry-with-cheese', 'dinners', 'Palak paneer', 'India', ['dinner']],
  ['r', 'goan-fish-curry-indian', 'dinners', 'Goan fish curry', 'India', ['dinner']],
  ['r', 'dal-indian-lentil-curry', 'dinners', 'Dal', 'India', ['dinner']],
  ['r', 'qeema-indian-curried-beef', 'dinners', 'Qeema', 'India', ['dinner']],
  ['r', 'panang-curry', 'dinners', 'Panang curry', 'Thailand', ['dinner']],
  ['r', 'chicken-satay-curry', 'dinners', 'Chicken satay curry', 'Malaysia', ['dinner']],
  ['r', 'brazilian-chickpea-curry', 'dinners', 'Brazilian coconut chickpea curry', 'Brazil', ['dinner']],
  [
    'r',
    'korean-bbq-marinated-beef-short-ribs-galbi',
    'dinners',
    'Galbi short ribs',
    'South Korea',
    ['dinner', 'holiday']
  ],
  [
    'r',
    'korean-beef-bowl-bulgogi-korean-bbq-beef',
    'dinners',
    'Beef bulgogi stir fry',
    'South Korea',
    ['dinner']
  ],
  ['r', 'greek-chicken-gyros-with-tzatziki', 'dinners', 'Chicken gyros', 'Greece', ['dinner']],
  ['r', 'greek-kofta-kebabs', 'dinners', 'Kofta kebabs', 'Greece', ['dinner']],
  ['r', 'pastitsio-greek-beef-pasta-bake', 'dinners', 'Pastitsio', 'Greece', ['dinner']],
  [
    'F',
    'tunisian-chicken-with-cous-cous',
    'dinners',
    'Tunisian chicken with couscous',
    'Tunisia',
    ['dinner']
  ],
  ['F', 'peruvian-burritos', 'dinners', 'Peruvian burritos', 'Peru', ['dinner']]
];

/* Traditional dishes that fill out Africa, the Middle East, Eastern Europe, South Asia and Oceania. */
const N3 = [
  ['i', 'egusi-soupwith-lumps', 'soups', 'Egusi soup', 'Nigeria', ['lunch', 'dinner', 'holiday']],
  ['i', 'suyaspicy-grilled-kebab', 'apps', 'Suya beef skewers', 'Nigeria', ['lunch', 'dinner', 'appetizers']],
  ['i', 'puff-puff', 'sweets', 'Puff puff', 'Nigeria', ['dessert', 'breakfast', 'kids']],
  ['i', 'chin-chin', 'cookies', 'Chin chin', 'Nigeria', ['dessert', 'holiday']],
  ['i', 'moin-moin', 'dinners', 'Moin moin', 'Nigeria', ['breakfast', 'lunch', 'dinner']],
  ['i', 'black-eyed-peas-frittersakaraacarajeakla', 'apps', 'Akara black-eyed pea fritters', 'Nigeria', ['breakfast', 'appetizers']],
  ['i', 'ghana-jollof-rice', 'rice', 'Ghana jollof rice', 'Ghana', ['lunch', 'dinner', 'holiday']],
  ['i', 'african-rice-and-beanswaakye', 'rice', 'Waakye rice and beans', 'Ghana', ['breakfast', 'lunch', 'dinner']],
  ['i', 'red-redafrican-stewed-black-eyed-peas', 'dinners', 'Red red bean stew', 'Ghana', ['lunch', 'dinner']],
  ['i', 'kelewele-or-alocospicy-fried-plantains', 'apps', 'Kelewele spicy plantains', 'Ghana', ['appetizers']],
  ['i', 'lemon-garlic-chickenyassa-chicken', 'dinners', 'Yassa chicken', 'Senegal', ['lunch', 'dinner']],
  ['i', 'maafe-west-african-peanut-soup', 'soups', 'Maafe peanut stew', 'Senegal', ['lunch', 'dinner']],
  ['i', 'thieboudienne-ceebu-jen-poisson-au-riz', 'rice', 'Thieboudienne', 'Senegal', ['lunch', 'dinner', 'holiday']],
  ['i', 'doro-wat-ethiopian-chicken-stew', 'dinners', 'Doro wat', 'Ethiopia', ['dinner', 'holiday']],
  ['i', 'injera', 'bread', 'Injera', 'Ethiopia', ['breakfast', 'lunch', 'dinner']],
  ['i', 'sukuma-wiki', 'dinners', 'Sukuma wiki greens', 'Kenya', ['lunch', 'dinner']],
  ['i', 'easy-mandazi', 'sweets', 'Mandazi', 'Kenya', ['breakfast', 'dessert', 'kids']],
  ['i', 'githeri', 'soups', 'Githeri corn and beans', 'Kenya', ['lunch', 'dinner']],
  ['i', 'bunny-chow', 'dinners', 'Bunny chow', 'South Africa', ['lunch', 'dinner']],
  ['i', 'malva-pudding', 'sweets', 'Malva pudding', 'South Africa', ['dessert', 'holiday']],
  ['i', 'milk-tart', 'pies', 'Milk tart (melktert)', 'South Africa', ['dessert', 'holiday']],
  ['i', 'traditional-koeksisters', 'sweets', 'Koeksisters', 'South Africa', ['dessert', 'holiday']],
  ['i', 'mozambique-peri-peri-grill-chicken', 'dinners', 'Peri-peri grilled chicken', 'Mozambique', ['lunch', 'dinner', 'potluck']],
  ['d', 'egyptian-koshari-recipe', 'rice', 'Koshari', 'Egypt', ['lunch', 'dinner']],
  ['d', 'foul-mudammas-recipe', 'apps', 'Ful mudammas', 'Egypt', ['breakfast', 'lunch']],
  ['d', 'hawawshi-recipe', 'wraps', 'Hawawshi stuffed pitas', 'Egypt', ['lunch', 'dinner']],
  ['d', 'umm-ali-egyptian-bread-pudding', 'sweets', 'Umm Ali', 'Egypt', ['dessert', 'holiday']],
  ['d', 'molokhia', 'soups', 'Molokhia', 'Egypt', ['lunch', 'dinner']],
  ['d', 'basbousa-almond-coconut-semolina-cake', 'cakes', 'Basbousa', 'Egypt', ['dessert', 'holiday']],
  ['d', 'kibbeh-recipe', 'apps', 'Kibbeh', 'Lebanon', ['appetizers', 'dinner', 'holiday']],
  ['d', 'mujadara-lentils-and-rice-with-crispy-onions', 'rice', 'Mujadara', 'Lebanon', ['lunch', 'dinner']],
  ['d', 'how-to-make-hummus', 'apps', 'Hummus', 'Lebanon', ['appetizers']],
  ['d', 'baba-ganoush-recipe', 'apps', 'Baba ganoush', 'Lebanon', ['appetizers']],
  ['d', 'fattoush-salad', 'apps', 'Fattoush salad', 'Lebanon', ['lunch', 'appetizers']],
  ['d', 'shish-tawook', 'dinners', 'Shish tawook', 'Lebanon', ['lunch', 'dinner']],
  ['d', 'tahdig-recipe-crispy-persian-rice', 'rice', 'Tahdig crispy rice', 'Iran', ['dinner', 'holiday']],
  ['d', 'ghormeh-sabzi', 'soups', 'Ghormeh sabzi', 'Iran', ['dinner', 'holiday']],
  ['d', 'fesenjan-persian-pomegranate-walnut-stew', 'dinners', 'Fesenjan', 'Iran', ['dinner', 'holiday']],
  ['d', 'kuku-sabzi-persian-baked-omelet', 'eggs', 'Kuku sabzi', 'Iran', ['breakfast', 'holiday']],
  ['d', 'joojeh-kabob-persian-chicken-kabob-recipe', 'dinners', 'Joojeh kabob', 'Iran', ['lunch', 'dinner']],
  ['d', 'zaalouk-moroccan-eggplant-salad', 'apps', 'Zaalouk', 'Morocco', ['lunch', 'appetizers']],
  ['d', 'beef-tagine', 'dinners', 'Beef tagine', 'Morocco', ['dinner', 'holiday']],
  ['n', 'ukrainian-syrniki-recipe', 'sweets', 'Syrniki cheese pancakes', 'Ukraine', ['breakfast', 'kids']],
  ['n', 'cherry-vareniki-cherry-pierogies', 'dumplings', 'Cherry vareniki', 'Ukraine', ['dessert']],
  ['n', 'stuffed-cabbage-rolls', 'wraps', 'Holubtsi cabbage rolls', 'Ukraine', ['dinner', 'holiday']],
  ['n', 'easy-chicken-kiev-recipe', 'dinners', 'Chicken Kyiv', 'Ukraine', ['dinner']],
  ['n', 'shchavel-borscht-sorrel-soup', 'soups', 'Green borscht', 'Ukraine', ['lunch', 'dinner']],
  ['n', 'olivye-ukrainian-potato-salad', 'apps', 'Olivier salad', 'Ukraine', ['lunch', 'appetizers', 'holiday', 'potluck']],
  ['n', 'paska-easter-bread-recipe-kulich', 'bread', 'Paska Easter bread', 'Ukraine', ['breakfast', 'holiday']],
  ['n', 'sauerkraut-soup-recipe-kapustnyak', 'soups', 'Kapusnyak sauerkraut soup', 'Ukraine', ['lunch', 'dinner', 'holiday']],
  ['n', 'kievsky-aka-kiev-cake-recipe', 'cakes', 'Kyiv cake', 'Ukraine', ['dessert', 'holiday']],
  ['n', 'borscht-recipe-with-meat', 'soups', 'Borscht with beef', 'Ukraine', ['lunch', 'dinner', 'holiday']],
  ['n', 'pierogi-recipe', 'dumplings', 'Potato and cheese pierogi', 'Poland', ['lunch', 'dinner', 'holiday']],
  ['n', 'russian-pelmeni-recipe-new-dough-recipe', 'dumplings', 'Pelmeni', 'Russia', ['lunch', 'dinner']],
  ['n', 'baked-piroshki-recipe-2-filling-options-sweet-or-savory', 'wraps', 'Baked piroshki', 'Russia', ['lunch', 'appetizers', 'potluck']],
  ['n', 'beef-stroganoff', 'dinners', 'Beef stroganoff', 'Russia', ['dinner']],
  ['n', 'okroshka-recipe-russian-summer-soup', 'soups', 'Okroshka cold soup', 'Russia', ['lunch']],
  ['n', '8-layer-honey-cake-recipe-medovik', 'cakes', 'Medovik honey cake', 'Russia', ['dessert', 'holiday']],
  ['n', 'napoleon-cake-recipe', 'cakes', 'Napoleon cake', 'Russia', ['dessert', 'holiday']],
  ['n', 'moms-pryaniki-with-mint-glaze-recipe', 'cookies', 'Pryaniki spice cookies', 'Russia', ['dessert', 'holiday']],
  ['n', 'beef-barley-and-pickle-soup-rassolnik', 'soups', 'Rassolnik pickle soup', 'Russia', ['lunch', 'dinner']],
  ['n', 'apple-cake-sharlotka-video', 'cakes', 'Sharlotka apple cake', 'Russia', ['dessert']],
  ['n', 'russian-vinaigrette-recipe-with-beets-and-sauerkraut', 'apps', 'Vinegret beet salad', 'Russia', ['lunch', 'appetizers', 'potluck']],
  ['r', 'samosa-recipe', 'apps', 'Samosas', 'India', ['appetizers']],
  ['r', 'vindaloo', 'dinners', 'Vindaloo', 'India', ['dinner']],
  ['r', 'butter-chicken', 'dinners', 'Butter chicken', 'India', ['dinner']],
  ['r', 'naan-recipe', 'bread', 'Naan', 'India', ['lunch', 'dinner']],
  ['r', 'rogan-josh', 'dinners', 'Rogan josh', 'India', ['dinner']],
  ['r', 'chicken-tikka-masala', 'dinners', 'Chicken tikka masala', 'India', ['dinner']],
  ['r', 'beef-biryani', 'rice', 'Beef biryani', 'India', ['dinner', 'holiday']],
  ['r', 'easy-chickpea-potato-curry-chana-aloo-curry', 'dinners', 'Chana aloo curry', 'India', ['lunch', 'dinner']],
  ['r', 'oven-baked-tandoori-chicken', 'dinners', 'Tandoori chicken', 'India', ['dinner']],
  ['r', 'classic-lamingtons', 'cakes', 'Lamingtons', 'Australia', ['dessert', 'potluck']],
  ['r', 'anzac-biscuits-golden-oatmeal-cookies', 'cookies', 'Anzac biscuits', 'Australia', ['dessert', 'holiday']],
  ['r', 'pavlova-recipe', 'sweets', 'Classic pavlova', 'Australia', ['dessert', 'holiday']],
  ['r', 'party-pies-mini-beef-pies', 'pies', 'Party pies', 'Australia', ['appetizers', 'potluck']],
  ['r', 'b85-beef-sausage-rolls', 'apps', 'Beef sausage rolls', 'Australia', ['appetizers', 'potluck']],
  ['r', 'special-pork-fennel-sausage-rolls', 'apps', 'Pork and fennel sausage rolls', 'Australia', ['appetizers', 'potluck']],
  ['r', 'meat-pie-recipe', 'pies', 'Aussie meat pie', 'Australia', ['lunch', 'dinner']],
  ['r', 'caramel-slice', 'cookies', 'Caramel slice', 'Australia', ['dessert', 'potluck']],
  ['r', 'zucchini-slice', 'eggs', 'Zucchini slice', 'Australia', ['breakfast', 'lunch', 'potluck']],
  ['r', 'curried-sausages', 'dinners', 'Curried sausages', 'Australia', ['dinner']],
  ['r', 'chicken-parmigiana', 'dinners', 'Chicken parmigiana', 'Australia', ['dinner']],
  ['r', 'lemonade-scones', 'bread', 'Lemonade scones', 'Australia', ['breakfast', 'kids']],
  ['r', 'pikelets', 'sweets', 'Pikelets', 'Australia', ['breakfast', 'kids']],
  ['r', 'asian-glazed-baked-barramundi-recipe', 'dinners', 'Baked barramundi', 'Australia', ['dinner']],
  ['r', 'easy-creamy-cheesy-potato-bake', 'casseroles', 'Potato bake', 'Australia', ['dinner']],
  ['r', 'rissoles', 'dinners', 'Rissoles', 'Australia', ['dinner']],
  ['r', 'roast-lamb-leg-with-gravy', 'dinners', 'Roast lamb with gravy', 'Australia', ['dinner', 'holiday']],
  ['r', 'pavlova-bombs', 'sweets', 'Pavlova bombs', 'Australia', ['dessert', 'holiday']],
  ['r', 'prawn-mango-avocado-summer-salad', 'apps', 'Prawn, mango and avocado salad', 'Australia', ['lunch', 'appetizers', 'holiday']],
  ['r', 'creamy-garlic-prawns-shrimp', 'apps', 'Creamy garlic prawns', 'Australia', ['appetizers', 'dinner']]
];

/* Short dish histories. */
const NH = {
  'F-moroccan-lamb-tagine':
    'A tagine is both the stew and the clay pot it cooks in. The tall, cone-shaped lid sends steam back down over the food, so it stays tender with very little water.',
  'F-chicken-korma':
    'Korma grew up in the kitchens of the Mughal courts, where cooks braised meat slowly with yogurt, nuts and gentle spices. The name comes from a word for braising.',
  'F-massaman-curry':
    'This Thai curry leans on cinnamon, cardamom and other spices that arrived with Muslim traders. The name is usually traced to an old word for Muslim.',
  'F-grilled-jerk-chicken-and-peach-skewers':
    'Jerk is Jamaican, and it’s closely tied to the Maroons, Africans who escaped slavery and lived in the island’s mountains. Allspice and hot peppers do most of the talking.',
  'F-cuban-chicken-with-chili-roasted-yams':
    'Mojo, a sauce of garlic, oil and sour orange, has roots in the Canary Islands. Cuban cooks made it their own.',
  'F-brazilian-fish-stew-aka-moqueca':
    'Moqueca comes from Brazil’s coast. In Bahia it’s made with coconut milk and palm oil, a taste of West Africa’s deep influence there.',
  'F-grilled-peruvian-chicken-with-green-sauce':
    'Pollo a la brasa took off in and around Lima in the 1950s, cooked over coals on a rotisserie. This version brings the flavor to a home grill.',
  'F-how-to-make-pupusas':
    'Pupusas are El Salvador’s national dish. They even have their own holiday there, on the second Sunday of November.',
  'F-korean-tacos':
    'Korean food and Mexican food met on the streets of Los Angeles. A food truck made the pairing famous in 2008.',
  'F-berbere-potatoes':
    'Berbere is the chile and spice blend at the heart of Ethiopian cooking. Many families mix their own, and no two are quite alike.',
  'F-tiramisu':
    'The name means “pick me up.” It’s usually credited to a restaurant in Treviso, in northern Italy, around 1970, though others have claimed it too.',
  'F-mini-pavlovas-with-strawberry-rhubarb-mint':
    'Named for the ballerina Anna Pavlova, who toured in the 1920s. Australia and New Zealand both say they made it first, and neither is backing down.',
  'F-cherry-clafoutis':
    'From Limousin, in central France. Tradition leaves the cherry pits in for extra flavor, so warn your guests if you do the same.',
  'C-crispy-falafel-recipe':
    'Falafel probably began in Egypt, where it’s made with fava beans. Farther north and east, cooks turned to chickpeas.',
  'F-shrimp-saganaki': 'Saganaki is named for the small two-handled pan it’s cooked and served in.'
};

/* Fill in the details each recipe needs. */
/* Tapas, oysters, seafood and holiday dishes, in the same order. */
const N4 = [
  ['d', 'patatas-bravas', 'apps', 'Patatas bravas', 'Spain', ['appetizers']],
  ['d', 'spanish-sauteed-mushrooms-champinones-al-ajillo', 'apps', 'Spanish garlic mushrooms', 'Spain', ['appetizers']],
  ['d', 'pan-con-tomate', 'apps', 'Pan con tomate', 'Spain', ['breakfast', 'lunch', 'appetizers']],
  ['d', 'gambas-al-ajillo-spanish-shrimp', 'apps', 'Gambas al ajillo, Spanish garlic shrimp', 'Spain', ['appetizers', 'dinner', 'holiday']],
  ['d', 'escalivada-recipe', 'apps', 'Escalivada, Catalan roasted vegetables', 'Spain', ['lunch', 'appetizers']],
  ['d', 'salmorejo-spanish-chilled-tomato-soup', 'soups', 'Salmorejo, chilled tomato soup', 'Spain', ['lunch']],
  ['d', 'empanadillas', 'wraps', 'Spanish beef empanadillas', 'Spain', ['lunch', 'appetizers']],
  ['d', 'kleftiko-greek-lamb-in-parchment', 'dinners', 'Lamb kleftiko', 'Greece', ['dinner', 'holiday']],
  ['i', 'fried-oysters', 'apps', 'Fried oysters', 'United States', ['lunch', 'dinner', 'appetizers']],
  ['w', 'chinese-deep-fried-oysters', 'apps', 'Chinese deep-fried oysters', 'China', ['appetizers', 'holiday']],
  ['r', 'mignonette-sauce-for-oysters', 'apps', 'Oysters with mignonette sauce', 'France', ['appetizers', 'holiday']],
  ['r', 'favourite-sauce-for-oysters', 'apps', 'Oysters with three sauces', 'Australia', ['appetizers', 'holiday']],
  ['r', 'seafood-platter', 'dinners', 'Seafood platter', 'Australia', ['lunch', 'dinner', 'holiday']],
  ['r', 'shrimp-po-boys-prawns', 'wraps', 'Shrimp po’ boys', 'United States', ['lunch', 'dinner']],
  ['F', 'cioppino-recipe', 'soups', 'Cioppino seafood stew', 'United States', ['dinner', 'holiday']],
  ['r', 'genius-easy-juicy-roast-turkey-dry-brined', 'dinners', 'Roast turkey', 'United States', ['dinner', 'holiday']],
  ['r', 'easy-classic-cranberry-sauce', 'apps', 'Cranberry sauce', 'United States', ['dinner', 'holiday']],
  ['n', 'potato-latkes', 'apps', 'Potato latkes', '', ['breakfast', 'appetizers', 'holiday']],
  ['m', 'red-pozole-rojo', 'soups', 'Pozole rojo', 'Mexico', ['dinner', 'holiday']]
];
N.push(...N2, ...N3, ...N4);

/* Fill in the details each recipe needs. */
R.push(
  ...N.map(([s, sl, f, t, co, m, b, bw, bh]) => ({
    id: s + '-' + sl,
    f,
    t,
    w: co || '',
    cs: co ? [co] : [],
    m,
    by: SITE[s][0],
    home: SITE[s][1],
    url: SITE[s][1] + sl + '/',
    b,
    bw,
    bh,
    x: 1
  }))
);

/*
 * Recipes that home cooks posted on Food.com, picked one at a time.
 * We only link to them. The cook’s name goes to their profile and the title goes to their recipe.
 * [recipe number, address, dish, kind, country, meals, cook, cook’s profile number, reviews in December 2026]
 */
const HOME = [
  [39087, "creamy-cajun-chicken-pasta", "Creamy Cajun chicken pasta", "mains", "United States", ["dinner"], "Lorac", 30534, 1610],
  [45809, "bourbon-chicken", "Bourbon chicken", "dinners", "", ["dinner"], "LinMarie", 58278, 3108],
  [22782, "jo-mamas-world-famous-spaghetti", "Jo Mama’s world famous spaghetti", "mains", "Italy", ["dinner"], "Sharlene~W", 25455, 1379],
  [54257, "yes-virginia-there-is-a-great-meatloaf", "Yes, Virginia, there is a great meatloaf", "dinners", "United States", ["dinner"], "Nita Holleman", 24670, 1413],
  [68955, "japanese-mums-chicken", "Japanese Mum’s chicken", "dinners", "Japan", ["dinner"], "JustJanS", 29196, 976],
  [67256, "best-ever-banana-cake-with-cream-cheese-frosting", "Best ever banana cake with cream cheese frosting", "cakes", "United States", ["dessert", "potluck"], "Rhonda J", 82367, 1439],
  [2886, "best-banana-bread", "Best banana bread", "bread", "United States", ["breakfast"], "lkadlec", 1762, 2358],
  [99476, "the-best-easy-beef-and-broccoli-stir-fry", "Easy beef and broccoli stir-fry", "dinners", "China", ["dinner"], "Chris from Kansas", 103876, 854],
  [97496, "soft-snickerdoodle-cookies", "Soft snickerdoodle cookies", "cookies", "United States", ["dessert"], "Juju Bee", 156653, 784],
  [85629, "scalloped-potatoes", "Scalloped potatoes", "casseroles", "United States", ["dinner", "holiday"], "Vicki G.", 60575, 872],
  [105865, "award-winning-chili", "Award winning chili", "soups", "United States", ["dinner", "potluck"], "KelBel", 141293, 465],
  [5170, "petes-scratch-pancakes", "Pete’s scratch pancakes", "eggs", "United States", ["breakfast", "kids"], "Bill Hilbrich", 1634, 770],
  [58901, "old-fashioned-vegetable-beef-soup", "Old-fashioned vegetable beef soup", "soups", "United States", ["lunch", "dinner"], "Marla Swoffer", 63128, 106],
  [80156, "the-most-wonderful-gingerbread-cookies", "The most wonderful gingerbread cookies", "cookies", "", ["dessert", "holiday"], "gingerkitten D", 72483, 569],
  [108231, "amazing-chicken-tortilla-soup", "Amazing chicken tortilla soup", "soups", "Mexico", ["lunch", "dinner"], "Valerie Marie", 180567, 276],
  [304166, "tzatziki-sauce-greek-cucumber-yogurt-sauce", "Tzatziki, Greek cucumber yogurt sauce", "apps", "Greece", ["appetizers"], "Miracle Miriam", 392215, 23],
];
R.push(
  ...HOME.map(([n, sl, t, f, co, m, who, u, rv]) => ({
    id: 'o-' + n,
    f,
    t,
    w: co,
    cs: co ? [co] : [],
    m,
    by: who + ' on Food.com',
    who,
    prof: 'https://www.food.com/user/' + u,
    home: 'https://www.food.com/',
    url: `https://www.food.com/recipe/${sl}-${n}`,
    rv,
    x: 1
  }))
);

/* A word of care for oysters served raw. */
R.forEach(r => {
  if (/^Oysters with/.test(r.t) || r.t === 'Seafood platter')
    r.d =
      'Raw oysters can make people very sick. Buy from a seller you trust and keep them on ice. Serve cooked ones to anyone who’s pregnant, older, very young, or has liver trouble, diabetes or a weak immune system.';
});

/* Which stock photo goes with which recipe. */
const PX = {
  'r-vegetable-dumplings-potstickers': 'x-7287716',
  'r-potstickers-chinese-pan-fried-dumplings': 'x-39411696',
  'r-gyoza-japanese-dumplings-potstickers': 'x-16975174',
  'w-chinese-beef-dumplings': 'x-9738982',
  'w-chinese-chicken-dumplings': 'x-20522409',
  'r-spicy-wontons-in-chilli-sauce-din-tai-fung': 'x-955137',
  'w-sichuan-spicy-wontons': 'x-17725873',
  'w-pan-fried-wontons': 'x-5848530',
  'w-steamed-shanghai-soup-dumplings-xiaolongbao': 'x-32083367',
  'w-pork-chive-dumplings': 'x-34912738',
  'w-pork-dill-dumplings': 'x-7287696',
  'w-steamed-crystal-dumplings': 'x-30169389',
  'r-no-knead-cinnamon-rolls': 'x-5662362',
  'r-easy-yeast-bread-recipe-no-knead': 'x-8633662',
  'r-hot-chocolate-fudge-cake': 'x-27848148',
  'r-flourless-orange-cake': 'x-34941734',
  'r-choc-chip-peanut-butter-cookies': 'x-39632184',
  'r-oatmeal-raisin-cookie-soft-chewy': 'x-14839145',
  'r-brown-butter-oatmeal-choc-chip-cookies': 'x-15265270',
  'B-easy-lemon-cookies-vegan-gf': 'x-31116125',
  'r-gingerbread-men': 'x-29646620',
  'r-shortbread-cookies': 'x-797761',
  'r-chicken-pasta-bake': 'x-34567494',
  'r-chicken-lasagna': 'x-4661982',
  'r-nasi-goreng-indonesian-fried-rice': 'x-37287422',
  'r-egg-fried-rice': 'x-28503583',
  'r-beef-fried-rice': 'x-34683320',
  'r-thai-chicken-fried-rice': 'x-31582169',
  'r-chicken-fried-rice': 'x-34668500',
  'C-classic-tomato-soup-recipe': 'x-35375008',
  'r-mushroom-soup': 'x-4870486',
  'r-lo-mein-noodles': 'x-24243345',
  'm-tamales-huastecos': 'x-14179987',
  'm-easy-sweet-corn-tamales-recipe': 'x-10949543',
  'm-tamales-de-rajas-con-queso': 'x-39646949',
  'k-empanadas-mendocinas': 'x-13689920',
  'm-fried-corn-empanadas-with-cheese': 'x-40108720',
  'm-tuna-empanadas': 'x-36898430',
  'r-eggs-benedict': 'x-13238606',
  'r-egg-sandwich': 'x-41108658',
  'r-lemon-tart': 'x-29961482'
};

/* Fill in the details each recipe needs. */
R.forEach(r => {
  if (PX[r.id]) r.p = PX[r.id];
  if (!r.p && P[r.id]) r.p = r.id;
  if (NH[r.id]) r.h = NH[r.id];
  if (
    ['apple-pie', 'r-apple-pie-recipe', 'r-pumpkin-pie', 'r-pecan-pie', 'r-chocolate-cream-pie'].includes(
      r.id
    )
  )
    r.f = 'pies';
});

/* Fill in the details each recipe needs. */
R.forEach(r => {
  if (['casseroles', 'rice', 'wraps', 'pies', 'apps'].includes(r.f)) r.m = [...r.m, 'potluck'];
  if (['cookies', 'dumplings'].includes(r.f)) r.m = [...r.m, 'kids'];
});

/* The cooks’ own photos stay on their sites. This copy shows a drawing and links to the recipe. */
R.forEach(r => {
  delete r.b;
});

/*
 * Which recipes belong to each of the five ways to cook together.
 * Her Handful: breads. Traveling Dishes: rice, starting with rice pudding. Culture Night: one or two from every country.
 * Meal Task Manager: wraps to fill together. Holiday Features: holiday dishes from around the world.
 */
const FESTIVE = new Set(N3.filter(a => a[5].includes('holiday')).map(a => a[0] + '-' + a[1]));
const WAYS = {
  handful: r => r.f === 'bread',
  pass: r => r.f === 'rice' || /rice-pudding/.test(r.id),
  same: r => r.cs[0] && R.filter(x => x.cs[0] === r.cs[0]).indexOf(r) < 1,
  hands: r => r.f === 'wraps',
  festival: r => FESTIVE.has(r.id)
};
const way = c => [...R.filter(r => r.c === c), ...R.filter(r => r.c !== c && WAYS[c](r))];
