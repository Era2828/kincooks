/* ============================================================================
   KINCOOKS  |  KIDS: SAFE JOBS AND HOW-TO GUIDES
   Decides which jobs are safe at which age, and shows kids how to do them step by step.
   ============================================================================
   In this file:
     RISKS     Words that mean heat, blades, machines, raw meat, chemicals or a fall.
     FINE      Phrases that sound risky and aren’t.
     risks     Finds the risks in a job.
     minAge    The youngest age for a job: 5, 8 or 13.
     ageOf     The age we use for jobs. A parent can hold back hot and sharp jobs at 13 and up in Manage Kids.
     canDo     Is this job right for this kid?
     SKILLS    The how-to guides: photos, what to ask for, steps and safety rules.
     skillFor  Finds the guide that fits a job.
     skillBtn  The “Show me how” link. It remembers which recipe or job it came from, and which step.
     walk      The steps of that recipe or job, in order.
     stepPage  One step up close, with its guide. “Next” is always the very next step of the same dish.
     kidTag    The kid or grown-up label on a recipe step.
     askList   “First, ask your grown-up for…” at the top of a job.
     jobStep   One step of a job, as the kid sees it.
     jobCheck  Tells a parent which steps stay with the grown-up.

   THE RULE: under 13, a kid is never given heat, sharp blades, machines, raw meat, cleaning
   sprays, glass or climbing. Those steps are shown as the grown-up’s part and can’t be ticked off
   by the kid. At 13 and up they show “with your grown-up beside you.” When we aren’t sure, we
   treat a step as risky.
   ============================================================================ */

/* Words that mean a job isn’t for young kids: [what to look for, what it is]. */
const RISKS = [
  [
    /\b(oven|stove|stovetop|hob|burner|broiler|grill\w*|barbecue|bbq|fire|flames?|candles?|match(?:es)?|lighter|kettle|boil\w*|simmer\w*|fry|fried|fries|frying|saut\w*|sear\w*|roast\w*|broil\w*|bak(?:e|es|ed|ing)|toast(?:er|ing|ed)?|steam\w*|melt\w*|microwav\w*|pre-?heat\w*|heat\w*|hot|boiling|scald\w*|cook(?:ed|ing|s)?|brown(?:ing)? the|caramel\w*|drain\w*|iron(?:ing)?)\b/i,
    'heat'
  ],
  [/\bstir\w*\b[^.]*\b(pot|pan|skillet|wok|soup|stew|sauce|gravy)\b/i, 'heat'],
  [
    /\b(knife|knives|cut|cuts|cutting|chop\w*|slic\w*|dic(?:e|es|ed|ing)|minc\w*|peel\w*|grat(?:e|es|ed|er|ing)|shred\w*|zest\w*|blades?|scissors|skewers?|toothpicks?|carv\w*|cor(?:e|ing)|mandolin\w*|razor|can opener|cleaver|trim\w*|fillet\w*|debon\w*)\b/i,
    'sharp things'
  ],
  [/\bopen\w*\b[^.]*\b(can|cans|tin|tins)\b/i, 'sharp things'],
  [
    /\b(blender|blend\w*|food processor|mixer|beaters|electric|processor|dishwasher|garbage disposal|pressure cooker|instant pot|slow cooker|air fryer|waffle (?:iron|maker)|juicer machine|grinder|drill|mow\w*|power tool\w*|chainsaw)\b/i,
    'machines'
  ],
  [
    /\b(raw (?:meat|chicken|beef|pork|fish|turkey|seafood)|chicken|beef|pork|turkey|lamb|meat|meatballs?|sausages?|bacon|shrimp|prawns?|fish|salmon|seafood|oysters?|clams?|mussels|crab|lobster|steaks?)\b/i,
    'raw meat or fish'
  ],
  [
    /\b(bleach|cleaner|cleaning spray|spray\w*|detergent|chemicals?|disinfect\w*|drain opener|pods?|polish)\b/i,
    'chemicals'
  ],
  [
    /\b(broken|glass|glasses|jars?|ladder|climb\w*|heavy|lift\w* the pot|high shelf|top shelf)\b/i,
    'breakage or a fall'
  ],
  [
    /\b(wine|beer|rum|vodka|liquor|brandy|whiske?y|bourbon|alcohol|knife block|medicines?|pills?|guns?|by yourself|home alone|the street|drive|driving|pool)\b/i,
    'something only for grown-ups'
  ]
];

/* Phrases that sound risky and aren’t. They’re taken out before we look. */
const FINE =
  /\b(cookie[- ]cutters?|(?:cut|press)(?:ting|ing)? (?:out )?(?:the |your |some )?(?:shapes|cookies|circles|stars)[^.]{0,20}cookie[- ]cutters?|cut out (?:the )?paper|baking (?:soda|powder|sheet|tray|paper)|cook ?books?|cook['’]s notes|no[- ]bake|butter knife|peel (?:the |a |an |your )?(?:banana|bananas|orange|oranges|clementines?|tangerines?|satsumas?)|cool(?:ed)? completely|not hot|hot sauce bottle|cold cooked rice|table knives|set the timer|feed the (?:fish|dog|cat)|glasses? of cold water in plastic|plastic (?:cups?|glasses|knife))\b/gi;

/* Finds the risks in a job. */
const risks = t => {
  const s = String(t || '').replace(FINE, ' ');
  return [...new Set(RISKS.filter(([re]) => re.test(s)).map(r => r[1]))];
};

/* The youngest age for a job: 5, 8 or 13. */
const minAge = t =>
  risks(t).length
    ? 13
    : /\b(crack\w*|eggs?|butter knife|spread\w*|squeez\w*|juic(?:e|es|ing)|table knives|pour\w* the (?:milk|oil)|whip\w*)\b/i.test(
          String(t || '')
        )
      ? 8
      : 5;

/* The age we use for jobs. If a parent keeps hot and sharp jobs off at 13 and up, the under-13 rules stay on. */
const ageOf = k => (realAge(k) >= 13 && !can('hot', k) ? 11 : realAge(k));

/* Is this job right for this kid? */
const canDo = (t, k) => ageOf(k) >= minAge(t);

/*
 * The how-to guides. Each one starts with asking a grown-up for the right tools.
 * age: youngest age. ph: photos. ask: what to ask for. st: steps. stop: when to get a grown-up.
 * re: words that link a job to this guide.
 */
const SKILLS = {
  wash: {
    t: 'Wash your hands',
    age: 5,
    ic: 'bowl',
    d: 'Every cook starts here, even the famous ones.',
    ph: [
      ['sk-wash', 'A child holds their hands under running water at the kitchen sink'],
      ['sk-wash2', 'Soapy hands being rubbed together over a sink']
    ],
    ask: [
      'a grown-up to turn on the tap and test the water. It should feel cool or just warm',
      'the soap',
      'a clean towel',
      'a step stool, if you can’t reach. Your grown-up holds it steady'
    ],
    st: [
      'Push up your sleeves.',
      'Wet both hands under the water.',
      'Put one pump of soap in your palm.',
      'Rub your palms together until you see bubbles.',
      'Rub the backs of your hands, between your fingers and under your nails.',
      'Keep rubbing for 20 seconds. That’s “Happy Birthday” two times.',
      'Rinse until all the bubbles are gone.',
      'Dry your hands all the way with the clean towel.'
    ],
    stop: 'If the water feels hot, pull your hands back and call your grown-up.',
    again: 'Wash again after you touch raw egg, raw dough, your nose, your hair or a pet.',
    re: /\bwash\w*\b[^.]*\bhands?\b/i
  },
  produce: {
    t: 'Wash fruit and vegetables',
    age: 5,
    ic: 'bowl',
    d: 'Even things you’re going to peel need a rinse.',
    ph: [
      ['sk-produce', 'Apples in a colander under the kitchen tap'],
      ['sk-produce2', 'Carrots and peas being rinsed with water']
    ],
    ask: [
      'a colander. That’s the bowl with holes',
      'cold water at a gentle trickle',
      'a clean towel',
      'a soft vegetable brush, for potatoes and carrots'
    ],
    st: [
      'Wash your hands first.',
      'Put the colander in the sink.',
      'Put a few pieces in at a time. Don’t pile it up.',
      'Hold one piece under the cold water.',
      'Rub it all over with your fingers. Don’t use soap on food.',
      'For bumpy things like potatoes, brush them gently.',
      'Look for dirt. If you see some, rinse again.',
      'Lay it on the towel and pat it dry.'
    ],
    stop: 'If you find something mushy, moldy or sharp, leave it and show your grown-up.',
    re: /\b(wash|rinse|scrub)\w*\b[^.]*\b(lettuce|vegetables?|veggies|fruit|berries|tomato\w*|potato\w*|carrots?|apples?|grapes|greens|spinach|herbs|peppers?|cucumbers?|produce)\b/i
  },
  measure: {
    t: 'Measure flour, sugar and more',
    age: 5,
    ic: 'rice',
    d: 'Fill it up, then make it flat. That’s the whole secret.',
    ph: [
      ['sk-measure', 'Hands pour oats from a jar into a blue bowl'],
      ['sk-measure2', 'A cup of flour and a cup of milk, ready to use']
    ],
    ask: [
      'the measuring cups or spoons the recipe says. Read the number together',
      'a big spoon',
      'a tray or a plate, to catch the spills',
      'a grown-up to hold a heavy bag or jar'
    ],
    st: [
      'Put the cup on the tray so it can’t tip.',
      'Use the big spoon to put flour in the cup. Don’t squash it down.',
      'Keep going until the flour makes a little hill on top.',
      'Slide a clean finger, or the back of a butter knife your grown-up gives you, across the top to make it flat.',
      'Say the number out loud, like “one cup.”',
      'Tip it into the big bowl.',
      'If the recipe says two cups, do it again and count out loud.',
      'For water or milk, put the cup on the table and bend down to look. The line should be at your eyes.'
    ],
    stop: 'Don’t taste raw flour. It can make your tummy sick, even though it looks clean.',
    re: /\b(measur\w*|scoop\w*|level)\b/i
  },
  stir: {
    t: 'Stir and mix',
    age: 5,
    ic: 'bowl',
    d: 'Slow circles keep the food in the bowl.',
    ph: [
      ['sk-stir', 'A child mixes yellow batter in a white bowl on the table'],
      ['sk-stir2', 'A child and a grown-up whisk batter together']
    ],
    ask: [
      'a big bowl, bigger than you think you need',
      'a wooden spoon or a whisk',
      'a damp towel to go under the bowl, so it won’t slide',
      'a grown-up to check that nothing in the bowl is hot'
    ],
    st: [
      'Put the damp towel on the table and set the bowl on top.',
      'Hold the edge of the bowl with one hand.',
      'Hold the spoon in your other hand, like a big crayon.',
      'Push the spoon to the bottom of the bowl.',
      'Make slow, big circles.',
      'Scrape the sides and bring the dry bits into the middle.',
      'Flip the bottom up to the top a few times.',
      'Stop when you can’t see any dry flour, or when the recipe says so.'
    ],
    stop: 'Never stir a pot or a pan on the stove. That one is always your grown-up’s job.',
    re: /\b(stir|mix|combine|whisk|toss)\w*\b/i
  },
  sift: {
    t: 'Sift flour',
    age: 5,
    ic: 'loaf',
    d: 'Make it snow. It takes the lumps out.',
    ph: [['sk-sift', 'Hands hold a round sieve over a bowl while flour falls through']],
    ask: [
      'a sieve. That’s the round net with a handle',
      'a big bowl to go under it',
      'a tray or some paper, for the snow that misses',
      'the flour, already measured'
    ],
    st: [
      'Put the bowl in the middle of the tray.',
      'Hold the sieve over the bowl with one hand.',
      'Ask your grown-up to pour in a little flour.',
      'Tap the side of the sieve gently with your other hand.',
      'Watch the flour snow into the bowl.',
      'Rub any lumps through with the back of a spoon.',
      'Add a little more flour and tap again.',
      'Tip out any bits that won’t go through.'
    ],
    stop: 'Keep your face back so you don’t breathe in the dust, and don’t lick your fingers.',
    re: /\bsift\w*\b/i
  },
  knead: {
    t: 'Knead dough',
    age: 5,
    ic: 'loaf',
    d: 'Push, fold, turn. Dough likes strong hands.',
    ph: [
      ['sk-knead2', 'Two hands covered in flour'],
      ['sk-knead', 'Hands press and fold bread dough on a floured table']
    ],
    ask: [
      'a clean, dry spot at the table',
      'a little flour to sprinkle',
      'the dough, once a grown-up has checked it isn’t hot',
      'an apron and tied-back hair'
    ],
    st: [
      'Wash your hands and take off any rings or bracelets.',
      'Sprinkle a small pinch of flour on the table.',
      'Rub a little flour on your hands too.',
      'Put the dough in front of you.',
      'Push it away with the bottom of your palms.',
      'Fold it back toward you, like closing a book.',
      'Turn it a little, like a steering wheel.',
      'Push, fold and turn again. Count to 20, then rest your arms.',
      'It’s ready when it feels smooth and springs back after a gentle poke.'
    ],
    stop: 'No tasting raw dough. Wash your hands when you’re done.',
    re: /\b(knead\w*|shaggy|pat (?:it )?(?:out|into))\b/i
  },
  roll: {
    t: 'Roll out dough',
    age: 5,
    ic: 'cookie',
    d: 'Start in the middle and roll toward the edge.',
    ph: [
      ['sk-roll2', 'A grown-up sprinkles flour on the board for a child'],
      ['sk-roll', 'A child rolls out dough with a wooden rolling pin']
    ],
    ask: [
      'a rolling pin. A small one is easier',
      'a big board or a clean table',
      'a little flour',
      'cold dough, cut into a piece the size of your hand by your grown-up'
    ],
    st: [
      'Sprinkle a pinch of flour on the board and on the rolling pin.',
      'Put the dough in the middle and flatten it with your palm.',
      'Hold the handles, not the middle, so your fingers don’t get squished.',
      'Put the pin in the center of the dough.',
      'Roll away from you, then back to the center.',
      'Turn the dough a little, like a clock.',
      'Roll again. Press gently, the pin does the work.',
      'If it sticks, lift it and add a pinch of flour.',
      'Stop when it’s as thick as your pinky finger, or what the recipe says.'
    ],
    stop: 'If the dough cracks or gets warm and sticky, ask your grown-up to chill it.',
    re: /\broll\w*\b[^.]*\b(dough|out|thin|thick|it)\b/i
  },
  cutter: {
    t: 'Use cookie cutters',
    age: 5,
    ic: 'cookie',
    d: 'Press straight down. No twisting.',
    ph: [
      ['sk-cutter', 'A hand lifts a star shape out of rolled dough'],
      ['sk-cutter2', 'A child presses a cookie cutter into holiday dough']
    ],
    ask: [
      'plastic cookie cutters, or metal ones with a safe rolled edge on top',
      'a small plate of flour to dip them in',
      'a cool baking tray with paper on it',
      'a thin spatula for lifting'
    ],
    st: [
      'Find the soft or rolled edge of the cutter. That side goes up, under your palm.',
      'Dip the other edge in the flour.',
      'Set it near the edge of the dough, so you can fit more.',
      'Push straight down with a flat hand.',
      'Give it a tiny wiggle, then lift.',
      'Ask for help to slide the spatula under the shape.',
      'Put it on the cool tray, with two fingers of space between shapes.',
      'Squish the leftover dough into a ball for next time.'
    ],
    stop: 'Your grown-up puts the tray in the oven and takes it out. Stand back, behind a line you pick together.',
    re: /\b(cookie cutters?|cut(?:ting)? (?:out )?(?:the )?shapes|press out)\b/i
  },
  balls: {
    t: 'Roll dough into balls',
    age: 5,
    ic: 'ball',
    d: 'Like making tiny snowballs.',
    ph: [
      ['sk-balls', 'Hands shape small balls of dough into a bowl'],
      ['sk-balls2', 'Round balls of dough lined up on a tray']
    ],
    ask: [
      'a teaspoon, so they all come out the same',
      'a small bowl of cool water',
      'a cool tray or a plate',
      'the mixture, once it’s cold'
    ],
    st: [
      'Wash your hands, then dip your fingers in the water and shake them.',
      'Scoop one spoonful.',
      'Put it in the middle of your palm.',
      'Lay your other hand flat on top.',
      'Make small, soft circles until it’s round.',
      'Put it on the tray.',
      'If it sticks to you, dampen your hands again.',
      'Leave a little space between each one, so they don’t stick together.'
    ],
    stop: 'If the mixture has raw egg in it, no nibbling, and wash your hands after.',
    re: /\b(balls?|spoonfuls into)\b/i
  },
  tear: {
    t: 'Tear lettuce and herbs',
    age: 5,
    ic: 'bowl',
    d: 'No knife needed. Your hands are the tool.',
    ph: [['sk-tear', 'Fresh green lettuce leaves on a plate']],
    ask: ['clean, dry lettuce leaves', 'a big salad bowl', 'a small bowl for the bits you don’t want'],
    st: [
      'Wash your hands.',
      'Pick up one leaf.',
      'Snap off the thick white part and put it in the small bowl.',
      'Tear the leaf in half.',
      'Tear each half again, until the pieces would fit in your mouth.',
      'Drop them in the big bowl. Don’t squeeze, they bruise.',
      'Do the next leaf.',
      'For herbs like basil or mint, pinch the leaves off the stem.'
    ],
    stop: 'If a leaf is slimy or has a bug, just hand it over.',
    re: /\b(tear\w*|pinch the leaves|pick the leaves)\b/i
  },
  mash: {
    t: 'Mash soft food',
    age: 5,
    ic: 'soup',
    d: 'Bananas are the best one to start with.',
    ph: [
      ['sk-mash', 'A bright blue bowl of mashed banana'],
      ['sk-mash2', 'A metal potato masher']
    ],
    ask: [
      'a fork or a potato masher',
      'a wide bowl',
      'a damp towel to go under the bowl',
      'food that is soft and cool. Your grown-up touches it first to check'
    ],
    st: [
      'Set the bowl on the damp towel.',
      'Put the soft food in. Two bananas is plenty.',
      'Hold the bowl with one hand.',
      'Push the masher straight down.',
      'Lift it up and move it to a new spot.',
      'Push down again. Hunt for the big lumps.',
      'Scrape the food off the masher with a spoon, not your finger.',
      'Stop when it looks like thick yogurt.'
    ],
    stop: 'Hot potatoes are a grown-up job. If you see steam, wait.',
    re: /\bmash\w*\b/i
  },
  fold: {
    t: 'Fill and fold dumplings',
    age: 5,
    ic: 'dump',
    d: 'Wet it, fold it, pinch it shut.',
    ph: [
      ['sk-fold', 'Hands hold a circle of dough and add a spoonful of filling'],
      ['sk-fold2', 'Circles of dough, each with a spoonful of filling, ready to fold']
    ],
    ask: [
      'wrappers or circles of dough, under a damp towel',
      'cool filling with no raw meat in it',
      'a teaspoon',
      'a small bowl of cool water',
      'a tray with a little flour on it'
    ],
    st: [
      'Wash and dry your hands.',
      'Lay one wrapper flat on the board.',
      'Put one teaspoon of filling in the middle. Less is easier.',
      'Dip your finger in the water.',
      'Draw a wet line around the edge.',
      'Fold one side over to make a half-moon.',
      'Pinch the middle first.',
      'Pinch along one side, then the other, and push out the air.',
      'Check for holes. Pinch any you find.',
      'Set it on the tray, not touching its neighbors.'
    ],
    stop: 'If the filling has raw meat or fish in it, that batch is for grown-up hands.',
    re: /\b(fold|fill|pinch and|wrap|stuff|spread masa|spoon in)\w*\b/i
  },
  decorate: {
    t: 'Decorate and sprinkle',
    age: 5,
    ic: 'cake',
    d: 'There’s no wrong way to do this one.',
    ph: [
      ['sk-decorate', 'Icing being piped onto a heart-shaped cookie'],
      ['sk-decorate2', 'Cookies covered in colorful sprinkles']
    ],
    ask: [
      'cookies or cakes that are all the way cool',
      'icing in a small bowl, or in a bag with the end already snipped',
      'a spoon or a clean paintbrush',
      'sprinkles in a small dish',
      'a tray to catch the runaways'
    ],
    st: [
      'Touch the cookie with one finger. If it’s cool, you can start.',
      'Put it on the tray.',
      'Scoop a little icing with the spoon.',
      'Start in the middle and push it toward the edge.',
      'Add sprinkles right away, while it’s wet.',
      'Pinch them up high and let them rain down.',
      'Leave it alone until the icing feels hard, about 1 hour.',
      'Tip the extra sprinkles back in the dish.'
    ],
    stop: 'Ask if anyone has a food allergy before you add nuts or candy.',
    re: /\b(decorat\w*|sprinkl\w*|icing|shake cinnamon|frost\w*)\b/i
  },
  table: {
    t: 'Set the table',
    age: 5,
    ic: 'egg',
    d: 'A tiny bit fancy makes dinner taste better.',
    ph: [['sk-table', 'A table setting seen from above, with a plate, a cup and gold forks and spoons']],
    ask: [
      'one plate, fork and spoon for each person. Count together',
      'napkins',
      'plastic or metal cups. Glass ones are for grown-up hands',
      'a grown-up to put out the knives and anything hot'
    ],
    st: [
      'Wash your hands.',
      'Count how many people are eating.',
      'Wipe the table with a damp cloth.',
      'Carry one plate at a time with two hands.',
      'Put a plate in front of each chair.',
      'Put the fork on the left. “Left” and “fork” both have four letters.',
      'Put the spoon on the right.',
      'Fold a napkin and tuck it under the fork.',
      'Put a cup above the spoon.',
      'Stand back and count again.'
    ],
    stop: 'If something breaks, freeze and call your grown-up. Don’t pick up the pieces.',
    re: /\b(set|clear|lay)\w*\b[^.]*\b(table|plates|places|napkins)\b|\bfold\w*\b[^.]*\bnapkins?\b/i
  },
  wipe: {
    t: 'Wipe the table',
    age: 5,
    ic: 'rice',
    d: 'The job every kitchen loves you for.',
    ph: [['sk-wipe', 'A hand squeezing out a damp dishcloth']],
    ask: [
      'a clean cloth',
      'a bowl of cool or just-warm water with one drop of dish soap',
      'a dry towel',
      'a grown-up to move knives, glass and hot pans first'
    ],
    st: [
      'Push the crumbs into a pile with your hand.',
      'Sweep the pile into your other hand and put it in the trash.',
      'Dip the cloth in the water.',
      'Squeeze it hard until it stops dripping.',
      'Wipe in big rows, like mowing a lawn.',
      'Rinse the cloth and squeeze it again.',
      'Go over the sticky spots twice.',
      'Dry the table with the towel.'
    ],
    stop: 'No sprays or strong cleaners. Those are for grown-ups.',
    re: /\b(wipe|clean up|tidy|dust)\w*\b/i
  },
  egg: {
    t: 'Crack an egg',
    age: 8,
    ic: 'egg',
    d: 'Crack it into a small bowl first, never straight into the batter.',
    ph: [
      ['sk-egg2', 'Two hands hold a brown egg with a crack in the shell'],
      ['sk-egg', 'An egg is opened over a mixing bowl']
    ],
    ask: [
      'one egg',
      'a small bowl, just for cracking',
      'a plate for the shells',
      'a damp paper towel',
      'a check that nobody cooking or eating is allergic to eggs'
    ],
    st: [
      'Hold the egg in one hand, not too tight.',
      'Tap the middle of it on the flat table, one firm tap.',
      'Look for a crack. If there isn’t one, tap again.',
      'Hold it over the small bowl.',
      'Put both thumbs on the crack.',
      'Pull the two halves apart gently, like opening a tiny book.',
      'Let the egg slide out.',
      'Look for bits of shell. Scoop them out with a big piece of shell.',
      'Pour the egg into the big bowl.',
      'Wash your hands with soap right away.'
    ],
    stop: 'Raw egg can make you sick. No tasting, and wash the table where it dripped.',
    re: /\bcrack\w*\b|\beggs?\b/i
  },
  spread: {
    t: 'Spread with a butter knife',
    age: 8,
    ic: 'loaf',
    d: 'A butter knife is flat and round. It isn’t for chopping.',
    ph: [['sk-spread', 'Butter being spread on slices of brown bread on a board']],
    ask: [
      'a butter knife, the kind with a round end',
      'soft butter, jam or cream cheese',
      'bread on a flat board',
      'a check for nut allergies before you use nut butter'
    ],
    st: [
      'Lay the bread flat on the board.',
      'Hold the edge of the bread with your fingertips.',
      'Scoop a little butter on the end of the knife.',
      'Lay the knife almost flat.',
      'Push gently away from the hand that’s holding the bread.',
      'Go from the middle to the edges.',
      'Add more if you need it.',
      'Put the knife down flat, away from the edge of the table.'
    ],
    stop: 'If your grown-up hands you a knife with teeth or a point, ask for the round one.',
    re: /\b(spread|butter the|butter knife|jam)\w*\b/i
  },
  citrus: {
    t: 'Squeeze a lemon',
    age: 8,
    ic: 'curry',
    d: 'Roll it first and you’ll get twice the juice.',
    ph: [
      ['sk-citrus', 'A green hand juicer beside half an orange'],
      ['sk-citrus2', 'Fresh lemon juice in a glass juicer']
    ],
    ask: [
      'a lemon, orange or lime, already cut in half',
      'a hand juicer',
      'a small bowl',
      'a tiny strainer, for the seeds'
    ],
    st: [
      'Before it’s cut, roll the lemon on the table under your palm. Count to ten.',
      'Hand it to your grown-up to cut in half.',
      'Put the juicer on the table.',
      'Push one half down on the pointy part.',
      'Twist it back and forth.',
      'Keep going until it stops dripping.',
      'Do the other half.',
      'Pour the juice through the strainer to catch the seeds.',
      'Wash your hands, and don’t touch your eyes.'
    ],
    stop: 'Lemon juice stings. If you have a scratch on your hand, swap jobs with someone.',
    re: /\b(squeez\w*|juic(?:e|ing))\b/i
  }
};

/* Finds the guide that fits a job. The most exact ones are checked first. */
const SKORD = [
  'wash',
  'produce',
  'cutter',
  'egg',
  'citrus',
  'spread',
  'sift',
  'knead',
  'balls',
  'roll',
  'mash',
  'tear',
  'decorate',
  'table',
  'fold',
  'wipe',
  'measure',
  'stir'
];
const skillFor = t => (risks(t).length ? '' : SKORD.find(k => SKILLS[k].re.test(String(t || ''))) || '');

/* The “Show me how” link. */
const skillBtn = (k, at) =>
  SKILLS[k] ? `<a class="btn how" href="#skill-${at ? esc(at) : k}">Show me how</a>` : '';

/* The steps of a recipe (“recipe:coconut-sweets:2”) or a job (“job:abc:0”), in order. */
const walk = at => {
  const [, kind, id, n] = String(at).match(/^(recipe|job):(.+):(\d+)$/) || [];
  if (kind === 'recipe') {
    const r = rec(id);
    if (!r?.st || !r.st[n]) return null;
    return {
      kind,
      id,
      n: +n,
      t: r.t,
      back: '#recipe-' + id,
      list: r.st.map(([x, mn, k]) => ({
        x,
        mn,
        g: k ? (SKILLS[k] ? k : skillFor(x)) : '',
        gup: !k,
        min: Math.max(SKILLS[k]?.age || 5, k ? minAge(x) : 5)
      }))
    };
  }
  if (kind === 'job') {
    const t = TK[id],
      l = t && (t.steps?.length ? t.steps.map(y => y.x) : [t.t]);
    if (!l?.[n] || (kids && t.kid !== kcur)) return null;
    return {
      kind,
      id,
      n: +n,
      t: esc(t.t),
      back: kids ? '#jobs' : '#mykids',
      list: l.map(x => ({
        x: esc(x),
        g: skillFor(x),
        gup: !!risks(x).length && (!kids || ageOf(kid()) < 13),
        beside: !!risks(x).length,
        min: minAge(x)
      }))
    };
  }
  return null;
};

/* The body of a guide: photos, what to ask for, what to do and when to stop. */
const guide = (s, first = 1) =>
  `<div class="rec" style="margin-top:20px"><div class="g">${s.ph.map(([k, a]) => `<figure class="skp">${art(k, a)}<figcaption>${a}.</figcaption>${kids ? '' : shot(k)}</figure>`).join('')}</div><div class="g"><section class="kid askb"><h2>${first}. First, ask your grown-up for:</h2><ul>${s.ask.map(x => `<li>${x}</li>`).join('')}</ul></section><section class="card"><h2>${first + 1}. Now do it</h2><ol class="steps kst">${s.st.map(x => `<li><div>${x}</div></li>`).join('')}</ol></section><section class="card stopb"><h2>${first + 2}. Stop and ask</h2><p>${s.stop}</p>${s.again ? `<p style="margin-top:8px">${s.again}</p>` : ''}</section>`;

/* One step up close, with its guide. “Next” is always the very next step of the same dish. The last step has none. */
const stepPage = w => {
  const y = w.list[w.n],
    s = SKILLS[y.g],
    nx = w.list[w.n + 1],
    age = kids ? ageOf(kid()) : 99,
    young = kids && !y.gup && age < Math.max(y.min, s?.age || 5),
    cut = x => {
      const t = x.replace(/<[^>]+>/g, '');
      return t.length > 70 ? t.slice(0, 70).replace(/\s+\S*$/, '') + '…' : t;
    },
    say = y.gup
      ? `<p class="gup"><b>Grown-up’s part.</b> ${kids ? 'You can read this step out loud while they do it.' : 'Keep this step for yourself.'}</p>`
      : y.beside
        ? '<p class="gup"><b>Keep your grown-up right beside you for this one.</b></p>'
        : young
          ? `<p class="gup"><b>Do this one together.</b> It’s for ages ${Math.max(y.min, s?.age || 5)} and up, so let your grown-up lead.</p>`
          : '',
    foot = `<div class="row">${nx ? `<a class="btn pri" href="#skill-${w.kind}:${esc(w.id)}:${w.n + 1}">Next${nx.gup ? ', your grown-up’s part' : ''}: ${cut(nx.x)}</a>` : ''}<a class="btn ${nx ? '' : 'pri'}" href="${w.back}" ${w.kind === 'recipe' ? `data-to="st${w.n}"` : ''}>${w.kind === 'job' ? (kids ? 'Back to my jobs' : 'Back to their jobs') : 'Back to the recipe'}</a></div>${nx ? '' : `<p><b>That’s the last step.</b> ${w.kind === 'job' ? 'Nice going!' : 'Clean up together, then enjoy it!'}</p>`}`,
    timer = y.mn
      ? `<p style="margin-top:12px"><button data-timer="${y.mn}" data-label="${esc(w.t)}, step ${w.n + 1}">Start ${y.mn} min timer</button></p>`
      : '',
    show = s && !y.gup;
  return `<div class="w sec"><a href="${w.back}">${w.t}</a><p class="small" style="margin-top:12px">Step ${w.n + 1} of ${w.list.length}</p><h1 class="stepx">${y.x}</h1>${say}${timer}${show ? `<h2 style="margin-top:22px">${s.t}</h2><p>${s.d}</p>${guide(s)}${foot}</div></div>` : `<div class="g" style="margin-top:22px">${foot}</div>`}</div>`;
};

/* The kid or grown-up label on a recipe step. “k” is a guide’s name, or 1 for any safe job. */
const kidTag = (k, t, at) => {
  const g = SKILLS[k] ? k : skillFor(t),
    min = Math.max(SKILLS[g]?.age || 5, minAge(t));
  if (!k) return kids ? '<p class="gup"><b>Grown-up’s part.</b> You can read this step out loud.</p>' : '';
  if (!kids) return `<div class="kid kt"><b>Kid job, ages ${min} and up</b>${skillBtn(g, at)}</div>`;
  return ageOf(kid()) >= min
    ? `<div class="kid kt"><b>Your job</b>${skillBtn(g, at)}</div>`
    : `<p class="gup"><b>Do this one together.</b> It’s for ages ${min} and up, so let your grown-up lead.</p>`;
};

/* Words for one step in a kid’s own recipe or a shared one. */
const kidLine = t => {
  const r = risks(t);
  return r.length && ageOf(kid()) < 13
    ? `<span class="gup"><b>Grown-up’s part:</b> ${esc(t)}</span>`
    : r.length
      ? `<span class="gup"><b>With your grown-up beside you:</b> ${esc(t)}</span>`
      : esc(t);
};

/* “First, ask your grown-up for…” at the top of a job. */
const askList = (t, k) => {
  const g = [
    ...new Set(
      [t.t, ...(t.steps || []).map(s => s.x)]
        .filter(x => canDo(x, k))
        .map(skillFor)
        .filter(Boolean)
    )
  ].slice(0, 4);
  return g.length
    ? `<div class="kid askb"><h3>First, ask your grown-up for:</h3><ul>${g
        .flatMap(x => SKILLS[x].ask.slice(0, 3).map(a => `<li>${a}</li>`))
        .filter((x, i, a) => a.indexOf(x) === i)
        .join('')}</ul></div>`
    : '<div class="kid askb"><h3>First, tell your grown-up you’re starting.</h3><p>Wash your hands, and ask them to stay close by.</p></div>';
};

/* One step of a job, as the kid sees it. Under 13, risky steps can’t be ticked off. */
const jobStep = (t, s, n, on) => {
  const k = kid(),
    r = risks(s.x),
    g = skillFor(s.x);
  if (r.length && ageOf(k) < 13) return `<p class="gup"><b>Grown-up’s part:</b> ${esc(s.x)}</p>`;
  if (!canDo(s.x, k)) return `<p class="gup"><b>Do this one together:</b> ${esc(s.x)}</p>`;
  return `<div class="jsr">${on ? `<label class="row ck ${s.d ? 'done' : ''}"><input type="checkbox" data-jc="${n}" data-v="${t.id}" ${s.d ? 'checked' : ''}> ${esc(s.x)}</label>` : `<p class="${s.d ? 'jd' : ''}">${s.d ? '✓' : '○'} ${esc(s.x)}</p>`}${r.length ? '<p class="gup"><b>Keep your grown-up right beside you for this one.</b></p>' : ''}${on ? skillBtn(g, `job:${t.id}:${n}`) : ''}</div>`;
};

/* Splits a parent’s job into what the kid can do and what the grown-up keeps. */
const jobSplit = (title, stepText, k) => {
  const s = String(stepText || '')
    .split('\n')
    .map(x => x.trim())
    .filter(Boolean);
  return { keep: s.filter(x => !canDo(x, k)), ok: s.filter(x => canDo(x, k)), title: canDo(title, k) };
};

/* Tells a parent which steps stay with the grown-up. */
const jobCheck = (title, stepText, k) => {
  const { keep, ok, title: tk } = jobSplit(title, stepText, k),
    old = ageOf(k) >= 13;
  if (!title && !keep.length) return '';
  if (old) {
    const r = [title, ...String(stepText || '').split('\n')].filter(x => risks(x).length);
    return r.length
      ? `<p class="gup"><b>Heads up:</b> this job has ${[...new Set(r.flatMap(risks))].join(', ')} in it. ${esc(k.n)} will be told to keep a grown-up beside them.</p>`
      : '';
  }
  return `${!tk && !ok.length ? `<p class="gup"><b>${esc(title)}</b> involves ${risks(title).join(' and ') || 'something for ages 8 and up'}. Add at least one safe step ${esc(k.n)} can do, like “Wash the lettuce” or “Set the table,” and we’ll keep the rest as your part.</p>` : ''}${keep.length ? `<p class="gup"><b>These stay with you:</b> ${keep.map(x => `${esc(x)} (${risks(x).join(', ') || 'ages 8 and up'})`).join('; ')}</p>` : ''}`;
};

/* The safety promise, shown to parents. */
const SAFETY = `<ul class="plainl"><li><b>Under 13:</b> KinCooks never assigns heat, sharp blades, machines, raw meat, cleaning sprays, glass or climbing. Those steps show up as the grown-up’s part.</li><li><b>Ages 5 to 7:</b> washing, stirring, measuring, tearing, mashing cool food, rolling, decorating and setting the table.</li><li><b>Ages 8 to 12:</b> all of that, plus cracking eggs, squeezing lemons and spreading with a butter knife.</li><li><b>13 and up:</b> bigger jobs are allowed, and they’re told to keep a grown-up beside them.</li></ul>`;

/* More pages, added to V from 06-pages.js. */
Object.assign(V, {
  /* ---- Kids’ how-to guides (#skills) ---- */
  skills() {
    const k = kids ? kid() : null,
      a = k ? ageOf(k) : 99,
      L = Object.entries(SKILLS),
      grid = l =>
        `<div class="cards grid sk">${l.map(([id, s]) => `<article class="rc"><a class="go" href="#skill-${id}">${art(s.ph[0][0], s.ph[0][1])}<div class="in"><h3>${s.t}</h3><p class="small">${s.st.length} steps · Ages ${s.age} and up</p></div></a></article>`).join('')}</div>`,
      mineL = L.filter(([, s]) => s.age <= a),
      later = L.filter(([, s]) => s.age > a);
    return `<div class="w sec"><h1>${kids ? 'How do I do that?' : 'Kids’ How-To Guides'}</h1><p>${kids ? 'Pick a job and we’ll show you, one step at a time. Every one starts with your grown-up.' : 'Step-by-step photo guides for the jobs kids can really do. Each one starts with asking a grown-up for the right tools.'}</p><div style="margin-top:22px">${grid(mineL)}</div>${later.length ? `<h2 style="margin-top:36px">For when you’re 8</h2><p>You can do these together now. Your grown-up leads.</p><div style="margin-top:14px">${grid(later)}</div>` : ''}${kids ? '<section class="kid" style="margin-top:26px"><h2>Always a grown-up job</h2><p>The stove, the oven, sharp knives, graters, blenders, raw meat, hot water, broken glass and cleaning sprays. If a step has one of those, step back and call them over.</p></section>' : `<section class="card" style="margin-top:26px"><h2>How we choose jobs by age</h2>${SAFETY}<p class="small" style="margin-top:10px">Kids grow at their own pace, so you know best. The word check reads English, and no checker catches everything. Read each job before you hand it out, and stay in the kitchen while they cook.</p><div class="row" style="margin-top:12px"><a class="btn" href="#safety">Safety and privacy for families</a></div></section>`}</div>`;
  },

  /* ---- One how-to guide (#skill) ---- */
  skill(id) {
    const w = walk(id);
    if (w) return stepPage(w);
    /* Opened from the list of guides, so there’s no recipe and no next step. */
    const s = SKILLS[id];
    if (!s) return V.skills();
    const young = kids && ageOf(kid()) < s.age;
    return `<div class="w sec">${crumbs('skills', kids ? 'All the how-tos' : 'Kids’ how-to guides')}<h1 style="margin-top:12px">${s.t}</h1><p>${s.d}</p>${young ? `<p class="gup"><b>Do this one together.</b> It’s for ages ${s.age} and up, so let your grown-up lead.</p>` : ''}${guide(s)}<div class="row"><a class="btn pri" href="#skills">All the how-tos</a>${kids ? '<a class="btn" href="#jobs">Back to my jobs</a>' : ''}</div></div></div></div>`;
  },

  /* ---- Safety and privacy for families (#safety) ---- */
  safety() {
    return `<div class="w sec legal"><h1>Safety and privacy for families</h1><p>What Kids Mode does, what it doesn’t do, and what we need from you.</p><div class="g" style="margin-top:22px"><section class="card"><h2>How we choose jobs by age</h2>${SAFETY}</section><section class="card"><h2>Your part</h2><ul class="plainl"><li>Stay in the kitchen the whole time a child is cooking.</li><li>Read the recipe and the job before they start. Our checker looks for risky words, and it can miss some.</li><li>Check every ingredient against your child’s allergies.</li><li>You know your child. If a job doesn’t feel right for them yet, skip it.</li></ul></section><section class="card"><h2>What we keep about a child</h2><p>A nickname, an age group, saved recipes, badges and jobs. They’re stored on your device, or in your own private account if you open KinCooks inside Claude. We don’t ask for a birthday, a photo or a last name.</p><p style="margin-top:10px">Kids Mode can’t post recipes, photos or reviews, and nothing a child types there goes to our public recipe box. To erase a child’s profile, open <a href="#managekids">Manage Kids</a> and choose Remove.</p></section><section class="card"><h2>Recipes from other families</h2><p>Family recipes are written by home cooks. We don’t test them. Use your own judgment, cook meat and eggs all the way through, and follow a tested recipe for canning.</p></section><section class="card"><h2>The full policies</h2><p>Read our <a href="#privacy">privacy policy</a>${kids ? '' : ', <a href="#terms">terms of use</a> and <a href="#foodsafety">food safety and allergies</a>'}.</p></section></div></div>`;
  }
});
