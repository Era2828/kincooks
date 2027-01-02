/* ============================================================================
   KINCOOKS  |  SENDING EMAIL
   Used by the account and pro-remind functions. It sends from your own mailbox, such as Gmail.
   ============================================================================
   It needs two secrets in Supabase (Edge Functions → Secrets). Never put them in a file here.
     SMTP_USER   The email address it sends from.
     SMTP_PASS   An app password for that mailbox. Not the one you sign in with.
   Optional: SMTP_HOST (smtp.gmail.com if it’s empty) and SMTP_PORT (465 if it’s empty. Supabase blocks 25 and 587).
   ============================================================================ */
import nodemailer from 'npm:nodemailer@^11.4.1';

const env = (k: string) => Deno.env.get(k)?.trim() || '';
export const mailOn = () => !!(env('SMTP_USER') && env('SMTP_PASS'));

const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/* Sends one email. Each item in “lines” is a paragraph. “big” is shown large, for a code. “link” is [words, address]. */
export const sendMail = async (to: string, subject: string, lines: string[], big = '', link?: [string, string]) => {
  const from = env('SMTP_USER'),
    port = +env('SMTP_PORT') || 465;
  const post = nodemailer.createTransport({
    host: env('SMTP_HOST') || 'smtp.gmail.com',
    port,
    secure: port === 465,
    requireTLS: port !== 465,
    auth: { user: from, pass: env('SMTP_PASS') },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000
  });
  const p = (t: string) => `<p style="margin:0 0 16px">${esc(t)}</p>`;
  await post.sendMail({
    from: { name: 'KinCooks', address: from },
    to,
    subject,
    text: [lines[0], big, ...lines.slice(1), link ? `${link[0]}: ${link[1]}` : '', 'KinCooks, by 910 Design Co.'].filter(Boolean).join('\n\n'),
    html: `<div style="max-width:520px;margin:0 auto;padding:24px;font:16px/1.6 Arial,sans-serif;color:#12352a"><p style="margin:0 0 20px;font-size:24px;font-weight:bold;color:#1f7a4d">KinCooks</p>${p(lines[0])}${big ? `<p style="margin:0 0 16px;padding:14px;background:#ddf1dc;border-radius:12px;text-align:center;font-size:30px;font-weight:bold;letter-spacing:4px">${esc(big)}</p>` : ''}${lines.slice(1).map(p).join('')}${link ? `<p style="margin:0 0 16px"><a href="${esc(link[1])}" style="display:inline-block;padding:12px 20px;border-radius:30px;background:#d6382b;color:#fff;text-decoration:none">${esc(link[0])}</a></p>` : ''}<p style="margin:24px 0 0;font-size:13px">KinCooks, by 910 Design Co.</p></div>`
  });
};
