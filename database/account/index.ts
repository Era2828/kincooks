/* ============================================================================
   KINCOOKS  |  ACCOUNTS
   Runs on Supabase. Makes accounts, resets passwords with a recovery code, and deletes accounts.
   Signing in itself is done by Supabase’s own sign-in, and passwords are stored scrambled there.
   ============================================================================
   No email is collected. Supabase needs one inside, so each username gets a made-up address that can’t
   receive mail (…@accounts.kincooks.invalid).
     signup    username + password            → a recovery code, shown once
     recover   username + code + new password → a new recovery code
     change    username + password + new password
     code      username + password            → a new recovery code
     delete    username + password            → the account and everything saved in it are gone
   ============================================================================ */
import 'jsr:@supabase/functions-js/edge-runtime.d.ts';
import { withSupabase } from 'npm:@supabase/server@^1';

const RUDE = /fuck|shit|cunt|bitch|nigg|fagg|rape|porn|nazi|hitler|penis|vagina|asshole|whore|slut/;
const TAKEN = /^(admin\w*|administrator|kincooks?\w*|support|help|staff|moderator|owner|root|system|emily\.?andres|910design\w*)$/;
const WEAK = /^(password\w{0,4}|12345678\d*|qwerty\w*|letmein\w*|iloveyou\w*|kincooks\w*|11111111|00000000|abcd1234|abc12345)$/i;

const mail = (name: string) => name + '@accounts.kincooks.invalid';
const hash = async (s: string) =>
  [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');

/* A recovery code like K7QMX-3HTRW-9PDNC-V4JFA. No letters that look like numbers. */
const newCode = () => {
  const L = 'ABCDEFGHJKMNPQRSTVWXYZ23456789';
  let s = '';
  while (s.length < 20) for (const b of crypto.getRandomValues(new Uint8Array(32))) if (b < 240 && s.length < 20) s += L[b % 30];
  return s.match(/.{5}/g)!.join('-');
};
const tidyCode = (s: unknown) => String(s ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');

/* Is this password good enough? */
const badPassword = (p: unknown, name: string) =>
  typeof p !== 'string' || p.length < 8 || new TextEncoder().encode(p).length > 72 || p.toLowerCase() === name || WEAK.test(p);

export default {
  fetch: withSupabase({ auth: 'publishable' }, async (req: Request, ctx) => {
    const no = (reason: string) => Response.json({ ok: false, reason });
    try {
      const body = await req.text();
      if (body.length > 4000) return no('empty');
      const { act, name: rawName, password, code, fresh } = JSON.parse(body);
      const name = String(rawName ?? '').trim().toLowerCase();
      if (!/^[a-z0-9][a-z0-9._-]{1,18}[a-z0-9]$/.test(name)) return no('name');
      const db = ctx.supabaseAdmin;
      const may = async (who: string, most: number, minutes: number) => {
        const { data, error } = await db.rpc('account_try', { name: who, most, minutes });
        if (error) throw error;
        return data === true;
      };

      if (act === 'signup') {
        if (RUDE.test(name.replace(/[._-]/g, '')) || TAKEN.test(name)) return no('taken');
        if (badPassword(password, name)) return no('weak');
        if (!(await may('signup', 60, 60))) return no('busy');
        const { data: old, error: e0 } = await db.from('accounts').select('user_id').eq('username', name).maybeSingle();
        if (e0) throw e0;
        if (old) return no('taken');
        const { data, error } = await db.auth.admin.createUser({ email: mail(name), password, email_confirm: true, user_metadata: { name } });
        if (error) {
          if (/registered|exists/i.test(error.message) || error.code === 'email_exists') return no('taken');
          if (error.code === 'weak_password') return no('weak');
          throw error;
        }
        const c = newCode();
        const { error: e1 } = await db.from('accounts').insert({ user_id: data.user.id, username: name, code_hash: await hash(tidyCode(c)) });
        if (e1) {
          await db.auth.admin.deleteUser(data.user.id);
          throw e1;
        }
        return Response.json({ ok: true, code: c });
      }

      /* Everything else is for an account that exists. Ten tries an hour for each username. */
      if (!(await may(act === 'recover' ? 'code:' + name : 'pass:' + name, 10, 60))) return no('slow');
      const { data: who, error } = await db.from('accounts').select('user_id,code_hash').eq('username', name).maybeSingle();
      if (error) throw error;

      if (act === 'recover') {
        if (!who || (await hash(tidyCode(code))) !== who.code_hash) return no('code');
        if (badPassword(password, name)) return no('weak');
        const { error: e1 } = await db.auth.admin.updateUserById(who.user_id, { password });
        if (e1) throw e1;
        const c = newCode();
        const { error: e2 } = await db.from('accounts').update({ code_hash: await hash(tidyCode(c)) }).eq('user_id', who.user_id);
        if (e2) throw e2;
        const { error: e3 } = await db.rpc('account_sign_out', { who: who.user_id });
        if (e3) throw e3;
        return Response.json({ ok: true, code: c });
      }

      /* The rest need the current password. */
      if (!who || typeof password !== 'string') return no('password');
      const r = await fetch(Deno.env.get('SUPABASE_URL') + '/auth/v1/token?grant_type=password', {
        method: 'POST',
        headers: { apikey: req.headers.get('apikey') || '', 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: mail(name), password })
      });
      await r.body?.cancel();
      if (r.status === 429) return no('slow');
      if (!r.ok) return no('password');

      if (act === 'change') {
        if (badPassword(fresh, name)) return no('weak');
        const { error: e1 } = await db.auth.admin.updateUserById(who.user_id, { password: fresh });
        if (e1) throw e1;
        const { error: e2 } = await db.rpc('account_sign_out', { who: who.user_id });
        if (e2) throw e2;
        return Response.json({ ok: true });
      }
      if (act === 'code') {
        const c = newCode();
        const { error: e1 } = await db.from('accounts').update({ code_hash: await hash(tidyCode(c)) }).eq('user_id', who.user_id);
        if (e1) throw e1;
        return Response.json({ ok: true, code: c });
      }
      if (act === 'delete') {
        const { error: e1 } = await db.auth.admin.deleteUser(who.user_id);
        if (e1) throw e1;
        return Response.json({ ok: true });
      }
      return no('empty');
    } catch (e) {
      console.error(e);
      return no('busy');
    }
  })
};
