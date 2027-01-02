/* ============================================================================
   KINCOOKS  |  THE RECIPE CARD ON EVERY RECIPE PAGE
   The photo and our own recipe card at the top of a recipe, and the pop-up with the whole recipe.
   ============================================================================
   In this file:
     ALLERGY   The allergens we name on a card.
     mins      Minutes as words, like 1 hr 20 min.
     cardData  One shape for both kinds of recipe: ours with grams (ing, st) and the cards in 03b-cards.js.
     fromCard  A recipe card as a cookbook recipe, for saving, shopping lists and printing.
     topCard   The photo with the card under it.
     cardPop   The pop-up.
   ============================================================================ */

/* The allergens we name on a card. */
const ALLERGY = { wheat: 'wheat', milk: 'milk', egg: 'eggs', nut: 'tree nuts', peanut: 'peanuts', soy: 'soy', fish: 'fish', shellfish: 'shellfish', sesame: 'sesame' };

/* Minutes as words. */
const mins = n => {
  const h = Math.floor(n / 60),
    m = n % 60;
  return [h && `${h} hr`, (m || !h) && `${m} min`].filter(Boolean).join(' ');
};

/* One shape for both kinds of recipe. */
const cardData = r => {
  if (r.ing) return { s: `${r.s} ${r.un}`, total: r.time, i: r.ing.map(x => `${amt(x, 1)} ${x.x}`), t: r.st.map(x => x[0]), al: r.al };
  const c = cardFor(r);
  if (!c) return null;
  const w = waitOf(c),
    al = cardTags(r)
      .filter(k => ALLERGY[k])
      .map(k => ALLERGY[k]);
  return {
    s: String(c.s),
    p: mins(c.p),
    c: c.c ? mins(c.c) : 'None',
    total: mins(c.p + c.c),
    w: w > c.p && w >= 30 ? (w >= 480 ? 'plus an overnight wait' : `plus about ${mins(w)} of waiting`) : '',
    i: c.i,
    t: c.t,
    al: al.join(', ')
  };
};

/* A recipe card as a cookbook recipe. */
const fromCard = r => {
  const c = cardData(r);
  return c && { t: r.t, k: r.f, n: 'the KinCooks kitchen', w: r.w, i: c.i.join('\n'), s: c.t.map((x, n) => `${n + 1}. ${x}`).join('\n'), sv: c.s, al: c.al, m: [] };
};

/* The photo with the card under it. Tap anywhere on it to open the whole recipe. */
const topCard = r => {
  const c = cardData(r);
  if (!c) return pic(r);
  return `<button type="button" class="tcard" data-tcard="${r.id}" aria-haspopup="dialog">${pic(r)}<span class="tc"><span class="tch"><b>${r.t}</b><i>Recipe card</i></span><span class="tct"><span><small>Serves</small>${c.s}</span>${c.p ? `<span><small>Prep</small>${c.p}</span><span><small>Cook</small>${c.c}</span>` : `<span><small>Time</small>${c.total}</span>`}</span><span class="tcl">${c.i
    .slice(0, 5)
    .map(x => `<span>${x}</span>`)
    .join('')}</span><span class="tcg">Open the full recipe card</span></span></button>`;
};

/* What we say about our cards, so nobody mixes them up with the linked recipe. */
const CARDNOTE = r =>
  `<p class="small">This is KinCooks’ own version, written in our own words with help from AI. ${r.url ? `It isn’t ${r.by}’s recipe, and they haven’t reviewed or endorsed it. ` : ''}Ovens, pans and ingredients vary, so use your judgment, check every label for allergens, and cook meat, fish and eggs to a safe temperature. <a href="#foodsafety">Food safety and allergies</a></p>`;

/* The pop-up with the whole recipe. */
const cardPop = id => {
  const r = rec(id),
    c = r && cardData(r);
  if (!c) return;
  pop(
    `<article class="fcard">${pic(r)}${aiNote(r.p)}<h2 id="dlg2T">${r.t}</h2><p class="small">${[r.w, FOOD[r.f][0]].filter(Boolean).join(' · ')}</p><dl class="fct"><div><dt>Serves</dt><dd>${c.s}</dd></div>${c.p ? `<div><dt>Prep</dt><dd>${c.p}</dd></div><div><dt>Cook</dt><dd>${c.c}</dd></div>` : ''}<div><dt>Total</dt><dd>${c.total}</dd></div></dl>${c.w ? `<p class="small">${c.w[0].toUpperCase() + c.w.slice(1)}.</p>` : ''}<h3>What you’ll need</h3><ul class="fci">${c.i
      .map(x => `<li><label><input type="checkbox"><span>${x}</span></label></li>`)
      .join('')}</ul><p class="small"><b>Contains:</b> ${c.al ? c.al + '.' : 'we didn’t spot a major allergen.'} Broths, sauces and spice mixes can hide some, so check every label.</p><h3>Here’s how</h3><ol class="steps">${c.t.map(x => `<li><div>${kids ? kidLine(x.replace(/&amp;/g, '&')) : x}</div></li>`).join('')}</ol><div class="row" style="margin-top:16px">${kids ? '' : `<button class="pri" data-p="shop" data-v="r:${r.id}">Add to my shopping list</button>`}<button type="button" data-tprint="${r.id}">Print it</button>${r.url && !kids ? `<a class="btn" href="${r.url}" target="_blank" rel="noopener">See ${r.by}’s version</a>` : ''}</div><hr>${CARDNOTE(r)}</article>`
  );
  D2().scrollTop = 0;
};

document.addEventListener('click', e => {
  const b = e.target.closest('[data-tcard]');
  if (b) return cardPop(b.dataset.tcard);
  const p = e.target.closest('[data-tprint]');
  if (p) {
    D2().close();
    $('.icbox [data-ic=print]')?.click();
  }
});
