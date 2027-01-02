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
   Paste your Stripe links here to start selling. Each tool is locked for everyone who hasn’t paid, and it
   can’t be bought until its three links are all filled in. The full guide is in database/README.md.
   ============================================================================
     calc    Recipe Calculator: $5 a month, $6 for one month, or $48 a year.
     diet    Restrictions Manager: $6 a month, $8 for one month, or $60 a year.
     manage  Your Stripe customer portal link, where members change cards or cancel.
   In each one, month renews every month, once never renews, and year renews every year.
   These links are meant to be seen. Never paste a Stripe key (sk_… or rk_…) or a whsec_ secret in this file.
   ============================================================================ */
const PRO_LINKS = {
  calc: { month: '', once: '', year: '' },
  diet: { month: '', once: '', year: '' },
  manage: ''
};
