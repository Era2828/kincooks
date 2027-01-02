/* ============================================================================
   KINCOOKS  |  SHOPPING LIST, MY PLANS, PAYMENTS AND ORDER HISTORY
   The pages behind the links in the menu under your name.
   ============================================================================
   In this file:
     V.shopping   The shopping list (#shopping). It’s the list named “Shopping” in My Lists.
     orders       Payments the server knows about, for this account.
     ordLoad      Asks the server for them.
     billTop      The links between the three billing pages.
     V.myplans    Which Pro tools you have (#myplans).
     V.payments   How you pay, and where to change it (#payments).
     V.orders     Every payment, with receipts (#orders).

   Card details live with Stripe. KinCooks never sees them, so changing a card opens Stripe’s own page.
   ============================================================================ */

/* What the server last told us: a list, or null if we haven’t heard. */
let orders = null,
  ordFor = '',
  ordAt = 0,
  ordBad = 0;
const ordLoad = async () => {
  if (!acctOn() || !acct || acct.out) return;
  ordAt = Date.now();
  try {
    const a = await acctAsk('rpc/pro_orders_read', {});
    if (!Array.isArray(a)) throw 0;
    orders = a;
    ordBad = 0;
  } catch {
    ordBad = 1;
  }
  ordFor = acct?.uid || '';
  if (['orders', 'payments'].includes(cur) && !typing()) go(1);
};

/* Stripe’s page for cards and plans. */
const billLink = t => {
  const u = proUrl(PRO_LINKS.manage);
  return u ? `<a class="btn pri" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>` : '';
};

const PLANN = { month: 'Monthly plan', year: 'Yearly plan', once: 'One month' };
const cash = (c, m) => {
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: String(m || 'usd').toUpperCase() }).format(c / 100);
  } catch {
    return '$' + (c / 100).toFixed(2);
  }
};

/* The top of each billing page, or a sign-in box. */
const billPage = (k, t, lead, body) =>
  `<div class="w sec"><h1>${t}</h1><p>${lead}</p><nav class="chips ttabs" aria-label="Plans and payments" style="margin-top:18px">${[
    ['myplans', 'My Plans'],
    ['payments', 'Payments'],
    ['orders', 'Order History']
  ]
    .map(([h, n]) => `<a href="#${h}"${h === k ? ' aria-current="page"' : ''}>${n}</a>`)
    .join('')}</nav>${
    acct && !acct.out
      ? body()
      : `<div class="card mint" style="margin-top:20px"><h2>Sign in to see this</h2><p>Your plans and payments are kept with your free KinCooks account.</p><button class="pri" data-bill="in" data-v="${k}" style="margin-top:12px">Sign In or Create an Account</button></div>`
  }</div>`;

Object.assign(V, {
  /* ---- Shopping list (#shopping) ---- */
  shopping() {
    const l = st('me').lists.find(x => x.n === 'Shopping') || { id: '', i: [] },
      left = l.i.filter(x => !x.ok).length,
      got = l.i.length - left;
    return `<div class="w sec"><h1>Shopping List</h1><p>${l.i.length ? `${left} to get${got ? `, ${got} in the cart` : ''}.` : 'Tap “Add to my shopping list” on any recipe, or type something below.'}</p><section class="card" style="max-width:680px;margin-top:20px"><form class="row nw" data-bf="shop"><input name="t" required maxlength="100" autocomplete="off" aria-label="Add to my shopping list" placeholder="2 onions"><button class="pri">Add</button></form><div style="margin-top:12px">${l.i.map((x, n) => `<div class="li"><label class="row ck ${x.ok ? 'done' : ''}"><input type="checkbox" data-pc="tick" data-l="${l.id}" data-v="${n}" ${x.ok ? 'checked' : ''}> ${esc(x.t)}</label><button data-p="delli" data-l="${l.id}" data-v="${n}" aria-label="Remove ${esc(x.t)}">×</button></div>`).join('')}</div>${l.i.length ? `<div class="row" style="margin-top:16px"><button data-bill="got">Remove what’s checked off</button><button data-bill="copy">Copy the list</button><button data-bill="clear">Clear the whole list</button></div>` : ''}</section><p style="margin-top:20px"><a href="#kitchen" data-me="tab" data-v="lists">See all my lists</a></p></div>`;
  },

  /* ---- My Plans (#myplans) ---- */
  myplans: () =>
    billPage('myplans', 'My Plans', 'The Pro tools you have, and when each one renews or ends.', () => {
      if (proAt < Date.now() - 60000) proLoad();
      const any = Object.keys(PRODS).some(p => proHas(p) && proMine(p).renews);
      return `<div class="g two" style="margin-top:20px">${Object.entries(PRODS)
        .map(([p, x]) => {
          const m = proMine(p),
            has = proHas(p);
          return `<section class="card g${has ? ' mint' : ''}"><div><h2>${x.name}</h2><p>${has ? `<b>${PLANN[m.plan] || 'Pro'}.</b> ${m.renews ? `Renews on or around ${proDay(m.until)}.` : `Yours until ${proDay(m.until)}. It won’t renew.`}` : m.until ? `Your plan ended on ${proDay(m.until)}.` : `You don’t have this one yet. ${x.short}`}</p></div><div class="row">${has ? `<a class="btn pri" href="#${x.open}">Open it</a>` : `<a class="btn" href="#${x.page}">${proOn(p) ? 'See the plans' : 'Take a look'}</a>`}</div></section>`;
        })
        .join('')}</div>${any ? `<section class="card g" style="margin-top:20px"><h2>Change or cancel</h2><p>You can switch or cancel on Stripe’s page with the email from your receipt. After you cancel, you keep the tool until the end of the time you’ve paid for.</p>${billLink('Manage my plans') || `<a class="btn" href="${CONTACT}" target="_blank" rel="noopener">Ask us to change it</a>`}<p class="small">Deleting your KinCooks account doesn’t stop the payments. Cancel your plans first.</p></section>` : ''}<p class="small" style="margin-top:18px">Everything else on KinCooks is free, with no plan needed.</p>`;
    }),

  /* ---- Payments (#payments) ---- */
  payments: () =>
    billPage('payments', 'Payments', 'How you pay, and where to change it.', () => {
      if (proAt < Date.now() - 60000) proLoad();
      const next = Object.keys(PRODS).filter(p => proHas(p) && proMine(p).renews),
        btn = billLink('Update my payment method');
      return `<div class="g two" style="margin-top:20px;align-items:start"><section class="card g"><h2>Coming up</h2>${next.length ? next.map(p => `<div class="li"><div><b>${PRODS[p].name}</b><p class="small">${PLANN[proMine(p).plan]}, around ${proDay(proMine(p).until)}</p></div><b>$${PRODS[p][proMine(p).plan] || ''}</b></div>`).join('') + '<p class="small">Tax may be added. Your receipt shows the exact amount.</p>' : '<p>No payments are scheduled.</p>'}</section><section class="card g"><h2>Payment method</h2><p>Stripe keeps your card or wallet, and KinCooks never sees the number. Stripe shows the ways you can pay at checkout.</p>${btn ? `${btn}<p class="small">Use the email from your receipt to sign in there.</p>` : '<p class="small">Plans aren’t on sale yet, so there’s nothing to set up. When they open, you’ll be able to change your card here.</p>'}</section></div><section class="card mint" style="margin-top:20px"><h2>Something look wrong?</h2><p><a href="${CONTACT}" target="_blank" rel="noopener">Tell us</a> and include the email on your receipt, and we’ll sort it out. Please don’t send a card number.</p></section>`;
    }),

  /* ---- Order History (#orders) ---- */
  orders: () =>
    billPage('orders', 'Order History', 'Every KinCooks Pro payment on this account.', () => {
      if (ordFor !== acct.uid) orders = null;
      if (ordFor !== acct.uid || ordAt < Date.now() - 60000) ordLoad();
      const a = orders || [];
      return a.length
        ? `<div class="card" style="margin-top:20px;overflow-x:auto"><table class="ordt"><thead><tr><th scope="col">Date</th><th scope="col">What</th><th scope="col">Amount</th><th scope="col">Receipt</th></tr></thead><tbody>${a.map(o => `<tr><td>${proDay(o.at)}</td><td><b>${PRODS[o.product]?.name || 'KinCooks Pro'}</b><br><span class="small">${PLANN[o.plan] || ''}</span></td><td>${cash(+o.cents || 0, o.currency)}</td><td>${/^https:\/\/invoice\.stripe\.com\//.test(o.link || '') ? `<a href="${esc(o.link)}" target="_blank" rel="noopener">View</a>` : '<span class="small">In your email</span>'}</td></tr>`).join('')}</tbody></table></div><p class="small" style="margin-top:12px">Refunds show up on Stripe’s page and on your card statement.</p>`
        : `<div class="card mint" style="margin-top:20px"><h2>${ordBad && proAny() ? 'We couldn’t load your orders' : orders || !proAny() ? 'No orders yet' : 'Looking for your orders…'}</h2><p>${ordBad && proAny() ? 'Try again in a minute. Stripe also emailed you a receipt for each one.' : 'When you buy a Pro tool, each payment shows up here with its receipt.'}</p><div class="row" style="margin-top:12px"><a class="btn" href="#pro">Look at Recipe Calculator</a><a class="btn" href="#prodiet">Look at Restrictions Manager</a></div></div>`;
    })
});

/* Taps. */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-bill]');
  if (!b || kids) return;
  const a = b.dataset.bill;
  if (a === 'in') {
    save('prowant', b.dataset.v);
    location.hash = 'account';
    return;
  }
  const l = listFor('', 'Shopping', 'me');
  if (a === 'copy') {
    clipTo(b, l.i.filter(x => !x.ok).map(x => x.t).join('\n'));
    return;
  }
  if (a === 'clear' && !b.dataset.sure) {
    b.dataset.sure = 1;
    b.textContent = 'Tap again to clear it';
    return;
  }
  l.i = a === 'clear' ? [] : l.i.filter(x => !x.ok);
  keepSt('me');
  go(1);
});
document.addEventListener('submit', e => {
  if (e.target.dataset?.bf !== 'shop') return;
  e.preventDefault();
  const t = clip(e.target.t.value, 100);
  if (!t) return;
  const l = listFor('', 'Shopping', 'me');
  l.i.push({ t });
  l.i = l.i.slice(-150);
  keepSt('me');
  go(1);
  $('form[data-bf=shop] input')?.focus({ preventScroll: true });
});
