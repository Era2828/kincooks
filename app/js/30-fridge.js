/* ============================================================================
   KINCOOKS  |  WHAT’S IN MY FRIDGE?
   Tick what you have, and see what you can cook with it.
   ============================================================================
   In this file:
     SHELF    The ingredients to pick from, by shelf. “a=b,c” means b and c are other names for a.
     IS       A cheddar is a cheese, and so on.
     SWAP     What can stand in for what. The page says so when it uses one.
     SMALL    Things most kitchens have or can skip. They never stop a dish from showing up.
     USUAL    What usually goes in each of our recipes. “a/b” means either one. “!” means it’s the star.
     fr       What’s in your fridge, saved on this device and in your account.
     frWords  Finds known ingredients in anything typed.
     frRows   Works out what you can make, and keeps to your dietary needs (see 30a-diets.js).
     frTen    Picks 10 ideas from different cultures.
     frOut    Draws the answers.
     V.fridge The page.
   ============================================================================ */

/* Ingredients to pick from. */
const SHELF = [
  [
    'Meat, fish and tofu',
    'lobster|chicken=chicken breast,chicken breasts,chicken thigh,chicken thighs,rotisserie chicken,drumsticks,chicken legs|chicken wings=wings|ground chicken|ground beef=mince,beef mince,minced beef,hamburger meat,hamburger|beef=steak,stew meat,chuck roast,sirloin,flank steak,brisket|short ribs|pork=pork chop,pork chops,pork shoulder,pork loin,pork belly|ground pork=pork mince,minced pork|sausage=sausages,italian sausage,kielbasa,hot dogs|chorizo|bacon|ham|turkey=leftover turkey,turkey breast|ground turkey|lamb=lamb chops,lamb leg|ground lamb=lamb mince,minced lamb|shrimp=prawns,prawn|fish=cod,tilapia,haddock,white fish,barramundi,catfish,halibut|salmon|smoked salmon=lox|tuna=canned tuna,tinned tuna|crab=crabmeat|oysters=oyster|mussels|clams|tofu'
  ],
  [
    'Eggs and dairy',
    'eggs=egg|milk|butter=margarine|cheese=american cheese,monterey jack,pepper jack,swiss cheese,gruyere,colby|cheddar|mozzarella|parmesan=parmigiano|feta|ricotta|cottage cheese|cream cheese|brie=camembert|goat cheese=chèvre,chevre|blue cheese=gorgonzola,roquefort,stilton|havarti|jarlsberg|gouda=smoked gouda|halloumi|burrata|cream=heavy cream,whipping cream,half and half,double cream|sour cream=creme fraiche|yogurt=greek yogurt,yoghurt|buttermilk|condensed milk=sweetened condensed milk|evaporated milk|mascarpone|paneer|farmer’s cheese=farmers cheese,quark'
  ],
  [
    'Vegetables and herbs',
    'onion=onions,red onion|garlic|ginger|potato=potatoes|sweet potato=sweet potatoes,yam,yams|carrot=carrots|celery|tomato=tomatoes,cherry tomatoes,canned tomatoes,tinned tomatoes,tomato sauce,tomato paste,passata,marinara,salsa|bell pepper=bell peppers,capsicum,red pepper,green pepper,sweet pepper|chili=chilies,chile,chiles,chilli,hot pepper|jalapeños=jalapeno,jalapenos|poblano peppers=poblano,poblanos,green chiles|spinach|kale|collard greens=collards,greens|cabbage=napa cabbage,coleslaw mix|bok choy=pak choi|lettuce=romaine,salad greens,salad mix|broccoli|cauliflower|mushrooms=mushroom|zucchini=courgette,courgettes,zucchinis|eggplant=aubergine,eggplants|corn=sweetcorn,sweet corn|peas=frozen peas|green beans=string beans|pumpkin=butternut squash,squash,pumpkin puree|cucumber=cucumbers|avocado=avocados,guacamole|scallions=scallion,green onion,green onions,spring onions,chives|leek=leeks|beet=beets,beetroot|asparagus|fennel|radish=radishes|bean sprouts|plantain=plantains|herbs=parsley,cilantro,coriander,basil,mint,dill|kimchi|sauerkraut|pickles=pickle,gherkins|olives|tomatillos=tomatillo|artichokes=artichoke hearts'
  ],
  [
    'Fruit',
    'apple=apples|banana=bananas|lemon=lemons,lemon juice|lime=limes,lime juice|orange=oranges|strawberries=strawberry|blueberries=blueberry|raspberries=raspberry|blackberries=blackberry|berries=mixed berries,frozen berries|cranberries=cranberry|cherries=cherry|peach=peaches,nectarines|pineapple|mango=mangoes,mangos|pear=pears|plums=plum|rhubarb|figs=fig|raisins=sultanas,currants|dates=date'
  ],
  [
    'Pantry',
    'fig jam=fig preserves,fig spread|hot pepper jelly=pepper jelly,red pepper jelly,jalapeño jelly|pizza dough|rice=cooked rice,leftover rice,white rice,brown rice,basmati|pasta=spaghetti,macaroni,penne,lasagna noodles,lasagna sheets,linguine,fettuccine|egg noodles=noodles,ramen noodles,ramen|rice noodles=rice vermicelli|gnocchi|bread=toast,sandwich bread,baguette,rolls,buns|tortillas=tortilla,wraps|pita=pita bread,flatbread|english muffins=english muffin|breadcrumbs=panko,bread crumbs|black beans|kidney beans=red beans,pinto beans|white beans=cannellini beans,navy beans|refried beans|chickpeas=garbanzo beans,garbanzos|lentils|black-eyed peas=black eyed peas|oats=oatmeal,rolled oats|cornmeal=polenta,corn flour|masa harina=masa|couscous|yeast|broth=stock,chicken stock,bouillon,chicken broth|coconut milk|coconut=shredded coconut,desiccated coconut,coconut flakes|peanut butter|peanuts=peanut|almonds=almond|walnuts=walnut|pecans=pecan|pistachios=pistachio|cashews=cashew|chocolate=chocolate chips,dark chocolate|cocoa=cocoa powder|honey|maple syrup|jam=jelly,preserves|coffee=espresso|soy sauce|fish sauce|curry paste|tahini|mayonnaise=mayo|hot sauce=sriracha,buffalo sauce|chia seeds=chia|pie crust=shortcrust pastry,empanada dough|puff pastry|phyllo=filo|dumpling wrappers=wonton wrappers,gyoza wrappers|rice paper=rice paper wrappers|graham crackers|almond flour=ground almonds|semolina|cornstarch=corn starch,cornflour|molasses|gelatin=gelatine|dried chiles=ancho,guajillo|corn husks|dried apricots|prunes|glass noodles=mung bean noodles|sourdough starter|ladyfingers'
  ]
].map(([n, l]) => [
  n,
  l.split('|').map(x => {
    const [a, b = ''] = x.split('=');
    return { n: a, also: b.split(',').filter(Boolean) };
  })
]);

/* The left one counts as the right one. */
const IS = {
  havarti: 'cheese',
  jarlsberg: 'cheese',
  gouda: 'cheese',
  cheddar: 'cheese',
  mozzarella: 'cheese',
  parmesan: '',
  strawberries: 'berries',
  blueberries: 'berries',
  raspberries: 'berries',
  blackberries: 'berries',
  jalapeños: 'chili',
  'poblano peppers': 'chili',
  chorizo: 'sausage',
  salmon: 'fish',
  'chicken wings': 'chicken',
  'short ribs': 'beef',
  'refried beans': 'beans',
  'black beans': 'beans',
  'kidney beans': 'beans',
  'white beans': 'beans',
  raisins: 'dried fruit'
};

/* What can stand in for what: [what you have, what the recipe wants]. */
const SWAP = [
  ['turkey', 'chicken'],
  ['ground turkey', 'ground beef'],
  ['ground turkey', 'ground pork'],
  ['ground turkey', 'ground chicken'],
  ['ground beef', 'ground pork'],
  ['ground beef', 'ground lamb'],
  ['ground pork', 'ground beef'],
  ['yogurt', 'sour cream'],
  ['sour cream', 'yogurt'],
  ['yogurt', 'buttermilk'],
  ['cottage cheese', 'ricotta'],
  ['ricotta', 'farmer’s cheese'],
  ['kale', 'spinach'],
  ['spinach', 'kale'],
  ['collard greens', 'kale'],
  ['cabbage', 'bok choy'],
  ['egg noodles', 'pasta'],
  ['pasta', 'egg noodles'],
  ['pita', 'tortillas'],
  ['black beans', 'kidney beans'],
  ['kidney beans', 'black beans'],
  ['kidney beans', 'white beans'],
  ['white beans', 'kidney beans'],
  ['chickpeas', 'white beans'],
  ['cream cheese', 'mascarpone'],
  ['mozzarella', 'cheese'],
  ['cheese', 'mozzarella'],
  ['cheddar', 'mozzarella'],
  ['pecans', 'walnuts'],
  ['walnuts', 'pecans'],
  ['sweet potato', 'pumpkin'],
  ['pumpkin', 'sweet potato'],
  ['lime', 'lemon'],
  ['lemon', 'lime'],
  ['bacon', 'ham'],
  ['ham', 'bacon'],
  ['bread', 'breadcrumbs'],
  ['salmon', 'smoked salmon']
];

/* Most kitchens have these, or can skip them. */
const SMALL = new Set([
  'onion',
  'garlic',
  'ginger',
  'herbs',
  'lemon',
  'lime',
  'broth',
  'soy sauce',
  'fish sauce',
  'scallions',
  'chili',
  'cornstarch',
  'hot sauce',
  'shallot',
  'celery',
  'olives'
]);

/* What usually goes in each recipe. Flour, sugar, salt, oil, spices, vanilla, vinegar and baking powder aren’t listed. */
const USUAL = Object.fromEntries(
  `Easy soda bread|buttermilk
Irish soda bread|buttermilk,butter
East African chapati|butter
Flour tortillas|butter
Flatbreads of the world|yogurt
Pan de muerto|eggs,butter,milk,yeast,orange
Croissants|butter,milk,yeast
JB’s banana bread|banana,eggs,butter
Cheese, herb and garlic quick bread|cheese,milk,eggs,herbs,garlic
Cinnamon apple bread|apple,eggs,milk,butter
Pide|yeast,cheese,eggs
No-knead crusty bread|yeast
Cornbread muffins|cornmeal,eggs,milk,butter
Garlic bread|bread,butter,garlic,herbs
Cheese and garlic pull-apart bread|bread,cheese,butter,garlic
Easy soft flatbread|milk,butter
Aloo paratha|potato,herbs,chili
Cinnamon rolls|yeast,milk,butter,eggs
Soft dinner rolls|yeast,milk,butter,eggs
Focaccia|yeast,herbs
Man’oushe with za’atar|yeast
Sourdough bread|sourdough starter
Classic cornbread|cornmeal,eggs,milk/buttermilk,butter
Jalapeño cheddar sourdough|sourdough starter,cheese,chili
Double spice pumpkin bread|pumpkin,eggs
Injera|teff flour
Paska Easter bread|yeast,eggs,milk,butter,raisins
Naan|yogurt,yeast,butter
Lemonade scones|lemonade,cream
Banana bread|banana,eggs,butter
Stovetop rice pudding|rice,milk
No-bake coconut sweets|coconut,condensed milk
Rice kheer|rice,milk,pistachios/almonds
Risalamande|rice,milk,cream,almonds,cherries
Fırın sütlaç|rice,milk,eggs
Arroz con leche|rice,milk,condensed milk
Coconut ladoo|coconut,condensed milk
Lemon delicious pudding|lemon!,eggs,milk,butter
Chocolate pudding pots|chocolate,milk/cream,eggs
Black sticky rice pudding|black rice,coconut milk
Bread pudding|bread,eggs,milk,butter,raisins
Creamy cinnamon rice pudding|rice,milk
Self-saucing butterscotch pudding|butter,milk,eggs
Sticky date pudding|dates,eggs,butter,cream
Chocolate self-saucing pudding|cocoa,milk,butter,eggs
Chocolate mousse|chocolate,eggs,cream
Strawberries and cream chia pudding|chia seeds,strawberries,milk/coconut milk
Mocha chia pudding|chia seeds,coffee,cocoa,milk/coconut milk
Vegan rice pudding|rice,coconut milk
Vegan tiramisu pudding cups|coffee,coconut milk/tofu,cookies
Peanut butter banana pudding|banana,peanut butter,milk
Overnight chocolate chia pudding|chia seeds,cocoa,milk/coconut milk
Cardamom panna cotta|cream,gelatin
Chia pudding with yogurt|chia seeds,yogurt,milk
Baked apples|apple,butter,oats/walnuts/pecans
Zesty lemon bars|lemon!,eggs,butter
Strawberry cobbler|strawberries,butter,milk
Blueberry cobbler|blueberries,butter,milk
Strawberry tiramisu|strawberries,mascarpone,cream,ladyfingers
Tiramisù|mascarpone,eggs,coffee,ladyfingers
Cherry clafoutis|cherries,eggs,milk
Apple crisp|apple,oats,butter
Pavlova|eggs,cream,berries
Mixed berry crisp|berries,oats,butter
Homemade ice cream|cream,milk,eggs
Peach crisp|peach,oats,butter
Strawberry rhubarb crisp|strawberries,rhubarb,oats,butter
Puff puff|yeast
Mandazi|coconut milk,eggs,yeast
Malva pudding|jam,eggs,milk,butter,cream
Koeksisters|butter,eggs/milk,lemon
Umm Ali|puff pastry,milk,cream,pistachios/almonds,raisins
Syrniki cheese pancakes|farmer’s cheese/ricotta/cottage cheese,eggs
Classic pavlova|eggs,cream,berries
Pikelets|eggs,milk
Pavlova bombs|eggs,cream,berries
Dumplings, three fillings|dumpling wrappers,tofu,potato,cabbage,cheese
Family jiaozi|ground pork,cabbage,scallions,ginger
Momo|ground chicken/ground pork/cabbage,onion,ginger
Pierogi with potato and cheese|potato,farmer’s cheese/cheese,eggs,onion
Pelmeni and more dumplings|ground beef/ground pork,onion,eggs
Pierogi for the freezer|potato,cheese,sour cream,eggs
Vegetable potstickers|dumpling wrappers,cabbage,carrot,mushrooms
Malfatti, spinach ricotta dumplings|ricotta,spinach,parmesan,eggs
Siu mai|dumpling wrappers,ground pork,shrimp,mushrooms
Pork potstickers|dumpling wrappers,ground pork,cabbage
Gyoza|dumpling wrappers,ground pork,cabbage
Spicy wontons in chilli sauce|dumpling wrappers,ground pork,chili
Ricotta gnocchi with mushroom sauce|ricotta,mushrooms,parmesan,eggs,cream
Pork and dill dumplings|dumpling wrappers,ground pork,herbs
Chicken dumplings|dumpling wrappers,ground chicken,cabbage
Pork and chive dumplings|dumpling wrappers,ground pork,scallions
Beef dumplings|dumpling wrappers,ground beef,onion
Steamed crystal dumplings|cornstarch,shrimp/mushrooms,carrot
Soup dumplings (xiaolongbao)|ground pork,gelatin,ginger,broth
Har gow shrimp dumplings|shrimp,cornstarch,bamboo shoots
Ham sui gok|glutinous rice flour,ground pork,mushrooms
Sichuan spicy wontons|dumpling wrappers,ground pork,chili
Pan-fried wontons|dumpling wrappers,ground pork,bok choy/cabbage
Shanghai pork zongzi|sticky rice,pork,bamboo leaves
Homemade potato gnocchi|potato,eggs
Crispy pan-fried gnocchi with veggies|gnocchi,tomato,zucchini,parmesan
Baked gnocchi with kale and sausage|gnocchi,kale,sausage,mozzarella
Gnocchi with fennel and mushrooms|gnocchi,fennel,mushrooms
Cherry vareniki|cherries,eggs
Potato and cheese pierogi|potato,cheese,eggs,sour cream
Pelmeni|ground beef/ground pork,onion,eggs
Decorate-together cookies|butter,eggs
Cut-out sugar cookies|butter,eggs
Ma’amoul|semolina,butter,dates/walnuts/pistachios
Chocolate alfajores|butter,cocoa,dulce de leche,eggs
Chocolate crinkle cookies|cocoa,eggs
Choc chip peanut butter cookies|peanut butter,chocolate,eggs
Chocolate chip cookies|chocolate,butter,eggs
Hazelnut-stuffed cookies|hazelnut spread,butter,eggs
Cretan almond cookies|almonds,butter,eggs
Brown butter oatmeal cookies|oats,butter,eggs
Vanilla Christmas cookies|butter,eggs
Soft oatmeal raisin cookies|oats,raisins,butter,eggs
Ricciarelli almond cookies|almonds,eggs,orange
Shortbread|butter
Peanut butter cookies|peanut butter,eggs
White chocolate macadamia cookies|white chocolate,macadamias,butter,eggs
Gingerbread men|molasses,butter,eggs
One-bowl vegan chocolate chip cookies|chocolate,coconut oil
Gluten-free crinkle cookies|almond flour,cocoa,eggs
One-bowl snickerdoodles|butter,eggs
Easy lemon cookies|lemon!,butter,eggs
Mexican wedding cookies|butter,pecans/walnuts
Peanut butter blossoms|peanut butter,chocolate,butter,eggs
Thumbprint cookies|jam,butter,almonds/pecans/walnuts
Monster cookies|peanut butter,oats,chocolate,eggs
Healthier gingerbread cookies|molasses,coconut oil,eggs
Chin chin|butter,milk,eggs
Pryaniki spice cookies|honey,eggs,butter
Anzac biscuits|oats,coconut,butter,golden syrup/honey
Caramel slice|condensed milk,butter,chocolate,coconut
Snickerdoodles|butter,eggs
The most wonderful gingerbread cookies|molasses,butter,eggs
Tamales|masa harina,pork,corn husks,dried chiles
Beef empanadas|ground beef,pie crust,onion,eggs,olives
Beef tamales|masa harina,beef,corn husks,dried chiles
Pork tamales rojos|masa harina,pork,corn husks,dried chiles
Tamales de rajas|masa harina,cheese,poblano peppers,corn husks
Chicken tamales with green salsa|masa harina,chicken,tomatillos,corn husks
Black bean tamales|masa harina,black beans,corn husks
Sweet corn tamales|corn,masa harina,butter,corn husks
Sweet tamales|masa harina,butter,raisins,corn husks
Tamales huastecos in banana leaves|masa harina,pork,dried chiles,banana leaves
Chocolate tamales|masa harina,chocolate,butter,corn husks
Vegan tamales|masa harina,mushrooms/black beans,corn husks
Fried corn empanadas with cheese|masa harina,cheese
Tuna empanadas|tuna,pie crust,tomato,bell pepper
Crab empanadas|crab,pie crust,onion,cream cheese
Pumpkin empanadas|pumpkin,pie crust,eggs
Empanadas mendocinas|ground beef,pie crust,onion,olives,eggs
Sweet pineapple tamales|masa harina,pineapple,butter,corn husks
Green chili chicken tamales|masa harina,chicken,poblano peppers,cheese,corn husks
Baked rhubarb empanadas|rhubarb,pie crust,eggs
Cabbage rolls (gołąbki)|cabbage,ground pork/ground beef,rice,tomato
Rice paper rolls|rice paper,shrimp/tofu/chicken,rice noodles,lettuce,herbs
Spring rolls|spring roll wrappers,cabbage,carrot,ground pork/mushrooms
Enchiladas verdes|tortillas,chicken,tomatillos,cheese
Easy chicken enchiladas|tortillas,chicken,cheese,tomato
Veggie black bean enchiladas|tortillas,black beans,cheese,bell pepper,tomato
Vegetarian breakfast burritos|tortillas,eggs,black beans,potato,cheese
Hawawshi stuffed pitas|pita,ground beef,onion,herbs
Holubtsi cabbage rolls|cabbage,ground pork/ground beef,rice,carrot,tomato
Baked piroshki|yeast,ground beef/cabbage,eggs,milk
Spanish beef empanadillas|ground beef,pie crust,tomato,olives,eggs
Shrimp po’ boys|shrimp,bread,lettuce,tomato,mayonnaise
Party jollof for a crowd|rice,tomato,bell pepper,onion
Classic jollof rice|rice,tomato,bell pepper,onion
Seafood paella|rice,shrimp,mussels/clams,bell pepper,tomato
Chicken biryani|rice,chicken,yogurt,onion,herbs
Beef bulgogi rice bowls|rice,beef,carrot/cucumber,soy sauce
Portuguese chicken and rice|rice,chicken,bell pepper
Jamaican rice and peas|rice,kidney beans,coconut milk
One-pot Mexican chicken and rice|rice,chicken,tomato,corn,black beans,bell pepper
Kimchi fried rice|rice,kimchi,eggs
Pineapple fried rice|rice,pineapple,eggs,peas/carrot
Oven-baked chicken and rice|rice,chicken,broth,onion,butter
Chicken fried rice|rice,chicken,eggs,peas/carrot,soy sauce
Thai fried rice|rice,chicken/shrimp,eggs,fish sauce
Nasi goreng|rice,chicken/shrimp,eggs,soy sauce
Bibimbap|rice,spinach,carrot,eggs,beef/mushrooms
Egg fried rice|rice,eggs,scallions,soy sauce
Jewelled rice pilaf|rice,dried cranberries/raisins,pistachios/almonds,carrot
Kedgeree|rice,smoked fish,eggs
Beef fried rice|rice,beef/ground beef,eggs,soy sauce
Moussaka beef and rice pilaf|rice,ground beef,eggplant,tomato,chickpeas,feta
Spanish rice|rice,tomato,onion
Thai pineapple fried rice|rice,pineapple,cashews,bell pepper,eggs
Veggie nasi goreng|rice,cabbage/carrot,eggs,soy sauce
Middle Eastern rice|rice,onion,lemon,herbs
Persian chicken and rice|rice,chicken,saffron,yogurt
One-pan Mexican chicken and rice|rice,chicken,tomato,black beans,cheese
Ghana jollof rice|rice,tomato,bell pepper,onion
Waakye rice and beans|rice,black-eyed peas
Thieboudienne|rice,fish,tomato,carrot,cabbage
Koshari|rice,lentils,pasta,chickpeas,tomato
Mujadara|rice,lentils,onion
Tahdig crispy rice|rice,saffron,yogurt,butter
Beef biryani|rice,beef,yogurt,onion,herbs
Classic tres leches cake|eggs,condensed milk,evaporated milk,cream
Bûche de Noël|eggs,chocolate,cream,cocoa
Tres leches cake|eggs,condensed milk,evaporated milk,cream
French apple cake|apple,eggs,butter
Birthday cake|eggs,butter,milk,sprinkles
Pistachio cake|pistachios,eggs,butter,milk
Basque cheesecake|cream cheese,eggs,cream
Hot chocolate fudge cake|cocoa,chocolate,eggs,butter,milk
Honey cake|honey,eggs,coffee
Black Forest cake|cocoa,cherries,cream,eggs
Pineapple upside-down cake|pineapple,cherries,butter,eggs,milk
Whole orange cake|orange,almond flour,eggs
Christmas fruit cake|raisins,dried fruit,butter,eggs
Coffee cake with cinnamon streusel|butter,eggs,sour cream/milk
Pound cake|butter,eggs,milk
Homemade carrot cake|carrot,eggs,cream cheese,walnuts/pecans
Homemade strawberry shortcake|strawberries,cream,butter,milk
Cardamom apple cake|apple,eggs,butter
Lemon bundt cake|lemon!,eggs,butter,milk/buttermilk
Olive oil cake|eggs,milk,orange/lemon!
Pumpkin cheesecake|pumpkin,cream cheese,eggs,graham crackers
Flourless chocolate torte|chocolate,eggs,butter
Lemon poppy seed cake|lemon!,poppy seeds,eggs,butter
Blueberry coffee cake|blueberries,eggs,butter,milk
Huckleberry cake|blueberries,eggs,butter,milk
Cranberry cake|cranberries,eggs,butter
Basbousa|semolina,coconut,yogurt,butter
Kyiv cake|eggs,hazelnuts/cashews,butter,condensed milk
Medovik honey cake|honey,eggs,butter,sour cream
Napoleon cake|butter,eggs,milk
Sharlotka apple cake|apple,eggs
Lamingtons|eggs,butter,milk,cocoa,coconut
Best ever banana cake with cream cheese frosting|banana,cream cheese,eggs,butter,milk
Apple pie|apple,pie crust/butter
Pumpkin pie|pumpkin,eggs,condensed milk/evaporated milk/cream,pie crust/butter
Pecan pie|pecans,eggs,butter,pie crust
Chocolate cream pie|chocolate,milk,cream,eggs,pie crust
Double-crust apple pie|apple,butter
Blackberry pie|blackberries,pie crust/butter
Peach skillet pie|peach,butter,pie crust
Strawberry galette|strawberries,pie crust/butter
Plum galette|plums,pie crust/butter
Summer berry tart|berries,butter,cream/mascarpone
Rhubarb tart|rhubarb,butter,eggs
Maple pecan pie|pecans,maple syrup,eggs,pie crust
French apple tart|apple,butter,jam
Blueberry almond tart|blueberries,almond flour,butter,eggs
Pistachio pear tart|pear,pistachios,butter,eggs
Salted caramel tart|cream,butter,eggs
Peanut butter caramel pie|peanut butter,condensed milk,cookies,chocolate,butter
Vegan berry tart|berries,coconut milk,almonds
Fresh fig tart|figs,butter,cream/mascarpone
Lemon tart|lemon!,eggs,butter,cream
Flan pâtissier|milk,eggs,cream,puff pastry/pie crust
Milk tart (melktert)|milk,eggs,butter
Spanakopita|spinach,feta,phyllo,eggs
Spanakopita pie|spinach,feta,phyllo,eggs
Chicken pot pie|chicken,carrot,peas,pie crust,milk/cream
Chicken pot pie with biscuits|chicken,carrot,peas,butter,milk/buttermilk
Tomato tart|tomato,puff pastry/pie crust,cheese
Family meat pie|ground beef,pie crust,onion
Chicken and leek pie|chicken,leek,puff pastry,cream/milk
French mushroom tart|mushrooms,puff pastry/pie crust,cheese,eggs
Asparagus tart|asparagus,puff pastry,cream cheese,cheese,eggs
Aussie meat pie|beef/ground beef,puff pastry,onion,broth
Party pies|ground beef,puff pastry,onion,broth
Raspberry hand pies|raspberries,pie crust/butter
Cottage pie|ground beef,potato,carrot,onion,butter
Cottage pie with caramelized onions|ground beef,potato,onion,carrot,butter
Shepherd’s pie|ground lamb/ground beef,potato,carrot,peas,butter
Fish pie|fish,potato,milk,butter,peas
Pastel de choclo|corn,ground beef,chicken,eggs,olives
Moussaka|eggplant,ground lamb/ground beef,tomato,milk,cheese
Lasagna|pasta,ground beef,tomato,mozzarella,ricotta
Classic lasagna|pasta,ground beef,tomato,mozzarella,ricotta/milk
White chicken lasagna|pasta,chicken,spinach,mozzarella,milk/ricotta
Mexican lasagna|tortillas,ground beef,black beans,cheese,tomato,corn
Roasted vegetable lasagna|pasta,zucchini,bell pepper,tomato,mozzarella,ricotta
Spinach and ricotta rotolo|pasta,spinach,ricotta,tomato,mozzarella
Pastitsio|pasta,ground beef,tomato,milk,cheese
Chicken pasta bake|pasta,chicken,bacon,mozzarella,tomato
Baked mac and cheese|pasta,cheese,milk,butter
Tuna noodle casserole|tuna,pasta,cheese,milk,peas/corn
Baked mostaccioli with eggplant|pasta,eggplant,tomato,mozzarella,ricotta
Green bean casserole|green beans,mushrooms,milk/cream,onion
Homemade green bean casserole|green beans,mushrooms,milk/cream,onion
Corn casserole|corn,eggs,sour cream,butter,cornmeal
Sweet potato casserole|sweet potato,butter,eggs,pecans/marshmallows
Portuguese chicken and potato bake|chicken,potato,bell pepper
Potato bake|potato,cream,cheese
Scalloped potatoes|potato,milk/cream,cheese,butter
Chicken cassoulet|chicken,white beans,sausage/bacon,tomato
Breakfast casserole|eggs,bread/potato,sausage,cheese,milk
Vegetarian enchilada casserole|tortillas,black beans,cheese,tomato,corn,sweet potato
Crispy eggplant Parmesan|eggplant,tomato,mozzarella,parmesan,breadcrumbs,eggs
Bobotie|ground beef,eggs,milk,bread,raisins
Hungarian goulash|beef,onion,bell pepper,potato,tomato
Harira|chickpeas,lentils,tomato,celery,herbs
Harira with lamb|lamb,chickpeas,lentils,tomato,celery
Minestrone|white beans/kidney beans,tomato,carrot,celery,zucchini,pasta
Minestrone with kale|white beans/kidney beans,kale,tomato,carrot,pasta
Chicken pho|chicken,rice noodles,ginger,herbs,lime
Pumpkin soup|pumpkin,onion,cream,broth
Lentil soup|lentils,carrot,celery,tomato
Best lentil soup|lentils,carrot,tomato,kale/spinach
Leek and potato soup|leek,potato,cream,broth
Vegetable beef soup|beef,potato,carrot,celery,tomato
Old-fashioned vegetable beef soup|beef/ground beef,potato,carrot,celery,tomato
Pea and ham soup|split peas,ham,carrot,celery
Creamy broccoli soup|broccoli,cheese,milk/cream,onion
Tom yum soup|shrimp,mushrooms,lemongrass,lime,chili
Laksa noodle soup|rice noodles,coconut milk,chicken/shrimp,curry paste,bean sprouts
Fish chowder|fish,potato,milk/cream,corn/celery
Thai coconut pumpkin soup|pumpkin,coconut milk,curry paste
Chicken and sweet corn soup|chicken,corn,eggs,broth
Mushroom soup|mushrooms,cream,onion,broth
Italian wedding soup|ground beef/ground pork,spinach/kale,carrot,pasta,eggs
Khao soi|chicken,egg noodles,coconut milk,curry paste
Lasagna soup|pasta,ground beef/sausage,tomato,ricotta,mozzarella
Tortilla soup|chicken/black beans,tortillas,tomato,corn,avocado
Chicken tortilla soup|chicken,tortillas,tomato,black beans,corn
Classic tomato soup|tomato,butter,onion,broth
Salmorejo, chilled tomato soup|tomato,bread,eggs,ham
Borscht|beet,cabbage,potato,carrot,sour cream
Borscht with beef|beet,beef,cabbage,potato,carrot
Green borscht|sorrel/spinach,potato,eggs,sour cream
Kapusnyak sauerkraut soup|sauerkraut,pork/bacon,potato,carrot
Okroshka cold soup|cucumber,eggs,potato,ham,radish,buttermilk/yogurt
Rassolnik pickle soup|pickles,barley,beef,potato,carrot
Egusi soup|egusi seeds,spinach,beef/chicken,palm oil
Maafe peanut stew|peanut butter,chicken/beef/lamb,tomato,sweet potato/carrot
Doro wat|chicken,onion,eggs,butter
Githeri corn and beans|corn,kidney beans,tomato,onion
Molokhia|molokhia leaves,chicken,garlic,broth
Ghormeh sabzi|beef/lamb,kidney beans,spinach,herbs!,dried limes
Fesenjan|chicken,walnuts,pomegranate molasses
Moqueca fish stew|fish/shrimp,coconut milk,bell pepper,tomato
Cioppino seafood stew|fish,shrimp,mussels/clams,tomato,fennel
Pozole rojo|pork,hominy,dried chiles,cabbage/lettuce
Beef stroganoff|beef,mushrooms,sour cream,onion,egg noodles/pasta/rice
Classic beef chili|ground beef,kidney beans,tomato,onion
Pad thai|rice noodles,shrimp/chicken/tofu,eggs,peanuts,bean sprouts
Mongolian beef noodles|beef,egg noodles,scallions,soy sauce
Pad woon sen|glass noodles,eggs,chicken/shrimp,cabbage/carrot
Hokkien noodles|egg noodles,pork/shrimp/chicken,cabbage/bok choy,soy sauce
Singapore chicken noodles|rice noodles,chicken,eggs,bell pepper
Singapore noodles|rice noodles,shrimp/pork,eggs,bell pepper
Garlic noodles|egg noodles/pasta,butter,garlic,parmesan
Japchae|glass noodles,beef,spinach,carrot,mushrooms
Lemongrass pork noodle bowls|pork,rice noodles,lettuce,cucumber,lemongrass
Sichuan pork noodles|ground pork,egg noodles,bok choy,chili
Pad see ew|rice noodles,chicken/beef,eggs,broccoli
Mie goreng|egg noodles,eggs,chicken/shrimp,cabbage
Dan dan noodles|ground pork,egg noodles,tahini/peanut butter,chili
Lo mein|egg noodles,carrot,cabbage/bok choy,chicken/pork/mushrooms
Lo mein with vegetables|egg noodles,carrot,bell pepper,broccoli/mushrooms
Crispy chow mein|egg noodles,chicken/shrimp,bok choy/cabbage,carrot
Longevity noodles|egg noodles,mushrooms,scallions,soy sauce
Drunken noodles|rice noodles,chicken/beef/tofu,bell pepper,herbs!
Sesame soba noodles|soba noodles,scallions,carrot/cucumber,soy sauce
Veggie sesame noodles|egg noodles/pasta,tahini/peanut butter,carrot,cucumber/bell pepper
Pasta alla Norma|pasta,eggplant,tomato,ricotta
Creamy Cajun chicken pasta|pasta,chicken,cream,bell pepper,parmesan
Spaghetti with meat sauce|pasta,sausage/ground beef,tomato,onion
Mole poblano|chicken/turkey,dried chiles,chocolate,almonds/peanuts,tomato
Baked butter chicken|chicken,tomato,cream,yogurt
Butter chicken|chicken,tomato,cream,yogurt
Chicken korma|chicken,yogurt,cream,almonds/cashews
Lamb korma|lamb,yogurt,cream,almonds/cashews
Baked eggplant tikka masala|eggplant,tomato,coconut milk/cream
Chicken tikka masala|chicken,tomato,cream,yogurt
Massaman curry|beef/chicken,potato,coconut milk,peanuts,curry paste
Thai green curry|chicken/tofu,coconut milk,curry paste,eggplant/green beans/bell pepper
Panang curry|chicken/beef,coconut milk,curry paste,bell pepper
Chicken satay curry|chicken,coconut milk,peanut butter,curry paste
Quick chickpea curry|chickpeas,tomato,coconut milk/spinach
Afghan chickpea curry|chickpeas,tomato,onion
Brazilian coconut chickpea curry|chickpeas,coconut milk,tomato,bell pepper
Chana aloo curry|chickpeas,potato,tomato
Kuku paka chicken curry|chicken,coconut milk,tomato
Palak paneer|spinach,paneer,cream/yogurt
Goan fish curry|fish,coconut milk,tomato
Dal|lentils,tomato,butter
Qeema|ground beef/ground lamb,peas,tomato
Vindaloo|pork/beef/chicken,tomato,onion
Rogan josh|lamb,yogurt,tomato
Bunny chow|lamb/chicken/beans,bread,potato,tomato
Curried sausages|sausage,onion,peas,carrot
Lamb tagine|lamb,dried apricots/prunes,chickpeas,tomato
Beef tagine|beef,prunes/dried apricots,almonds,onion
Moroccan baked chicken with chickpeas|chicken,chickpeas,lemon,garlic
Tunisian chicken with couscous|chicken,couscous,chickpeas/tomato
Chicken Kyiv|chicken,butter,breadcrumbs,eggs,herbs
Chicken Parmesan|chicken,tomato,mozzarella,breadcrumbs,eggs
Japanese Mum’s chicken|chicken,soy sauce,garlic
Beef bulgogi|beef,soy sauce,scallions,carrot
Beef and broccoli stir-fry|beef,broccoli,soy sauce
Bourbon chicken|chicken,soy sauce,apple juice/juice
Korean meatballs|ground beef,breadcrumbs,eggs,scallions,soy sauce
Keftedes|ground beef/ground lamb,bread/breadcrumbs,eggs,herbs
Kofta kebabs|ground lamb/ground beef,onion,herbs
Kibbeh|ground lamb/ground beef,bulgur,onion,pine nuts
Rissoles|ground beef,breadcrumbs,eggs,carrot/zucchini
Classic meatloaf|ground beef,breadcrumbs/crackers,eggs,milk
Sticky chicken wings|chicken wings,honey,soy sauce
Crispy Thai pork bites|ground pork,rice paper/cornstarch,herbs
Chorizo bites|chorizo,honey
Jerk chicken and peach skewers|chicken,peach,scallions,lime
Cuban mojo chicken|chicken,orange,lime,garlic,sweet potato,bell pepper
Peruvian chicken with green sauce|chicken,herbs!,lime,chili,mayonnaise
Sumac chicken|chicken,onion,lemon
Galbi short ribs|short ribs,soy sauce,pear
Suya beef skewers|beef,peanuts,onion
Yassa chicken|chicken,onion!,lemon!
Peri-peri grilled chicken|chicken,chili,lemon,garlic
Shish tawook|chicken,yogurt,lemon,garlic
Joojeh kabob|chicken,yogurt,saffron,onion
Tandoori chicken|chicken,yogurt,lemon,ginger
Chicken gyros|chicken,pita,yogurt,cucumber,tomato
Bulgogi chicken tacos|chicken,tortillas,cabbage,soy sauce
Tofu shawarma bowls|tofu,rice/pita,cucumber,tomato
Peruvian burritos|tortillas,black beans,sweet potato,corn,herbs
Pupusas with curtido|masa harina,cheese,black beans/kidney beans,cabbage
Tuna tostadas|tuna,tortillas,avocado,lime
Beef Wellington|beef,puff pastry,mushrooms,ham,eggs
Roast lamb with gravy|lamb,broth,herbs,garlic
Lamb kleftiko|lamb,potato,lemon,tomato
Roast turkey|turkey,butter,herbs,onion
Shrimp ceviche verde|shrimp,lime!,cucumber,avocado,herbs
Shrimp saganaki|shrimp,feta,tomato
Chimichurri shrimp|shrimp,herbs!,garlic
Baked barramundi|fish,honey,soy sauce
Creamy garlic prawns|shrimp,cream,garlic,parmesan
Gambas al ajillo, Spanish garlic shrimp|shrimp,garlic,bread
Seafood platter|shrimp,oysters,crab,lemon
Prawn, mango and avocado salad|shrimp,mango,avocado,lettuce
Fried oysters|oysters,cornmeal/breadcrumbs,eggs
Chinese deep-fried oysters|oysters,cornstarch
Oysters with mignonette sauce|oysters,shallot
Oysters with three sauces|oysters,shallot,lime
Smoked salmon dip|smoked salmon,cream cheese,sour cream,herbs
Crispy falafel|chickpeas,herbs,onion
Zucchini fritters|zucchini,feta,eggs,breadcrumbs
Pakora|chickpea flour,potato/onion!/spinach/cauliflower
Crispy Korean pancakes|scallions!,eggs,kimchi/zucchini/shrimp
Baked tostones|plantain
Moin moin|black-eyed peas,bell pepper,eggs
Akara black-eyed pea fritters|black-eyed peas,onion
Kelewele spicy plantains|plantain,ginger
Zucchini slice|zucchini,eggs,bacon,cheese
Potato latkes|potato,eggs,onion
Baked jalapeño poppers|jalapeños,cream cheese,cheese,breadcrumbs/bacon
Berbere baked potatoes|potato,tomato
Patatas bravas|potato,tomato,mayonnaise
Stuffed mushrooms|mushrooms,cream cheese/parmesan,breadcrumbs
Spinach and ricotta puffs|spinach,ricotta,puff pastry,feta,eggs
Sukuma wiki greens|collard greens/kale,tomato,onion
Zaalouk|eggplant,tomato,garlic
Spanish garlic mushrooms|mushrooms,garlic,herbs
Escalivada, Catalan roasted vegetables|eggplant,bell pepper,onion
Shakshuka|eggs,tomato,bell pepper,onion
Baked eggs with spinach and mushrooms|eggs,spinach,mushrooms,cream
Poached eggs|eggs
Caprese baked eggs|eggs,tomato,mozzarella,herbs
Turkish eggs|eggs,yogurt,butter
Sheet-pan baked eggs|eggs,potato,zucchini,bell pepper,tomato,feta
Fluffy egg white omelette|eggs,cheese/spinach
Sausage and egg muffin|eggs,sausage,english muffins,cheese
Frittata egg muffins|eggs,spinach,feta,tomato,bell pepper
Egg foo young|eggs,bean sprouts,shrimp/pork,scallions
Baked vegetable frittata|eggs,zucchini/bell pepper/potato,cheese
Breakfast strata|eggs,bread,milk,cheese,mushrooms
Egg bites|eggs,cottage cheese,cheese
Frittata, your way|eggs,cheese,milk
Kuku sabzi|eggs,herbs!,walnuts
Deviled eggs|eggs,mayonnaise
Eggs Benedict|eggs,english muffins,ham/bacon,butter,lemon
Scrambled eggs|eggs,butter/milk
Perfect scrambled eggs|eggs,butter
Bacon and egg breakfast muffins|eggs,bacon,cheddar,sour cream,milk
Crispy fried eggs|eggs
Egg sandwich|eggs,bread,mayonnaise
Chilaquiles|tortillas,eggs,tomato/tomatillos,cheese
Chorizo and egg breakfast tacos|chorizo,eggs,tortillas,cheese
Veggie breakfast sandwich|eggs,bread/english muffins,avocado,spinach/tomato
Buttermilk pancakes|eggs,milk,butter
Whipped feta dip|feta,yogurt/cream cheese,honey
Baked feta with harissa chickpeas|feta,chickpeas,tomato
7-layer dip|refried beans/black beans,avocado,sour cream,cheese,tomato
Baked feta dip with cherry tomatoes|feta,tomato,garlic
Spinach artichoke dip|spinach,artichokes,cream cheese,parmesan
Hot buffalo chicken dip|chicken,cream cheese,hot sauce,cheese
Queso dip|cheese,milk/evaporated milk,chili,tomato
French onion dip|onion!,sour cream,mayonnaise/cream cheese
Hot corn dip|corn,cream cheese,cheese,sour cream
Skordalia garlic dip|potato/bread,garlic!,lemon
Ful mudammas|fava beans,lemon,garlic,tomato
Hummus|chickpeas,tahini,lemon,garlic
Baba ganoush|eggplant,tahini,lemon,garlic
Cranberry sauce|cranberries,orange
Tzatziki|yogurt,cucumber,garlic,herbs
Fattoush salad|pita,lettuce,tomato,cucumber,radish
Olivier salad|potato,carrot,peas,pickles,eggs,mayonnaise
Vinegret beet salad|beet,potato,carrot,pickles/sauerkraut
Pan con tomate|bread,tomato,garlic
Chicken lettuce wraps|ground chicken/chicken,lettuce,water chestnuts/mushrooms,soy sauce
Beef sausage rolls|ground beef,puff pastry,carrot/onion,eggs
Pork and fennel sausage rolls|ground pork,puff pastry,breadcrumbs,eggs
Samosas|potato,peas,pie crust/phyllo
Red red bean stew|black-eyed peas,tomato,plantain,palm oil
Southern skillet cornbread|cornmeal,buttermilk,eggs,butter
Buttermilk biscuits|buttermilk,butter
Hush puppies|cornmeal,buttermilk,eggs,onion
Brioche|yeast,eggs,butter,milk
English muffins|yeast,milk,butter
Zucchini bread|zucchini,eggs
Cranberry bread|cranberries,eggs,orange
Pita bread|yeast
Banana muffins|banana,eggs,butter
Blueberry muffins|blueberries,eggs,butter,lemon
Hot cross buns|yeast,milk,butter,eggs,raisins
Chocolate babka|yeast,chocolate,butter,eggs,milk
Glazed donuts|yeast,milk,eggs,butter
Crusty French bread|yeast
Blueberry scones|blueberries,butter,cream,eggs
Apple fritters|apple,eggs,milk,butter
Fish tacos|fish,tortillas,cabbage,avocado,sour cream,lime
Pork carnitas|pork,orange,lime,onion,garlic
Beef burritos|ground beef,tortillas,rice,black beans/refried beans,cheese
Breakfast burritos|eggs,tortillas,sausage/bacon,cheese,potato
Philly cheesesteak|beef,bread,cheese,onion
Reuben sandwich|beef,bread,cheese,sauerkraut
Grilled cheese sandwich|bread,cheddar,butter
BLT sandwich|bacon,lettuce,tomato,bread,mayonnaise
Sloppy Joes|ground beef,bread,onion,tomato,bell pepper
French dip sliders|beef,bread,cheese,onion,broth
Cheeseburger sliders|ground beef,bread,cheddar,onion,bacon
Smash burgers|ground beef,bread,cheese,onion
Turkey club sandwich|turkey,bacon,bread,lettuce,tomato,mayonnaise
Corn dogs|sausage,cornmeal,buttermilk,eggs
Chicken taquitos|chicken,tortillas,cheese
Veggie quesadillas|tortillas,cheese,bell pepper,onion
Lobster rolls|crab,bread,mayonnaise,celery,lemon
Banh mi|pork/tofu,bread,carrot,radish,cucumber,mayonnaise,herbs
Chicken shawarma|chicken,garlic,lemon,pita,yogurt
Calzone|yeast,ricotta,mozzarella,sausage
Chicken and sausage gumbo|chicken,sausage,bell pepper,celery,onion,rice
Seafood gumbo|shrimp,crab,bell pepper,celery,onion,rice
New England clam chowder|clams,potato,bacon,celery,onion,cream
Corn chowder|corn,potato,bacon,onion,cream
French onion soup|onion,broth,bread,cheese,butter,wine
Chicken noodle soup|chicken,egg noodles,carrot,celery,onion
Zuppa Toscana|sausage,potato,kale,bacon,cream,onion
Loaded potato soup|potato,bacon,cheddar,milk,onion
Beef stew|beef,potato,carrot,onion,broth
Wonton soup|dumpling wrappers,ground pork/shrimp,broth,bok choy,ginger
Miso soup|tofu,scallions
Ramen|egg noodles,broth,eggs,soy sauce,scallions
Tom kha gai|chicken,coconut milk,mushrooms,lemongrass,lime,fish sauce
Gazpacho|tomato,cucumber,bell pepper,onion,garlic,bread
Irish stew|lamb/beef,potato,carrot,onion
Lobster bisque|crab,cream,tomato,onion,celery
Caldo verde|sausage,potato,kale/collard greens,onion
Sinigang|pork/shrimp/fish,tomato,radish,onion,green beans
Birria|beef,dried chiles,onion,garlic,tomato
Brunswick stew|pork/chicken,corn,beans,tomato,potato
Carrot soup|carrot,onion,broth,cream
Pasta e fagioli|pasta,white beans,ground beef,tomato,carrot,celery
Black bean soup|black beans,onion,garlic,bell pepper
Butternut squash soup|pumpkin,onion,garlic,broth
Cabbage soup|cabbage,carrot,potato,tomato,onion
Chicken and sausage jambalaya|chicken,sausage,rice,bell pepper,celery,onion
Red beans and rice|kidney beans,rice,sausage,bell pepper,celery,onion
Classic risotto|rice,parmesan,butter,broth,onion,wine
Arancini|rice,mozzarella,eggs,breadcrumbs,parmesan
Shrimp fried rice|shrimp,rice,eggs,peas,carrot,soy sauce
Coconut rice|rice,coconut milk
Mushroom risotto|rice,mushrooms,parmesan,broth,onion,wine
Beef plov|beef,rice,carrot,onion,garlic
Chirashi sushi|rice,fish,avocado,cucumber,soy sauce
Poke bowl|fish,rice,avocado,cucumber,soy sauce,sesame seeds
California rolls|rice,crab,avocado,cucumber,sesame seeds
Spaghetti and meatballs|pasta,ground beef,breadcrumbs,eggs,tomato,parmesan
Chicken fettuccine Alfredo|pasta,chicken,cream,parmesan,garlic
Penne alla vodka|pasta,cream,tomato,parmesan,garlic
Shrimp scampi pasta|pasta,shrimp,butter,garlic,lemon,wine
Spaghetti carbonara|pasta,eggs,bacon,parmesan
Pasta Bolognese|pasta,ground beef,tomato,carrot,celery,onion,wine
Chicken pesto pasta|pasta,chicken,herbs,parmesan,pine nuts,garlic
Pasta puttanesca|pasta,tomato,olives,anchovies,garlic
Creamy mac and cheese|pasta,cheddar,milk,butter
Pasta primavera|pasta,zucchini,bell pepper,broccoli/asparagus,parmesan
King Ranch chicken casserole|chicken,tortillas,cheddar,bell pepper,tomato,mushrooms
Tater tot casserole|ground beef,potato,cheddar,mushrooms,onion
Cheesy hash brown casserole|potato,cheddar,sour cream,onion,butter
Baked ziti|pasta,ricotta,mozzarella,tomato,ground beef/sausage
Potatoes au gratin|potato,cream,cheese,garlic
Stuffed shells|pasta,ricotta,mozzarella,parmesan,tomato,eggs
Ratatouille|eggplant,zucchini,bell pepper,tomato,onion,garlic
Chicken and cornbread dressing|cornmeal,chicken,eggs,celery,onion,broth
Thanksgiving stuffing|bread,celery,onion,butter,broth,eggs
Southern fried chicken|chicken,buttermilk,eggs,hot sauce
Chicken fried steak|beef,milk,eggs
Pot roast|beef,potato,carrot,onion,broth
Prime rib|beef,garlic,herbs
Salisbury steak|ground beef,mushrooms,onion,breadcrumbs,eggs,broth
BBQ ribs|pork,garlic
Crawfish étouffée|shrimp,butter,bell pepper,celery,onion,rice
Shrimp and grits|shrimp,cornmeal,bacon,cheddar,butter,scallions
Southern fried catfish|fish,cornmeal,buttermilk
Chicken and dumplings|chicken,broth,carrot,celery,onion,milk
Chicken Marsala|chicken,mushrooms,wine,cream,butter
Chicken piccata|chicken,lemon,butter,wine
Chicken cacciatore|chicken,tomato,bell pepper,mushrooms,onion,olives
Coq au vin|chicken,wine,mushrooms,bacon,carrot,onion
Kung pao chicken|chicken,peanuts,bell pepper,soy sauce,chili,garlic
General Tso’s chicken|chicken,cornstarch,soy sauce,garlic,ginger,chili
Sweet and sour chicken|chicken,pineapple,bell pepper,eggs,cornstarch
Mongolian beef|beef,soy sauce,garlic,ginger,scallions,cornstarch
Teriyaki chicken|chicken,soy sauce,honey,garlic,ginger
Swedish meatballs|ground beef,ground pork,cream,eggs,breadcrumbs,broth
Pork schnitzel|pork,eggs,breadcrumbs,lemon
Chicken adobo|chicken,soy sauce,garlic
Chicken katsu|chicken,eggs,breadcrumbs,cabbage
Shrimp boil|shrimp,corn,potato,sausage,lemon,butter
Crab cakes|crab,eggs,mayonnaise,breadcrumbs,lemon
Pan-seared salmon|salmon,butter,lemon,herbs
Glazed baked ham|ham,honey,mustard
Garlic herb lamb chops|lamb,garlic,herbs
Roast chicken|chicken,lemon,garlic,butter,herbs
Carne asada|beef,lime,orange,garlic,herbs
Chicken fajitas|chicken,bell pepper,onion,tortillas,lime
Thai basil chicken|ground chicken,herbs,chili,garlic,fish sauce
Braised lamb shanks|lamb,wine,tomato,carrot,onion
Biscotti|almonds,eggs,butter
Fudgy brownies|chocolate,cocoa,butter,eggs
Crispy rice treats|rice,marshmallows,butter
Rugelach|cream cheese,butter,walnuts,jam
Raspberry macarons|almond flour,eggs,raspberries,butter
Coconut macaroons|coconut,eggs
Red velvet cake|buttermilk,cocoa,eggs,cream cheese,butter
German chocolate cake|chocolate,buttermilk,eggs,pecans,coconut,evaporated milk
Mardi Gras king cake|yeast,milk,eggs,butter,pecans
Classic cheesecake|cream cheese,eggs,graham crackers,sour cream
Chocolate lava cakes|chocolate,butter,eggs
Crepe cake|eggs,milk,butter,cream
Raspberry Swiss roll|eggs,raspberries,cream
Chocolate layer cake|cocoa,eggs,buttermilk,butter
Coconut cake|coconut,eggs,butter,coconut milk
Southern caramel cake|butter,eggs,milk,cream
Cherry pie|cherries,butter,cornstarch
Blueberry pie|blueberries,butter,cornstarch,lemon
Dutch apple pie|apple,butter,pie crust
Sweet potato pie|sweet potato,eggs,butter,evaporated milk,pie crust
Buttermilk chess pie|buttermilk,eggs,butter,pie crust
Banana cream pie|banana,milk,cream,pie crust
Quiche Lorraine|eggs,bacon,cheese,cream,pie crust
Fresh fruit tart|milk,eggs,butter,berries
Southern tomato pie|tomato,cheddar,mayonnaise,pie crust,herbs
Apple turnovers|apple,puff pastry,butter,eggs
Apple galette|apple,butter,eggs
Crème brûlée|cream,eggs
Baklava|phyllo,walnuts,butter,honey
Flan|eggs,condensed milk,evaporated milk
Churros|butter,eggs
Chocolate éclairs|butter,eggs,cream,chocolate
Cream puffs|butter,eggs,cream
Southern banana pudding|banana,milk,eggs,cookies,cream
Peach cobbler|peach,butter,milk
Zeppole|ricotta,eggs
Southern pralines|pecans,butter,cream/evaporated milk
Chocolate soufflé|chocolate,eggs,butter
Eton mess|strawberries,cream,eggs
Chocolate fudge|chocolate,condensed milk,butter
Affogato|coffee,cream
French toast|bread,eggs,milk,butter
Fluffy waffles|eggs,milk,butter
Crepes|eggs,milk,butter
Dutch baby pancake|eggs,milk,butter
Biscuits and gravy|sausage,milk,butter,buttermilk
Classic omelette|eggs,butter,cheese
Blueberry pancakes|blueberries,eggs,sour cream,milk
Huevos rancheros|eggs,tortillas,black beans/refried beans,tomato,cheese
Spanish potato omelette|eggs,potato,onion
Mozzarella sticks|mozzarella,breadcrumbs,eggs
Guacamole|avocado,lime,onion,tomato,herbs
Pico de gallo|tomato,onion,lime,chili,herbs
Bruschetta|bread,tomato,garlic,herbs
Shrimp cocktail|shrimp,lemon,tomato
Buffalo wings|chicken wings,hot sauce,butter
Coconut shrimp|shrimp,coconut,breadcrumbs,eggs
Caprese salad|tomato,mozzarella,herbs
Caesar salad|lettuce,parmesan,bread,anchovies,lemon
Cobb salad|chicken,bacon,eggs,avocado,lettuce,tomato
Greek salad|feta,tomato,cucumber,olives,onion
Coleslaw|cabbage,carrot,mayonnaise
Potato salad|potato,eggs,mayonnaise,celery
Macaroni salad|pasta,mayonnaise,celery,bell pepper
Fried green tomatoes|tomato,cornmeal,buttermilk,eggs
Fried okra|cornmeal,buttermilk
Southern collard greens|collard greens,ham,onion,broth
Loaded nachos|tortillas,cheese,black beans/beans,jalapeños,tomato
Muhammara|bell pepper,walnuts,breadcrumbs,pomegranate molasses
Chicken satay|chicken,peanut butter,coconut milk,soy sauce
Tabbouleh|bulgur,herbs,tomato,lemon
Waldorf salad|apple,celery,walnuts,mayonnaise
Onion rings|onion,buttermilk,eggs,breadcrumbs
Caponata|eggplant,tomato,celery,olives,onion
Mexican street corn|corn,mayonnaise,cheese,lime,chili`
    .concat('\n', STARUSUAL)
    .split('\n')
    .map(l => l.split('|'))
    .map(([t, l]) => [t, l.split(',').map(x => x.split('/'))])
);

/* What’s in your fridge. “use” is something to use up, “meal” narrows the answers. */
let fr = { have: [], use: '', meal: '', ...load('fridge', {}) },
  frShow = {},
  frAi = null,
  frMood = '';
PARTS.fridge = v => (fr = { have: [], use: '', meal: '', ...v });
const frSave = () => save('fridge', fr);

/* Every name we know, longest first, so “sour cream” is found before “cream.” */
const FNAMES = SHELF.flatMap(([, l]) => l.flatMap(x => [x.n, ...x.also].map(w => [w, x.n])))
  .concat([
    ['vegetables', ''],
    ['cream of tartar', ''],
    ['peanut oil', ''],
    ['coconut oil', ''],
    ['sesame oil', ''],
    ['black pepper', ''],
    ['white pepper', ''],
    ['garlic powder', ''],
    ['onion powder', ''],
    ['ground ginger', ''],
    ['ice cream', ''],
    ['rice vinegar', ''],
    ['rice flour', ''],
    ...[
      'apple juice',
      'orange juice',
      'corn syrup',
      'butter beans',
      'coconut water',
      'almond extract',
      'potato chips',
      'corn chips',
      'baked beans',
      'tomato soup',
      'mushroom soup',
      'baking soda',
      'soda water',
      'lemon pepper',
      'pepper flakes'
    ].map(x => [x, '']),
    ['almond milk', 'milk'],
    ['oat milk', 'milk'],
    ['soy milk', 'milk'],
    ['corn tortillas', 'tortillas'],
    ['flour tortillas', 'tortillas'],
    ['hash browns', 'potato'],
    ['beans', 'kidney beans'],
    ['egg whites', 'eggs'],
    ['egg yolks', 'eggs']
  ])
  .sort((a, b) => b[0].length - a[0].length);
const bare = s =>
  String(s)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’‘]/g, "'")
    .toLowerCase();

/* Finds known ingredients in anything typed. “left” is what it didn’t know. */
const frWords = text => {
  let s = ' ' + bare(text).replace(/[^a-z0-9',\n-]+/g, ' ') + ' ';
  const got = [];
  for (const [w, n] of FNAMES) {
    const k = bare(w).replace(/[^a-z0-9' -]/g, ''),
      re = new RegExp(`(^|[^a-z])${k}(?![a-z])`, 'g');
    if (re.test(s)) {
      if (n && !got.includes(n)) got.push(n);
      s = s.replace(re, '$1#');
    }
  }
  return {
    got,
    left: s
      .split(/[,\n]/)
      .filter(x => !x.includes('#'))
      .map(x => x.trim())
      .filter(Boolean)
  };
};

/* Everything you could cook: our recipes, shared ones and your own. */
const frPool = () => {
  const real = x => frWords(x.i || '').got.map(n => [n]),
    seen = new Set();
  return [
    ...R.filter(r => {
      const t = r.t.replace(/&amp;/g, '&');
      return USUAL[t] && !seen.has(r.t) && seen.add(r.t);
    }).map(r => ({
      t: r.t,
      h: '#recipe-' + r.id,
      p: pic(r),
      w: r.w || '',
      m: r.m || [],
      need: USUAL[r.t.replace(/&amp;/g, '&')],
      id: r.id,
      f: r.f,
      cs: r.cs
    })),
    ...famBox().map(x => ({
      t: esc(x.t),
      h: '#family-' + famId(x),
      p: famPic(x),
      w: 'From the family recipe box',
      m: x.m || [],
      need: real(x),
      raw: [x.t, x.i, x.s, x.al].join(' '),
      f: x.k,
      cs: x.cs || []
    })),
    ...Object.values(ST.me.cards).map(c => ({
      t: esc(c.t),
      h: '#card-' + c.id,
      p: drawn(FOOD[c.k] ? c.k : 'mains'),
      w: 'From my cookbook',
      m: [],
      need: real(c),
      raw: [c.t, c.i, c.s].join(' '),
      f: c.k,
      cs: []
    }))
  ].filter(x => x.need.length);
};

/* Shared recipes, and the ones you added yourself. */
const famBox = () => all().flatMap(u => (u.f || []).map(x => ({ ...x, me: u.id === (uid || 'me') })));

/* Works out what you can make. */
const frRows = () => {
  const have = new Set(fr.have);
  fr.have.forEach(x => IS[x] && have.add(IS[x]));
  return frPool()
    .filter(x => !fr.meal || x.m.includes(fr.meal))
    .map(x => {
      /* Leave out anything that doesn’t fit the dietary needs. */
      if (!dnOn()) return { ...x, tips: [] };
      if (x.raw) return typedFits(x.raw) ? { ...x, tips: ['Typed in by a cook, so read it through first.'] } : null;
      const o = fits(x);
      return o && { ...x, ...o };
    })
    .filter(Boolean)
    .map(x => {
      const o = { ...x, got: [], miss: [], small: [], swap: [] };
      for (const alt of x.need) {
        const star = alt.some(a => a.endsWith('!')),
          a = alt.map(y => y.replace('!', '')),
          hit = a.find(y => have.has(y)),
          sw = !hit && SWAP.find(([h, w]) => fr.have.includes(h) && a.includes(w) && (!dnOn() || may(h, keepOut()))),
          minor = !star && a.every(y => SMALL.has(y));
        if (hit) o.got.push(fr.have.find(h => h === hit || IS[h] === hit) || hit);
        else if (sw && !o.swap.some(z => z[0] === sw[0])) {
          o.swap.push(sw);
          o.got.push(sw[0]);
        } else if (minor) o.small.push(a[0]);
        else o.miss.push(a.length > 2 ? `${a.slice(0, 2).join(' or ')}` : a.join(' or '));
      }
      o.got = [...new Set(o.got)];
      o.big = o.got.filter(g => !SMALL.has(g)).length;
      return o;
    })
    .filter(o => (o.big || (o.got.length && !o.miss.length)) && (!fr.use || o.got.includes(fr.use)))
    .sort(
      (a, b) =>
        a.miss.length - b.miss.length ||
        b.big - a.big ||
        a.swap.length - b.swap.length ||
        b.got.length - a.got.length
    );
};

/* Ten ideas, closest to what you have first, from as many cultures as it can. */
const frTen = rows =>
  mix(
    rows
      .filter(o => o.miss.length <= 3)
      .map(o => ({
        ...o,
        score:
          lift(o.id) * 0.5 +
          Math.min(o.big, 4) * 0.8 -
          o.miss.length * 1.6 -
          o.swap.length * 0.3 -
          o.tips.length * 0.2 +
          (frAi ? (frAi[o.id] || 0) * 4 : 0)
      })),
    10,
    2.5
  );

/* One answer. */
const frCard = o =>
  `<article class="rc frc"><a class="go" href="${o.h}">${o.p}<div class="in"><h3>${o.t}</h3>${o.w ? `<p class="small">${o.w}</p>` : ''}</div></a><div class="frd"><p><b>You have:</b> ${o.got.join(', ')}</p>${o.swap.map(([h, w]) => `<p>Use your ${h} instead of ${w}.</p>`).join('')}${o.miss.length ? `<p class="frm"><b>You need:</b> ${o.miss.join(', ')}</p>` : ''}${o.tips.map(t => `<p class="small">${t}</p>`).join('')}${o.small.length ? `<p class="small">It may also want ${o.small.join(', ')}.</p>` : ''}${o.miss.length ? `<button data-fr="shop" data-v="${esc(o.miss.join('|'))}" data-t="${o.t}">Add to my shopping list</button>` : ''}</div></article>`;

/* Draws the answers. */
const frOut = () => {
  const b = $('#frOut');
  if (!b) return;
  $('#frGot').innerHTML = fr.have.length
    ? fr.have
        .map(
          x =>
            `<button data-fr="drop" data-v="${esc(x)}" aria-label="Take out ${esc(x)}">${x} <span aria-hidden="true">×</span></button>`
        )
        .join('') + '<button data-fr="clear" class="frx">Start over</button>'
    : '<p class="small">Nothing yet. Type it above, or tap below.</p>';
  $('#frUse').innerHTML =
    `<option value="">Anything</option>${fr.have.map(x => `<option ${x === fr.use ? 'selected' : ''}>${x}</option>`).join('')}`;
  if (!fr.have.length) {
    b.innerHTML = '';
    return;
  }
  const a = frRows(),
    ten = frTen(a),
    lands = new Set(ten.flatMap(o => (o.cs || []).slice(0, 1))).size,
    used = new Set(ten.map(o => o.h)),
    rest = a.filter(o => !used.has(o.h)),
    part = (id, h, p, l) => {
      const n = frShow[id] || 9;
      return l.length
        ? `<section style="margin-top:34px"><h2>${h}</h2><p>${p}</p><div class="cards grid" style="margin-top:14px">${l.slice(0, n).map(frCard).join('')}</div>${l.length > n ? `<button data-fr="more" data-v="${id}" style="margin-top:16px">Show more (${l.length - n} left)</button>` : ''}</section>`
        : '';
    },
    now = rest.filter(o => !o.miss.length),
    one = rest.filter(o => o.miss.length === 1),
    two = rest.filter(o => o.miss.length === 2 && o.big >= 2),
    can = a.filter(o => !o.miss.length).length;
  b.innerHTML = ten.length
    ? `<section style="margin-top:34px"><h2>${ten.length === 1 ? 'One idea' : `${ten.length} ideas`} for you</h2><p role="status">${can ? `You can make ${can} dish${can === 1 ? '' : 'es'} right now.` : 'These are the closest matches.'}${lands > 1 ? ` These ideas come from ${lands} countries.` : ''}${frAi ? ' AI helped put them in order.' : ''}${ten.length < 10 ? ' Add a few more ingredients to see more.' : ''}</p><div class="cards grid" style="margin-top:14px">${ten.map(frCard).join('')}</div></section>${part('now', 'More you can make now', 'You have the main ingredients.', now)}${part('one', 'Just one thing short', 'One quick stop, or ask a neighbor.', one)}${part('two', 'Two things short', 'Worth a grocery run.', two)}`
    : `<div class="card mint" style="margin-top:22px"><h3>Nothing fits just yet</h3><p>${dnOn() ? 'Add more ingredients, or look through <a href="#diet">everything that fits your dietary needs</a>.' : fr.use || fr.meal ? 'Try a different meal, or set “Use up first” to Anything.' : 'Tick a few more things. Eggs, rice, potatoes, cheese and canned beans open up a lot.'}</p></div>`;
};

/* Puts the ticks back in step with the list. */
const frTicks = () => $$('[data-frc]').forEach(x => (x.checked = fr.have.includes(x.dataset.frc)));

/* The page. */
V.fridge = () => {
  setTimeout(frOut);
  return `<div class="w sec"><h1>Fridge Assistant</h1><p>Tell us what you’ve got and we’ll give you 10 ideas from different cultures. We’ll assume you have salt, pepper, oil, flour, sugar, spices and baking powder.</p><form class="row nw" id="frForm" style="max-width:640px;margin-top:20px"><input name="q" maxlength="400" autocomplete="off" aria-label="Type what you have" placeholder="Chicken, rice, half an onion…"><button class="pri">Add</button></form><p role="status" class="small" id="frMsg" style="min-height:1.5em;margin-top:6px"></p><section class="card mint"><h2>You have</h2><div class="chips wrap" id="frGot" style="margin-top:8px"></div><div class="row" style="margin-top:16px;align-items:end"><label style="flex:1 1 200px;max-width:280px">Use up first<select id="frUse"></select></label><label style="flex:1 1 200px;max-width:280px">For which meal?<select id="frMeal"><option value="">Any meal</option>${Object.entries(
    MEAL
  )
    .map(([k, v]) => `<option value="${k}" ${fr.meal === k ? 'selected' : ''}>${v[0]}</option>`)
    .join('')}</select></label></div><div style="margin-top:20px">${dietBox()}</div><form id="frAsk" class="dmood"><label for="frMood">What sounds good? (optional)</label><div class="row nw"><input id="frMood" name="q" maxlength="160" autocomplete="off" value="${esc(frMood)}" placeholder="Quick and cozy, a little spicy"><button class="pri">Get my 10 ideas</button></div><p role="status" class="small" id="frAsked"></p></form></section><div class="g" style="gap:10px;margin-top:20px">${SHELF.map(
    ([n, l], i) =>
      `<details class="card" ${i < 3 && !fr.have.length ? 'open' : ''}><summary><b>${n}</b></summary><div class="pills" style="margin-top:12px">${l.map(x => `<label><input type="checkbox" data-frc="${esc(x.n)}" ${fr.have.includes(x.n) ? 'checked' : ''}><span>${x.n}</span></label>`).join('')}</div></details>`
  ).join(
    ''
  )}</div><div id="frOut"></div>${SAFE}<p class="small" style="margin-top:12px">If something in your fridge looks or smells off, or you aren’t sure how old it is, throw it out.</p></div>`;
};

/* Ticking and choosing. */
document.addEventListener('change', e => {
  const n = e.target.dataset?.frc;
  if (n) fr.have = e.target.checked ? [...fr.have, n] : fr.have.filter(x => x !== n);
  else if (e.target.id === 'frUse') fr.use = e.target.value;
  else if (e.target.id === 'frMeal') fr.meal = e.target.value;
  else return;
  if (!fr.have.includes(fr.use)) fr.use = '';
  frSave();
  frOut();
});

/* Asking for ideas. The AI sees your ingredients and what sounds good, and never your dietary needs. */
document.addEventListener('submit', async e => {
  if (e.target.id !== 'frAsk') return;
  e.preventDefault();
  const say = t => $('#frAsked') && ($('#frAsked').textContent = t);
  frMood = e.target.q.value.trim();
  if (!fr.have.length) return say('Add a few things from your fridge first.');
  say('Thinking it over…');
  const q = [frMood, fr.meal && MEAL[fr.meal][0], 'made with ' + fr.have.slice(0, 15).join(', ')].filter(Boolean).join('. ');
  frAi = (await smart(q)) || (frMood && near(frMood)) || null;
  say('');
  frOut();
  $('#frOut')?.scrollIntoView({ behavior: 'smooth' });
});

/* Typing. */
document.addEventListener('submit', e => {
  if (e.target.id !== 'frForm') return;
  e.preventDefault();
  const q = e.target.q,
    { got, left } = frWords(q.value),
    add = got.filter(x => !fr.have.includes(x));
  fr.have.push(...add);
  frSave();
  frTicks();
  frOut();
  $('#frMsg').textContent = [
    add.length ? `Added ${add.join(', ')}.` : got.length ? 'You already have that.' : '',
    left.length ? `We don’t know “${left.slice(0, 3).join('”, “')}” yet.` : ''
  ]
    .filter(Boolean)
    .join(' ');
  q.value = left.join(', ');
  q.focus();
});

/* Taking things out, showing more, and the shopping list. */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-fr]');
  if (!b) return;
  const { fr: a, v } = b.dataset;
  if (a === 'drop') fr.have = fr.have.filter(x => x !== v);
  else if (a === 'clear') {
    fr = { have: [], use: '', meal: fr.meal };
    frShow = {};
  } else if (a === 'more') {
    frShow[v] = (frShow[v] || 9) + 12;
    const n = $$('.frc', b.closest('section')).length;
    frOut();
    $$(`[data-fr="more"][data-v="${v}"]`).length;
    $$('#frOut section')
      .find(s => $$('.frc', s).length > n)
      ?.querySelectorAll('.frc .go')
      [n]?.focus();
    return;
  } else if (a === 'shop') {
    const s = st();
    let l = s.lists.find(x => x.n === 'Shopping');
    if (!l) s.lists.push((l = { id: nid(), n: 'Shopping', i: [] }));
    for (const t of v.split('|')) if (!l.i.some(x => x.t === t && !x.ok)) l.i.push({ t, ok: 0 });
    keepSt();
    b.textContent = 'Added to “Shopping”';
    b.disabled = true;
    return;
  }
  if (!fr.have.includes(fr.use)) fr.use = '';
  frSave();
  frTicks();
  frOut();
  $('#frGot button')?.focus({ preventScroll: true });
});
