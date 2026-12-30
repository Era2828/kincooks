/* ============================================================================
   KINCOOKS  |  AROUND THE WORLD
   The bottom of every recipe page: how other countries make the same kind of dish, and what to swap.
   ============================================================================
   In this file:
     ADJ        “Italian” for Italy, and so on.
     DISH_KINDS Every kind of dish, with its country versions. To add one, copy a line.
                  Name | words that find it | what we call it
                    Country | what the dish is called there | out > in ; out > in
                  A ~ before the country means it’s our own twist, not a traditional dish.
     kindOf     Which kind of dish a recipe is.
     ADDS       Allergens a swap can bring in.
     versions   The whole section, for our recipes and shared ones.
   ============================================================================ */

/* What we call food from each country. */
const ADJ = {
  Ethiopia: 'Ethiopian',
  Ghana: 'Ghanaian',
  Kenya: 'Kenyan',
  Mozambique: 'Mozambican',
  Nigeria: 'Nigerian',
  Senegal: 'Senegalese',
  'South Africa': 'South African',
  Egypt: 'Egyptian',
  Iran: 'Persian',
  Lebanon: 'Lebanese',
  Morocco: 'Moroccan',
  Tunisia: 'Tunisian',
  Greece: 'Greek',
  Italy: 'Italian',
  Portugal: 'Portuguese',
  Spain: 'Spanish',
  Türkiye: 'Turkish',
  Denmark: 'Danish',
  France: 'French',
  Germany: 'German',
  Ireland: 'Irish',
  Sweden: 'Swedish',
  'United Kingdom': 'British',
  Hungary: 'Hungarian',
  Poland: 'Polish',
  Russia: 'Russian',
  Ukraine: 'Ukrainian',
  Afghanistan: 'Afghan',
  India: 'Indian',
  Nepal: 'Nepali',
  China: 'Chinese',
  Indonesia: 'Indonesian',
  Japan: 'Japanese',
  Malaysia: 'Malaysian',
  Philippines: 'Filipino',
  'South Korea': 'Korean',
  Thailand: 'Thai',
  Vietnam: 'Vietnamese',
  Argentina: 'Argentinian',
  Brazil: 'Brazilian',
  Chile: 'Chilean',
  Cuba: 'Cuban',
  'El Salvador': 'Salvadoran',
  Jamaica: 'Jamaican',
  Mexico: 'Mexican',
  Peru: 'Peruvian',
  'United States': 'American',
  Australia: 'Australian'
};

/* Every kind of dish. The first one whose words match a recipe’s name wins. */
const DISH_KINDS = `
# oysters | oysters? | oysters
Japan | Kaki fry | the coating > panko breadcrumbs ; the sauce > tonkatsu sauce and lemon
United States | Oysters Rockefeller | the topping > spinach, parsley, butter and breadcrumbs, baked until hot
South Korea | Gul jeon | the coating > flour and beaten egg ; the sauce > soy sauce, vinegar and scallions
China | Steamed oysters with garlic | the sauce > garlic, ginger, scallions and soy sauce
France | Huîtres à la mignonette | the sauce > red wine vinegar, shallot and cracked pepper
# noodlesoup | pho|laksa|khao soi|ramen|noodle soup|tom yum | noodle soup
Vietnam | Phở | the broth spices > star anise, cinnamon and charred ginger ; the noodles > flat rice noodles ; the toppings > basil, lime and bean sprouts
Japan | Ramen | the broth base > miso or soy sauce ; the noodles > springy wheat noodles ; the toppings > soft egg, nori and corn
Malaysia | Laksa | the broth > coconut milk and laksa paste ; the toppings > shrimp, tofu puffs and bean sprouts
Thailand | Khao soi | the broth > coconut milk and curry paste ; the toppings > crispy noodles, pickled mustard greens and lime
China | Lanzhou beef noodles | the broth > clear beef broth with ginger ; the finish > chili oil, cilantro and scallions
# chowder | chowder|cioppino|moqueca|fish stew|seafood stew|bouillabaisse | fish stew
Brazil | Moqueca | the broth > coconut milk, tomatoes and lime ; the cooking fat > red palm oil (dendê) ; the herb > cilantro
France | Bouillabaisse | the broth > tomatoes, fennel, saffron and orange peel ; the side > toast with garlic mayonnaise
United States | New England clam chowder | the broth > milk or cream and potatoes ; the fish > clams ; the seasoning > bacon and thyme
Senegal | Caldou | the broth > tomato, okra and lemon ; the side > white rice
Portugal | Caldeirada | the broth > layers of potato, onion, peppers and tomato ; the seasoning > bay leaf and paprika
# beetsoup | borsch|borscht|kapusnyak|rassolnik|okroshka|cabbage soup|solyanka | beet or cabbage soup
Poland | Barszcz czerwony | the chunky vegetables > clear beet broth ; the topping > little mushroom dumplings ; the sour note > soured beet juice or lemon
Ukraine | Green borscht | the beets or cabbage > sorrel, or spinach with lemon ; the topping > boiled egg and sour cream
Russia | Shchi | the beets > cabbage or sauerkraut ; the herb > dill and bay leaf
Germany | Kohlsuppe | the beets > cabbage and caraway ; the meat > smoked sausage
~South Korea | Kimchi soup | the cabbage or beets > kimchi ; the seasoning > gochugaru and garlic ; the topping > tofu and scallions
# beansoup | lentil soup|minestrone|harira|pea and ham|githeri|chili|bean soup|split pea|beans|ful | bean dish
Morocco | Harira | the beans > chickpeas and lentils ; the spices > ginger, turmeric and cinnamon ; the finish > lemon and cilantro
Italy | Pasta e fagioli | the beans > cannellini or borlotti beans ; the extras > small pasta ; the finish > rosemary, olive oil and Parmesan
Brazil | Feijoada | the beans > black beans ; the meat > smoked sausage and pork ; the side > rice, orange slices and toasted cassava flour
India | Dal | the beans > red or yellow lentils ; the spices > cumin, turmeric and ginger, sizzled in ghee
Mexico | Frijoles charros | the beans > pinto beans ; the seasoning > bacon, jalapeño, tomato and cilantro
United States | Chili | the beans > kidney beans ; the spices > chili powder and cumin ; the topping > cheddar and onions
Kenya | Githeri | the extras > whole corn kernels ; the seasoning > onion, tomato and cilantro
# chickensoup | chicken.*soup|tortilla soup|wedding soup|chicken broth | chicken soup
Greece | Avgolemono | the noodles > rice or orzo ; the finish > egg and lemon, whisked in off the heat
Mexico | Sopa de tortilla | the broth base > tomato and dried chile ; the topping > fried tortilla strips, avocado and lime
Thailand | Tom kha gai | the broth > coconut milk, lemongrass and galangal ; the finish > fish sauce and lime
South Korea | Samgyetang | the noodles > sticky rice, stuffed in the chicken ; the seasoning > ginseng, garlic and dates
Poland | Rosół | the noodles > thin egg noodles ; the herbs > parsley, dill and lovage
Vietnam | Phở gà | the broth spices > star anise, coriander seed and ginger ; the noodles > rice noodles
# creamysoup | (pumpkin|broccoli|leek|mushroom|tomato|squash|carrot|creamy|leek and potato).* soup|gazpacho|salmorejo | vegetable soup
Thailand | Coconut pumpkin soup | the cream > coconut milk ; the seasoning > red curry paste, ginger and lime
Spain | Gazpacho | the vegetables > raw tomato, cucumber and pepper ; the cream > olive oil and bread ; the finish > sherry vinegar, served cold
Portugal | Caldo verde | the vegetables > potato and thin ribbons of kale ; the finish > slices of chouriço sausage
Hungary | Gombaleves | the vegetables > mushrooms ; the seasoning > paprika and dill ; the finish > sour cream
Ghana | Nkatenkwan | the cream > smooth peanut butter ; the seasoning > ginger, tomato and hot pepper
Morocco | Bessara | the vegetables > dried fava beans ; the finish > cumin, paprika and olive oil
# stew | stew|goulash|tagine|soup|pozole|stroganoff|fesenjan|ghormeh|wat|egusi|maafe|molokhia|cassoulet|bourguignon | stew
Morocco | Tagine | the spices > ras el hanout, ginger and saffron ; the sweet note > dried apricots or prunes ; the side > couscous
Hungary | Gulyás | the spices > plenty of sweet paprika and caraway ; the starch > potatoes or pinched noodles
Ireland | Irish stew | the meat > lamb ; the spices > thyme and parsley ; the starch > potatoes, cooked in the pot
Senegal | Maafe | the sauce > peanut butter and tomato ; the vegetables > sweet potato, carrot and cabbage ; the side > rice
Iran | Ghormeh sabzi | the sauce > a big pile of fried parsley, cilantro and fenugreek ; the beans > kidney beans ; the sour note > dried limes
Ethiopia | Doro wat | the spices > berbere ; the cooking fat > spiced butter ; the extras > whole boiled eggs ; the side > injera
France | Pot-au-feu | the sauce > clear broth ; the vegetables > leeks, turnips and carrots ; the side > mustard and little pickles
# friedrice | fried rice|nasi goreng|kedgeree | fried rice
Indonesia | Nasi goreng | the sauce > sweet soy sauce (kecap manis) and shrimp paste ; the topping > a fried egg and cucumber
Thailand | Khao pad | the sauce > fish sauce and a little sugar ; the finish > lime, cucumber and Thai basil
South Korea | Kimchi bokkeumbap | the vegetables > chopped kimchi ; the sauce > gochujang and sesame oil ; the topping > a fried egg
China | Yangzhou fried rice | the sauce > light soy sauce ; the extras > shrimp, ham, peas and scrambled egg
Peru | Arroz chaufa | the extras > chicken, sausage and egg ; the seasoning > soy sauce, ginger and cumin
United Kingdom | Kedgeree | the sauce > curry powder and butter ; the extras > smoked fish and boiled eggs
# ricebeans | (rice|pasta).*(beans?|peas|lentils)|mujadara|mujaddara|koshari|waakye|moros|gallo pinto|khichdi | rice and beans
Lebanon | Mujadara | the beans > brown lentils ; the spices > cumin ; the topping > deeply browned onions and yogurt
Egypt | Koshari | the beans > lentils and chickpeas ; the extras > macaroni ; the sauce > spicy tomato and garlic vinegar ; the topping > crispy onions
Jamaica | Rice and peas | the beans > kidney beans or pigeon peas ; the liquid > coconut milk ; the seasoning > thyme, allspice and a whole Scotch bonnet
Cuba | Moros y cristianos | the beans > black beans ; the seasoning > cumin, oregano, green pepper and garlic
Ghana | Waakye | the beans > black-eyed peas ; the extras > dried sorghum leaves, for the deep red color ; the side > pepper sauce and boiled egg
India | Khichdi | the beans > split mung beans ; the spices > turmeric, cumin and ginger ; the cooking fat > ghee
# ricebowl | rice bowls?|bibimbap|donburi | rice bowl
South Korea | Bibimbap | the sauce > gochujang and sesame oil ; the vegetables > spinach, carrots and bean sprouts ; the topping > a fried egg
Japan | Gyudon | the meat > thinly sliced beef and onions ; the sauce > soy sauce, dashi and a little sugar ; the topping > pickled ginger
Mexico | Burrito bowl | the sauce > salsa and lime ; the extras > black beans, corn and avocado
Vietnam | Cơm tấm | the meat > lemongrass pork ; the sauce > fish sauce, lime and sugar ; the vegetables > pickled carrot and cucumber
~Greece | Gyro rice bowl | the sauce > tzatziki ; the vegetables > tomato, cucumber and olives ; the topping > feta
# ricepudding | rice pudding|kheer|sutlac|arroz con leche|risalamande|sticky rice|rice puddings? | rice pudding
India | Kheer | the spice > cardamom and saffron ; the topping > pistachios and almonds
Mexico | Arroz con leche | the spice > a cinnamon stick ; the milk > part condensed milk ; the topping > raisins
Denmark | Risalamande | the milk > folded-in whipped cream ; the extras > chopped almonds ; the topping > warm cherry sauce
Türkiye | Fırın sütlaç | the finish > a browned top from a hot oven ; the topping > crushed hazelnuts
Thailand | Khao niao mamuang | the rice > sticky rice ; the milk > coconut milk ; the topping > fresh mango and toasted sesame
Lebanon | Riz bi haleeb | the spice > orange blossom and rose water ; the topping > pistachios
# rice | rice|paella|biryani|jollof|pilaf|risotto|tahdig|plov|thieboudienne | seasoned rice
Spain | Paella | the rice > short-grain bomba rice ; the seasoning > saffron and smoked paprika ; the topping > shrimp, mussels and lemon
Nigeria | Jollof rice | the liquid > blended tomato, red pepper and onion ; the seasoning > curry powder, thyme, bay and hot pepper
India | Biryani | the rice > basmati ; the seasoning > garam masala, mint and saffron milk ; the topping > browned onions
Italy | Risotto | the rice > arborio ; the liquid > hot broth, a ladle at a time ; the finish > butter and Parmesan
Iran | Tahdig | the rice > basmati, steamed over a crust ; the seasoning > saffron and butter ; the finish > the golden bottom, flipped on top
Senegal | Thieboudienne | the rice > broken rice ; the meat > fish stuffed with parsley and garlic ; the vegetables > cassava, carrot and cabbage
# gnocchi | gnocchi|malfatti | gnocchi
Poland | Kopytka | the sauce > browned butter and breadcrumbs, or bacon and onion
Germany | Schupfnudeln | the shape > finger-long rolls, fried in butter ; the sauce > sauerkraut and bacon
Hungary | Nudli | the sauce > buttered breadcrumbs with sugar ; the finish > cinnamon, for a sweet version
~South Korea | Gochujang gnocchi | the sauce > gochujang, butter and garlic ; the finish > scallions and sesame seeds
~India | Butter masala gnocchi | the sauce > tomato, cream, ginger and garam masala ; the finish > cilantro
# sweetdumplings | (cherry|sweet|apple|plum|berry).*(vareniki|dumplings?|pierogi) | sweet dumplings
Hungary | Szilvás gombóc | the filling > a whole small plum with cinnamon sugar ; the coating > buttered breadcrumbs ; the dough > mashed potato dough
Poland | Pierogi z jagodami | the filling > blueberries and sugar ; the topping > sweet cream
China | Tang yuan | the filling > black sesame and sugar ; the dough > glutinous rice flour ; the topping > warm ginger syrup
Italy | Seadas | the filling > mild fresh cheese and lemon peel ; the topping > warm honey
# dumplings | dumplings?|jiaozi|momos?|pierogi(es)?|pelmeni|vareniki|potstickers|siu mai|gyoza|wontons?|gow|gok|zongzi|xiao ?long ?bao|mandu|ravioli|manti|mantu | dumplings
Poland | Pierogi ruskie | the filling > mashed potato, farmer’s cheese and fried onion ; the sauce > butter, onions and sour cream
Nepal | Momo | the filling > chicken or vegetables with ginger, garlic and cumin ; the sauce > roasted tomato and sesame chutney
China | Jiǎozi | the filling > pork, napa cabbage and ginger ; the sauce > black vinegar, soy sauce and chili oil
Italy | Ravioli | the wrapper > egg pasta ; the filling > ricotta and spinach ; the sauce > butter and sage, or tomato
Türkiye | Mantı | the filling > spiced lamb or beef, in tiny parcels ; the sauce > garlic yogurt and paprika butter
Ukraine | Varenyky | the filling > potato, cabbage or sour cherries ; the sauce > fried onions and sour cream
South Korea | Mandu | the filling > kimchi, tofu, pork and glass noodles ; the sauce > soy sauce, vinegar and gochugaru
# tamales | tamales? | tamales
El Salvador | Tamales de elote | the dough > fresh sweet corn ; the filling > nothing, it’s sweet and plain ; the topping > thick cream
Mexico | Tamales oaxaqueños | the wrapper > banana leaf ; the filling > chicken in mole
Peru | Humitas | the dough > ground fresh corn ; the filling > white cheese ; the side > pickled red onions
Cuba | Tamal en hoja | the filling > pork, mixed right into the corn dough ; the seasoning > garlic, tomato and green pepper
Brazil | Pamonha | the dough > fresh corn and coconut milk ; the filling > cheese, or just sugar
China | Zongzi | the dough > glutinous rice ; the wrapper > bamboo leaves ; the filling > pork belly and mushrooms, or red bean paste
# cabbagerolls | cabbage rolls|golabki|gołąbki|holubtsi|dolma|dolmades|stuffed (cabbage|grape|vine|peppers?) | stuffed leaves
Greece | Lahanodolmades | the sauce > egg and lemon ; the herbs > dill and mint
Türkiye | Sarma | the wrapper > grape leaves ; the filling > rice, currants, pine nuts and allspice ; the finish > lemon and olive oil
Poland | Gołąbki | the wrapper > cabbage ; the filling > pork and rice ; the sauce > tomato or mushroom
Hungary | Töltött káposzta | the wrapper > pickled cabbage leaves ; the sauce > sauerkraut, paprika and sour cream
Lebanon | Malfouf | the filling > lamb, rice and allspice ; the sauce > lemon, garlic and dried mint
# rolls | rice paper|spring rolls?|summer rolls?|egg rolls?|lettuce wraps?|lumpia | rolls and wraps
Vietnam | Gỏi cuốn | the wrapper > soft rice paper ; the filling > shrimp, rice noodles, mint and basil ; the sauce > peanut and hoisin
China | Chūnjuǎn | the wrapper > thin wheat wrappers, fried ; the filling > cabbage, mushrooms and pork ; the sauce > black vinegar
Thailand | Larb lettuce cups | the wrapper > lettuce leaves ; the filling > minced chicken, toasted rice powder and mint ; the sauce > fish sauce and lime
Indonesia | Lumpia Semarang | the filling > bamboo shoots, egg and shrimp or chicken ; the sauce > sweet garlic sauce
~Mexico | Southwest rolls | the filling > black beans, corn, chicken and pepper jack ; the sauce > avocado and lime
# sausagerolls | sausage rolls? | sausage pastries
Poland | Kapuśniaczki | the filling > sauerkraut and mushrooms ; the topping > caraway seeds
Türkiye | Kol böreği | the filling > feta and parsley, or spiced lamb ; the pastry > thin phyllo ; the topping > sesame or nigella seeds
South Korea | Sausage bread | the pastry > soft milk bread ; the topping > corn, mayonnaise and ketchup
~Morocco | Merguez rolls | the filling > spicy lamb or beef merguez ; the sauce > harissa yogurt
~Greece | Lamb and feta rolls | the filling > lamb, feta, mint and oregano ; the sauce > tzatziki
# handpies | empanad\\w+|samosas?|piroshki|pirozhki|hand pies?|pasties|pasty|party pies|hawawshi|patties | hand pies
Argentina | Empanadas mendocinas | the filling > beef, onion, cumin, paprika, olives and boiled egg
India | Samosa | the filling > potato, peas, cumin and coriander ; the side > mint and tamarind chutneys
Jamaica | Jamaican patty | the pastry > flaky dough colored with turmeric ; the filling > beef, thyme, allspice and Scotch bonnet
United Kingdom | Cornish pasty | the filling > beef, potato, onion and rutabaga ; the seasoning > just salt and plenty of pepper
Russia | Pirozhki | the pastry > soft yeast dough ; the filling > cabbage and egg, or beef and onion
Chile | Empanadas de pino | the filling > beef, lots of onion, olives, raisins and boiled egg
Lebanon | Sambousek | the filling > lamb, pine nuts and allspice, or cheese and mint
# savorycorn | pupusas?|arepas?|gorditas?|sopes?|tostadas? | stuffed corn cakes
El Salvador | Pupusas | the filling > cheese and refried beans, sealed inside ; the side > tangy cabbage curtido
Mexico | Sopes | the shape > a thick base with a pinched edge ; the topping > beans, salsa and crumbled cheese
~India | Masala corn cakes | the filling > spiced potato and paneer ; the side > cilantro chutney
~Greece | Feta corn cakes | the filling > feta, spinach and dill ; the side > tomato and cucumber salad
# wraps | enchiladas?|burritos?|tacos?|gyros?|shawarma|po.? ?boys?|quesadillas?|sandwich(es)?|chilaquiles|wraps? | wraps and sandwiches
Lebanon | Shawarma | the bread > pita ; the seasoning > cumin, allspice, cinnamon and lemon ; the sauce > garlic toum or tahini ; the extras > pickles
Mexico | Tacos | the bread > corn tortillas ; the seasoning > dried chiles, cumin and lime ; the topping > onion, cilantro and salsa
Greece | Gyros | the bread > thick soft pita ; the seasoning > oregano, garlic and lemon ; the sauce > tzatziki
Vietnam | Bánh mì | the bread > a crisp baguette ; the sauce > mayonnaise and chili ; the extras > pickled carrot, cucumber and cilantro
India | Kathi roll | the bread > paratha ; the seasoning > ginger, garlic and garam masala ; the sauce > mint chutney
~South Korea | Bulgogi wrap | the seasoning > soy sauce, pear, garlic and sesame ; the topping > kimchi and scallions
# cornbread | corn ?bread|corn casserole | cornbread
Mexico | Pan de elote | the cornmeal > blended fresh corn ; the milk > condensed milk, for a sweet, soft crumb
Portugal | Broa | the cornmeal > corn flour with rye, risen with yeast ; the sugar > nothing, it’s a savory loaf
Brazil | Bolo de fubá | the milk > coconut milk ; the seasoning > fennel seeds and Parmesan ; the sweetness > more sugar, like a cake
South Africa | Mieliebrood | the cornmeal > whole corn kernels ; the method > steam or bake it in a tin
India | Makki ki roti | the shape > thin rounds, cooked on a griddle ; the side > spiced mustard greens and butter
# flatbread | naan|chapati|flat ?breads?|tortillas|paratha|pide|man.?oushe|injera|roti|pita|focaccia | flatbread
India | Naan | the liquid > yogurt ; the finish > garlic butter and cilantro
Lebanon | Man’oushe | the topping > za’atar and olive oil
Italy | Focaccia | the fat > plenty of olive oil ; the topping > rosemary and flaky salt
Mexico | Tortillas de harina | the fat > lard or shortening ; the baking powder > nothing, so they stay thin
Ethiopia | Injera | the flour > teff, soured for a few days ; the method > a thin spongy pancake, cooked on one side
Türkiye | Pide | the shape > a boat with folded edges ; the topping > cheese and egg, or spiced lamb
Kenya | Chapati | the method > roll, oil and coil the dough for flaky layers
# sweetbread | (banana|cinnamon|apple|pumpkin|sweet|raisin).*(bread|rolls|muffins?)|scones?|pan de muerto|paska|croissants?|muffins?|brioche|panettone|babka|buns | sweet bread
Mexico | Pan de muerto | the seasoning > orange peel and anise ; the finish > butter and sugar
Poland | Babka | the filling > chocolate or cinnamon, twisted through ; the finish > sugar syrup
Denmark | Kanelsnegle | the filling > butter, cinnamon and brown sugar ; the spice in the dough > cardamom ; the finish > simple white icing
Germany | Stollen | the extras > raisins, candied peel and marzipan ; the finish > a thick coat of powdered sugar
Italy | Panettone | the extras > raisins and candied orange ; the shape > a tall, airy dome
Jamaica | Spiced bun | the spices > allspice, nutmeg and cinnamon ; the extras > raisins and molasses ; the side > a slice of cheese
# loaf | bread|loaf|sourdough|dinner rolls | loaf
Ireland | Soda bread | the yeast > baking soda and buttermilk ; the flour > half whole wheat
Italy | Ciabatta | the dough > very wet, with a splash of olive oil
Germany | Roggenbrot | the flour > rye ; the seasoning > caraway seeds
Poland | Chleb żytni | the flour > rye sourdough ; the topping > poppy or caraway seeds
France | Pain de campagne | the flour > white with a little rye ; the method > a slow, cool rise and a hot lidded pot
Portugal | Broa de milho | the flour > part corn flour ; the finish > a floury, cracked top
# lasagna | lasagn\\w+|moussaka|pastitsio|rotolo | layered bake
Greece | Moussaka | the pasta > fried or roasted eggplant ; the spices > cinnamon and allspice ; the topping > thick béchamel
Italy | Lasagne alla bolognese | the vegetables > sheets of egg pasta ; the sauce > slow beef ragù and béchamel ; the cheese > Parmesan
Mexico | Pastel azteca | the pasta > corn tortillas ; the sauce > salsa verde or red chile ; the cheese > Oaxaca cheese and crema
Egypt | Macarona bechamel | the pasta > penne ; the spices > allspice and nutmeg ; the topping > béchamel, no other cheese needed
~Peru | Papa rellena bake | the pasta > mashed potato ; the filling > beef, olives, raisins and boiled egg ; the spices > cumin
# potatobake | (potato|gratin|scalloped).*(bake|gratin|potatoes|casserole)|scalloped potatoes | potato bake
France | Gratin dauphinois | the sauce > cream, garlic and nutmeg ; the cheese > Gruyère, or none at all
Portugal | Bacalhau com natas | the extras > salt cod and onions ; the sauce > cream and béchamel
Hungary | Rakott krumpli | the extras > boiled eggs and smoked sausage ; the sauce > sour cream ; the seasoning > paprika
Peru | Papas a la huancaína | the sauce > fresh cheese blended with yellow chile and milk ; the topping > olives and boiled egg
~India | Masala potato bake | the sauce > coconut milk ; the seasoning > cumin, mustard seeds and curry leaves
# mashpie | shepherd.?s pie|cottage pie|fish pie|pastel de choclo | pie with a mashed top
Chile | Pastel de choclo | the topping > ground sweet corn and basil ; the filling > beef, chicken, olives and boiled egg
France | Hachis parmentier | the filling > leftover beef with parsley and shallot ; the topping > mashed potato with Gruyère
Cuba | Tamal en cazuela | the topping > soft cornmeal, layered on ; the filling > pork with garlic, cumin and tomato
South Africa | Bobotie | the topping > egg and milk custard ; the seasoning > curry powder, chutney and raisins
~India | Keema pie | the filling > lamb, peas, ginger and garam masala ; the topping > potato with turmeric and cilantro
# savorypie | pot pie|meat pie|chicken and leek|leek pie|tomato tart|mushroom tart|asparagus tart|quiche|spanakopita|ricotta puffs | savory pie
Greece | Spanakopita | the pastry > phyllo and olive oil ; the filling > spinach, feta, dill and scallions
Morocco | Pastilla | the pastry > thin warqa or phyllo ; the filling > chicken, egg and toasted almonds ; the finish > cinnamon and powdered sugar
France | Quiche | the pastry > shortcrust ; the filling > eggs, cream, bacon and Gruyère
Australia | Aussie meat pie | the filling > ground beef and rich gravy ; the finish > ketchup on top
Russia | Kulebyaka | the pastry > yeast dough or puff pastry ; the filling > salmon, rice, egg and dill
Argentina | Tarta pascualina | the filling > chard or spinach, ricotta and whole eggs baked inside
# pasta | pasta|spaghetti|macaroni|mac and|mostaccioli|penne|tuna mornay|norma|ziti | pasta
Italy | Pasta alla Norma | the sauce > tomato, basil and fried eggplant ; the cheese > ricotta salata
Greece | Pastitsio | the sauce > beef with cinnamon ; the topping > béchamel
Egypt | Macarona bechamel | the shape > penne ; the sauce > beef, onion and allspice ; the topping > béchamel
Japan | Napolitan | the sauce > ketchup, butter and a little soy sauce ; the extras > green pepper, onion and sausage
United States | Cajun pasta | the sauce > cream ; the seasoning > Cajun spice ; the extras > chicken or shrimp and peppers
~Morocco | Harissa pasta | the sauce > tomato, harissa and chickpeas ; the finish > preserved lemon and cilantro
# stirnoodles | noodles?|pad (thai|woon|see|kra)|lo mein|chow mein|japchae|goreng | stir-fried noodles
Thailand | Pad thai | the noodles > flat rice noodles ; the sauce > tamarind, fish sauce and palm sugar ; the topping > peanuts and lime
South Korea | Japchae | the noodles > sweet potato glass noodles ; the sauce > soy sauce, sugar and sesame oil ; the vegetables > spinach, mushroom and carrot
Indonesia | Mie goreng | the noodles > egg noodles ; the sauce > sweet soy sauce and sambal ; the topping > a fried egg and crispy shallots
Japan | Yakisoba | the noodles > steamed wheat noodles ; the sauce > sweet, tangy yakisoba sauce ; the topping > pickled ginger and seaweed
China | Dan dan noodles | the sauce > chili oil, sesame paste and Sichuan pepper ; the topping > crispy pork and preserved greens
Malaysia | Char kway teow | the noodles > wide rice noodles ; the sauce > dark soy sauce and chili ; the extras > shrimp, egg and chives
# curry | curry|curried|korma|masala|vindaloo|rogan|butter chicken|paneer|dal|qeema|kuku paka|bunny chow|chana|mole | rich, spiced sauces
Thailand | Green curry | the spices > green curry paste ; the sauce > coconut milk and fish sauce ; the finish > Thai basil and lime
India | Tikka masala | the spices > garam masala, cumin and ginger ; the sauce > tomato and cream or yogurt ; the side > naan
Jamaica | Curry goat | the meat > goat or chicken ; the spices > Jamaican curry powder, allspice and thyme ; the heat > Scotch bonnet
Japan | Karē raisu | the spices > mild curry roux ; the vegetables > carrot, potato and onion ; the side > short-grain rice
South Africa | Bunny chow | the spices > Durban curry powder ; the side > a hollowed-out half loaf of white bread
Malaysia | Rendang | the spices > lemongrass, galangal and chiles ; the sauce > coconut milk, cooked until dry ; the finish > toasted coconut
Mexico | Mole poblano | the spices > dried chiles and cinnamon ; the sauce > tomato, seeds and a little chocolate ; the topping > sesame seeds
# cutlet | parmigiana|parmesan|schnitzel|kyiv|kiev|katsu|cutlets?|milanesa|japanese mum | breaded cutlet
Japan | Katsu | the coating > panko ; the sauce > tonkatsu sauce ; the side > rice and shredded cabbage
Germany | Schnitzel | the meat > thin pork ; the coating > fine dry breadcrumbs ; the side > lemon and potato salad
Argentina | Milanesa a la napolitana | the meat > thin beef ; the topping > ham, tomato sauce and mozzarella
Italy | Cotoletta alla milanese | the meat > veal ; the cooking fat > butter ; the finish > lemon only
Ukraine | Chicken Kyiv | the filling > cold garlic and herb butter, sealed inside
# stirfry | stir.?fry|bourbon chicken|broccoli|kung pao|teriyaki | stir-fry
China | Kung pao chicken | the sauce > soy sauce, black vinegar and sugar ; the extras > peanuts, dried chiles and Sichuan pepper
Thailand | Pad krapow | the sauce > fish sauce and oyster sauce ; the herb > lots of holy basil ; the topping > a crispy fried egg
Peru | Lomo saltado | the sauce > soy sauce and vinegar ; the vegetables > red onion and tomato ; the side > french fries and rice
South Korea | Dakgalbi | the sauce > gochujang, soy sauce and garlic ; the vegetables > cabbage, sweet potato and rice cakes
Vietnam | Bò lúc lắc | the sauce > soy sauce, garlic and sugar ; the finish > lime, salt and pepper dip over watercress
# meatballs | meatballs?|keftedes|rissoles?|kofta|kibbeh|burgers?|meatloaf|bobotie|kebabs? | seasoned ground meat
Türkiye | Köfte | the seasoning > cumin, parsley and onion ; the side > yogurt and bulgur
Greece | Keftedes | the seasoning > mint, oregano and red onion ; the side > tzatziki and lemon
Denmark | Frikadeller | the meat > pork and veal ; the shape > flat ovals, fried in butter ; the side > potatoes and pickled red cabbage
Italy | Polpette | the seasoning > Parmesan, parsley and milk-soaked bread ; the sauce > slow tomato sauce
South Africa | Bobotie | the seasoning > curry powder, chutney and raisins ; the topping > egg and milk custard
Vietnam | Bún chả | the seasoning > fish sauce, garlic and sugar ; the side > rice noodles, herbs and pickled vegetables
South Korea | Donggeurang ttaeng | the extras > tofu and scallions ; the coating > flour and egg ; the sauce > soy sauce and vinegar
# grill | jerk|suya|skewers?|kabobs?|tandoori|tawook|peri|galbi|bulgogi|satay|mojo|sumac|yassa|bourbon|wings?|joojeh|ribs|bbq|adobo|grilled|chicken with|chicken bites|pork bites|chorizo bites|baked chicken|baked .*chicken | marinated meat
Jamaica | Jerk | the marinade > allspice, thyme, scallion, Scotch bonnet and lime ; the side > rice and peas
Lebanon | Shish tawook | the marinade > yogurt, lemon, garlic and paprika ; the sauce > garlic toum ; the side > pita and pickles
South Korea | Bulgogi | the marinade > soy sauce, grated pear, garlic and sesame oil ; the side > lettuce leaves and rice
Mozambique | Galinha piri-piri | the marinade > bird’s eye chile, garlic, lemon and paprika ; the side > coconut rice
Nigeria | Suya | the marinade > ground peanuts, ginger, paprika and cayenne ; the side > raw onion and tomato
India | Tandoori | the marinade > yogurt, ginger, garlic, cumin and red chile ; the side > lemon and mint chutney
Cuba | Mojo | the marinade > sour orange, garlic, cumin and oregano ; the side > black beans and rice
# roast | roast|kleftiko|wellington|turkey|lamb leg|brisket|ham|pork shoulder|carnitas | roast
Greece | Kleftiko | the seasoning > lemon, garlic and oregano ; the method > sealed in parchment with potatoes
Mexico | Barbacoa | the seasoning > dried chiles, cloves, cumin and avocado leaves ; the side > warm tortillas, onion and lime
Morocco | Mechoui | the seasoning > cumin, coriander, garlic and butter ; the side > salt and cumin for dipping
Cuba | Lechón asado | the meat > pork shoulder ; the seasoning > sour orange, garlic and oregano
China | Char siu | the meat > pork ; the glaze > hoisin, honey, soy sauce and five-spice
United Kingdom | Sunday roast | the seasoning > rosemary, salt and pepper ; the side > Yorkshire puddings, gravy and mint sauce or horseradish
# seafood | shrimp|prawns?|gambas|ceviche|fish|barramundi|salmon|seafood|tuna|crab|saganaki | seafood
Spain | Al ajillo | the sauce > olive oil, sliced garlic and dried chile ; the side > crusty bread
Greece | Saganaki | the sauce > tomato, garlic and dill ; the topping > feta
Mozambique | Piri-piri | the marinade > chile, garlic, lemon and paprika ; the side > coconut rice
Jamaica | Escovitch | the topping > quick-pickled onion, carrot and Scotch bonnet ; the seasoning > allspice and thyme
Thailand | Pla rad prik | the sauce > tamarind, chile, garlic and fish sauce ; the finish > cilantro and lime
~Morocco | Chermoula | the marinade > cilantro, parsley, cumin, garlic and lemon ; the side > couscous
# fritters | fritters?|falafel|akara|pakora|tots|latkes|tostones|kelewele|slice|moin|curd fritters|plantains?|korean pancakes|poppers | fritters
Lebanon | Falafel | the base > soaked chickpeas, parsley and cilantro ; the sauce > tahini and lemon
Nigeria | Akara | the base > peeled black-eyed peas, onion and hot pepper, whipped until airy
India | Pakora | the batter > chickpea flour, turmeric and cumin ; the vegetables > onion, potato or spinach ; the sauce > mint chutney
Japan | Kakiage tempura | the batter > ice water, flour and a light hand ; the vegetables > carrot, onion and sweet potato ; the sauce > soy sauce and dashi
Greece | Kolokithokeftedes | the base > zucchini, feta, mint and dill ; the sauce > garlic yogurt
South Korea | Pajeon | the base > scallions in a thin batter ; the sauce > soy sauce, vinegar and gochugaru
Poland | Placki ziemniaczane | the base > grated potato and onion ; the topping > sour cream or applesauce
# potatoes | potato(es)?|patatas|fries | potatoes
Spain | Patatas bravas | the sauce > smoky paprika tomato sauce and garlic mayonnaise
India | Aloo jeera | the seasoning > cumin seeds, turmeric and cilantro
Lebanon | Batata harra | the seasoning > garlic, cilantro, red pepper and lemon
France | Pommes persillade | the seasoning > garlic, parsley and butter
Ireland | Colcannon | the method > mash them ; the extras > cabbage or kale, scallions and butter
~Ethiopia | Berbere potatoes | the seasoning > berbere and spiced butter ; the side > yogurt or lentils
# greens | greens|spinach|kale|sukuma|palak|cabbage|collards?|green beans?|vegetables?|eggplant|zaalouk|escalivada|mushrooms? | vegetables
Kenya | Sukuma wiki | the vegetables > collards or kale ; the seasoning > onion, tomato and a little turmeric
Ethiopia | Gomen | the vegetables > collards ; the seasoning > garlic, ginger and spiced butter
Spain | Escalivada | the vegetables > eggplant, peppers and onions, roasted until black ; the finish > olive oil and salt
Morocco | Zaalouk | the vegetables > eggplant and tomato, mashed ; the seasoning > cumin, paprika, garlic and lemon
Greece | Horta | the vegetables > dandelion or chard, boiled ; the finish > olive oil and lots of lemon
South Korea | Namul | the vegetables > spinach or bean sprouts, blanched ; the seasoning > garlic, soy sauce and sesame oil
# bakedeggs | shakshuka|baked eggs|turkish eggs|caprese|poached eggs|sheet.?pan | eggs in sauce
Tunisia | Shakshuka | the sauce > tomato, pepper, cumin and harissa
Mexico | Huevos rancheros | the sauce > tomato and chile salsa ; the side > tortillas and refried beans
Italy | Uova in purgatorio | the sauce > garlicky tomato and red pepper flakes ; the finish > Parmesan and basil
Türkiye | Çılbır | the sauce > garlic yogurt ; the finish > sizzling butter with red pepper
Spain | Huevos a la flamenca | the sauce > tomato, peas and smoked paprika ; the extras > chorizo and ham
# omelet | omelett?es?|frittata|kuku|egg foo young|strata|breakfast casserole|egg bites|egg muffins?|egg white | omelet
Iran | Kuku sabzi | the filling > a mountain of herbs, walnuts and barberries
Spain | Tortilla española | the filling > potato and onion, cooked slowly in olive oil
Italy | Frittata | the filling > zucchini, Parmesan and basil ; the method > finish it under the broiler
Japan | Tamagoyaki | the seasoning > dashi, soy sauce and sugar ; the method > roll up thin layers
Thailand | Khai jiao | the seasoning > fish sauce and lime ; the method > pour into very hot oil so it puffs ; the side > rice and chili sauce
China | Egg foo young | the filling > bean sprouts, shrimp and scallions ; the sauce > light soy gravy
# eggs | eggs?|benedict|scrambled | eggs
Mexico | Huevos a la mexicana | the extras > tomato, onion and jalapeño ; the side > warm tortillas
India | Egg bhurji | the extras > onion, tomato, green chile and turmeric ; the side > buttered bread
Türkiye | Menemen | the extras > tomato and green pepper, cooked soft ; the finish > red pepper flakes
United Kingdom | Scotch eggs | the coating > sausage meat and breadcrumbs, cooked through ; the side > mustard
Japan | Ajitsuke tamago | the seasoning > a soy sauce and sugar soak overnight ; the side > rice or ramen
# pancakes | pancakes?|pikelets|syrniki|crepes?|waffles?|french toast|blini | pancakes
France | Crêpes | the batter > thin, with no baking powder ; the topping > lemon and sugar
Ukraine | Syrniki | the batter > farmer’s cheese, egg and a little flour ; the topping > sour cream and jam
Japan | Soufflé pancakes | the batter > whipped egg whites, folded in ; the method > low heat with a lid
Denmark | Æbleskiver | the shape > round puffs in a dimpled pan ; the topping > jam and powdered sugar
Morocco | Baghrir | the batter > semolina and yeast, cooked on one side only ; the topping > honey butter
Russia | Blini | the batter > buckwheat flour and yeast ; the topping > sour cream and smoked salmon or jam
# dips | dip|hummus|ganoush|tzatziki|skordalia|guacamole|salsa|feta|queso|sauce | dip or sauce
Lebanon | Baba ghanouj | the base > smoky roasted eggplant ; the seasoning > tahini, lemon and garlic
Greece | Tzatziki | the base > thick yogurt and grated cucumber ; the seasoning > garlic, dill and olive oil
Mexico | Guacamole | the base > mashed avocado ; the seasoning > lime, onion, chile and cilantro
Iran | Mast-o-khiar | the base > yogurt and cucumber ; the extras > walnuts, raisins, mint and rose petals
Türkiye | Haydari | the base > strained yogurt ; the seasoning > garlic, dill and dried mint
Argentina | Chimichurri | the base > parsley, oregano and garlic ; the liquid > olive oil and red wine vinegar
# salad | salad|slaw|fattoush|vinegret|olivier|pan con tomate | salad
Lebanon | Fattoush | the crunch > toasted pita ; the dressing > lemon, sumac and pomegranate molasses
Greece | Horiatiki | the vegetables > tomato, cucumber and olives ; the topping > a slab of feta and oregano
Thailand | Som tam | the vegetables > green papaya or cabbage ; the dressing > lime, fish sauce, chile and sugar ; the crunch > peanuts
Russia | Olivier | the vegetables > potato, carrot, peas and pickles ; the dressing > mayonnaise ; the extras > egg and ham or chicken
Vietnam | Gỏi gà | the vegetables > cabbage, carrot and herbs ; the extras > shredded chicken ; the dressing > fish sauce and lime
# cheesecake | cheesecake | cheesecake
Spain | Tarta de queso vasca | the crust > no crust at all ; the method > a very hot oven, until the top is dark
Japan | Soufflé cheesecake | the crust > no crust at all ; the batter > whipped egg whites, baked in a water bath
Poland | Sernik | the cheese > farmer’s cheese (twaróg) ; the extras > orange peel and raisins
Italy | Torta di ricotta | the cheese > ricotta ; the seasoning > lemon peel ; the extras > pine nuts
United States | New York cheesecake | the crust > graham crackers ; the cheese > cream cheese and sour cream
# cakes | cakes?|torte|noel|noël|lamingtons?|basbousa|shortcake|fudge | cake
Mexico | Tres leches | the frosting > whipped cream ; the finish > soak it in evaporated, condensed and whole milk
Germany | Schwarzwälder Kirschtorte | the batter > cocoa sponge ; the filling > cherries and whipped cream ; the topping > chocolate shavings
Egypt | Basbousa | the flour > semolina and coconut ; the finish > warm sugar syrup and an almond on each piece
Ukraine | Medivnyk | the sugar > honey ; the spices > cinnamon and cloves ; the filling > sour cream
Italy | Torta caprese | the flour > ground almonds ; the batter > dark chocolate
Australia | Lamingtons | the shape > small squares ; the coating > thin chocolate icing and dried coconut
India | Mawa cake | the milk > thick milk solids (mawa) ; the spice > cardamom ; the topping > cashews
# spicecookies | gingerbread|pryaniki|lebkuchen|snickerdoodles?|spice cookies | spice cookies
Germany | Lebkuchen | the flour > part ground nuts ; the sugar > honey ; the spices > cinnamon, cloves, anise and candied peel
Russia | Pryaniki | the sugar > honey ; the finish > a crackly sugar glaze ; the filling > thick plum jam
Denmark | Pebernødder | the shape > tiny round balls ; the spices > cardamom, cinnamon and white pepper
Greece | Melomakarona | the liquid > olive oil and orange juice ; the finish > honey syrup and walnuts
Poland | Pierniczki | the sugar > honey ; the spices > clove, cinnamon and cardamom ; the coating > chocolate
# cookies | cookies?|biscuits?|biscotti|shortbread|ma.?amoul|alfajores|chin chin|blossoms|ricciarelli|brownies?|bars|slice | cookies
Italy | Ricciarelli | the flour > ground almonds ; the seasoning > orange peel and vanilla ; the finish > powdered sugar
Lebanon | Ma’amoul | the flour > semolina ; the filling > dates, or walnuts with orange blossom water
Argentina | Alfajores | the flour > part cornstarch ; the filling > dulce de leche ; the edges > dried coconut
Mexico | Polvorones | the extras > ground pecans ; the finish > roll in powdered sugar while warm
Greece | Kourabiedes | the extras > toasted almonds ; the seasoning > rose water ; the finish > a snowdrift of powdered sugar
Australia | Anzac biscuits | the extras > oats and dried coconut ; the sugar > golden syrup ; the eggs > nothing, they hold together without
Nigeria | Chin chin | the method > cut small and fry ; the spice > nutmeg
# custardtart | milk tart|lemon tart|flan patissier|flan pâtissier|pastel de nata|custard tart|cream pie|chocolate cream | custard tart
Portugal | Pastéis de nata | the crust > flaky puff pastry, in small cups ; the seasoning > cinnamon and lemon peel ; the method > a very hot oven, for dark spots
South Africa | Melktert | the filling > milk thickened with flour and egg ; the finish > a heavy dusting of cinnamon
China | Dàn tà (egg tarts) | the crust > small shortcrust shells ; the filling > smooth egg and milk custard
France | Tarte au citron | the filling > lemon juice, eggs and butter ; the crust > sweet shortcrust
United States | Key lime pie | the filling > lime juice and condensed milk ; the crust > graham crackers
# fruitpie | pie|tart|galette | sweet pie
France | Tarte tatin | the method > caramelize the fruit, bake it under the crust and flip ; the crust > on top only
Germany | Apfelstrudel | the crust > paper-thin pastry, rolled up ; the extras > raisins, cinnamon and buttered crumbs
Italy | Crostata | the crust > sweet egg pastry with a lattice ; the filling > thick jam
Greece | Bougatsa | the crust > buttered phyllo ; the filling > semolina custard ; the finish > cinnamon and powdered sugar
Poland | Szarlotka | the filling > grated apples and cinnamon ; the crust > crumbly butter dough, top and bottom
United States | Lattice pie | the crust > flaky butter pastry ; the seasoning > cinnamon and nutmeg ; the side > vanilla ice cream
# frieddough | puff puff|mandazi|koeksisters|do(ugh)?nuts?|churros?|beignets?|fritters | fried dough
Nigeria | Puff puff | the dough > loose yeast batter, dropped by hand ; the spice > nutmeg
Kenya | Mandazi | the liquid > coconut milk ; the spice > cardamom ; the shape > triangles
Spain | Churros | the dough > flour and boiling water, piped into ridged sticks ; the side > thick hot chocolate
Italy | Zeppole | the dough > ricotta ; the seasoning > lemon peel ; the finish > powdered sugar
Greece | Loukoumades | the finish > honey, cinnamon and crushed walnuts
India | Gulab jamun | the dough > milk powder ; the finish > soak in cardamom and rose syrup
# meringue | pavlova|meringue|ricciarelli | meringue
United Kingdom | Eton mess | the shape > broken pieces, folded through ; the topping > strawberries and cream
France | Île flottante | the method > poach soft spoonfuls ; the topping > vanilla custard and caramel
~Hungary | Dobos meringue stack | the filling > chocolate buttercream between layers ; the topping > caramel
~Mexico | Mango chile pavlova | the topping > mango, lime and a pinch of chile ; the cream > whipped cream with cinnamon
~Thailand | Coconut mango pavlova | the cream > whipped coconut cream ; the topping > mango and toasted sesame
# warmpudding | sticky date|self.?saucing|malva|bread and butter|umm ali|bread pudding|sponge pudding|lemon delicious|steamed | warm pudding
Egypt | Umm Ali | the base > torn puff pastry ; the extras > pistachios, coconut and raisins ; the liquid > hot sweet milk
South Africa | Malva pudding | the seasoning > apricot jam and a little vinegar ; the sauce > hot cream and butter, poured over
United Kingdom | Sticky toffee pudding | the extras > chopped dates ; the sauce > butter, brown sugar and cream
Mexico | Capirotada | the base > toasted bread ; the sauce > cinnamon and brown sugar syrup ; the extras > cheese, peanuts and raisins
India | Shahi tukda | the base > fried bread ; the sauce > thickened milk with saffron and cardamom ; the topping > pistachios
# tiramisu | tiramis\\w+ | layered dessert
United Kingdom | Trifle | the coffee > fruit juice or jelly ; the cream > vanilla custard and whipped cream ; the topping > berries
Japan | Matcha tiramisu | the coffee > strong green tea ; the topping > matcha instead of cocoa
~Mexico | Tres leches tiramisu | the coffee > cinnamon coffee with a little condensed milk ; the topping > cinnamon
~Lebanon | Rose and pistachio tiramisu | the coffee > rose water milk ; the topping > crushed pistachios
# custard | flan|panna cotta|pudding|mousse|custard|chia|ice cream|creme|crème|jell-?o | creamy dessert
Mexico | Flan | the milk > condensed and evaporated milk ; the topping > caramel, poured in first
France | Crème brûlée | the milk > cream and egg yolks ; the topping > a crackly burnt sugar lid
India | Kulfi | the milk > slowly thickened milk ; the seasoning > cardamom and saffron ; the topping > pistachios
Lebanon | Muhallebi | the thickener > cornstarch, no eggs ; the seasoning > orange blossom water ; the topping > pistachios
Thailand | Sangkhaya | the milk > coconut milk ; the sugar > palm sugar ; the method > steam it, often inside a small pumpkin
Italy | Panna cotta | the thickener > gelatin, no eggs ; the topping > berries
# candy | ladoo|coconut sweets|fudge|candy|brigadeiros?|truffles?|ants on|puppy chow|halva|pralines? | little sweets
Brazil | Brigadeiros | the base > condensed milk, cocoa and butter ; the coating > chocolate sprinkles
India | Coconut ladoo | the base > coconut and condensed milk ; the spice > cardamom ; the coating > dried coconut
Türkiye | Lokum | the base > sugar and cornstarch, cooked thick ; the seasoning > rose water ; the extras > pistachios
Greece | Halvas | the base > semolina toasted in olive oil ; the sugar > cinnamon syrup ; the extras > almonds
Peru | Tejas | the base > dulce de leche and pecans or dried fruit ; the coating > white icing or chocolate
# fruitbake | cobbler|crisp|crumble|baked apples|clafoutis|berr(y|ies)|apple|peach|fruit | baked fruit
France | Clafoutis | the topping > a thin pancake batter, poured over ; the fruit > cherries
United Kingdom | Crumble | the topping > flour, butter and sugar, rubbed to crumbs ; the side > warm custard
Denmark | Æblekage | the topping > buttery toasted crumbs, layered in a glass ; the cream > whipped cream
Germany | Bratäpfel | the filling > marzipan, raisins and nuts, in whole apples ; the side > vanilla sauce
~India | Mango cardamom crisp | the fruit > mango ; the spice > cardamom ; the topping > coconut and cashews
# drinks | tea|lemonade|punch|smoothie|coffee|cocoa|hot chocolate|horchata|lassi|juice|drink | drink
India | Masala chai or lassi | the spices > cardamom, ginger and cinnamon ; the milk > yogurt, for lassi
Mexico | Agua fresca | the base > blended fruit, water and lime ; the sugar > just a little
Thailand | Cha yen | the base > strong black tea ; the milk > condensed milk, over lots of ice
Morocco | Atay | the base > green tea ; the herb > a big handful of fresh mint and sugar
Vietnam | Cà phê sữa đá | the base > strong dark coffee ; the milk > condensed milk, over ice
`
  .split('\n# ')
  .slice(1)
  .map(b => {
    const [h, ...l] = b.trim().split('\n'),
      [id, find, name] = h.split(' | ');
    return {
      id: id.replace('# ', ''),
      re: new RegExp(`(^|[^a-z])(${find.trim()})(?![a-z])`),
      name,
      v: l
        .map(x => x.split(' | '))
        .filter(x => ADJ[x[0].replace('~', '')] && x[2])
        .map(([c, n, s]) => ({
          c: c.replace('~', ''),
          own: c[0] === '~',
          n,
          s: s.split(' ; ').map(y => y.split(' > '))
        }))
    };
  });

/* What kind of dish to use when nothing in the name matches. */
const KIND_FOR = {
  dumplings: 'dumplings',
  bread: 'loaf',
  cakes: 'cakes',
  pies: 'fruitpie',
  cookies: 'cookies',
  casseroles: 'lasagna',
  rice: 'rice',
  soups: 'stew',
  mains: 'grill',
  wraps: 'wraps',
  eggs: 'eggs',
  apps: 'dips',
  dinners: 'grill',
  sweets: 'custard'
};

/* Which kind of dish a recipe is. “f” is its section on the site. FIRST settles names that could go two ways. */
const SWEETISH = ['cakes', 'cookies', 'sweets'];
const SWEET_KINDS = [
  'ricepudding',
  'sweetdumplings',
  'sweetbread',
  'pancakes',
  'cheesecake',
  'cakes',
  'spicecookies',
  'cookies',
  'custardtart',
  'fruitpie',
  'frieddough',
  'meringue',
  'warmpudding',
  'tiramisu',
  'custard',
  'candy',
  'fruitbake',
  'drinks'
];
const FIRST = [
  [/\bdumplings?\b.*\bxiao|soup dumplings/, 'dumplings'],
  [/\btamales?\b/, 'tamales'],
  [/\brice and (beans|peas)\b/, 'ricebeans'],
  [/\bpaper rolls?\b/, 'rolls'],
  [/\bdips?\b/, 'dips'],
  [/\bsalads?\b/, 'salad'],
  [/\bfrittata\b(?! egg)/, 'omelet'],
  [/\bbaked eggs\b/, 'bakedeggs']
];
const kindOf = (t, f) => {
  const n = String(t || '')
    .replace(/&amp;/g, '&')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ł/g, 'l')
    .replace(/ı/g, 'i')
    .replace(/[’‘]/g, "'")
    .toLowerCase();
  const sure = FIRST.find(([r]) => r.test(n));
  if (sure) return DISH_KINDS.find(k => k.id === sure[1]);
  const only = SWEETISH.includes(f)
    ? DISH_KINDS.filter(k => SWEET_KINDS.includes(k.id))
    : ['soups', 'mains', 'dinners', 'casseroles', 'rice', 'eggs', 'apps'].includes(f)
      ? DISH_KINDS.filter(k => !SWEET_KINDS.includes(k.id) || k.id === 'pancakes')
      : DISH_KINDS;
  return only.find(k => k.re.test(n)) || DISH_KINDS.find(k => k.id === KIND_FOR[f]);
};

/* Allergens a swap can bring in. It reads the new ingredients, so it’s a nudge, not a full list. */
const ADDS = [
  ['peanuts', /peanut/],
  ['tree nuts', /almond|pistachio|walnut|hazelnut|cashew|pecan|marzipan|ground nuts|and nuts/],
  ['sesame', /sesame|tahini/],
  ['fish', /fish sauce|(?<!of )\bfish\b|salmon|\bcod\b|dashi/],
  ['shellfish', /shrimp|mussels|clams|oyster sauce|crab/],
  ['soy', /soy sauce|miso|tofu|gochujang|hoisin|tonkatsu|yakisoba|char siu/],
  [
    'milk',
    /(?<!coconut |peanut )(cream|butter|milk)(?! ?pea)|cheese|yogurt|feta|ricotta|parmesan|mozzarella|gruyère|paneer|ghee|dulce de leche|tzatziki|béchamel|crema|cheddar|pepper jack|mawa/
  ],
  ['egg', /\beggs?\b|mayonnaise|custard/],
  [
    'wheat',
    /\bwheat|curry roux|bread|panko|phyllo|pastry|couscous|bulgur|semolina|pita|egg pasta|small pasta|macaroni|penne|egg noodles|naan|baguette|paratha|shortcrust|graham|(?<!corn |rice |chickpea |cassava |glutinous rice )flour\b|soy sauce|tonkatsu|toast(?!ed)|béchamel/
  ]
];

/* The whole section. Works for our recipes (t, f, cs) and shared ones (t, k, cs). */
const versions = x => {
  const own = MORE_KIND[x.id];
  if (own === '') return '';
  const k = own ? DISH_KINDS.find(y => y.id === own) : kindOf(x.t, x.f || x.k),
    home = x.cs || [],
    v = (k?.v || []).filter(y => !home.includes(y.c));
  if (!v.length) return '';
  const name = x.f ? x.t : esc(x.t);
  /* “the extras” reads better as “Add”, and so on. */
  const says = a =>
    ({
      'the extras': 'Add',
      'the side': 'Serve with',
      'the method': 'Change the method',
      'the finish': 'To finish',
      'the shape': 'Change the shape'
    })[a] || `Swap ${a} for`;
  const low = String(x.t).toLowerCase(),
    diet = [
      /vegan/.test(low)
        ? 'To keep it vegan, use mushrooms, beans or tofu where a swap says meat or fish, and plant-based milk, butter and cheese.'
        : /vegetarian|veggie|vegetable/.test(low)
          ? 'To keep it vegetarian, use mushrooms, beans or tofu where a swap says meat or fish, and soy sauce instead of fish sauce.'
          : '',
      /gluten.?free/.test(low)
        ? 'To keep it gluten-free, use gluten-free flour, breadcrumbs and noodles, and tamari instead of soy sauce.'
        : ''
    ]
      .filter(Boolean)
      .join(' ');
  return `<section class="card" id="versions" style="margin-top:26px"><h2>Take it around the world</h2><p>Every country has its own idea about ${k.name}. Keep the recipe for ${name} as your starting point, make these swaps, and you’ve got a whole new dish.</p><div class="vers">${v
    .map(y => {
      const text = y.s
          .map(z => z[1])
          .join(', ')
          .toLowerCase(),
        adds = ADDS.filter(([, r]) => r.test(text)).map(z => z[0]),
        r = R.find(z => z !== x && z.cs.includes(y.c) && kindOf(z.t, z.f) === k);
      return `<article><h3>${y.own ? `${ADJ[y.c]} twist` : `${ADJ[y.c]} version`}</h3><p class="vn">${y.n}${y.own ? ' <span class="small">(our own idea)</span>' : ''}</p><dl>${y.s.map(([a, b]) => `<div><dt>${says(a)}</dt><dd>${b}</dd></div>`).join('')}</dl>${adds.length ? `<p class="small"><b>May add:</b> ${adds.join(', ')}</p>` : ''}<p class="small">${r ? `<a href="#recipe-${r.id}">Try our ${r.t}</a> · ` : ''}<a href="#country-${slug(y.c)}">More from ${y.c}</a></p></article>`;
    })
    .join(
      ''
    )}</div>${diet ? `<p>${diet}</p>` : ''}<p class="small">${k.id === 'oysters' ? 'Raw oysters can make people very sick. Cook them for children, older adults, and anyone who’s pregnant or has a weak immune system. ' : ''}Swaps change cooking times and allergens. Cook meat, fish and eggs all the way through, and check every label.</p></section>`;
};
