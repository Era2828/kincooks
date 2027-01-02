/* ============================================================================
   KINCOOKS  |  WHERE RECIPES COME FROM
   Which sites we link to, the dishes added in January 2027, and the ones we took down.
   Runs right after 03-recipes.js.
   ============================================================================
   The rules:
     1. We only link to sites that say in writing that links are welcome (OKSITES), plus the dishes in CREDIT.
     2. Every dish needs a true photo with a license that allows reuse.
     3. The dish has to be one people already look for. New ones rate 4.6 stars or better on the site we link to.
     4. Ingredients and steps are always our own version (03b-cards.js). We never copy the linked page.
   In this file:
     OKSITES  Sites that welcome links.
     CREDIT   Dishes that are one cook’s own idea. Emily asked for these to name and link the cook they came from.
     SRC      Recipes that moved to a site that welcomes links: [id, site, address, new name, new country].
     GONE     Recipes we don’t show: near copies, or no true photo.
     NEWER     New recipes: [site, address, kind, name, country, meals].
     NEWERPH   Their photos on Wikimedia Commons: [file, who took it, license, note, folder].
   ============================================================================ */

/* Sites that welcome links. */
const OKSITES = {
  n: 'https://natashaskitchen.com/',
  F: 'https://www.feastingathome.com/photo-recipe-policy/',
  C: 'https://cookieandkate.com/cookie-and-kates-photo-and-recipe-policy/',
  B: 'https://minimalistbaker.com/',
  s: 'https://www.deepsouthdish.com/'
};
/* Dishes that are one cook’s own idea, so we always name and link them. */
const CREDIT = new Set(['r-one-pot-moussaka-beef-rice-pilaf', 'o-68955']);
SITE.s = ['Deep South Dish', 'https://www.deepsouthdish.com/'];
const atSite = (s, slug) => SITE[s][1] + slug + (s === 's' ? '.html' : '/');

/* Recipes that moved to a site that welcomes links. */
const SRC = [
  ["irish-soda", "n", "irish-soda-bread"],
  ["tortillas", "n", "flour-tortillas-recipe"],
  ["pierogi-ruskie", "n", "pierogi-recipe"],
  ["tamales", "F", "how-to-make-tamales"],
  ["cutout-cookies", "n", "sugar-cookies-recipe"],
  ["croissants", "n", "croissant-recipe"],
  ["tres-leches", "n", "tres-leches-cake"],
  ["apple-pie", "n", "apple-pie-recipe"],
  ["moussaka", "F", "rustic-eggplant-moussaka"],
  ["biryani", "F", "chicken-biryani-with-cilantro-yogurt-sauce"],
  ["harira", "F", "harira-soup"],
  ["pad-thai", "F", "15-minute-pad-thai"],
  ["mole", "F", "chicken-mole-negro"],
  ["shakshuka", "n", "easy-shakshuka-recipe"],
  ["chilaquiles", "F", "chilaquiles"],
  ["r-easy-yeast-bread-recipe-no-knead", "n", "no-knead-artisan-bread-recipe"],
  ["r-garlic-bread", "n", "garlic-bread-recipe"],
  ["r-no-knead-cinnamon-rolls", "n", "easy-cinnamon-rolls", "Cinnamon rolls"],
  ["r-soft-no-knead-dinner-rolls", "n", "soft-dinner-rolls-recipe"],
  ["r-basque-cheesecake", "F", "basque-cheesecake"],
  ["r-black-forest-cake", "n", "black-forest-cake-recipe"],
  ["r-pumpkin-pie", "n", "pumpkin-pie-recipe"],
  ["r-cornbread-muffins", "s", "2013/03/basic-buttermilk-corn-muffins"],
  ["r-birthday-cake", "s", "2008/12/basic-1-2-3-4-yellow-birthday-cake-with"],
  ["r-coffee-cake-with-cinnamon-streusel", "s", "2010/01/sour-cream-coffee-cake"],
  ["r-pecan-pie", "s", "2008/11/mama-mary-mississippi-pecan-pie"],
  ["r-best-pound-cake", "s", "2009/05/grandma-mac-perfect-southern-pound-cake"],
  ["r-chocolate-crinkle-cookies", "n", "chocolate-crinkle-cookies"],
  ["r-the-chocolate-chip-cookies-of-my-dreams", "n", "soft-chocolate-chip-cookies-recipe"],
  ["r-oatmeal-raisin-cookie-soft-chewy", "n", "oatmeal-raisin-cookies"],
  ["r-shortbread-cookies", "n", "shortbread-cookies"],
  ["r-best-easy-peanut-butter-cookies", "n", "peanut-butter-cookies", "Peanut butter cookies"],
  ["r-gingerbread-men", "n", "gingerbread-cookies"],
  ["r-chicken-lasagna", "n", "chicken-lasagna-recipe"],
  ["r-baked-mac-and-cheese", "n", "baked-mac-and-cheese"],
  ["r-one-pan-portuguese-chicken-and-potato-bake", "F", "portuguese-chicken-and-potatoes"],
  ["r-shepherds-pie", "n", "shepherds-pie-recipe"],
  ["r-chicken-pot-pie", "n", "chicken-pot-pie-recipe"],
  ["r-tuna-mornay-casserole-pasta-bake", "s", "2018/03/old-fashioned-tuna-noodle-casserole", "Tuna noodle casserole", "United States"],
  ["r-korean-beef-bowl-bulgogi-korean-bbq-beef", "F", "korean-bulgogi-beef-recipe", "Beef bulgogi"],
  ["r-korean-kimchi-fried-rice", "F", "kimchi-fried-rice"],
  ["r-chicken-fried-rice", "n", "chicken-fried-rice"],
  ["r-thai-chicken-fried-rice", "F", "thai-fried-rice"],
  ["r-classic-pumpkin-soup", "n", "roasted-pumpkin-soup-recipe"],
  ["r-leek-and-potato-soup", "F", "healthy-luscious-potato-leek-soup"],
  ["r-vegetable-beef-soup", "n", "vegetable-beef-soup-recipe"],
  ["r-pea-and-ham-soup", "n", "split-pea-soup"],
  ["r-easy-broccoli-cheese-soup", "F", "creamy-broccoli-soup"],
  ["r-tom-yum-soup-thai", "F", "tom-yum-soup"],
  ["r-laksa-soup", "F", "laksa-soup-a-malaysian-coconut-curry-soup-w-rice-noodles"],
  ["r-mushroom-soup", "n", "mushroom-soup-recipe"],
  ["r-garlic-noodles", "F", "garlic-noodles"],
  ["r-thai-stir-fried-noodles-pad-see-ew", "F", "pad-see-ew"],
  ["r-vietnamese-rice-paper-rolls-spring-rolls", "n", "fresh-spring-rolls"],
  ["r-devilled-eggs", "n", "deviled-eggs", "Deviled eggs"],
  ["r-eggs-benedict", "n", "eggs-benedict-recipe"],
  ["r-poached-eggs", "n", "poached-eggs"],
  ["r-sausage-bacon-country-breakfast-casserole", "n", "breakfast-casserole", "Breakfast casserole"],
  ["r-bread-and-butter-pudding", "n", "easy-bread-pudding-recipe", "Bread pudding"],
  ["r-chocolate-mousse", "n", "classic-chocolate-mousse"],
  ["r-easy-french-apple-tart", "n", "apple-tart-recipe"],
  ["r-spinach-and-artichoke-dip", "n", "spinach-and-artichoke-dip-recipe"],
  ["r-queso-dip-mexican-cheese-dip", "s", "2026/12/creamy-white-queso-dip"],
  ["r-greek-zucchini-tots-mini-fritters", "n", "zucchini-fritters-video", "Zucchini fritters"],
  ["r-palak-paneer-indian-spinach-curry-with-cheese", "F", "palak-paneer"],
  ["r-panang-curry", "F", "panang-curry"],
  ["r-pastitsio-greek-beef-pasta-bake", "F", "pastitsio-baked-greek-pasta-lamb"],
  ["i-maafe-west-african-peanut-soup", "F", "african-peanut-soup"],
  ["d-mujadara-lentils-and-rice-with-crispy-onions", "F", "instant-pot-mujadara"],
  ["d-how-to-make-hummus", "n", "hummus-recipe"],
  ["d-baba-ganoush-recipe", "F", "authentic-baba-ganoush-recipe"],
  ["d-fattoush-salad", "F", "fattoush"],
  ["d-fesenjan-persian-pomegranate-walnut-stew", "F", "fesenjan-recipe"],
  ["r-butter-chicken", "F", "indian-butter-chicken-or-cauliflower"],
  ["r-naan-recipe", "F", "naan-recipe"],
  ["r-chicken-tikka-masala", "F", "instant-pot-tikka-masala-w-chicken-or-chickpeas"],
  ["r-chicken-parmigiana", "n", "chicken-parmesan-recipe", "Chicken Parmesan", "United States"],
  ["r-roast-lamb-leg-with-gravy", "F", "herb-crusted-leg-of-lamb-with-mint-gremolata"],
  ["i-fried-oysters", "s", "2008/12/simple-perfect-deep-fried-oysters"],
  ["r-genius-easy-juicy-roast-turkey-dry-brined", "n", "juicy-roast-turkey-recipe"],
  ["r-easy-classic-cranberry-sauce", "n", "cranberry-sauce-recipe"],
  ["m-red-pozole-rojo", "F", "pozole-recipe"],
  ["o-22782", "n", "spaghetti-meat-sauce-recipe", "Spaghetti with meat sauce", "United States"],
  ["o-54257", "n", "meatloaf-recipe", "Classic meatloaf"],
  ["o-2886", "n", "banana-bread-recipe-video", "Banana bread"],
  ["o-99476", "n", "beef-and-broccoli", "Beef and broccoli stir-fry"],
  ["o-97496", "n", "snickerdoodle-cookies", "Snickerdoodles"],
  ["o-105865", "n", "beef-chili-recipe", "Classic beef chili"],
  ["o-5170", "n", "quick-and-easy-buttermilk-pancakes-recipe", "Buttermilk pancakes"],
  ["o-108231", "n", "chicken-tortilla-soup-recipe", "Chicken tortilla soup"],
  ["o-304166", "n", "tzatziki-sauce-recipe", "Tzatziki"]
];

/* Recipes we don’t show. Take one out of this list to bring it back. */
const GONE = new Set(
  `dumpling-world
  flatbreads
  pierogi-day
  r-tres-leches-cake
  r-apple-pie-recipe
  r-moroccan-harira-soup-with-lamb
  r-minestrone-soup
  spanakopita
  r-lasagna
  r-cottage-pie
  r-green-bean-casserole
  r-pineapple-fried-rice-thai
  r-nasi-goreng-indonesian-fried-rice
  r-lo-mein-noodles
  r-scrambled-eggs
  r-shakshuka-baked-eggs
  r-banana-bread-recipe
  o-58901
  r-one-pan-baked-butter-chicken
  r-korean-beef-bulgogi-rice-bowls-the-easy-way
  r-hot-chocolate-fudge-cake
  r-creamy-cinnamon-rice-pudding
  r-family-meat-pie
  r-spicy-wontons-in-chilli-sauce-din-tai-fung
  w-pork-dill-dumplings
  w-chinese-chicken-dumplings
  empanadas
  m-black-beans-tamales-recipe
  m-chocolate-tamales-recipe
  m-vegan-tamales
  k-sweet-pineapple-tamales-tamales-de-pina
  k-green-chicken-tamales-tamales-verdes-de-pollo
  r-mignonette-sauce-for-oysters
  r-favourite-sauce-for-oysters
  r-seafood-platter
  party-jollof
  r-cheese-herb-garlic-quick-bread
  r-easy-soft-flatbread-yeast
  r-nutella-stuffed-cookies
  r-french-apple-cake-recipe
  o-80156
  r-choc-chip-peanut-butter-cookies
  r-chocolate-pudding-pots
  F-apple-pie-recipe
  pierogi-ruskie`.split(/\s+/)
);

/* New recipes: [site, address, kind, name, country, meals]. */
const NEWER = [
  ["s", "2009/06/southern-skillet-cornbread", "bread", "Southern skillet cornbread", "United States", "lunch,dinner,potluck"],
  ["s", "2008/10/perfect-buttermilk-biscuits", "bread", "Buttermilk biscuits", "United States", "breakfast,kids"],
  ["s", "2008/11/hush-puppies", "bread", "Hush puppies", "United States", "lunch,dinner,appetizers"],
  ["n", "brioche-bread-recipe", "bread", "Brioche", "France", "breakfast"],
  ["n", "english-muffins-recipe", "bread", "English muffins", "United States", "breakfast"],
  ["n", "zucchini-bread-recipe", "bread", "Zucchini bread", "United States", "breakfast,dessert"],
  ["n", "cranberry-bread", "bread", "Cranberry bread", "United States", "breakfast,holiday"],
  ["n", "pita-bread-recipe", "bread", "Pita bread", "Greece", "lunch,dinner"],
  ["n", "banana-muffins-recipe", "bread", "Banana muffins", "United States", "breakfast,kids"],
  ["n", "blueberry-muffins-with-lemon-glaze", "bread", "Blueberry muffins", "United States", "breakfast,kids"],
  ["n", "hot-cross-buns-recipe", "bread", "Hot cross buns", "United Kingdom", "breakfast,holiday"],
  ["n", "chocolate-babka-recipe", "bread", "Chocolate babka", "Poland", "breakfast,dessert"],
  ["n", "glazed-donuts-recipe", "bread", "Glazed donuts", "United States", "breakfast,kids"],
  ["n", "crusty-french-bread", "bread", "Crusty French bread", "France", "lunch,dinner"],
  ["n", "blueberry-scones-recipe", "bread", "Blueberry scones", "United Kingdom", "breakfast"],
  ["n", "apple-fritters-recipe", "bread", "Apple fritters", "United States", "breakfast,dessert"],
  ["n", "fish-tacos-recipe", "wraps", "Fish tacos", "Mexico", "lunch,dinner"],
  ["n", "pork-carnitas", "wraps", "Pork carnitas", "Mexico", "dinner"],
  ["n", "beef-burrito-recipe", "wraps", "Beef burritos", "United States", "lunch,dinner"],
  ["n", "breakfast-burrito-recipe", "wraps", "Breakfast burritos", "United States", "breakfast"],
  ["n", "philly-cheesesteak", "wraps", "Philly cheesesteak", "United States", "lunch,dinner"],
  ["n", "reuben-sandwich", "wraps", "Reuben sandwich", "United States", "lunch"],
  ["n", "grilled-cheese-sandwich", "wraps", "Grilled cheese sandwich", "United States", "lunch,kids"],
  ["n", "blt-sandwich", "wraps", "BLT sandwich", "United States", "lunch"],
  ["n", "sloppy-joe-recipe", "wraps", "Sloppy Joes", "United States", "dinner,kids"],
  ["n", "french-dip-sliders-recipe", "wraps", "French dip sliders", "United States", "lunch,dinner,potluck"],
  ["n", "cheeseburger-sliders", "wraps", "Cheeseburger sliders", "United States", "dinner,potluck,kids"],
  ["n", "smash-burger-recipe", "wraps", "Smash burgers", "United States", "lunch,dinner"],
  ["s", "2010/07/classic-turkey-club-sandwich-with-cajun", "wraps", "Turkey club sandwich", "United States", "lunch"],
  ["n", "corn-dogs-recipe", "wraps", "Corn dogs", "United States", "lunch,kids"],
  ["n", "taquitos", "wraps", "Chicken taquitos", "Mexico", "lunch,appetizers"],
  ["F", "veggie-quesadillas", "wraps", "Veggie quesadillas", "Mexico", "lunch,kids"],
  ["F", "lobster-rolls", "wraps", "Lobster rolls", "United States", "lunch"],
  ["F", "authentic-banh-mi-sandwich-recipe", "wraps", "Banh mi", "Vietnam", "lunch"],
  ["F", "grilled-chicken-shawarma-recipe", "wraps", "Chicken shawarma", "Lebanon", "lunch,dinner"],
  ["n", "easy-calzone-recipe", "wraps", "Calzone", "Italy", "lunch,dinner"],
  ["s", "2008/12/chicken-andouille-gumbo", "soups", "Chicken and sausage gumbo", "United States", "dinner,holiday"],
  ["s", "2012/03/crab-and-shrimp-gumbo", "soups", "Seafood gumbo", "United States", "dinner,holiday"],
  ["n", "clam-chowder-recipe-video", "soups", "New England clam chowder", "United States", "lunch,dinner"],
  ["n", "corn-chowder-recipe", "soups", "Corn chowder", "United States", "lunch,dinner"],
  ["n", "french-onion-soup", "soups", "French onion soup", "France", "lunch,dinner"],
  ["n", "chicken-noodle-soup-recipe", "soups", "Chicken noodle soup", "United States", "lunch,dinner,kids"],
  ["n", "zuppa-toscana-recipe-video", "soups", "Zuppa Toscana", "United States", "dinner"],
  ["n", "potato-soup", "soups", "Loaded potato soup", "United States", "lunch,dinner"],
  ["n", "beef-stew-recipe", "soups", "Beef stew", "United States", "dinner"],
  ["F", "wonton-soup", "soups", "Wonton soup", "China", "lunch,dinner"],
  ["F", "miso-soup-recipe", "soups", "Miso soup", "Japan", "breakfast,lunch"],
  ["F", "ramen", "soups", "Ramen", "Japan", "lunch,dinner"],
  ["F", "tom-kha-gai", "soups", "Tom kha gai", "Thailand", "lunch,dinner"],
  ["F", "gazpacho", "soups", "Gazpacho", "Spain", "lunch"],
  ["F", "irish-stew", "soups", "Irish stew", "Ireland", "dinner,holiday"],
  ["F", "lobster-bisque", "soups", "Lobster bisque", "France", "dinner,holiday"],
  ["F", "caldo-verde", "soups", "Caldo verde", "Portugal", "lunch,dinner"],
  ["F", "sinigang-recipe", "soups", "Sinigang", "Philippines", "lunch,dinner"],
  ["F", "birria-recipe", "soups", "Birria", "Mexico", "dinner,holiday"],
  ["s", "2011/02/southern-bbq-pork-brunswick-stew-recipe", "soups", "Brunswick stew", "United States", "dinner,potluck"],
  ["n", "carrot-soup", "soups", "Carrot soup", "United States", "lunch"],
  ["n", "pasta-e-fagioli", "soups", "Pasta e fagioli", "Italy", "lunch,dinner"],
  ["F", "black-bean-soup", "soups", "Black bean soup", "Cuba", "lunch,dinner"],
  ["n", "roasted-butternut-squash-soup", "soups", "Butternut squash soup", "United States", "lunch,holiday"],
  ["n", "cabbage-soup-recipe", "soups", "Cabbage soup", "Ukraine", "lunch,dinner"],
  ["s", "2008/10/jambalaya-with-chicken-smoked-sausage", "rice", "Chicken and sausage jambalaya", "United States", "dinner,holiday"],
  ["s", "2015/09/red-beans-and-rice", "rice", "Red beans and rice", "United States", "dinner"],
  ["n", "classic-risotto-recipe", "rice", "Classic risotto", "Italy", "dinner"],
  ["n", "cheesy-rice-balls-recipe-arancini", "rice", "Arancini", "Italy", "appetizers,lunch"],
  ["n", "shrimp-fried-rice-recipe", "rice", "Shrimp fried rice", "China", "lunch,dinner"],
  ["F", "coconut-rice", "rice", "Coconut rice", "Thailand", "dinner"],
  ["F", "mushroom-risotto", "rice", "Mushroom risotto", "Italy", "dinner"],
  ["n", "beef-plov-beef-rice-pilaf-recipe", "rice", "Beef plov", "Uzbekistan", "dinner,holiday"],
  ["F", "chirashi-sushi", "rice", "Chirashi sushi", "Japan", "lunch,dinner"],
  ["F", "poke-bowl", "rice", "Poke bowl", "United States", "lunch,dinner"],
  ["n", "sushi-rice-and-california-rolls-recipe", "rice", "California rolls", "United States", "lunch,appetizers"],
  ["n", "spaghetti-and-meatballs-recipe", "mains", "Spaghetti and meatballs", "United States", "dinner,kids"],
  ["n", "moms-chicken-fettuccine-alfredo", "mains", "Chicken fettuccine Alfredo", "United States", "dinner"],
  ["n", "penne-alla-vodka-recipe", "mains", "Penne alla vodka", "Italy", "dinner"],
  ["n", "shrimp-scampi-pasta", "mains", "Shrimp scampi pasta", "United States", "dinner"],
  ["s", "2009/01/spaghetti-alla-carbonara", "mains", "Spaghetti carbonara", "Italy", "dinner"],
  ["n", "bolognese-sauce-recipe", "mains", "Pasta Bolognese", "Italy", "dinner"],
  ["n", "chicken-pesto-pasta", "mains", "Chicken pesto pasta", "Italy", "dinner"],
  ["F", "pasta-puttanesca", "mains", "Pasta puttanesca", "Italy", "dinner"],
  ["n", "creamy-mac-and-cheese-recipe", "mains", "Creamy mac and cheese", "United States", "lunch,dinner,kids"],
  ["n", "pasta-primavera-recipe", "mains", "Pasta primavera", "United States", "dinner"],
  ["s", "2012/02/king-ranch-casserole", "casseroles", "King Ranch chicken casserole", "United States", "dinner"],
  ["s", "2011/05/tater-tot-casserole-recipe", "casseroles", "Tater tot casserole", "United States", "dinner,kids"],
  ["s", "2010/04/ultra-cheesy-hash-brown-casserole", "casseroles", "Cheesy hash brown casserole", "United States", "breakfast,holiday"],
  ["n", "baked-ziti", "casseroles", "Baked ziti", "United States", "dinner"],
  ["n", "au-gratin-potatoes", "casseroles", "Potatoes au gratin", "France", "dinner,holiday"],
  ["n", "stuffed-shells-recipe", "casseroles", "Stuffed shells", "United States", "dinner"],
  ["F", "ratatouille", "casseroles", "Ratatouille", "France", "lunch,dinner"],
  ["s", "2010/11/southern-chicken-and-cornbread-dressing", "casseroles", "Chicken and cornbread dressing", "United States", "dinner,holiday"],
  ["n", "stuffing-recipe", "casseroles", "Thanksgiving stuffing", "United States", "dinner,holiday"],
  ["s", "2010/05/southern-fried-chicken", "dinners", "Southern fried chicken", "United States", "dinner,potluck"],
  ["s", "2009/04/chicken-fried-steak-with-southern-style", "dinners", "Chicken fried steak", "United States", "dinner"],
  ["n", "pot-roast", "dinners", "Pot roast", "United States", "dinner,holiday"],
  ["n", "prime-rib-recipe", "dinners", "Prime rib", "United States", "dinner,holiday"],
  ["n", "salisbury-steak", "dinners", "Salisbury steak", "United States", "dinner"],
  ["n", "fall-off-the-bone-ribs-recipe", "dinners", "BBQ ribs", "United States", "dinner,potluck"],
  ["s", "2011/08/crawfish-etouffee", "dinners", "Crawfish étouffée", "United States", "dinner,holiday"],
  ["s", "2011/02/gulf-coast-shrimp-and-grits-recipe", "dinners", "Shrimp and grits", "United States", "breakfast,dinner"],
  ["s", "2009/03/southern-fried-catfish", "dinners", "Southern fried catfish", "United States", "dinner"],
  ["s", "2008/10/shortcut-chicken-and-dumplings", "dumplings", "Chicken and dumplings", "United States", "dinner"],
  ["n", "chicken-marsala-recipe", "dinners", "Chicken Marsala", "United States", "dinner"],
  ["n", "chicken-piccata-recipe", "dinners", "Chicken piccata", "United States", "dinner"],
  ["F", "chicken-cacciatore", "dinners", "Chicken cacciatore", "Italy", "dinner"],
  ["F", "coq-au-vin", "dinners", "Coq au vin", "France", "dinner,holiday"],
  ["n", "kung-pao-chicken", "dinners", "Kung pao chicken", "China", "dinner"],
  ["n", "general-tsos-chicken", "dinners", "General Tso’s chicken", "United States", "dinner"],
  ["n", "sweet-and-sour-chicken-recipe", "dinners", "Sweet and sour chicken", "China", "dinner"],
  ["n", "mongolian-beef", "dinners", "Mongolian beef", "United States", "dinner"],
  ["n", "easy-teriyaki-chicken", "dinners", "Teriyaki chicken", "Japan", "dinner"],
  ["n", "swedish-meatballs-recipe", "dinners", "Swedish meatballs", "Sweden", "dinner,holiday"],
  ["n", "pork-schnitzel-recipe", "dinners", "Pork schnitzel", "Germany", "dinner"],
  ["F", "chicken-adobo", "dinners", "Chicken adobo", "Philippines", "dinner"],
  ["F", "chicken-katsu", "dinners", "Chicken katsu", "Japan", "dinner"],
  ["n", "shrimp-boil-recipe", "dinners", "Shrimp boil", "United States", "dinner,potluck"],
  ["n", "crab-cakes-recipe", "dinners", "Crab cakes", "United States", "dinner,appetizers"],
  ["n", "pan-seared-salmon-with-lemon-butter", "dinners", "Pan-seared salmon", "United States", "dinner"],
  ["n", "baked-ham", "dinners", "Glazed baked ham", "United States", "dinner,holiday"],
  ["n", "garlic-herb-crusted-lamb-chops-recipe", "dinners", "Garlic herb lamb chops", "Greece", "dinner"],
  ["n", "juicy-roast-chicken-recipe", "dinners", "Roast chicken", "France", "dinner"],
  ["n", "authentic-carne-asada", "dinners", "Carne asada", "Mexico", "dinner,potluck"],
  ["n", "chicken-fajitas-recipe", "dinners", "Chicken fajitas", "United States", "dinner"],
  ["F", "thai-basil-chicken", "dinners", "Thai basil chicken", "Thailand", "dinner"],
  ["F", "braised-lamb-shank-recipe", "dinners", "Braised lamb shanks", "Greece", "dinner,holiday"],
  ["n", "biscotti-recipe", "cookies", "Biscotti", "Italy", "dessert,holiday"],
  ["n", "fudgy-brownie-recipe", "cookies", "Fudgy brownies", "United States", "dessert"],
  ["n", "rice-krispie-treats-recipe", "cookies", "Crispy rice treats", "United States", "dessert"],
  ["n", "rugelach-cookies", "cookies", "Rugelach", "Poland", "dessert,holiday"],
  ["n", "raspberry-macarons-recipe-video-tutorial", "cookies", "Raspberry macarons", "France", "dessert"],
  ["F", "coconut-macaroons", "cookies", "Coconut macaroons", "United States", "dessert,holiday"],
  ["s", "2010/02/mamas-red-velvet-cake", "cakes", "Red velvet cake", "United States", "dessert,holiday"],
  ["s", "2010/01/classic-german-chocolate-cake-with", "cakes", "German chocolate cake", "United States", "dessert"],
  ["s", "2010/01/mardi-gras-king-cake-with-pecan-praline", "cakes", "Mardi Gras king cake", "United States", "dessert,holiday"],
  ["n", "cheesecake-recipe", "cakes", "Classic cheesecake", "United States", "dessert,holiday"],
  ["n", "chocolate-lava-cakes", "cakes", "Chocolate lava cakes", "United States", "dessert"],
  ["n", "crepe-cake-recipe", "cakes", "Crepe cake", "France", "dessert"],
  ["n", "raspberry-swiss-roll-cake", "cakes", "Raspberry Swiss roll", "United Kingdom", "dessert"],
  ["n", "chocolate-cake", "cakes", "Chocolate layer cake", "United States", "dessert"],
  ["s", "2016/12/homemade-coconut-sheet-cake-with", "cakes", "Coconut cake", "United States", "dessert,holiday,potluck"],
  ["s", "2011/08/southern-caramel-cake", "cakes", "Southern caramel cake", "United States", "dessert"],
  ["n", "classic-cherry-pie-recipe", "pies", "Cherry pie", "United States", "dessert,holiday"],
  ["n", "blueberry-pie-recipe", "pies", "Blueberry pie", "United States", "dessert"],
  ["n", "dutch-apple-pie", "pies", "Dutch apple pie", "United States", "dessert,holiday"],
  ["s", "2009/11/southern-sweet-potato-pie", "pies", "Sweet potato pie", "United States", "dessert,holiday"],
  ["s", "2010/02/old-fashioned-buttermilk-chess-pie", "pies", "Buttermilk chess pie", "United States", "dessert"],
  ["s", "2009/04/easy-triple-layer-banana-cream-pie", "pies", "Banana cream pie", "United States", "dessert"],
  ["n", "quiche-lorraine", "pies", "Quiche Lorraine", "France", "breakfast,lunch"],
  ["n", "fruit-tart-recipe", "pies", "Fresh fruit tart", "France", "dessert"],
  ["s", "2012/09/classic-southern-tomato-pie", "pies", "Southern tomato pie", "United States", "lunch,potluck"],
  ["n", "apple-turnovers", "pies", "Apple turnovers", "United States", "breakfast,dessert"],
  ["n", "apple-galette", "pies", "Apple galette", "France", "dessert"],
  ["n", "quick-creme-brulee-recipe", "sweets", "Crème brûlée", "France", "dessert"],
  ["n", "baklava-recipe", "sweets", "Baklava", "Türkiye", "dessert,holiday"],
  ["n", "flan-recipe", "sweets", "Flan", "Mexico", "dessert,holiday"],
  ["n", "churros-recipe", "sweets", "Churros", "Spain", "dessert,kids"],
  ["n", "classic-eclair-recipe-video", "sweets", "Chocolate éclairs", "France", "dessert"],
  ["n", "cream-puffs-recipe", "sweets", "Cream puffs", "France", "dessert"],
  ["n", "banana-pudding", "sweets", "Southern banana pudding", "United States", "dessert,potluck"],
  ["F", "peach-cobbler", "sweets", "Peach cobbler", "United States", "dessert,potluck"],
  ["n", "zeppole-recipe", "sweets", "Zeppole", "Italy", "dessert,holiday"],
  ["s", "2009/02/southern-pralines", "sweets", "Southern pralines", "United States", "dessert,holiday"],
  ["n", "chocolate-souffle-recipe", "sweets", "Chocolate soufflé", "France", "dessert"],
  ["n", "eton-mess", "sweets", "Eton mess", "United Kingdom", "dessert"],
  ["n", "fudge-recipe", "sweets", "Chocolate fudge", "United States", "dessert,holiday"],
  ["n", "affogato-recipe", "sweets", "Affogato", "Italy", "dessert"],
  ["n", "french-toast-recipe", "eggs", "French toast", "United States", "breakfast"],
  ["n", "fluffy-waffle-recipe", "eggs", "Fluffy waffles", "United States", "breakfast,kids"],
  ["n", "easy-crepe-recipe", "eggs", "Crepes", "France", "breakfast,dessert"],
  ["n", "dutch-baby-german-pancakes", "eggs", "Dutch baby pancake", "United States", "breakfast"],
  ["n", "biscuits-and-gravy-recipe", "eggs", "Biscuits and gravy", "United States", "breakfast"],
  ["n", "perfect-omelette-recipe", "eggs", "Classic omelette", "France", "breakfast"],
  ["n", "sour-cream-blueberry-pancakes-recipe", "eggs", "Blueberry pancakes", "United States", "breakfast,kids"],
  ["F", "huevos-rancheros-skillet-eggs", "eggs", "Huevos rancheros", "Mexico", "breakfast"],
  ["F", "spanish-potato-tortilla-tortilla-de-patatas", "eggs", "Spanish potato omelette", "Spain", "breakfast,lunch,appetizers"],
  ["n", "mozzarella-cheese-sticks-recipe", "apps", "Mozzarella sticks", "United States", "appetizers,kids"],
  ["n", "best-guacamole-recipe", "apps", "Guacamole", "Mexico", "appetizers"],
  ["n", "pico-de-gallo", "apps", "Pico de gallo", "Mexico", "appetizers"],
  ["n", "classic-bruschetta-recipe", "apps", "Bruschetta", "Italy", "appetizers"],
  ["n", "shrimp-cocktail", "apps", "Shrimp cocktail", "United States", "appetizers,holiday"],
  ["n", "buffalo-wings-recipe", "apps", "Buffalo wings", "United States", "appetizers"],
  ["n", "coconut-shrimp-easy-dipping-sauce", "apps", "Coconut shrimp", "United States", "appetizers,dinner"],
  ["n", "caprese-salad-recipe", "apps", "Caprese salad", "Italy", "lunch,appetizers"],
  ["n", "caesar-salad-recipe", "apps", "Caesar salad", "Mexico", "lunch,dinner"],
  ["n", "cobb-salad", "apps", "Cobb salad", "United States", "lunch"],
  ["n", "greek-salad", "apps", "Greek salad", "Greece", "lunch"],
  ["n", "coleslaw-recipe", "apps", "Coleslaw", "United States", "lunch,potluck"],
  ["n", "classic-potato-salad", "apps", "Potato salad", "United States", "lunch,potluck"],
  ["n", "macaroni-salad-recipe", "apps", "Macaroni salad", "United States", "lunch,potluck"],
  ["s", "2009/06/fried-green-tomatoes", "apps", "Fried green tomatoes", "United States", "lunch,appetizers"],
  ["s", "2013/08/classic-iron-skillet-fried-okra", "apps", "Fried okra", "United States", "lunch,dinner,appetizers"],
  ["s", "2010/04/southern-collard-greens-with-ham-hocks", "apps", "Southern collard greens", "United States", "dinner,holiday"],
  ["F", "nachos-recipe", "apps", "Loaded nachos", "United States", "appetizers"],
  ["F", "muhammara-dip", "apps", "Muhammara", "Syria", "appetizers"],
  ["F", "chicken-satay", "apps", "Chicken satay", "Indonesia", "appetizers,dinner"],
  ["F", "lemony-tabouli-aka-tabbouleh", "apps", "Tabbouleh", "Lebanon", "lunch,appetizers"],
  ["F", "waldorf-salad", "apps", "Waldorf salad", "United States", "lunch,holiday"],
  ["n", "crisp-onion-rings-recipe", "apps", "Onion rings", "United States", "appetizers"],
  ["F", "eggplant-caponata", "apps", "Caponata", "Italy", "appetizers"],
  ["n", "mexican-street-corn-elote", "apps", "Mexican street corn", "Mexico", "appetizers,lunch"]
];

/* Their photos on Wikimedia Commons: [file, who took it, license, note, folder]. */
const NEWERPH = {
  "s-southern-skillet-cornbread": ["Cornbread in Skillet.jpg", "Alabama Extension", "CC0", "", "a/a6"],
  "s-perfect-buttermilk-biscuits": ["Buttermilk biscuits (6340812760).jpg", "jeffreyw", "CC BY 2.0", "", "4/49"],
  "s-hush-puppies": ["Westweg Louisiana September 2017 37.jpg", "Infrogmation of New Orleans", "CC BY-SA 4.0", "", "0/03"],
  "n-brioche-bread-recipe": ["Sicilian brioche.jpg", "Dedda71", "CC BY-SA 3.0", "Shown: Sicilian brioche", "5/51"],
  "n-english-muffins-recipe": ["Mmm...English muffins (5393409247).jpg", "jeffreyw", "CC BY 2.0", "", "f/f7"],
  "n-zucchini-bread-recipe": ["Zucchini Cake (4804574268).jpg", "Katrin Gilger", "CC BY-SA 2.0", "", "6/64"],
  "n-cranberry-bread": ["Cranberry orange nut bread (29307632738).jpg", "Joey Doll", "CC BY 2.0", "", "2/2d"],
  "n-pita-bread-recipe": ["Pita (bread).JPG", "Calvin Neonardi", "CC BY-SA 3.0", "", "5/5f"],
  "n-banana-muffins-recipe": ["Banana muffin (1).jpg", "Roozitaa", "CC BY-SA 4.0", "", "1/1d"],
  "n-blueberry-muffins-with-lemon-glaze": ["Blueberry muffins, whole and partial.jpg", "SKopp", "CC BY-SA 3.0", "", "1/1c"],
  "n-hot-cross-buns-recipe": ["Homemade Hot Cross Buns.jpg", "Cjorsch", "CC BY-SA 3.0", "", "a/a8"],
  "n-chocolate-babka-recipe": ["Chocolate Babka - 31706252800.jpg", "Joy", "CC BY 2.0", "", "f/f0"],
  "n-glazed-donuts-recipe": ["Glazed-Donut.jpg", "Evan-Amos", "Public domain", "", "a/a5"],
  "n-crusty-french-bread": ["Baguettes - stonesoup.jpg", "jules / stonesoup", "CC BY 2.0", "", "f/f5"],
  "n-blueberry-scones-recipe": ["Blueberry scones.jpg", "kristin_a", "CC BY-SA 2.0", "", "f/fb"],
  "n-apple-fritters-recipe": ["Happy Donuts Apple Fritters (37907488435).jpg", "Willis Lam", "CC BY-SA 2.0", "", "b/b3"],
  "n-fish-tacos-recipe": ["The Shore Room - June 2019 - Stierch 05.jpg", "Missvain", "CC BY 4.0", "", "5/53"],
  "n-pork-carnitas": ["Pork carnitas tacos (cropped).jpg", "Jj saezdeo", "CC BY-SA 4.0", "", "d/d7"],
  "n-beef-burrito-recipe": ["Burrito mit Rindsfaschiertem, Bohnen, Mais, Cheddar und Tomatensalsa (IMG 20250120 130003).jpg", "Simon Legner", "CC BY-SA 4.0", "", "a/a9"],
  "n-breakfast-burrito-recipe": ["Breakfast burrito (cropped).jpg", "Cajsa Lilliehook", "CC BY-SA 2.0", "", "1/15"],
  "n-philly-cheesesteak": ["Cheesesteak (19386149993).jpg", "jeffreyw", "CC BY 2.0", "", "3/34"],
  "n-reuben-sandwich": ["Reuben sandwich with French fries and coleslaw.jpg", "Wiki.cullin", "CC0", "", "b/b3"],
  "n-grilled-cheese-sandwich": ["Classic Grilled Cheese Sandwich (25791331763).jpg", "Willis Lam", "CC BY-SA 2.0", "", "2/25"],
  "n-blt-sandwich": ["Bacon, Lettuce and Tomato Sandwich - Sunday's Soda Fountain, Lafayette, LA.jpg", "Paul Lowry", "CC BY 2.0", "", "0/0e"],
  "n-sloppy-joe-recipe": ["Sloppy Joe \"homemade\".jpg", "Buck Blues", "CC BY 2.0", "", "9/90"],
  "n-french-dip-sliders-recipe": ["French dip sandwich with french fries.jpg", "stu_spivack", "CC BY-SA 2.0", "", "6/6a"],
  "n-cheeseburger-sliders": ["Slider sandwiches.jpg", "jeffreyw", "CC BY 2.0", "", "1/1d"],
  "n-smash-burger-recipe": ["Sriracha Double Smash Burger.jpg", "JIP", "CC BY-SA 4.0", "", "e/e4"],
  "s-classic-turkey-club-sandwich-with-cajun": ["Club-sandwich.jpg", "Memm", "CC BY 3.0", "", "b/bd"],
  "n-corn-dogs-recipe": ["Corn dog 001.jpg", "Ocdp", "CC0", "", "7/77"],
  "n-taquitos": ["Flautas guacamole tortillas.jpg", "Jon Sullivan", "Public domain", "", "8/8b"],
  "F-veggie-quesadillas": ["Quesadilla 2.jpg", "Popo le Chien", "CC BY-SA 3.0", "", "7/75"],
  "F-lobster-rolls": ["Lobster Roll at the Lobster Claw, Bar Harbor.jpg", "Lee Coursey", "CC BY 2.0", "", "6/60"],
  "F-authentic-banh-mi-sandwich-recipe": ["Traditional Viet Pork Sausage Bánh Mì, Bánh Mì Bánh Mì Westfield Carousel, 2026 (01).jpg", "Bahnfrend", "CC BY-SA 4.0", "", "d/d8"],
  "F-grilled-chicken-shawarma-recipe": ["Handmade Chicken Shawarma Wrap - Lavash.jpg", "Andy Li", "CC0", "", "5/5d"],
  "n-easy-calzone-recipe": ["Calzone Tradition + poivrons.JPG", "Mario56", "CC BY-SA 3.0", "", "5/5e"],
  "s-chicken-andouille-gumbo": ["Mmm... chicken gumbo with Andouille and tasso (6751505711).jpg", "jeffreyw", "CC BY 2.0", "", "b/b0"],
  "s-crab-and-shrimp-gumbo": ["Seafood Gumbo (30456750990).jpg", "pelican", "CC BY-SA 2.0", "", "5/55"],
  "n-clam-chowder-recipe-video": ["Clam chowder 1 2023-06-03.jpeg", "FASTILY", "CC BY-SA 4.0", "", "1/1f"],
  "n-corn-chowder-recipe": ["Vegan Garden Corn Chowder with Chives (cropped).jpg", "tomatoes and friends", "CC BY 2.0", "", "e/e1"],
  "n-french-onion-soup": ["French onion soup - Boston, MA.jpg", "Daderot", "CC0", "", "4/45"],
  "n-chicken-noodle-soup-recipe": ["Chicken noodle soup (cropped).jpg", "Eli Hodapp", "CC BY 2.0", "", "1/1c"],
  "n-zuppa-toscana-recipe-video": ["Zuppa Tosacana.jpg", "Joy", "CC BY 2.0", "", "6/6e"],
  "n-potato-soup": ["Parmesan potato soup topped with bacon.jpg", "jeffreyw", "CC BY 2.0", "", "5/5b"],
  "n-beef-stew-recipe": ["Beef stew 2.jpg", "3steph14", "CC BY-SA 4.0", "", "7/75"],
  "F-wonton-soup": ["FOOD Wonton Soup.jpg", "Grueslayer", "CC BY-SA 4.0", "", "b/b0"],
  "F-miso-soup-recipe": ["Miso Soup 001.jpg", "Ocdp", "CC0", "", "e/e8"],
  "F-ramen": ["Ramen Bowl 2.jpg", "Shisma", "CC BY 4.0", "", "6/69"],
  "F-tom-kha-gai": ["Flickr preppybyday 4711943668--Tom kha gai.jpg", "Evan Joshua Swigart (TheCulinaryGeek)", "CC BY 2.0", "", "e/e5"],
  "F-gazpacho": ["Gazpacho Cazuela Barro.jpg", "Bocadorada", "CC BY-SA 2.0", "", "c/c0"],
  "F-irish-stew": ["Irish Stew (10320713316).jpg", "jeffreyw", "CC BY 2.0", "", "5/5f"],
  "F-lobster-bisque": ["Lobster bisque Island Prime San Diego.png", "RL0919", "CC0", "", "6/6a"],
  "F-caldo-verde": ["Caldo verde.jpg", "Mateus Hidalgo", "CC BY-SA 2.5 br", "", "6/69"],
  "F-sinigang-recipe": ["Sinigang na Baboy DSCF4234.jpg", "Joy D. Ganaden", "CC BY-SA 4.0", "", "f/f5"],
  "F-birria-recipe": ["Birria de Mexico.jpg", "Janeefun", "CC BY-SA 4.0", "", "5/55"],
  "s-southern-bbq-pork-brunswick-stew-recipe": ["Brunswick stew (3165704954).jpg", "j_lai", "CC BY 2.0", "", "2/2c"],
  "n-carrot-soup": ["Cream of Carrot Soup (4129540261).jpg", "Vegan Feast Catering", "CC BY 2.0", "", "5/5e"],
  "n-pasta-e-fagioli": ["Pasta e fagioli - minestra.jpg", "valtercirillo", "CC0", "", "c/c3"],
  "F-black-bean-soup": ["Black bean soup (3370127734).jpg", "Geoff Peters", "CC BY 2.0", "", "e/e6"],
  "n-roasted-butternut-squash-soup": ["Butternut squash orange soup (3868271491).jpg", "Karen and Brad Emerson", "CC BY 2.0", "", "5/5f"],
  "n-cabbage-soup-recipe": ["02022 0015 La soupe aux choux.jpg", "Silar", "CC BY-SA 4.0", "", "3/39"],
  "s-jambalaya-with-chicken-smoked-sausage": ["Jambalaya - 3315899200.jpg", "Arnold Gatilao", "CC BY 2.0", "", "a/aa"],
  "s-red-beans-and-rice": ["Red Beans and Rice.jpg", "Arnold Gatilao", "CC BY 2.0", "", "6/6b"],
  "n-classic-risotto-recipe": ["Risotto Weihnachten 2020 13.jpg", "Burkhard Mücke", "CC BY-SA 4.0", "", "8/8a"],
  "n-cheesy-rice-balls-recipe-arancini": ["Arancini 002.jpg", "Gmelfi", "Public domain", "", "e/ee"],
  "n-shrimp-fried-rice-recipe": ["Bowl of homemade shrimp fried rice - Forsythe 0.jpg", "Forssa01", "CC BY 4.0", "", "5/57"],
  "F-coconut-rice": ["Coconut Rice - Easythaiger 2026-04-21.jpg", "Andy Li", "CC0", "", "7/77"],
  "F-mushroom-risotto": ["-2019-12-22 Mushroom Risotto with onion and herbs finished with Parmesan and Mushroom, Trimingham.JPG", "Kolforn", "CC BY-SA 4.0", "", "6/68"],
  "n-beef-plov-beef-rice-pilaf-recipe": ["Polu.jpg", "Mizu basyo", "CC BY-SA 3.0", "", "8/8e"],
  "F-chirashi-sushi": ["Chirashi-zushi.jpg", "Arashiyama", "CC BY-SA 3.0", "", "9/90"],
  "F-poke-bowl": ["Salmon & Tuna Poke Bowl (M) with Spicy Mayo sauce - Kitokito 2025-04-25.jpg", "Andy Li", "CC0", "", "c/c8"],
  "n-sushi-rice-and-california-rolls-recipe": ["California Rolls (cropped).JPG", "Mk2010", "CC BY-SA 3.0", "", "b/b2"],
  "n-spaghetti-and-meatballs-recipe": ["Spaghetti and meatballs 1.jpg", "jeffreyw", "CC BY 2.0", "", "7/7c"],
  "n-moms-chicken-fettuccine-alfredo": ["Fettuccine Alfredo Chicken.jpg", "Akshat S. Chaturvedi", "CC BY-SA 4.0", "", "f/fe"],
  "n-penne-alla-vodka-recipe": ["PenneAllaVodka.jpg", "Joseph O'Connell", "CC BY-SA 2.0", "", "8/82"],
  "n-shrimp-scampi-pasta": ["Shrimp Scampi Linguine (18893300233).jpg", "Prayitno", "CC BY 2.0", "", "d/db"],
  "s-spaghetti-alla-carbonara": ["Spaghetti alla Carbonara (Madrid).JPG", "Tamorlan", "CC BY-SA 3.0", "", "2/2d"],
  "n-bolognese-sauce-recipe": ["Tagliatelle ragù bolognese 01.jpg", "wordridden", "CC BY 2.0", "", "c/cc"],
  "n-chicken-pesto-pasta": ["Chicken Pesto Pasta.jpg", "Kunokuno", "CC BY-SA 4.0", "", "e/e1"],
  "F-pasta-puttanesca": ["Pasta Puttanesca.jpg", "Popo le Chien", "CC BY-SA 4.0", "", "a/ac"],
  "n-creamy-mac-and-cheese-recipe": ["Flickr stuart spivack 173603796--Macaroni and cheese.jpg", "Stuart Spivack", "CC BY-SA 2.0", "", "9/9b"],
  "n-pasta-primavera-recipe": ["Pasta primavera (1) (cropped).jpg", "Stacy Spensley", "CC BY 2.0", "", "4/49"],
  "s-king-ranch-casserole": ["King Ranch chicken casserole.jpg", "Michael Coté", "CC BY 2.0", "", "3/3e"],
  "s-tater-tot-casserole-recipe": ["Tater Tot Hot Dish 2008 Winter Carnival (cropped).JPG", "SEWilco", "CC BY-SA 3.0", "", "6/62"],
  "s-ultra-cheesy-hash-brown-casserole": ["Funeralpotatoesdish.JPG", "GreenGlass1972", "Public domain", "", "5/52"],
  "n-baked-ziti": ["BakedZiti 2025-12-04.jpg", "SpencerWMartin", "CC0", "", "8/82"],
  "n-au-gratin-potatoes": ["Potato gratin on stove.jpg", "Dreamyshade", "CC BY-SA 3.0", "", "8/8d"],
  "n-stuffed-shells-recipe": ["Stuffed shells 002.jpg", "Adam S. Keck", "CC BY 4.0", "", "3/33"],
  "F-ratatouille": ["Ratatouille 001.jpg", "Arnaud 25", "CC BY-SA 4.0", "", "1/15"],
  "s-southern-chicken-and-cornbread-dressing": ["No Fuss Cornbread Dressing - 50495415866.jpg", "Alabama Extension", "CC0", "", "6/6b"],
  "n-stuffing-recipe": ["Stuffing for Thanksgiving Dinner.jpg", "Dorevabelfiore", "CC BY-SA 4.0", "", "b/b4"],
  "s-southern-fried-chicken": ["Fried chicken, fried okra and mac & cheese from Mary Mac's Tea Room in Atlanta.jpg", "Gatorfan252525", "CC BY-SA 4.0", "", "8/80"],
  "s-chicken-fried-steak-with-southern-style": ["Flickr wordridden 3397801155--Chicken fried steak.jpg", "Jessica", "CC BY 2.0", "", "f/fa"],
  "n-pot-roast": ["American pot roast and parsley potatoes.jpg", "Mark Miller", "CC BY-SA 4.0", "", "5/5a"],
  "n-prime-rib-recipe": ["Prime rib and baked potato - Massachusetts.jpg", "Daderot", "CC0", "", "5/53"],
  "n-salisbury-steak": ["Salisbury steak with mushrooms and mashed potatoes.jpg", "Robert Loescher", "CC BY-SA 4.0", "", "3/38"],
  "n-fall-off-the-bone-ribs-recipe": ["Pork-ribs 01.jpg", "Pannet", "CC BY 4.0", "", "9/9d"],
  "s-crawfish-etouffee": ["Crawfish etouffee.jpg", "jeffreyw", "CC BY 2.0", "", "1/1b"],
  "s-gulf-coast-shrimp-and-grits-recipe": ["Shrimp and grits at the Green Goddess.jpg", "Jason Riedy", "CC BY 2.0", "", "5/5c"],
  "s-southern-fried-catfish": ["Mississippi Fried Catfish.jpg", "Tallahatchie", "CC BY-SA 4.0", "", "b/b7"],
  "s-shortcut-chicken-and-dumplings": ["Mmm... chicken dumplings (7867591472).jpg", "jeffreyw", "CC BY 2.0", "", "6/69"],
  "n-chicken-marsala-recipe": ["Flickr preppybyday 4843102799--Chicken marsala.jpg", "Evan Joshua Swigart (TheCulinaryGeek)", "CC BY 2.0", "", "1/14"],
  "n-chicken-piccata-recipe": ["Chicken Piccata - 52061775955.png", "MattCC716", "CC BY-SA 2.0", "", "2/22"],
  "F-chicken-cacciatore": ["Chicken cacciatore (cropped).jpg", "Evan Joshua Swigart (TheCulinaryGeek)", "CC BY 2.0", "", "8/82"],
  "F-coq-au-vin": ["Coq au vin with potatoes.jpg", "Will Clayton", "CC BY 2.0", "", "3/35"],
  "n-kung-pao-chicken": ["Kung Pao Chicken at Yujiayan Restaurant (20230510123120).jpg", "N509FZ", "CC BY-SA 4.0", "", "8/8e"],
  "n-general-tsos-chicken": ["Flickr preppybyday 4665999863--General Tso's Chicken.jpg", "Evan Joshua Swigart (TheCulinaryGeek)", "CC BY 2.0", "", "c/ca"],
  "n-sweet-and-sour-chicken-recipe": ["Sweet and Sour Chicken (28825811693).jpg", "vagueonthehow", "CC BY 2.0", "", "4/4e"],
  "n-mongolian-beef": ["Mongolian beef from Hunan Cafe, Burke, Virginia.jpg", "Ser Amantio di Nicolao", "CC BY-SA 4.0", "", "e/e2"],
  "n-easy-teriyaki-chicken": ["Chicken teriyaki.jpg", "Blue Lotus", "CC BY 2.0", "", "c/c3"],
  "n-swedish-meatballs-recipe": ["Swedish Meatballs from an IKEA in Canada.jpg", "Gogerr", "CC BY-SA 4.0", "", "d/dd"],
  "n-pork-schnitzel-recipe": ["The pork schnitzel at the Figlmuller restaurant in Vienna, Austria.jpg", "TravelPhotosNL", "CC BY-SA 4.0", "", "8/82"],
  "F-chicken-adobo": ["Chicken adobo.jpg", "dbgg1979", "CC BY 2.0", "", "3/38"],
  "F-chicken-katsu": ["Chicken Cutlet 001.jpg", "Ocdp", "CC0", "", "d/d1"],
  "n-shrimp-boil-recipe": ["Shrimp Boil.jpg", "A13ean", "CC BY-SA 3.0", "", "7/71"],
  "n-crab-cakes-recipe": ["Crab cakes (4817381966).jpg", "pelican", "CC BY-SA 2.0", "", "6/63"],
  "n-pan-seared-salmon-with-lemon-butter": ["Salmon, pan-seared and glazed, with Brussels sprouts and root vegetables - Massachusetts.jpg", "Daderot", "CC0", "", "7/7c"],
  "n-baked-ham": ["Polish ham. Baked with vodka (Poznan).JPG", "MOs810", "CC BY-SA 4.0", "", "3/39"],
  "n-garlic-herb-crusted-lamb-chops-recipe": ["Liat Portal for Foodie Disorder - Homemade Lamb Chops with Rice and Grilled Vegetables.jpg", "HaJunkiyada", "CC BY-SA 4.0", "", "c/c5"],
  "n-juicy-roast-chicken-recipe": ["Roasted Chicken with Potato.jpg", "Onny Nagathan", "CC BY-SA 4.0", "", "1/1d"],
  "n-authentic-carne-asada": ["Carne Asada - Taqueria La Hacienda - December 2022 - Sarah Stierch 02.jpg", "Missvain", "CC BY 4.0", "", "5/5b"],
  "n-chicken-fajitas-recipe": ["Chicken fajitas - La Hacienda - Sarah Stierch.jpg", "Missvain", "CC BY 4.0", "", "9/9f"],
  "F-thai-basil-chicken": ["Kao Rad Pad Kra-pao with chicken and fried egg - Unithai 2025-07-30.jpg", "Andy Li", "CC0", "", "f/fc"],
  "F-braised-lamb-shank-recipe": ["Lamb shank at the Dirran Pub Hotel, Dirranbandi, Queensland, 2021.jpg", "Kgbo", "CC BY-SA 4.0", "", "4/41"],
  "n-biscotti-recipe": ["Biscotti tipo cantuccini di prato.jpg", "Anna.Massini", "CC BY 4.0", "", "7/74"],
  "n-fudgy-brownie-recipe": ["Brownie IMG 001.jpg", "Phadke09", "CC BY-SA 4.0", "", "7/7e"],
  "n-rice-krispie-treats-recipe": ["2020-07-22 13 20 45 An unwrapped Kellogg's Original Rice Krispies Treats in the Dulles section of Sterling, Loudoun County, Virginia.jpg", "Famartin", "CC BY-SA 4.0", "", "c/c1"],
  "n-rugelach-cookies": ["Rugelach.jpg", "Douglas W. Jones", "Public domain", "", "e/e9"],
  "n-raspberry-macarons-recipe-video-tutorial": ["Macarons Raspberry.jpg", "pixel2013", "CC0", "", "c/c9"],
  "F-coconut-macaroons": ["Coconut macaroons (2309465960).jpg", "istolethetv", "CC BY 2.0", "", "e/e0"],
  "s-mamas-red-velvet-cake": ["Red velvet cake (16548951394).jpg", "anjali-photography from amsterdam, netherlands", "CC BY 2.0", "", "5/58"],
  "s-classic-german-chocolate-cake-with": ["German Chocolate Cake, April 2008.jpg", "Kimberly Vardeman", "CC BY 2.0", "", "5/57"],
  "s-mardi-gras-king-cake-with-pecan-praline": ["Manny Randazzo King Cake.jpg", "Office of David Schweikert, US Congress", "Public domain", "", "3/33"],
  "n-cheesecake-recipe": ["Baked cheesecake with raspberries and blueberries.jpg", "zingyyellow", "CC BY 2.0", "", "e/ea"],
  "n-chocolate-lava-cakes": ["Coulant with chocolate.JPG", "Kippelboy", "CC BY-SA 3.0", "", "a/a4"],
  "n-crepe-cake-recipe": ["Mille crêpe.jpg", "Laitr Keiows", "CC BY-SA 3.0", "", "b/b1"],
  "n-raspberry-swiss-roll-cake": ["-2016-04-07 Homemade strawberry swiss roll, Triningham.JPG", "Kolforn", "CC BY-SA 4.0", "Shown: a strawberry Swiss roll", "b/b0"],
  "n-chocolate-cake": ["Chocolate layer cake slice with ice cream.jpg", "Wiki.cullin", "CC0", "", "2/27"],
  "s-homemade-coconut-sheet-cake-with": ["A slice of coconut cake.jpg", "Toby Oxborrow", "CC BY-SA 2.0", "", "f/fe"],
  "s-southern-caramel-cake": ["Caramel Cake.jpg", "Goose Green Photography", "CC BY 4.0", "", "f/f6"],
  "n-classic-cherry-pie-recipe": ["Cherry pie with lattice, February 2008.jpg", "Benny Mazur", "CC BY 2.0", "", "4/49"],
  "n-blueberry-pie-recipe": ["Blueberry pie.jpg", "Kate Bolin", "CC BY 2.0", "", "2/2b"],
  "n-dutch-apple-pie": ["Dutch Apple Pie.jpg", "Daan0416", "CC BY-SA 4.0", "", "b/be"],
  "s-southern-sweet-potato-pie": ["Sweet potato pie.jpg", "F_A", "CC BY 2.0", "", "8/82"],
  "s-old-fashioned-buttermilk-chess-pie": ["Buttermilk Chess Pie, August 2009.jpg", "Kimberly Vardeman", "CC BY 2.0", "", "c/c2"],
  "s-easy-triple-layer-banana-cream-pie": ["Mission Pie banana cream.jpg", "Dale Cruse", "CC BY 2.0", "", "e/e2"],
  "n-quiche-lorraine": ["Quiche lorraine 04.jpg", "Arnaud 25", "CC0", "", "5/5e"],
  "n-fruit-tart-recipe": ["Fruit tart 2013-09-17 19-45.jpg", "Rdmsf", "CC BY-SA 3.0", "", "4/4b"],
  "s-classic-southern-tomato-pie": ["Tomato pie slice.jpg", "John Fladd", "CC BY-SA 2.0", "", "3/39"],
  "n-apple-turnovers": ["Vegan Apple Turnovers (5513646031).jpg", "Veganbaking.net", "CC BY-SA 2.0", "", "4/48"],
  "n-apple-galette": ["Apple galette (3926990412).jpg", "Karen and Brad Emerson", "CC BY 2.0", "", "7/70"],
  "n-quick-creme-brulee-recipe": ["Creme Brulee.jpeg", "Lopside", "CC BY-SA 3.0", "", "5/5e"],
  "n-baklava-recipe": ["Baklava - Turkish special, 80-ply.JPEG", "Kultigin", "Public domain", "", "8/8f"],
  "n-flan-recipe": ["Homemade Flan.jpg", "Cary Bass", "CC BY-SA 2.5", "", "4/43"],
  "n-churros-recipe": ["Churros 001.jpg", "Ocdp", "CC0", "", "9/94"],
  "n-classic-eclair-recipe-video": ["Eclair Chocolat LMDC 2.png", "LMDCWIKI", "CC BY-SA 3.0", "", "0/0c"],
  "n-cream-puffs-recipe": ["Cream puffs.jpg", "Fumikas Sagisavas", "CC0", "", "5/57"],
  "n-banana-pudding": ["Classic Banana Pudding - 50595000172.jpg", "Alabama Extension", "CC0", "", "a/ac"],
  "F-peach-cobbler": ["Peach Cobbler 2.jpg", "Lisafern", "CC0", "", "3/33"],
  "n-zeppole-recipe": ["CookedZeppole.jpg", "Basilesm04", "CC BY-SA 4.0", "", "3/3b"],
  "s-southern-pralines": ["Sweet Julep's pralines on a cutting board.jpg", "gren", "Public domain", "", "6/67"],
  "n-chocolate-souffle-recipe": ["Chocolate souffle.jpg", "stu_spivack", "CC BY-SA 2.0", "", "b/b3"],
  "n-eton-mess": ["Eton Mess.jpeg", "Jennifer Lyons", "CC BY-SA 3.0", "", "7/78"],
  "n-fudge-recipe": ["Mackinac Fudge - Mackinac Island Fudge - Mackinacisland Fudge + Marble Slab Creamery.jpg", "Mary McGuire | Mackinac Design", "CC BY 2.0", "", "f/f4"],
  "n-affogato-recipe": ["Affogato.JPG", "VR38DETT", "Public domain", "", "1/19"],
  "n-french-toast-recipe": ["French toast 001.jpg", "Ocdp", "CC0", "", "3/35"],
  "n-fluffy-waffle-recipe": ["Waffle with strawberries and confectioner's sugar.jpg", "Ralph Daily", "CC BY 2.0", "", "c/cf"],
  "n-easy-crepe-recipe": ["Crepes dsc07085.jpg", "David Monniaux", "CC BY-SA 3.0", "", "0/09"],
  "n-dutch-baby-german-pancakes": ["2-22-2025 Dutch baby pancake (7 of 12).jpg", "Wheeler Cowperthwaite", "CC BY 2.0", "", "3/39"],
  "n-biscuits-and-gravy-recipe": ["Biscuits-and-gravy.jpg", "Kaszeta", "Public domain", "", "6/6b"],
  "n-perfect-omelette-recipe": ["FoodOmelete.jpg", "Renee Comet", "Public domain", "", "b/b1"],
  "n-sour-cream-blueberry-pancakes-recipe": ["Blueberry Pancakes.jpg", "Danny William Wilson", "CC BY-SA 4.0", "", "5/53"],
  "F-huevos-rancheros-skillet-eggs": ["Huevos Rancheros (11494813583).jpg", "Luca Nebuloni", "CC BY 2.0", "", "6/66"],
  "F-spanish-potato-tortilla-tortilla-de-patatas": ["Tortilla de patata - San Sebastián.jpg", "Kent Wang", "CC BY-SA 2.0", "", "4/49"],
  "n-mozzarella-cheese-sticks-recipe": ["Mozzarella Sticks at Mobtown Ballroom.jpg", "Sdkb", "CC BY-SA 4.0", "", "a/a2"],
  "n-best-guacamole-recipe": ["Guacamole IMGP1271.jpg", "Nikodem Nijaki", "CC BY-SA 3.0", "", "6/64"],
  "n-pico-de-gallo": ["Mmm... Pico de Gallo (5923456035).jpg", "jeffreyw", "CC BY 2.0", "", "3/33"],
  "n-classic-bruschetta-recipe": ["Bruschetta at The Bar at MacArthur Place - Sarah Stierch.jpg", "Missvain", "CC BY 4.0", "", "8/81"],
  "n-shrimp-cocktail": ["Shrimp Cocktail at Sonoma Grille - Sarah Stierch.jpg", "Missvain", "CC BY 4.0", "", "d/d4"],
  "n-buffalo-wings-recipe": ["Buffalo - Wings at Airport Anchor Bar.jpg", "Andrew Nash Vienna", "CC BY-SA 2.0", "", "d/dd"],
  "n-coconut-shrimp-easy-dipping-sauce": ["Coconut shrimp.jpg", "Elsie Hui", "CC BY 2.0", "", "7/71"],
  "n-caprese-salad-recipe": ["Caprese salad in homemade.jpg", "spiralmushroom", "CC BY 2.0", "", "5/5a"],
  "n-caesar-salad-recipe": ["Caesar Salad from Tony Roma Restaurant- March 2024 02.jpg", "Banej", "CC BY-SA 4.0", "", "b/b4"],
  "n-cobb-salad": ["Cobb salad, 15 October 2010.jpg", "Jodimichelle", "CC BY-SA 2.0", "", "3/38"],
  "n-greek-salad": ["Greek salad and Tzatziki.jpg", "Paasikivi", "CC BY-SA 4.0", "", "1/1b"],
  "n-coleslaw-recipe": ["Coleslaw at Charlies.jpg", "Stanistani", "CC BY-SA 3.0", "", "3/3c"],
  "n-classic-potato-salad": ["Potato salad 001.jpg", "Ocdp", "CC0", "", "d/d1"],
  "n-macaroni-salad-recipe": ["Grandma's Macaroni Salad - 50594162638.jpg", "Alabama Extension", "CC0", "", "1/15"],
  "s-fried-green-tomatoes": ["Fried Green Tomatoes with ranch dressing.jpg", "City Foodsters", "CC BY 2.0", "", "5/58"],
  "s-classic-iron-skillet-fried-okra": ["Fried okra.jpg", "Lahti213", "CC BY-SA 4.0", "", "d/d1"],
  "s-southern-collard-greens-with-ham-hocks": ["Collard greens on a stovetop.jpg", "Nolabob", "CC BY-SA 4.0", "", "9/90"],
  "F-nachos-recipe": ["Nachos-cheese.jpg", "chee.hong", "CC BY 2.0", "", "8/87"],
  "F-muhammara-dip": ["Muhammara.jpg", "Bazel", "Public domain", "", "4/46"],
  "F-chicken-satay": ["Chicken Satay - Little Thai 2024-09-26.jpg", "Andy Li", "CC0", "", "0/0c"],
  "F-lemony-tabouli-aka-tabbouleh": ["Flickr - cyclonebill - Tabbouleh.jpg", "cyclonebill", "CC BY-SA 2.0", "", "b/ba"],
  "F-waldorf-salad": ["Waldorfsalat.jpg", "Nillerdk", "CC BY 3.0", "", "3/39"],
  "n-crisp-onion-rings-recipe": ["Beer Battered Onion Rings - RV90 - 20241107-133409.jpg", "RegionVisitor90", "CC0", "", "7/76"],
  "F-eggplant-caponata": ["Sicilian caponata.jpg", "Massimoweb", "CC BY-SA 3.0", "", "2/2f"],
  "n-mexican-street-corn-elote": ["Three Sticks Wines - April 2019 - Stierch 15.jpg", "Missvain", "CC BY 4.0", "", "4/4b"]
};
for (const [k, [f, by, l, note, d]] of Object.entries(NEWERPH)) {
  P[k] = [f, by, l, note];
  FOLDER[k] = d.slice(-2);
}

/* Put it all together. */
for (const [id, s, slug, t, co] of SRC) {
  const r = R.find(x => x.id === id);
  Object.assign(r, { url: atSite(s, slug), by: SITE[s][0], home: SITE[s][1] }, t && { t }, co && { w: co, cs: [co] });
  delete r.d;
}
R.push(
  ...NEWER.map(([s, slug, f, t, co, m]) => ({
    id: s + '-' + slug.split('/').pop(),
    f,
    t,
    w: co,
    cs: co ? [co] : [],
    m: [...new Set([...m.split(','), ...(['casseroles', 'rice', 'wraps', 'pies', 'apps'].includes(f) ? ['potluck'] : []), ...(['cookies', 'dumplings'].includes(f) ? ['kids'] : [])])],
    by: SITE[s][0],
    home: SITE[s][1],
    url: atSite(s, slug),
    p: s + '-' + slug.split('/').pop(),
    x: 1
  }))
);
{
  const ok = Object.keys(OKSITES).map(s => SITE[s][1]);
  R.splice(0, R.length, ...R.filter(r => !GONE.has(r.id) && P[r.p]));
  /* Sites that don’t clearly welcome links: the dish stays as our own recipe, with no link. */
  R.forEach(r => {
    if (CREDIT.has(r.id)) return;
    delete r.who;
    delete r.prof;
    delete r.rv;
    delete r.pop;
    if (!r.url || ok.some(u => r.url.startsWith(u))) return;
    for (const k of ['url', 'by', 'home', 'd']) delete r[k];
  });
}

/* A dish can fit more than one section, like a lasagna that’s a casserole and a main. “f” is its first home and “also” has the rest. */
R.forEach(r => {
  const n = r.t.toLowerCase(),
    dinner = r.m.includes('dinner'),
    a = [
      r.m.includes('dessert') && 'sweets',
      r.m.includes('appetizers') && 'apps',
      dinner && !['apps', 'bread', 'sweets', 'cakes', 'cookies'].includes(r.f) && 'dinners',
      dinner && ['dinners', 'casseroles', 'rice', 'dumplings'].includes(r.f) && 'mains',
      /taco|gyro|sandwich|burger|slider|po’ boy|muffin$|pupusas|shawarma|calzone|burrito|wrap|roll[s]?\b(?!.*(dinner|cinnamon))|samosa|piroshki|hand pies|turnovers/.test(n) && !/cinnamon rolls|dinner rolls|cabbage|swiss roll|lobster bisque/.test(n) && 'wraps',
      /bake|lasagna|pastitsio|pot pie|cottage pie|shepherd|fish pie|stuffing|dressing|moussaka|parmesan|enchiladas/.test(n) && dinner && !/baked (ham|barramundi|potato|apples)|soup/.test(n) && 'casseroles',
      /rice|biryani|risotto|paella|jambalaya|sushi|poke|bibimbap|rice bowls/.test(n) && !/pudding|treats|paper|sticky rice|kheer/.test(n) && 'rice',
      /chili\b|stew|curry|gumbo|chowder|birria|stroganoff|tagine|korma|goulash/.test(n) && dinner && 'soups',
      /biscuit|scone|muffins|pancake|french toast|waffle|crepes|donuts|danish|bagel/.test(n) && r.m.includes('breakfast') && 'bread'
    ].filter(k => k && k !== r.f);
  if (a.length) r.also = [...new Set(a)];
});
const inFood = (r, k) => r.f === k || !!r.also?.includes(k);
