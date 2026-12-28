/* ============================================================================
   KINCOOKS  |  IS THIS A FOOD VIDEO?
   Runs on Supabase. The recipe form sends a YouTube or TikTok link, and this decides if it’s about food.
   ============================================================================
   How it decides:
     1. Only YouTube and TikTok video links get in.
     2. It asks YouTube or TikTok for the video’s title and channel name. It can’t watch the video itself.
     3. The AI built into Supabase (gte-small) reads the title. WEIGHTS turns that into a score from 0 to 1.
        They were learned from 390 titles, half of them about food.
     4. NEVER stops things like games, music and diet pills. FOODY settles close calls and other alphabets.
     5. The answer is saved in “checked_videos”. The database only accepts videos with a yes there.
   ============================================================================ */
import 'jsr:@supabase/functions-js/edge-runtime.d.ts';
import { withSupabase } from 'npm:@supabase/server@^1';

const model = new Supabase.ai.Session('gte-small');
const BIAS = -1.06;
const WEIGHTS = [44,69,-24,-18,-106,-95,46,-4,-117,-51,-90,-98,-54,8,106,-190,14,81,32,-156,79,-28,-16,-5,73,115,12,111,26,-101,109,39,-4,-99,-25,17,110,-94,84,-39,131,20,61,-10,-38,28,-124,97,78,13,-100,38,50,-90,60,79,-19,-176,-44,-19,-2,16,-6,61,-79,-102,-2,163,-73,14,-9,95,90,100,-33,-28,-44,24,-177,137,-12,127,38,51,-117,-46,5,24,101,-5,48,1,60,-25,-39,15,-50,27,-22,-104,-32,-31,6,-66,-92,124,-70,-33,25,52,-63,3,-76,33,52,-95,187,-48,-72,75,-43,12,-56,-2,49,52,-145,-79,-27,111,-22,-104,173,-51,24,84,56,-56,-8,-125,-33,-150,60,-12,35,-45,-58,108,4,-61,-8,-33,-69,-34,59,30,-132,6,69,-34,-46,-37,-33,1,-10,4,-11,83,83,-33,123,74,-3,0,21,116,36,-7,-37,56,89,121,-16,11,89,-6,57,-56,-111,26,-70,13,12,84,67,16,24,42,135,18,32,-16,-113,-96,188,-121,29,35,71,51,21,67,10,73,10,187,176,24,14,-18,162,-166,-121,105,54,-36,-30,52,17,-86,-23,-13,-47,-102,30,-15,202,44,8,68,-24,145,45,20,4,41,106,85,95,5,-51,-11,-109,10,43,-44,45,-109,-7,-12,-95,29,39,170,-39,-3,-102,62,-59,162,-50,28,33,-114,82,-51,5,-25,21,83,-52,-92,-45,-109,115,-3,44,-29,149,45,33,-8,109,-8,5,-71,-119,-27,20,-3,-59,-44,61,21,-41,80,8,4,41,-38,45,-50,-2,4,4,-67,56,57,43,-103,246,-47,-79,126,-29,-178,-40,-71,-2,84,-62,137,-95,48,-87,-205,16,-12,-126,-76,-60,-57,17,-121,-37,20,-63,-201,119,27,-106,72,-34,104,21,51,-146,-94,7,-95,1,-210,-96,-108,-153,-76,-25,82,-5,119,-52,-14,18,5,-79,-76,31,-70,63,5,21,-33,107,-41];

/* Never on a recipe, whatever the score. */
const NEVER =
  /\b(gameplay|playthrough|speedrun|simulator|minecraft|roblox|fortnite|gta|lyrics?|karaoke|official (music |lyric )?(video|audio|mv)|movie trailer|official trailer|crypto|bitcoin|forex|casino|betting|make money|earn money|passive income|gift ?cards?|porn\w*|xxx|nsfw|onlyfans|sexy|nudes?|naked|twerk\w*|vap(e|es|ing)|weed|cannabis|marijuana|thc|cocaine|meth|magic mushrooms?|shrooms|weight ?loss|lose weight|fat ?loss|belly fat|diet pills?|keto pills?|detox|thinspo|pro ?ana|suicide|murder|gore)\b/;

/* Words that are nearly always about food, with accents taken off. */
const FOODY =
  /\b(recipes?|receitas?|recetas?|ricett[ae]|recettes?|rezepte?|resep|przepis|tarif|cook|cooks|cooked|cooking|cocina\w*|cozinh\w*|cucina\w*|cuisine|cuisiner|kochen|baking|baked|backen|bakery|chefs?|kitchen recipe|homemade|street food|foodie|foodtok|food|foods|mukbang|comida|dishes|breakfast|lunch|dinner|dessert|appetizers?|tapas|bbq|barbecue|soups?|stews?|curry|sauce|noodles?|dumplings?|tamales?|tacos?|enchiladas?|pupusas?|arepas?|empanadas?|burritos?|ajiaco|sancocho|mole|pozole|feijoada|ceviche|paella|gazpacho|carbonara|lasagn[ae]|risotto|gnocchi|ravioli|spaghetti|pasta|pizza|focaccia|tiramisu|cannoli|croissants?|crepes?|ratatouille|cassoulet|schnitzel|strudel|goulash|pierogi|borscht|pelmeni|vareniki|baklava|hummus|falafel|shawarma|kebabs?|tagine|couscous|jollof|fufu|egusi|suya|injera|wat|biryani|dosa|idli|samosas?|roti|rotis|naan|chapati|chole|bhature|paneer|dal|masala|pho|banh|bun cha|nau an|satay|rendang|nasi goreng|laksa|adobo|lumpia|pancit|sinigang|ramen|sushi|udon|tempura|okonomiyaki|onigiri|mochi|bibimbap|kimchi|tteokbokki|bulgogi|hot ?pot|dim sum|congee|mapo|wontons?|gumbo|jambalaya|etouffee|cornbread|biscuits and gravy|casseroles?|meatloaf|sourdough|cookies recipe|brownies?|cheesecake|cupcakes?|poutine|pavlova)\b|料理|レシピ|食べ|ごはん|弁当|食谱|食譜|美食|做饭|做法|家常菜|小吃|요리|레시피|먹방|음식|рецепт|готовим|кухня|вкусн|طبخ|وصفة|اكل|أكل|مطبخ|रेसिपी|खाना|สูตร|อาหาร|מתכון|συνταγ/;

/* The one true address of a video, or nothing if it isn’t one. */
const tidy = (v: string) => {
  let u: URL;
  try {
    u = new URL(/^https?:\/\//i.test(v) ? v : 'https://' + v);
  } catch {
    return '';
  }
  const h = u.hostname.toLowerCase().replace(/^(www|m|music)\./, '');
  const y =
    h === 'youtu.be'
      ? u.pathname.slice(1)
      : h === 'youtube.com'
        ? u.searchParams.get('v') || u.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]+)/)?.[1] || ''
        : '';
  if (/^[\w-]{11}$/.test(y)) return 'https://www.youtube.com/watch?v=' + y;
  const t = h === 'tiktok.com' && u.pathname.match(/^\/(@[\w.-]{1,40})\/video\/(\d{8,25})/);
  return t ? `https://www.tiktok.com/${t[1]}/video/${t[2]}` : '';
};

/* TikTok’s short share links. Follows them, but only ever to TikTok. */
const unshorten = async (v: string) => {
  let at = /^https?:\/\//i.test(v) ? v : 'https://' + v;
  for (let n = 0; n < 4; n++) {
    let u: URL;
    try {
      u = new URL(at);
    } catch {
      return '';
    }
    if (!/^(www\.|m\.|vm\.|vt\.)?tiktok\.com$/i.test(u.hostname) || u.port) return '';
    if (tidy(u.href)) return tidy(u.href);
    if (!/^\/(t\/)?[\w-]{5,20}\/?$/.test(u.pathname)) return '';
    const r = await fetch('https://' + u.hostname + u.pathname, { redirect: 'manual', signal: AbortSignal.timeout(6000) });
    await r.body?.cancel();
    const to = r.headers.get('location');
    if (!to) return '';
    at = new URL(to, u).href;
  }
  return '';
};

/* Asks YouTube or TikTok what the video is called. */
const about = async (url: string) => {
  const r = await fetch(
    (url.includes('tiktok') ? 'https://www.tiktok.com/oembed?url=' : 'https://www.youtube.com/oembed?format=json&url=') +
      encodeURIComponent(url),
    { signal: AbortSignal.timeout(8000) }
  );
  if (!r.ok) return null;
  const j = await r.json().catch(() => null);
  if (!j) return null;
  /* TikTok sometimes leaves the title empty but puts the caption in the player code. */
  const cap = String(j.html || '').match(/<p>([\s\S]*?)<\/p>/)?.[1]?.replace(/<[^>]+>/g, ' ') || '';
  return { title: String(j.title || cap).replace(/\s+/g, ' ').trim().slice(0, 300), by: String(j.author_name || '').slice(0, 80) };
};

/* Is it about food? */
const isFood = async (title: string, by: string) => {
  const words = (title + ' ' + by).normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC').toLowerCase();
  const v = (await model.run(title, { mean_pool: true, normalize: true })) as number[];
  const score = 1 / (1 + Math.exp(-(BIAS + v.reduce((s, x, i) => s + (x * WEIGHTS[i]) / 100, 0))));
  const foody = FOODY.test(words);
  /* The AI only reads our alphabet well, so other alphabets need a food word. */
  const letters = title.match(/\p{L}/gu)?.length || 0;
  const latin = title.match(/\p{Script=Latin}/gu)?.length || 0;
  const ok = !NEVER.test(words) && (latin < letters / 2 ? foody : score >= 0.6 || (score >= 0.25 && foody));
  return { ok, score: Math.round(score * 100) / 100 };
};

export default {
  fetch: withSupabase({ auth: 'publishable' }, async (req: Request, ctx) => {
    const say = (ok: boolean, reason: string, more = {}) => Response.json({ ok, reason, ...more });
    try {
      const { url: raw } = await req.json().catch(() => ({}));
      const given = String(raw || '').trim();
      if (!given || given.length > 500) return say(false, 'link');
      const url = tidy(given) || (await unshorten(given));
      if (!url) return say(false, 'link');

      /* Checked before? Then we already know. */
      const db = ctx.supabaseAdmin.from('checked_videos');
      const { data: old, error } = await db.select('ok,title').eq('url', url).maybeSingle();
      if (error) throw error;
      if (old) return say(old.ok, old.ok ? 'food' : 'notfood', { url, title: old.title });

      /* A brake on misuse: 100 new videos an hour. */
      const { count } = await ctx.supabaseAdmin
        .from('checked_videos')
        .select('url', { count: 'exact', head: true })
        .gt('checked_at', new Date(Date.now() - 36e5).toISOString());
      if ((count ?? 0) >= 100) return say(false, 'busy');

      const a = await about(url);
      if (!a) return say(false, 'missing');
      if (!a.title) return say(false, 'untitled');
      const { ok, score } = await isFood(a.title, a.by);
      const saved = await ctx.supabaseAdmin.from('checked_videos').upsert({ url, ok, score, title: a.title, channel: a.by });
      if (saved.error) throw saved.error;
      return say(ok, ok ? 'food' : 'notfood', { url, title: a.title });
    } catch (e) {
      console.error(e);
      return say(false, 'busy');
    }
  })
};
