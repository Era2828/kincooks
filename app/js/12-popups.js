/* ============================================================================
   KINCOOKS  |  POP-UPS
   The Organize window, the grown-up check and the PIN check.
   ============================================================================
   In this file:
     D2            The pop-up window.
     popX          The X in the top right corner of a pop-up.
     pop           Opens the pop-up with some content.
     keepPop       The Organize window: favorites, libraries, lists and sharing.
     askGrown      Grown-up check: birth year and a sum. The birth year is not saved.
     tries, lockT  Slows down PIN guessing.
     askPin        Asks for the grown-up PIN.
     setPin        Saves a scrambled copy of the PIN, never the PIN itself.
   ============================================================================ */

/* The pop-up window. */
const D2 = () => $('#dlg2');

/* The X in the top right corner of a pop-up. */
const popX = '<button type="button" class="popx" aria-label="Close">×</button>';

/* Opens the pop-up with some content. */
const pop = h => {
  D2().innerHTML = popX + h + '<div class="row" style="margin-top:18px"><button data-p="popx">Done</button></div>';
  if (!D2().open) D2().showModal();
};

/* The Organize window: favorites, libraries, lists and sharing. */
function keepPop(k, msg = '') {
  const x = item(k);
  if (!x) return;
  const s = st(),
    on = s.put[k] || [];
  const cs = ST.me.circles,
    can = kids ? kp.share && cs.length && !acctOn() : cs.length,
    sendable = x.c || x.r?.ing;
  pop(`<h2 id="dlg2T">${x.r ? x.r.t : esc(x.t)}</h2><p class="small" role="status">${esc(msg) || (kids ? 'Where should it live?' : 'Put it wherever makes sense to you. It can live in more than one place.')}</p>
 ${movePick(x)}
 <button data-p="fav" data-v="${esc(k)}" aria-pressed="${!!s.fav[k]}" style="margin:12px 0">${heart(s.fav[k])} ${s.fav[k] ? 'In my favorites' : 'Add to my favorites'}</button>
 <h3>${Books()}</h3>${s.libs.map(l => `<label class="row ck"><input type="checkbox" data-pc="put" data-v="${esc(k)}" data-l="${l.id}" ${on.includes(l.id) ? 'checked' : ''}> ${esc(l.n)}</label>`).join('') || `<p class="small">No ${books()} yet. Name your first one.</p>`}
 <form class="row nw" data-pf="newlib" data-v="${esc(k)}"><input name="n" required maxlength="40" aria-label="New ${book()} name" placeholder="${kids ? 'Yummy breakfasts' : 'Sunday dinners'}"><button>Make it</button></form>
 <h3 style="margin-top:18px">Add to a list</h3><div class="row">${s.lists.map(l => `<button data-p="tolist" data-v="${esc(k)}" data-l="${l.id}">${esc(l.n)}</button>`).join('')}<button data-p="tolist" data-v="${esc(k)}" data-l="">${s.lists.some(l => l.n === 'Want to make') ? '' : 'Want to make'}</button></div>
 ${kinSend(k)}
 ${sendable && can ? `<h3 style="margin-top:18px">Send it to a circle</h3><form class="g" data-pf="send" data-v="${esc(k)}" style="gap:10px"><label>Who gets it?<select name="c">${cs.map((c, n) => `<option value="${n}">${esc(c.n)}</option>`).join('')}</select></label><label>A little note<input name="note" maxlength="200" placeholder="Grandma would love this one"></label><button class="pri">${kids ? 'Ask my grown-up to send it' : 'Send it'}</button></form>` : ''}
 ${kids || !sendable || !kp.list.length ? '' : `<h3 style="margin-top:18px">Share it with my kids</h3><div class="row">${kp.list.map(q => `<button data-j="tokid" data-v="${q.id}" data-k="${esc(k)}">${esc(q.n)}</button>`).join('')}</div>`}
 ${kids || !sendable ? '' : `<h3 style="margin-top:18px">Send it another way</h3><div class="row"><button data-p="copytext" data-v="${esc(k)}">Copy as text</button><button data-p="copycode" data-v="${esc(k)}">Copy recipe code</button></div><p class="small">Paste the text anywhere. The code goes in someone else’s My Cookbook, under My Circles.</p>`}
 ${kids || sendable ? '' : `<p class="small" style="margin-top:14px">This recipe lives on ${x.r.who ? 'Food.com' : x.r.by + '’s site'}, so share it with its link from the recipe page.</p>`}`);
  const empty = $('[data-p=tolist][data-l=""]', D2());
  if (empty && !empty.textContent) empty.remove();
}

/* Grown-up check: birth year and a sum. The birth year is not saved. */
const askGrown = why =>
  new Promise(ok => {
    ask?.(false);
    const a = 13 + Math.floor(Math.random() * 7),
      b = 6 + Math.floor(Math.random() * 4);
    ask = v => {
      ask = null;
      ok(v);
    };
    D2().innerHTML = `${popX}<h2 id="dlg2T">Grown-ups only</h2><p>${why}</p><form class="g" data-pf="grown" data-x="${a * b}" style="margin-top:14px"><label>What year were you born?<input name="y" autofocus inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autocomplete="off"></label><label>What is ${a} × ${b}?<input name="m" inputmode="numeric" pattern="[0-9]+" required autocomplete="off"></label><p class="small">We check this once and don’t keep your birth year.</p><p class="small" role="status" id="gMsg"></p><div class="row"><button class="pri">I’m the grown-up</button><button type="button" data-p="popx">Go back</button></div></form>`;
    if (!D2().open) D2().showModal();
  });

/* Slows down PIN guessing. */
let tries = 0,
  lockT = 0;

/* Asks for the grown-up PIN. */
const askPin = why =>
  new Promise(ok => {
    if (!kp.pin) return ok(true);
    ask?.(false);
    ask = v => {
      ask = null;
      ok(v);
    };
    D2().innerHTML = `${popX}<h2 id="dlg2T">Grown-up check</h2><p>${why}</p><form class="g" data-pf="pin" style="margin-top:14px"><label>Grown-up PIN<input name="p" autofocus type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autocomplete="off"></label><p class="small" role="status" id="pinMsg"></p><div class="row"><button class="pri">OK</button><button type="button" data-p="popx">Go back</button><button type="button" data-p="forgot">I forgot the PIN</button></div></form>`;
    if (!D2().open) D2().showModal();
  });

/* Saves a scrambled copy of the PIN, never the PIN itself. */
const setPin = async p => {
  kp.salt = nid();
  kp.pin = await sha(kp.salt + p);
};

/* The X closes any pop-up, and so does a click outside the box. The press has to start
   outside too, so dragging to select text inside never closes it by accident. */
const outside = e => {
  if (e.target.nodeName !== 'DIALOG') return null;
  const r = e.target.getBoundingClientRect();
  return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom ? e.target : null;
};
let pressed = null;
document.addEventListener('pointerdown', e => (pressed = outside(e)));
document.addEventListener('click', e => {
  const d = e.target.closest?.('.popx')?.closest('dialog') || (pressed && outside(e) === pressed ? pressed : null);
  pressed = null;
  if (d?.open) d.close();
});
