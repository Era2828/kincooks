/* ============================================================================
   KINCOOKS  |  PRO PAYMENTS
   Runs on Supabase. Stripe calls this when someone pays, renews or cancels KinCooks Pro.
   ============================================================================
   How it works:
     1. Every message must carry Stripe’s signature, made with STRIPE_WEBHOOK_SECRET. Anything else is refused.
     2. It works out what happened and passes it to pro_apply in the database, which remembers each message once.
   It never sees a card number. The secret lives in Supabase (Edge Functions → Secrets), never in this file.
   ============================================================================ */
import 'jsr:@supabase/functions-js/edge-runtime.d.ts';
import { createClient } from 'npm:@supabase/supabase-js@2';

/* Is this really from Stripe, and from the last five minutes? */
export const signed = async (body: string, header: string, secret: string, now = Date.now()) => {
  const parts = header.split(',').map(x => x.trim().split('='));
  const t = parts.find(([k]) => k === 't')?.[1] || '';
  const sigs = parts.filter(([k]) => k === 'v1').map(([, v]) => v || '');
  if (!/^\d+$/.test(t) || Math.abs(now / 1000 - +t) > 300) return false;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = [...new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(`${t}.${body}`)))]
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
  return sigs.some(s => {
    if (s.length !== mac.length) return false;
    let d = 0;
    for (let i = 0; i < mac.length; i++) d |= s.charCodeAt(i) ^ mac.charCodeAt(i);
    return d === 0;
  });
};

/* Each price, in cents. $6 is one month of the Recipe Calculator, or Restrictions Manager every month. */
const PRICES: Record<string, string> = {
  'payment 600': 'calc',
  'subscription 500': 'calc',
  'subscription 4800': 'calc',
  'payment 800': 'diet',
  'subscription 600': 'diet',
  'subscription 6000': 'diet'
};

/* What happened, in pro_apply’s words, or nothing if it doesn’t matter to us. */
// deno-lint-ignore no-explicit-any
export const meaning = (e: any) => {
  const o = e?.data?.object || {};
  const id = (x: unknown) => (typeof x === 'string' ? x : ((x as { id?: string })?.id ?? null));
  const base = { event: String(e.id), who: null as string | null, item: null as string | null, plan_is: null as string | null, sub: null as string | null, customer: id(o.customer), ends: null as string | null, cents: null as number | null, money: String(o.currency || 'usd'), link: null as string | null };
  switch (e.type) {
    case 'checkout.session.completed':
    case 'checkout.session.async_payment_succeeded': {
      if (!['paid', 'no_payment_required'].includes(o.payment_status)) return null;
      const who = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(o.client_reference_id || '') ? o.client_reference_id : null;
      /* Which tool? From the link’s “product” label, or else from the price before tax, in cents. */
      const cents = o.amount_subtotal ?? o.amount_total ?? 0;
      const item = ['calc', 'diet'].includes(o.metadata?.product) ? o.metadata.product : PRICES[`${o.mode} ${cents}`] ?? null;
      if (!item) console.warn('Which tool is this payment for? Add a “product” label to the Payment Link.', base.event);
      if (o.mode === 'payment') return { ...base, kind: 'once', who, item, plan_is: 'once', cents: o.amount_total ?? cents };
      if (o.mode !== 'subscription') return null;
      const plan = ['month', 'year'].includes(o.metadata?.plan) ? o.metadata.plan : cents >= 3000 ? 'year' : 'month';
      return { ...base, kind: 'sub', who, item, plan_is: plan, sub: id(o.subscription) };
    }
    case 'invoice.paid': {
      const sub = id(o.subscription) || id(o.parent?.subscription_details?.subscription);
      const end = Math.max(0, ...(o.lines?.data || []).map((l: { period?: { end?: number } }) => l.period?.end || 0));
      return sub && end ? { ...base, kind: 'paid', sub, ends: new Date(end * 1000).toISOString(), cents: o.amount_paid ?? null, link: /^https:\/\/invoice\.stripe\.com\//.test(o.hosted_invoice_url || '') ? o.hosted_invoice_url : null } : null;
    }
    case 'customer.subscription.updated':
      return { ...base, kind: o.cancel_at_period_end || o.cancel_at ? 'stops' : 'renews', sub: id(o) };
    case 'customer.subscription.deleted':
      return { ...base, kind: 'ended', sub: id(o) };
  }
  return null;
};

Deno.serve(async req => {
  if (req.method !== 'POST') return new Response('Not found', { status: 404 });
  const secret = Deno.env.get('STRIPE_WEBHOOK_SECRET');
  if (!secret) return new Response('Payments aren’t set up yet.', { status: 503 });
  const body = await req.text();
  if (!(await signed(body, req.headers.get('stripe-signature') || '', secret))) return new Response('Bad signature', { status: 400 });
  try {
    const m = meaning(JSON.parse(body));
    if (!m) return Response.json({ ok: true, did: 'nothing' });
    const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { data, error } = await db.rpc('pro_apply', m);
    if (error) throw error;
    if (data === 'nobody') console.warn('No KinCooks account matches', m.event);
    return Response.json({ ok: true, did: data });
  } catch (e) {
    console.error(e);
    return new Response('Please try again', { status: 500 });
  }
});
