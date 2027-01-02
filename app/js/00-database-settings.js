/* ============================================================================
   KINCOOKS  |  DATABASE SETTINGS
   Paste two things from your Supabase project here, and family recipes will be shared
   with everyone who visits. Until then, they’re saved on each person’s own device.
   The full guide is in database/README.md.
   ============================================================================
     DB_URL  Your project’s address. It looks like https://abcdefgh.supabase.co
     DB_KEY  Your “publishable” key (or the older “anon public” key). It’s meant to be seen.
             Never paste a “secret” or “service_role” key here. Those can change everything.
   ============================================================================ */
const DB_URL = 'https://vgxnascdaeasnfbqhwzp.supabase.co',
  DB_KEY = 'sb_publishable_SSgD1OOykUuqnz7slXIpGA_Uzxifzju';

/* ============================================================================
   KINCOOKS PRO
   Paste your Stripe links here to start selling. One plan opens all three Pro tools: Fridge Assistant, Recipe
   Calculator and Restrictions Manager. They’re locked for everyone who hasn’t paid, and nobody can buy the plan
   until its three links are all filled in. The full guide is in database/README.md.
   ============================================================================
     once    $10 for one month. It never renews.
     month   $9 a month. It renews every month.
     year    $96 a year, paid at once, which is $8 a month. It renews every year.
     manage  Your Stripe customer portal link, where members change cards or cancel.
   These links are meant to be seen. Never paste a Stripe key (sk_… or rk_…) or a whsec_ secret in this file.
   ============================================================================ */
const PRO_LINKS = {
  once: '',
  month: '',
  year: '',
  manage: ''
};
