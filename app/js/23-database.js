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
     dbSend   Sends a recipe to be checked by AI, sorted into sections and added.
     dbDrop   Takes down your own recipe, using the private key saved on this device.
     dbPhoto  Loads one recipe’s photo when it’s needed.
     dbMore   Loads photos 2 to 10 when someone opens the recipe.
     dbCall   Asks one of our server’s helpers to do something.
     dbVideo  Asks our server if a video is about food.
     dbRate   Gives a shared recipe 1 to 5 stars.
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
    signal: AbortSignal.timeout?.(body ? 60000 : 20000)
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
  hp: !!x.has_photo,
  pn: Math.min(10, +x.photo_count || 0),
  vid: vidOf(x.video || '')?.u || '',
  rc: Math.max(0, +x.rating_count || 0),
  rs: Math.max(0, +x.rating_sum || 0)
});

/* Reads the live recipes. */
const dbLoad = async () => {
  if (!dbOn()) return;
  try {
    const a = await dbAsk(
      'recipes?select=id,created_at,title,category,also,meals,countries,cook,place,serves,ingredients,method,story,allergens,version_of,has_photo,photo_count,video,rating_count,rating_sum&approved=is.true&order=created_at.desc&limit=1000'
    );
    posted = a.map(fromRow).filter(x => x.rid && x.t);
    refresh();
  } catch {}
};

/* One request to a helper on our server. */
const dbCall = async (name, body, ms = 30000) => {
  const r = await fetch(DB_URL.replace(/\/$/, '') + '/functions/v1/' + name, {
    method: 'POST',
    headers: { apikey: DB_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout?.(ms)
  });
  if (!r.ok) throw new Error();
  return r.json();
};

/* Sends a recipe to be checked by AI, sorted into the right sections and added. If it’s turned away, “no” says why. */
const dbSend = async x => {
  const key = [...crypto.getRandomValues(new Uint8Array(24))]
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
  const r = await dbCall(
    'add-recipe',
    {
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
        photo: x.img || '',
        photos: x.imgs || [],
        video: x.vid || ''
      },
      remove_key: key
    },
    90000
  );
  if (!r.ok) return { no: r.reason || 'busy', message: r.message };
  return { rid: r.id, key, live: !!r.approved, to: r.sections };
};

/* Takes down your own recipe, using the private key saved on this device. */
const dbDrop = x => dbAsk('rpc/remove_recipe', { recipe: x.rid, remove_key: x.key });

/* Loads one recipe’s photo when it’s needed. */
const dbPics = {},
  dbPhoto = id =>
    (dbPics[id] ??= dbAsk(`recipes?select=photo&id=eq.${encodeURIComponent(id)}`)
      .then(a => okPic(a?.[0]?.photo))
      .catch(() => ''));

/* Loads photos 2 to 10 when someone opens the recipe. */
const dbMores = {},
  dbMore = id =>
    (dbMores[id] ??= dbAsk(
      `recipe_photos?select=photo&recipe_id=eq.${encodeURIComponent(id)}&order=n&limit=9`
    )
      .then(a => a.map(x => okPic(x.photo)).filter(Boolean))
      .catch(() => {
        delete dbMores[id];
        return [];
      }));

/* Asks our server if a video is about food. The database checks the answer again, so nobody can skip this. */
const dbVideo = url => dbCall('check-video', { url });

/* Gives a shared recipe 1 to 5 stars. This device’s private key means it counts once, and you can change your mind. */
const dbRate = async (x, stars) => {
  let k = load('rk', '');
  if (!/^[0-9a-f]{48}$/.test(k)) {
    k = [...crypto.getRandomValues(new Uint8Array(24))].map(b => b.toString(16).padStart(2, '0')).join('');
    save('rk', k);
  }
  const r = await dbAsk('rpc/rate_recipe', { recipe: x.rid, stars, rater_key: k });
  save('rated', { ...load('rated', {}), [x.rid]: stars });
  posted.filter(y => y.rid === x.rid).forEach(y => Object.assign(y, { rc: r.count, rs: r.sum }));
};
