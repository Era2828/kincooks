/* ============================================================================
   KINCOOKS  |  ACCOUNTS
   Runs on Supabase. Makes accounts, confirms emails, resets passwords and deletes accounts.
   Signing in itself is done by Supabase’s own sign-in, and passwords are stored scrambled (bcrypt) there.
   ============================================================================
   The rules for each request are in core.ts. This file connects them to Supabase.
   Email needs the secrets listed in ../mail.ts. Until they’re there, new accounts open right away with an unconfirmed email.
   ============================================================================ */
import 'jsr:@supabase/functions-js/edge-runtime.d.ts';
import { withSupabase } from 'npm:@supabase/server@^1';
import { handle, hash } from './core.ts';
import { mailOn, sendMail } from '../mail.ts';

/* Checks a password against known leaks at Have I Been Pwned. Only the first 5 characters of its scrambled form are sent. */
const leaked = async (password: string) => {
  try {
    const h = [...new Uint8Array(await crypto.subtle.digest('SHA-1', new TextEncoder().encode(password)))].map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
    const r = await fetch('https://api.pwnedpasswords.com/range/' + h.slice(0, 5), { headers: { 'Add-Padding': 'true' }, signal: AbortSignal.timeout(5000) });
    if (!r.ok) throw new Error('leak check ' + r.status);
    return (await r.text()).split('\n').some(l => l.startsWith(h.slice(5) + ':') && +l.split(':')[1] > 0);
  } catch (e) {
    console.warn('The leak check didn’t answer, so this password was allowed without it.', e);
    return false;
  }
};

export default {
  fetch: withSupabase({ auth: 'publishable' }, async (req: Request, ctx) => {
    try {
      const body = await req.text();
      if (body.length > 8000) return Response.json({ ok: false, reason: 'empty' });
      const auth = Deno.env.get('SUPABASE_URL') + '/auth/v1/',
        apikey = req.headers.get('apikey') || '',
        db = ctx.supabaseAdmin;
      const must = (e: unknown) => {
        if (e) throw e;
      };
      return Response.json(
        await handle(JSON.parse(body), {
          rpc: async (name, args) => {
            // deno-lint-ignore no-explicit-any
            const { data, error } = await (db as any).rpc(name, args);
            must(error);
            return data;
          },
          makeUser: async (email, password) => {
            const { data, error } = await db.auth.admin.createUser({ email, password, email_confirm: true });
            if (!error) return { id: data.user.id };
            if (error.code === 'email_exists' || /registered|exists/i.test(error.message)) return { why: 'taken' };
            if (error.code === 'weak_password') return { why: 'weak' };
            throw error;
          },
          setUser: async (id, what) => must((await db.auth.admin.updateUserById(id, { ...what, ...(what.email ? { email_confirm: true } : {}) })).error),
          dropUser: async id => must((await db.auth.admin.deleteUser(id)).error),
          right: async (email, password) => {
            const r = await fetch(auth + 'token?grant_type=password', { method: 'POST', headers: { apikey, 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
            const j = await r.json().catch(() => ({}));
            /* We only needed to check, so that sign-in doesn’t stay open. */
            if (r.ok) await fetch(auth + 'logout?scope=local', { method: 'POST', headers: { apikey, Authorization: 'Bearer ' + j.access_token } }).then(x => x.body?.cancel()).catch(() => {});
            return r.ok ? 'yes' : r.status === 429 ? 'slow' : 'no';
          },
          whose: async pass => {
            /* Supabase checks the pass is real before we read what’s in it. */
            const r = await fetch(auth + 'user', { headers: { apikey, Authorization: 'Bearer ' + pass } });
            const u = await r.json().catch(() => null);
            if (!r.ok || !u?.id) return null;
            const claims = JSON.parse(atob(pass.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
            return { id: u.id, aal: String(claims.aal) };
          },
          leaked,
          mailOn: mailOn(),
          send: sendMail,
          // deno-lint-ignore no-explicit-any
          later: p => (globalThis as any).EdgeRuntime.waitUntil(p.catch(e => console.error('This email didn’t go out:', e))),
          ip: (await hash((req.headers.get('x-forwarded-for') || 'none').split(',')[0].trim())).slice(0, 16)
        })
      );
    } catch (e) {
      console.error(e);
      return Response.json({ ok: false, reason: 'busy' });
    }
  })
};
