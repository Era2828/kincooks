/* ============================================================================
   KINCOOKS  |  HOLIDAY FEATURES
   More holidays for the Holiday Features page, and the dates that put the next one first.
   ============================================================================
   In this file:
     MORE_FEST  Each holiday, one block. Dish names must match recipes on the site.
     FEST_DAY   When each one falls. Moon-based dates are worked out by the browser’s own calendars.
     nextDay    The next time a holiday comes around.
     festList   Every holiday, soonest first.
     V.festival The page.
   ============================================================================ */

/* id | name | main recipe | other dishes
   what it is
   on the table
   in the air
   a week before | three days before | the day before | the day
   make | help | tell */
const MORE_FEST = `newyear | New Year’s Day | Lentil soup | Akara black-eyed pea fritters; Longevity noodles; Classic cornbread
A fresh start with something lucky in the bowl. Italian families eat lentils because they look like little coins, and cooks in the American South put on black-eyed peas and greens.
lentils or black-eyed peas, something green, and bread for soaking it all up.
a countdown, a lot of noise at midnight, then a slow, quiet morning.
Ask everyone for one lucky food their family eats. | Buy lentils, greens and something sparkling to drink. | Chop the vegetables so the morning is easy. | Put the soup on low and let people sleep in.
A paper crown with one wish written inside.
Rinse the lentils and look for tiny stones.
Ask someone what they hoped for on New Year’s when they were your age.
---
kings | Three Kings Day | Sweet tamales | Arroz con leche; Classic tres leches cake; Hot chocolate fudge cake
Kept on January 6 across Latin America, Spain and beyond. Children leave out shoes for the Three Kings. In Mexico, whoever finds the tiny figure in the ring-shaped sweet bread brings the tamales on February 2.
sweet bread, tamales and thick hot chocolate.
carols, and children whispering about camels.
Order or plan the sweet bread, and count your guests. | Shop for corn husks and masa. | Set out shoes, with a little hay for the camels. | Warm the chocolate and cut the bread slowly. Someone is hoping to find the figure.
A paper crown with jewels.
Spread masa on the husks with the back of a spoon.
Ask who has found the figure before, and what they had to cook.
---
lunar | Lunar New Year | Family jiaozi | Longevity noodles; Spring rolls; Japchae; Siu mai
The biggest family meal of the year in China, and in many other places too. It’s Seollal in Korea and Tết in Vietnam. Homes are swept, debts are settled, and elders hand out red envelopes or gifts of money.
dumplings, long noodles nobody cuts, a whole fish, and oranges.
firecrackers, lion dance drums, and the television on in the background.
Clean the house and buy red envelopes. | Shop for wrappers, cabbage and ground pork. | Fold dumplings together and freeze them on trays. | Boil dumplings straight from the freezer. Greet the oldest person first.
A red paper lantern.
Press the dumpling edges shut.
Ask where the family was for the new year ten years ago.
---
valentine | Valentine’s Day | Flourless chocolate torte | Thumbprint cookies; Tiramisù; Strawberries and cream chia pudding
A day for saying it out loud, to anyone you love. In many homes that means cards for the whole class and a heart-shaped something in the oven.
one good chocolate dessert and strawberries.
old love songs, sung badly on purpose.
Make a list of everyone who should get a card. | Buy chocolate, eggs and berries. | Bake the torte. It’s even better the next day. | Dust it with cocoa and write a note for every plate.
A paper heart chain.
Press jam into the thumbprint cookies.
Ask how two people in your family met.
---
mardi | Mardi Gras and Pancake Day | Shrimp po’ boys | Pete’s scratch pancakes; Creamy Cajun chicken pasta; Puff puff
The last big feast before Lent. New Orleans has parades, beads and king cake. In Britain and Ireland, families use up the eggs and milk on pancakes.
something fried, something sweet, and pancakes for supper.
brass bands and a kitchen parade with pot lids.
Pick your colors. Purple, green and gold are the New Orleans ones. | Shop for shrimp and good bread. | Make the sauce and set out beads. | Fry in small batches and keep kids back from the oil.
A feathered paper mask.
Stir the pancake batter.
Ask what people would give up for a while, and what they never could.
---
ramadan | Ramadan evenings | Harira | Samosas; Fattoush salad; Lentil soup
For a month, many Muslims fast from dawn to sunset, then break the fast together at iftar. Dates and water come first, then soup, then the rest of the table.
dates, water, a pot of soup, something crisp, and fruit.
the call to prayer at sunset, then everyone talking at once.
Stock up on dates, lentils and chickpeas. | Fill and freeze samosas for busy nights. | Soak the chickpeas. | Have dates and water on the table before sunset, and make extra for a neighbor.
A crescent moon for the window.
Put one date on every plate.
Ask someone about the first time they fasted.
---
patrick | St. Patrick’s Day | Irish soda bread | Shepherd’s pie; Leek and potato soup; Cottage pie
March 17 is Ireland’s national day. At home it’s often church, a parade and a good dinner. Irish families in other countries made it louder.
soda bread with too much butter, and something warm with potatoes.
fiddles, tin whistles and somebody’s uncle singing.
Invite the neighbors. | Buy buttermilk and potatoes. | Peel the potatoes and keep them in cold water. | Bake the bread last, so it’s warm.
A shamrock from three paper hearts.
Cut the cross in the top of the bread, with a grown-up.
Ask if anyone in your family ever left home for good, and why.
---
nowruz | Nowruz | Kuku sabzi | Tahdig crispy rice; Joojeh kabob; Rice kheer
The Persian new year starts at the exact moment spring does. Families in Iran, Afghanistan, Central Asia and beyond set a table with seven things that start with the letter S, jump over small fires the week before, and visit the oldest relatives first.
herby kuku, rice with a golden crust, fish, and sweets for guests.
a countdown to the equinox, then poetry.
Sprout a dish of lentils or wheat for the table. | Shop for armfuls of herbs. | Wash and chop the herbs, and set the seven S table. | Look up the exact minute, and be together for it.
Painted eggs for the table.
Pick the leaves off the herbs.
Ask what each thing on the table means to your family.
---
holi | Holi | Samosas | Pakora; Rice kheer; Coconut ladoo
The Hindu festival of colors welcomes spring. A bonfire the night before, then a morning of colored powder, water and forgiving each other.
hot snacks, cool milk drinks and plenty of sweets.
drums, film songs and shrieking.
Buy skin-safe colors and pick old white clothes. | Shop for potatoes, peas and chickpea flour. | Fill the samosas. Roll the ladoo. | Eat first, then play. Rub a little oil on skin and hair so the color washes out.
A handprint picture in every color.
Roll ladoo in coconut.
Ask who once got covered in color when they least expected it.
---
passover | Passover | Flourless chocolate torte | Beef tagine; Escalivada, Catalan roasted vegetables; Sumac chicken
Jewish families retell the story of leaving Egypt at a long dinner called a seder. No bread or anything risen for the week, so cooks get clever.
matzo, the seder plate, a slow braise, and a cake with no flour.
the youngest child asking the four questions, then singing until late.
Clear out bread and crumbs, and count your guests. | Shop with your family’s own Passover rules in hand. | Cook the braise and the torte. Both keep well. | Set the seder plate, and hide the matzo where only a child would look.
A cover for the matzo.
Look for the hidden matzo.
Ask what freedom means to the oldest person at the table.
---
easter | Easter | Roast lamb with gravy | Devilled eggs; Homemade carrot cake; Soft dinner rolls; Pavlova
Christians celebrate the resurrection of Jesus with church, spring flowers and a big midday meal. Eggs turn up everywhere, dyed, chocolate and hidden in the grass.
lamb or ham, eggs, soft rolls and carrot cake.
church bells, then children yelling that they found one.
Count eggs, baskets and chairs. | Shop for lamb and boil eggs to dye. | Bake the cake and dye the eggs. | Lamb goes in before church or the egg hunt. Keep dyed eggs in the fridge if you’ll eat them.
Dyed eggs with leaf prints.
Spread frosting on the carrot cake.
Ask about the best hiding spot ever used.
---
orthodox | Orthodox Easter | Paska Easter bread | Lamb kleftiko; Spanakopita; Syrniki cheese pancakes
Greek, Ukrainian, Russian, Ethiopian and many other Orthodox families often keep Easter on a different Sunday. There’s a midnight service with candles, a blessed basket of food, and red eggs to crack against each other.
tall sweet bread, red eggs, cheese, and lamb.
midnight bells and “Christ is risen” back and forth.
Buy yeast, eggs and red dye. | Dye the eggs. | Bake the paska. Let it cool on its side so it stays tall. | Pack the basket, then feast when the fast is over.
Red eggs with a wax pattern.
Braid the dough for the top of the bread.
Ask who won the egg cracking last year.
---
cinco | Cinco de Mayo | Mole poblano | Enchiladas verdes; Pork tamales rojos; Spanish rice
May 5 marks the day Mexican troops won the Battle of Puebla in 1862. In Mexico it’s mostly a Puebla holiday. In the United States it became a day for Mexican American pride. Mole is Puebla’s own dish.
mole over chicken or turkey, warm tortillas and rice.
mariachi, or whatever your tías put on.
Track down dried chiles and good chocolate. | Toast and soak the chiles. | Make the mole. It tastes better the next day. | Warm it slowly and sprinkle sesame seeds.
Cut-paper banners for the wall.
Tear the chocolate into pieces.
Ask who taught the cook their mole, and what they’d never change.
---
mother | Mother’s Day | Eggs Benedict | Lemonade scones; Homemade strawberry shortcake; French apple tart
In the United States, Canada, Australia and many other countries it’s the second Sunday in May. Other places pick other days. Either way, she shouldn’t be cooking.
brunch, and somebody else doing the dishes.
her favorite album, start to finish.
Ask her what she’d really like. | Buy eggs, berries and flowers. | Hull the strawberries and set the table. | Let her sleep. Keep the noise down.
A coupon book of small favors.
Pat out the scone dough.
Ask her what she loved to eat as a girl.
---
adha | Eid al-Adha | Lamb tagine | Kofta kebabs; Beef biryani; Ma’amoul
The Festival of Sacrifice remembers Abraham’s faith. After morning prayers, many Muslim families share meat in three parts: one for home, one for relatives and friends, and one for people in need.
lamb or beef, rice, bread, and cookies for visitors.
takbirat in the morning and doorbells all afternoon.
Arrange the meat, or a donation in its place. | Shop for spices, rice and dried fruit. | Marinate the meat and bake the cookies. | Cook, pack boxes, and deliver the first one before you sit down.
Cards for the neighbors.
Pack cookies into boxes.
Ask who your family shares with, and how that started.
---
juneteenth | Juneteenth | Strawberry cobbler | Classic cornbread; Sticky chicken wings; Peach skillet pie; Red red bean stew
On June 19, 1865, enslaved people in Galveston, Texas, were finally told they were free. Black American families have marked the day ever since, with cookouts, prayer and red food and drink.
barbecue, greens, cornbread, red drinks and a red dessert.
gospel, blues, and somebody reading the news of 1865 out loud.
Plan the cookout and invite elders first. | Shop for berries, wings and greens. | Mix the marinade and make a red drink. | Light the grill early. Eat dessert before it’s all gone.
A Juneteenth flag.
Stir sugar into the strawberries.
Ask an elder what they were told about this day growing up.
---
dragon | Dragon Boat Festival | Shanghai pork zongzi | Har gow shrimp dumplings; Black sticky rice pudding
On the fifth day of the fifth lunar month, long boats race to drums across China and beyond. The food is zongzi, sticky rice wrapped in bamboo leaves and tied with string.
zongzi, savory or sweet, and hot tea.
drums, and paddlers shouting in time.
Find bamboo leaves at an Asian grocery. | Buy sticky rice and pork. | Soak the rice and leaves, and marinate the pork. | Wrap, tie and simmer for hours. Tell stories while you wait.
A paper boat that really floats.
Hold the string while someone ties.
Ask whether your family likes them savory or sweet. Expect an argument.
---
july4 | Fourth of July | Blueberry cobbler | Sticky chicken wings; Corn casserole; Homemade ice cream; Potato bake
The United States turned its independence into a backyard holiday: grills, folding chairs, and fireworks when it finally gets dark.
something off the grill, corn, potato salad, and red, white and blue dessert.
a marching band somewhere, then the boom.
Ask everyone to bring one side dish. | Shop early. Buy twice the ice. | Make the cold sides and the ice cream base. | Keep cold food cold and don’t leave it out over two hours, or one if it’s very hot.
A paper star garland.
Sprinkle blueberries over the batter.
Ask about the best fireworks anyone ever saw.
---
rosh | Rosh Hashanah | Honey cake | Cinnamon apple bread; Cardamom apple cake; Baked apples
The Jewish new year starts with apples dipped in honey for a sweet year ahead. Round challah stands for the year going around, and the shofar is blown at synagogue.
apples and honey, round challah, a slow roast, and honey cake.
the shofar, then long talks over tea.
Order or plan a round challah. | Buy apples and more honey than you think. | Bake the honey cake. It gets softer overnight. | Slice apples at the last minute so they stay crisp.
A card with a wish for each person’s year.
Drizzle the honey.
Ask what sweet thing happened this past year.
---
moon | Mid-Autumn Festival and Chuseok | Japchae | Galbi short ribs; Pan-fried wontons; Coconut ladoo
The full harvest moon brings families home. In China there are mooncakes and lanterns. In Korea it’s Chuseok, with half-moon rice cakes and a table set for the ancestors. Vietnamese children carry star lanterns.
mooncakes or rice cakes, noodles, fruit and tea.
crickets, tea being poured, and children running with lanterns.
Order mooncakes, and call whoever lives far away. | Shop for noodles, spinach and mushrooms. | Cut the vegetables and make a lantern. | Eat early, then take dessert outside to look at the moon.
A paper lantern with a battery light.
Mix the noodles with clean hands.
Ask who you’re missing tonight, and tell a story about them.
---
mexico | Mexican Independence Day | Pozole rojo | Tamales de rajas; Fried corn empanadas with cheese; Arroz con leche
Late on September 15, crowds across Mexico shout “¡Viva México!” to remember the call for independence in 1810. The parades are on the 16th, and pozole is on the stove.
a huge pot of pozole with cabbage, radish, oregano and lime.
the Grito at night, then trumpets.
Invite more people than you have chairs. | Buy hominy, pork and dried chiles. | Simmer the pork and make the red sauce. | Set out all the toppings and let people build their own.
A flag in green, white and red.
Shred the cabbage by hand and squeeze the limes.
Ask who gives the best “¡Viva!” in the family.
---
halloween | Halloween | Double spice pumpkin bread | Monster cookies; Pumpkin soup; Healthier gingerbread cookies
It grew out of Samhain, an old Celtic night when the year turned dark. Now it’s costumes, pumpkins and a warm supper before anyone gets candy.
pumpkin soup in mugs, and monster cookies.
creaky doors, and the bell every two minutes.
Settle the costumes. | Buy a pumpkin and set the seeds aside to roast. | Bake the bread and the cookies. | Feed everyone early. Check candy for allergies and choking hazards.
Paper bats for the window.
Scoop out the pumpkin.
Ask about the best costume anyone ever made at home.
---
thanks | Thanksgiving | Roast turkey | Pumpkin pie; Cranberry sauce; Homemade green bean casserole; Soft dinner rolls
Families in the United States gather on the fourth Thursday in November. Many Native people mark it as a day of mourning, and some families make room for that story too. Canada has its own Thanksgiving in October.
turkey, cranberry sauce, green beans, rolls and pie.
a parade on television and someone asking when we eat.
Order the turkey and hand out the side dishes. | Move the turkey to the fridge. A big one needs about a day for every four or five pounds to thaw. | Bake the pie and make the cranberry sauce. | Cook the turkey to 165°F all the way through, then let it rest.
A paper leaf for each thing you’re thankful for.
Snap the green beans.
Go around the table. One thing each.
---
hanukkah | Hanukkah | Potato latkes | Honey cake; Baked apples; Puff puff
For eight nights, Jewish families light one more candle than the night before. The oil in the story lasted eight days, so the food is fried in it.
latkes with applesauce and sour cream, and something fried and sweet.
blessings, dreidels spinning, and an argument about applesauce.
Find the menorah and count the candles. | Buy potatoes, onions and plenty of oil. | Make applesauce. | Grate and squeeze the potatoes just before you fry. Keep kids back from the oil and the candles.
A dreidel from folded paper.
Squeeze the water out of the potatoes.
Ask which night was always the best one.
---
posadas | Las Posadas | Tamales | Pozole rojo; Mexican wedding cookies; Rice kheer
For nine nights before Christmas, families in Mexico and Central America walk from house to house, singing and asking for shelter like Mary and Joseph did. The last door opens to food.
tamales, hot fruit punch and little buttery cookies.
the asking-for-shelter song, then a piñata.
Agree on whose house gets which night. | Buy masa, husks and pork. | Wrap the tamales with everybody at one table. | Steam them while people sing outside.
A paper star for the door.
Dust the cookies with sugar.
Ask someone about a time a stranger let them in.
---
wigilia | Polish Christmas Eve | Pierogi with potato and cheese | Borscht; Mushroom soup; Cherry vareniki; Cabbage rolls (gołąbki)
At Wigilia, nobody eats until the first star is out. The meal is meatless, there are often twelve dishes, and one place is left empty for an unexpected guest. Ukrainian families keep a close cousin of it, called Sviat Vechir.
beet soup, pierogi, fish, cabbage and poppy seed sweets.
breaking a thin wafer with each person and wishing them well, then carols.
Count to twelve dishes and share them out. | Make and freeze the pierogi. | Make the soup, and put a little hay under the tablecloth. | Send a child to watch for the first star.
A straw star.
Watch for the first star and call everyone.
Ask who the empty chair is for this year.
---
christmas | Christmas Day | Bûche de Noël | Beef Wellington; Gingerbread men; Christmas fruit cake; Roast turkey
Christians celebrate the birth of Jesus, and plenty of other families gather too. Every house swears its own dinner is the correct one.
a roast, too many potatoes, and a cake that looks like a log.
carols, wrapping paper, and someone asleep in a chair.
Order the roast. Make a list of who can’t eat what. | Shop for everything that keeps. | Bake and roll the cake, and peel the potatoes. | Put the roast in early, and give everybody one small job.
Paper snowflakes.
Decorate the gingerbread men.
Ask about a Christmas when something went wrong.
---
kwanzaa | Kwanzaa | Maafe peanut stew | Sukuma wiki greens; Party jollof for a crowd; Sweet potato casserole; Classic cornbread
From December 26 to January 1, Black families across the United States and beyond light seven candles for seven principles, like unity and creativity. The feast is on December 31.
stews, greens, sweet potatoes, cornbread and fruit.
drums, and a new word to talk about each night.
Set out the mat, the candles and the unity cup. | Shop for greens, peanuts and sweet potatoes. | Make the stew. It’s better the next day. | Light the candle and talk about the day’s principle before you eat.
A woven paper mat.
Tear the greens.
Ask what your family has built together.`;

/* Adds them to the four that were here first. */
for (const b of MORE_FEST.split('\n---\n')) {
  const [h, d, m, s, plan, ...kid] = b.trim().split('\n'),
    [id, t, r, also] = h.split(' | '),
    find = n => R.find(x => x.t.replace(/&amp;/g, '&') === n)?.id;
  FEST[id] = {
    t,
    r: find(r),
    also: also.split('; ').map(find).filter(Boolean),
    d,
    m,
    s,
    plan: plan.split(' | ').map((x, n) => [[-7, -3, -1, 0][n], x]),
    kid
  };
}

/* Our own festive desserts and snacks, added to the holidays they belong to. */
for (const [k, ids] of Object.entries({
  newyear: ['churros', 'gougeres'],
  kings: ['galette-des-rois'],
  lunar: ['tangyuan'],
  ramadan: ['baklava', 'sholeh-zard'],
  eid: ['sheer-khurma', 'baklava'],
  diwali: ['gulab-jamun'],
  nowruz: ['sholeh-zard', 'baklava'],
  orthodox: ['semolina-halva'],
  cinco: ['guacamole', 'esquites'],
  adha: ['baklava'],
  juneteenth: ['cowboy-caviar'],
  mexico: ['flan', 'guacamole'],
  thanks: ['pimento-cheese'],
  posadas: ['flan'],
  christmas: ['quick-stollen', 'panforte', 'lussekatter', 'bibingka'],
  kwanzaa: ['sweet-potato-pudding']
}))
  if (FEST[k]) FEST[k].also = [...(FEST[k].also || []), ...ids.filter(rec)];

/* Easter Sunday, for western churches and for Orthodox ones. */
const easter = y => {
  const a = y % 19,
    b = Math.floor(y / 100),
    c = y % 100,
    h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30,
    l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7,
    m = Math.floor((a + 11 * h + 22 * l) / 451),
    n = h + l - 7 * m + 114;
  return new Date(y, Math.floor(n / 31) - 1, (n % 31) + 1);
};
const pascha = y => {
  const d = (19 * (y % 19) + 15) % 30,
    n = d + ((2 * (y % 4) + 4 * (y % 7) - d + 34) % 7) + 114;
  return new Date(y, Math.floor(n / 31) - 1, (n % 31) + 1 + 13);
};
const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
/* The nth weekday of a month. */
const nth = (y, m, day, n) => new Date(y, m, 1 + ((day - new Date(y, m, 1).getDay() + 7) % 7) + 7 * (n - 1));

/* Looks ahead, day by day, in one of the browser’s other calendars. “back” is for days that start the evening before. */
const inCal =
  (cal, month, day, back = 0) =>
  from => {
    try {
      const f = new Intl.DateTimeFormat('en-u-ca-' + cal, {
        month: cal === 'hebrew' ? 'long' : 'numeric',
        day: 'numeric'
      });
      if (f.resolvedOptions().calendar !== cal) return null;
      for (let n = back; n < 400; n++) {
        const d = plus(from, n),
          p = Object.fromEntries(f.formatToParts(d).map(x => [x.type, x.value]));
        if (p.month === String(month) && p.day === String(day)) return plus(d, -back);
      }
    } catch {}
    return null;
  };
const yearly = fn => from => [0, 1].map(n => fn(from.getFullYear() + n)).find(d => d >= from);
const on = (m, d) => yearly(y => new Date(y, m - 1, d));
/* Dates written out by hand: the Hindu calendar, which browsers don’t have, and Lunar New Year. Add more before they run out in 2030. */
const listed = l => from =>
  l.map(x => new Date(...x.split('-').map((n, i) => (i === 1 ? n - 1 : +n)))).find(d => d >= from) || null;

/* When each holiday falls: [date, 1 if the moon or your community decides, 1 if it starts at sunset, how many days it lasts]. */
const FEST_DAY = {
  newyear: [on(1, 1)],
  kings: [on(1, 6)],
  /* Some browsers are a day off for 2027, so these are written out. */
  lunar: [
    from => listed(['2027-2-6', '2028-1-26', '2029-2-13', '2030-2-3'])(from) || inCal('chinese', 1, 1)(from)
  ],
  valentine: [on(2, 14)],
  mardi: [yearly(y => plus(easter(y), -47))],
  ramadan: [inCal('islamic-umalqura', 9, 1), 1, 0, 29],
  patrick: [on(3, 17)],
  nowruz: [on(3, 20), 1],
  holi: [listed(['2027-3-22', '2028-3-11', '2029-3-1', '2030-3-20']), 1],
  passover: [inCal('hebrew', 'Nisan', 15, 1), 0, 1, 8],
  easter: [yearly(easter)],
  orthodox: [yearly(pascha)],
  cinco: [on(5, 5)],
  mother: [yearly(y => nth(y, 4, 0, 2))],
  adha: [inCal('islamic-umalqura', 12, 10), 1],
  juneteenth: [on(6, 19)],
  dragon: [inCal('chinese', 5, 5)],
  july4: [on(7, 4)],
  rosh: [inCal('hebrew', 'Tishri', 1, 1), 0, 1],
  moon: [inCal('chinese', 8, 15)],
  mexico: [on(9, 16)],
  halloween: [on(10, 31)],
  thanks: [yearly(y => nth(y, 10, 4, 4))],
  hanukkah: [inCal('hebrew', 'Kislev', 25, 1), 0, 1, 8],
  posadas: [on(12, 16), 0, 0, 9],
  wigilia: [on(12, 24)],
  christmas: [on(12, 25)],
  kwanzaa: [on(12, 26), 0, 0, 7],
  diwali: [listed(['2027-10-29', '2028-10-17', '2029-11-5', '2030-10-26']), 1],
  eid: [inCal('islamic-umalqura', 10, 1), 1],
  muertos: [on(11, 1), 0, 0, 2],
  jul: [on(12, 24)]
};

/* The next time a holiday comes around. Worked out once a day, since some take a little counting. */
const festDays = {};
const nextDay = id => {
  const n = new Date(),
    today = plus(n, 0),
    k = id + today.toDateString();
  if (!(k in festDays)) {
    const [fn, , , days = 1] = FEST_DAY[id];
    festDays[k] = fn(plus(today, 1 - days)) || null;
  }
  return festDays[k];
};
const isoDay = d =>
  d
    ? `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    : '';

/* The date in words. */
const dayWords = id => {
  const d = nextDay(id);
  if (!d) return '';
  const [, moon, eve] = FEST_DAY[id] || [],
    now = new Date(),
    away = Math.round((d - plus(now, 0)) / 864e5),
    w = d.toLocaleDateString(undefined, {
      month: 'long',
      day: 'numeric',
      ...(d.getFullYear() !== now.getFullYear() ? { year: 'numeric' } : {})
    });
  return away < 0
    ? 'Happening now'
    : away === 0
      ? 'Today'
      : away === 1 && !moon
        ? 'Tomorrow'
        : `${moon ? 'Around ' : ''}${w}${eve ? ', at sunset' : ''}`;
};

/* Every holiday, soonest first. */
const festList = () =>
  Object.keys(FEST)
    .map(k => [k, nextDay(k)])
    .sort((a, b) => (a[1] || 9e15) - (b[1] || 9e15))
    .map(x => x[0]);

/* The page. */
V.festival = () => {
  const l = festList(),
    id = FEST[fest.id] && fest.picked ? fest.id : l[0],
    f = FEST[id],
    dish = rec(f.r);
  if (!fest.picked) fest = { ...fest, id, date: isoDay(nextDay(id)) };
  return `<div class="w sec"><h1>Holiday Features</h1><p>Every family keeps a holiday its own way. Here’s a gentle place to start, with recipes to go with it.</p><h2 style="margin-top:26px">Coming up next</h2><div class="fnext">${l
    .slice(0, 6)
    .map(
      k =>
        `<button data-fest="${k}" aria-pressed="${k === id}">${art(rec(FEST[k].r).p, '', '')}<span><b>${FEST[k].t}</b><i>${dayWords(k)}</i></span></button>`
    )
    .join(
      ''
    )}</div><h2 style="margin-top:30px">All ${l.length} holidays</h2><div class="chips wrap" style="margin-top:12px">${l
    .map(k => `<button data-fest="${k}" aria-pressed="${id === k}">${FEST[k].t}</button>`)
    .join(
      ''
    )}</div><div class="g two" id="festNow" style="margin-top:34px;scroll-margin-top:140px"><section class="g" style="align-content:start"><div>${art(dish.p, dish.t, 'wide')}<div style="margin-top:8px">${shot(dish.p)}</div></div><div><h2 tabindex="-1">${f.t}</h2>${dayWords(id) ? `<p class="small">${dayWords(id)}${FEST_DAY[id]?.[1] ? '. The exact day can differ by place, so check with your community.' : ''}</p>` : ''}<p>${f.d}</p><p style="margin-top:10px"><b>On the table:</b> ${f.m}</p><p style="margin-top:10px"><b>In the air:</b> ${f.s}</p></div><div class="row"><a class="btn pri" href="#recipe-${f.r}">Make ${dish.t}</a></div></section><section class="card"><h2>Your calm-kitchen plan</h2><label style="margin-top:8px">When are you celebrating?<input id="fd" type="date" value="${esc(fest.date)}"></label><div class="tl">${f.plan.map(([n, t]) => `<div><b>${when(n)}</b><p>${t}</p></div>`).join('')}</div></section></div>${f.also?.length ? `<section style="margin-top:34px"><h2>More for the table</h2><div class="cards grid" style="margin-top:14px">${f.also.map(x => card(rec(x))).join('')}</div></section>` : ''}<section class="kid" style="margin-top:26px"><h2>One craft, one job, one story</h2><p><b>Make:</b> ${f.kid[0]}</p><p><b>Help:</b> ${f.kid[1]}</p><p><b>Tell:</b> ${f.kid[2]}</p></section><section class="card mint" style="margin-top:20px"><h2>Do you keep this day?</h2><p>We’d much rather hear it from you. Open the recipe and tell us how your family really does it, or <a href="#box">add your own</a>. Don’t see your holiday? <a href="${CONTACT}">Tell us about it.</a></p></section>${more('festival')}</div>`;
};
