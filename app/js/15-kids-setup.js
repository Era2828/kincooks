/* ============================================================================
   KINCOOKS  |  LITTLE KINCOOKS IN TRAINING
   Kids Mode setup, parent permission, PIN and which pages kids may open.
   ============================================================================
   In this file:
     AGES       Age groups. We never ask for a birthday.
     kGate      The way in to Kids Mode: nickname, age, then a grown-up’s permission.
     kSettings  Grown-up settings.
     kidsOff    Leaves Kids Mode. Needs the PIN.
     KOK        The only pages Kids Mode can open.
   ============================================================================ */

/* Age groups. We never ask for a birthday. */
const AGES = [
  ['0', '4 or younger'],
  ['5-7', '5 to 7'],
  ['8-10', '8 to 10'],
  ['11-12', '11 or 12'],
  ['13+', '13 or older']
];

/* The way in to Kids Mode: nickname, age, then a grown-up’s permission. */
const kGate = () => {
  if (kstep.s === 'small')
    return `<div class="w sec kg"><h1>You’re a tiny KinCook!</h1><p>This part is for cooks who are 5 and up. You can still cook today. Sit with your grown-up and let them hold the screen while you stir, pour and taste.</p><div class="row" style="margin-top:20px"><a class="btn pri" href="#meal-kids">Grown-ups: recipes to make together</a></div></div>`;
  if (kp.list.length && kstep.s !== 'new')
    return `<div class="w sec kg"><p style="font-weight:700">Little KinCooks in Training</p><h1>Who’s cooking?</h1><div class="kgrid">${kp.list.map((k, n) => `<button data-p="enter" data-v="${k.id}">${plateSvg(['cookie', 'bowl', 'cake', 'egg', 'dump', 'pie'][n % 6])}<b>${esc(k.n)}</b></button>`).join('')}</div><div class="row" style="margin-top:26px"><button data-p="addkid">Add another KinCook</button><button data-p="kset">Grown-up settings</button></div></div>`;
  if (kstep.age)
    return `<div class="w sec kg"><h1>Now, find your grown‑up</h1><p>Hand them the screen. This page is for a parent or guardian.</p><form class="card g" data-pf="kparent" style="margin-top:22px;max-width:640px"><h2>For the grown-up</h2><p><b>${esc(kstep.n)}</b> (${AGES.find(a => a[0] === kstep.age)[1]}) would like to be a Little KinCook in Training.</p><ul style="margin:0;padding-left:20px"><li>Kids Mode has its own menu. It hides reviews, public posting and links to other websites.</li><li>We keep a nickname, an age group, saved recipes, badges and jobs, all in your account or on this device. We don’t ask for a birthday, a photo or a last name.</li><li>Under 13, heat, blades, machines, raw meat and glass always stay with you. <a href="#safety">See how we choose jobs</a>.</li><li>Your PIN is needed to leave Kids Mode, to send a recipe or to use Claude.</li></ul><label class="row ck"><input type="checkbox" name="ok1" required> I’m this child’s parent or legal guardian, and I’m 18 or older.</label><label class="row ck"><input type="checkbox" name="ok2" required> They’re old enough to use this device, and they have my permission to use Kids Mode on it.</label><label class="row ck"><input type="checkbox" name="ok3" required> I’ll stay in the kitchen with them whenever they cook, and I agree to the <a href="#terms">terms</a> and <a href="#privacy">privacy policy</a>.</label><label class="row ck"><input type="checkbox" name="share" ${kp.share ? 'checked' : ''}> They may see recipes from my family circles and ask me to send theirs. (You can change this later.)</label>${kp.pin ? '' : `<div class="row nw"><label>Choose a 4-digit PIN<input name="p1" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autocomplete="off"></label><label>Type it again<input name="p2" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autocomplete="off"></label></div>`}<p class="small">We can’t check anyone’s ID here, so this works as a parental gate. Please set it up yourself, and stay close while kids cook.</p><p role="status" id="kpMsg" style="font-weight:700"></p><div class="row"><button class="pri">Give permission</button><button type="button" data-p="kback">Go back</button></div></form></div>`;
  return `<div class="w sec kg"><p style="font-weight:700">Kids Mode</p><h1>Little KinCooks in Training</h1><p>A kitchen of your very own, with recipes, books to fill, a measuring lab and games.</p><form class="card g" data-pf="kwho" style="margin-top:22px;max-width:640px"><label>What should we call you?<input name="n" required maxlength="16" autocomplete="off" placeholder="A nickname, like Bean"></label><p class="small">Just a nickname, please. No last names.</p><fieldset><legend>How old are you?</legend><div class="ages">${AGES.map(([v, t]) => `<label><input type="radio" name="a" value="${v}" required><span>${t}</span></label>`).join('')}</div></fieldset><button class="pri">Next</button></form></div>`;
};

/* Grown-up settings. */
const kSettings = () =>
  pop(
    `<h2 id="dlg2T">Grown-up settings</h2><label class="row ck"><input type="checkbox" data-pc="kshare" ${kp.share ? 'checked' : ''}> Kids may see the recipes shared in my circles</label><h3 style="margin-top:16px">Little KinCooks</h3>${kp.list.map(k => `<div class="li"><span><b>${esc(k.n)}</b> <span class="small">${AGES.find(a => a[0] === k.a)?.[1] || ''}</span></span><button data-p="delkid" data-v="${k.id}">Remove</button></div>`).join('') || '<p class="small">None yet.</p>'}<form class="row nw" data-pf="newpin" style="margin-top:16px"><label>New PIN<input name="p" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autocomplete="off"></label><button>Change PIN</button></form><p class="small" id="ksMsg" role="status"></p>`
  );

/* Leaves Kids Mode. Needs the PIN. */
const kidsOff = async () => {
  if (!(await askPin('Type your PIN to leave Kids Mode.'))) return;
  D2().close();
  kids = false;
  setK();
  kstep = { s: 1 };
  ktab = 'libs';
  tr = null;
  location.hash === '#home' ? go() : (location.hash = 'home');
};

/* The only pages Kids Mode can open. */
const KOK = new Set([
  'kids',
  'tools',
  'jobs',
  'krec',
  'kitchen',
  'lib',
  'card',
  'measure',
  'write',
  'games',
  'lab',
  'practice',
  'timers',
  'recipe',
  'words',
  'skills',
  'skill',
  'privacy',
  'safety'
]);
