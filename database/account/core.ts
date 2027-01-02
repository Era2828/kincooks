/* ============================================================================
   KINCOOKS  |  ACCOUNTS: THE RULES
   What each request may do. index.ts connects this to Supabase, and the tests connect it to a pretend one.
   ============================================================================
     signup    email + password                → a code by email. If email is off: the account, and a recovery code
     confirm   email + password + email code   → the account, and a recovery code, shown once
     reset     email                           → a code by email, if there’s an account
     newpass   email + email code + new password
     recover   login + recovery code + new password → a new recovery code. Two-step sign-in turns off
     change    login + password + new password
     code      login + password                → a new recovery code
     email     login + password + new email    → a code by email
     emailcode login + password + new email + email code → the email is changed or confirmed
     delete    login + password                → the account and everything saved in it are gone
   A login is an email, or a username for accounts made before emails.
   People with two-step sign-in also have to send a pass from a finished sign-in (“pass”) for anything that needs a password.
   ============================================================================ */
export type Found = { user_id: string; email: string | null; email_ok: boolean; username: string | null; code_hash: string; two: boolean };
export type Deps = {
  // deno-lint-ignore no-explicit-any
  rpc: (name: string, args: Record<string, unknown>) => Promise<any>;
  makeUser: (email: string, password: string) => Promise<{ id?: string; why?: string }>;
  setUser: (id: string, what: { password?: string; email?: string }) => Promise<void>;
  dropUser: (id: string) => Promise<void>;
  /* Is this the right password? */
  right: (email: string, password: string) => Promise<'yes' | 'no' | 'slow'>;
  /* Whose pass is this, and did they finish both steps? */
  whose: (pass: string) => Promise<{ id: string; aal: string } | null>;
  /* Has this password turned up in a data leak? */
  leaked: (password: string) => Promise<boolean>;
  mailOn: boolean;
  send: (to: string, subject: string, lines: string[], big?: string) => Promise<void>;
  /* Finishes something after we’ve answered. */
  later: (p: Promise<unknown>) => void;
  ip: string;
};

export const SHORTEST = 15;
const WEAK = /^(.)\1+$|^(..?.?.?)\2+$|^(0?123456789\d*|abcdefgh\w*|qwertyuiop\w*)$/i;

export const mailName = (name: string) => name + '@accounts.kincooks.invalid';
export const hash = async (s: string) =>
  [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');

/* Picks characters fairly. */
const pick = (from: string, n: number) => {
  const top = 256 - (256 % from.length);
  let s = '';
  while (s.length < n) for (const b of crypto.getRandomValues(new Uint8Array(32))) if (b < top && s.length < n) s += from[b % from.length];
  return s;
};
/* A recovery code like K7QMX-3HTRW-9PDNC-V4JFA. No letters that look like numbers. */
const newCode = () => pick('ABCDEFGHJKMNPQRSTVWXYZ23456789', 20).match(/.{5}/g)!.join('-');
const tidyCode = (s: unknown) => String(s ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '');

export const goodEmail = (s: string) => s.length <= 254 && /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(s) && !/\.(invalid|test|example|localhost|local)$/.test(s);
const goodName = (s: string) => /^[a-z0-9][a-z0-9._-]{1,18}[a-z0-9]$/.test(s);

export const handle = async (body: Record<string, unknown>, d: Deps): Promise<Record<string, unknown>> => {
  const no = (reason: string) => ({ ok: false, reason });
  const { act, password, fresh, pass } = body;
  const login = String(body.name ?? '').trim().toLowerCase();
  const mailCode = String(body.code ?? '').replace(/\D/g, '');
  const may = (who: string, most: number, minutes: number) => d.rpc('account_try', { name: who, most, minutes }).then(x => x === true);
  const find = (l: string): Promise<Found | null> => d.rpc('account_find', { login: l });

  /* Length matters most. Then it can’t be their own email, a pattern, or one that’s already leaked. */
  const passwordNo = async (p: unknown, l: string) => {
    if (typeof p !== 'string' || [...p].length < SHORTEST) return 'short';
    if (new TextEncoder().encode(p).length > 72) return 'long';
    const low = p.toLowerCase();
    if (low === l || low === l.split('@')[0] || WEAK.test(p) || /^kin ?cooks.{0,12}$/.test(low)) return 'weak';
    return (await d.leaked(p)) ? 'leaked' : '';
  };

  /* Emails a code. The limits keep anyone from flooding a mailbox, or using up the day’s emails. */
  const mayMail = async (to: string) => (await may('mail:' + to, 5, 60)) && (await may('mailip:' + d.ip, 20, 60)) && (await may('mails', 400, 1440));
  const sendCode = async (kind: string, to: string, who: string | null, subject: string, what: string) => {
    const c = pick('0123456789', 8);
    await d.rpc('account_code_put', { kind_is: kind, mail: to, who, hash: await hash(`${kind}:${to}:${c}`) });
    await d.send(to, subject, [what, 'It works for 15 minutes. KinCooks will never ask you to read this code to anyone.', 'If you didn’t ask for this, you can ignore this email.'], c.replace(/(.{4})/, '$1 '));
  };
  const codeOk = async (kind: string, to: string, who: string | null) =>
    mailCode.length === 8 && (await d.rpc('account_code_use', { kind_is: kind, mail: to, who, hash: await hash(`${kind}:${to}:${mailCode}`) })) === true;

  /* Tells someone their account changed, in case it wasn’t them. */
  const tell = (to: string | null, ok: boolean, what: string) => {
    if (d.mailOn && to && ok)
      d.later(d.send(to, 'Your KinCooks account changed', [what, 'If this was you, there’s nothing to do. If it wasn’t, open KinCooks, choose “Forgot your password?” and set a new one right away.']));
  };

  /* Makes the account. Returns the recovery code. */
  const make = async (mail: string, ok: boolean) => {
    const c = newCode();
    let r = await d.makeUser(mail, password as string);
    if (r.why === 'taken') {
      /* A sign-in someone started with this address and never finished. It goes only if they never proved it was theirs, or if this person just has. */
      const stray = await d.rpc('account_stray', { mail });
      if (!stray || (stray.confirmed && !ok)) return no('taken');
      await d.dropUser(stray.user_id);
      r = await d.makeUser(mail, password as string);
    }
    if (!r.id) return no(r.why || 'busy');
    try {
      await d.rpc('account_add', { who: r.id, mail, hash: await hash(tidyCode(c)), ok });
    } catch (e) {
      await d.dropUser(r.id);
      throw e;
    }
    return { ok: true, code: c };
  };

  if (act === 'signup' || act === 'confirm') {
    if (!goodEmail(login)) return no('email');
    const bad = await passwordNo(password, login);
    if (bad) return no(bad);
    if (act === 'signup') {
      if (!(await may('signip:' + d.ip, 10, 60)) || !(await may('signup', 60, 60))) return no('slow');
      if (!d.mailOn) return (await find(login)) ? no('taken') : make(login, false);
      if (!(await mayMail(login))) return no('slow');
      /* The answer is the same either way, so nobody can use this to find out who has an account. */
      if (await find(login))
        await d.send(login, 'You already have a KinCooks account', ['Someone tried to make a KinCooks account with this email, and you already have one.', 'If that was you, sign in, or choose “Forgot your password?” If it wasn’t, you can ignore this email.']);
      else await sendCode('signup', login, null, 'Your KinCooks code', 'Welcome to KinCooks! Type this code to finish making your account.');
      return { ok: true, step: 'code' };
    }
    if (!(await may('code:' + login, 20, 60))) return no('slow');
    if (!(await codeOk('signup', login, null))) return no('mailcode');
    return make(login, true);
  }

  if (act === 'reset') {
    if (!goodEmail(login)) return no('email');
    if (!d.mailOn) return no('nomail');
    if (!(await mayMail(login))) return no('slow');
    d.later(
      (async () => {
        const who = await find(login);
        if (who) await sendCode('reset', login, who.user_id, 'Reset your KinCooks password', 'Type this code to set a new password.');
      })()
    );
    return { ok: true, step: 'code' };
  }

  if (!goodEmail(login) && !goodName(login)) return no('name');
  /* Everything else is for an account that exists. Ten tries an hour for each one. */
  if (!(await may((act === 'recover' || act === 'newpass' ? 'code:' : 'pass:') + login, 10, 60))) return no('slow');
  const who = await find(login);

  if (act === 'newpass') {
    const bad = await passwordNo(password, login);
    if (bad) return no(bad);
    if (!who || !(await codeOk('reset', login, who.user_id))) return no('mailcode');
    /* If the email was never confirmed, someone else may have set this account up. Nothing of theirs should still work. */
    const c = who.email_ok ? '' : newCode();
    if (c) await d.rpc('account_two_off', { who: who.user_id });
    await d.setUser(who.user_id, { password: password as string });
    await d.rpc('account_set', { who: who.user_id, ok: true, ...(c ? { hash: await hash(tidyCode(c)) } : {}) });
    await d.rpc('account_sign_out', { who: who.user_id });
    tell(login, true, 'Your KinCooks password was just reset, and every device was signed out.');
    return c ? { ok: true, code: c } : { ok: true };
  }

  if (act === 'recover') {
    if (!who || (await hash(tidyCode(body.code))) !== who.code_hash) return no('code');
    const bad = await passwordNo(password, login);
    if (bad) return no(bad);
    const c = newCode();
    await d.setUser(who.user_id, { password: password as string });
    await d.rpc('account_set', { who: who.user_id, hash: await hash(tidyCode(c)) });
    await d.rpc('account_two_off', { who: who.user_id });
    await d.rpc('account_sign_out', { who: who.user_id });
    tell(who.email, who.email_ok, 'Someone used your recovery code to set a new KinCooks password. Two-step sign-in is off until you turn it on again.');
    return { ok: true, code: c };
  }

  /* The rest need the current password, and the second step if it’s on. */
  if (!who || typeof password !== 'string') return no('password');
  const at = who.email || mailName(who.username!);
  const right = await d.right(at, password);
  if (right !== 'yes') return no(right === 'slow' ? 'slow' : 'password');
  if (who.two) {
    const p = typeof pass === 'string' ? await d.whose(pass) : null;
    if (p?.id !== who.user_id || p.aal !== 'aal2') return no('two');
  }

  if (act === 'change') {
    const bad = await passwordNo(fresh, login);
    if (bad) return no(bad);
    await d.setUser(who.user_id, { password: fresh as string });
    await d.rpc('account_sign_out', { who: who.user_id });
    tell(who.email, who.email_ok, 'Your KinCooks password was just changed, and your other devices were signed out.');
    return { ok: true };
  }
  if (act === 'code') {
    const c = newCode();
    await d.rpc('account_set', { who: who.user_id, hash: await hash(tidyCode(c)) });
    tell(who.email, who.email_ok, 'You have a new KinCooks recovery code, and the old one has stopped working.');
    return { ok: true, code: c };
  }
  if (act === 'email' || act === 'emailcode') {
    const to = String(body.mail ?? '').trim().toLowerCase();
    if (!goodEmail(to)) return no('email');
    const other = await find(to);
    const theirs = !!other && other.user_id !== who.user_id;
    if (act === 'email') {
      if (!d.mailOn) return no('nomail');
      if (!(await mayMail(to))) return no('slow');
      if (theirs) await d.send(to, 'This email already has a KinCooks account', ['Someone tried to add this email to another KinCooks account, and it already has its own.', 'If that was you, sign in with this email instead. If it wasn’t, you can ignore this email.']);
      else await sendCode('email', to, who.user_id, 'Confirm your email for KinCooks', 'Type this code to use this email for your KinCooks account.');
      return { ok: true, step: 'code' };
    }
    if (!(await codeOk('email', to, who.user_id)) || theirs) return no('mailcode');
    if (to !== at) {
      const stray = await d.rpc('account_stray', { mail: to });
      if (stray) await d.dropUser(stray.user_id);
      await d.setUser(who.user_id, { email: to });
    }
    await d.rpc('account_set', { who: who.user_id, mail: to, ok: true });
    if (to !== who.email) tell(who.email, who.email_ok, `The email on your KinCooks account was changed to ${to.replace(/^(.).*(@.*)$/, '$1•••$2')}.`);
    return { ok: true };
  }
  if (act === 'delete') {
    await d.dropUser(who.user_id);
    tell(who.email, who.email_ok, 'Your KinCooks account and everything saved in it have been deleted.');
    return { ok: true };
  }
  return no('empty');
};
