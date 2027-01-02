/* ============================================================================
   KINCOOKS  |  RENEWAL REMINDERS
   Runs on Supabase, once a day (see ../reminders.sql). Emails yearly Pro members about 30 days before their plan renews.
   ============================================================================
   It goes to the email on their KinCooks account. The database remembers who’s been told, so each renewal gets one email.
   Anyone can call this address, and all it can ever do is send the reminders that are already due.
   ============================================================================ */
import 'jsr:@supabase/functions-js/edge-runtime.d.ts';
import { createClient } from 'npm:@supabase/supabase-js@2';
import { mailOn, sendMail } from '../mail.ts';

const YEARLY = '$96';
const PLANS = 'https://era2828.github.io/kincooks/app/#myplans';

export default {
  fetch: async (req: Request) => {
    if (req.method !== 'POST') return new Response('Not found', { status: 404 });
    if (!mailOn()) return Response.json({ ok: false, why: 'Email isn’t set up yet.' }, { status: 503 });
    const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const { data, error } = await db.rpc('pro_remind_take');
    if (error) {
      console.error(error);
      return new Response('Please try again', { status: 500 });
    }
    let sent = 0;
    for (const m of data as { user_id: string; email: string; renews_on: string }[]) {
      const day = new Date(m.renews_on).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/New_York' });
      try {
        await sendMail(
          m.email,
          `Your KinCooks Pro plan renews on ${day}`,
          [
            `Your yearly KinCooks Pro plan renews by itself on ${day}. Stripe will charge ${YEARLY}, plus any tax, to the payment method you have on file.`,
            'To keep it, there’s nothing to do. Fridge Assistant, Recipe Calculator and Restrictions Manager stay open.',
            `To cancel or change your card, open My Plans before ${day}. If you cancel, you keep Pro until then.`
          ],
          '',
          ['Open My Plans', PLANS]
        );
        sent++;
      } catch (e) {
        console.error('A reminder didn’t go out. It will try again tomorrow.', e);
        await db.rpc('pro_remind_undo', { who: m.user_id });
      }
    }
    return Response.json({ ok: true, sent });
  }
};
