/* ============================================================================
   KINCOOKS  |  ADDING A RECIPE
   Runs on Supabase. Every shared recipe comes through here. AI checks it, sorts it into the right
   sections and saves it. The database refuses recipes that come any other way.
   ============================================================================
   In this file:
     SPAM, CONTACT, RUDE, UNSAFE   Never allowed, whatever the AI thinks.
     FOODS, STEPS, OTHER           Words found in real ingredients and real steps.
     SAYS                          Dish words that point to a section.
     SWEET, SAVORY                 Ingredients that tell a dessert from a dinner, for recipes AI isn’t sure about.
     PLACES, DISHES                Place names, and dishes, that point to a country.
     The AI (gte-small) reads the name, ingredients and steps. What it learned from KinCooks’ own
     recipes is in the “ai_models” table.
   ============================================================================ */
import 'jsr:@supabase/functions-js/edge-runtime.d.ts';
import { withSupabase } from 'npm:@supabase/server@^1';

const ai = new Supabase.ai.Session('gte-small');

const SPAM =
  /\b(viagra|cialis|casino|jackpot|crypto\w*|bitcoin|forex|payday|loan approval|whatsapp|telegram|onlyfans|click here|link in (my )?bio|subscribe|follow (me|us) on|dm me|promo code|discount code|coupon code|free shipping|(buy|order|call|act) now|limited time|work from home|passive income|(earn|make) (easy |fast |quick )?(cash|money)|get rich|seo services?|backlinks?|weight ?loss|diet pills?|bank details|gift ?cards?|investment opportunity|guaranteed results|best price|for sale)\b|(?<c>[a-z])\k<c>{6,}|\$\$\$/;
const CONTACT =
  /[\w.+-]+@[\w-]+\.\w{2,}|(^|\s)@\w{3,}|(\+?1[ .-]?)?\(?\b\d{3}\)?[ .-]\d{3}[ .-]\d{4}\b|https?:|www\.|\b(dot|\(dot\)|\[dot\]) ?(com|net|org)\b|\b[\w-]+\.(com|net|org|ru|info|xyz|shop|io|ly|biz)\b|\b(t|wa)\.me\b|<[a-z/]/;
const RUDE =
  /\b(f+u+c+k\w*|motherf\w+|cunts?|bitch(es)?|assholes?|dickheads?|whores?|sluts?|nigg\w+|fagg?ots?|kikes?|retard(s|ed)?|porn\w*|xxx|nsfw|blow ?jobs?|kill (yourself|yourselves)|kys|heil hitler|nazis?)\b/;
const UNSAFE =
  /\b(bleach|ammonia|borax|gasoline|antifreeze|rat poison|pesticide|drano|detergent|arsenic|cyanide|turpentine|meth|cocaine|heroin|fentanyl|lsd|cannabis|marijuana|weed (butter|brownies?)|cannabutter|thc|gunpowder(?! tea)|explosives?|human (meat|flesh)|sleeping pills?)\b|(?<!edible )\bglue\b/;

const FOODS =
  /\b(cups?|tsp|tbsp|teaspoons?|tablespoons?|cloves?|pinch(es)?|handfuls?|dollops?|lbs?|ounces?|oz|grams?|salt|pepper|sugar|flour|butter|oil|eggs?|milk|cream|water|broth|stock|onions?|garlic|ginger|chicken|beef|pork|ham|bacon|sausages?|turkey|lamb|fish|salmon|tuna|shrimp|crab|oysters?|rice|beans?|lentils?|chickpeas|cheese|tomato(es)?|potato(es)?|carrots?|celery|cabbage|spinach|corn|masa|lard|bread|yeast|noodles?|pasta|macaroni|tofu|soy sauce|vinegar|lemons?|limes?|apples?|bananas?|berries|coconut|chocolate|cocoa|vanilla|cinnamon|cumin|honey|nuts?|walnuts?|almonds?|peanuts?|raisins?|oats|yogurt|mayonnaise|mustard|ketchup|sal|azucar|harina|manteca|mantequilla|cebolla|ajo|aceite|agua|leche|huevos?|arroz|frijoles?|pollo|carne|queso|maiz|tomates?|farine|beurre|sucre|oeufs?|lait|sel|fromage|poulet|zucchero|farina|burro|uova|latte|mehl|zucker|eier|milch|acucar|farinha|ovos?|leite|alho|cebola|frango|gula|garam|telur|asin|bawang|manok|baboy|bigas|suka|toyo)\b/;
const STEPS =
  /\b(mix|stir|bake|boil|fry|saute|simmer|roast|grill|broil|knead|chop|slice|dice|mince|whisk|beat|fold|steam|cook|cooked|marinate|chill|freeze|melt|season|toast|mash|preheat|oven|skillet|blend|puree|peel|rinse|soak|drain|refrigerate|garnish|brown|roll|frost|slow cooker|spread|sprinkle|layer|combine|toss|pour|serve|cut|squeeze|dip|dunk|add|stack|assemble|heat|warm|microwave|scoop|drizzle|stuff|fill|top|decorate|refrigerator|fridge|mezcla\w*|hornea\w*|hierv\w*|hervir|cocina\w*|cocer|cuece\w*|frie\w*|freir|agreg\w*|anad\w*|amasa\w*|pica\w*|melang\w*|cuire|cuisez|ajout\w*|faites|versez|mescola\w*|cuocere|cuoci|aggiung\w*|backen|kochen|ruhren|braten|misture|asse|cozinh\w*|ferv\w*|masak|goreng|rebus|tumis|lutuin|ihalo|pakuluan)\b/;
const OTHER =
  /[塩盐糖油蛋肉米饭飯鱼魚面麺麵豆葱蒜姜炒煮蒸烤切鍋锅水]|소금|설탕|간장|마늘|계란|고기|밥|볶|끓|соль|сол[иь]|сахар|мук[аиу]|масл|яйц|молок|мяс|вари|жар|ملح|سكر|زيت|بيض|لحم|دجاج|أرز|طحين|नमक|चीनी|तेल|आटा|चावल|दाल|प्याज|เกลือ|น้ำตาล|ข้าว|ไข่|αλάτι|λάδι|αυγ|מלח|סוכר|שמן|ביצ/;

/* Dish words that point to a section, and how strongly. */
const SAYS: Record<string, [RegExp, number]> = {
  dumplings: [/\b(dumplings?|pierogi(es)?|pelmeni|vareniki|momos?|siu mai|shumai|wontons?|gyoza|mandu|zongzi|jiaozi|xiao long bao|potstickers?|kreplach|manti|ham sui gok)\b/, 3],
  bread: [/\b(breads?|loaf|dinner rolls|biscuits|cornbread|naan|rotis?|parathas?|focaccia|bagels?|croissants?|scones?|tortillas|pita|challah|brioche|injera|sourdough|muffins?|arepas?|pretzels?|flatbreads?|buns|pan de \w+)\b/, 3],
  cakes: [/\b(cakes?|cupcakes?|cheesecakes?|torte|gateau|bundt|roulade|lamingtons?|bolo)\b/, 3],
  pies: [/\b(pies?|tarts?|tarte|quiche|galette|cobbler|pastel de nata)\b/, 3],
  cookies: [/\b(cookies?|biscotti|snickerdoodles?|shortbread|brownies?|macarons?|macaroons?|gingerbread|lebkuchen|blondies|alfajores|ma ?amoul)\b/, 3],
  casseroles: [/\b(casseroles?|lasagn[ae]|moussaka|pastitsio|mac (and|n|&) cheese|gratin|enchiladas?|bake|scalloped|hotdish|kugel)\b/, 3],
  rice: [/\b(rice|paella|biryani|jollof|risotto|pilaf|pilau|plov|arroz|bibimbap|congee|sushi|onigiri|koshari|tahdig|nasi)\b/, 3],
  soups: [/\b(soups?|stews?|chili|chowder|pho|ramen|borscht|gumbo|broth|caldo|sopa|bisque|pozole|goulash|sancocho|menudo|minestrone|harira|wat|laksa|jjigae|gazpacho|cassoulet)\b/, 3],
  mains: [/\b(noodles?|pasta|spaghetti|macaroni|lo mein|chow mein|pad thai|gnocchi|ravioli|fettuccine|carbonara|udon|soba|japchae|penne|linguine|pancit|goreng|stroganoff|bolognese|alfredo)\b/, 3],
  wraps: [/\b(tamales?|empanadas?|burritos?|tacos?|wraps?|spring rolls?|egg rolls?|dolmas?|dolmades|cabbage rolls|quesadillas?|pupusas?|shawarma|gyros?|summer rolls?|lumpia|calzones?|past(y|ies))\b/, 3],
  eggs: [/\b(eggs?|omelett?es?|frittata|shakshuka|scramble|huevos|chilaquiles|breakfast hash|kuku|pancakes?|waffles?|french toast)\b/, 2.5],
  apps: [/\b(dips?|salsa|guacamole|hummus|salads?|fritters?|wings|deviled eggs|appetizers?|slaw|coleslaw|skewers|bruschetta|samosas?|tapas|ceviche|falafel|oysters?|caviar|poppers)\b/, 3],
  dinners: [/\b(chicken|beef|pork|roast|curry|adobo|meatloaf|ribs|brisket|meatballs?|fish|salmon|shrimp|lamb|steak|turkey|ham|masala|kebabs?|schnitzel|barbacoa|carnitas|birria|bbq|burgers?|sausages?|joes?|tagine)\b/, 1.2],
  sweets: [/\b(puddings?|candy|fudge|ice cream|flan|mochi|custard|do(ugh)?nuts?|jell-?o|truffles?|caramels?|baklava|halva|dessert|panna cotta|pralines?|churros?|pavlova|tiramisu|kheer|gulab jamun|trifle|crepes?|arroz con leche|crisp|marshmallows?|popsicles?)\b/, 3]
};
/* When AI isn’t sure, a recipe goes in one general section only. These ingredients help it choose. */
const SWEET =
  /\b(sugar|chocolate|cocoa|vanilla|marshmallows?|cool whip|whipped cream|whipped topping|raisins?|honey|syrup|sprinkles|frosting|icing|jell-?o|gelatin|pudding mix|condensed milk|caramel|jam|jelly|candy|oreos?|graham crackers?|peanut butter|berries|strawberr\w+|blueberr\w+|bananas?|apples?|dates|cinnamon|azucar|sucre|zucchero|zucker|acucar|gula|asukal|miel)\b/g;
const SAVORY =
  /\b(onions?|garlic|beef|pork|chicken|turkey|lamb|ham|bacon|sausages?|fish|shrimp|crab|broth|stock|soy sauce|fish sauce|cumin|chil[ie]s?|tomato(es)?|potato(es)?|cabbage|beans?|lentils?|noodles?|pasta|macaroni|rice|cheese|mushrooms?|bell peppers?|mayonnaise|mustard|vinegar|cebolla|ajo|carne|pollo|oignons?|ail|poulet|cipolla|aglio|zwiebeln?|bawang)\b/g;
const MEALS = ['breakfast', 'lunch', 'dinner', 'appetizers', 'dessert', 'holiday', 'potluck', 'kids'];

/* Place names that point to a country on the site. */
const PLACES: [RegExp, string][] = [
  [/\bmexic|oaxaca|jalisco|yucatan|puebla/, 'Mexico'], [/\bital(y|ian)|sicil|napoli|naples|tuscan/, 'Italy'], [/\bgree(k|ce)\b|crete/, 'Greece'],
  [/\bspain|spanish|catal|valencia/, 'Spain'], [/\bportug/, 'Portugal'], [/\bturk(ey is|ish|iye)/, 'Türkiye'], [/\bfrance|french(?! (toast|fries))/, 'France'],
  [/\bgerman/, 'Germany'], [/\birish|ireland/, 'Ireland'], [/\bbritish|english(?! muffin)|scotland|scottish|wales|welsh/, 'United Kingdom'], [/\bdanish|denmark/, 'Denmark'],
  [/\bpolish|poland/, 'Poland'], [/\bhungar/, 'Hungary'], [/\brussia/, 'Russia'], [/\bukrain/, 'Ukraine'], [/\bchinese|china|sichuan|canton|shanghai/, 'China'],
  [/\bjapan/, 'Japan'], [/\bkorea/, 'South Korea'], [/\bthai/, 'Thailand'], [/\bvietnam/, 'Vietnam'], [/\bindones/, 'Indonesia'], [/\bmalaysia/, 'Malaysia'],
  [/\bindia\b|\bindian\b|punjab|goan/, 'India'], [/\bnepal/, 'Nepal'], [/\bafghan/, 'Afghanistan'], [/\biran|persian/, 'Iran'], [/\bleban/, 'Lebanon'], [/\begypt/, 'Egypt'],
  [/\bmorocc/, 'Morocco'], [/\btunis/, 'Tunisia'], [/\bethiop/, 'Ethiopia'], [/\bghana/, 'Ghana'], [/\bnigeria/, 'Nigeria'], [/\bkenya/, 'Kenya'], [/\bsenegal/, 'Senegal'],
  [/\bsouth africa/, 'South Africa'], [/\bmozambi/, 'Mozambique'], [/\bargentin/, 'Argentina'], [/\bbrazil/, 'Brazil'], [/\bchilean/, 'Chile'], [/\bperu/, 'Peru'],
  [/\bcuba/, 'Cuba'], [/\bjamaica/, 'Jamaica'], [/\bsalvador/, 'El Salvador'], [/\baustralia|aussie/, 'Australia'], [/\bcajun|louisiana|texas|southern style|new england/, 'United States']
];

/* Dishes that come from a country on the site. Several can share one, like jollof. Written without accents. */
const DISHES: [RegExp, string][] = [
  [/\b(tamales?|pozole|enchiladas?|mole poblano|mole|chilaquiles|carnitas|barbacoa|birria|tacos?|quesadillas?|elotes?|esquites|menudo|salsa verde|guacamole|huevos rancheros|tostadas?|tres leches|champurrado|cochinita|sopes?|tlayudas?|chiles? rellenos?|chiles en nogada|conchas?|pan de muerto|capirotada|horchata)\b/, 'Mexico'],
  [/\b(lasagn[ae]|risotto|carbonara|tiramisu|gnocchi|focaccia|cannoli|panna cotta|ravioli|osso buco|minestrone|arancini|bolognese|cacio e pepe|ribollita|panettone|biscotti|caponata|saltimbocca|polenta|pasta alla \w+|cioppino|bruschetta|struffoli|zeppole|pizzelle|braciole|baccala)\b/, 'Italy'],
  [/\b(moussaka|spanakopita|pastitsio|tzatziki|souvlaki|gyros?|avgolemono|keftedes|dolmades|saganaki|kleftiko|koulourakia|skordalia|galaktoboureko|melomakarona|kourabiedes)\b/, 'Greece'],
  [/\b(paella|gazpacho|salmorejo|patatas bravas|tortilla espanola|croquetas|pan con tomate|gambas al ajillo|escalivada|turron|fabada|crema catalana)\b/, 'Spain'],
  [/\b(pasteis? de nata|pastel de nata|caldo verde|bacalhau|francesinha|feijoada a transmontana|bifana|piri piri)\b/, 'Portugal'],
  [/\b(menemen|lahmacun|manti|borek|iskender|kofte|simit|imam bayildi|lokum|cilbir|pide)\b/, 'Türkiye'],
  [/\b(ratatouille|coq au vin|bourguignon|cassoulet|bouillabaisse|quiche|clafoutis|tarte tatin|gougeres?|madeleines?|macarons?|croque (monsieur|madame)|crepes?|gratin dauphinois|buche de noel|croissants?|gateau \w+|salade nicoise|vichyssoise|blanquette)\b/, 'France'],
  [/\b(sauerbraten|spatzle|spaetzle|schnitzel|rouladen|stollen|lebkuchen|kartoffelsalat|bratwurst|bienenstich|pfeffernusse|sauerkraut|kartoffelpuffer|black forest cake)\b/, 'Germany'],
  [/\b(colcannon|boxty|soda bread|irish stew|barmbrack|champ|coddle)\b/, 'Ireland'],
  [/\b(shepherd'?s pie|cottage pie|yorkshire pudding|cornish past(y|ies)|bangers and mash|toad in the hole|kedgeree|sticky toffee pudding|bakewell|eton mess|scotch eggs?|welsh rarebit|cullen skink|victoria sponge|bubble and squeak|mince pies|haggis|cranachan|beef wellington)\b/, 'United Kingdom'],
  [/\b(smorrebrod|aebleskiver|frikadeller|risalamande|kanelsnegle|flaeskesteg|wienerbrod)\b/, 'Denmark'],
  [/\b(pierogi(es)?|bigos|golabki|zurek|placki|paczki|kielbasa|kluski|makowiec|rosol|golonka|chrusciki|sernik)\b/, 'Poland'],
  [/\b(goulash|gulyas|paprikash|paprikas|langos|dobos|halaszle|chicken paprika|kurtoskalacs|lecso|beigli)\b/, 'Hungary'],
  [/\b(pelmeni|stroganoff|okroshka|blini|solyanka|kulebyaka|pryaniki|shchi|pirozhki|piroshki|medovik|rassolnik|sharlotka)\b/, 'Russia'],
  [/\b(borscht?|vareniki|varenyky|holubtsi|chicken kiev|chicken kyiv|syrniki|deruny|paska|kutia|salo|banosh|kapusnyak)\b/, 'Ukraine'],
  [/\b(mapo|kung pao|dan dan|xiao long bao|siu mai|shumai|char siu|chow mein|lo mein|congee|jiaozi|zongzi|scallion pancakes?|hot and sour soup|peking duck|mooncakes?|wontons?|egg foo young|tanghulu|biang biang|bao buns?|egg tarts?|tomato egg|nian gao|you ?tiao)\b/, 'China'],
  [/\b(ramen|sushi|onigiri|okonomiyaki|takoyaki|tempura|katsu\w*|tonkatsu|miso soup|gyoza|udon|soba|mochi|yakitori|teriyaki|oyakodon|gyudon|tamagoyaki|sukiyaki|shabu shabu|donburi|chawanmushi|dorayaki|karaage|nikujaga|dango|ozoni)\b/, 'Japan'],
  [/\b(kimchi|bibimbap|bulgogi|japchae|tteokbokki|galbi|kimbap|gimbap|jjigae|samgyeopsal|sundubu|hotteok|mandu|tteokguk|dakgalbi|bindaetteok|samgyetang|jajangmyeon|pajeon|kalbi|banchan)\b/, 'South Korea'],
  [/\b(pad (thai|see ew|kra pao|krapow|woon sen)|tom (yum|kha)|som tam|massaman|panang|khao (soi|pad|man gai)|larb|mango sticky rice|satay chicken|green curry)\b/, 'Thailand'],
  [/\b(pho|banh (mi|xeo|chung|cuon|bao)|bun (cha|bo hue|rieu|thit nuong)|goi cuon|ca kho to|thit kho|com tam|cha gio|che ba mau|nuoc cham)\b/, 'Vietnam'],
  [/\b(nasi (goreng|uduk|padang)|mie goreng|mi goreng|rendang|gado gado|soto ayam|tempeh|sate ayam|bakso|martabak|klepon|sambal goreng|rawon|opor ayam)\b/, 'Indonesia'],
  [/\b(laksa|nasi lemak|roti canai|char k(way|uey) teow|kuih \w+|ondeh ondeh|ayam percik|rendang)\b/, 'Malaysia'],
  [/\b(biryani|masala|korma|vindaloo|rogan josh|samosas?|dal|daal|dosas?|idli|paneer|naan|chapati|rotis?|parathas?|aloo|chole|chana|rajma|pakoras?|gulab jamun|kheer|jalebi|pav bhaji|sambar|rasam|palak|bhature|raita|ladd(u|oo)|barfi|khichdi|poha|upma|vada|bhindi|baingan|tandoori|butter chicken|halwa|payasam|dhokla|thepla|puran poli)\b/, 'India'],
  [/\b(momos?|dal bhat|sel roti|gundruk|thukpa|chatamari|yomari)\b/, 'Nepal'],
  [/\b(bolani|mantu|aushak|kabuli p(u|a)lao|qabuli|ashak|borani banjan|chapli)\b/, 'Afghanistan'],
  [/\b(ghormeh sabzi|fesenjan|tahdig|kuku (sabzi|sibzamini|paka)|joojeh|khoresh\w*|zereshk|ash reshteh|kashk\w*|gheymeh|koobideh|mirza ghasemi|sholeh zard|tahchin|dizi|abgoosht)\b/, 'Iran'],
  [/\b(mujadd?a?ra|fattoush|tabbouleh|tabouli|kibbeh|manakish|manaeesh|baba gh?ann?ou[sj]h?|shish tawook|toum|labneh|kafta|warak enab|sfeeha|sfiha|maamoul|ma'amoul|fatteh|lahm bi ajin|knafeh|moghrabieh|muhammara)\b/, 'Lebanon'],
  [/\b(koshari|kushari|molokhia|mulukhiyah|ful mud?dam\w+|ful medames|taameya|hawawshi|umm ali|om ali|basbousa|mahshi|feteer|fattah|bamia)\b/, 'Egypt'],
  [/\b(tagine|tajine|harira|bastilla|pastilla|zaalouk|msemen|rfissa|chebakia|baghrir|mechoui|chermoula|sellou|tanjia|seffa|taktouka)\b/, 'Morocco'],
  [/\b(shakshou?ka|brik|lablabi|ojja|mechouia|bambalouni|makroudh?|kafteji)\b/, 'Tunisia'],
  [/\b(injera|(doro|misir|shiro|key|kik) ?w[ae]t|shiro|kitfo|tibs|berbere|gomen|firfir|dabo|atakilt|ayib|genfo)\b/, 'Ethiopia'],
  [/\b(waakye|kelewele|red red|banku|kenkey|fufu|kontomire|jollof|hausa koko|chichinga|groundnut soup|bofrot|palava sauce|tuo zaafi|light soup)\b/, 'Ghana'],
  [/\b(egusi|suya|jollof|moin ?moin|akara|puff puff|chin chin|efo riro|ogbono|ofada|ewa agoyin|pepper soup|pounded yam|ofe \w+|asaro|edikang ikong|banga soup|okpa)\b/, 'Nigeria'],
  [/\b(githeri|sukuma wiki|mandazi|nyama choma|ugali|mukimo|irio|kachumbari|kuku paka|matoke|pilau|mutura|chapo)\b/, 'Kenya'],
  [/\b(thieboudienn?e|thiebou\w*|ceebu\w*|yassa|maafe|mafe|jollof|thiakry|fataya|bissap|ndambe|caldou)\b/, 'Senegal'],
  [/\b(bobotie|bunny chow|koeksisters?|malva|melktert|milk tart|biltong|boerewors|potjiekos|chakalaka|vetkoek|braai\w*|pap en vleis|gatsby|frikkadels?|umngqusho|samp and beans|mieliepap)\b/, 'South Africa'],
  [/\b(matapa|peri ?peri|galinha a zambeziana|xima|camaroes?|mucapata)\b/, 'Mozambique'],
  [/\b(chimichurri|alfajores|locro|milanesas?|asado|choripan|provoleta|empanadas mendocinas|matambre|humita|carbonada|chocotorta|dulce de leche)\b/, 'Argentina'],
  [/\b(feijoada|moqueca|pao de queijo|brigadeiros?|coxinhas?|farofa|vatapa|acaraje|bobo de camarao|picanha|quindim|bolo de \w+|beijinhos?|cuscuz paulista|acai|baiao de dois)\b/, 'Brazil'],
  [/\b(pastel de choclo|cazuela|curanto|sopaipillas?|pebre|completos?|empanadas de pino|charquican|mote con huesillo|leche asada|calzones rotos|porotos granados|caldillo)\b/, 'Chile'],
  [/\b(ropa vieja|picadillo|mojo|moros y cristianos|vaca frita|cubano|tostones|yuca con mojo|arroz congri|congri|lechon asado|croquetas de jamon|platanos maduros|medianoche|boliche)\b/, 'Cuba'],
  [/\b(pupusas?|curtido|yuca frita|semita|quesadilla salvadorena|atol de elote|panes con pavo|sopa de pata|nuegados|riguas)\b/, 'El Salvador'],
  [/\b(jerk|ackee|callaloo|escovitch|rice and peas|bammy|oxtail stew|mannish water|rundown|beef patties|bulla|gizzada|curry goat)\b/, 'Jamaica'],
  [/\b(lomo saltado|aji de gallina|anticuchos?|causa|papa a la huancaina|pollo a la brasa|rocoto relleno|tacu tacu|suspiro|picarones|arroz con pollo peruano|chupe de camarones|leche de tigre|mazamorra morada|tallarines? \w+)\b/, 'Peru'],
  [/\b(gumbo|jambalaya|etouffee|cornbread|biscuits and gravy|clam chowder|sloppy joes?|buffalo wings|meatloaf|po ?boys?|grits|pecan pie|pumpkin pie|tater tot \w+|green bean casserole|smores|s'mores|hush puppies|brunswick stew|collard greens|snickerdoodles?|key lime pie|hotdish|funeral potatoes|banana pudding|peach cobbler|chicken and waffles|johnnycakes?|fry bread|succotash|corn dogs?|deviled eggs|monkey bread|watergate salad|ants on a \w+|puppy chow|jell-?o salad|cowboy caviar|chicken fried steak|red velvet|whoopie pies?|cobb salad|cioppino|lobster rolls?|philly \w+|poke cake|dirt cake)\b/, 'United States'],
  [/\b(lamingtons?|pavlova|anzac biscuits?|fairy bread|damper|sausage sizzle|sausage rolls?|vegemite|party pies|pikelets?|rissoles?|golden syrup dumplings|barramundi|chicken parm[ai]|tim tam \w+)\b/, 'Australia']
];

type Line = { w: number[]; b: number };
let learned: { food: Line; cat: Record<string, Line>; meal: Record<string, Line>; iffy?: { least: number; gap: number } } | null = null;

const plain = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').replace(/[’‘]/g, "'").toLowerCase().replace(/ł/g, 'l').replace(/ı/g, 'i').replace(/ø/g, 'o').replace(/đ/g, 'd').replace(/æ/g, 'ae').replace(/ß/g, 'ss');
const read = async (s: string) => (await ai.run(s.replace(/\s+/g, ' ').slice(0, 220), { mean_pool: true, normalize: true })) as number[];
const raw = (m: Line, v: number[]) => m.b + v.reduce((s, x, i) => s + x * m.w[i], 0);
const sure = (m: Line, v: number[]) => 1 / (1 + Math.exp(-raw(m, v)));
const words = (v: unknown) => (Array.isArray(v) ? v.filter(x => typeof x === 'string') : []) as string[];

export default {
  fetch: withSupabase({ auth: 'publishable' }, async (req: Request, ctx) => {
    const no = (reason: string, message = '') => Response.json({ ok: false, reason, message });
    try {
      const body = await req.text();
      if (body.length > 2200000) return no('big');
      const { p: q, remove_key, test } = JSON.parse(body);
      const s = (k: string) => String(q?.[k] ?? '').trim();
      const title = s('title'), ing = s('ingredients'), how = s('method');
      if (!title || !ing || !how) return no('empty');

      /* 1. Spam, contact details, insults and anything unsafe. */
      const every = plain(['title', 'cook', 'place', 'serves', 'ingredients', 'method', 'story', 'allergens'].map(s).join('\n'));
      if (CONTACT.test(every)) return no('contact');
      if (SPAM.test(every)) return no('spam');
      if (RUDE.test(every)) return no('rude');
      if (UNSAFE.test(every)) return no('unsafe');
      const each = plain(ing + ' ' + how).match(/[\p{L}\p{N}]+/gu) || [];
      if (each.length > 24 && new Set(each).size / each.length < 0.2) return no('spam');

      /* 2. The AI reads it. Is it really a recipe? */
      const db = ctx.supabaseAdmin;
      if (!learned) {
        const { data, error } = await db.from('ai_models').select('model').eq('name', 'recipes').single();
        if (error) throw error;
        learned = data.model;
      }
      const all = title + ing + how, letters = all.match(/\p{L}/gu)?.length || 0, latin = all.match(/\p{Script=Latin}/gu)?.length || 0;
      const readable = latin >= letters / 2, name = plain(title);
      const v = await read(title);
      let score = 0;
      if (readable) {
        const a = sure(learned!.food, v), b = sure(learned!.food, await read(ing)), c = sure(learned!.food, await read(how));
        const f = FOODS.test(plain(ing)), g = STEPS.test(plain(how)), dish = FOODS.test(name) || Object.values(SAYS).some(([r]) => r.test(name));
        score = 0.25 * a + 0.4 * b + 0.35 * c + (f ? 0.12 : 0) + (g ? 0.12 : 0);
        if (!(f || b >= 0.6)) return no('ingredients');
        if (!(g || c >= 0.6)) return no('steps');
        if (!dish && a < 0.25) return no('title');
        if (score < 0.5) return no('notfood');
      } else if (!(OTHER.test(ing) || FOODS.test(plain(ing)))) return no('language');

      /* 3. The right sections. The cook’s choice counts, unless the AI is sure it belongs elsewhere. */
      const rank = Object.keys(SAYS)
        .map(k => ({ k, hit: SAYS[k][0].test(name), n: (readable ? raw(learned!.cat[k], v) : 0) + (SAYS[k][0].test(name) ? SAYS[k][1] : 0) }))
        .sort((x, y) => y.n - x.n);
      const place = (k: string) => rank.findIndex(x => x.k === k);
      const picked = s('category');
      const fits = (k: string) => place(k) >= 0 && (!readable || place(k) < 5 || rank[place(k)].hit);
      /* Not sure? No dish word, and either a weak guess or a close call. Then it goes in one general section. */
      const { least, gap } = learned!.iffy || { least: 0.5, gap: 0.7 };
      const iffy = !rank[0].hit && (!readable || rank[0].n < least || rank[0].n - rank[1].n < gap);
      const stuff = plain(title + ' ' + ing);
      const sweet = (stuff.match(SWEET)?.length || 0) - (stuff.match(SAVORY)?.length || 0);
      const lean = ['sweets', 'cakes', 'cookies', 'pies'].includes(rank[0].k) ? 0.5 : -0.5;
      const general = sweet + lean > 0 ? 'sweets' : 'dinners';
      const ok = (k: string) => fits(k) || (iffy && place(k) >= 0);
      const category = ok(picked) ? picked : iffy ? general : rank[0].k;
      const also = [...new Set([...words(q.also).filter(ok), ...(iffy ? [] : rank.filter(x => x.n > 1.2 && (x.hit || x.n > 2)).map(x => x.k))])].filter(k => k !== category).slice(0, 5);
      const meals = [...new Set([...words(q.meals).filter(k => MEALS.includes(k)), ...(iffy ? [] : Object.keys(learned!.meal).filter(k => sure(learned!.meal[k], v) > 0.65))])].slice(0, 8);
      const where = plain(title + ' ' + s('place'));
      /* Countries: the cook’s pick, or else the places and dishes in the name. A named place comes first. */
      const guess = [...PLACES.filter(([r]) => r.test(where)), ...DISHES.filter(([r]) => r.test(name))].map(x => x[1]);
      const countries = (words(q.countries).length ? words(q.countries) : [...new Set(guess)]).slice(0, 3);
      const sections = { category, also, meals, countries };
      if (test === true) return Response.json({ ok: true, sections, iffy, score: Math.round(score * 100) / 100, top: rank.slice(0, 3).map(x => [x.k, Math.round(x.n * 10) / 10, x.hit]) });

      /* 4. Posted already? */
      const { data: twin, error: e1 } = await db.from('recipes').select('id').ilike('title', title.replace(/[\\%_]/g, '\\$&')).eq('ingredients', ing).limit(1);
      if (e1) throw e1;
      if (twin?.length) return no('twin');

      /* 5. Save it. */
      const { data, error } = await db.rpc('submit_recipe', { p: { ...q, ...sections }, remove_key });
      if (error) return no('database', /[.!]$/.test(error.message) && error.code === 'P0001' ? error.message : '');
      return Response.json({ ok: true, id: data.id, approved: data.approved, sections });
    } catch (e) {
      console.error(e);
      return no('busy');
    }
  })
};
