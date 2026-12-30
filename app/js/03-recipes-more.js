/* ============================================================================
   KINCOOKS  |  MORE OF OUR OWN RECIPES
   Festive desserts, appetizers and modern favorites, written out in full. Loads right after 03-recipes.js.
   ============================================================================
   In this file:
     MORE_R   Every recipe, one block. The format is explained below.
     MORE_KIND  Which country versions go with which dish.
     MODERN   The ids of the modern favorites, for the “Modern favorites” filter.

   HOW TO ADD ONE
     ## id | title | place | countries | kind of food | meals | drawing | serves | unit | time | effort 1 to 3 | tags | allergens
     The description.
     h: a little history (you can skip it)
     i: 450 g = 3.75 cups : plain flour ; 3 : eggs        (grams, then cups. Leave out “= …” when there’s only one)
     Then one line for each step. End it with @15 for a 15 minute timer and #stir for a kid job.
     Tags: “modern” and “festive”. Kid jobs use the guide names in 21-kids-safety.js, like stir, measure or roll.
   ============================================================================ */

const MORE_R = `
## baklava | Walnut and pistachio baklava | Türkiye and Greece | Türkiye, Greece | sweets | dessert, holiday, potluck | diamond | 30 | pieces | 1 hr 30, plus resting | 2 | festive | Wheat, milk, tree nuts
Crackly, buttery and dripping with honey. Make it a day ahead. It only gets better.
h: Layered nut pastries were a specialty of the Ottoman palace kitchens in Istanbul. Türkiye, Greece and many of their neighbors each have a version they’ll happily defend.
i: 450 g = 1 lb : phyllo dough, thawed ; 400 g = 3.5 cups : walnuts and pistachios, finely chopped ; 1 tsp : cinnamon ; 225 g = 1 cup : butter, melted ; 250 g = 1.25 cups : sugar ; 240 ml = 1 cup : water ; 170 g = 0.5 cup : honey ; 1 tbsp : lemon juice
Boil the sugar, water, honey and lemon juice for 10 minutes. Leave the syrup to cool all the way. @10
Heat the oven to 350°F / 175°C. Butter a 9 by 13 inch (23 by 33 cm) pan.
Stir the nuts and cinnamon together in a bowl. #stir
Lay a sheet of phyllo in the pan and brush it with butter. Do that 8 times. Keep the rest under a damp towel.
Sprinkle on a thin layer of nuts. #decorate
Add 2 buttered sheets, then more nuts. Repeat until the nuts are gone, then finish with 8 buttered sheets.
Cut into diamonds, all the way to the bottom.
Bake 45 to 50 minutes, until deep gold. @48
Pour the cool syrup over the hot baklava. Rest at least 6 hours, uncovered.

## tangyuan | Tangyuan, black sesame rice balls | China | China | sweets | dessert, holiday | ball | 4 | bowls | 1 hr | 2 | festive | Sesame, milk
Soft, chewy and hiding a melty middle. Round means together, so everybody gets a bowl.
h: Families eat these for the Lantern Festival, 15 days after Lunar New Year, and at the winter solstice. The name sounds like the Chinese word for reunion.
i: 75 g = 0.5 cup : toasted black sesame seeds, finely ground ; 50 g = 0.25 cup : sugar ; 55 g = 0.25 cup : soft butter ; 200 g = 1.667 cups : glutinous rice flour ; 160 ml = 0.667 cup : warm water ; 1 l = 4 cups : water, for the syrup ; 4 : slices of ginger ; 65 g = 0.333 cup : brown sugar
Mash the ground sesame, sugar and butter into a paste. #mash
Roll it into 16 little marbles, then freeze them for 30 minutes. #balls @30
Mix the rice flour and warm water into a soft dough, like playdough. Add a spoonful of water if it cracks. #knead
Pull off 16 pieces and flatten each one in your palm. #balls
Wrap each sesame marble in dough and roll it smooth. #balls
Simmer the 4 cups of water with the ginger and brown sugar for 10 minutes. @10
In another pot, boil the balls until they float, then 2 minutes more.
Serve in the ginger syrup. The middles are very hot, and they’re chewy, so cut them up for small children and older relatives.

## mango-sticky-rice | Mango sticky rice | Thailand | Thailand | sweets | dessert, holiday | mango | 4 | plates | 45 min, plus soaking | 2 | festive | Coconut, sesame
Warm, salty-sweet rice and cold ripe mango. That’s the whole trick.
h: Khao niao mamuang belongs to mango season, which starts around the Thai new year in April.
i: 200 g = 1 cup : Thai sticky rice ; 400 ml = 1.667 cups : coconut milk ; 65 g = 0.333 cup : sugar ; 0.5 tsp : salt ; 1 tsp : cornstarch ; 2 : ripe mangoes ; 1 tbsp : toasted sesame seeds
Rinse the rice in cool water until the water looks clear. #produce
Soak it for at least 4 hours, or overnight.
Drain and steam the rice for 25 minutes, until tender. @25
Warm the coconut milk, sugar and salt until the sugar disappears. Don’t let it boil.
Stir two thirds of it into the hot rice. Cover and rest for 20 minutes. @20
Thicken the rest with the cornstarch, stirred into a spoonful of water first.
Peel and slice the mangoes.
Spoon the sauce over the rice and sprinkle on the sesame seeds. #decorate

## brigadeiros | Brigadeiros | Brazil | Brazil | sweets | dessert, holiday, kids | choc | 20 | sweets | 45 min | 1 | festive | Milk. Check the sprinkles
No Brazilian birthday starts without a tray of these. Hide a few for the cook.
h: The name goes back to the 1940s and a Brazilian air force officer who ran for president, Brigadeiro Eduardo Gomes. The story goes that supporters sold the sweets for his campaign.
i: 397 g = 14 oz : sweetened condensed milk ; 25 g = 0.25 cup : cocoa powder ; 15 g = 1 tbsp : butter, plus extra for your hands ; 100 g = 0.5 cup : chocolate sprinkles
Sift the cocoa into a cold pan. #sift
Add the condensed milk and butter. Cook over low heat, stirring all the time, for about 10 minutes, until it pulls away from the bottom. @10
Spread it on a buttered plate and cool completely, about 30 minutes. @30
Rub a little butter on your hands. Roll the mixture into small balls. #balls
Roll each ball in sprinkles. #decorate
Set them in little paper cups. #table

## panforte | Panforte di Siena | Italy | Italy | cakes | dessert, holiday | cookie | 16 | thin slices | 1 hr 10 | 2 | festive | Tree nuts, wheat
Somewhere between a cake and a candy. Slice it thin and keep it for weeks.
h: Siena has made this dense, spiced cake since the Middle Ages. The name means strong bread, and it’s still a Christmas gift across Italy.
i: 150 g = 1 cup : whole almonds, toasted ; 135 g = 1 cup : hazelnuts, toasted ; 200 g = 1.25 cups : dried figs and candied orange peel, chopped ; 60 g = 0.5 cup : plain flour ; 2 tbsp : cocoa powder ; 2 tsp : cinnamon ; 0.25 tsp : ground cloves ; 150 g = 0.75 cup : sugar ; 170 g = 0.5 cup : honey ; 2 tbsp : powdered sugar
Heat the oven to 300°F / 150°C. Line an 8 inch (20 cm) round pan with parchment.
Stir the nuts, fruit, flour, cocoa and spices together in a big bowl. #stir
Boil the sugar and honey until a thermometer reads 240°F / 115°C. This is dangerously hot, so keep everyone back.
Pour it over the nuts and mix fast with a wooden spoon.
Press it into the pan with a wet spatula.
Bake for 35 minutes. It will look soft and set as it cools. @35
Cool completely, then sift powdered sugar on top. #sift

## quick-stollen | Quick Christmas stollen | Germany | Germany | bread | dessert, holiday, breakfast | loaf | 14 | slices | 1 hr 15 | 2 | festive | Wheat, milk, egg, tree nuts
All the marzipan and snowy sugar, without waiting for yeast.
h: Dresden is famous for its stollen, and bakers there still parade a giant one through town each December. This baking powder version is the weeknight cousin.
i: 375 g = 3 cups : plain flour ; 2.5 tsp : baking powder ; 100 g = 0.5 cup : sugar ; 0.5 tsp : salt ; 115 g = 0.5 cup : cold butter, in cubes ; 250 g = 1 cup : ricotta ; 1 : egg ; 1 tsp : vanilla ; 110 g = 0.75 cup : raisins ; 75 g = 0.5 cup : candied citrus peel ; 150 g = 5.3 oz : marzipan ; 30 g = 2 tbsp : melted butter ; 60 g = 0.5 cup : powdered sugar
Heat the oven to 350°F / 175°C. Line a baking tray.
Stir the flour, baking powder, sugar and salt together. #stir
Rub in the cold butter with your fingertips until it looks like crumbs. #knead
Mix in the ricotta, egg, vanilla, raisins and candied citrus. #stir
Knead a few times, just until it holds together. #knead
Roll the marzipan into a snake as long as the loaf. #roll
Pat the dough into an oval, lay the marzipan down the middle and fold the dough over it. #fold
Bake 45 to 50 minutes, until golden and a skewer comes out clean. @48
Brush with the melted butter while it’s hot.
When it’s cool, bury it in powdered sugar. #decorate

## lussekatter | Saffron buns for St. Lucia Day | Sweden | Sweden | bread | breakfast, dessert, holiday | bun | 12 | buns | 2 hr | 2 | festive | Wheat, milk, egg
Sunny yellow swirls for the darkest week of the year.
h: On December 13, Swedish children dress in white and carry lights through the dark morning. Lussekatter, or Lucia cats, are what’s for breakfast.
i: 240 ml = 1 cup : milk ; 0.5 tsp : saffron threads, crushed ; 85 g = 6 tbsp : butter ; 500 g = 4 cups : plain flour ; 100 g = 0.5 cup : sugar ; 7 g = 2.25 tsp : instant yeast ; 0.5 tsp : salt ; 2 : eggs ; 24 : raisins
Warm the milk, saffron and butter until the butter melts. Cool until it’s only just warm.
Stir the flour, sugar, yeast and salt together. #stir
Beat one egg and mix it in with the saffron milk. #egg
Knead for 8 minutes, until smooth and springy. #knead
Cover and leave somewhere cozy for 1 hour, until puffy. @60
Pull off 12 pieces and roll each one into a long rope. #roll
Curl both ends in opposite ways to make an S. #roll
Rest for 20 minutes. Heat the oven to 425°F / 220°C. @20
Brush with the other egg, beaten. #egg
Press a raisin into each swirl. #decorate
Bake 8 to 10 minutes, until golden. @9

## gulab-jamun | Gulab jamun | India | India | sweets | dessert, holiday | syrup | 16 | sweets | 1 hr | 2 | festive | Milk, wheat
Little milk dumplings that soak up cardamom syrup until they can’t hold any more.
h: Gulab means rose, for the scented syrup, and jamun is a dark fruit about the same size. They turn up at Diwali, Eid, weddings and any good news.
i: 300 g = 1.5 cups : sugar ; 360 ml = 1.5 cups : water ; 4 : cardamom pods, crushed ; 1 tsp : rose water ; 120 g = 1 cup : whole milk powder ; 30 g = 0.25 cup : plain flour ; 1 pinch : baking soda ; 2 tbsp : soft ghee or butter ; 4 tbsp : milk ; 750 ml = 3 cups : neutral oil, for frying
Simmer the sugar, water and cardamom for 8 minutes. Stir in the rose water and keep it warm. @8
Stir the milk powder, flour and baking soda together. #stir
Rub in the ghee, then add milk a spoonful at a time until you have a soft, sticky dough. #knead
Rest for 5 minutes. @5
With a little ghee on your palms, roll 16 smooth balls with no cracks. #balls
Heat the oil to 300°F / 150°C, no hotter, or the middles stay raw. Fry in batches for 6 to 7 minutes, turning, until deep brown.
Drain, then drop them into the warm syrup.
Soak for at least 1 hour. @60

## sheer-khurma | Sheer khurma | India | India | sweets | dessert, breakfast, holiday | bowl | 6 | bowls | 35 min | 1 | festive | Milk, wheat, tree nuts
Eid morning in a bowl. Milk, dates and toasty noodles, and someone always wants seconds.
h: The name is Persian for milk and dates. Muslim families across South Asia make it for Eid al-Fitr, often before anyone else is awake.
i: 2 tbsp : ghee or butter ; 70 g = 0.5 cup : almonds, cashews and pistachios, chopped ; 75 g = 0.75 cup : thin wheat vermicelli, broken up ; 1 l = 4 cups : whole milk ; 8 : soft dates, pitted and chopped ; 50 g = 0.25 cup : sugar ; 0.5 tsp : ground cardamom
Snap the vermicelli into short pieces over a bowl. #tear
Fry the nuts in the ghee until golden, then lift them out.
Toast the vermicelli in the same pan for 2 minutes. @2
Pour in the milk and simmer 10 minutes, stirring often. @10
Add the dates and sugar. Simmer 5 minutes more. @5
Stir in the cardamom and spoon it into bowls.
Scatter the nuts on top. #decorate

## semolina-halva | Greek semolina halva | Greece | Greece | sweets | dessert, holiday | cake | 12 | slices | 30 min, plus cooling | 1 | festive | Wheat, tree nuts
No eggs, no butter, no oven. You remember it by counting: 1, 2, 3, 4.
h: It has no milk, butter or eggs, so it’s right at home during Greek Lent. Cooks know the recipe as 1-2-3-4: one part oil, two of semolina, three of sugar, four of water.
i: 120 ml = 0.5 cup : olive oil ; 170 g = 1 cup : coarse semolina ; 300 g = 1.5 cups : sugar ; 480 ml = 2 cups : water ; 1 : cinnamon stick ; 1 : strip of orange peel ; 70 g = 0.5 cup : almonds, chopped ; 1 tsp : ground cinnamon
Measure the sugar and water into a cold pot. #measure
Add the cinnamon stick and orange peel. Boil for 4 minutes, then fish them out. @4
In a deep pot, stir the semolina in the oil over medium heat until it’s the color of honey, about 8 minutes. @8
Take it off the heat. Pour in the syrup slowly, standing back, because it spits hard.
Add the almonds and stir over low heat until it pulls away from the sides.
Press into a mold and cool for 1 hour. @60
Tip it out and dust with ground cinnamon. #decorate

## flan | Creamy caramel flan | Mexico | Mexico | sweets | dessert, holiday, potluck | cake | 10 | slices | 1 hr 20, plus chilling | 2 | festive | Milk, egg
The wobble. The flip. The held breath. Then caramel everywhere.
h: Spanish cooks brought flan to the Americas, and home cooks across Latin America made it richer with canned milk.
i: 150 g = 0.75 cup : sugar, for the caramel ; 5 : eggs ; 397 g = 14 oz : sweetened condensed milk ; 354 ml = 1.5 cups : evaporated milk ; 1 tbsp : vanilla ; 1 pinch : salt
Heat the oven to 350°F / 175°C.
Melt the sugar in a dry pan, swirling, until amber. Pour it into a 9 inch (23 cm) round pan. Caramel burns badly, so grown-ups only.
Crack the eggs into a big bowl. #egg
Whisk in both milks, the vanilla and the salt. #stir
Strain it over the hard caramel and cover with foil.
Set the pan in a bigger one and pour in hot water halfway up the side.
Bake 55 to 60 minutes. The edges should be set and the middle should still wobble. @58
Cool, then chill for 6 hours or overnight.
Run a knife around the edge and flip it onto a plate with a rim.

## pan-de-muerto-scratch | Pan de muerto from scratch | Mexico | Mexico | bread | breakfast, dessert, holiday | bun | 10 | slices | 3 hr 30 | 3 | festive | Wheat, milk, egg
Orange-scented, soft as a pillow, with bones on top. Leave one slice for someone you miss.
h: Families set this bread on the ofrenda for Day of the Dead, November 1 and 2, beside photos and marigolds. The strips on top stand for bones, and the round knob for a skull.
i: 500 g = 4 cups : plain flour ; 100 g = 0.5 cup : sugar ; 7 g = 2.25 tsp : instant yeast ; 1 tsp : salt ; 120 ml = 0.5 cup : warm milk ; 3 : eggs ; 1 : orange, zest only ; 1 tsp : orange blossom water ; 115 g = 0.5 cup : soft butter ; 30 g = 2 tbsp : melted butter, to finish ; 50 g = 0.25 cup : sugar, to finish
Stir the flour, sugar, yeast and salt together. #stir
Crack the eggs into the warm milk and beat them with a fork. #egg
Mix the wet into the dry with the orange and the orange blossom water. #stir
Knead for 10 minutes, adding the soft butter bit by bit. #knead
Cover and let it rise until doubled, about 1½ hours. @90
Save a piece the size of an orange. Shape the rest into a round on a lined tray.
Roll the saved dough into one small ball and four bumpy ropes, for the bones. #roll
Lay the bones across the loaf and press the ball on top. #decorate
Rest for 45 minutes. Heat the oven to 350°F / 175°C. @45
Bake 30 to 35 minutes, until deep golden. @33
Brush with the melted butter.
Shower it with sugar. #decorate

## galette-des-rois | Galette des rois | France | France | pies | dessert, holiday | pie | 8 | slices | 1 hr 10 | 2 | festive | Wheat, milk, egg, tree nuts
Buttery pastry, almond cream and one hidden surprise. Whoever finds it wears the crown.
h: French bakeries fill up with these every January for Epiphany. The youngest person sits under the table and calls out who gets each slice, so nobody can cheat.
i: 85 g = 6 tbsp : soft butter ; 100 g = 0.5 cup : sugar ; 125 g = 1.25 cups : almond flour ; 2 : eggs ; 0.25 tsp : almond extract ; 500 g = 17.6 oz : puff pastry, cold ; 1 : whole almond, to hide
Mash the butter and sugar together until creamy. #mash
Crack in one egg. Add the almond flour and extract, and stir until smooth. #egg
Cut two 10 inch (25 cm) circles of pastry. Put one on a lined tray.
Spread the almond cream on it, leaving a wide edge. #spread
Tuck the whole almond in near the edge. #decorate
Wet the edge, lay the second circle on top and press it shut with a fork. #fold
Beat the other egg and brush it over the top. #egg
Score a pattern with the tip of a knife and poke one hole in the middle. Chill for 20 minutes. @20
Heat the oven to 400°F / 200°C. Bake 30 to 35 minutes, until puffed and deep gold. @33
Warn everyone there’s an almond hiding inside before you serve it.

## pasteis-de-nata | Pastéis de nata | Portugal | Portugal | pies | dessert, breakfast | tart | 12 | tarts | 1 hr | 2 | festive | Wheat, milk, egg
Shatteringly crisp outside, soft custard inside, and a few burnt spots on purpose.
h: Monks in Belém, near Lisbon, are said to have made these before their monastery closed in the 1830s. A bakery nearby has sold its own secret version since 1837.
i: 250 g = 8.8 oz : puff pastry, cold ; 150 g = 0.75 cup : sugar ; 80 ml = 0.333 cup : water ; 1 : cinnamon stick ; 1 : strip of lemon peel ; 25 g = 3 tbsp : plain flour ; 300 ml = 1.25 cups : whole milk ; 5 : egg yolks ; 1 tsp : vanilla ; 1 tsp : ground cinnamon
Boil the sugar, water, cinnamon stick and lemon peel for 3 minutes. @3
Whisk the flour into a splash of the milk. Heat the rest of the milk, then whisk the two together over medium heat until thick.
Off the heat, whisk in the syrup, then the yolks and vanilla. Strain it.
Roll the pastry up tightly, like a rug. #roll
Cut the roll into 12 rounds and set one in each cup of a muffin tin.
Dip your thumbs in water and press the pastry up the sides, thin at the bottom. #cutter
Heat the oven to 475°F / 245°C. Fill each cup three quarters full.
Bake 15 to 18 minutes, until the pastry is crisp and the tops have dark spots. @16
When they’re cool enough to hold, sprinkle with cinnamon. #decorate

## bibingka | Bibingka, coconut rice cake | Philippines | Philippines | cakes | breakfast, dessert, holiday | cake | 8 | slices | 50 min | 1 | festive | Milk, egg, coconut
Soft, buttery and a little smoky from the banana leaf. Eat it warm.
h: In the Philippines, bibingka stands wait outside church after Simbang Gabi, the nine early masses before Christmas.
i: 160 g = 1 cup : rice flour ; 2 tsp : baking powder ; 0.25 tsp : salt ; 3 : eggs ; 100 g = 0.5 cup : sugar ; 240 ml = 1 cup : coconut milk ; 55 g = 0.25 cup : butter, melted, plus extra to brush ; 50 g = 0.5 cup : grated cheddar or Edam ; 40 g = 0.5 cup : grated coconut ; 1 : banana leaf, or parchment paper
Heat the oven to 375°F / 190°C. Line a 9 inch (23 cm) round pan with banana leaf or parchment.
Stir the rice flour, baking powder and salt together. #stir
Crack the eggs into another bowl and whisk them with the sugar. #egg
Whisk in the coconut milk and melted butter, then the flour mix.
Pour it into the pan and scatter half the cheese on top.
Bake 28 to 32 minutes, until a skewer comes out clean. @30
Brush with butter while it’s hot.
Sprinkle on the coconut and the rest of the cheese. #decorate

## hamantaschen | Jam hamantaschen | Jewish kitchens everywhere | Around the world | cookies | dessert, holiday, kids | jam | 24 | cookies | 1 hr, plus chilling | 2 | festive | Wheat, milk, egg
Three-cornered cookies with jam in the middle. Pinch hard. They like to pop open.
h: Families bake these for Purim, a spring holiday of costumes and noise. The shape is often said to be the hat, or the ears, of Haman, the villain of the story.
i: 115 g = 0.5 cup : soft butter ; 100 g = 0.5 cup : sugar ; 1 : egg ; 2 tbsp : orange juice ; 1 tsp : vanilla ; 280 g = 2.25 cups : plain flour ; 1 tsp : baking powder ; 0.25 tsp : salt ; 160 g = 0.5 cup : thick jam
Mash the butter and sugar together until creamy. #mash
Crack in the egg. Stir in the juice and vanilla. #egg
Stir in the flour, baking powder and salt until you have a soft dough. #stir
Wrap it up and chill for 1 hour. @60
Roll the dough out as thick as two stacked coins. #roll
Press out circles with a round cookie cutter, about 3 inches (8 cm) wide. #cutter
Put half a teaspoon of jam in the middle of each one. No more, or it leaks. #measure
Fold up three sides and pinch the corners tight. #fold
Heat the oven to 350°F / 175°C. Bake 13 to 15 minutes, until the corners turn gold. @14
Cool them completely. Hot jam sticks and burns.

## sweet-potato-pudding | Jamaican sweet potato pudding | Jamaica | Jamaica | cakes | dessert, holiday, potluck | cake | 12 | slices | 1 hr 50 | 2 | festive | Wheat, milk, coconut
Dense, spiced and sticky on top. Jamaicans say it has hell on top, hell on the bottom and hallelujah in the middle.
h: The old saying comes from cooking it in an iron pot with hot coals below and more on the lid.
i: 900 g = 2 lb : sweet potatoes, peeled and grated ; 400 ml = 1.667 cups : coconut milk ; 200 g = 1 cup : brown sugar ; 125 g = 1 cup : plain flour ; 1 tsp : ground nutmeg ; 1 tsp : cinnamon ; 1 tsp : ground ginger ; 0.5 tsp : salt ; 2 tsp : vanilla ; 75 g = 0.5 cup : raisins ; 30 g = 2 tbsp : butter, melted
Heat the oven to 350°F / 175°C. Butter a 9 inch (23 cm) deep round pan.
Stir the flour, nutmeg, cinnamon, ginger and salt together. #stir
Stir the brown sugar and vanilla into the coconut milk until smooth. #stir
Mix everything together in a big bowl with the sweet potato, raisins and butter.
Pour it into the pan and smooth the top.
Bake 80 to 90 minutes, until the middle is firm. @85
Cool for at least 1 hour before slicing, so it can set. @60

## sholeh-zard | Sholeh zard, saffron rice pudding | Iran | Iran | sweets | dessert, holiday | bowl | 8 | bowls | 1 hr 30 | 1 | festive | Milk, tree nuts
Golden, rose-scented and finished with cinnamon patterns. A good one for steady hands.
h: Iranian families often make a huge pot to share with neighbors and people in need. Cooks write names or blessings on top in cinnamon.
i: 200 g = 1 cup : short-grain rice ; 1.9 l = 8 cups : water ; 300 g = 1.5 cups : sugar ; 0.5 tsp : saffron threads, ground ; 55 g = 0.25 cup : butter ; 60 ml = 0.25 cup : rose water ; 0.5 tsp : ground cardamom ; 30 g = 0.25 cup : slivered almonds ; 1 tbsp : cinnamon
Rinse the rice until the water looks clear. #produce
Simmer it in the water for 45 minutes, stirring now and then, until very soft. @45
Soak the saffron in 3 tablespoons of hot water.
Stir in the sugar, saffron and butter. Simmer 20 minutes more, until thick. @20
Add the rose water, cardamom and almonds. Cook 5 more minutes. @5
Pour into bowls and leave until completely cool.
Shake cinnamon through a paper stencil to make a pattern on top. #decorate

## churros | Churros with chocolate | Spain | Spain | sweets | dessert, breakfast, holiday | stick | 16 | churros | 40 min | 2 | festive | Wheat, milk, egg
Crisp ridges, cinnamon sugar and thick chocolate for dunking.
h: In Madrid, people finish New Year’s Eve with churros and hot chocolate as the sun comes up.
i: 240 ml = 1 cup : water ; 55 g = 0.25 cup : butter ; 1 tbsp : sugar ; 0.25 tsp : salt ; 125 g = 1 cup : plain flour ; 1 : egg ; 1 l = 4 cups : neutral oil, for frying ; 100 g = 0.5 cup : sugar, for rolling ; 1 tsp : cinnamon ; 170 g = 1 cup : dark chocolate, chopped ; 180 ml = 0.75 cup : cream
Stir the rolling sugar and cinnamon together on a big plate. #stir
Boil the water, butter, sugar and salt. Tip in the flour and beat until it makes a ball.
Cool for 5 minutes, then beat in the egg. @5
Spoon it into a piping bag with an open star tip. A star tip matters, because smooth churros can burst in the oil.
Heat the oil to 375°F / 190°C. Pipe in short lengths and fry 2 to 3 minutes on each side.
Drain for a minute, then roll them in the cinnamon sugar.
Heat the cream, pour it over the chocolate and stir until smooth.

## pistachio-kataifi-bark | Crunchy pistachio chocolate bark | Inspired by Dubai | Around the world | sweets | dessert | bark | 16 | pieces | 35 min, plus chilling | 1 | modern | Milk, wheat, tree nuts, sesame. Check the chocolate for soy
The viral chocolate bar, without the mold or the price.
h: A Dubai chocolate shop created a pistachio and kataifi bar in the early 2020s, and videos of it cracking open went around the world.
i: 100 g = 3.5 oz : kataifi, shredded phyllo dough ; 30 g = 2 tbsp : butter ; 200 g = 0.75 cup : pistachio cream ; 1 tbsp : tahini ; 400 g = 14 oz : milk or dark chocolate, chopped ; 2 tbsp : pistachios, chopped ; 1 pinch : flaky salt
Pull the kataifi into short, fluffy threads. #tear
Toast it in the butter, stirring, until deep golden and crisp, about 8 minutes. Cool completely. @8
Stir the pistachio cream and tahini into the crisp kataifi. #stir
Melt the chocolate. Spread half of it on a lined tray and chill for 10 minutes. @10
Spread the pistachio filling over the set chocolate. #spread
Pour the rest of the melted chocolate over the top.
Scatter on the pistachios and salt. #decorate
Chill for 1 hour, then snap it into pieces. @60

## ube-crinkles | Ube crinkle cookies | Philippines | Philippines | cookies | dessert, holiday, kids | purple | 24 | cookies | 40 min, plus chilling | 1 | modern | Wheat, milk, egg
Bright purple inside, snowy outside. No food coloring needed if your ube is bold.
h: Ube is a purple yam, and Filipino cooks have made it into sweet jam for generations. These cookies are a newer way to use it.
i: 85 g = 6 tbsp : soft butter ; 150 g = 0.75 cup : sugar ; 1 : egg ; 120 g = 0.5 cup : ube halaya, purple yam jam ; 2 tsp : ube extract ; 190 g = 1.5 cups : plain flour ; 1.5 tsp : baking powder ; 0.25 tsp : salt ; 60 g = 0.5 cup : powdered sugar, for rolling
Mash the butter and sugar together until fluffy. #mash
Crack in the egg. Stir in the ube jam and extract. Watch it turn purple! #egg
Stir in the flour, baking powder and salt. #stir
Chill the dough for 1 hour. @60
Roll it into balls the size of a walnut. #balls
Roll each ball in powdered sugar until you can’t see any purple. #decorate
Heat the oven to 350°F / 175°C. Bake 11 to 12 minutes, until the tops crack. @11

## miso-cookies | Brown butter miso chocolate chip cookies | United States | United States | cookies | dessert, kids | chip | 20 | cookies | 45 min, plus chilling | 2 | modern | Wheat, milk, egg, soy
Salty, toasty and a little mysterious. Nobody guesses the secret.
i: 170 g = 0.75 cup : butter ; 2 tbsp : white miso ; 200 g = 1 cup : brown sugar ; 1 : egg ; 1 : egg yolk ; 2 tsp : vanilla ; 220 g = 1.75 cups : plain flour ; 0.5 tsp : baking soda ; 170 g = 1 cup : chocolate chips
Cook the butter over medium heat until it smells nutty and turns golden brown. Pour it into a bowl and cool for 15 minutes. @15
Stir the miso and brown sugar in until smooth. #stir
Beat in the egg, yolk and vanilla. #egg
Stir in the flour, baking soda and chocolate chips. #stir
Chill for 1 hour. @60
Roll into 20 balls and space them out on lined trays. #balls
Heat the oven to 350°F / 175°C. Bake 10 to 12 minutes. Take them out while the middles look soft. @11

## strawberry-mochi | Strawberry mochi | Japan | Japan | sweets | dessert, holiday | berry | 8 | mochi | 50 min | 2 | modern | None of the main allergens. Check the bean paste
A whole strawberry, a hug of sweet bean paste and a soft, stretchy coat.
h: Mochi is an old New Year food in Japan. Tucking a fresh strawberry inside is new. Several shops claim the idea, all from the 1980s.
i: 8 : small strawberries, hulled and dried ; 160 g = 0.5 cup : sweet red bean paste ; 120 g = 1 cup : glutinous rice flour ; 50 g = 0.25 cup : sugar ; 180 ml = 0.75 cup : water ; 60 g = 0.5 cup : cornstarch, for dusting
Wrap each strawberry in a thin layer of bean paste, with the tip showing. #balls
Mix the rice flour, sugar and water in a big bowl until smooth. #stir
Cover and microwave for 1 minute. Stir, then do it twice more, until it’s stretchy and shiny.
Tip it onto plenty of cornstarch and cool for 5 minutes. @5
Dust your hands and cut the dough into 8.
Flatten a piece, set a strawberry on it and pinch the dough closed underneath. #fold
Eat them the same day. Mochi is very chewy and can be a choking risk, so cut it into tiny bites for young children and older relatives, and sit down to eat.

## pimento-cheese | Southern pimento cheese | United States | United States | apps | appetizers, potluck, lunch | dip | 8 | servings | 15 min | 1 | | Milk, egg
Sharp cheddar, sweet peppers and a stack of crackers. It’s gone before kickoff.
h: It began up north around 1900 with cream cheese and canned peppers, then the South adopted it and never gave it back.
i: 225 g = 2 cups : sharp cheddar, grated ; 115 g = 4 oz : cream cheese, soft ; 60 g = 0.25 cup : mayonnaise ; 115 g = 4 oz : pimentos or roasted red peppers, chopped ; 0.25 tsp : garlic powder ; 0.25 tsp : cayenne, if you like it ; 1 : pack of crackers
Grate the cheddar yourself. Bagged cheese stays dry.
Mash the cream cheese and mayonnaise together until smooth. #mash
Stir in the cheddar, peppers, garlic powder and cayenne. #stir
Taste it and add a pinch of salt if it needs one. #measure
Spread some on crackers and set out the rest in a bowl. #spread

## cowboy-caviar | Cowboy caviar | United States | United States | apps | appetizers, potluck, lunch | salsa | 10 | servings | 20 min | 1 | | None of the main allergens
Beans, corn and avocado in a bright lime dressing. Bring chips. Bring extra chips.
h: Helen Corbitt, who ran the kitchens at Neiman Marcus in Dallas, made the first version around 1940 with black-eyed peas.
i: 425 g = 15 oz : black-eyed peas, rinsed ; 425 g = 15 oz : black beans, rinsed ; 250 g = 1.5 cups : sweet corn ; 1 : red bell pepper, diced ; 3 : tomatoes, diced ; 0.5 : small red onion, diced ; 2 : avocados, diced ; 80 ml = 0.333 cup : olive oil ; 60 ml = 0.25 cup : lime juice ; 1 tsp : cumin ; 1 tsp : salt ; 15 g = 0.5 cup : cilantro leaves
Rinse the beans and corn in a strainer under cool water. #produce
Dice the pepper, tomatoes, onion and avocados.
Squeeze the limes. #citrus
Whisk the oil, lime juice, cumin and salt together. #stir
Tear up the cilantro. #tear
Stir everything together gently in your biggest bowl, avocado last. #stir

## mini-crab-cakes | Mini Maryland crab cakes | United States | United States | apps | appetizers, holiday | patty | 16 | little cakes | 45 min | 2 | | Shellfish, egg, wheat, milk, fish
Mostly crab, barely holding together. That’s how you know they’re good.
i: 1 : egg ; 60 g = 0.25 cup : mayonnaise ; 1 tbsp : Dijon mustard ; 2 tsp : Worcestershire sauce ; 1.5 tsp : Old Bay seasoning ; 50 g = 0.5 cup : saltine crackers, crushed ; 2 tbsp : parsley, chopped ; 450 g = 1 lb : cooked lump crab meat, picked over ; 30 g = 2 tbsp : melted butter ; 1 : lemon, in wedges
Crush the crackers in a zip bag with a rolling pin. #roll
Beat the egg with the mayonnaise, mustard, Worcestershire sauce and Old Bay. #egg
Fold in the crumbs and parsley, then the crab, as gently as you can.
Shape into 16 small cakes and chill for 20 minutes. @20
Heat the oven to 425°F / 220°C. Brush a tray and the cakes with the butter.
Bake 12 to 14 minutes, turning once, until golden and hot through. @13
Serve with the lemon.

## hot-cauliflower | Nashville hot cauliflower bites | United States | United States | apps | appetizers, dinner | bites | 4 | people | 45 min | 2 | modern | Wheat, milk
All the swagger of Nashville hot chicken, and it happens to be a vegetable.
h: Nashville hot chicken is usually traced to the Prince family, whose restaurant grew out of one very spicy breakfast in the 1930s.
i: 1 : head of cauliflower, in florets ; 95 g = 0.75 cup : plain flour ; 180 ml = 0.75 cup : buttermilk ; 1 tsp : garlic powder ; 1 tsp : salt ; 100 g = 1.5 cups : panko breadcrumbs ; 60 g = 4 tbsp : butter ; 1 tbsp : cayenne, or less ; 1 tbsp : brown sugar ; 1 tsp : paprika ; 12 : pickle slices
Heat the oven to 425°F / 220°C. Line a tray.
Pull the cauliflower into bite-size pieces. #tear
Whisk the flour, buttermilk, garlic powder and salt into a batter. #stir
Dip each piece in the batter, then roll it in the panko. #decorate
Bake for 25 minutes, turning once, until crisp. @25
Melt the butter with the cayenne, brown sugar and paprika. Keep a few pieces plain for anyone who doesn’t like heat.
Toss the bites in the spicy butter and pile them up with pickles.

## pigs-in-blankets | Everything pigs in blankets | United States | United States | apps | appetizers, potluck, holiday, kids | wrap | 32 | bites | 35 min | 1 | | Wheat, milk, egg, sesame, mustard
The plate everyone hovers around and nobody admits to finishing.
i: 340 g = 12 oz : puff pastry, cold ; 32 : cocktail sausages, fully cooked ; 1 : egg ; 2 tbsp : everything bagel seasoning ; 120 g = 0.5 cup : mustard ; 2 tbsp : honey
Heat the oven to 400°F / 200°C. Line a tray.
Cut the pastry into 32 long triangles.
Pat the sausages dry and wrap each one in pastry.
Beat the egg and brush it over the tops.
Sprinkle on the bagel seasoning. #decorate
Bake 18 to 20 minutes, until puffed and golden. @19
Stir the mustard and honey together for dipping. #stir
Cut the bites in half lengthwise for children under 5.

## air-fryer-pickles | Air fryer pickle chips | United States | United States | apps | appetizers | bites | 4 | people | 25 min | 1 | modern | Wheat, egg, milk
Fried pickles without a pot of oil. The crunch is real.
h: Fried pickles are usually credited to a drive-in in Atkins, Arkansas, in the early 1960s.
i: 300 g = 2 cups : dill pickle chips ; 30 g = 0.25 cup : plain flour ; 1 : egg ; 75 g = 1.25 cups : panko breadcrumbs ; 25 g = 0.25 cup : grated Parmesan ; 1 tsp : paprika ; 120 g = 0.5 cup : ranch dressing
Pat the pickles very dry with paper towels. #wipe
Set out three bowls: flour in one, the beaten egg in one, and panko, Parmesan and paprika in one. #measure
Dip each pickle in flour, then egg, then crumbs. Use one hand for wet and one for dry. #decorate
Heat the air fryer to 400°F / 200°C. Air fry in one layer for 8 to 10 minutes, turning once. @9
Eat right away, with ranch.

## guacamole | Guacamole | Mexico | Mexico | apps | appetizers, potluck, kids | dip | 6 | people | 10 min | 1 | | None of the main allergens
Ripe avocados, lime and salt. Everything else is an opinion.
h: The Aztecs were already mashing avocados. The name comes from Nahuatl words for avocado and sauce.
i: 3 : ripe avocados ; 1 : lime ; 0.5 tsp : salt ; 0.25 : small white onion, finely chopped ; 1 : jalapeño, seeded and chopped ; 1 : tomato, seeded and chopped ; 15 g = 0.5 cup : cilantro leaves
Halve the avocados and take out the pits.
Scoop the avocado into a bowl with a spoon. #measure
Squeeze in the lime and add the salt. #citrus
Mash with a fork until it’s as chunky as you like. #mash
Tear up the cilantro. #tear
Stir in the onion, tomato and cilantro, and as much jalapeño as you can handle. #stir

## muhammara | Muhammara, red pepper walnut dip | Lebanon and Syria | Lebanon | apps | appetizers, potluck | dip | 8 | servings | 15 min | 1 | | Tree nuts, wheat
Smoky, sweet, tangy and a little hot. Hummus has competition.
h: This dip comes from Aleppo, in Syria, a city famous for its peppers. It’s loved in Lebanon and Türkiye too.
i: 340 g = 12 oz : roasted red peppers, drained ; 100 g = 1 cup : walnuts, toasted ; 40 g = 0.5 cup : breadcrumbs ; 2 tbsp : pomegranate molasses ; 1 : garlic clove ; 1 tsp : cumin ; 1 tsp : Aleppo pepper or mild chili flakes ; 0.5 tsp : salt ; 60 ml = 0.25 cup : olive oil
Measure the breadcrumbs, cumin, chili flakes and salt into a small bowl. #measure
Blend everything except the oil until it’s mostly smooth.
With the motor running, pour in the oil.
Swirl it onto a plate with the back of a spoon. #spread
Top with a few walnuts and a drizzle of oil. #decorate

## pao-de-queijo | Pão de queijo, Brazilian cheese bread | Brazil | Brazil | apps | appetizers, breakfast, kids | puff | 24 | puffs | 40 min | 1 | | Milk, egg
Crisp outside, stretchy inside and naturally made without wheat.
h: Cooks in Minas Gerais made these from cassava starch, because wheat was hard to come by. Cheese joined in later.
i: 240 ml = 1 cup : whole milk ; 80 ml = 0.333 cup : neutral oil ; 1 tsp : salt ; 250 g = 2 cups : tapioca flour ; 2 : eggs ; 150 g = 1.5 cups : grated Parmesan or a mix of hard cheeses
Heat the oven to 400°F / 200°C. Line a tray.
Measure the tapioca flour into a big bowl. #measure
Boil the milk, oil and salt, pour it over the flour and stir until lumpy. Cool for 10 minutes. @10
Crack the eggs into a cup and beat them. #egg
Work in the egg and cheese until you have a sticky dough. #stir
With wet hands, roll it into balls the size of a walnut. #balls
Bake 18 to 20 minutes, until puffed and golden. Eat them warm. @19

## summer-rolls | Vietnamese summer rolls | Vietnam | Vietnam | apps | appetizers, lunch, kids | wrap | 12 | rolls | 40 min | 1 | | Shellfish, peanuts, soy
Fresh, cool and see-through. The rolling is half the fun, and the ugly ones taste the same.
i: 12 : rice paper wrappers ; 24 : cooked shrimp, peeled and halved ; 115 g = 4 oz : thin rice noodles, cooked and cooled ; 1 : head of soft lettuce ; 1 : cucumber, in thin sticks ; 1 : carrot, in thin sticks ; 30 g = 1 cup : mint and cilantro leaves ; 125 g = 0.5 cup : peanut butter ; 3 tbsp : hoisin sauce ; 1 : lime ; 60 ml = 0.25 cup : warm water
Wash and dry the lettuce and herbs. #produce
Tear the lettuce into pieces the size of your hand. #tear
Squeeze the lime. Stir the juice with the peanut butter, hoisin and warm water until smooth. #citrus
Dip a rice paper in cool water for 5 seconds and lay it flat. #measure
Line up lettuce, noodles, vegetables and herbs near the bottom, with two shrimp halves above.
Fold the bottom up, fold in the sides and roll it up snugly. #fold
Serve right away with the peanut sauce. For a peanut allergy, use sunflower seed butter.

## chicken-satay | Chicken satay | Indonesia | Indonesia | apps | appetizers, dinner | stick | 16 | skewers | 40 min, plus marinating | 2 | | Peanuts, soy
Charred, turmeric-gold and made for dipping.
h: Satay was born on the streets of Java and spread across Southeast Asia, picking up a new sauce at every stop.
i: 700 g = 1.5 lb : boneless chicken thighs, in strips ; 120 ml = 0.5 cup : coconut milk ; 1 tbsp : brown sugar ; 2 tsp : ground turmeric ; 1 tsp : ground coriander ; 2 tbsp : soy sauce ; 125 g = 0.5 cup : peanut butter ; 120 ml = 0.5 cup : coconut milk, for the sauce ; 1 tbsp : lime juice ; 1 tsp : chili paste ; 16 : wooden skewers, soaked in water
Mix the first ½ cup of coconut milk with the brown sugar, turmeric, coriander and 1 tablespoon of the soy sauce. #stir
Add the chicken and chill for 1 hour, or overnight. @60
Warm the peanut butter, the rest of the coconut milk and soy sauce, the lime juice and the chili paste until smooth.
Thread the chicken onto the skewers. Throw away the marinade.
Grill or broil over high heat for 3 to 4 minutes a side, until 165°F / 74°C in the thickest part.
Set out cucumber, lime and the sauce for dipping. #table

## gougeres | Gougères, French cheese puffs | France | France | apps | appetizers, holiday, potluck | puff | 30 | puffs | 50 min | 2 | | Wheat, milk, egg
Airy little cheese clouds that look much harder than they are.
h: In Burgundy, these come out with a glass of wine in cellars and at parties. The dough is the same one used for cream puffs.
i: 240 ml = 1 cup : water ; 115 g = 0.5 cup : butter ; 0.5 tsp : salt ; 125 g = 1 cup : plain flour ; 4 : eggs ; 115 g = 1 cup : Gruyère, grated ; 1 tsp : Dijon mustard ; 1 pinch : black pepper
Heat the oven to 400°F / 200°C. Line two trays.
Crack the eggs into separate cups, one at a time. #egg
Boil the water, butter and salt. Tip in the flour and beat over the heat for 2 minutes, until it’s a smooth ball. @2
Cool for 5 minutes, then beat in the eggs one by one. @5
Stir in the cheese, mustard and pepper.
Drop heaped teaspoons onto the trays. Two spoons make it easy. #measure
Bake 22 to 25 minutes, until puffed and deep gold. Don’t open the door early, or they sink. @24

## bruschetta | Tomato bruschetta | Italy | Italy | apps | appetizers, lunch | toast | 8 | toasts | 20 min | 1 | | Wheat
Summer on toast. Say it “broo-SKET-ta.”
h: The name comes from a Roman word for roasting over coals. It started as a way to taste new olive oil on toasted bread.
i: 4 : ripe tomatoes, diced ; 0.5 tsp : salt ; 3 tbsp : olive oil ; 1 tsp : red wine vinegar ; 10 : basil leaves ; 8 : slices of rustic bread ; 1 : garlic clove, cut in half
Toss the tomatoes with the salt and rest for 10 minutes. Pour off the liquid. #stir @10
Tear the basil into the tomatoes. #tear
Stir in the oil and vinegar. #stir
Grill or toast the bread until the edges char.
Rub the hot toast with the cut side of the garlic.
Pile the tomatoes on just before you eat. #decorate

## onigiri | Onigiri, Japanese rice balls | Japan | Japan | apps | appetizers, lunch, kids | tri | 8 | rice balls | 45 min | 1 | | Fish, soy, egg
Lunch you can hold in one hand. Make faces on them if you like.
h: People in Japan have carried rice balls on journeys for more than a thousand years. Today every corner shop sells them.
i: 300 g = 1.5 cups : sushi rice ; 400 ml = 1.667 cups : water ; 140 g = 5 oz : canned tuna, drained ; 2 tbsp : mayonnaise ; 1 tsp : soy sauce ; 1 tsp : salt ; 2 : sheets of nori, cut into strips ; 1 tbsp : sesame seeds, if you like
Rinse the rice until the water looks clear. #produce
Simmer the rice in the water, covered, for 15 minutes, then rest for 10. @25
Mix the tuna, mayonnaise and soy sauce together. #stir
Cool the rice until it’s only just warm to touch.
Wet your hands and rub on a pinch of salt, so nothing sticks. #wash
Scoop up a handful of rice, poke a dent, add a spoonful of filling and close it up. #balls
Press it into a triangle with cupped hands. #balls
Wrap a strip of nori around the bottom. #fold
Eat within 4 hours, or keep them in the fridge and finish them the same day.

## tteokbokki | Tteokbokki, spicy rice cakes | South Korea | South Korea | apps | appetizers, dinner | curry | 4 | people | 30 min | 1 | modern | Soy, wheat, fish, egg
Chewy, saucy and sweet-hot. Seoul’s favorite street snack.
h: Royal kitchens made rice cakes with soy sauce. The fiery red version is a Seoul street food from the 1950s.
i: 450 g = 1 lb : cylinder rice cakes (garaetteok) ; 600 ml = 2.5 cups : anchovy or vegetable stock ; 3 tbsp : gochujang ; 1 tbsp : soy sauce ; 1.5 tbsp : sugar ; 1 : garlic clove, crushed ; 150 g = 5.3 oz : fish cakes, sliced ; 2 : green onions, sliced ; 2 : hard-boiled eggs ; 50 g = 0.5 cup : mozzarella, if you like
Soak the rice cakes in warm water for 10 minutes if they’re hard. @10
Mix the gochujang, soy sauce, sugar and garlic into a paste. #stir
Boil the stock and whisk in the paste.
Add the rice cakes and fish cakes. Simmer 10 to 12 minutes, stirring, until thick and glossy. @11
Add the green onions and eggs, and melt the mozzarella on top.
They’re very chewy, so cut them small for young children.

## esquites | Esquites, Mexican street corn cups | Mexico | Mexico | apps | appetizers, lunch, potluck | cup | 6 | cups | 20 min | 1 | modern | Milk, egg
Everything good about corn on the cob, eaten with a spoon.
i: 600 g = 4 cups : sweet corn, fresh or frozen ; 30 g = 2 tbsp : butter ; 60 g = 0.25 cup : mayonnaise ; 60 g = 0.25 cup : Mexican crema or sour cream ; 75 g = 0.667 cup : cotija or feta, crumbled ; 1 : lime ; 1 tsp : chili powder ; 15 g = 0.5 cup : cilantro leaves
Cook the corn in the butter over high heat for 8 minutes, until some of it chars. @8
Crumble the cheese with your fingers. #tear
Stir the mayonnaise and crema together. #stir
Squeeze the lime. #citrus
Mix the warm corn with the sauce, lime juice and half the cheese.
Spoon it into cups. Top with the rest of the cheese, chili powder and torn cilantro.

## chickpea-chaat | Chickpea chaat | India | India | apps | appetizers, lunch, potluck | salsa | 4 | bowls | 20 min | 1 | | Milk, wheat
Crunchy, cool, tangy and sweet in the same bite. That’s the point of chaat.
h: Chaat is a whole family of Indian street snacks. The word is linked to licking, as in your fingers.
i: 425 g = 15 oz : chickpeas, rinsed ; 1 : large cooked potato, cooled and diced ; 0.5 : red onion, finely chopped ; 1 : tomato, diced ; 1 tsp : chaat masala ; 240 g = 1 cup : plain yogurt ; 4 tbsp : tamarind chutney ; 2 tbsp : green chutney ; 40 g = 1 cup : thin sev or crushed puri ; 15 g = 0.5 cup : cilantro leaves
Rinse the chickpeas under cool water. #produce
Stir the chickpeas, potato, onion, tomato and chaat masala together. #stir
Stir the yogurt until it’s smooth and pourable. #stir
Spoon the mix into bowls and drizzle on the yogurt and both chutneys. #decorate
Top with sev and torn cilantro, and eat before the crunch goes. #tear

## hot-honey-ricotta-toasts | Whipped ricotta toasts with hot honey | United States | United States | apps | appetizers, breakfast, lunch | toast | 12 | toasts | 20 min | 1 | modern | Milk, wheat, tree nuts
Restaurant food in 20 minutes, for the price of a tub of ricotta.
i: 250 g = 1 cup : whole milk ricotta ; 2 tbsp : cream ; 0.25 tsp : salt ; 1 : baguette, sliced ; 2 tbsp : olive oil ; 85 g = 0.25 cup : honey ; 0.5 tsp : chili flakes ; 1 tsp : cider vinegar ; 2 : peaches or pears, thinly sliced ; 30 g = 0.25 cup : pistachios, chopped
Whip the ricotta, cream and salt with a whisk until fluffy. #stir
Warm the honey with the chili flakes for 2 minutes, then stir in the vinegar.
Brush the bread with oil and toast it.
Once the toasts are cool, spread on the ricotta. #spread
Top with fruit and pistachios, then a drizzle of honey. #decorate
Leave the honey off for babies under 1.

## crispy-rice-salmon | Crispy rice with spicy salmon | Japan and Los Angeles | Japan, United States | apps | appetizers, dinner | sushi | 16 | bites | 45 min, plus chilling | 2 | modern | Fish, soy, egg, sesame
The dish on every trendy menu, made with cooked salmon so everybody can have some.
i: 300 g = 1.5 cups : sushi rice, cooked ; 2 tbsp : rice vinegar ; 1 tsp : sugar ; 200 g = 7 oz : cooked salmon, flaked, or canned salmon, drained ; 3 tbsp : mayonnaise ; 1 tbsp : sriracha ; 1 tsp : soy sauce ; 3 tbsp : neutral oil ; 1 : avocado, sliced ; 1 tsp : sesame seeds
Stir the vinegar and sugar into the warm rice. Press it firmly into a lined 8 inch (20 cm) square pan.
Chill for 1 hour, until it holds together. @60
Mix the mayonnaise, sriracha and soy sauce together. #stir
Fold in the salmon.
Cut the rice into 16 blocks. Fry in the oil for 3 to 4 minutes a side, until golden.
Top each one with avocado, salmon and sesame seeds.

## smashed-cucumbers | Smashed cucumbers with chili crisp | China | China | apps | appetizers, lunch | salad | 4 | people | 20 min | 1 | modern | Soy, wheat, sesame. Check the chili crisp for peanuts
Cold, crunchy and garlicky. Hitting the cucumbers is the best part.
h: Pai huang gua, or smashed cucumber, is a cold dish from northern China. Cracks hold more sauce than clean slices do.
i: 3 : small cucumbers ; 0.75 tsp : salt ; 1 tbsp : soy sauce ; 1 tbsp : rice vinegar ; 1 tsp : sugar ; 1 : garlic clove, finely grated ; 1 tsp : toasted sesame oil ; 1 tbsp : chili crisp, or less ; 1 tsp : sesame seeds
Wash the cucumbers and trim the ends.
Put them in a zip bag and smash them with a rolling pin until they crack. #roll
Pull them into bite-size pieces. #tear
Toss with the salt and leave for 10 minutes. Pour off the water. #stir @10
Mix the soy sauce, vinegar, sugar, garlic and sesame oil together. #stir
Toss with the cucumbers and top with chili crisp and sesame seeds. #decorate

## gochujang-noodles | Gochujang butter noodles | South Korea and beyond | South Korea | mains | dinner, lunch | nood | 4 | bowls | 20 min | 1 | modern | Wheat, milk, soy. Check your noodles for egg
Spicy, buttery and on the table before you’ve finished deciding.
i: 400 g = 14 oz : spaghetti or ramen noodles ; 85 g = 6 tbsp : butter ; 6 : garlic cloves, sliced ; 3 tbsp : gochujang ; 2 tbsp : honey ; 1 tbsp : soy sauce ; 2 tbsp : rice vinegar ; 3 : green onions, sliced ; 1 tbsp : sesame seeds
Mix the gochujang, honey, soy sauce and vinegar together. #stir
Boil the noodles until just tender. Save a cup of the water.
Soften the garlic in half the butter over medium-low heat for 3 minutes. @3
Add the sauce and bubble for 2 minutes. @2
Toss in the noodles, the rest of the butter and enough noodle water to make it glossy.
Top with green onions and sesame seeds.

## smash-tacos | Smash burger tacos | United States and Mexico | United States | wraps | dinner, lunch | taco | 8 | tacos | 25 min | 1 | modern | Wheat, milk, egg, mustard
A cheeseburger and a taco met online, and nobody was sorry.
i: 450 g = 1 lb : ground beef ; 8 : small flour tortillas ; 1 tsp : salt ; 0.5 tsp : black pepper ; 8 : slices of American or cheddar cheese ; 80 g = 0.333 cup : mayonnaise ; 1 tbsp : ketchup ; 1 tbsp : pickle relish ; 1 tsp : mustard ; 100 g = 2 cups : lettuce ; 16 : pickle slices
Stir the mayonnaise, ketchup, relish and mustard together. #stir
Tear up the lettuce. #tear
Press 2 ounces (55 g) of beef thinly over each tortilla, right to the edges. Season it.
Heat a dry pan until very hot. Cook the tacos beef side down for 3 minutes, pressing hard. @3
Flip, add the cheese and cook 1 to 2 minutes more, until the beef is 160°F / 71°C.
Top with lettuce, pickles and sauce, then fold.

## marry-me-chicken | Marry me chicken | United States | United States | dinners | dinner | curry | 4 | people | 40 min | 1 | modern | Milk
Creamy sun-dried tomato chicken with a big reputation. We can’t promise a ring.
i: 700 g = 1.5 lb : boneless chicken breasts, in thin cutlets ; 1 tsp : salt ; 2 tbsp : olive oil ; 3 : garlic cloves, chopped ; 180 ml = 0.75 cup : chicken stock ; 180 ml = 0.75 cup : heavy cream ; 50 g = 0.5 cup : grated Parmesan ; 75 g = 0.5 cup : sun-dried tomatoes, sliced ; 0.5 tsp : chili flakes ; 1 tsp : dried oregano ; 10 : basil leaves
Season the chicken with the salt.
Brown it in the oil over medium-high heat, 4 to 5 minutes a side. Lift it out.
Cook the garlic for 30 seconds. Add the stock and scrape up the brown bits.
Stir in the cream, Parmesan, tomatoes, chili flakes and oregano. Simmer for 3 minutes. @3
Return the chicken and simmer until it reaches 165°F / 74°C, about 5 minutes. @5
Tear the basil leaves for the top. #tear
Serve with bread, pasta or rice.

## miso-salmon-bowls | Miso salmon rice bowls | Japan | Japan | dinners | dinner, lunch | sushi | 4 | bowls | 35 min | 1 | modern | Fish, soy, sesame
Sticky salmon, cool cucumber and warm rice. A takeout bowl that isn’t takeout.
i: 3 tbsp : white miso ; 2 tbsp : maple syrup ; 1 tbsp : soy sauce ; 1 tbsp : rice vinegar ; 600 g = 1.3 lb : salmon fillet, in cubes ; 800 g = 4 cups : warm cooked rice ; 1 : cucumber, thinly sliced ; 150 g = 1 cup : shelled edamame, cooked ; 1 : avocado, sliced ; 1 tbsp : sesame seeds
Heat the oven to 425°F / 220°C. Line a tray.
Mix the miso, maple syrup, soy sauce and vinegar together. #stir
Toss the salmon in half the sauce and spread it on the tray.
Bake 10 to 12 minutes, until it flakes and reaches 145°F / 63°C. @11
Pile rice in bowls. Add the salmon, cucumber, edamame and avocado.
Drizzle on the rest of the sauce, the half that never touched the raw fish, and add the sesame seeds.

## chickpea-shawarma-bowls | Crispy chickpea shawarma bowls | Lebanon and beyond | Lebanon | dinners | dinner, lunch | salsa | 4 | bowls | 40 min | 1 | modern | Wheat, sesame
Big shawarma flavor from two cans of chickpeas.
i: 850 g = 30 oz : canned chickpeas, rinsed ; 3 tbsp : olive oil ; 2 tsp : cumin ; 2 tsp : paprika ; 1 tsp : ground coriander ; 0.5 tsp : cinnamon ; 1 tsp : salt ; 90 g = 0.333 cup : tahini ; 1 : lemon ; 80 ml = 0.333 cup : cold water ; 1 : small head of romaine ; 250 g = 2 cups : cherry tomatoes, halved ; 4 : pitas
Heat the oven to 425°F / 220°C.
Pat the chickpeas very dry with a towel. #wipe
Toss them with the oil, spices and salt. #stir
Roast for 25 to 30 minutes, shaking once, until crisp. @28
Squeeze the lemon. #citrus
Stir the tahini, lemon juice and cold water until smooth and pale. #stir
Tear the lettuce into bowls. #tear
Add the tomatoes, chickpeas, sauce and warm pita.

## baked-oats | Blended baked oats | United States | United States | eggs | breakfast, kids | cake | 2 | little cakes | 35 min | 1 | modern | Milk, egg. Oats can contain wheat
It’s cake. It’s oatmeal. It’s Tuesday morning.
i: 90 g = 1 cup : rolled oats ; 1 : ripe banana ; 1 : egg ; 120 ml = 0.5 cup : milk ; 1 tbsp : maple syrup ; 1 tsp : baking powder ; 0.5 tsp : cinnamon ; 45 g = 0.25 cup : chocolate chips or blueberries
Heat the oven to 350°F / 175°C. Butter two small baking dishes.
Peel the banana and mash it in a bowl. #mash
Measure the oats, baking powder and cinnamon. #measure
Crack the egg into a cup. #egg
Blend everything except the chocolate chips until smooth, then pour it into the dishes.
Sprinkle on the chocolate chips. #decorate
Bake 22 to 25 minutes, until the middle springs back. @24

## banana-sushi | Banana sushi | The KinCooks kids’ kitchen | Around the world | sweets | breakfast, dessert, kids | sushi | 2 | kids | 10 min | 1 | modern | Wheat, peanuts, or milk
Looks like sushi. Tastes like the best sandwich ever.
i: 2 : soft flour tortillas ; 2 : bananas ; 4 tbsp : peanut butter, sunflower seed butter or cream cheese ; 2 tbsp : crispy rice cereal ; 1 tbsp : sprinkles
Wash your hands and lay the tortillas flat on a clean table. #wash
Spread the peanut butter all the way to the edges. #spread
Sprinkle on the cereal. #decorate
Peel the bananas and lay one at the edge of each tortilla. #produce
Roll it up tightly, like a sleeping bag. #roll
Have your grown-up cut each roll into rounds.
Dip the ends in sprinkles and line them up on a plate. #decorate

## yogurt-bark | Rainbow yogurt bark | The KinCooks kids’ kitchen | Around the world | sweets | breakfast, dessert, kids | bark | 6 | kids | 15 min, plus freezing | 1 | modern | Milk
Paint with yogurt, decorate with fruit, then snap it like ice.
i: 480 g = 2 cups : thick Greek yogurt ; 2 tbsp : honey or maple syrup ; 1 tsp : vanilla ; 75 g = 0.5 cup : blueberries ; 75 g = 0.5 cup : strawberries, sliced ; 1 : kiwi, sliced ; 30 g = 0.25 cup : granola
Wash the berries in cool water and pat them dry. #produce
Have your grown-up slice the strawberries and kiwi.
Stir the yogurt, honey and vanilla together. #stir
Spread it over a tray lined with baking paper, as thick as your finger. #spread
Decorate it with the fruit and granola. Can you make a rainbow? #decorate
Freeze for at least 3 hours.
Snap it into pieces and eat it cold. Use maple syrup instead of honey for babies under 1. #tear

## energy-bites | No-bake energy bites | The KinCooks kids’ kitchen | Around the world | sweets | breakfast, dessert, kids | choc | 16 | bites | 20 min, plus chilling | 1 | modern | Peanuts, milk. Oats can contain wheat
One bowl, no oven, and you get to use your hands.
i: 90 g = 1 cup : rolled oats ; 125 g = 0.5 cup : peanut butter or sunflower seed butter ; 85 g = 0.25 cup : honey ; 45 g = 0.25 cup : mini chocolate chips ; 40 g = 0.5 cup : shredded coconut ; 1 tsp : vanilla
Measure everything into one big bowl. #measure
Stir until there are no dry oats left. It takes muscles! #stir
Chill it for 30 minutes, so it’s less sticky. @30
Dampen your hands and roll 16 small balls. #balls
Roll them in extra coconut if you like. #decorate
Keep them in the fridge for up to a week. Honey isn’t safe for babies under 1.

## pizza-faces | English muffin pizza faces | The KinCooks kids’ kitchen | United States | apps | lunch, dinner, appetizers, kids | face | 4 | kids | 25 min | 1 | modern | Wheat, milk
Everybody makes a self-portrait. Then everybody eats it.
i: 4 : English muffins, split ; 180 g = 0.75 cup : pizza sauce ; 170 g = 1.5 cups : shredded mozzarella ; 1 : bell pepper, in strips ; 12 : black olives, sliced ; 8 : cherry tomatoes, halved ; 8 : basil leaves
Heat the oven to 400°F / 200°C. Slice the pepper, olives and tomatoes.
Set the muffin halves on a tray. #table
Spread on the sauce. #spread
Cover it with a blanket of cheese. #decorate
Make a face: olive eyes, a tomato nose and a pepper smile. #decorate
Bake for 10 to 12 minutes, until the cheese bubbles. @11
Cool for 5 minutes, then add basil hair. @5

## fruit-rainbow | Fruit rainbow with cloud dip | The KinCooks kids’ kitchen | Around the world | sweets | dessert, breakfast, kids | rainbow | 6 | kids | 25 min | 1 | modern | Milk
Red to purple, with a fluffy cloud at each end.
i: 200 g = 1.5 cups : strawberries, sliced ; 2 : clementines ; 200 g = 1.5 cups : pineapple pieces ; 2 : kiwis, sliced ; 150 g = 1 cup : blueberries ; 150 g = 1 cup : purple grapes, cut into quarters lengthwise ; 240 g = 1 cup : vanilla yogurt ; 120 g = 0.5 cup : cream cheese, soft
Wash all the fruit. #produce
Have your grown-up slice the strawberries and kiwis and quarter the grapes.
Peel the clementines and pull them apart. #tear
Mash the cream cheese until it’s smooth, then stir in the yogurt. #mash
Make a rainbow on a big tray, one color at a time. #decorate
Spoon a cloud of dip at each end. #measure

## overnight-oats | Build-your-own overnight oats | The KinCooks kids’ kitchen | Around the world | eggs | breakfast, kids | cup | 1 | cup | 10 min, plus overnight | 1 | modern | Milk. Oats can contain wheat
Mix it tonight. Breakfast makes itself while you sleep.
i: 45 g = 0.5 cup : rolled oats ; 120 ml = 0.5 cup : milk ; 60 g = 0.25 cup : yogurt ; 1 tsp : maple syrup ; 1 tbsp : chia seeds, if you like ; 75 g = 0.5 cup : your favorite fruit
Measure the oats and chia seeds into a cup with a lid. #measure
Pour in the milk, yogurt and maple syrup. #measure
Stir from the bottom up. #stir
Put the lid on and leave it in the fridge overnight.
In the morning, stir it again and add your fruit. #decorate

## veggie-garden-cups | Veggie garden cups | The KinCooks kids’ kitchen | Around the world | apps | appetizers, lunch, kids | cup | 6 | cups | 20 min | 1 | modern | Sesame
Plant a garden in a cup. The hummus is the dirt.
i: 250 g = 1 cup : hummus ; 2 : carrots, in thin sticks ; 1 : cucumber, in sticks ; 1 : bell pepper, in strips ; 100 g = 1 cup : sugar snap peas ; 6 : small sprigs of parsley
Wash all the vegetables. #produce
Have your grown-up cut the carrots, cucumber and pepper into sticks.
Put a big spoonful of hummus in the bottom of each paper cup. #measure
Plant your vegetables standing up. #decorate
Add parsley for grass. #decorate
`;

/*
 * Which “versions around the world” go with each dish, when its name doesn’t say. An empty one means none.
 * The kinds are in DISH_KINDS, in 28-country-versions.js.
 */
const MORE_KIND = {
  'baklava': '',
  'tangyuan': 'sweetdumplings',
  'quick-stollen': 'sweetbread',
  'gulab-jamun': '',
  'sheer-khurma': '',
  'semolina-halva': '',
  'galette-des-rois': '',
  'pasteis-de-nata': 'custardtart',
  'sweet-potato-pudding': '',
  'pistachio-kataifi-bark': '',
  'strawberry-mochi': 'sweetdumplings',
  'cowboy-caviar': '',
  'mini-crab-cakes': '',
  'hot-cauliflower': '',
  'pigs-in-blankets': 'sausagerolls',
  'air-fryer-pickles': '',
  'pao-de-queijo': '',
  'gougeres': '',
  'bruschetta': '',
  'onigiri': '',
  'tteokbokki': '',
  'esquites': '',
  'chickpea-chaat': '',
  'hot-honey-ricotta-toasts': '',
  'crispy-rice-salmon': '',
  'smashed-cucumbers': 'salad',
  'marry-me-chicken': '',
  'chickpea-shawarma-bowls': '',
  'baked-oats': '',
  'banana-sushi': '',
  'yogurt-bark': '',
  'energy-bites': '',
  'pizza-faces': '',
  'fruit-rainbow': '',
  'overnight-oats': '',
  'veggie-garden-cups': ''
};

/* Reads the blocks above into the same shape as the recipes in 03-recipes.js. */
const MODERN = new Set();
for (const b of MORE_R.trim().split(/\n\s*\n/)) {
  const [head, d, ...rest] = b.trim().split('\n'),
    [id, t, w, cs, f, m, k, s, un, time, e, tags, al] = head.slice(3).split('|').map(x => x.trim()),
    list = x => x.split(',').map(y => y.trim()),
    h = rest.find(l => l.startsWith('h: ')),
    ing = rest.find(l => l.startsWith('i: ')).slice(3),
    amount = x => {
      const [, n, u] = x.trim().match(/^([\d.]+) ?(.*)$/);
      return [+n, u];
    };
  R.push({
    id,
    k,
    t,
    w,
    s: +s,
    un,
    time,
    al,
    d,
    f,
    m: list(m),
    cs: list(cs),
    e: +e,
    ...(h ? { h: h.slice(3) } : {}),
    ing: ing.split(' ; ').map(x => {
      const [a, name] = [x.slice(0, x.indexOf(' : ')), x.slice(x.indexOf(' : ') + 3)],
        [g, c] = a.split(' = ').map(amount);
      return i(g[0], g[1], name, ...(c || []));
    }),
    st: rest
      .filter(l => !/^[hi]: /.test(l))
      .map(l => [
        l.replace(/ [@#]\w+/g, ''),
        +(l.match(/ @(\d+)/)?.[1] || 0),
        l.match(/ #(\w+)/)?.[1] || 0
      ])
  });
  if (tags.includes('modern')) MODERN.add(id);
  if (tags.includes('festive')) FESTIVE.add(id);
}
