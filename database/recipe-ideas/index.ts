/* ============================================================================
   KINCOOKS  |  WHICH RECIPES SOUND LIKE THIS?
   Runs on Supabase. Fridge Assistant and Restrictions Manager send what sounds good, like
   “cozy and spicy for a cold night,” and get back how close each recipe is.
   ============================================================================
   How it works:
     1. The AI built into Supabase (gte-small) turns the words into numbers that stand for their meaning.
     2. It compares them with the numbers for every recipe, kept in “ai_models” under “recipe-ideas”.
     3. New recipes are read from the site’s own list (app/data/recipe-words.json), a few at a time.
   It only sorts. It never decides what’s safe for an allergy, and nothing people type is kept.
   After adding recipes, run “node database/recipe-ideas/make-words.js” to refresh the list.
   ============================================================================ */
import 'jsr:@supabase/functions-js/edge-runtime.d.ts';
import { withSupabase } from 'npm:@supabase/server@^1';

const LIST = 'https://era2828.github.io/kincooks/app/data/recipe-words.json';
const ai = new Supabase.ai.Session('gte-small');
type Row = { t: string; v: number[] };
let known: Record<string, Row> | null = null;
let list: Record<string, string> | null = null;
let listAt = 0;

const read = async (s: string) => (await ai.run(s, { mean_pool: true, normalize: true })) as number[];

export default {
  fetch: withSupabase({ auth: 'publishable' }, async (req: Request, ctx) => {
    try {
      const { q } = await req.json().catch(() => ({}));
      const text = String(q || '').replace(/\s+/g, ' ').trim().slice(0, 200);
      if (!text) return Response.json({ ok: false, reason: 'empty' });
      const db = ctx.supabaseAdmin.from('ai_models');

      if (!known) {
        const { data, error } = await db.select('model').eq('name', 'recipe-ideas').maybeSingle();
        if (error) throw error;
        known = (data?.model as Record<string, Row>) || {};
      }
      if (!list || Date.now() - listAt > 36e5) {
        const r = await fetch(LIST, { signal: AbortSignal.timeout(6000) });
        if (r.ok) {
          list = await r.json();
          listAt = Date.now();
        }
      }

      /* Learn a few new or changed recipes each time, until there are none left. */
      const fresh = Object.entries(list || {}).filter(([id, t]) => known![id]?.t !== t);
      if (fresh.length) {
        for (const [id, t] of fresh.slice(0, 10))
          known[id] = { t, v: (await read(t.slice(0, 300))).map(x => Math.round(x * 1000)) };
        const { error } = await db.upsert({ name: 'recipe-ideas', model: known });
        if (error) throw error;
      }

      const v = await read(text);
      const scores: Record<string, number> = {};
      for (const id in known)
        if (!list || list[id]) scores[id] = Math.round(known[id].v.reduce((s, x, i) => s + x * v[i], 0)) / 1000;
      return Response.json({ ok: true, scores, left: Math.max(0, fresh.length - 10) });
    } catch (e) {
      console.error(e);
      return Response.json({ ok: false, reason: 'busy' });
    }
  })
};
