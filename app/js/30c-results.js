/* ============================================================================
   KINCOOKS  |  RECIPE RESULTS
   The results under every tool that finds recipes: how many there are, filters to narrow them down, 25 to a page and page numbers at the bottom.
   ============================================================================
   In this file:
     PER      How many recipes on a page.
     RS       The filters and page each tool is on now.
     results  Fills a box with results. Each tool hands over everything that matches, best first.
     rsDraw   Draws one page of results.
   ============================================================================

   Each result is { r } for one of our recipes, or { t, f, m, cs } for a family recipe, plus:
     html   Draws its card.
     group  A heading to put it under.
     tag    What the tool’s own filter checks.
   Options:
     h      The heading.
     note   A line under the heading.
     skip   Filters this tool already has: q, meal, food, where, time.
     extra  The tool’s own filter: [label, name for all of them, { tag: name }].
     none   What to say when nothing matches at all.
   ============================================================================ */
const PER = 25;
let RS = {};
const RSNEW = { q: '', meal: '', food: '', where: '', time: '', extra: '', sort: '', page: 1 };

/* How long a dish takes, and the words it can be found by. Worked out once. */
const rsMins = x => (x.r ? MINS[busyName(x.r)] : 0) || 0;
const rsWords = new Map();
const rsText = x => {
  const k = x.r?.id;
  if (k && rsWords.has(k)) return rsWords.get(k);
  const r = x.r || x,
    s = bare([r.t, r.w, x.r ? r.d : '', ...((x.r && cardFor(r)?.i) || []), ...(r.cs || []), ...(r.cs || []).map(cuisine), ...(r.m || []), FOOD[r.f]?.[0]].join(' ').replace(/&amp;/g, '&')).toLowerCase();
  if (k) rsWords.set(k, s);
  return s;
};
const RSTIME = { 15: '15 minutes or less', 30: '30 minutes or less', 60: 'An hour or less', long: 'More than an hour' };

/* Does a result get through one filter? */
const rsHit = {
  q: (x, v) =>
    bare(v)
      .toLowerCase()
      .split(/[\s,]+/)
      .filter(Boolean)
      .every(w => rsText(x).includes(w) || (w.length > 3 && w.endsWith('s') && rsText(x).includes(w.slice(0, -1)))),
  meal: (x, v) => ((x.r || x).m || []).includes(v),
  food: (x, v) => (x.r ? inFood(x.r, v) : (x.fs || [x.f]).includes(v)),
  where: (x, v) => ((x.r || x).cs || []).some(c => (v[0] === '@' ? cuisine(c) === v.slice(1) : c === v)),
  time: (x, v) => (v === 'long' ? rsMins(x) > 60 : rsMins(x) > 0 && rsMins(x) <= +v),
  extra: (x, v) => [x.tag].flat().includes(v)
};
const rsPass = (s, but) => x => Object.keys(rsHit).every(k => k === but || !s[k] || rsHit[k](x, s[k]));

/* Hands over a tool’s matches. A new question goes back to page 1 and drops filters that no longer fit. */
const results = (id, l, o = {}) => {
  const b = $('#' + id);
  if (!b) return;
  const s = (RS[id] ??= { ...RSNEW }),
    sig = l.map(x => x.r?.id || x.t).join();
  if (s.sig !== undefined && s.sig !== sig) s.page = 1;
  Object.assign(s, { sig, l, o });
  (o.skip || []).forEach(k => (s[k] = ''));
  for (const k of ['meal', 'food', 'where', 'time', 'extra']) if (s[k] && !l.some(x => rsHit[k](x, s[k]))) s[k] = '';
  if (!l.length) {
    b.innerHTML = o.none || '<p>Nothing like that yet.</p>';
    return;
  }
  const has = k => !(o.skip || []).includes(k);
  b.innerHTML = `<div class="rs">${o.h ? `<h2>${o.h}</h2>` : ''}${o.note ? `<p>${o.note}</p>` : ''}<form class="rsbar" data-rs="${id}" role="search" aria-label="Narrow down the recipes">${has('q') ? `<label><span>Find in these recipes</span><input type="search" data-rsf="q" maxlength="60" autocomplete="off" value="${esc(s.q)}" placeholder="Lemon, soup, Mexico"></label>` : ''}<div class="rssel"></div></form><div class="rsout" tabindex="-1"></div></div>`;
  rsDraw(id);
};

/* The menus. Each choice says how many recipes it would leave. */
const rsMenus = (id, s) => {
  const o = s.o,
    menu = (k, label, any, all) => {
      if ((o.skip || []).includes(k)) return '';
      const l = s.l.filter(rsPass(s, k)),
        opt = ([v, n]) => {
          const c = l.filter(x => rsHit[k](x, v)).length;
          return c || s[k] === v ? `<option value="${esc(v)}" ${s[k] === v ? 'selected' : ''}>${n} (${c})</option>` : '';
        },
        body = all.map(a => (a.g ? (x => (x ? `<optgroup label="${a.g}">${x}</optgroup>` : ''))(a.l.map(opt).join('')) : opt(a))).join('');
      return s[k] || body.split('<option').length > 2 ? `<label>${label}<select data-rsf="${k}"><option value="">${any}</option>${body}</select></label>` : '';
    };
  return (
    (o.extra ? menu('extra', o.extra[0], o.extra[1], Object.entries(o.extra[2])) : '') +
    menu('food', 'Kind of food', 'Every kind', Object.entries(FOOD).map(([k, v]) => [k, v[0]])) +
    menu('meal', 'Meal', 'Any meal', Object.entries(MEAL).map(([k, v]) => [k, v[0]])) +
    menu('where', 'Country or cuisine', 'Everywhere', Object.entries(WORLD).map(([g, c]) => ({ g, l: [['@' + g, 'All ' + g], ...c.map(x => [x, x])] }))) +
    menu('time', 'Time', 'Any amount of time', ['15', '30', '60', 'long'].map(k => [k, RSTIME[k]])) +
    `<label>Sort by<select data-rsf="sort">${[['', o.best || 'Best match'], ['quick', 'Quickest first'], ['az', 'A to Z']].map(([v, n]) => `<option value="${v}" ${s.sort === v ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`
  );
};

/* The page numbers: the first, the last and the ones near where you are. */
const rsPages = (id, p, n) => {
  if (n < 2) return '';
  const near = innerWidth < 600 ? 1 : 2,
    show = Array.from({ length: n }, (_, i) => i + 1).filter(i => i === 1 || i === n || Math.abs(i - p) <= near || (p <= near && i <= 2 + near) || (p > n - near && i > n - 2 - near));
  let last = 0,
    h = '';
  for (const i of show) {
    if (i - last > 1) h += '<span aria-hidden="true">…</span>';
    h += `<button type="button" data-rsp="${i}" aria-label="Page ${i} of ${n}" ${i === p ? 'aria-current="page"' : ''}>${i}</button>`;
    last = i;
  }
  return `<nav class="chips rspg" data-rs="${id}" aria-label="Pages of recipes"><button type="button" data-rsp="${p - 1}" ${p === 1 ? 'disabled' : ''}>Back</button>${h}<button type="button" data-rsp="${p + 1}" ${p === n ? 'disabled' : ''}>Next</button></nav><p class="small rsof">Page ${p} of ${n}</p>`;
};

const rsDraw = id => {
  const b = $('#' + id),
    s = RS[id];
  if (!b || !s?.l || !$('.rsout', b)) return;
  const l = s.l.filter(rsPass(s));
  if (s.sort === 'quick') l.sort((x, y) => (rsMins(x) || 1e6) - (rsMins(y) || 1e6));
  if (s.sort === 'az') l.sort((x, y) => (x.r || x).t.localeCompare((y.r || y).t));
  const n = Math.max(1, Math.ceil(l.length / PER));
  s.page = Math.min(Math.max(1, s.page), n);
  const from = (s.page - 1) * PER,
    a = l.slice(from, from + PER),
    on = ['q', 'meal', 'food', 'where', 'time', 'extra'].some(k => s[k]),
    html = x => (x.html ? x.html() : busyCard(x.r)),
    groups = s.sort ? [] : [...new Set(a.map(x => x.group).filter(Boolean))];
  $('.rssel', b).innerHTML = rsMenus(id, s);
  $('.rsout', b).innerHTML = l.length
    ? `<div class="rstop"><p role="status"><b>${l.length} recipe${l.length === 1 ? '' : 's'}</b>${on ? ` of ${s.l.length}` : ''}${n > 1 ? ` on ${n} pages. Page ${s.page} shows ${from + 1} to ${from + a.length}.` : '.'}</p>${on ? `<button type="button" data-rsx="${id}">Clear filters</button>` : ''}</div>${
        groups.length
          ? groups.map(g => `<h3 class="iih">${g}</h3><div class="cards grid sk">${a.filter(x => x.group === g).map(html).join('')}</div>`).join('')
          : `<div class="cards grid${kids ? ' sk' : ''}">${a.map(html).join('')}</div>`
      }${rsPages(id, s.page, n)}`
    : `<div class="card mint"><h3>Nothing matches all of that</h3><p role="status">Take off a filter to bring some back.</p><button type="button" data-rsx="${id}" style="margin-top:12px">Clear filters</button></div>`;
  famPics();
  fill();
};

/* Filters, pages and starting over. */
const rsSet = e => {
  const k = e.target.dataset?.rsf,
    id = k && e.target.closest('[data-rs]').dataset.rs;
  if (!id || (e.type === 'input') !== (k === 'q')) return;
  RS[id][k] = e.target.value;
  RS[id].page = 1;
  rsDraw(id);
  if (k !== 'q') $(`#${id} [data-rsf="${k}"]`)?.focus({ preventScroll: true });
};
document.addEventListener('input', rsSet);
document.addEventListener('change', rsSet);
document.addEventListener('submit', e => e.target.matches('.rsbar') && e.preventDefault());
document.addEventListener('click', e => {
  const p = e.target.closest('[data-rsp]'),
    x = e.target.closest('[data-rsx]');
  if (p) {
    const id = p.closest('[data-rs]').dataset.rs;
    RS[id].page = +p.dataset.rsp;
    rsDraw(id);
    const o = $(`#${id} .rsout`);
    o.focus({ preventScroll: true });
    o.scrollIntoView();
  } else if (x) {
    const s = RS[x.dataset.rsx];
    Object.assign(s, { ...RSNEW, sort: s.sort });
    const q = $(`#${x.dataset.rsx} [data-rsf="q"]`);
    if (q) q.value = '';
    rsDraw(x.dataset.rsx);
    $(`#${x.dataset.rsx} .rsout`).focus({ preventScroll: true });
  }
});
