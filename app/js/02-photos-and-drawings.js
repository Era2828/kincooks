/* ============================================================================
   KINCOOKS  |  PHOTOS AND DRAWINGS
   Photo credits and licenses, the hand-drawn plates, and the code that decides which picture a recipe gets.
   ============================================================================
   In this file:
     P         Photo credits: [file, photographer, license, caption].
     WANTED    Dishes still waiting for a true photo.
     AI        Pictures made with AI, for dishes with no accurate free photo.
     AIKC      More of them, kept on the KinCooks WordPress site.
     AIIMG     The newest ones, kept in app/img/dishes.
     lic       Link to a photo’s license.
     file      Link to a photo’s original page.
     G         The hand-drawn food. Each entry is an SVG picture seen from above.
     plateSvg  Puts a drawing on a plate.
     DRAW      Which drawing goes with which kind of food.
     arm       One reaching arm, in a chosen skin tone and sleeve.
     ARMS      The four arms around the home page table.
     FOLDER    Where each photo sits on Wikimedia’s image server.
     photoUrl  The web address of a photo.
     art       A food photo.
     aiNote    “Picture made with AI,” shown when someone taps that picture.
     shot      The credit line under a photo.
     okId      Checks that an uploaded file’s id looks right.
     media     Shows a photo or video that a cook uploaded.
     drawn     A drawing, for recipes with no photo.
     pic       Picks the best picture for a recipe: the cook’s, ours, a family photo, or a drawing.
     tile      A small picture for a country tile.
     drop      A dropdown with a photo, a title and a short line.
     dishes    Recipe links with small photos, for inside a dropdown.
   ============================================================================ */

/* Photo credits: [file, photographer, license, caption]. */
const P = {
  header: ['pexels:6210705', 'Tim Douglas', 'Pexels License', ''],
  gyoza: ["Chicken Gyoza - Rawlab Juice & Tea 2025-07-12.jpg", "Andy Li", "CC0", "Shown: gyoza"],
  loaf: ["Irish soda bread (25292114472).jpg", "Jim Lukach", "CC BY 2.0", ""],
  farl: ["Caras Homemade Soda Bread (5382756785).jpg", "Jules Morgan", "CC BY 2.0", ""],
  chapati: ["Chapati kenya.jpg", "safaritravelplus", "CC0", ""],
  tortilla: ["Flour Tortillas 001.jpg", "Ocdp", "CC0", ""],
  flatbread: ["Scallion Flatbread (140491301).jpeg", "J Doll", "CC BY 3.0", "Shown: scallion flatbread"],
  kheer: ['Kheer.jpg', 'stu spivack', 'CC BY-SA 2.0', ''],
  arroz: ["Risgrynsgröt.jpg", "Caesar", "CC BY-SA 3.0", "Shown: a Swedish version, also topped with cinnamon"],
  sutlac: ["Sütlaç in Ankara.jpg", "E4024", "CC BY-SA 4.0", ""],
  pudding: [
    'Kheer with condensed milk..JPG',
    'Shivangisj',
    'CC BY-SA 4.0',
    'Shown: an Indian version topped with nuts'
  ],
  partyjollof: ["A Nigeria Jollof Rice with chicken.jpg", "Ei'eke", "CC BY-SA 4.0", ""],
  jollof: ['Jollof Rice with Stew.jpg', 'Noahalorwu', 'CC BY-SA 4.0', ''],
  coconut: ["Coconut ladoo 9-12-2026 (25 of 26).jpg", "Wheeler Cowperthwaite", "CC BY 2.0", ""],
  moussaka: ["Moussaka du chef à la béchamel gratinée (Du Conseil à l'assiette) septembre 2021.jpg", "Benoît Prieur", "CC0", ""],
  harira: ["Marokańska Harira z dodatkami.jpg", "AxlsPacific", "CC BY-SA 4.0", ""],
  padthai: ['Phat Thai kung Chang Khien street stall.jpg', 'Takeaway', 'CC BY-SA 3.0', ''],
  empanada: ['Tapa de empanadillitas.JPG', 'Tamorlan', 'CC BY 3.0', 'Shown: small Spanish empanadillas'],
  alfajor: ['AlfajoresP1115215 02.jpg', 'Alex Lozupone', 'CC BY 4.0', ''],
  shakshuka: ['Shakshuka by Calliopejen1.jpg', 'Calliopejen1', 'CC BY-SA 3.0', ''],
  mole: ['ChickRedMole.JPG', 'AlejandroLinaresGarcia', 'CC BY-SA 4.0', ''],
  paella: ["Paella de marisco 01.jpg", "Manuel M. Vicente", "CC BY 2.0", ""],
  biryani: ['"Hyderabadi Dum Biryani".jpg', 'Mahi Tatavarty', 'CC BY-SA 4.0', ''],
  risalamande: ['Risalamande, a Danish Christmas dessert.jpg', 'Lorie Shaull', 'CC BY-SA 4.0', ''],
  momo: ["Chicken Momo with Chilly Sauce.jpg", "Gaurav Dhwaj Khadka", "CC BY-SA 4.0", ""],
  pierogi: ['Pierogi z masłem - 2023.03.31.jpg', 'Aw58', 'CC BY-SA 4.0', ''],
  pelmeni: ['Pelmeni Russian.jpg', 'Eugene Kim', 'CC BY 2.0', ''],
  tamal: ["Tamales in Clarksdale, MS.jpg", "Southern Foodways Alliance", "CC BY 2.0", "Shown: Mississippi Delta tamales"],
  maamoul: ["Ma'amoul Filled with Dates and Nuts.jpg", "روتانا", "CC BY 4.0", ""],
  muerto: ["Miquiztlaxcalli.JPG", "Fluence", "Public domain", ""],
  tresleches: ["Porción de Tres Leches (Perú).JPG", "Dtarazona", "Public domain", ""],
  applepie: ['Apple pie 14.jpg', 'Shisma', 'CC BY 4.0', ''],
  bobotie: ['Bobotie, South African dish.jpg', 'Olga Ernst', 'CC BY-SA 4.0', ''],
  borscht: ['Borscht served.jpg', 'liz west', 'CC BY 2.0', ''],
  croissant: ["Croissant-p1010370.jpg", "Rama", "CC BY-SA 2.0 fr", ""],
  wellington: ['Beef Wellington 2019.jpg', 'Snielsen1112', 'CC BY-SA 4.0', ''],
  chilaquiles: [
    'Chilaquiles at the Grand Cantina, Windsor, Ontario, 2025-09-01 04.jpg',
    'Chris Woodrich',
    'CC BY-SA 4.0',
    ''
  ],
  spanakopita: ['Spanakopita.jpg', 'Alpha', 'CC BY-SA 2.0', ''],
  buche: ["Buche de Noel (Yule Log).jpg", "Mitantig", "CC BY-SA 4.0", ""],
  cookies: ["Happy big children party on christmas dinner in dining room that decorated with christmas cakes and gifts. (49159900788).jpg", "Nenad Stojkovic", "CC BY 2.0", ""],
  treecookies: ["Gingerbread Cookies on Table.jpg", "GutMaze", "CC BY-SA 4.0", "Shown: decorated gingerbread"],
  ladoo: ['Coconut Laddoo 5.jpg', 'Urvi Yagnik', 'CC BY-SA 4.0', ''],
  jiaozi: ["Jiaozi GS CN.jpg", "Emcc83", "CC BY-SA 4.0", ""],
  'x-7287716': [
    'pexels:7287716',
    'Anna Tarazevich',
    'Pexels License',
    'Shows the dish, not this exact recipe'
  ],
  'x-39411696': [
    'pexels:39411696',
    'jesoncabilic',
    'Pexels License',
    'Shows the dish, not this exact recipe'
  ],
  'x-16975174': ['pexels:16975174', 'nadin-sh', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-9738982': [
    'pexels:9738982',
    'iamabdullahsheik',
    'Pexels License',
    'Shows the dish, not this exact recipe'
  ],
  'x-20522409': ['pexels:20522409', 'jose-prada', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-955137': ['pexels:955137', 'Catscoming', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-17725873': ['pexels:17725873', 'Chente8888', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-5848530': [
    'pexels:5848530',
    'Polina Tankilevitch',
    'Pexels License',
    'Shows the dish, not this exact recipe'
  ],
  'x-32083367': ['pexels:32083367', 'valeriya', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-34912738': ['pexels:34912738', 'noam-k-lna', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-7287696': [
    'pexels:7287696',
    'Anna Tarazevich',
    'Pexels License',
    'Shows the dish, not this exact recipe'
  ],
  'x-30169389': ['pexels:30169389', 'picswithjer', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-5662362': [
    'pexels:5662362',
    'Ekaterina Bolovtsova',
    'Pexels License',
    'Shows the dish, not this exact recipe'
  ],
  'x-8633662': ['pexels:8633662', 'lauren-heaton', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-27848148': [
    'pexels:27848148',
    'jessica-bonafede',
    'Pexels License',
    'Shows the dish, not this exact recipe'
  ],
  'x-34941734': ['pexels:34941734', 'camerosinb', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-39632184': ['pexels:39632184', 'Zahara', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-14839145': ['pexels:14839145', 'Mosslens', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-15265270': ['pexels:15265270', 'Mikegz', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-31116125': ['pexels:31116125', 'Kate L', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-29646620': [
    'pexels:29646620',
    'Nathanjhilton',
    'Pexels License',
    'Shows the dish, not this exact recipe'
  ],
  'x-797761': ['pexels:797761', 'Catscoming', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-34567494': [
    'pexels:34567494',
    'tanhatamannasyed',
    'Pexels License',
    'Shows the dish, not this exact recipe'
  ],
  'x-4661982': ['pexels:4661982', 'marinautrabo', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-37287422': [
    'pexels:37287422',
    'thefindipinxels',
    'Pexels License',
    'Shows the dish, not this exact recipe'
  ],
  'x-28503583': [
    'pexels:28503583',
    'nano-erdozain',
    'Pexels License',
    'Shows the dish, not this exact recipe'
  ],
  'x-34683320': ['pexels:34683320', 'undo-kim', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-31582169': [
    'pexels:31582169',
    'markus-winkler',
    'Pexels License',
    'Shows the dish, not this exact recipe'
  ],
  'x-34668500': ['pexels:34668500', 'undo-kim', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-35375008': ['pexels:35375008', 'faro', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-4870486': [
    'pexels:4870486',
    'roman-odintsov',
    'Pexels License',
    'Shows the dish, not this exact recipe'
  ],
  'x-24243345': ['pexels:24243345', 'zahara', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-14179987': ['pexels:14179987', 'gonzalogfg', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-10949543': [
    'pexels:10949543',
    'vidalbalielojrfotografia',
    'Pexels License',
    'Shows the dish, not this exact recipe'
  ],
  'x-39646949': ['pexels:39646949', 'jessi-lopez', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-13689920': [
    'pexels:13689920',
    'Aloha Photo Studio',
    'Pexels License',
    'Shows the dish, not this exact recipe'
  ],
  'x-40108720': [
    'pexels:40108720',
    'Caleb Oquendo',
    'Pexels License',
    'Shows the dish, not this exact recipe'
  ],
  'x-36898430': ['pexels:36898430', 'Ani Coloca', 'Pexels License', 'Shows the dish, not this exact recipe'],
  'x-13238606': [
    'pexels:13238606',
    'capturedbyaugustine',
    'Pexels License',
    'Shows the dish, not this exact recipe'
  ],
  'x-41108658': [
    'pexels:41108658',
    'dini-adeesha',
    'Pexels License',
    'Shows the dish, not this exact recipe'
  ],
  'x-29961482': [
    'pexels:29961482',
    'prolificpeople',
    'Pexels License',
    'Shows the dish, not this exact recipe'
  ]
};

/* A photo for each linked recipe, under that recipe’s id: [file, photographer, license, caption]. */
Object.assign(P, {
  "r-malfatti-italian-spinach-ricotta-dumplings": ["Gnocchi di patate con rucola e Lard dArnad.jpg", "Fabio Ingrosso", "CC BY 2.0", "Shown: potato gnocchi with greens"],
  "r-siu-mai-shumai-steamed-dumplings": ["Leshan-style Shaomai at Huayanjie, Lize (20211119171902).jpg", "N509FZ", "CC BY-SA 4.0", ""],
  "r-easy-ricotta-gnocchi-with-creamy-mushroom-sauce": ["Liat Portal for Foodie Disorder - Ravioli with mushrooms and spinach in cream sauce.jpg", "HaJunkiyada", "CC BY-SA 4.0", "Shown: ravioli with mushrooms and cream"],
  "w-har-gow": ["Har Gow at Canal Luna restaurant, InterContinental Guangzhou Exhibition Center (20180923125523).jpg", "N509FZ", "CC BY-SA 4.0", ""],
  "w-ham-sui-gok": ["金勾咸水角 Salty pastry, 利苑酒家午市點心 Lei Garden Lunchtime Dim Sum SML.20120925.G12.00427 (8093317009).jpg", "See-ming Lee", "CC BY 2.0", ""],
  "w-sticky-rice-dumpling-shanghai-pork-zongzi": ["Two Zongzi.jpg", "Stevenliuyi", "CC BY-SA 4.0", ""],
  "F-homemade-potato-gnocchi": ["Gnocchi with mussels.jpg", "Armineaghayan", "CC BY-SA 4.0", "Shown: gnocchi with mussels"],
  "F-pan-fried-gnocchi": ["Wit and Wisdom - November 2025 - Sarah Stierch 02.jpg", "Sarah Stierch (Missvain)", "CC0", ""],
  "F-baked-gnocchi-with-kale-sausage": ["Sweet potato gnocchi (10693912404).jpg", "Ruth Hartnup", "CC BY 2.0", "Shown: sweet potato gnocchi"],
  "F-gnocchi-with-mushrooms": ["Potato gnocchi, aubergine arrabiata.jpg", "Siobhan Leachman", "CC0", "Shown: gnocchi with eggplant sauce"],
  "r-banana-bread-recipe": ["Banana bread slices.jpg", "Shisma", "CC BY 4.0", ""],
  "r-cheese-herb-garlic-quick-bread": ["Zwiebelbrot (10859915253).jpg", "Maja Dumat", "CC BY 2.0", "Shown: German onion bread"],
  "r-cinnamon-apple-bread": ["2021-11-03 16 55 30 A slice of Grace’s Pastries cranberry orange apple bread in the Dulles section of Sterling, Loudoun County, Virginia.jpg", "Famartin", "CC BY-SA 4.0", "Shown: apple bread with cranberry"],
  "r-pide-turkish-flat-bread": ["Turkish pide in a basket.jpg", "E4024", "CC BY-SA 4.0", ""],
  "r-cornbread-muffins": ["Cornbread muffins (8525483714).jpg", "jeffreyw", "CC BY 2.0", ""],
  "r-garlic-bread": ["Garlic bread - in pan, cooked.jpg", "Infrogmation of New Orleans", "CC BY-SA 2.0", ""],
  "r-cheese-garlic-crack-bread-pull-apart-bread": ["Soy Cheezy Monkey Bread (4224701990).jpg", "Vegan Feast Catering", "CC BY 2.0", "Shown: a cheesy monkey bread"],
  "r-easy-soft-flatbread-yeast": ["Rye and Potato rieska - 1.JPG", "Hellahulla", "CC BY-SA 4.0", "Shown: Finnish rieska flatbread"],
  "r-aloo-paratha-indian-potato-stuffed-flatbread": ["\"Amazing Aloo Paratha and Lovely Lassi\".jpg", "Mahi Tatavarty", "CC BY-SA 4.0", ""],
  "r-soft-no-knead-dinner-rolls": ["Bread-rolls.jpg", "Kerstin Riemer", "CC0", ""],
  "F-focaccia": ["Focaccia Crust.jpg", "Fred Benenson", "CC BY-SA 4.0", ""],
  "F-manoushe-recipe": ["Israeli zaatar manakeesh.jpg", "Nsaum75", "CC BY-SA 3.0", ""],
  "F-sourdough-bread": ["Home made sourdough cob.jpg", "Fæ", "CC BY-SA 4.0", ""],
  "F-cornbread-recipe": ["Yellow cornbread.jpg", "Calstanhope", "CC BY-SA 4.0", ""],
  "F-jalapeno-cheddar-cheese-bread": ["Sourdough bread - January 2026 - Sarah Stierch 01.jpg", "Sarah Stierch (Missvain)", "CC0", "Shown: a plain sourdough loaf"],
  "F-pumpkin-bread": ["Pumpkin Walnut Bread.jpg", "Cphackm", "CC BY-SA 4.0", ""],
  "r-tres-leches-cake": ["Tres Leches.jpg", "AndonicO", "CC BY 2.5", ""],
  "r-french-apple-cake-recipe": ["Apple-cranberry cake, Dortmund.jpg", "Gerda Arendt", "CC BY-SA 4.0", "Shown: apple cake with cranberries"],
  "r-birthday-cake": ["1 Year Anniversary at Valley Bar + Bottle - Sarah Stierch 06.jpg", "Sarah Stierch (Missvain)", "CC BY 4.0", ""],
  "r-pistachio-cake": ["Double crumble pistachio cake (1).jpg", "Fumikas Sagisavas", "CC0", ""],
  "r-basque-cheesecake": ["Blueberry Basque cake.jpg", "Fumikas Sagisavas", "CC0", "Shown: a blueberry version"],
  "r-honey-cake": ["IC 510 Košice - Wien (43381543765).jpg", "Dining Car", "CC BY-SA 2.0", "Shown: a layered honey cake"],
  "r-black-forest-cake": ["Black Forest Cake with cherries (KETO, LCHF, Low Carb, Gluten free, FIT) - 52774791229.jpg", "Ewelina Podrez-Siama", "CC BY 2.0", ""],
  "r-pineapple-upside-down-cake": ["Upside-down cake.jpg", "Lazarus000", "CC BY-SA 4.0", ""],
  "r-christmas-cake-moist-easy-fruit-cake": ["Christmas cake (8369363664).jpg", "James Petts", "CC BY-SA 2.0", ""],
  "r-coffee-cake-with-cinnamon-streusel": ["Vegan Almond Toffee Cake Cut and Stacked (3938669388).jpg", "Vegan Feast Catering", "CC BY 2.0", "Shown: almond toffee cake"],
  "r-best-pound-cake": ["Almond pound cake, angled profile.jpg", "Kimberly Vardeman", "CC BY 2.0", ""],
  "F-carrot-cake-recipe": ["Slice of gluten-free carrot cake, April 2005.jpg", "Cassidy", "CC BY-SA 2.0", ""],
  "F-strawberry-shortcake": ["Strawberry shortcake on white plate, March 2009.jpg", "Megan Chromik", "CC BY-SA 2.0", ""],
  "F-apple-cake": ["Apple juicy cake (1).jpg", "Roozitaa", "CC BY-SA 4.0", ""],
  "F-vegan-meyer-lemon-coconut-bundt-cake": ["7-up pound cake with dripping glaze.jpg", "alanagkelly", "CC BY-SA 2.0", "Shown: a glazed lemon-lime bundt"],
  "F-olive-oil-cake": ["Slice of Lemon Cake.jpg", "Whoisjohngalt", "CC BY-SA 4.0", "Shown: a simple lemon cake"],
  "F-pumpkin-cheesecake": ["Vegan Pumpkin Cheesecake (4118371419).jpg", "Veganbaking.net", "CC BY-SA 2.0", ""],
  "F-easy-flourless-chocolate-torte": ["Chocolate Cake Flourless (1).jpg", "CdnStar", "Public domain", ""],
  "F-lemon-poppy-seed-cake": ["Black tea pound cake (1).jpg", "Roozitaa", "CC BY-SA 4.0", "Shown: a speckled tea cake"],
  "F-blueberry-coffee-cake": ["Julia's Banana and Blueberry Cake with walnuts.jpg", "Alpha", "CC BY-SA 2.0", "Shown: blueberry and banana cake"],
  "F-huckleberry-cake": ["Almond, Lemon & Blueberry Cake - Garden Café Brighton 2025-05-01.jpg", "Andy Li", "CC0", "Shown: lemon and blueberry cake"],
  "F-cranberry-cake": ["Cranberry cake.jpg", "К.Артём.1", "CC BY-SA 4.0", ""],
  "r-apple-pie-recipe": ["Apple Pie (baked).jpg", "RoySmith", "CC BY-SA 4.0", ""],
  "r-pumpkin-pie": ["2021-01-01 16 57 28 A pumpkin pie with a slice removed in the Franklin Farm section of Oak Hill, Fairfax County, Virginia.jpg", "Famartin", "CC BY-SA 4.0", ""],
  "r-pecan-pie": ["Pecan Pie slice.jpg", "Kimberly Vardeman", "CC BY 2.0", ""],
  "r-chocolate-cream-pie": ["Slice of banoffee pie with vanilla ice cream and strawberries.jpg", "Sarah", "CC BY 2.0", "Shown: banoffee pie"],
  "F-apple-pie-recipe": ["Apple pie with Thanksgiving turkey crust motif.jpg", "Myotus", "CC BY 4.0", ""],
  "F-blackberry-pie": ["Blackberry pie and ice cream, 2006.jpg", "Rei", "CC BY-SA 3.0", ""],
  "F-peach-skillet-pie": ["Strawberry, Nectarine, & Peach Pie 2.jpg", "@joefoodie", "CC BY 2.0", ""],
  "F-rustic-strawberry-galette-with-seeded-rye-crust": ["Strawberry almond galette.jpg", "Jo", "CC BY 2.0", ""],
  "F-plum-galette": ["Peach blueberry and alpine strawberry galette.jpg", "Forest Starr and Kim Starr", "CC BY 2.0", "Shown: a peach and berry galette"],
  "F-berry-tart-with-shortbread-crust": ["Summer Berry Pie, August 2009.jpg", "Kimberly Vardeman", "CC BY 2.0", ""],
  "F-rhubarb-tart": ["Rhubarb tart.jpg", "Colonel Warden", "CC BY-SA 3.0", ""],
  "C-naturally-sweetened-pecan-pie-recipe": ["Revenge Pies Pecan Pie (35717241722).jpg", "Willis Lam", "CC BY-SA 2.0", ""],
  "F-tomato-tart": ["Préparation d'une tarte à la tomate (06) - sortie du four.jpg", "Benoît Prieur", "CC0", ""],
  "F-chicken-pot-pie-with-biscuits": ["E Lansing Grand Traverse Pie Chicken Pot Pie.jpg", "Infrogmation of New Orleans", "CC BY-SA 2.5", ""],
  "F-spanakopita-pie": ["Gatimetradicionale.jpg", "Gatimetradicionale", "CC BY-SA 4.0", ""],
  "F-cottage-pie": ["Shepherd's Pie (8227698373).jpg", "Sodanie Chea", "CC BY 2.0", ""],
  "r-easy-french-apple-tart": ["French apple tart by Gaeten Lee.jpg", "Gaetan Lee", "CC BY 2.0", ""],
  "r-flan-patissier-french-custard-tart": ["Flan 2.jpg", "Comedora", "CC BY-SA 4.0", ""],
  "r-blueberry-tart-with-almond-filling": ["Blueberry tart (8765864661).jpg", "pelican", "CC BY-SA 2.0", ""],
  "r-pistachio-pear-tart": ["Almond pear torte (8218960345).jpg", "Tim Sackton", "CC BY-SA 2.0", "Shown: almond pear torte"],
  "r-salted-caramel-tart": ["Caramel Chocolate Tart (38380007766).jpg", "Prayitno", "CC BY 2.0", ""],
  "r-peanut-butter-caramel-pie": ["Peanut butter pie.jpg", "Edsel Little", "CC BY-SA 2.0", ""],
  "r-family-meat-pie": ["Homemade meat pie.jpg", "davidsilver", "CC BY-SA 2.0", ""],
  "r-chicken-and-leek-pie": ["Chicken and mushroom pie, with peas and potatoes - London, UK.jpg", "Daderot", "CC0", "Shown: chicken and mushroom pie"],
  "r-french-mushroom-tart": ["Tarta z polskimi grzybami lesnymi (2).JPG", "MOs810", "CC BY-SA 4.0", ""],
  "C-raspberry-hand-pies-recipe": ["Peach Fried Pies (7623695898).jpg", "Ralph Daily", "CC BY 2.0", "Shown: peach hand pies"],
  "F-vegan-tart": ["Tart with strawberry and blueberries.jpg", "Shisma", "CC BY 4.0", ""],
  "F-roasted-fig-tart-with-honey-and-mascarpone": ["Fig tart with whipped cream on a plate, detail, March 2010.jpg", "jules", "CC BY 2.0", ""],
  "F-asparagus-tart": ["Torta salata asparagi e gamberetti.jpeg", "ilaria", "CC BY 2.0", "Shown: an asparagus and shrimp tart"],
  "r-chocolate-crinkle-cookies": ["Chocolate Cookies.jpg", "Astra8", "CC BY-SA 4.0", ""],
  "r-the-chocolate-chip-cookies-of-my-dreams": ["Chocolate chip cookies on cutting board.jpg", "Mshuang2", "CC0", ""],
  "r-nutella-stuffed-cookies": ["Very chocolate chip-filled cookies (10483478504).jpg", "Ruth Hartnup", "CC BY 2.0", "Shown: chocolate-filled cookies"],
  "r-cretan-biscuits-greek-almond-cookies": ["Almond chocolate chip cookies, June 2009.jpg", "Whitney", "CC BY 2.0", "Shown: almond cookies with chocolate chips"],
  "r-christmas-cookies-vanilla-biscuits": ["Hausgemachte Vanillekipferl.jpg", "Olivia Fries", "CC BY-SA 4.0", "Shown: Austrian vanilla crescents"],
  "r-italian-almond-cookies-ricciarelli": ["Ricciarelli from Siena-2.jpg", "Shaw, edited by Saibo", "CC BY-SA 2.0", ""],
  "r-best-easy-peanut-butter-cookies": ["Peanut Butter Cookies (4001330658).jpg", "Katrin Gilger", "CC BY-SA 2.0", ""],
  "r-white-chocolate-macadamia-nut-cookies": ["2026-06-14 16 33 22 Cashew and macadamia nut cookie in Westampton Township, Burlington County, New Jersey.jpg", "Famartin", "CC BY-SA 4.0", ""],
  "B-classic-vegan-chocolate-chip-cookies-1-bowl": ["Plate of chocolate chip cookies, ready to munch.jpg", "The-Wuje", "CC BY-SA 4.0", ""],
  "B-gluten-free-chocolate-crinkle-cookies-vegan": ["Costeaux Petaluma - December 2023 - Sarah Stierch 06.jpg", "Sarah Stierch (Missvain)", "CC BY 4.0", ""],
  "B-1-bowl-snickerdoodle-cookies-vegan-gf": ["Vegan Snickerdoodles.jpg", "Brisbane Falling", "CC BY 2.0", ""],
  "C-mexican-wedding-cookies": ["Almond Moon Cookies on a plate.jpg", "Whitney", "CC BY 2.0", "Shown: sugar-dusted almond cookies"],
  "C-peanut-butter-blossoms": ["Peanut Butter ^ Chocolate Cookies - Flickr - joe.oconnell.jpg", "Joseph O'Connell", "CC BY-SA 2.0", ""],
  "C-thumbprint-cookies-recipe": ["Hallongrotta.JPG", "Artifex", "Public domain", "Shown: Swedish raspberry thumbprints"],
  "C-monster-cookies-recipe": ["Chocolate Chip Oatmeal Cookies detail.jpg", "Lara", "CC BY 2.0", "Shown: oatmeal chocolate chip cookies"],
  "C-healthy-gingerbread-cookies": ["015 Christmas gingerbread cookies in Austria - Austrian Christmas food.jpg", "Marek Ślusarczyk (Tupungato)", "CC BY 3.0", ""],
  "r-lasagna": ["Lasagna with minced meat, Brisbane.jpg", "Chris Olszewski", "CC BY-SA 4.0", ""],
  "r-baked-mac-and-cheese": ["Baked macaroni and cheese 1.jpg", "Martin", "CC BY 2.0", ""],
  "r-one-pan-portuguese-chicken-and-potato-bake": ["Roasted Chicken, Butterflied, on Potatoes, Baking Pan 01.jpg", "Michael J. Bennett", "CC BY-SA 3.0", ""],
  "r-cottage-pie": ["Shepherds pie - The Kew Greenhouse Cafe 2025-05-14.jpg", "Andy Li", "CC0", ""],
  "r-shepherds-pie": ["Shepherds-pie---2023-11-02.jpg", "RuinDig/Yuki Uchida", "CC BY 4.0", ""],
  "r-chicken-pot-pie": ["Chicken pot pie - Cambridge, MA.jpg", "Daderot", "CC0", ""],
  "r-fish-pie": ["Fish pie and greens - Auckland, New Zealand.jpg", "Daderot", "CC0", ""],
  "r-pastel-de-choclo-chilean-corn-and-beef-casserole": ["Pastel de choclo 01.JPG", "Marco Antonio Correa Flores", "CC BY-SA 4.0", ""],
  "r-chicken-beans-casserole-chicken-cassoulet-recipe": ["Bowl of cassoulet.JPG", "BrokenSphere", "CC BY-SA 3.0", ""],
  "r-tuna-mornay-casserole-pasta-bake": ["Veggie pasta bake (4024207966).jpg", "Karen and Brad Emerson", "CC BY 2.0", "Shown: a veggie pasta bake"],
  "r-green-bean-casserole": ["Green bean casserole.jpg", "Rick Kimpel", "CC BY-SA 2.0", ""],
  "r-creamy-corn-casserole": ["Pastel de choclo (tray).jpg", "E4024", "CC BY-SA 4.0", "Shown: a Chilean corn bake"],
  "r-mexican-lasagna-enchilada-stack": ["Festival de la Enchilada 59.jpg", "Lameirasb", "CC BY-SA 4.0", "Shown: enchiladas"],
  "r-baked-spinach-ricotta-rotolo": ["Cannelloni ready to eat (504724484).jpg", "Francis Bijl", "CC BY 2.0", "Shown: cannelloni"],
  "F-lasagna-recipe": ["Lasagna (1).jpg", "jeffreyw", "CC BY 2.0", ""],
  "F-vegetable-lasagna": ["Lasagne - stonesoup.jpg", "jules / stonesoup", "CC BY 2.0", ""],
  "F-eggplant-parmesan": ["Parmigiana di melanzane.jpg", "Schellenberg", "CC BY-SA 4.0", ""],
  "F-classic-green-bean-casserole": ["2020-11-26 04 21 45 A sample of Wegman's green bean casserole in the Dulles section of Sterling, Loudoun County, Virginia.jpg", "Famartin", "CC BY-SA 4.0", ""],
  "F-enchilada-casserole": ["Enchiladas con salsa roja.jpg", "Dahyana Yasada R. R.", "CC BY-SA 4.0", "Shown: enchiladas in red sauce"],
  "F-sweet-potato-casserole": ["Whole Foods mashed sweet potatoes - November 2023 - Sarah Stierch.jpg", "Sarah Stierch (Missvain)", "CC BY 4.0", "Shown: mashed sweet potatoes, before the topping"],
  "C-baked-mostaccioli": ["Baked Ziti (13966884849).jpg", "Prayitno", "CC BY 2.0", "Shown: baked ziti"],
  "r-korean-beef-bulgogi-rice-bowls-the-easy-way": ["Spicy honey chicken Korean Bulgogi, Arirang Cannington, 2025 (01).jpg", "Bahnfrend", "CC BY-SA 4.0", "Shown: a chicken bulgogi bowl"],
  "r-portuguese-chicken-and-rice-one-pot-recipe": ["Arroz con pollo a la chorrera.jpg", "El Mono Español", "CC BY-SA 4.0", "Shown: arroz con pollo"],
  "r-jamaican-rice-and-peas": ["Jamaican rice and peas 1.jpg", "Xaymacan", "CC BY-SA 4.0", ""],
  "r-one-pot-mexican-chicken-rice": ["Arroz con pollo peruano.jpg", "MiguelAlanCS", "CC BY-SA 4.0", "Shown: Peruvian arroz con pollo"],
  "r-korean-kimchi-fried-rice": ["Kimchi fried rice 1.jpg", "Stacy Spensley", "CC BY 2.0", ""],
  "r-pineapple-fried-rice-thai": ["Fried Rice in Pineapple.jpg", "kawaiikiri", "CC BY-SA 2.0", ""],
  "r-oven-baked-chicken-and-rice": ["Liat Portal for Foodie Disorder - Israeli Home Cooking Plate with Chicken Rice and Peas.jpg", "HaJunkiyada", "CC BY-SA 4.0", "Shown: baked chicken with rice and peas"],
  "r-bibimbap": ["Korean.food-Bibimbap-02.jpg", "abex", "CC BY-SA 2.0", ""],
  "r-jewelled-rice-pilaf": ["Morasa Poló - Maria Stile.JPG", "Tamorlan", "CC BY-SA 3.0", ""],
  "r-kedgeree": ["Kedgeree.jpg", "Justinc", "CC BY-SA 2.0", ""],
  "r-one-pot-moussaka-beef-rice-pilaf": ["Polu.jpg", "Mizu basyo", "CC BY-SA 3.0", "Shown: a Central Asian pilaf"],
  "F-spanish-rice": ["Mexican rice 144235.jpg", "Ralf Peter Reimann", "CC BY-SA 2.0", ""],
  "F-pineapple-fried-rice": ["Thai-style Fried Rice in Pineapple.jpg", "Ceeseven", "CC BY-SA 3.0", ""],
  "F-nasi-goreng-indonesian-fried-rice": ["Nasi goreng indonesia.jpg", "Helito", "CC BY-SA 4.0", ""],
  "F-middle-eastern-rice": ["পোলাও.jpg", "Dolon Prova", "CC BY-SA 4.0", "Shown: a South Asian polao"],
  "F-persian-chicken-with-chelow-and-yogurt-sauce": ["Persian rise and chicken (1713672238).jpg", "Titanas", "CC BY-SA 2.0", ""],
  "F-mexican-chicken-and-rice": ["Arroz-con-Pollo.jpg", "Kobako", "CC BY-SA 2.5", "Shown: arroz con pollo"],
  "r-hungarian-goulash-recipe": ["02026 Pulled beef goulash on collagen bone broth.jpg", "Auctor quaerendae", "CC BY-SA 4.0", ""],
  "r-moroccan-harira-soup-with-lamb": ["Harira..JPG", "Miansari66", "CC0", ""],
  "r-minestrone-soup": ["Minestrone with roasted salmon.jpg", "o.tacke", "CC0", "Shown: minestrone with salmon added"],
  "r-vietnamese-chicken-pho-soup-pho-ga": ["Vietnamese Pho.jpg", "Nowforever", "CC BY-SA 4.0", ""],
  "r-classic-pumpkin-soup": ["Pumpkin soup at Pizzeria Ristorante \"O Sole Mio\", Mielec, Poland.jpg", "Kgbo", "CC BY-SA 4.0", ""],
  "r-lentil-soup": ["Bowl of lentil soup with green and red lentils.jpg", "Whoisjohngalt", "CC BY-SA 4.0", ""],
  "r-leek-and-potato-soup": ["Mmm... potato leek soup (5849815506).jpg", "jeffreyw", "CC BY 2.0", ""],
  "r-vegetable-beef-soup": ["Gyujiru at Kunigami Village Industrial Festival 202601.jpg", "Kugel", "CC BY-SA 4.0", "Shown: a Japanese beef and vegetable soup"],
  "r-pea-and-ham-soup": ["Quebecois Pea Soup.png", "Cnrowley", "CC BY-SA 4.0", ""],
  "r-easy-broccoli-cheese-soup": ["Cream of broccoli soup.jpg", "Alpha", "CC BY-SA 2.0", ""],
  "r-tom-yum-soup-thai": ["Bangkok 9 - July 2024 - Sarah Stierch 05.jpg", "Sarah Stierch (Missvain)", "CC0", ""],
  "r-laksa-soup": ["Thai laksa dish at Yim Thai Yeronga, Queensland.jpg", "Chris Olszewski", "CC BY-SA 4.0", ""],
  "r-fish-chowder-soup": ["Chowder.jpg", "jeffreyw", "CC BY 2.0", ""],
  "r-thai-coconut-pumpkin-soup": ["Pumpkin soup in set of dinner.jpg", "Geoffreyrabbit", "CC BY-SA 4.0", ""],
  "r-chicken-and-sweet-corn-soup-with-noodles": ["Chicken sweet corn soup.jpg", "Thamizhpparithi Maari", "CC BY-SA 4.0", ""],
  "F-italian-wedding-soup": ["Wedding soup.jpg", "GeeJo", "CC BY-SA 2.0", ""],
  "F-thai-coconut-noodle-soup-khao-soi": ["Chiang Mai - Khao Soi Khun Yai - ข้าวซอยคุณยาย เชียงใหม่ (2026) - IMG 04.jpg", "Chainwit.", "CC BY 4.0", ""],
  "F-minestrone-soup": ["Minestrone soup (2).jpg", "Robert Judge", "CC BY 2.0", ""],
  "F-lasagna-soup": ["Beef and barley soup with tomatoes and ditalini pasta.jpg", "jeffreyw", "CC BY 2.0", "Shown: a tomato soup with beef and pasta"],
  "C-best-lentil-soup-recipe": ["20221217 lentil soup Katowice Panewniki.jpg", "Abraham", "CC BY-SA 4.0", ""],
  "C-vegetarian-tortilla-soup": ["2014-365-354 Mmmmm Tortilla Soup (16068977505).jpg", "cogdogblog", "CC BY 2.0", ""],
  "r-one-pan-mongolian-beef-noodles-with-broccoli": ["Beef Pad See Eiw Noodles, Egg, Chinese Broccoli ($10.95).jpg", "Lou Stejskal", "CC BY 2.0", "Shown: Thai beef noodles with broccoli"],
  "r-thai-glass-noodles-pad-woon-sen": ["Fried cellophane noodles with shrimp Pad woon sen kung.jpg", "Sakurai Midori", "CC BY-SA 3.0", ""],
  "r-hokkien-noodles": ["KL hokkien mee.jpg", "brown_colour", "CC BY 2.0", ""],
  "r-singapore-vermicelli-noodles-with-chicken": ["Vegan Singapore-Style Noodles (cropped).jpg", "Shu-Chun Chuang", "CC BY-SA 4.0", "Shown: a vegan version"],
  "r-garlic-noodles": ["Crustacean Beverly Hills Garlic Noodles.jpg", "Crustacean Beverly Hills", "CC0", ""],
  "r-japchae-korean-noodles": ["Korean cuisine-Japchae-04.jpg", "Alan Chan", "CC BY-SA 2.0", ""],
  "r-vietnamese-pork-noodle-bowls": ["Bún Thịt Nướng Chả Giò.JPG", "Calvin Neonardi", "CC BY-SA 3.0", ""],
  "r-spicy-sichuan-pork-noodles": ["Zhajiangmian in Handan.jpg", "我乃野云鹤", "CC BY-SA 4.0", "Shown: zhajiangmian, noodles with pork sauce"],
  "r-thai-stir-fried-noodles-pad-see-ew": ["Sriwan KuayTiow.JPG", "Jpatokal", "CC BY-SA 4.0", ""],
  "r-mie-goreng": ["Mi Goreng GM.jpg", "Gunawan Kartapranata", "CC BY-SA 3.0", ""],
  "r-dan-dan-noodles-spicy-sichuan-noodles": ["Dandanmian in Chengdu (20180218142856).jpg", "N509FZ", "CC BY-SA 4.0", ""],
  "r-crispy-noodles-with-chicken": ["Crispy chow mein of Hidakaya.jpg", "毒島みるく", "CC0", ""],
  "r-one-pan-baked-butter-chicken": ["Chicken makhani.jpg", "stu_spivack", "CC BY-SA 2.0", ""],
  "r-one-tray-moroccan-baked-chicken-with-chickpeas": ["Moroccan Roasted Chicken (Djaj B’Daghmira), prepared for a family gathering.jpg", "Haliag", "CC BY-SA 4.0", ""],
  "r-pasta-alla-norma-eggplant-pasta": ["Noto, Cavatelli pomodoro ricotta salata (cropped).jpg", "Guillaume Flambeau Von Uslar", "CC BY 2.0", "Shown: cavatelli with tomato and ricotta salata"],
  "F-longevity-noodles": ["Fisherman yi mein in dong yuan.jpg", "Peachyeung316", "CC BY-SA 4.0", ""],
  "F-drunken-noodles-pad-kee-mao": ["Sen yai phat khi mao.jpg", "Takeaway", "CC BY-SA 3.0", ""],
  "F-singapore-noodles": ["Singapore-style noodles from Queen House.jpg", "Suiren2022", "CC BY-SA 4.0", ""],
  "F-soba-noodles-recipe": ["Soba noodles with vegetables, Brisbane.jpg", "Kgbo", "CC BY-SA 4.0", ""],
  "F-lo-mein": ["Lo Mein American Style.JPG", "Eric T Gunther", "CC BY-SA 3.0", ""],
  "C-veggie-sesame-noodles-recipe": ["Noodles with sesame sauce before stirring (20220726112356).jpg", "N509FZ", "CC BY-SA 4.0", ""],
  "m-homemade-beef-tamales-recipe": ["Tamal con salsa criolla 2 31072010.jpg", "Dtarazona", "CC BY-SA 3.0", "Shown: a Peruvian tamal"],
  "m-pork-tamales": ["Chicken Tamales from Delta Fast Food.jpg", "LRD615", "CC BY-SA 2.0", "Shown: red Delta-style tamales"],
  "m-tamales-chicken-in-green-salsa": ["Taqueria Rosita - December 2024 - Sarah Stierch 10.jpg", "Sarah Stierch (Missvain)", "CC0", ""],
  "m-black-beans-tamales-recipe": ["Tamales calientitos.jpg", "Nancy Denisse Mendoza Quintana", "CC BY-SA 4.0", "Shown: a pot of tamales"],
  "m-mexican-sweet-tamales": ["Tamales Mexicanos sweet corn tamales 01.jpg", "Usernet123u", "CC BY-SA 4.0", ""],
  "m-chocolate-tamales-recipe": ["Tamal peruano.jpg", "Miguel Alan Córdova Silva", "CC BY-SA 4.0", "Shown: a savory Peruvian tamal"],
  "m-vegan-tamales": ["Tamal verde salado y dulce verde.jpg", "Alejandra Mendoza Santillan", "CC BY-SA 4.0", "Shown: green tamales, savory and sweet"],
  "m-crab-empanadas-recipe": ["Empanadas venezolanas.jpg", "Periodismodepaz", "CC BY 4.0", "Shown: Venezuelan empanadas"],
  "m-empanadas-de-calabaza-pumpkin-turnover": ["Salteñas de Bolivia.jpg", "EEJCC", "CC BY-SA 4.0", "Shown: Bolivian salteñas"],
  "k-sweet-pineapple-tamales-tamales-de-pina": ["Tamal de pollo en salsa verde y tamal de res en salsa roja, acompañados con una taza de café.jpg", "Vonc-de-Wikip", "CC BY-SA 4.0", "Shown: tamales with coffee"],
  "k-green-chicken-tamales-tamales-verdes-de-pollo": ["Green tamal.jpg", "Daniela Magallán Ramírez", "CC BY-SA 4.0", ""],
  "k-rhubarb-baked-empanadas": ["Empanada - Stu Spivack.jpg", "stu_spivack", "CC BY-SA 2.0", "Shown: savory empanadas"],
  "r-polish-cabbage-rolls-golabki-recipe": ["Gołąbki - 10.02.2026.jpg", "Aw58", "CC BY 4.0", ""],
  "r-vietnamese-rice-paper-rolls-spring-rolls": ["Spring rolls with peanut sauce.jpg", "T.Tseng", "CC BY 2.0", ""],
  "r-spring-rolls": ["Deep Fried Spring Roll.jpg", "Hiroooooo", "CC BY-SA 4.0", ""],
  "F-smoked-chicken-enchiladas": ["Enchiladas en salsa verde.jpg", "Pequeño mar", "CC BY-SA 4.0", ""],
  "F-simple-chicken-enchiladas": ["Platón de enchiladas, arroz, nopales y cebollas.jpg", "Dahyana Yasada R. R.", "CC BY-SA 4.0", ""],
  "C-vegetarian-enchiladas-recipe": ["Enchiladas hidrocálidas veganas 2.jpg", "Luisalvaz", "CC BY-SA 4.0", ""],
  "C-vegetarian-breakfast-burritos-recipe": ["Burrito chihuahuense de chile verde.jpg", "Levi bernardo", "CC BY-SA 4.0", "Shown: burritos with green chile"],
  "r-devilled-eggs": ["Deviled Eggs - 3-23-08.jpg", "Marshall Astor", "CC BY-SA 2.0", ""],
  "r-shirred-eggs-baked-eggs": ["Spinach & Cheese Skillet Eggs.jpg", "Sannidhishetty", "CC BY-SA 4.0", ""],
  "r-fluffy-egg-white-omelette": ["FoodOmelete.jpg", "Renee Comet", "Public domain", "Shown: a classic folded omelette"],
  "r-poached-eggs": ["-2019-07-11 Poached egg with watercress on toast, Cromer.JPG", "Kolforn", "CC BY-SA 4.0", ""],
  "r-scrambled-eggs": ["Scrambed eggs.jpg", "Takeaway", "CC BY-SA 3.0", ""],
  "r-bacon-egg-breakfast-muffins": ["McD-Egg-McMuffin.jpg", "Evan-Amos", "Public domain", "Shown: an egg muffin sandwich"],
  "r-homemade-sausage-egg-mcmuffin": ["Ham, egg and cheese muffin.jpg", "jeffreyw", "CC BY 2.0", "Shown: a ham and egg version"],
  "r-healthy-egg-muffins": ["Mini mushroom and cheddar quiches, 2007.jpg", "Jessica Spengler", "CC BY 2.0", "Shown: mini mushroom and cheddar quiches"],
  "r-egg-foo-young": ["Egg Foo Young in Hong Kong.jpg", "Ceeseven", "CC BY-SA 4.0", ""],
  "r-shakshuka-baked-eggs": ["Shakshuka (12149680454).jpg", "Jeremy Keith", "CC BY 2.0", ""],
  "r-caprese-baked-eggs": ["Liat Portal for Foodie Disorder - Shakshuka with Mozzarella.jpg", "HaJunkiyada", "CC BY-SA 4.0", ""],
  "r-mexican-breakfast-tacos-chorizo-and-egg": ["Breakfast tacos 2018.jpg", "RightCowLeftCoast", "CC BY-SA 4.0", ""],
  "r-baked-vegetable-frittata": ["Frittata 04.jpg", "Key West Wedding Photography", "CC BY 2.0", ""],
  "r-sausage-bacon-country-breakfast-casserole": ["Sausage Breakfast Casserole.jpg", "MarkTraceur", "CC BY-SA 1.0", ""],
  "F-turkish-eggs": ["Çılbır with duck-fat sautéed Ramps (14826584557).jpg", "Premshree Pillai", "CC BY-SA 2.0", ""],
  "F-baked-eggs": ["Shakshuka (Unsplash).jpg", "Jarosław Ceborski", "CC0", "Shown: eggs baked in a skillet"],
  "F-breakfast-strata-with-mushrooms-caramelized-onions-goat-cheese-thyme": ["Finished sausage breakfast casserole.jpg", "MarkTraceur", "CC BY-SA 1.0", "Shown: a sausage breakfast casserole"],
  "C-perfect-scrambled-eggs": ["Scrambled eggs on toast - Floral Cafe 2026-02-25.jpg", "Andy Li", "CC0", ""],
  "C-egg-bites": ["Mini mushroom and cheddar quiches, 2007.jpg", "Jessica Spengler", "CC BY 2.0", "Shown: mini mushroom and cheddar quiches"],
  "C-favorite-fried-eggs-recipe": ["French fries and fried egg side by side on a plate.jpg", "Horacio Cambeiro", "CC BY-SA 3.0", "Shown: fried egg with fries"],
  "C-best-frittata-recipe": ["Papoutsakia Frittata 04.jpg", "Key West Wedding Photography", "CC BY 2.0", ""],
  "C-veggie-breakfast-sandwich-recipe": ["-2019-09-03 Fried egg on toasted muffin, Cromer.JPG", "Kolforn", "CC BY-SA 4.0", "Shown: a fried egg on a toasted muffin"],
  "F-shrimp-ceviche-verde": ["La Casa Restaurant - April 2023 - Sarah Stierch 10.jpg", "Sarah Stierch (Missvain)", "CC BY 4.0", ""],
  "F-korean-meatballs-recipe": ["Koofteh tabrizi.jpg", "Fabienkhan", "CC BY-SA 2.5", "Shown: Persian meatballs"],
  "F-sticky-asian-chicken-wings": ["Chicken Wings- It's been a while. Baton Rouge LA 2026.jpg", "Paul Lowry", "CC BY 4.0", ""],
  "F-stuffed-mushrooms": ["Stuffed portabella mushrooms, June 2009.jpg", "Stacy", "CC BY 2.0", ""],
  "F-tuna-tostada": ["Atun tostadas (43015501031).jpg", "T.Tseng", "CC BY 2.0", ""],
  "F-whipped-feta": ["Tirokafteri.jpg", "Alexander Baxevanis", "CC BY 2.0", "Shown: tirokafteri, a Greek feta dip"],
  "F-baked-feta-with-chickpeas": ["Baked feta pasta.jpg", "Delicious Adventures", "CC BY 3.0", "Shown: baked feta with tomatoes"],
  "F-lettuce-wraps": ["Thai style minced pork with lettuce wrap.jpg", "Peachyeung316", "CC BY-SA 4.0", "Shown: a Thai pork version"],
  "F-shrimp-saganaki": ["Γαρίδες σαγανάκι IMG 20230425 212334.jpg", "C messier", "CC BY-SA 4.0", ""],
  "C-7-layer-dip-recipe": ["Seven layer dip.jpg", "lauren", "CC BY 2.0", ""],
  "C-baked-feta-dip-recipe": ["Печени чери домати со фета.jpg", "Deodora333", "CC BY-SA 4.0", ""],
  "C-crispy-falafel-recipe": ["Falafel in Istanbul, Türkiye.jpg", "Sezenkerem", "CC0", ""],
  "r-spinach-and-artichoke-dip": ["Artichoke dip and pita chips.jpg", "FranHogan", "CC BY-SA 4.0", ""],
  "r-hot-buffalo-chicken-dip": ["Choriqueso at Lindo Mexico II - May 2024 - Sarah Stierch.jpg", "Sarah Stierch (Missvain)", "CC BY 4.0", "Shown: choriqueso, another hot cheese dip"],
  "r-queso-dip-mexican-cheese-dip": ["Lindo Mexico II - October 2023 - Sarah Stierch.jpg", "Sarah Stierch (Missvain)", "CC BY 4.0", ""],
  "r-homemade-french-onion-dip": ["Kiwi Dip.jpg", "Omelette flip", "CC BY-SA 4.0", "Shown: New Zealand onion dip"],
  "r-hot-corn-dip": ["La Mazateca - May 2024 - Sarah Stierch 03.jpg", "Sarah Stierch (Missvain)", "CC BY 4.0", "Shown: Mexican street corn in a cup"],
  "r-smoked-salmon-dip": ["Baia 02 07 2019-7 (33167447848).jpg", "BAIA", "CC BY-SA 2.0", "Shown: salmon canapés"],
  "r-greek-zucchini-tots-mini-fritters": ["Zucchini Fritters - Lunch at Yanyali Fehmi Lokantasi (6421047753).jpg", "William Neuheisel", "CC BY 2.0", "Shown: Turkish zucchini fritters"],
  "r-greek-meatballs": ["Tomato keftedes.jpg", "ArticCynda", "CC BY-SA 4.0", "Shown: tomato keftedes"],
  "r-pakora-indian-vegetable-fritters": ["Pakoras.jpg", "Unknown author", "Public domain", ""],
  "r-spinach-ricotta-puffs": ["Лиснато тесто со спанаќ и пица фил.jpg", "Viktorija N. Ivanov", "CC BY-SA 4.0", "Shown: spinach pastries"],
  "r-crispy-thai-pork-bites-with-sweet-chilli-sauce": ["DFC 5236- Crispy Thai-style fried pork on a bed of shredded cabbage, topped with fresh green chilies - a tasty street-food snack from Sattahip.jpg", "Pattaya Patrol", "CC BY-SA 4.0", ""],
  "r-chorizo-bites-in-sweet-spicy-sauce": ["Cazuela de chorizo - sshreeves.jpg", "Sarah Shreeves", "CC BY 2.0", ""],
  "r-crispy-korean-pancakes": ["Pajeon.jpg", "Brücke-Osteuropa", "CC0", ""],
  "C-baked-tostones-recipe": ["Tostones (49717562193).jpg", "やましこ", "CC BY-SA 2.0", ""],
  "C-baked-jalapeno-poppers-recipe": ["ABT Uncooked.jpg", "Charvett", "CC BY-SA 3.0", "Shown: poppers ready for the grill"],
  "F-skordalia": ["Skordalia.jpg", "Amymoni", "CC BY-SA 3.0", ""],
  "F-chimichurri-shrimp": ["Grilled Shrimp Skewers.jpg", "Eximiousincorp", "CC BY-SA 4.0", "Shown: grilled shrimp skewers"],
  "F-moroccan-lamb-tagine": ["Stew of Prunes and Mrat.jpg", "Greenvertone1", "CC BY-SA 4.0", ""],
  "F-chicken-korma": ["Chicken Korma.JPG", "Miansari66", "CC0", ""],
  "F-baked-eggplant-tikka-masala": ["Chicken tikka masala.jpg", "Michael Hays", "CC BY 2.0", "Shown: a chicken tikka masala"],
  "F-massaman-curry": ["Massaman curry of Matsuya (2).jpg", "毒島みるく", "CC0", ""],
  "F-thai-green-curry": ["Thai Green Curry with Rice.jpg", "Kenamparo", "CC BY-SA 4.0", ""],
  "F-grilled-jerk-chicken-and-peach-skewers": ["Jerk chicken as served july 05.jpg", "Secretlondon", "CC BY-SA 3.0", "Shown: jerk chicken"],
  "F-cuban-chicken-with-chili-roasted-yams": ["02023 0153 Roasted Chicken, Cucumber Salad and Potatoes.jpg", "Silar", "CC BY-SA 4.0", "Shown: roast chicken and potatoes"],
  "F-brazilian-fish-stew-aka-moqueca": ["Moqueca.jpg", "BR", "CC BY-SA 4.0", ""],
  "F-grilled-peruvian-chicken-with-green-sauce": ["Pollo a la brasa pierna con papas.JPG", "Dtarazona", "Public domain", ""],
  "F-how-to-make-pupusas": ["Pupusas from Grand Central Market in downtown Los Angeles, October 2026.jpg", "Superraptor123", "CC BY-SA 4.0", ""],
  "F-korean-tacos": ["Korean tacos 1.jpg", "brx0", "CC BY-SA 2.0", ""],
  "F-sumac-chicken-with-meyer-lemons": ["Musakhan served in Jerusalem, Israel.jpg", "Tom Bahar", "CC BY-SA 4.0", "Shown: musakhan, sumac chicken on flatbread"],
  "F-tofu-shawarma-bowls": ["Falafel platter at Caffe Tonino, Connaught Place, Delhi, India.jpg", "Contrapunctus-1", "CC0", "Shown: a falafel platter"],
  "F-chickpea-curry": ["Simple chana masala.jpg", "Billjones94", "CC BY-SA 4.0", ""],
  "F-berbere-potatoes": ["02022 0202 Sour Milk with Roasted Potatoes with dill.jpg", "Silar", "CC BY-SA 4.0", "Shown: roasted potatoes with dill"],
  "r-african-chicken-curry-kuku-paka": ["Yellow curry with coconut, chicken, fingerling potatoes, fried shallots, and basil - San Francisco, CA.jpg", "Daderot", "CC0", "Shown: a coconut chicken curry"],
  "r-melting-afghani-chickpea-curry": ["Nohut yahnisi.jpg", "E4024", "CC BY-SA 4.0", "Shown: a Turkish chickpea stew"],
  "r-lamb-korma-curry": ["Lamb Korma (5360303745).jpg", "cyclonebill", "CC BY-SA 2.0", ""],
  "r-palak-paneer-indian-spinach-curry-with-cheese": ["Palak Paneer at WCI 2023.jpg", "Koshur", "CC BY-SA 4.0", ""],
  "r-goan-fish-curry-indian": ["Goan fish curry rice (15538327377).jpg", "Joegoaukfishcurry2", "CC BY-SA 2.0", ""],
  "r-dal-indian-lentil-curry": ["Dal Tadka-Delhi.jpg", "AugustineKajur", "CC BY-SA 4.0", ""],
  "r-qeema-indian-curried-beef": ["Keema and Rice.jpg", "Cyapoj", "CC BY-SA 4.0", ""],
  "r-panang-curry": ["Phanaeng kai.jpg", "Takeaway", "CC BY-SA 3.0", ""],
  "r-chicken-satay-curry": ["Chicken satay with peppers - Cambridge, MA.jpg", "Daderot", "CC0", "Shown: chicken satay"],
  "r-brazilian-chickpea-curry": ["Moroccan Chickpea and Vegetable Stew (6750034613).jpg", "Jennifer", "CC BY 2.0", "Shown: a chickpea and vegetable stew"],
  "r-korean-bbq-marinated-beef-short-ribs-galbi": ["Korean.food-Galbi-03.jpg", "ayustety", "CC BY-SA 2.0", ""],
  "r-korean-beef-bowl-bulgogi-korean-bbq-beef": ["Bulgogi 2.jpg", "국립국어원", "CC BY-SA 2.0 kr", ""],
  "r-greek-chicken-gyros-with-tzatziki": ["Zaitooni Deli, Downtown Red Bank, New Jersey (3914997143).jpg", "Jazz Guy", "CC BY 2.0", "Shown: a Mediterranean deli plate"],
  "r-greek-kofta-kebabs": ["Kafta shish kebab and grilled vegetables on salad - Cambridge, MA.jpg", "Daderot", "CC0", ""],
  "r-pastitsio-greek-beef-pasta-bake": ["Greek pastitsio.jpg", "Katrin Morenz", "CC BY-SA 2.0", ""],
  "F-tunisian-chicken-with-cous-cous": ["Liat Portal for Foodie Disorder - Algerian couscous with vegetable soup and chicken.jpg", "HaJunkiyada", "CC BY-SA 4.0", "Shown: Algerian chicken couscous"],
  "F-peruvian-burritos": ["C&F California Burrito - bisected.jpg", "RightCowLeftCoast", "CC BY 4.0", "Shown: a California burrito"],
  "r-lemon-delicious-pudding": ["Lemon velvet pudding.jpg", "Akina / C Deines-Jones", "CC BY-SA 3.0", "Shown: lemon velvet pudding"],
  "r-chocolate-pudding-pots": ["Bistro Jeanty - April 2019 - Sarah Stierch 02.jpg", "Sarah Stierch (Missvain)", "CC BY 4.0", "Shown: a bistro chocolate dessert"],
  "r-thai-black-sticky-rice-pudding": ["Bubuh Injin Bali 1.jpg", "Gunawan Kartapranata", "CC BY-SA 4.0", "Shown: the Balinese version"],
  "r-bread-and-butter-pudding": ["Bread and butter pudding-01.jpg", "codepo8", "CC BY 2.0", ""],
  "r-creamy-cinnamon-rice-pudding": ["Low-Carb Rice Pudding with cinnamon.jpg", "FitTasteTic", "CC BY-SA 2.0", ""],
  "r-self-saucing-butterscotch-pudding": ["Sticky toffee pudding, rum butterscotch sauce and vanilla ice cream (v) - Post House Cafe, Brighton 2024-01-28.jpg", "Andy Li", "CC0", "Shown: a pudding with butterscotch sauce"],
  "r-sticky-toffee-pudding": ["Sticky toffee pudding at the Black Swan - Stierch.jpg", "Sarah Stierch", "CC BY 2.0", ""],
  "r-chocolate-self-saucing-pudding": ["Chocolate lava cake with red fruit coulis on the Île d'Orléans.jpg", "Wilfredo Rodríguez", "CC0", "Shown: chocolate lava cake"],
  "r-chocolate-mousse": ["Chocolate mousse - stonesoup.jpg", "jules / stonesoup", "CC BY 2.0", ""],
  "B-strawberry-chia-pudding": ["Chia pudding with coconut milk and berries (KETO, LCHF, Low Carb, Gluten free, FIT) - 52774529156.jpg", "Ewelina Podrez-Siama", "CC BY 2.0", ""],
  "B-creamy-mocha-chia-pudding": ["Chia Seed Pudding in a cup.jpg", "Gogerr", "CC BY-SA 4.0", "Shown: plain chia pudding"],
  "B-creamy-vegan-rice-pudding": ["Milchreis.jpg", "Alice Wiegand", "CC BY-SA 3.0", ""],
  "B-vegan-tiramisu-pudding": ["Binhui - tiramisu de cremaet.jpg", "Francesc Fort", "CC BY-SA 4.0", "Shown: a dairy tiramisu in a cup"],
  "B-vegan-peanut-butter-banana-pudding": ["Classic Banana Pudding - 50595000172.jpg", "Alabama Extension", "CC0", "Shown: the classic version"],
  "B-overnight-chocolate-chia-seed-pudding": ["Lima Region chia pudding (Unsplash).jpg", "Sebastián LP", "CC0", "Shown: chia pudding with fruit"],
  "F-cardamom-latte-panna-cotta": ["Panna Cotta with cream and garnish.jpg", "hiro", "CC BY-SA 2.0", ""],
  "F-chia-pudding": ["Chia jars with bleuberries (Unsplash).jpg", "Brenda Godinez", "CC0", ""],
  "C-baked-apples-recipe": ["Baked apples 01.JPG", "Andrey Korzun", "CC BY-SA 4.0", ""],
  "F-zesty-lemon-bars": ["Lemon Bar.jpg", "Kjp001", "CC BY-SA 4.0", ""],
  "F-strawberry-cobbler": ["Cobbler (7303683612).jpg", "Leslie Seaton", "CC BY 2.0", ""],
  "F-blueberry-cobbler": ["Blackberry, apple and blueberry crumble (21631519575).jpg", "Ruth Hartnup", "CC BY 2.0", "Shown: a blueberry and apple crumble"],
  "F-strawberry-tiramisu": ["Tiramisu, Bar Apothecary, 2026 (02).jpg", "Bahnfrend", "CC BY-SA 4.0", ""],
  "F-tiramisu": ["Purezza's Legendary Tiramisu - Purezza 2024-12-17.jpg", "Andy Li", "CC0", ""],
  "F-cherry-clafoutis": ["Clafoutis in brown and cream bakeware.jpg", "Rafael Garcia-Suarez", "CC BY-SA 2.0", ""],
  "F-apple-crisp": ["01 Mmm... Apple Crisp with Whipped Cream.jpg", "jeffreyw", "CC BY 2.0", ""],
  "F-mini-pavlovas-with-strawberry-rhubarb-mint": ["Mini Pavlova.jpg", "Grendelkhan", "CC BY-SA 4.0", ""],
  "C-mixed-berry-crisp-recipe": ["Mixed berry & apple crumble, vanilla ice cream - One Kitchen.jpg", "Andy Li", "CC0", ""],
  "F-ice-cream": ["Cup of gelato, Milano.jpg", "John Seb Barber", "CC BY 2.0", "Shown: gelato"],
  "C-gluten-free-peach-crisp-recipe": ["Blueberry Peach Crumb Pie (26156136171).jpg", "Stephanie Clifford", "CC BY 2.0", "Shown: a blueberry peach crumb pie"],
  "C-strawberry-rhubarb-crisp": ["Rhubarb crumble.jpg", "Jasja Dekker", "CC BY 2.0", ""],
  "i-egusi-soupwith-lumps": ["Egusi Soup. Egusi is the indegenious soup of Nigerians. This soup is named after the thickener -Egusi;Egusi is gotten from Fluted Pumpkin or Melon seeds..jpg", "Okache Ruthie", "CC BY-SA 4.0", ""],
  "i-suyaspicy-grilled-kebab": ["Suya preparation for grilling 1.jpg", "Kambai Akau", "CC BY-SA 4.0", "Shown: suya ready for the grill"],
  "i-puff-puff": ["Puff-Puff 2.jpg", "Albertoblaq", "CC BY-SA 4.0", ""],
  "i-chin-chin": ["LoveChinChin.jpg", "Reigninginvictory", "CC BY-SA 4.0", ""],
  "i-moin-moin": ["Moin Moin.jpg", "Rka11111", "CC BY-SA 3.0", ""],
  "i-black-eyed-peas-frittersakaraacarajeakla": ["Akara with yagi.jpg", "Matino183", "CC BY-SA 4.0", ""],
  "i-ghana-jollof-rice": ["Ghana Jollof Rice.JPG", "Nne75", "CC BY-SA 4.0", ""],
  "i-african-rice-and-beanswaakye": ["Waakye with kelewele, spaghetti, salad, stew and shito.jpg", "Maame1Yaa", "CC BY-SA 4.0", ""],
  "i-red-redafrican-stewed-black-eyed-peas": ["Sol Food, San Rafael, CA (3427415733).jpg", "Sharon", "CC BY-SA 2.0", "Shown: Caribbean beans with plantains"],
  "i-kelewele-or-alocospicy-fried-plantains": ["Kelewele (Ghana Food).jpg", "Danieljatuat", "CC BY-SA 4.0", ""],
  "i-lemon-garlic-chickenyassa-chicken": ["Poulet yassa 04.jpg", "Arnaud 25", "CC0", ""],
  "i-maafe-west-african-peanut-soup": ["Maafé.jpg", "Nicolas PHULPIN", "CC BY-SA 4.0", ""],
  "i-thieboudienne-ceebu-jen-poisson-au-riz": ["Senegalese Thieboudienne.JPG", "Mariel.cg", "CC BY-SA 4.0", ""],
  "i-doro-wat-ethiopian-chicken-stew": ["Ethiopian wat.jpg", "stu_spivack", "CC BY-SA 2.0", ""],
  "i-injera": ["Injera with eight kinds of stew.jpg", "Artem.G", "CC BY-SA 4.0", ""],
  "i-sukuma-wiki": ["East African Vegetable (Sukuma wiki).jpg", "Nana Pearls", "CC0", ""],
  "i-easy-mandazi": ["Andazi.jpg", "Orrling", "CC BY-SA 3.0", ""],
  "i-githeri": ["Githeri with avocado.jpg", "Queen Asali", "CC BY-SA 4.0", ""],
  "i-bunny-chow": ["Durban's Famous Mutton Bunny Chow.jpg", "Djreddy1985", "CC BY-SA 4.0", ""],
  "i-malva-pudding": ["Malva pudding 1.jpg", "Valereee", "CC0", ""],
  "i-milk-tart": ["Melktert.jpg", "DimiTalen", "CC BY-SA 3.0", ""],
  "i-traditional-koeksisters": ["Koeksisters.JPG", "DO'Neil", "CC BY-SA 3.0", ""],
  "i-mozambique-peri-peri-grill-chicken": ["Chicken Piripiri,26 July 2015 (4).JPG", "Kolforn", "CC BY-SA 4.0", ""],
  "d-egyptian-koshari-recipe": ["Egyptian food Koshary.jpg", "Dina Said", "CC BY-SA 4.0", ""],
  "d-foul-mudammas-recipe": ["Foul Mohamed Ahmed - foul.jpg", "Marsupium", "CC BY-SA 4.0", ""],
  "d-hawawshi-recipe": ["Egyptian meatloaf.jpg", "Mkevy", "CC BY-SA 4.0", ""],
  "d-umm-ali-egyptian-bread-pudding": ["Umm Ali.JPG", "Miansari66", "CC0", ""],
  "d-molokhia": ["Molokheya hi res.JPG", "Yosi I", "CC BY 2.5", ""],
  "d-basbousa-almond-coconut-semolina-cake": ["Vegan Basbousa by Uncle Lou's Kitchen.jpg", "Bedtimepiano", "CC BY-SA 4.0", ""],
  "d-kibbeh-recipe": ["Kebbeh.JPG", "Aziz1005", "Public domain", ""],
  "d-mujadara-lentils-and-rice-with-crispy-onions": ["Mujaddara.jpg", "Bazel", "CC BY-SA 3.0", ""],
  "d-how-to-make-hummus": ["Lebanese style hummus.jpg", "Beyrouthhh", "CC BY 3.0", ""],
  "d-baba-ganoush-recipe": ["Baba Gonoush.JPG", "Miansari66", "CC0", ""],
  "d-fattoush-salad": ["Arab Salad.jpg", "smart mohsin12", "CC0", "Shown: an Arab-style chopped salad"],
  "d-shish-tawook": ["Tavuk Şiş.jpg", "Garrett Ziegler", "CC BY-SA 4.0", "Shown: the Turkish version"],
  "d-tahdig-recipe-crispy-persian-rice": ["Ailin15VeganRiceWithTahdig.JPG", "AilinParsa", "CC0", ""],
  "d-ghormeh-sabzi": ["חורשט סבזי.jpg", "Edsel Little", "CC BY-SA 2.0", ""],
  "d-fesenjan-persian-pomegranate-walnut-stew": ["Fesenjon 1.JPG", "Miansari66", "CC0", ""],
  "d-kuku-sabzi-persian-baked-omelet": ["Kookoo-sabzi-3.JPG", "Aron", "CC BY-SA 4.0", ""],
  "d-joojeh-kabob-persian-chicken-kabob-recipe": ["California Kabob Kitchen (Los Angeles) Chicken kabob.jpg", "Benoît Prieur", "CC0", ""],
  "d-zaalouk-moroccan-eggplant-salad": ["Zaalouk 03.jpg", "Arnaud 25", "CC0", ""],
  "d-beef-tagine": ["Tajine marocain.jpg", "Bawdeep2010", "CC BY-SA 4.0", ""],
  "n-ukrainian-syrniki-recipe": ["Varškėčiai.jpg", "Sirex", "CC BY-SA 3.0", "Shown: the Lithuanian version"],
  "n-cherry-vareniki-cherry-pierogies": ["Cherry Vareniki.JPG", "Rudolf Simon", "CC BY-SA 3.0", ""],
  "n-stuffed-cabbage-rolls": ["Golubtci 025.jpg", "Kagor", "CC BY-SA 3.0", ""],
  "n-easy-chicken-kiev-recipe": ["Chicken Kiev at Pushkin Literature Restaurant, Zhong Guan Cun No.1 (20210802191933).jpg", "N509FZ", "CC BY-SA 4.0", ""],
  "n-shchavel-borscht-sorrel-soup": ["0063 Schlesische Ampfersuppe, 2013.JPG", "Silar", "CC BY-SA 3.0", "Shown: a Silesian sorrel soup"],
  "n-olivye-ukrainian-potato-salad": ["2023 Sałatka jarzynowa (1).jpg", "Jacek Halicki", "CC BY-SA 4.0", "Shown: the Polish version"],
  "n-paska-easter-bread-recipe-kulich": ["Ukrainian Easter food.jpg", "Evil linnka", "CC BY-SA 4.0", ""],
  "n-sauerkraut-soup-recipe-kapustnyak": ["Kapustnica (Sauerkraut soup).jpg", "young shanahan", "CC BY 2.0", "Shown: Slovak kapustnica"],
  "n-kievsky-aka-kiev-cake-recipe": ["Kyiv cake 2025-12-26 1.jpeg", "Yelderberry", "CC BY-SA 4.0", ""],
  "n-borscht-recipe-with-meat": ["Borscht, Rostov-on-Don, Russia.jpg", "Vyacheslav Argenberg", "CC BY 4.0", ""],
  "n-pierogi-recipe": ["Podsmażane pierogi ruskie - 2024.04.06.jpg", "Aw58", "CC BY 4.0", ""],
  "n-russian-pelmeni-recipe-new-dough-recipe": ["Pelmeni at White Nights, Beijing (20201023131607).jpg", "N509FZ", "CC BY-SA 4.0", ""],
  "n-baked-piroshki-recipe-2-filling-options-sweet-or-savory": ["Piroshki.JPG", "Evilmonkey0013", "CC BY 3.0", ""],
  "n-beef-stroganoff": ["Beef Stroganoff sorta.jpg", "jeffreyw", "CC BY 2.0", ""],
  "n-okroshka-recipe-russian-summer-soup": ["Окрошка Okroshka 05.jpg", "Nikkolo", "CC BY-SA 3.0", ""],
  "n-8-layer-honey-cake-recipe-medovik": ["Pastel ruso de miel.JPG", "Wotancito", "CC BY-SA 4.0", ""],
  "n-napoleon-cake-recipe": ["TortNapoleon(kuski).jpg", "Otets", "CC BY-SA 3.0 lu", ""],
  "n-moms-pryaniki-with-mint-glaze-recipe": ["Pryanik - gingerbread (54310331841).jpg", "Abdulla Al Muhairi", "CC0", "Shown: a stamped Tula pryanik"],
  "n-beef-barley-and-pickle-soup-rassolnik": ["Rozsolnyk.jpg", "Kagor", "CC BY-SA 3.0", ""],
  "n-apple-cake-sharlotka-video": ["Canadian Apple Cake, Ehrenbach.jpg", "Gerda Arendt", "CC BY-SA 4.0", "Shown: another simple apple cake"],
  "n-russian-vinaigrette-recipe-with-beets-and-sauerkraut": ["Vinaigrette salad.jpg", "Oleg Brovko", "CC BY-SA 2.0", ""],
  "r-samosa-recipe": ["Indian Samosa by clumsy home chef.jpg", "ClumsyHomeChef", "CC BY-SA 4.0", ""],
  "r-vindaloo": ["Vindaloo.JPG", "Miansari66", "CC0", ""],
  "r-butter-chicken": ["Butter Chicken 0000x0000 0.jpg", "Joe mon bkk", "CC BY-SA 4.0", ""],
  "r-naan-recipe": ["Naan baked in Tandoor.jpg", "Ravi Dwivedi", "CC BY-SA 4.0", ""],
  "r-rogan-josh": ["Rogan Josh.JPG", "Miansari66", "CC0", ""],
  "r-chicken-tikka-masala": ["Homemade chicken tikka masala.jpg", "Rezwalker", "CC BY-SA 3.0", ""],
  "r-beef-biryani": ["Beef Biryani from Persian Kebab Tandoori (2024-12-22).jpg", "Wide Awake!", "CC BY 4.0", ""],
  "r-easy-chickpea-potato-curry-chana-aloo-curry": ["Chana Masala in Paulínia, 2023-10-16.jpg", "Parzeus", "CC BY-SA 4.0", "Shown: chana masala"],
  "r-oven-baked-tandoori-chicken": ["Tandoori Chicken 1.JPG", "Miansari66", "CC0", ""],
  "r-classic-lamingtons": ["Lamingtons on a plate.jpg", "Bidgee", "CC BY-SA 3.0", ""],
  "r-anzac-biscuits-golden-oatmeal-cookies": ["Biscuit Anzac, boulangerie Les Célespains, Vichy.jpg", "TCY", "CC BY-SA 4.0", ""],
  "r-pavlova-recipe": ["Pavlova dessert.JPG", "Hazel Fowler", "Public domain", ""],
  "r-party-pies-mini-beef-pies": ["HKCEC 灣仔會展 Wan Chai restaurant 港灣茶餐廳 Harbour Kitchen bakery cakes May-2013 Mushroom Pie.JPG", "Coikasllo", "CC BY-SA 3.0", "Shown: small mushroom pies"],
  "r-b85-beef-sausage-rolls": ["Sausage-rolls.jpg", "Scjessey", "CC BY-SA 3.0", ""],
  "r-special-pork-fennel-sausage-rolls": ["Marmite & pork sausage roll - The Roastery 2024-04-05.jpg", "Andy Li", "CC0", "Shown: a pork sausage roll"],
  "r-meat-pie-recipe": ["Steak and cheese pie - Napier, New Zealand.jpg", "Daderot", "CC0", "Shown: a New Zealand steak and cheese pie"],
  "r-caramel-slice": ["Aussie caramel slice.jpg", "Finbar.concaig", "CC BY-SA 4.0", ""],
  "r-zucchini-slice": ["Squash & Roasted Poblano Quiche Whole (8104790878).jpg", "Michele Frazier", "CC BY 2.0", "Shown: a squash quiche"],
  "r-curried-sausages": ["Currywurst-2024.jpg", "Richard Mischau, Britta Mischau", "CC BY-SA 4.0", "Shown: currywurst, Germany’s curried sausage"],
  "r-chicken-parmigiana": ["Chicken Parmigiana, Bar Apothecary, 2026 (01).jpg", "Bahnfrend", "CC BY-SA 4.0", ""],
  "r-lemonade-scones": ["Scones cream jam.jpg", "Takeaway", "CC BY-SA 3.0", ""],
  "r-pikelets": ["Pikelets (cropped).jpg", "jules", "CC BY 2.0", ""],
  "r-asian-glazed-baked-barramundi-recipe": ["Barramundi at Boardwalk Bistro on Hastings, Noosa Heads.jpg", "Chris Olszewski", "CC BY-SA 4.0", ""],
  "r-easy-creamy-cheesy-potato-bake": ["Gratin dauphinois.jpg", "Ludovic Péron", "CC BY-SA 3.0", "Shown: gratin dauphinois"],
  "r-rissoles": ["2023 Kotlety mielone.jpg", "Jacek Halicki", "CC BY-SA 4.0", "Shown: Polish kotlety, a close cousin"],
  "r-roast-lamb-leg-with-gravy": ["Agnello arrosto.03.con patate,verdure e aromi cotto.jpg", "Roger469", "CC BY-SA 4.0", ""],
  "r-pavlova-bombs": ["Australian pavlova.jpg", "Leonie Bourke", "CC BY-SA 2.0", "Shown: a full-size pavlova"],
  "r-prawn-mango-avocado-summer-salad": ["Shrimp and Avocado Salad.jpg", "Paul Lowry", "CC BY 4.0", "Shown: shrimp and avocado salad"],
  "r-creamy-garlic-prawns-shrimp": ["Garlic prawns at Southport Surf Life Saving Club.jpg", "Kgbo", "CC BY-SA 4.0", ""]
});

/* Photos checked by eye against their dish on January 1, 2027. These take the place of any above. */
Object.assign(P, {
  "r-flourless-orange-cake": ["Orange almond cake (48839485951).jpg", "Ella Olsson", "CC BY 2.0", ""],
  "r-cretan-biscuits-greek-almond-cookies": ["Greek Kourabiedes.jpg", "Christin568", "CC BY-SA 4.0", ""],
  "r-tuna-mornay-casserole-pasta-bake": ["Tuna casserole.JPG", "BrokenSphere", "CC BY-SA 3.0", ""],
  "r-korean-beef-bulgogi-rice-bowls-the-easy-way": ["Korean Beef Bulgogi Rice Bowl (34817154336).jpg", "A Healthier Michigan", "CC BY-SA 2.0", ""],
  "r-minestrone-soup": ["Minestrone soup.jpg", "Katrin Morenz", "CC BY-SA 2.0", ""],
  "r-vegetable-beef-soup": ["Vegetable beef soup - Arlington, MA.jpg", "Daderot", "CC0", ""],
  "r-one-pan-mongolian-beef-noodles-with-broccoli": ["Mongolian Beef with rice and noodles.jpg", "Craig Dugas", "CC BY-SA 2.0", ""],
  "r-pasta-alla-norma-eggplant-pasta": ["Pasta alla Norma - Wiki Loves Sicilia.jpg", "8w9d", "CC0", ""],
  "m-black-beans-tamales-recipe": ["Squash, Black Bean, Goat Cheese Tamales (phil g).jpg", "Phil! Gregory", "CC BY-SA 2.0", ""],
  "m-chocolate-tamales-recipe": ["Tamales de cacao.jpg", "German matus", "CC BY-SA 4.0", ""],
  "m-vegan-tamales": ["Vegan Tamales with Beans and Rice (2770081854).jpg", "Kari Sullivan", "CC BY 2.0", ""],
  "k-sweet-pineapple-tamales-tamales-de-pina": ["Tamal de piña.jpg", "German matus", "CC BY-SA 4.0", ""],
  "r-homemade-sausage-egg-mcmuffin": ["Mmm... sausage egg and cheese muffin (7774589076).jpg", "jeffreyw", "CC BY 2.0", ""],
  "C-veggie-breakfast-sandwich-recipe": ["Mushroom, egg & cheese breakfast bun - The Flour Pot Bakery 2025-12-27.jpg", "Andy Li", "CC0", ""],
  "r-lemon-delicious-pudding": ["Lemon delicious pudding.jpg", "jules", "CC BY 2.0", ""],
  "r-chocolate-pudding-pots": ["Chocolate pudding in glasses.jpg", "Ginny", "CC BY-SA 2.0", ""],
  "r-chocolate-self-saucing-pudding": ["Chocolate-self-saucing-pudding.JPG", "Mosborne01", "CC BY-SA 3.0", ""],
  "r-chicken-and-leek-pie": ["Chicken & leek pie with mushroom - The Kew Greenhouse Cafe 2025-05-14.jpg", "Andy Li", "CC0", ""],
  "C-raspberry-hand-pies-recipe": ["Mmm... raspberry hand pies.jpg", "jeffreyw", "CC BY 2.0", ""],
  "F-lemon-poppy-seed-cake": ["Zitronen-Mohn-Kuchen (6041916750).jpg", "Katrin Gilger", "CC BY-SA 2.0", ""],
  "F-lettuce-wraps": ["Slow Cooker Asian Chicken Lettuce Wraps (36167537862).jpg", "A Healthier Michigan", "CC BY-SA 2.0", ""],
  "r-greek-zucchini-tots-mini-fritters": ["Greek Zucchini Fritters.jpg", "Christin568", "CC BY-SA 4.0", ""],
  "F-chimichurri-shrimp": ["Chimichurri prawns at Deliberi Tapiola.jpg", "JIP", "CC BY-SA 4.0", ""],
  "r-greek-chicken-gyros-with-tzatziki": ["20240511 Chicken Gyros Restaurant Elia anagoria.jpg", "Anagoria", "CC BY-SA 4.0", ""],
  "F-tunisian-chicken-with-cous-cous": ["Couscous au poulet, Tunisie, 12 janvier 2019.jpg", "Habib M'henni", "CC BY-SA 3.0", ""],
  "d-fattoush-salad": ["Fattoush.JPG", "Wikimedia Commons", "Public domain", ""],
  "n-shchavel-borscht-sorrel-soup": ["Green borscht.jpg", "Игорь Хмиловский", "CC0", ""],
  "n-sauerkraut-soup-recipe-kapustnyak": ["Kapuśniak - 2025.02.22.jpg", "Aw58", "CC BY 4.0", ""],
  "n-apple-cake-sharlotka-video": ["Шарлотка.JPG", "Turzh", "CC BY-SA 3.0", ""],
  "r-meat-pie-recipe": ["Meat pie from Milang Bakery, South Australia.jpg", "philip.mallis", "CC BY-SA 2.0", ""],
  "r-zucchini-slice": ["Zucchini Slice.jpg", "Valereee", "CC BY-SA 4.0", ""],
  "r-curried-sausages": ["Curried sausages.jpg", "Finbar.concaig", "CC BY-SA 4.0", ""],
  "r-rissoles": ["Meat rissoles. Easy as 1-2-3 (2179666929).jpg", "Tanya Dropbear", "CC BY 2.0", ""],
  "r-pavlova-bombs": ["Mini Pavlova.jpg", "Grendelkhan", "CC BY-SA 4.0", ""],
  "r-prawn-mango-avocado-summer-salad": ["Avocado, Shrimp, and Mango Salad (16199246763).jpg", "Marie", "CC BY-SA 2.0", ""],
  "o-45809": ["Bourbon chicken - 01.jpg", "barnyardmama", "CC BY 2.0", ""]
});

/*
 * Dishes still waiting for a true photo. The ones we had showed a different dish, so these show a drawing.
 * To add one, put it in the list above with its folder in FOLDER, and take it out of here.
 */
const WANTED = `
  r-fluffy-egg-white-omelette
  r-baked-vegetable-frittata
  F-mexican-chicken-and-rice
  r-singapore-vermicelli-noodles-with-chicken
  r-spicy-sichuan-pork-noodles
  m-homemade-beef-tamales-recipe
  m-crab-empanadas-recipe
  m-empanadas-de-calabaza-pumpkin-turnover
  k-rhubarb-baked-empanadas
  C-vegetarian-breakfast-burritos-recipe
  C-egg-bites
  r-self-saucing-butterscotch-pudding
  B-creamy-mocha-chia-pudding
  B-vegan-tiramisu-pudding
  B-vegan-peanut-butter-banana-pudding
  B-overnight-chocolate-chia-seed-pudding
  F-huckleberry-cake
  F-baked-feta-with-chickpeas
  r-hot-buffalo-chicken-dip
  r-homemade-french-onion-dip
  r-hot-corn-dip
  r-smoked-salmon-dip
  r-spinach-ricotta-puffs
  F-baked-eggplant-tikka-masala
  r-african-chicken-curry-kuku-paka
  r-melting-afghani-chickpea-curry
  r-chicken-satay-curry
  r-brazilian-chickpea-curry
  i-red-redafrican-stewed-black-eyed-peas
  r-party-pies-mini-beef-pies
  r-easy-creamy-cheesy-potato-bake
  w-chinese-deep-fried-oysters
  o-39087
  o-67256
  o-85629
`
  .trim()
  .split(/\s+/);

/* Pictures made with AI, for dishes with no accurate free photo: [photo key: file name on the 910 Design Co. site]. */
const AI = {
  "r-easy-ricotta-gnocchi-with-creamy-mushroom-sauce": 'ricotta-gnocchi-with-mushroom-sauce',
  "r-malfatti-italian-spinach-ricotta-dumplings": 'malfatti',
  "pudding": 'stovetop-rice-pudding',
  "arroz": 'arroz-con-leche',
  "treecookies": 'cut-out-sugar-cookies',
  "empanada": 'beef-empanadas',
  "F-homemade-potato-gnocchi": 'homemade-potato-gnocchi',
  "F-baked-gnocchi-with-kale-sausage": 'baked-gnocchi-with-kale-and-sausage',
  "F-gnocchi-with-mushrooms": 'gnocchi-with-fennel-and-mushrooms',
  "r-cheese-herb-garlic-quick-bread": 'cheese-herb-and-garlic-quick-bread',
  "r-cinnamon-apple-bread": 'cinnamon-apple-bread',
  "r-cheese-garlic-crack-bread-pull-apart-bread": 'cheese-and-garlic-pull-apart-bread',
  "r-easy-soft-flatbread-yeast": 'easy-soft-flatbread',
  "F-jalapeno-cheddar-cheese-bread": 'jalapeno-cheddar-sourdough',
  "r-french-apple-cake-recipe": 'french-apple-cake',
  "r-basque-cheesecake": 'basque-cheesecake',
  "r-honey-cake": 'honey-cake',
  "r-coffee-cake-with-cinnamon-streusel": 'coffee-cake-with-cinnamon-streusel',
  "r-chocolate-cream-pie": 'chocolate-cream-pie',
  "F-vegan-meyer-lemon-coconut-bundt-cake": 'lemon-bundt-cake',
  "F-olive-oil-cake": 'olive-oil-cake',
  "r-nutella-stuffed-cookies": 'hazelnut-stuffed-cookies'
};
for (const k in AI) P[k] = ['wp:' + AI[k], 'KinCooks', 'AI', ''];

/* More pictures made with AI, in January 2027: [photo key: file name on the KinCooks WordPress site]. That site has to stay public or “coming soon”, or these won’t load. */
const AIKC = {
  'k-baked-brie-with-fig-jam': 'baked-brie-with-fig-jam.png',
  'k-fig-and-goat-cheese-crostini': 'fig-and-goat-cheese-crostini.png',
  'k-fig-prosciutto-and-arugula-flatbread': 'fig-prosciutto-and-arugula-flatbread.png',
  'C-baked-mostaccioli': 'baked-mostaccioli-with-eggplant',
  'F-pan-fried-gnocchi': 'pan-fried-gnocchi',
  'F-grilled-jerk-chicken-and-peach-skewers': 'jerk-chicken-and-peach-skewers',
  'F-berbere-potatoes': 'berbere-baked-potatoes',
  'F-korean-meatballs-recipe': 'korean-meatballs',
  'F-whipped-feta': 'whipped-feta-dip',
  'w-pan-fried-wontons': 'pan-fried-wontons',
  'F-peruvian-burritos': 'peruvian-burritos',
  'r-pistachio-pear-tart': 'pistachio-pear-tart',
  'F-cuban-chicken-with-chili-roasted-yams': 'cuban-mojo-chicken',
  'F-breakfast-strata-with-mushrooms-caramelized-onions-goat-cheese-thyme': 'breakfast-strata',
  'r-christmas-cookies-vanilla-biscuits': 'vanilla-christmas-cookies',
  'C-mexican-wedding-cookies': 'mexican-wedding-cookies',
  'C-monster-cookies-recipe': 'monster-cookies',
  'r-creamy-corn-casserole': 'corn-casserole',
  'r-mexican-lasagna-enchilada-stack': 'mexican-lasagna',
  'r-one-pot-moussaka-beef-rice-pilaf': 'moussaka-beef-rice-pilaf',
  'o-68955': 'japanese-mums-chicken-plain'
};

/* Pictures made with AI that sit in app/img/dishes as <recipe id>-500.jpg and <recipe id>-1280.jpg. To add one, save both sizes and put its id here. */
const AIIMG = `
  k-fig-and-brie-puff-pastry-bites
  k-fig-jam-and-rosemary-cream-cheese-spread
  k-smoked-gouda-and-fig-grilled-cheese
  k-fig-and-blue-cheese-pinwheels
  k-fig-glazed-pork-tenderloin
  k-fig-and-balsamic-glazed-meatballs
  k-fig-and-balsamic-chicken-thighs
  k-turkey-brie-and-fig-sliders
  k-fig-jam-crumble-bars
  k-fig-thumbprint-cookies
  k-turkey-havarti-and-fig-panini
  k-caramelized-onion-fig-and-goat-cheese-tart
  k-hot-pepper-jelly-cream-cheese-dip
  k-havarti-baked-in-pastry-with-pepper-jelly
  k-cheddar-pepper-jelly-thumbprints
  k-pepper-jelly-glazed-meatballs
  k-cream-cheese-wontons-with-pepper-jelly
  k-sticky-pepper-jelly-wings
  k-cheddar-sausage-balls-with-pepper-jelly
  k-pepper-jelly-glazed-salmon
  k-pepper-jelly-pork-chops
  k-ham-cheddar-and-pepper-jelly-sliders
  k-bacon-wrapped-shrimp-with-pepper-jelly
  k-pimento-cheese-and-pepper-jelly-crostini
  k-warm-crab-dip-with-pepper-jelly
  k-pepper-jelly-and-bacon-deviled-eggs
  k-pepper-jack-bacon-and-pepper-jelly-grilled-cheese
  k-broccoli-cheddar-soup
  k-southern-pimento-cheese
  k-southern-cheese-straws
  k-garlic-cheddar-drop-biscuits
  k-beer-cheese-dip-with-soft-pretzels
  k-havarti-fondue
  k-creamy-havarti-mac-and-cheese
  k-cucumber-and-dill-havarti-tea-sandwiches
  k-hot-jarlsberg-dip
  k-jarlsberg-and-white-wine-fondue
  k-jarlsberg-leek-and-mushroom-quiche
  k-classic-swiss-fondue
  k-croque-monsieur
  k-smoked-gouda-mac-and-cheese-with-bacon
  k-warm-goat-cheese-salad
  k-wedge-salad-with-blue-cheese-and-bacon
  k-grilled-halloumi-with-honey-and-lemon
  k-burrata-with-roasted-tomatoes-and-basil
  k-provoleta-grilled-provolone
  k-three-cheese-grilled-cheese-with-parmesan-crust
  k-french-onion-grilled-cheese
  k-brie-pear-and-prosciutto-grilled-cheese
  k-lobster-and-gruyere-grilled-cheese
  k-steak-onion-and-provolone-grilled-cheese
  k-pesto-caprese-grilled-cheese
  k-jalapeno-popper-grilled-cheese
  k-mushroom-fontina-and-truffle-grilled-cheese
  k-kimchi-and-cheddar-grilled-cheese
  k-pizza-grilled-cheese-with-marinara-dip
  k-apple-turkey-and-cheddar-grilled-cheese
  k-mac-and-cheese-grilled-cheese
  k-grilled-cheese-roll-ups-with-tomato-soup
  k-ham-pineapple-and-jarlsberg-grilled-cheese
  k-western-omelet-with-ham-and-peppers
  k-mushroom-and-gruyere-omelet
  k-spinach-tomato-and-feta-omelet
  k-smoked-salmon-and-cream-cheese-omelet
  k-asparagus-ham-and-brie-omelet
  k-loaded-potato-bacon-and-cheddar-omelet
  k-crab-and-havarti-omelet
  k-ham-and-jarlsberg-omelet
  k-chorizo-avocado-and-pepper-jack-omelet
  k-caprese-omelet-with-mozzarella-and-basil
  k-fluffy-souffle-omelet-with-cheese
  k-masala-omelet
  k-thai-crispy-omelet-over-rice
  k-omurice-ketchup-rice-omelet
  k-pizza-omelet
  r-oven-baked-chicken-and-rice
  r-one-pot-mexican-chicken-rice
  r-portuguese-chicken-and-rice-one-pot-recipe
  C-gluten-free-peach-crisp-recipe
  F-blueberry-coffee-cake
  F-plum-galette
  F-blueberry-cobbler
  F-strawberry-cobbler
  F-chicken-pot-pie-with-biscuits
  F-strawberry-tiramisu
  r-easy-chickpea-potato-curry-chana-aloo-curry
  r-peanut-butter-caramel-pie
  r-one-tray-moroccan-baked-chicken-with-chickpeas
  r-chicken-pasta-bake
  r-healthy-egg-muffins
  r-bacon-egg-breakfast-muffins
  F-baked-eggs
  F-tofu-shawarma-bowls
  r-baked-spinach-ricotta-rotolo
  F-middle-eastern-rice
  F-vegetable-lasagna
  F-enchilada-casserole
  F-sweet-potato-casserole
  F-lasagna-soup
  F-asparagus-tart
`
  .trim()
  .split(/\s+/);
const aiPics = () => {
  for (const k in AIKC) {
    AI[k] = AIKC[k];
    P[k] = ['kc:' + AIKC[k], 'KinCooks', 'AI', ''];
  }
  for (const k of AIIMG) {
    AI[k] = k;
    P[k] = ['img:' + k, 'KinCooks', 'AI', ''];
  }
};
aiPics();

/* Link to a photo’s license. */
const lic = l =>
  l.startsWith('Pexels')
    ? 'https://www.pexels.com/license/'
    : l === 'CC0'
      ? 'https://creativecommons.org/publicdomain/zero/1.0/'
      : l.startsWith('CC')
        ? 'https://creativecommons.org/licenses/' + l.slice(3).toLowerCase().replace(/ /g, '/') + '/'
        : '';

/* Link to a photo’s original page. */
const file = k =>
  P[k][0].startsWith('pexels:')
    ? 'https://www.pexels.com/photo/' + P[k][0].slice(7) + '/'
    : 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(P[k][0].replace(/ /g, '_'));

/* The hand-drawn food. Each entry is an SVG picture seen from above. */
const G = {
  cake: '<circle cx="100" cy="100" r="60" fill="#f4b6c0"/><circle cx="100" cy="100" r="50" fill="#fff6df"/><path d="M100 100L150 72A57 57 0 0 1 154 118z" fill="#c98341"/><path d="M100 100L150 72M100 100L154 118" stroke="#fff" stroke-width="5"/><g fill="#d6382b"><circle cx="78" cy="66" r="9"/><circle cx="58" cy="94" r="9"/><circle cx="68" cy="128" r="9"/><circle cx="100" cy="142" r="9"/><circle cx="108" cy="60" r="9"/><circle cx="92" cy="100" r="10"/></g><g fill="#5f9e55"><circle cx="84" cy="59" r="3.500"/><circle cx="64" cy="87" r="3.500"/><circle cx="106" cy="135" r="3.500"/></g>',
  dip: '<g fill="#f0c36a" stroke="#d99a3a" stroke-width="3" stroke-linejoin="round"><path d="M42 84L66 48 82 86z"/><path d="M118 48L156 62 128 86z"/><path d="M150 104L164 142 124 134z"/><path d="M40 114L78 128 52 152z"/></g><circle cx="100" cy="102" r="36" fill="#2b5f8a"/><circle cx="100" cy="102" r="28" fill="#7dc79a"/><path d="M84 100c8-14 26-10 30 2" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="#d6382b"><circle cx="92" cy="114" r="4"/><circle cx="110" cy="112" r="4"/></g>',
  curry:
    '<circle cx="100" cy="100" r="60" fill="#12352a"/><circle cx="100" cy="100" r="50" fill="#e58a2b"/><path d="M62 68A50 50 0 0 0 100 150Q96 104 62 68z" fill="#fffdf6"/><g fill="#d6382b"><circle cx="118" cy="80" r="8"/><circle cx="134" cy="106" r="8"/><circle cx="114" cy="122" r="8"/></g><g fill="#5f9e55"><ellipse cx="100" cy="66" rx="9" ry="5" transform="rotate(-20 100 66)"/><ellipse cx="128" cy="132" rx="9" ry="5" transform="rotate(30 128 132)"/><ellipse cx="104" cy="98" rx="8" ry="4.500"/></g><g stroke="#dcccaa" stroke-width="3" stroke-linecap="round"><path d="M70 96l5 3M76 116l5-2M88 130l4 3M66 82l4 1"/></g>',
  loaf: '<circle cx="100" cy="102" r="56" fill="#c98341"/><circle cx="100" cy="97" r="52" fill="#dda25c"/><path d="M62 97Q100 82 138 97M100 58Q88 97 100 138" stroke="#f8dfb0" stroke-width="11" stroke-linecap="round" fill="none"/><g fill="#f8dfb0"><circle cx="76" cy="74" r="3"/><circle cx="126" cy="76" r="3"/><circle cx="78" cy="122" r="3"/><circle cx="124" cy="120" r="3"/></g>',
  flat: '<ellipse cx="106" cy="112" rx="56" ry="48" fill="#cf9a56"/><ellipse cx="98" cy="103" rx="56" ry="48" fill="#e2b878"/><ellipse cx="102" cy="94" rx="54" ry="46" fill="#f3d6a1"/><g fill="#b5763a"><ellipse cx="82" cy="78" rx="9" ry="6"/><ellipse cx="122" cy="84" rx="7" ry="5"/><ellipse cx="96" cy="104" rx="10" ry="6"/><ellipse cx="128" cy="108" rx="6" ry="4"/><ellipse cx="72" cy="102" rx="5" ry="4"/></g>',
  bowl: '<circle cx="100" cy="100" r="58" fill="#d6382b"/><circle cx="100" cy="100" r="47" fill="#fff6df"/><path d="M100 100c10-12 24 4 10 16s-38-2-30-22 40-22 50 0" fill="none" stroke="#b5763a" stroke-width="6" stroke-linecap="round"/><g fill="#8a2f3c"><circle cx="76" cy="76" r="5"/><circle cx="130" cy="124" r="5"/><circle cx="82" cy="128" r="5"/></g>',
  dump:
    '<circle cx="100" cy="100" r="62" fill="#c98b4b"/><circle cx="100" cy="100" r="53" fill="#eed29a"/>' +
    [
      [74, 76, -20],
      [126, 74, 20],
      [70, 122, -10],
      [128, 122, 14],
      [100, 100, 0]
    ]
      .map(
        ([x, y, r]) =>
          `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-23 7Q0-31 23 7Q0 17-23 7z" fill="#fffaf0" stroke="#cfa86c" stroke-width="2.5"/><path d="M-11-7l3 8M0-12v9M11-7l-3 8" stroke="#cfa86c" stroke-width="2.5" stroke-linecap="round"/></g>`
      )
      .join(''),
  tam: [
    [-34, -8],
    [0, 4],
    [34, -8]
  ]
    .map(
      ([x, r]) =>
        `<g transform="translate(${100 + x} 100) rotate(${r})"><path d="M-15-52L15-52 18 46Q0 58-18 46z" fill="#efd999" stroke="#c7a85c" stroke-width="2.5"/><path d="M-6-50v96M6-50v96" stroke="#d6bb70" stroke-width="2"/><rect x="-18" y="-10" width="36" height="8" rx="4" fill="#d6382b"/></g>`
    )
    .join(''),
  cookie:
    '<g stroke="#c98341" stroke-width="5" stroke-linejoin="round"><path d="M72 46l8 17 19 2-14 13 4 19-17-10-17 10 4-19-14-13 19-2z" fill="#ffb938"/><path d="M132 100c-34-20-24-46-8-42 5 1 8 6 8 9 0-3 3-8 8-9 16-4 26 22-8 42z" fill="#d6382b"/><circle cx="94" cy="134" r="25" fill="#7dc79a"/></g><path d="M80 134q7-10 14 0t14 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="#fff"><circle cx="126" cy="72" r="3.5"/><circle cx="138" cy="72" r="3.5"/><circle cx="132" cy="84" r="3.5"/></g>',
  ball: [
    [72, 82],
    [106, 68],
    [134, 96],
    [84, 122],
    [118, 130],
    [102, 99]
  ]
    .map(
      ([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="20" fill="#fffdf6" stroke="#dcccaa" stroke-width="2.5"/><path d="M${x - 9} ${y - 6}l6 3M${x + 4} ${y - 9}l5 4M${x - 6} ${y + 7}l6-3M${x + 6} ${y + 5}l5 2" stroke="#cdb789" stroke-width="2.5" stroke-linecap="round"/><circle cx="${x}" cy="${y - 1}" r="3.5" fill="#5f9e55"/>`
    )
    .join(''),
  bun:
    '<circle cx="100" cy="102" r="56" fill="#b96f33"/><circle cx="100" cy="98" r="53" fill="#d69249"/><g stroke="#e9b36d" stroke-width="14" stroke-linecap="round"><path d="M64 62l72 72M136 62l-72 72"/></g><circle cx="100" cy="98" r="15" fill="#efc182"/><g fill="#fff">' +
    Array.from(
      { length: 26 },
      (_, i) =>
        `<circle cx="${(100 + 46 * Math.cos(i * 2.4) * Math.sqrt((i + 1) / 26)).toFixed(1)}" cy="${(98 + 46 * Math.sin(i * 2.4) * Math.sqrt((i + 1) / 26)).toFixed(1)}" r="2"/>`
    ).join('') +
    '</g>',
  rice:
    '<circle cx="100" cy="100" r="58" fill="#2b5f8a"/><circle cx="100" cy="100" r="48" fill="#e2602b"/><g stroke="#ffb27a" stroke-width="4" stroke-linecap="round">' +
    Array.from({ length: 30 }, (_, i) => {
      const a = i * 2.4,
        r = 42 * Math.sqrt(i / 30),
        x = 100 + r * Math.cos(a),
        y = 100 + r * Math.sin(a);
      return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(6 * Math.cos(i)).toFixed(1)} ${(6 * Math.sin(i)).toFixed(1)}"/>`;
    }).join('') +
    '</g><g fill="#4f9a58"><circle cx="82" cy="82" r="5"/><circle cx="120" cy="92" r="5"/><circle cx="98" cy="122" r="5"/></g>',
  maam: [
    [76, 76],
    [126, 78],
    [74, 124],
    [126, 126]
  ]
    .map(
      ([x, y]) =>
        `<circle cx="${x}" cy="${y}" r="24" fill="#e7c184" stroke="#c4935050" stroke-width="3"/><g stroke="#b98444" stroke-width="3" stroke-linecap="round">${[0, 45, 90, 135].map(a => `<path d="M${x - 15} ${y}h30" transform="rotate(${a} ${x} ${y})"/>`).join('')}</g><circle cx="${x}" cy="${y}" r="5" fill="#fff4da"/>`
    )
    .join(''),
  pie: '<circle cx="100" cy="100" r="60" fill="#b96f33"/><circle cx="100" cy="100" r="50" fill="#d6382b"/><g stroke="#efc182" stroke-width="11"><path d="M54 78h92M50 100h100M54 122h92M78 54v92M100 50v100M122 54v92"/></g><circle cx="100" cy="100" r="55" fill="none" stroke="#e2a55c" stroke-width="13" stroke-dasharray="13 4"/>',
  bake: '<rect x="36" y="58" width="128" height="84" rx="20" fill="#2b5f8a"/><path d="M38 84h-12v32h12M162 84h12v32h-12" fill="none" stroke="#2b5f8a" stroke-width="9" stroke-linejoin="round"/><rect x="47" y="69" width="106" height="62" rx="11" fill="#ffd27a"/><g fill="#c9772f"><ellipse cx="68" cy="86" rx="11" ry="6"/><ellipse cx="108" cy="82" rx="13" ry="6"/><ellipse cx="136" cy="98" rx="9" ry="6"/><ellipse cx="86" cy="112" rx="13" ry="6"/><ellipse cx="124" cy="118" rx="10" ry="5"/></g><g fill="#4f9a58"><circle cx="90" cy="96" r="3.500"/><circle cx="118" cy="101" r="3.500"/><circle cx="66" cy="106" r="3.500"/></g>',
  soup: '<circle cx="100" cy="100" r="60" fill="#12352a"/><circle cx="100" cy="100" r="49" fill="#b3261e"/><path d="M76 98c-4-18 22-28 34-14 16 0 18 24 2 28-14 8-34 2-36-14z" fill="#fffaf0"/><path d="M92 100c8-10 18-4 14 4" fill="none" stroke="#e5d8bd" stroke-width="4" stroke-linecap="round"/><g stroke="#4f9a58" stroke-width="4" stroke-linecap="round"><path d="M124 124l9 5M128 116l10-2M70 72l-7-7M78 66l-2-9M68 128l-7 6"/></g><g fill="#7d1520"><circle cx="66" cy="96" r="5"/><circle cx="104" cy="136" r="5"/><circle cx="130" cy="78" r="5"/></g>',
  nood: '<circle cx="100" cy="100" r="60" fill="#1f7a4d"/><circle cx="100" cy="100" r="50" fill="#fff6df"/><g fill="none" stroke="#e58a2b" stroke-width="6" stroke-linecap="round"><path d="M66 92c10-22 58-22 68 0M62 104c16-26 60-24 76 2M66 116c14-24 56-24 66 2M74 128c10-20 42-20 52 0M72 82c16-16 40-16 56 0"/></g><path d="M112 76c14-6 24 6 18 16" fill="none" stroke="#f0806a" stroke-width="11" stroke-linecap="round"/><path d="M70 110c-8 10 0 22 12 18" fill="none" stroke="#f0806a" stroke-width="11" stroke-linecap="round"/><g fill="#4f9a58"><circle cx="100" cy="98" r="4"/><circle cx="118" cy="116" r="4"/><circle cx="84" cy="88" r="4"/></g><path d="M40 30l78 70M54 22l70 74" stroke="#8a5232" stroke-width="6" stroke-linecap="round"/>',
  egg:
    '<path d="M152 118l34 22" stroke="#12352a" stroke-width="15" stroke-linecap="round"/><circle cx="96" cy="96" r="62" fill="#12352a"/><circle cx="96" cy="96" r="52" fill="#d6382b"/>' +
    [
      [78, 78],
      [118, 92],
      [84, 120]
    ]
      .map(
        ([x, y]) =>
          `<path d="M${x - 20} ${y}c-2-16 14-22 24-16 14-4 22 10 16 20-2 14-18 16-26 10-8 2-15-4-14-14z" fill="#fff"/><circle cx="${x}" cy="${y}" r="9" fill="#ffb938"/>`
      )
      .join('') +
    '<g fill="#7dc79a"><circle cx="104" cy="66" r="4"/><circle cx="58" cy="100" r="4"/><circle cx="116" cy="124" r="4"/></g>'
};

/* Puts a drawing on a plate. */
const plateSvg = k =>
  `<svg viewBox="10 10 180 184" aria-hidden="true"><circle cx="100" cy="107" r="85" fill="#12352a33"/><circle cx="100" cy="100" r="84" fill="#fff"/><circle cx="100" cy="100" r="71" fill="none" stroke="#12352a22" stroke-width="3"/>${G[k]}</svg>`;

/* Which drawing goes with which kind of food. */
const DRAW = {
  dumplings: 'dump',
  bread: 'loaf',
  cakes: 'cake',
  pies: 'pie',
  apps: 'dip',
  dinners: 'curry',
  cookies: 'cookie',
  casseroles: 'bake',
  rice: 'rice',
  soups: 'soup',
  mains: 'nood',
  wraps: 'tam',
  eggs: 'egg',
  sweets: 'ball'
};

/* One reaching arm, in a chosen skin tone and sleeve. */
const arm = (skin, slv, c) =>
  `<svg class="arm ${c}" viewBox="0 0 200 90" aria-hidden="true"><path d="M-10 45H140" stroke="${skin}" stroke-width="40" stroke-linecap="round"/><circle cx="150" cy="45" r="27" fill="${skin}"/><path d="M160 27l26-5M166 40h29M162 54l27 5" stroke="${skin}" stroke-width="13" stroke-linecap="round"/><path d="M150 24l10-17" stroke="${skin}" stroke-width="13" stroke-linecap="round"/><path d="M-10 45H70" stroke="${slv}" stroke-width="60"/></svg>`;

/* The four arms around the home page table. */
const ARMS =
  arm('#8a5232', '#d6382b', 'a1') +
  arm('#f0c39c', '#fff', 'a2') +
  arm('#e8b48a', '#2b5f8a', 'a3') +
  arm('#b97748', '#12352a', 'a4');

/* Photos for the home cooks’ recipes and the kids’ how-to guides. */
Object.assign(P, {
  "d-patatas-bravas": ["Patatas Bravas - Terraza.JPG", "Tamorlan", "CC BY-SA 3.0", ""],
  "d-spanish-sauteed-mushrooms-champinones-al-ajillo": ["Champiñones al ajillo (Madrid).jpg", "Tamorlan", "CC BY 3.0", ""],
  "d-pan-con-tomate": [", pan con tomate , - Flickr - arquera.jpg", "Emi Yañez", "CC BY 2.0", ""],
  "d-gambas-al-ajillo-spanish-shrimp": ["Gambas Al Ajillo (Spanish Garlic Shrimp).jpg", "Banej", "CC BY-SA 4.0", ""],
  "d-escalivada-recipe": ["Escalivada - 8564805343.jpg", "Sílvia Martín", "CC BY 2.0", ""],
  "d-salmorejo-spanish-chilled-tomato-soup": ["Salmorejo cordouan.JPG", "P.Lechien", "CC0", ""],
  "d-empanadillas": ["Empanadillas.jpg", "Fernand0", "CC BY-SA 2.0", ""],
  "d-kleftiko-greek-lamb-in-parchment": ["Kleftiko.JPG", "Lord Mountbatten", "CC BY-SA 3.0", ""],
  "i-fried-oysters": ["Fried Oysters & Collards at Drago's Restaurant, Metairie, Louisiana.jpg", "leighklotz", "CC BY 2.0", "Shown: fried oysters with collard greens"],
  "w-chinese-deep-fried-oysters": ["Fried oyster (2354518364).jpg", "pelican", "CC BY-SA 2.0", "Shown: Japanese-style fried oysters"],
  "r-mignonette-sauce-for-oysters": ["Oysters served on ice, with lemon and parsley.jpg", "David", "Public domain", "Shown: oysters on ice with lemon"],
  "r-favourite-sauce-for-oysters": ["Oysters - Auckland, New Zealand.jpg", "Daderot", "CC0", "Shown: oysters on the half shell"],
  "r-seafood-platter": ["Seafood platter in Paris.jpg", "林高志", "CC BY-SA 4.0", "Shown: a seafood platter in Paris"],
  "r-shrimp-po-boys-prawns": ["Po Boy (27825806001).jpg", "Sam Howzit", "CC BY 2.0", ""],
  "F-cioppino-recipe": ["Cioppino at Tadich Grill, San Francisco, California.jpg", "Zheng Zhou", "CC BY-SA 4.0", ""],
  "r-genius-easy-juicy-roast-turkey-dry-brined": ["Roast turkey from fall season.jpg", "Jim, the Photographer", "CC BY 2.0", ""],
  "r-easy-classic-cranberry-sauce": ["Cranberry sauce (4070500120).jpg", "Karen and Brad Emerson", "CC BY 2.0", ""],
  "n-potato-latkes": ["00 Potato Latkes.jpg", "Mark Mitchell", "CC BY 2.0", ""],
  "m-red-pozole-rojo": ["Pozole rojo flickr.jpg", "Martha Silva", "CC BY-SA 2.0", ""],
  "o-39087": ["Pasta chicken with cream sauce (2382791628).jpg", "Glen Edelson", "CC BY 2.0", "Shown: chicken pasta in a cream sauce"],
  "o-22782": ["Spaghetti with Meat Sauce in Plastic Container.jpg", "Kyu3", "CC BY-SA 4.0", ""],
  "o-54257": ["Meatloaf (1).jpg", "Renee Comet", "Public domain", ""],
  "o-67256": ["Vegan Cream Cheese Frosting cake (5644396833).jpg", "Veganbaking.net", "CC BY-SA 2.0", "Shown: a layer cake with cream cheese frosting"],
  "o-2886": ["Banana bread loaf, October 2008.jpg", "Whitney", "CC BY 2.0", ""],
  "o-99476": ["Beef and broccoli stir fry.jpg", "Joy", "CC BY 2.0", ""],
  "o-97496": ["Pile of snickerdoodles.jpg", "jim Winstead", "CC BY 2.0", ""],
  "o-85629": ["Potato gratin (7620845914).jpg", "pelican", "CC BY-SA 2.0", "Shown: a potato gratin"],
  "o-105865": ["Chili con carne (4431800858).jpg", "cyclonebill", "CC BY-SA 2.0", ""],
  "o-5170": ["Pancake stack with honey.jpg", "Shisma", "CC BY 4.0", ""],
  "o-58901": ["Mmm... vegetable beef soup with oven fresh rolls (7639323188) (2).jpg", "jeffreyw", "CC BY 2.0", ""],
  "o-80156": ["Gingerbread men.jpg", "Gaetan Lee", "CC BY 2.0", ""],
  "o-108231": ["Tortilla Soup.jpg", "Wikiwrimo", "CC BY-SA 4.0", ""],
  "o-304166": ["Tzatiki (3656301454).jpg", "Vegan Feast Catering", "CC BY 2.0", ""],
  "sk-wash": ["Child washes hands under running water in modern kitchen sink.jpg", "Shixart1985", "CC BY 2.0", ""],
  "sk-wash2": ["Hands washing with soap at a sink in a bright bathroom.jpg", "Shixart1985", "CC BY 2.0", ""],
  "sk-produce": ["Washing apples with water in a sink (15042552883).jpg", "Personal Creations", "CC BY 2.0", ""],
  "sk-produce2": ["Washing peas and carrots.jpg", "William A. O’Brien, U.S. Air Force", "Public domain", ""],
  "sk-measure": ["Hands pour oats from a jar into a blue bowl on a kitchen counter while cooking food in a cozy space with various ingredients nearby.jpg", "Shixart1985", "CC BY 2.0", ""],
  "sk-measure2": ["Flour and milk.JPG", "pfctdayelise", "CC BY-SA 2.5", ""],
  "sk-stir": ["Child mixes yellow batter in a bowl at a kitchen table during baking.jpg", "Shixart1985", "CC BY 2.0", ""],
  "sk-stir2": ["Adult and child whisking yellow batter together in a kitchen.jpg", "Shixart1985", "CC BY 2.0", ""],
  "sk-sift": ["A woman sieving corn flour in a metal sieve.jpg", "Shixart1985", "CC BY 2.0", ""],
  "sk-knead": ["Baker woman's hands kneading bread dough.jpg", "Shixart1985", "CC BY 2.0", ""],
  "sk-knead2": ["Closeup of female hand. hands in flour.jpg", "Shixart1985", "CC BY 2.0", ""],
  "sk-roll": ["Boy in a christmas sweater rolling the dough with a rolling pin.jpg", "Shixart1985", "CC BY 2.0", ""],
  "sk-roll2": ["Adult putting some flour on the kids board.jpg", "Shixart1985", "CC BY 2.0", ""],
  "sk-cutter": ["Young boy baking cookies in kitchen with equipment (49170453707).jpg", "Nenad Stojkovic", "CC BY 2.0", ""],
  "sk-cutter2": ["Making holiday cookie dough in a cozy kitchen with festive decorations and colorful cookie cutters.jpg", "Shixart1985", "CC BY 2.0", ""],
  "sk-balls": ["Balls of lefse dough.jpg", "Lance Fisher", "CC BY-SA 2.0", ""],
  "sk-balls2": ["Dough balls on the baking paper.jpg", "Shixart1985", "CC BY 2.0", ""],
  "sk-tear": ["Fresh Green Lettuce Leaves on a Plate.jpg", "Uthman salma", "CC0", ""],
  "sk-mash": ["Mashed banana in a bowl (15279725312).jpg", "Personal Creations", "CC BY 2.0", ""],
  "sk-mash2": ["Kartoffelstampfer 2015.jpg", "Superbass", "CC BY-SA 4.0", "Shown: a potato masher"],
  "sk-fold": ["Ravioli füllen.JPG", "Benreis", "CC BY 3.0", "Shown: filling fresh pasta"],
  "sk-fold2": ["Pierogi z mięsem.jpg", "Ewkaa", "CC BY-SA 4.0", ""],
  "sk-decorate": ["Biscuiteers Polka Dot Heart Product.jpg", "Merlinmerton", "CC BY-SA 3.0", ""],
  "sk-decorate2": ["Chocolate chip cookies with sprinkles, 2007.jpg", "Simon Law", "CC BY-SA 2.0", ""],
  "sk-table": ["Elegant table setting with vintage china and golden cutlery at a dining occasion.jpg", "Shixart1985", "CC BY 2.0", ""],
  "sk-wipe": ["Vaatdoek.jpg", "M.Minderhoud", "CC BY-SA 3.0", "Shown: a damp dishcloth"],
  "sk-egg": ["Woman preparing food in a kitchen while cracking an egg into a bowl.jpg", "Shixart1985", "CC BY 2.0", ""],
  "sk-egg2": ["Hands crack an egg in a kitchen setting.jpg", "Shixart1985", "CC BY 2.0", ""],
  "sk-spread": ["Preparing sandwiches with butter and cream cheese on brown bread at home during daytime.jpg", "Shixart1985", "CC BY 2.0", ""],
  "sk-citrus": ["Orange-lemon squeezer.jpg", "Susan Slater", "CC BY-SA 4.0", ""],
  "sk-citrus2": ["Lemon juice.jpg", "David Goehring", "CC BY 2.0", ""],
});

/* Which folder of Wikimedia’s image server each photo sits in. */
const FOLDER = {
  "r-flourless-orange-cake": "2c",
  "r-cretan-biscuits-greek-almond-cookies": "13",
  "r-tuna-mornay-casserole-pasta-bake": "92",
  "r-korean-beef-bulgogi-rice-bowls-the-easy-way": "a2",
  "r-minestrone-soup": "32",
  "r-vegetable-beef-soup": "8d",
  "r-one-pan-mongolian-beef-noodles-with-broccoli": "83",
  "r-pasta-alla-norma-eggplant-pasta": "e4",
  "m-black-beans-tamales-recipe": "8e",
  "m-chocolate-tamales-recipe": "0f",
  "m-vegan-tamales": "eb",
  "k-sweet-pineapple-tamales-tamales-de-pina": "92",
  "r-homemade-sausage-egg-mcmuffin": "6b",
  "C-veggie-breakfast-sandwich-recipe": "0b",
  "r-lemon-delicious-pudding": "0b",
  "r-chocolate-pudding-pots": "ac",
  "r-chocolate-self-saucing-pudding": "c1",
  "r-chicken-and-leek-pie": "09",
  "C-raspberry-hand-pies-recipe": "4f",
  "F-lemon-poppy-seed-cake": "83",
  "F-lettuce-wraps": "be",
  "r-greek-zucchini-tots-mini-fritters": "5a",
  "F-chimichurri-shrimp": "1e",
  "r-greek-chicken-gyros-with-tzatziki": "0d",
  "F-tunisian-chicken-with-cous-cous": "ee",
  "d-fattoush-salad": "a5",
  "n-shchavel-borscht-sorrel-soup": "17",
  "n-sauerkraut-soup-recipe-kapustnyak": "f3",
  "n-apple-cake-sharlotka-video": "42",
  "r-meat-pie-recipe": "52",
  "r-zucchini-slice": "61",
  "r-curried-sausages": "08",
  "r-rissoles": "2e",
  "r-pavlova-bombs": "27",
  "r-prawn-mango-avocado-summer-salad": "13",
  "o-45809": "e3",
  "d-patatas-bravas": "5e",
  "d-spanish-sauteed-mushrooms-champinones-al-ajillo": "f3",
  "d-pan-con-tomate": "ae",
  "d-gambas-al-ajillo-spanish-shrimp": "c5",
  "d-escalivada-recipe": "64",
  "d-salmorejo-spanish-chilled-tomato-soup": "ea",
  "d-empanadillas": "92",
  "d-kleftiko-greek-lamb-in-parchment": "49",
  "i-fried-oysters": "5f",
  "w-chinese-deep-fried-oysters": "cb",
  "r-mignonette-sauce-for-oysters": "d2",
  "r-favourite-sauce-for-oysters": "34",
  "r-seafood-platter": "d5",
  "r-shrimp-po-boys-prawns": "d5",
  "F-cioppino-recipe": "3a",
  "r-genius-easy-juicy-roast-turkey-dry-brined": "cf",
  "r-easy-classic-cranberry-sauce": "cc",
  "n-potato-latkes": "55",
  "m-red-pozole-rojo": "c3",
  "o-39087": "84",
  "o-22782": "9b",
  "o-54257": "08",
  "o-67256": "e4",
  "o-2886": "64",
  "o-99476": "58",
  "o-97496": "ac",
  "o-85629": "c3",
  "o-105865": "29",
  "o-5170": "1b",
  "o-58901": "f6",
  "o-80156": "49",
  "o-108231": "9a",
  "o-304166": "8e",
  "sk-wash": "08",
  "sk-wash2": "69",
  "sk-produce": "9d",
  "sk-produce2": "95",
  "sk-measure": "6c",
  "sk-measure2": "72",
  "sk-stir": "02",
  "sk-stir2": "d9",
  "sk-sift": "83",
  "sk-knead": "5c",
  "sk-knead2": "0e",
  "sk-roll": "f6",
  "sk-roll2": "dc",
  "sk-cutter": "dd",
  "sk-cutter2": "a4",
  "sk-balls": "1f",
  "sk-balls2": "bd",
  "sk-tear": "44",
  "sk-mash": "db",
  "sk-mash2": "bd",
  "sk-fold": "b8",
  "sk-fold2": "78",
  "sk-decorate": "bc",
  "sk-decorate2": "8b",
  "sk-table": "52",
  "sk-wipe": "eb",
  "sk-egg": "33",
  "sk-egg2": "4e",
  "sk-spread": "8e",
  "sk-citrus": "65",
  "sk-citrus2": "ad",
  "gyoza": "05",
  "loaf": "97",
  "farl": "12",
  "chapati": "2c",
  "tortilla": "aa",
  "flatbread": "cd",
  "kheer": "46",
  "arroz": "49",
  "sutlac": "19",
  "pudding": "40",
  "partyjollof": "c9",
  "jollof": "0a",
  "coconut": "98",
  "moussaka": "fd",
  "harira": "ca",
  "padthai": "39",
  "empanada": "78",
  "alfajor": "0c",
  "shakshuka": "18",
  "mole": "30",
  "paella": "12",
  "biryani": "5a",
  "risalamande": "d9",
  "momo": "af",
  "pierogi": "0f",
  "pelmeni": "df",
  "tamal": "48",
  "maamoul": "4c",
  "muerto": "02",
  "tresleches": "7e",
  "applepie": "2f",
  "bobotie": "f1",
  "borscht": "a7",
  "croissant": "93",
  "wellington": "a9",
  "chilaquiles": "f7",
  "spanakopita": "37",
  "buche": "84",
  "cookies": "2f",
  "treecookies": "6c",
  "ladoo": "39",
  "jiaozi": "ed",
  "r-malfatti-italian-spinach-ricotta-dumplings": "b5",
  "r-siu-mai-shumai-steamed-dumplings": "5e",
  "r-easy-ricotta-gnocchi-with-creamy-mushroom-sauce": "6a",
  "w-har-gow": "da",
  "w-ham-sui-gok": "b0",
  "w-sticky-rice-dumpling-shanghai-pork-zongzi": "c4",
  "F-homemade-potato-gnocchi": "91",
  "F-pan-fried-gnocchi": "61",
  "F-baked-gnocchi-with-kale-sausage": "12",
  "F-gnocchi-with-mushrooms": "cd",
  "r-banana-bread-recipe": "55",
  "r-cheese-herb-garlic-quick-bread": "d5",
  "r-cinnamon-apple-bread": "b3",
  "r-pide-turkish-flat-bread": "1c",
  "r-cornbread-muffins": "0a",
  "r-garlic-bread": "df",
  "r-cheese-garlic-crack-bread-pull-apart-bread": "eb",
  "r-easy-soft-flatbread-yeast": "3f",
  "r-aloo-paratha-indian-potato-stuffed-flatbread": "eb",
  "r-soft-no-knead-dinner-rolls": "ec",
  "F-focaccia": "18",
  "F-manoushe-recipe": "94",
  "F-sourdough-bread": "fc",
  "F-cornbread-recipe": "6c",
  "F-jalapeno-cheddar-cheese-bread": "b7",
  "F-pumpkin-bread": "0f",
  "r-tres-leches-cake": "75",
  "r-french-apple-cake-recipe": "40",
  "r-birthday-cake": "51",
  "r-pistachio-cake": "10",
  "r-basque-cheesecake": "be",
  "r-honey-cake": "a8",
  "r-black-forest-cake": "b5",
  "r-pineapple-upside-down-cake": "d1",
  "r-christmas-cake-moist-easy-fruit-cake": "cb",
  "r-coffee-cake-with-cinnamon-streusel": "8b",
  "r-best-pound-cake": "94",
  "F-carrot-cake-recipe": "b5",
  "F-strawberry-shortcake": "17",
  "F-apple-cake": "cc",
  "F-vegan-meyer-lemon-coconut-bundt-cake": "5c",
  "F-olive-oil-cake": "ec",
  "F-pumpkin-cheesecake": "8d",
  "F-easy-flourless-chocolate-torte": "84",
  "F-blueberry-coffee-cake": "ec",
  "F-huckleberry-cake": "16",
  "F-cranberry-cake": "c0",
  "r-apple-pie-recipe": "5a",
  "r-pumpkin-pie": "24",
  "r-pecan-pie": "1f",
  "r-chocolate-cream-pie": "9b",
  "F-apple-pie-recipe": "7d",
  "F-blackberry-pie": "69",
  "F-peach-skillet-pie": "29",
  "F-rustic-strawberry-galette-with-seeded-rye-crust": "b8",
  "F-plum-galette": "14",
  "F-berry-tart-with-shortbread-crust": "bb",
  "F-rhubarb-tart": "da",
  "C-naturally-sweetened-pecan-pie-recipe": "a0",
  "F-tomato-tart": "81",
  "F-chicken-pot-pie-with-biscuits": "83",
  "F-spanakopita-pie": "0b",
  "F-cottage-pie": "d8",
  "r-easy-french-apple-tart": "65",
  "r-flan-patissier-french-custard-tart": "3d",
  "r-blueberry-tart-with-almond-filling": "c2",
  "r-pistachio-pear-tart": "37",
  "r-salted-caramel-tart": "b0",
  "r-peanut-butter-caramel-pie": "ad",
  "r-family-meat-pie": "9b",
  "r-french-mushroom-tart": "d0",
  "F-vegan-tart": "30",
  "F-roasted-fig-tart-with-honey-and-mascarpone": "5c",
  "F-asparagus-tart": "4e",
  "r-chocolate-crinkle-cookies": "8d",
  "r-the-chocolate-chip-cookies-of-my-dreams": "ae",
  "r-nutella-stuffed-cookies": "a0",
  "r-christmas-cookies-vanilla-biscuits": "b2",
  "r-italian-almond-cookies-ricciarelli": "97",
  "r-best-easy-peanut-butter-cookies": "74",
  "r-white-chocolate-macadamia-nut-cookies": "9d",
  "B-classic-vegan-chocolate-chip-cookies-1-bowl": "3d",
  "B-gluten-free-chocolate-crinkle-cookies-vegan": "71",
  "B-1-bowl-snickerdoodle-cookies-vegan-gf": "21",
  "C-mexican-wedding-cookies": "6d",
  "C-peanut-butter-blossoms": "00",
  "C-thumbprint-cookies-recipe": "41",
  "C-monster-cookies-recipe": "34",
  "C-healthy-gingerbread-cookies": "1f",
  "r-lasagna": "16",
  "r-baked-mac-and-cheese": "19",
  "r-one-pan-portuguese-chicken-and-potato-bake": "f0",
  "r-cottage-pie": "b0",
  "r-shepherds-pie": "19",
  "r-chicken-pot-pie": "bc",
  "r-fish-pie": "09",
  "r-pastel-de-choclo-chilean-corn-and-beef-casserole": "52",
  "r-chicken-beans-casserole-chicken-cassoulet-recipe": "a5",
  "r-green-bean-casserole": "73",
  "r-creamy-corn-casserole": "bf",
  "r-mexican-lasagna-enchilada-stack": "ba",
  "r-baked-spinach-ricotta-rotolo": "8f",
  "F-lasagna-recipe": "6b",
  "F-vegetable-lasagna": "ba",
  "F-eggplant-parmesan": "72",
  "F-classic-green-bean-casserole": "82",
  "F-enchilada-casserole": "1f",
  "F-sweet-potato-casserole": "83",
  "C-baked-mostaccioli": "6c",
  "r-portuguese-chicken-and-rice-one-pot-recipe": "c2",
  "r-jamaican-rice-and-peas": "2b",
  "r-one-pot-mexican-chicken-rice": "e6",
  "r-korean-kimchi-fried-rice": "1c",
  "r-pineapple-fried-rice-thai": "00",
  "r-oven-baked-chicken-and-rice": "ae",
  "r-bibimbap": "f5",
  "r-jewelled-rice-pilaf": "a3",
  "r-kedgeree": "b8",
  "r-one-pot-moussaka-beef-rice-pilaf": "8e",
  "F-spanish-rice": "0e",
  "F-pineapple-fried-rice": "fd",
  "F-nasi-goreng-indonesian-fried-rice": "3e",
  "F-middle-eastern-rice": "81",
  "F-persian-chicken-with-chelow-and-yogurt-sauce": "a9",
  "F-mexican-chicken-and-rice": "39",
  "r-hungarian-goulash-recipe": "c3",
  "r-moroccan-harira-soup-with-lamb": "0d",
  "r-vietnamese-chicken-pho-soup-pho-ga": "49",
  "r-classic-pumpkin-soup": "b2",
  "r-lentil-soup": "ee",
  "r-leek-and-potato-soup": "36",
  "r-pea-and-ham-soup": "c8",
  "r-easy-broccoli-cheese-soup": "68",
  "r-tom-yum-soup-thai": "d8",
  "r-laksa-soup": "31",
  "r-fish-chowder-soup": "c8",
  "r-thai-coconut-pumpkin-soup": "30",
  "r-chicken-and-sweet-corn-soup-with-noodles": "93",
  "F-italian-wedding-soup": "3e",
  "F-thai-coconut-noodle-soup-khao-soi": "0c",
  "F-minestrone-soup": "31",
  "F-lasagna-soup": "89",
  "C-best-lentil-soup-recipe": "bc",
  "C-vegetarian-tortilla-soup": "5b",
  "r-thai-glass-noodles-pad-woon-sen": "95",
  "r-hokkien-noodles": "41",
  "r-singapore-vermicelli-noodles-with-chicken": "5b",
  "r-garlic-noodles": "57",
  "r-japchae-korean-noodles": "e7",
  "r-vietnamese-pork-noodle-bowls": "52",
  "r-spicy-sichuan-pork-noodles": "04",
  "r-thai-stir-fried-noodles-pad-see-ew": "34",
  "r-mie-goreng": "f0",
  "r-dan-dan-noodles-spicy-sichuan-noodles": "49",
  "r-crispy-noodles-with-chicken": "9d",
  "r-one-pan-baked-butter-chicken": "3c",
  "r-one-tray-moroccan-baked-chicken-with-chickpeas": "0a",
  "F-longevity-noodles": "9b",
  "F-drunken-noodles-pad-kee-mao": "5b",
  "F-singapore-noodles": "50",
  "F-soba-noodles-recipe": "3a",
  "F-lo-mein": "b4",
  "C-veggie-sesame-noodles-recipe": "f6",
  "m-homemade-beef-tamales-recipe": "f0",
  "m-pork-tamales": "d7",
  "m-tamales-chicken-in-green-salsa": "2c",
  "m-mexican-sweet-tamales": "9a",
  "m-crab-empanadas-recipe": "a9",
  "m-empanadas-de-calabaza-pumpkin-turnover": "c0",
  "k-green-chicken-tamales-tamales-verdes-de-pollo": "7c",
  "k-rhubarb-baked-empanadas": "97",
  "r-polish-cabbage-rolls-golabki-recipe": "c2",
  "r-vietnamese-rice-paper-rolls-spring-rolls": "e9",
  "r-spring-rolls": "fa",
  "F-smoked-chicken-enchiladas": "6c",
  "F-simple-chicken-enchiladas": "b9",
  "C-vegetarian-enchiladas-recipe": "b5",
  "C-vegetarian-breakfast-burritos-recipe": "44",
  "r-devilled-eggs": "bc",
  "r-shirred-eggs-baked-eggs": "d8",
  "r-fluffy-egg-white-omelette": "b1",
  "r-poached-eggs": "03",
  "r-scrambled-eggs": "20",
  "r-bacon-egg-breakfast-muffins": "07",
  "r-healthy-egg-muffins": "2c",
  "r-egg-foo-young": "fe",
  "r-shakshuka-baked-eggs": "5f",
  "r-caprese-baked-eggs": "25",
  "r-mexican-breakfast-tacos-chorizo-and-egg": "f1",
  "r-baked-vegetable-frittata": "7a",
  "r-sausage-bacon-country-breakfast-casserole": "51",
  "F-turkish-eggs": "13",
  "F-baked-eggs": "f0",
  "F-breakfast-strata-with-mushrooms-caramelized-onions-goat-cheese-thyme": "f8",
  "C-perfect-scrambled-eggs": "40",
  "C-egg-bites": "2c",
  "C-favorite-fried-eggs-recipe": "cd",
  "C-best-frittata-recipe": "b5",
  "F-shrimp-ceviche-verde": "13",
  "F-korean-meatballs-recipe": "38",
  "F-sticky-asian-chicken-wings": "ce",
  "F-stuffed-mushrooms": "72",
  "F-tuna-tostada": "05",
  "F-whipped-feta": "6e",
  "F-baked-feta-with-chickpeas": "7c",
  "F-shrimp-saganaki": "7d",
  "C-7-layer-dip-recipe": "94",
  "C-baked-feta-dip-recipe": "e3",
  "C-crispy-falafel-recipe": "76",
  "r-spinach-and-artichoke-dip": "e4",
  "r-hot-buffalo-chicken-dip": "c3",
  "r-queso-dip-mexican-cheese-dip": "01",
  "r-homemade-french-onion-dip": "13",
  "r-hot-corn-dip": "6f",
  "r-smoked-salmon-dip": "85",
  "r-greek-meatballs": "ac",
  "r-pakora-indian-vegetable-fritters": "02",
  "r-spinach-ricotta-puffs": "c1",
  "r-crispy-thai-pork-bites-with-sweet-chilli-sauce": "30",
  "r-chorizo-bites-in-sweet-spicy-sauce": "3a",
  "r-crispy-korean-pancakes": "97",
  "C-baked-tostones-recipe": "8b",
  "C-baked-jalapeno-poppers-recipe": "50",
  "F-skordalia": "6a",
  "F-moroccan-lamb-tagine": "14",
  "F-chicken-korma": "a8",
  "F-baked-eggplant-tikka-masala": "fd",
  "F-massaman-curry": "80",
  "F-thai-green-curry": "88",
  "F-grilled-jerk-chicken-and-peach-skewers": "16",
  "F-cuban-chicken-with-chili-roasted-yams": "02",
  "F-brazilian-fish-stew-aka-moqueca": "6b",
  "F-grilled-peruvian-chicken-with-green-sauce": "1a",
  "F-how-to-make-pupusas": "73",
  "F-korean-tacos": "03",
  "F-sumac-chicken-with-meyer-lemons": "87",
  "F-tofu-shawarma-bowls": "3d",
  "F-chickpea-curry": "e3",
  "F-berbere-potatoes": "b5",
  "r-african-chicken-curry-kuku-paka": "50",
  "r-melting-afghani-chickpea-curry": "37",
  "r-lamb-korma-curry": "0c",
  "r-palak-paneer-indian-spinach-curry-with-cheese": "b5",
  "r-goan-fish-curry-indian": "31",
  "r-dal-indian-lentil-curry": "f0",
  "r-qeema-indian-curried-beef": "43",
  "r-panang-curry": "06",
  "r-chicken-satay-curry": "b9",
  "r-brazilian-chickpea-curry": "6a",
  "r-korean-bbq-marinated-beef-short-ribs-galbi": "46",
  "r-korean-beef-bowl-bulgogi-korean-bbq-beef": "ce",
  "r-greek-kofta-kebabs": "2f",
  "r-pastitsio-greek-beef-pasta-bake": "1a",
  "F-peruvian-burritos": "0b",
  "r-thai-black-sticky-rice-pudding": "29",
  "r-bread-and-butter-pudding": "72",
  "r-creamy-cinnamon-rice-pudding": "e6",
  "r-self-saucing-butterscotch-pudding": "b3",
  "r-sticky-toffee-pudding": "b3",
  "r-chocolate-mousse": "f6",
  "B-strawberry-chia-pudding": "c1",
  "B-creamy-mocha-chia-pudding": "ca",
  "B-creamy-vegan-rice-pudding": "72",
  "B-vegan-tiramisu-pudding": "29",
  "B-vegan-peanut-butter-banana-pudding": "ac",
  "B-overnight-chocolate-chia-seed-pudding": "63",
  "F-cardamom-latte-panna-cotta": "80",
  "F-chia-pudding": "aa",
  "C-baked-apples-recipe": "42",
  "F-zesty-lemon-bars": "45",
  "F-strawberry-cobbler": "0f",
  "F-strawberry-tiramisu": "76",
  "F-tiramisu": "3d",
  "F-cherry-clafoutis": "1f",
  "F-apple-crisp": "f7",
  "F-mini-pavlovas-with-strawberry-rhubarb-mint": "27",
  "C-mixed-berry-crisp-recipe": "b5",
  "F-ice-cream": "b7",
  "C-gluten-free-peach-crisp-recipe": "34",
  "C-strawberry-rhubarb-crisp": "25",
  "i-egusi-soupwith-lumps": "78",
  "i-suyaspicy-grilled-kebab": "a3",
  "i-puff-puff": "5d",
  "i-chin-chin": "c4",
  "i-moin-moin": "24",
  "i-black-eyed-peas-frittersakaraacarajeakla": "55",
  "i-ghana-jollof-rice": "fc",
  "i-african-rice-and-beanswaakye": "5e",
  "i-red-redafrican-stewed-black-eyed-peas": "8b",
  "i-kelewele-or-alocospicy-fried-plantains": "52",
  "i-lemon-garlic-chickenyassa-chicken": "d5",
  "i-maafe-west-african-peanut-soup": "0b",
  "i-thieboudienne-ceebu-jen-poisson-au-riz": "cf",
  "i-doro-wat-ethiopian-chicken-stew": "54",
  "i-injera": "f6",
  "i-sukuma-wiki": "67",
  "i-easy-mandazi": "99",
  "i-githeri": "bb",
  "i-bunny-chow": "83",
  "i-malva-pudding": "9e",
  "i-milk-tart": "69",
  "i-traditional-koeksisters": "88",
  "i-mozambique-peri-peri-grill-chicken": "4d",
  "d-egyptian-koshari-recipe": "e9",
  "d-foul-mudammas-recipe": "58",
  "d-hawawshi-recipe": "99",
  "d-umm-ali-egyptian-bread-pudding": "9c",
  "d-molokhia": "96",
  "d-basbousa-almond-coconut-semolina-cake": "ca",
  "d-kibbeh-recipe": "37",
  "d-mujadara-lentils-and-rice-with-crispy-onions": "c9",
  "d-how-to-make-hummus": "bf",
  "d-baba-ganoush-recipe": "6f",
  "d-shish-tawook": "40",
  "d-tahdig-recipe-crispy-persian-rice": "69",
  "d-ghormeh-sabzi": "44",
  "d-fesenjan-persian-pomegranate-walnut-stew": "1c",
  "d-kuku-sabzi-persian-baked-omelet": "35",
  "d-joojeh-kabob-persian-chicken-kabob-recipe": "19",
  "d-zaalouk-moroccan-eggplant-salad": "45",
  "d-beef-tagine": "45",
  "n-ukrainian-syrniki-recipe": "0d",
  "n-cherry-vareniki-cherry-pierogies": "72",
  "n-stuffed-cabbage-rolls": "cd",
  "n-easy-chicken-kiev-recipe": "ea",
  "n-olivye-ukrainian-potato-salad": "6f",
  "n-paska-easter-bread-recipe-kulich": "c7",
  "n-kievsky-aka-kiev-cake-recipe": "16",
  "n-borscht-recipe-with-meat": "13",
  "n-pierogi-recipe": "8c",
  "n-russian-pelmeni-recipe-new-dough-recipe": "b6",
  "n-baked-piroshki-recipe-2-filling-options-sweet-or-savory": "b0",
  "n-beef-stroganoff": "4d",
  "n-okroshka-recipe-russian-summer-soup": "3f",
  "n-8-layer-honey-cake-recipe-medovik": "d5",
  "n-napoleon-cake-recipe": "7e",
  "n-moms-pryaniki-with-mint-glaze-recipe": "52",
  "n-beef-barley-and-pickle-soup-rassolnik": "ea",
  "n-russian-vinaigrette-recipe-with-beets-and-sauerkraut": "cb",
  "r-samosa-recipe": "ff",
  "r-vindaloo": "70",
  "r-butter-chicken": "e5",
  "r-naan-recipe": "1d",
  "r-rogan-josh": "ee",
  "r-chicken-tikka-masala": "61",
  "r-beef-biryani": "0e",
  "r-easy-chickpea-potato-curry-chana-aloo-curry": "a3",
  "r-oven-baked-tandoori-chicken": "3b",
  "r-classic-lamingtons": "e1",
  "r-anzac-biscuits-golden-oatmeal-cookies": "08",
  "r-pavlova-recipe": "67",
  "r-party-pies-mini-beef-pies": "0c",
  "r-b85-beef-sausage-rolls": "86",
  "r-special-pork-fennel-sausage-rolls": "8c",
  "r-caramel-slice": "60",
  "r-chicken-parmigiana": "f8",
  "r-lemonade-scones": "08",
  "r-pikelets": "0b",
  "r-asian-glazed-baked-barramundi-recipe": "db",
  "r-easy-creamy-cheesy-potato-bake": "2a",
  "r-roast-lamb-leg-with-gravy": "32",
  "r-creamy-garlic-prawns-shrimp": "e8"
};

/* These go last, so an older photo can’t take their place. */
aiPics();

/* Where a photo loads from: Wikimedia Commons, Pexels, the 910 Design Co. site or the KinCooks WordPress site, at the width asked for. */
const photoUrl = (k, w = 960) => {
  const f = P[k][0];
  if (f.startsWith('wp:')) return `https://910designco.wordpress.com/wp-content/uploads/2026/12/kincooks-${f.slice(3)}.jpg?w=${w}`;
  if (f.startsWith('img:')) return `img/dishes/${f.slice(4)}-${w > 500 ? 1280 : 500}.jpg`;
  if (f.startsWith('kc:')) return `https://kincooks.wordpress.com/wp-content/uploads/2027/01/kincooks-${f.slice(3)}${f.endsWith('.png') ? '' : '.jpg'}?w=${w}`;
  if (f.startsWith('pexels:')) {
    const id = f.slice(7);
    return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
  }
  const n = encodeURIComponent(f.replace(/ /g, '_')),
    d = FOLDER[k];
  return `https://thumb.wikimedia.org/wikipedia/commons/thumb/${d[0]}/${d}/${n}/${w}px-${n}`;
};

/* If a photo can’t load, try its main address once more. If that fails too, show a drawing. */
document.addEventListener(
  'error',
  e => {
    const m = e.target;
    if (!m.matches?.('img[data-ph]')) return;
    const f = P[m.dataset.ph][0];
    if (m.dataset.again || /^(pexels|wp|kc|img):/.test(f)) {
      m.outerHTML = drawn('mains', m.className);
      return;
    }
    m.dataset.again = 1;
    m.removeAttribute('srcset');
    m.src = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=960`;
  },
  true
);

/* A food photo. The browser picks the sharpest size its screen can use. */
const art = (k, alt = '', c = 'art') =>
  `<img class="${c}" data-ph="${k}" src="${photoUrl(k)}" srcset="${[500, 960, 1280].map(w => `${photoUrl(k, w)} ${w}w`).join(', ')}" sizes="(max-width: 700px) 92vw, 440px" width="960" height="640" loading="lazy" decoding="async" alt="${esc(alt)}">`;

/* The note for a picture made with AI. It stays hidden until someone taps that picture. Real photos never get one. */
const aiNote = (k, t = 'Picture made with AI to show the finished dish.') => (AI[k] ? `<p class="small ainote" data-ai="${k}" role="status" hidden>${t}</p>` : '');
document.addEventListener('click', e => {
  const i = e.target.closest?.('img[data-ph]') || (!e.detail && e.target.matches?.('.tcard') && $('img[data-ph]', e.target));
  /* In a link, the tap goes to the recipe. Its page has the note. */
  if (!i || !AI[i.dataset.ph] || i.closest('a')) return;
  const box = i.closest('figure,details,.fcard,.rec,.w') || document,
    n = box.querySelector(`.ainote[data-ai="${CSS.escape(i.dataset.ph)}"]`);
  if (!n) return;
  if (i.closest('summary,button')) n.hidden = false;
  else n.hidden = !n.hidden;
});

/* The credit line under a photo. */
const shot = k =>
  AI[k] ? aiNote(k) : `<p class="small">${P[k][3] ? P[k][3] + '. ' : ''}Photo: <a href="${file(k)}" target="_blank" rel="noopener">${esc(P[k][1])}</a>, ${lic(P[k][2]) ? `<a href="${lic(P[k][2])}" target="_blank" rel="noopener">${P[k][2]}</a>` : P[k][2].toLowerCase()}, cropped.</p>`;

/* Checks that an uploaded file’s id looks right. */
const okId = v => /^[\w-]{6,80}$/.test(String(v || ''));

/* Shows a photo or video that a cook uploaded. */
const media = (x, c = '') =>
  okId(x.a)
    ? x.v
      ? `<video class="${c}" src="/_blob/${x.a}" controls preload="metadata" playsinline aria-label="Video from ${esc(x.n || 'a cook')}"></video>`
      : `<img class="${c}" src="/_blob/${x.a}" loading="lazy" alt="${esc(x.c || 'A photo from ' + (x.n || 'a cook'))}">`
    : '';

/* A drawing, for recipes with no photo. */
const drawn = (f, c = 'art') => `<span class="${c} drawn d-${f}">${plateSvg(DRAW[f])}</span>`;

/* Picks the best picture for a recipe: the cook’s, ours, a family photo, or a drawing. */
const pic = (r, c = 'art') => {
  if (r.b)
    return `<img class="${c}" src="img/${r.b}.jpg" width="${r.bw}" height="${r.bh}" loading="lazy" alt="${esc(r.t)}">`;
  if (P[r.p]) return art(r.p, r.t, c);
  const u = pics(r.id).find(x => !x.v);
  return u ? media(u, c) : drawn(r.f, c);
};

/* A small picture for a country tile. */
const tile = a => {
  const r = a.find(x => P[x.p]);
  return r ? art(r.p, '', '') : drawn(a[0]?.f || 'bread', '');
};

/* A dropdown with a photo, a title and a short line. Ones that share a group close each other. */
const drop = (img, t, line, body, group = '') =>
  `<details class="region" ${group ? `name="${group}"` : ''}><summary>${img}<span><b>${t}</b>${line ? `<small>${line}</small>` : ''}</span></summary><div class="more">${body}</div></details>`;

/* Recipe links with small photos, for inside a dropdown. */
const dishes = l =>
  `<div class="ctry">${l.map(r => `<a href="#recipe-${r.id}">${tile([r])}<span><b>${r.t}</b></span></a>`).join('')}</div>`;
