/* ============================================================================
   KINCOOKS  |  PHOTOS AND DRAWINGS
   Photo credits and licenses, the hand-drawn plates, and the code that decides which picture a recipe gets.
   ============================================================================
   In this file:
     P         Photo credits: [file, photographer, license, caption].
     lic       Link to a photo’s license.
     file      Link to a photo’s original page.
     G         The hand-drawn food. Each entry is an SVG picture seen from above.
     plateSvg  Puts a drawing on a plate.
     DRAW      Which drawing goes with which kind of food.
     arm       One reaching arm, in a chosen skin tone and sleeve.
     ARMS      The four arms around the home page table.
     art       A photo from the img folder.
     shot      The credit line under a photo.
     okId      Checks that an uploaded file’s id looks right.
     media     Shows a photo or video that a cook uploaded.
     drawn     A drawing, for recipes with no photo.
     pic       Picks the best picture for a recipe: the cook’s, ours, a family photo, or a drawing.
     tile      A small picture for a country tile.
   ============================================================================ */

/* Photo credits: [file, photographer, license, caption]. */
const P = {
  header: ['Petra metzes.jpg', 'Unai Guerra', 'CC BY-SA 2.0', ''],
  gyoza: ['Gyoza no Antei - 3.jpg', 'Enming Yan', 'CC BY-SA 4.0', 'Shown: pan-fried dumplings'],
  loaf: [
    'Corrigan loaf 01 (3177771098).jpg',
    'michael clarke stuff',
    'CC BY-SA 2.0',
    'Shown: a wholemeal version with oats'
  ],
  farl: [
    'Ben W Bell Soda Bread Farl 05 June 2007.jpg',
    'Canterbury Tail',
    'CC BY-SA 3.0',
    'Shown: a farl, the griddled version from the north'
  ],
  chapati: [
    '2 Chapati warm and ready to be eaten.jpg',
    'KittyKaht',
    'CC BY-SA 2.0',
    'Shown: Indian-style chapati, the East African bread’s ancestor'
  ],
  tortilla: ['NCI flour tortillas.jpg', 'National Cancer Institute', 'Public domain', ''],
  flatbread: ['Flatbread.JPG', 'Jonathunder', 'CC BY-SA 3.0', ''],
  kheer: ['Kheer.jpg', 'stu spivack', 'CC BY-SA 2.0', ''],
  arroz: ['Arroz con leche espolvoreado con canela molida.jpg', 'Juan Emilio Prades Bel', 'CC BY-SA 4.0', ''],
  sutlac: ['Firinda sütlaç.jpg', 'Sandstein', 'CC BY-SA 3.0', ''],
  pudding: [
    'Kheer with condensed milk..JPG',
    'Shivangisj',
    'CC BY-SA 4.0',
    'Shown: an Indian version topped with nuts'
  ],
  partyjollof: ['Party Nigerian jollof rice.jpg', 'Halima Waziri', 'CC BY-SA 4.0', ''],
  jollof: ['Jollof Rice with Stew.jpg', 'Noahalorwu', 'CC BY-SA 4.0', ''],
  coconut: [
    'Coconut Laddu.jpg',
    'DADalal',
    'CC BY-SA 4.0',
    'Shown with almonds on top. Skip them if there’s a nut allergy'
  ],
  moussaka: ['MussakasMeMelitsanesKePatates01.JPG', 'Robert Kindermann', 'CC BY-SA 2.5', ''],
  harira: ['Harira.png', 'Kattusa24', 'Public domain', ''],
  padthai: ['Phat Thai kung Chang Khien street stall.jpg', 'Takeaway', 'CC BY-SA 3.0', ''],
  empanada: ['Tapa de empanadillitas.JPG', 'Tamorlan', 'CC BY 3.0', 'Shown: small Spanish empanadillas'],
  alfajor: ['AlfajoresP1115215 02.jpg', 'Alex Lozupone', 'CC BY 4.0', ''],
  shakshuka: ['Shakshuka by Calliopejen1.jpg', 'Calliopejen1', 'CC BY-SA 3.0', ''],
  mole: ['ChickRedMole.JPG', 'AlejandroLinaresGarcia', 'CC BY-SA 4.0', ''],
  paella: [
    '01 Paella Valenciana original.jpg',
    'Jan Harenburg',
    'CC BY-SA 4.0',
    'Shown: paella valenciana, the inland version without seafood'
  ],
  biryani: ['"Hyderabadi Dum Biryani".jpg', 'Mahi Tatavarty', 'CC BY-SA 4.0', ''],
  risalamande: ['Risalamande, a Danish Christmas dessert.jpg', 'Lorie Shaull', 'CC BY-SA 4.0', ''],
  momo: ['Momo nepal.jpg', 'Kushal Goyal', 'CC BY-SA 3.0', ''],
  pierogi: ['Pierogi z masłem - 2023.03.31.jpg', 'Aw58', 'CC BY-SA 4.0', ''],
  pelmeni: ['Pelmeni Russian.jpg', 'Eugene Kim', 'CC BY 2.0', ''],
  tamal: ['Tamal oaxaqueño.jpg', 'Georgina Meneses', 'CC BY-SA 4.0', 'Shown: a Oaxacan tamal in banana leaf'],
  maamoul: ['Mamoul biscotti libanesi.jpg', 'fugzu', 'CC BY 2.0', ''],
  muerto: ['Norma Patiño Sánchez A01334948 9.jpg', 'Norma Ps', 'CC BY-SA 4.0', ''],
  tresleches: ['Pastel de Tres Leches.jpg', '@joefoodie', 'CC BY 2.0', ''],
  applepie: ['Apple pie 14.jpg', 'Shisma', 'CC BY 4.0', ''],
  bobotie: ['Bobotie, South African dish.jpg', 'Olga Ernst', 'CC BY-SA 4.0', ''],
  borscht: ['Borscht served.jpg', 'liz west', 'CC BY 2.0', ''],
  croissant: ['Croissant-Petr Kratochvil.jpg', 'Petr Kratochvil', 'CC0', ''],
  wellington: ['Beef Wellington 2019.jpg', 'Snielsen1112', 'CC BY-SA 4.0', ''],
  chilaquiles: [
    'Chilaquiles at the Grand Cantina, Windsor, Ontario, 2025-09-01 04.jpg',
    'Chris Woodrich',
    'CC BY-SA 4.0',
    ''
  ],
  spanakopita: ['Spanakopita.jpg', 'Alpha', 'CC BY-SA 2.0', ''],
  buche: ['Bûche de Noël chocolat framboise maison.jpg', 'Jebulon', 'CC0', ''],
  cookies: ['Decorated sugar cookies.jpg', 'Julie Anne Workman', 'CC BY-SA 3.0', ''],
  treecookies: ['Christmas tree sugar cookies, December 2008.jpg', 'Kristin Ausk', 'CC BY-SA 2.0', ''],
  ladoo: ['Coconut Laddoo 5.jpg', 'Urvi Yagnik', 'CC BY-SA 4.0', ''],
  jiaozi: ['台灣南投草屯水餃Nantou, Taiwan Caotun dumplings.jpg', 'Yeepunchmen', 'CC BY-SA 4.0', ''],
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

/* Link to a photo’s license. */
const lic = l =>
  l.startsWith('Pexels')
    ? 'https://www.pexels.com/license/'
    : l === 'CC0'
      ? 'https://creativecommons.org/publicdomain/zero/1.0/'
      : l.startsWith('CC')
        ? 'https://creativecommons.org/licenses/' + l.slice(3).toLowerCase().replace(' ', '/') + '/'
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

/* Photos kept in the img folder. All others load from Wikimedia Commons or Pexels. */
const LOCAL = new Set(['applepie', 'buche', 'chapati', 'coconut', 'cookies', 'croissant', 'gyoza', 'harira', 'header', 'loaf', 'maamoul', 'momo', 'paella', 'pierogi', 'pudding', 'sutlac']);

/* Where a photo loads from. */
const photoUrl = k => {
  if (LOCAL.has(k)) return `img/${k}.jpg`;
  const f = P[k][0];
  if (!f.startsWith('pexels:'))
    return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=840`;
  const id = f.slice(7);
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=840`;
};

/* If a photo can’t load, show a drawing in its place. */
document.addEventListener(
  'error',
  e => {
    if (e.target.matches?.('img.art')) e.target.outerHTML = drawn('mains');
  },
  true
);

/* A food photo. */
const art = (k, alt = '', c = 'art') =>
  `<img class="${c}" src="${photoUrl(k)}" width="840" height="560" loading="lazy" alt="${esc(alt)}">`;

/* The credit line under a photo. */
const shot = k =>
  `<p class="small">${P[k][3] ? P[k][3] + '. ' : ''}Photo: <a href="${file(k)}" target="_blank" rel="noopener">${esc(P[k][1])}</a>, ${lic(P[k][2]) ? `<a href="${lic(P[k][2])}" target="_blank" rel="noopener">${P[k][2]}</a>` : P[k][2].toLowerCase()}, cropped.</p>`;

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
