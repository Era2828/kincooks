/* ============================================================================
   KINCOOKS  |  SHARED RECIPE DATABASE
   Sends family recipes to your Supabase project and reads back the ones that are live.
   Uses plain web requests, so there’s nothing to install.
   ============================================================================
   In this file:
     dbOn     Is a database set up in 00-database-settings.js?
     dbAsk    One request to the database.
     fromRow  Turns a database row into a recipe, and checks every field first.
     dbLoad   Reads the live recipes.
     dbSend   Adds a recipe. Says if it’s live or waiting for approval.
     dbDrop   Takes down your own recipe, using the private key saved on this device.
     dbPhoto  Loads one recipe’s photo when it’s needed.
   ============================================================================ */

/* Is a database set up? A secret key is refused, because everyone can read this file. */
const dbOn = () =>
  /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/.test(DB_URL) && DB_KEY.length > 20 && !/^sb_secret_/.test(DB_KEY);

/* One request to the database. */
const dbAsk = async (path, body) => {
  const r = await fetch(DB_URL.replace(/\/$/, '') + '/rest/v1/' + path, {
    method: body ? 'POST' : 'GET',
    headers: {
      apikey: DB_KEY,
      ...(DB_KEY.startsWith('eyJ') ? { Authorization: 'Bearer ' + DB_KEY } : {}),
      ...(body ? { 'Content-Type': 'application/json' } : {})
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout?.(20000)
  });
  const t = await r.text(),
    j = t ? JSON.parse(t) : null;
  if (!r.ok) throw new Error(j?.message || 'The database didn’t answer.');
  return j;
};

/* Turns a database row into a recipe, and checks every field first. */
const fromRow = x => ({
  rid: /^[0-9a-f-]{36}$/.test(x.id) ? x.id : '',
  at: Date.parse(x.created_at) || 0,
  t: clip(x.title, 70),
  k: FOOD[x.category] ? x.category : 'mains',
  also: (x.also || []).filter(k => FOOD[k]).slice(0, 5),
  m: (x.meals || []).filter(k => MEAL[k]),
  cs: (x.countries || []).filter(cuisine).slice(0, 3),
  n: clip(x.cook, 40),
  w: clip(x.place, 50),
  sv: clip(x.serves, 12),
  i: clip(x.ingredients, 1500),
  s: clip(x.method, 3000),
  y: clip(x.story, 500),
  al: clip(x.allergens, 120),
  of: clip(x.version_of, 120),
  hp: !!x.has_photo
});

/* Reads the live recipes. */
const dbLoad = async () => {
  if (!dbOn()) return;
  try {
    const a = await dbAsk(
      'recipes?select=id,created_at,title,category,also,meals,countries,cook,place,serves,ingredients,method,story,allergens,version_of,has_photo&approved=is.true&order=created_at.desc&limit=1000'
    );
    posted = a.map(fromRow).filter(x => x.rid && x.t);
    refresh();
  } catch {}
};

/* Adds a recipe. Says if it’s live or waiting for approval. */
const dbSend = async x => {
  const key = [...crypto.getRandomValues(new Uint8Array(24))]
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
  const r = await dbAsk('rpc/submit_recipe', {
    p: {
      title: x.t,
      category: x.k,
      also: x.also,
      meals: x.m,
      countries: x.cs,
      cook: x.n,
      place: x.w,
      serves: x.sv,
      ingredients: x.i,
      method: x.s,
      story: x.y,
      allergens: x.al,
      version_of: x.of || '',
      agreed: x.ok || '',
      photo: x.img || ''
    },
    remove_key: key
  });
  return { rid: r.id, key, live: !!r.approved };
};

/* Takes down your own recipe, using the private key saved on this device. */
const dbDrop = x => dbAsk('rpc/remove_recipe', { recipe: x.rid, remove_key: x.key });

/* Loads one recipe’s photo when it’s needed. */
const dbPics = {},
  dbPhoto = id =>
    (dbPics[id] ??= dbAsk(`recipes?select=photo&id=eq.${encodeURIComponent(id)}`)
      .then(a => okPic(a?.[0]?.photo))
      .catch(() => ''));
