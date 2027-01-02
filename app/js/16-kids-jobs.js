/* ============================================================================
   KINCOOKS  |  MY KIDS: PROFILES AND JOBS
   Linking a kid’s profile, sharing recipes with them, and their tasks, projects and assignments.
   ============================================================================
   In this file:
     TK, jd, jkid  Every job, saved on this device and in the parent’s account.
     KINDS         The kinds of jobs.
     saveTK        Remembers jobs on this device.
     putTask       Saves one job.
     dropTask      Deletes one job.
     jobsOf        One kid’s jobs, soonest first.
     dueText       A due date in words.
     late          Is it past due?
     canGive       Can this recipe be shared with a kid? Recipes on other sites can’t.
     giveKid       Puts a recipe in a kid’s cookbook.
     syncTasks     Keeps jobs matching on every device.
     steps         A job’s checklist.
     jobCard       A job, as the parent sees it.
     myJob         A job, as the kid sees it.
     kidsCard      The “Cooking with a kid?” box under My Cookbook.
     ownRecipes    The recipe menu in the job and sharing forms.
     kidsTab       The My Kids tab: give jobs, check them and share recipes.
     toCheck       How many finished jobs are waiting for the parent.
   ============================================================================ */

/* Every job, saved on this device and in the parent’s account. */
let TK = load('tasks', {}),
  jd = {},
  jkid = '',
  jopen = 0;

/* The kinds of jobs. */
const KINDS = { task: 'Task', cook: 'Cooking assignment', project: 'Project' };

/* Remembers jobs on this device. */
const saveTK = () => save('tasks', TK);

/* Saves one job. */
const putTask = t => {
  t.at = Date.now();
  t.u = 1;
  TK[t.id] = t;
  saveTK();
  if (pdb) {
    const { u, ...x } = t;
    queue('t' + t.id, () => pdb.doc(root() + '/tasks/all/' + t.id).set(plain(x))).then(() => {
      if (!saveBad && TK[t.id]) {
        delete TK[t.id].u;
        saveTK();
      }
    });
  }
};

/* Deletes one job. */
const dropTask = id => {
  delete TK[id];
  saveTK();
  if (pdb) queue('t' + id, () => pdb.doc(root() + '/tasks/all/' + id).delete());
};

/* One kid’s jobs, soonest first. */
const jobsOf = (w, s) =>
  Object.values(TK)
    .filter(t => t.kid === w && (!s || s.includes(t.st)))
    .sort((a, b) =>
      (a.due || '9') < (b.due || '9') ? -1 : (a.due || '9') > (b.due || '9') ? 1 : a.made - b.made
    );

/* How many finished jobs are waiting for the parent. */
const toCheck = () => kp.list.reduce((n, k) => n + jobsOf(k.id, ['check']).length, 0);

/* A due date in words. */
const dueText = d => {
  if (!d) return '';
  const n = new Date(),
    a = new Date(n.getFullYear(), n.getMonth(), n.getDate()),
    b = new Date(d + 'T00:00'),
    k = Math.round((b - a) / 864e5),
    s = b.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  return k < 0 ? 'Was due ' + s : k === 0 ? 'Due today' : k === 1 ? 'Due tomorrow' : 'Due ' + s;
};

/* Is it past due? */
const late = t => t.due && t.st === 'todo' && dueText(t.due).startsWith('Was');

/* Can this recipe be shared with a kid? Recipes on other sites can’t. */
const canGive = k => !!cardOf(k);

/* Puts a recipe in a kid’s cookbook. */
const giveKid = (k, id) => {
  const w = 'k-' + id,
    s = st(w);
  let l = s.libs.find(x => x.g);
  if (!l) {
    l = { id: nid(), n: 'From my grown-up', c: s.libs.length, g: 1 };
    s.libs.push(l);
  }
  let kk = k;
  if (k.startsWith('c:')) {
    const o = item(k, 'me');
    if (!o) return '';
    const old = Object.values(s.cards).find(c => c.from === k);
    const c = { ...tidy(o.c, 'grown'), from: k };
    if (old) c.id = old.id;
    putCard(c, w);
    kk = 'c:' + c.id;
  }
  s.put[kk] = [...new Set([...(s.put[kk] || []), l.id])];
  keepSt(w);
  return kk;
};

/* Keeps jobs matching on every device. */
const syncTasks = d => {
  let f = 1;
  d.collection(root() + '/tasks/all').onSnapshot(
    s => {
      if (s.metadata.fromCache && !s.docs.length) return;
      const ids = {};
      s.docs.forEach(x => {
        const v = x.data(),
          o = TK[x.id];
        ids[x.id] = 1;
        if (!o?.u || (+v.at || 0) > (+o.at || 0)) TK[x.id] = plain({ ...v, id: x.id });
      });
      if (!s.metadata.fromCache) {
        for (const id in TK)
          if (!ids[id]) {
            if (TK[id].u) {
              if (f) putTask(TK[id]);
            } else delete TK[id];
          }
        f = 0;
      }
      saveTK();
      if (['mykids', 'jobs', 'kids', 'kitchen'].includes(cur) && !typing()) go(1);
    },
    () => {}
  );
};

/* A job’s checklist. */
const steps = (t, edit) =>
  t.steps?.length
    ? `<div class="jst">${t.steps.map((s, n) => (edit ? `<label class="row ck ${s.d ? 'done' : ''}"><input type="checkbox" data-jc="${n}" data-v="${t.id}" ${s.d ? 'checked' : ''}> ${esc(s.x)}</label>` : `<p class="${s.d ? 'jd' : ''}">${s.d ? '✓' : '○'} ${esc(s.x)}</p>`)).join('')}</div>`
    : '';

/* A job, as the parent sees it. */
const jobCard =
  t => `<article class="card job2 ${t.st}"><div class="row" style="justify-content:space-between"><span class="tag">${KINDS[t.kind] || 'Task'}</span>${t.due && t.st !== 'done' ? `<span class="tag ${late(t) ? 'late' : 'low'}">${dueText(t.due)}</span>` : ''}</div><h3>${esc(t.t)}</h3>${t.own ? '<p class="small">They picked this one themselves.</p>' : ''}${t.note ? `<p>${esc(t.note)}</p>` : ''}${t.rt ? `<p class="small">Recipe: ${esc(t.rt)}</p>` : ''}${steps(t)}${t.again && t.st === 'todo' ? `<p class="small"><b>You asked for another go:</b> ${esc(t.again)}</p>` : ''}
${t.st === 'check' ? `<form class="g" data-pf2="again" data-v="${t.id}" style="gap:10px"><button type="button" class="pri" data-j="ok" data-v="${t.id}">Looks great, all done</button><label>Needs another go? Say what to try<input name="m" maxlength="140" placeholder="Wipe the counter too, please"></label><button>Send it back</button></form>` : `<div class="row">${t.st === 'todo' ? `<button data-j="edit" data-v="${t.id}">Edit</button>` : `<button class="man" data-b="memjob" data-v="${t.id}">Save a memory</button><button data-j="redo" data-v="${t.id}">Assign it again</button>`}<button data-j="del" data-v="${t.id}">Delete</button></div>`}</article>`;

/* A job, as the kid sees it. */
const myJob = t =>
  `<article class="card job2 ${t.st}"><div class="row" style="justify-content:space-between"><span class="tag">${KINDS[t.kind] || 'Task'}</span>${t.due && t.st === 'todo' ? `<span class="tag low">${late(t) ? 'Time to catch up' : dueText(t.due)}</span>` : ''}</div><h2>${esc(t.t)}</h2>${t.note ? `<p>${esc(t.note)}</p>` : ''}${t.again && t.st === 'todo' ? `<p><b>Almost there!</b> ${esc(t.again)}</p>` : ''}${canDo(t.t, kid()) && !risks(t.t).length ? '' : '<p class="gup"><b>This is a together job.</b> Your grown-up does anything hot or sharp, and stays right beside you.</p>'}${t.st === 'todo' ? askList(t, kid()) : ''}${t.rid && item(t.rid) ? `<a class="btn" href="${item(t.rid).h}">Open the recipe</a>` : ''}${t.steps?.length ? `<div class="jst">${t.steps.map((s, n) => jobStep(t, s, n, t.st === 'todo')).join('')}</div>` : canDo(t.t, kid()) ? skillBtn(skillFor(t.t), `job:${t.id}:0`) : ''}${t.st === 'todo' ? `<button class="pri" data-j="did" data-v="${t.id}">I finished it!</button>` : t.st === 'check' ? `<p><b>Nice work.</b> Your grown-up will take a look.</p><button data-j="undo" data-v="${t.id}">Wait, I’m not done</button>` : '<p><b>★ All done!</b></p>'}</article>`;

/* The “Cooking with a kid?” box under My Cookbook. */
const kidsCard = () =>
  kids
    ? ''
    : `<section class="card kidlink"><div><h2>Cooking with a kid?</h2><p>${kp.list.length ? 'Share recipes, hand out jobs and see what’s finished.' : 'Link their profile to yours. Then you can share recipes with them and give them tasks, projects and cooking assignments.'}</p></div>${
        kp.list.length
          ? `<div class="kgrid">${kp.list
              .map((k, n) => {
                const a = jobsOf(k.id, ['todo']).length,
                  c = jobsOf(k.id, ['check']).length;
                return `<a href="#mykids" data-j="pick" data-v="${k.id}">${plateSvg(['cookie', 'bowl', 'cake', 'egg', 'dump', 'pie'][n % 6])}<b>${esc(k.n)}</b><span class="small">${k.y18 && k.y18 <= new Date().getFullYear() ? 'All grown up this year' : c ? `${c} to check` : a ? `${a} to do` : 'No jobs right now'}</span></a>`;
              })
              .join('')}</div><div class="row"><a class="btn" href="#linkkid">Link Another Kid</a><a class="btn" href="#managekids">Manage Kids</a></div>`
          : '<a class="btn pri" href="#linkkid">Link my kid’s profile</a>'
      }</section>`;

/* The recipe menu in the job and sharing forms. */
const ownRecipes = () => {
  const a = everything().filter(x => canGive(x.k)),
    h = new Set(a.map(x => x.k));
  return `<option value="">No recipe</option>${a.length ? `<optgroup label="From my cookbook">${a.map(x => `<option value="${esc(x.k)}" ${jd.r === x.k ? 'selected' : ''}>${x.r ? x.r.t : esc(x.t)}</option>`).join('')}</optgroup>` : ''}<optgroup label="From KinCooks">${R.filter(
    r => r.ing && !h.has('r:' + r.id)
  )
    .map(r => `<option value="r:${r.id}" ${jd.r === 'r:' + r.id ? 'selected' : ''}>${r.t}</option>`)
    .join('')}</optgroup>`;
};

/* The My Kids tab in My Cookbook: jobs and shared recipes, for the parent. */
const kidsTab = () => {
  if (!kp.list.length)
    return `<div class="card mint" style="margin-top:20px"><h2>Cook with your kids</h2><p>Link your kid’s profile, then give them tasks, projects and cooking assignments, and share recipes with them.</p><a class="btn pri" href="#linkkid" style="margin-top:12px">Link my kid’s profile</a></div>`;
  if (!kp.list.some(k => k.id === jkid)) jkid = kp.list[0].id;
  const k = kp.list.find(x => x.id === jkid),
    c = jobsOf(jkid, ['check']),
    t = jobsOf(jkid, ['todo']),
    d = jobsOf(jkid, ['done']).sort((a, b) => b.at - a.at),
    ks = st('k-' + jkid),
    own = Object.values(ks.cards).filter(x => x.src === 'mine'),
    got =
      (ks.libs.find(l => l.g) &&
        Object.keys(ks.put)
          .filter(x => ks.put[x].includes(ks.libs.find(l => l.g).id))
          .map(x => item(x, 'k-' + jkid))
          .filter(Boolean)) ||
      [];
  return `<h2 style="margin-top:20px">My Kids</h2><div class="chips ttabs" role="group" aria-label="Choose a kid">${kp.list.map(x => `<button data-j="pick" data-v="${x.id}" aria-pressed="${x.id === jkid}">${esc(x.n)}${jobsOf(x.id, ['check']).length ? ` (${jobsOf(x.id, ['check']).length} to check)` : ''}</button>`).join('')}<a href="#linkkid">Link Another Kid</a><a href="#managekids">Manage Kids</a></div>
<div class="row" style="margin-bottom:26px"><button class="man" data-p="enter" data-v="${jkid}">Open ${esc(k.n)}’s Kids Mode</button><p class="small" style="flex:1 1 280px">${pdb ? `On another device, open KinCooks signed in to your account and choose Kids Mode, then ${esc(k.n)}. Jobs show up in both places.` : 'Jobs are saved on this device. To use them on two devices, open KinCooks signed in to Claude.'}</p></div>
${c.length ? `<section class="jsec"><h2>Ready for you to check</h2><div class="jg">${c.map(jobCard).join('')}</div></section>` : ''}
<div class="g two" style="align-items:start"><form class="card g" data-pf2="task" id="jobForm"><h2>${jd.id ? 'Change this job' : `Give ${esc(k.n)} a job`}</h2><label>What kind?<select name="kind">${Object.entries(
    KINDS
  )
    .map(([v, n]) => `<option value="${v}" ${jd.kind === v ? 'selected' : ''}>${n}</option>`)
    .join(
      ''
    )}</select></label><label>What is it?<input name="t" required maxlength="80" value="${esc(jd.t || '')}" placeholder="Make the salad for Sunday dinner"></label><label>Steps, one on each line<textarea name="s" rows="4" maxlength="1500" placeholder="Wash the lettuce&#10;Tear it into bites&#10;Mix the dressing">${esc(jd.s || '')}</textarea></label><label>Recipe to go with it<select name="r">${ownRecipes()}</select></label><label>Due date, if there is one<input name="due" type="date" value="${esc(jd.due || '')}"></label><label>A note from you<input name="note" maxlength="200" value="${esc(jd.note || '')}" placeholder="I’ll do the chopping"></label>${kp.list.length > 1 && !jd.id ? `<label class="row ck"><input type="checkbox" name="all" ${jd.all ? 'checked' : ''}> Give it to all my kids</label>` : ''}<div id="jSafe" role="status">${jobCheck(jd.t || '', jd.s || '', k)}</div><p class="small">Under 13, anything hot, sharp or breakable stays with you, and we label it that way. The check reads English and can miss things, so look the job over and stay in the kitchen. <a href="#skills">See the kids’ how-to guides</a> or <a href="#safety">how we choose jobs by age</a>.</p><div class="row"><button class="pri">${jd.id ? 'Save the change' : 'Give this job'}</button>${jd.id ? '<button type="button" data-j="noedit">Never mind</button>' : ''}</div><p class="small" role="status" id="jMsg"></p></form>
<div class="g"><form class="card mint g" data-pf2="give"><h2>Share a recipe</h2><p>It goes in ${esc(k.n)}’s cookbook, under “From my grown-up.”</p><label>Which one?<select name="r" required>${ownRecipes().replace('No recipe', 'Choose a recipe')}</select></label><button class="pri">Share it with ${esc(k.n)}</button><p class="small" role="status" id="gvMsg"></p>${got.length ? `<p class="small"><b>Already shared:</b> ${got.map(x => (x.r ? x.r.t : esc(x.t))).join(', ')}</p>` : ''}</form>${own.length ? `<section class="card g"><h2>${esc(k.n)}’s own recipes</h2>${own.map(x => `<div class="li"><b>${esc(x.t)}</b><button data-j="keepkid" data-v="${x.id}">Save to my cookbook</button></div>`).join('')}</section>` : ''}</div></div>
<section class="jsec"><h2>To do</h2>${t.length ? `<div class="jg">${t.map(jobCard).join('')}</div>` : `<p>Nothing on ${esc(k.n)}’s plate right now.</p>`}</section>
${
  d.length
  ? `<section class="jsec"><h2>Done</h2><p>${d.length} finished so far.</p><div class="jg">${d
      .slice(0, jopen ? 60 : 6)
      .map(jobCard)
      .join(
        ''
      )}</div>${d.length > 6 && !jopen ? '<button data-j="more" style="margin-top:16px">Show all of them</button>' : ''}</section>`
  : ''
}${turnsBox(k)}`;
};

/* More pages, added to V from 06-pages.js. */
Object.assign(V, {
  /* ---- Link a kid’s profile (#linkkid) ---- */
  linkkid() {
    return `<div class="w sec kg">${crumbs('kitchen', 'My Cookbook')}<h1 style="margin-top:12px">Link your kid’s profile</h1><p>This page is for a parent or guardian. Their profile sits under yours, so you stay in charge of it.</p><form class="card g" data-pf2="link" style="margin-top:22px;max-width:640px"><label>What should we call them?<input name="n" required maxlength="16" autocomplete="off" placeholder="A nickname, like Bean"></label><p class="small">Just a nickname, please. No last names.</p><fieldset><legend>How old are they?</legend><div class="ages">${AGES.filter(
      a => a[0] !== '0'
    )
      .map(([v, t]) => `<label><input type="radio" name="a" value="${v}" required><span>${t}</span></label>`)
      .join(
        ''
      )}</div></fieldset><p class="small">Kids Mode is for cooks who are 5 and up.</p><label class="row ck"><input type="checkbox" name="ok1" required> I’m this child’s parent or legal guardian, and I’m 18 or older.</label><label class="row ck"><input type="checkbox" name="ok2" required> They’re old enough to use this device, and they have my permission to use Kids Mode on it.</label><label class="row ck"><input type="checkbox" name="ok3" required> I’ll stay in the kitchen with them whenever they cook, and I’ve read <a href="#safety">how KinCooks keeps kids safe</a>. I agree to the <a href="#terms">terms</a> and <a href="#privacy">privacy policy</a>.</label>${kp.pin ? '' : `<div class="row nw"><label>Choose a 4-digit PIN<input name="p1" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autocomplete="off"></label><label>Type it again<input name="p2" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autocomplete="off"></label></div><p class="small">Your PIN locks Kids Mode, so they can’t wander out of it.</p>`}<p role="status" id="lkMsg" style="font-weight:700"></p><button class="pri">Link their profile</button></form></div>`;
  },

  /* ---- My kids (#mykids). It’s a tab in My Cookbook now, so this opens that tab. ---- */
  mykids() {
    if (!kp.list.length) return V.linkkid();
    ktab = 'mk';
    cur = 'kitchen';
    history.replaceState(null, '', '#kitchen');
    return V.kitchen();
  },

  /* ---- My jobs, for the kid (#jobs) ---- */
  jobs() {
    if (!kids) return V.mykids();
    const t = jobsOf(kcur, ['todo']),
      c = jobsOf(kcur, ['check']),
      d = jobsOf(kcur, ['done']).sort((a, b) => b.at - a.at);
    return `<div class="w sec"><h1>My Jobs</h1><p>${t.length ? `${t.length} to do. Start with whichever one you like.` : c.length ? 'All handed in. Nice going!' : 'No jobs right now. Go cook something fun.'}</p><div class="jg" style="margin-top:22px">${[...t, ...c].map(myJob).join('')}</div>${can('plan') ? `<form class="card g" data-kj="add" style="max-width:640px;margin-top:22px"><h2>Give yourself a job</h2><label>What will you do?<input name="t" required maxlength="80" placeholder="Make the fruit salad"></label><label>Steps, one on each line<textarea name="s" rows="3" maxlength="800" placeholder="Wash the berries"></textarea></label><button class="pri">Add it</button><p class="small" role="status" id="kjMsg"></p></form>` : ''}${d.length ? `<section class="jsec"><h2>Stars: ${d.length}</h2><div class="jg">${d.slice(0, 12).map(myJob).join('')}</div></section>` : ''}</div>`;
  }
});

/* Buttons for kids’ jobs. A child can only finish their own. */
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-j]');
  if (!b) return;
  const { j, v } = b.dataset,
    t = TK[v];
  if (kids) {
    if (!t || t.kid !== kcur) return;
    if (j === 'did' && t.st === 'todo') {
      t.st = can('done') ? 'done' : 'check';
      t.again = '';
      putTask(t);
      badge('job');
      go(1);
    } else if (j === 'undo' && t.st === 'check') {
      t.st = 'todo';
      putTask(t);
      go(1);
    }
    return;
  }
  if (j === 'pick') {
    jkid = v;
    jd = {};
    jopen = 0;
    if (cur === 'kitchen' && ktab === 'mk') go(1);
  } else if (j === 'ok') {
    t.st = 'done';
    t.again = '';
    t.steps.forEach(s => (s.d = 1));
    putTask(t);
    go(1);
  } else if (j === 'edit') {
    jd = {
      id: t.id,
      kind: t.kind,
      t: t.t,
      s: t.steps.map(s => s.x).join('\n'),
      r: t.src || '',
      due: t.due,
      note: t.note
    };
    go(1);
    $('#jobForm').scrollIntoView({ block: 'center' });
    $('#jobForm [name=t]').focus();
  } else if (j === 'noedit') {
    jd = {};
    go(1);
  } else if (j === 'redo') {
    putTask({
      ...t,
      id: nid(),
      st: 'todo',
      again: '',
      due: '',
      made: Date.now(),
      steps: t.steps.map(s => ({ x: s.x }))
    });
    go(1);
  } else if (j === 'del') {
    if (b.dataset.sure) {
      dropTask(v);
      if (jd.id === v) jd = {};
      go(1);
    } else {
      b.dataset.sure = 1;
      b.textContent = 'Tap again to delete';
    }
  } else if (j === 'more') {
    jopen = 1;
    go(1);
  } else if (j === 'keepkid') {
    const c = st('k-' + jkid).cards[v];
    if (c) {
      const n = tidy({ ...c, n: c.n || kp.list.find(k => k.id === jkid)?.n }, 'kid');
      putCard(n);
      keepPop('c:' + n.id, 'Saved to your cookbook. Where should it live?');
    }
  } else if (j === 'tokid') {
    const ok = giveKid(b.dataset.k, v);
    say(b, ok ? 'Shared' : 'Couldn’t share');
  }
});

/* Ticking off a step. */
document.addEventListener('change', e => {
  const { jc, v } = e.target.dataset,
    t = TK[v];
  if (jc !== undefined && t?.steps[+jc] && t.kid === kcur && t.st === 'todo' && canDo(t.steps[+jc].x, kid())) {
    t.steps[+jc].d = e.target.checked ? 1 : 0;
    putTask(t);
    e.target.closest('label').classList.toggle('done', e.target.checked);
  }
});

/* Keeps a half-written job safe. */
document.addEventListener('input', e => {
  const f = e.target.closest('form[data-pf2=task]');
  if (f) {
    jd = { ...Object.fromEntries(new FormData(f)), id: jd.id };
    $('#jSafe').innerHTML = jobCheck(jd.t, jd.s, kp.list.find(q => q.id === jkid));
    $('#jMsg').textContent = '';
  }
});

/* Linking a kid, giving a job, sharing a recipe and sending a job back. */
document.addEventListener('submit', async e => {
  const f = e.target,
    k = f.dataset.pf2;
  if (!k || kids) return;
  const v = Object.fromEntries(new FormData(f));
  if (k === 'link') {
    const m = $('#lkMsg');
    if (!kp.pin && v.p1 !== v.p2) {
      m.textContent = 'Those PINs don’t match.';
      return;
    }
    if (!AGES.some(a => a[0] === v.a && a[0] !== '0')) return;
    if (
      !(await (kp.pin
        ? askPin('Type your PIN to link this profile.')
        : askGrown('Before you link a profile, let’s make sure a grown-up is holding the screen.')))
    )
      return;
    if (!kp.pin) await setPin(v.p1);
    const id = nid();
    kp.list.push({ id, n: clip(v.n, 16), a: v.a, ok: Date.now() });
    keepKp();
    ST['k-' + id] = blank();
    keepSt('k-' + id);
    jkid = id;
    jd = {};
    D2().close();
    location.hash = 'mykids';
  } else if (k === 'task') {
    const x = clip(v.t, 80);
    if (!x) return;
    const old = jd.id && TK[jd.id],
      who = old ? [old.kid] : v.all ? kp.list.map(q => q.id) : [jkid],
      was = new Map((old?.steps || []).map(s => [s.x, s.d]));
    /* Under 13, a risky job needs at least one safe step the kid can do. */
    const no = who.map(w => kp.list.find(q => q.id === w)).find(q => {
      const c = jobSplit(x, v.s, q);
      return ageOf(q) < 13 && !c.title && !c.ok.length;
    });
    if (no) {
      $('#jSafe').innerHTML = jobCheck(x, v.s, no);
      $('#jMsg').textContent = 'Not sent yet. Add a safe step first.';
      return;
    }
    for (const w of who) {
      const rid = v.r ? (old && old.src === v.r ? old.rid : giveKid(v.r, w)) : '',
        it = v.r && item(v.r, 'me');
      putTask({
        id: old ? old.id : nid(),
        kid: w,
        kind: KINDS[v.kind] ? v.kind : 'task',
        t: x,
        note: clip(v.note, 200),
        due: /^\d{4}-\d\d-\d\d$/.test(v.due) ? v.due : '',
        src: v.r || '',
        rid,
        rt: rid && it ? (it.r ? it.r.t : it.t) : '',
        steps: v.s
          .split('\n')
          .map(q => clip(q, 120))
          .filter(Boolean)
          .slice(0, 30)
          .map(q => ({ x: q, d: was.get(q) ? 1 : 0 })),
        st: 'todo',
        again: old?.again || '',
        made: old?.made || Date.now()
      });
    }
    jd = {};
    document.activeElement?.blur();
    go(1);
    const m = $('#jMsg');
    if (m)
      m.textContent = old
        ? 'Saved.'
        : who.length > 1
          ? 'All your kids have it now.'
          : 'They’ll see it in My Jobs.';
  } else if (k === 'give') {
    const ok = giveKid(v.r, jkid);
    document.activeElement?.blur();
    go(1);
    $('#gvMsg').textContent = ok ? 'Shared. It’s in their cookbook now.' : 'We couldn’t share that one.';
  } else if (k === 'again') {
    const t = TK[f.dataset.v];
    if (t) {
      t.st = 'todo';
      t.again = clip(v.m, 140) || 'Give it one more try.';
      putTask(t);
      document.activeElement?.blur();
      go(1);
    }
  }
});

/* A kid gives themselves a job, if their grown-up allows it. The same safety rules apply. */
document.addEventListener('submit', e => {
  const f = e.target;
  if (f.dataset?.kj !== 'add') return;
  e.preventDefault();
  if (!kids || !can('plan')) return;
  const x = clip(f.t.value, 80),
    c = jobSplit(x, f.s.value, kid());
  if (!x) return;
  if (ageOf(kid()) < 13 && !c.title && !c.ok.length) {
    $('#kjMsg').textContent = 'That one needs a grown-up. Add a step you can do, like “Wash the berries.”';
    return;
  }
  putTask({
    id: nid(),
    kid: kcur,
    kind: 'task',
    t: x,
    note: '',
    due: '',
    src: '',
    rid: '',
    rt: '',
    steps: f.s.value
      .split('\n')
      .map(q => clip(q, 120))
      .filter(Boolean)
      .slice(0, 30)
      .map(q => ({ x: q, d: 0 })),
    st: 'todo',
    again: '',
    own: 1,
    made: Date.now()
  });
  document.activeElement?.blur();
  go(1);
});
