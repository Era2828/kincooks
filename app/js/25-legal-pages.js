/* ============================================================================
   KINCOOKS  |  LEGAL PAGES
   Privacy, terms, food safety, copyright and accessibility, linked from the bottom of every page.
   ============================================================================
   In this file:
     CONTACT     Where people can reach you.
     legal       The layout every legal page shares.
     legalPart   One section. Long ones are dropdowns.

   These describe what the site really does. If you add analytics, ads, accounts or a mailing
   list, change the privacy page first, then TERMS_DATE below. Have a lawyer in your state review all of them.
   ============================================================================ */

/* When the privacy policy and terms last changed. It’s saved with each recipe people post. */
const TERMS_DATE = '2027-01-01';

/* Where people can reach you. */
const CONTACT = 'https://910designco.wordpress.com/contact/';

/* A section with a long text folds into a dropdown. Short ones stay open, and so does any section marked “stay”:
   the ones about safety, money and limits that people shouldn’t have to tap to see. */
const legalPart = ([h, b, stay]) =>
  !stay && b.replace(/<[^>]+>/g, '').length > 450
    ? `<details class="region"><summary><h2>${h}</h2></summary><div class="more">${b}</div></details>`
    : `<section><h2>${h}</h2>${b}</section>`;

/* The layout every legal page shares: title, introduction and [heading, text, stay] sections. */
const legal = (id, t, intro, parts) =>
  `<div class="w sec legal"><nav class="chips" aria-label="Legal pages">${[
    ['privacy', 'Privacy'],
    ['terms', 'Terms'],
    ['safety', 'Kids’ safety'],
    ['foodsafety', 'Food safety'],
    ['copyright', 'Copyright'],
    ['access', 'Accessibility']
  ]
    .filter(([k]) => !kids || KOK.has(k))
    .map(([k, n]) => `<a class="btn" href="#${k}" ${k === id ? 'aria-current="page"' : ''}>${n}</a>`)
    .join(
      ''
    )}</nav><h1>${t}</h1><p class="small">In effect from ${new Date(TERMS_DATE + 'T12:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p><p>${intro}</p>${parts.map(legalPart).join('')}</div>`;

/* A bulleted list. */
const bul = a => `<ul class="plainl">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;

/* A link that opens in a new tab. */
const ext = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;

/* More pages, added to V from 06-pages.js. */
Object.assign(V, {
  /* ---- Privacy policy (#privacy) ---- */
  privacy() {
    return legal(
      'privacy',
      'Privacy policy',
      'KinCooks is run by Emily Andres, 910 Design Co. (“we”). The short version: no ads, no tracking, no selling your information. Unless you make an account or share a recipe, what you save never leaves your device.',
      [
        [
          'What stays on your device',
          `<p>Your browser stores these for you, and we can’t see them:</p>${bul(['your cookbook, lists, notes, saved conversions and family measures', 'kids’ profiles, jobs and badges', 'reviews, photos, timers and settings', 'Kitchen Travel Guide plans, with any photos you add to them'])}<p>Clearing your browser’s data for this site erases them, unless you have an account.</p>`
        ],
        ...(dbOn()
          ? [
              [
                'If you make an account',
                `<p>Accounts are free, optional and for adults. We ask for your email and a password, and no real name. We store:</p>${bul(['your email (or your username, if your account is an older one) and whether you’ve confirmed it', 'your password and recovery code in scrambled form, so we can’t read them', 'the key for your authenticator app, if you turn on two-step sign-in', 'if you link with someone in My People: the name and line about your cooking you type there, who you’re linked with and what you call them, your invites, and the recipes and notes you send each other', 'what you send to your circles: the name you use there, recipes, notes and nominations', 'a copy of your cookbook: saved recipes, libraries, favorites, lists, circles and their codes, notes, memories, printed cookbooks, measures, reviews, fridge list and Kitchen Travel Guide plans, with any photos in them', 'sign-in records, like the time and internet address, kept by Supabase to protect accounts'])}<p>We use your email to sign you in, send you codes, tell you when your password or other sign-in details change, and remind you before a yearly plan renews. We don’t send ads, and other people on KinCooks can’t see it. To keep out guessing, we count tries for about a day, next to your email or a scrambled form of your internet address. When you pick a password, we check it against known data leaks with Have I Been Pwned. Only the first five characters of its scrambled form are sent, which isn’t enough to work it out.</p><p>It’s kept in a database run by Supabase in the United States. Other people can’t see your cookbook unless you link with them in My People and turn on sharing. Then that person can open your recipes, with any names and stories in them, and see your library names. They can’t see your lists, circles, notes, memories or which recipes are your favorites. You can turn it off or unlink any time, but recipes they already saved stay with them. Recipes you send in My People aren’t scrambled the way circles are. Anyone with a circle’s code can join it and see what’s shared there, so only give the code to people you trust. What you send to a circle is scrambled with its code first, and it stays until you take it back or delete your account. If you name someone in a nomination, the circle will see that name. We don’t use any of this for ads or sell it, and we only look if we have to fix a problem, answer you or follow the law. Kids’ profiles, jobs and badges are not sent. If you write about your children in your memories or cookbooks, that is saved in your account.</p><p>You can download your cookbook or delete your account any time on the <a href="#account">account page</a>. Deleting it erases it from our database right away. If you forget your password, a code sent to your confirmed email or your recovery code gets you back in. Without either one, we can’t.</p>`
              ]
            ]
          : []),
        [
          'What you choose to share',
          dbOn()
            ? '<p>When you add a family recipe, we store what you type (the recipe, your name or family name, where it’s from, the story and allergens), your photos and any video link in a database run by Supabase. If you add a video link, our server asks YouTube or TikTok for the video’s title and channel name, and AI running on Supabase checks that it’s about food. We keep the link, title, channel name and answer. AI running on Supabase also reads every recipe before it’s added, to keep out spam and to pick its sections. If you rate a shared recipe, we store your stars with a random number that stands for your device, scrambled so it can’t be traced back. Shared recipes are public, and anyone can read them. Please leave out last names, addresses and children’s faces.</p><p>In Fridge Assistant and Restrictions Manager, pressing the button for ideas sends the ingredients and the words you typed under “What sounds good?” to AI running on Supabase, which puts recipes in order. We don’t keep them. Your dietary needs and My Family profiles stay on your device and aren’t sent.</p>' + (proOn() ? '<p>If you buy KinCooks Pro, Stripe collects your payment details and email under its <a href="https://stripe.com/privacy" target="_blank" rel="noopener">privacy policy</a>. We send Stripe your account’s email and ID number when you go to pay. We store which plan you have, the date it runs until, the date and amount of each payment, a link to its receipt and Stripe’s ID numbers for it with your account. We never see your card number.</p>' : '')
            : '<p>Right now, family recipes you add are saved on your own device and nobody else can see them. If we turn on public sharing, the form will tell you before you post, and what you submit would be stored in a database run by Supabase and shown to everyone.</p>'
        ],
        [
          'If you open KinCooks inside Claude',
          `<p>There, your cookbook and kids’ profiles are saved to your private storage in that app, and reviews, photos and recipes you post are shown to other people who use KinCooks there. When you translate a recipe in the Recipe Calculator, it sends the recipe to Claude, and it asks you first. ${ext('https://www.anthropic.com/legal/privacy', 'Anthropic’s privacy policy')} covers that service.</p>`
        ],
        [
          'Other companies that help the site work',
          `<p>To send you a page, these companies receive your internet address and basic browser details:</p>${bul([`${ext('https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement', 'GitHub')} hosts the site and keeps security logs`, `${ext('https://policies.google.com/privacy', 'Google')} supplies the fonts`, `${ext('https://foundation.wikimedia.org/wiki/Policy:Privacy_policy', 'Wikimedia')} and ${ext('https://www.pexels.com/privacy-policy/', 'Pexels')} supply the photos`, `${ext('https://automattic.com/privacy/', 'WordPress.com')} supplies the pictures we made with AI`, ...(dbOn() ? [`${ext('https://supabase.com/privacy', 'Supabase')} stores accounts and shared recipes, and checks recipes and videos`] : [])])}<p>Links and share buttons go to other sites only when you tap them. Those sites have their own policies.</p>`
        ],
        [
          'Cookies, tracking and ads',
          '<p>KinCooks doesn’t set cookies, use analytics or show ads. We don’t follow you to other sites, and we don’t let other companies do that through ours, with one exception: if you press play on a YouTube or TikTok video someone linked, that company loads it and may use its own cookies. Nothing loads from them until you press play. “Do Not Track” and similar signals don’t change anything, because there’s no tracking to turn off. We don’t sell or share personal information.</p>'
        ],
        [
          'Children under 13',
          `<p>Kids Mode is set up by a parent or guardian. It stores a nickname, an age group, a cooking level, foods they like or skip, what you allow them to do, saved recipes, badges and jobs on your device (or in your private storage, inside Claude). We don’t receive them on this website. Kids Mode can’t post recipes, photos or reviews, and under 13 it always asks for the grown-up’s PIN before opening another site. A parent can change that for a child who is 13 or older.</p><p>We don’t knowingly collect personal information from children under 13. Parents can see, change or erase a child’s profile in <a href="#managekids">Manage Kids</a>. If you think a child sent us something, ${ext(CONTACT, 'tell us')} and we’ll delete it.</p>`
        ],
        [
          'Your choices',
          `${bul(['Take down a recipe you added: open it on the device you used and choose “Remove mine.”', `Lost that device, or want to see, fix or delete something? ${ext(CONTACT, 'Contact us')} and tell us which recipe.`, 'Download or delete your account on the <a href="#account">account page</a>.', 'Erase what’s on this device by clearing your browser’s data for this site.'])}<p>We keep a shared recipe until you or we take it down. We may need to keep or hand over information if the law requires it.</p>`
        ],
        [
          'Safety and changes',
          '<p>We use encrypted connections and limit who can change shared recipes, but no website is perfectly secure. The site is run from the United States. If this policy changes, we’ll post the new one here with a new date, and we’ll put a notice on the site for any big change.</p>'
        ]
      ]
    );
  },

  /* ---- Terms of use (#terms) ---- */
  terms() {
    return legal(
      'terms',
      'Terms of use',
      'These are the rules for using KinCooks, run by Emily Andres, 910 Design Co. (“we”). By using the site, you agree to them. If you don’t agree, please don’t use it.',
      [
        [
          'Who can use it',
          '<p>You must be 18 or older to post anything. Children may use Kids Mode only when a parent or guardian has set it up and is supervising them. The parent or guardian accepts these terms for the child.</p>'
        ],
        [
          'Cooking is at your own risk',
          `<p>Kitchens have heat, blades, allergens and germs. You’re responsible for your cooking, your kitchen, the people you feed and the children you supervise. Recipes, amounts, conversions, timers, translations and age suggestions are general information, not professional, medical or nutrition advice. Our recipe cards are our own versions, written with help from AI. We haven’t tested every one in a kitchen, and we don’t test family recipes or recipes on other sites. Please read <a href="#foodsafety">food safety and allergies</a> and <a href="#safety">kids’ safety</a> before you cook.</p>`,
          'stay'
        ],
        ...(dbOn()
          ? [
              [
                'Your account',
                '<p>You must be 18 or older to make one. Use an email that belongs to you. Keep your password and recovery code private, because you’re responsible for what happens in your account. If you keep more than one adult’s profile on a device, anyone using that device can open them. Only link with people you know, and only share what you have the right to share. We work to keep your cookbook safe, but no free service can promise it will never lose data or close, so please download a copy now and then. If we ever shut accounts down, we’ll put a notice on the site first so you can save your recipes. We can close accounts that break these rules.</p>'
              ]
            ]
          : []),
        ...(proOn()
          ? [
              [
                'KinCooks Pro',
                `<p>KinCooks Pro opens three tools: ${proNames()}. They come together in one plan, and you can use them as much as you like. Everything else on KinCooks is free. There are three ways to pay:</p>${bul([`<b>One month:</b> $${PLAN.once}, charged once. It ends after a month and doesn’t renew.`, `<b>Monthly:</b> $${PLAN.month}, charged today and every month until you cancel.`, `<b>Yearly:</b> $${PLAN.year}, charged today and every year until you cancel. That’s $${PLAN.year / 12} a month. We email the address on your account about 30 days before it renews. Please keep that email up to date.`])}<p>Cancel any time from <a href="#myplans">My Plans</a>. You keep Pro until the end of the time you’ve paid for. Deleting your KinCooks account doesn’t cancel a plan, so cancel it first. If a charge looks wrong, <a href="${CONTACT}" target="_blank" rel="noopener">contact us</a> and we’ll sort it out. If we change a price, we’ll tell you before your next payment.</p><p>Fridge Assistant and Restrictions Manager help you find ideas. They aren’t medical advice, and they can’t promise that a dish is safe for an allergy.</p><p>Stripe handles every payment under its own <a href="https://stripe.com/legal/consumer" target="_blank" rel="noopener">terms</a>. We never see your card number.</p>`,
                'stay'
              ]
            ]
          : []),
        [
          'What you post',
          `<p>You keep your rights to what you post. You give us free, non-exclusive, worldwide permission to store, show, resize, translate and share it as part of KinCooks and to promote KinCooks, until you take it down. By posting, you promise that:</p>${bul(['it’s yours, or you have permission to share it', 'the words are your own, not copied from a book or website', 'anyone who can be recognized in a photo has agreed, and no child can be recognized', 'it’s honest, lists the allergens you know about, and isn’t dangerous, hateful, sexual, illegal or spam'])}<p>We can decline, edit for length or remove anything, for any reason, and refuse posts from people who break these rules. We don’t check everything, and posts are the views of the people who wrote them.</p>`
        ],
        [
          'What belongs to us, and to others',
          `<p>The KinCooks name, logo, drawings, code and original writing belong to Emily Andres, 910 Design Co. You may use the site and print cards for yourself and your family. Please don’t copy the site, sell it or collect its content with automated tools without written permission. Our recipe cards are ours too. Linked recipes and photos belong to their owners, who are <a href="#credits">credited here</a>. We aren’t connected to or endorsed by them.</p>`
        ],
        [
          'Other websites',
          '<p>We link to sites we don’t control. We aren’t responsible for their recipes, their safety or their policies.</p>'
        ],
        [
          'No promises about the site',
          '<p><b>KINCOOKS IS FREE AND PROVIDED “AS IS” AND “AS AVAILABLE.” TO THE FULLEST EXTENT THE LAW ALLOWS, WE GIVE NO WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, ACCURACY AND NON-INFRINGEMENT.</b></p><p>The site may have mistakes, go down or lose what you saved. Keep your own copy of any recipe that matters to you.</p>',
          'stay'
        ],
        [
          'Limits on what we owe',
          '<p><b>TO THE FULLEST EXTENT THE LAW ALLOWS, WE AREN’T LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL OR PUNITIVE DAMAGES, OR FOR ILLNESS, ALLERGIC REACTION, INJURY OR PROPERTY DAMAGE THAT COMES FROM USING THE SITE OR A RECIPE. OUR TOTAL LIABILITY FOR ANY CLAIM IS LIMITED TO US$50.</b></p><p>Some places don’t allow some of these limits, so parts may not apply to you. Nothing here takes away rights that the law says you can’t give up.</p>',
          'stay'
        ],
        [
          'If your post causes a claim',
          '<p>If someone makes a claim against us because of something you posted or because you broke these terms, you agree to cover our reasonable costs, as far as the law allows.</p>'
        ],
        [
          'The fine print',
          `<p>We can change or close the site at any time. If these terms change, we’ll post the new ones here with a new date, and they apply from then on. If a court finds one part invalid, the rest still stands. The laws of the United States, and of the state where the owner of KinCooks lives, apply to these terms, along with any consumer protections where you live. Questions? ${ext(CONTACT, 'Contact us')}. Please give us a chance to fix a problem before taking legal action.</p>`
        ]
      ]
    );
  },

  /* ---- Food safety and allergies (#foodsafety) ---- */
  foodsafety() {
    return legal(
      'foodsafety',
      'Food safety and allergies',
      'Good food starts with safe food. Please read this before you cook from KinCooks.',
      [
        [
          'Allergies',
          '<p>Allergen notes are a help, not a guarantee. They can be missing or wrong, brands change their ingredients, and home kitchens mix things together. Read every label, every time. If someone has a serious allergy, check each ingredient yourself and ask their doctor what’s safe. For a serious reaction, call 911 or your local emergency number right away.</p>',
          'stay'
        ],
        [
          'Cook it through',
          `<p>Use a food thermometer. The US government’s ${ext('https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures', 'safe temperature chart')} lists the right number for each food. Don’t taste raw dough or batter, since raw flour and raw eggs can make you sick. Raw oysters and other shellfish carry the same kind of risk, so serve them cooked to anyone who gets sick easily.</p>`,
          'stay'
        ],
        [
          'Canning and preserving',
          `<p>Never can from a family recipe or our converter. Follow a tested recipe from the ${ext('https://nchfp.uga.edu/', 'National Center for Home Food Preservation')}.</p>`
        ],
        [
          'Amounts are estimates',
          '<p>A pinch, a dollop or a handful is a best guess. So are cup weights and translations. Be extra careful with salt, baking soda, curing salts and anything where a small change matters.</p>'
        ],
        [
          'Not medical advice',
          '<p>Nothing here is medical or nutrition advice. If you’re pregnant, have a health condition, or are cooking for a baby or someone who gets sick easily, ask a doctor or dietitian what’s safe.</p>'
        ]
      ]
    );
  },

  /* ---- Copyright and takedowns (#copyright) ---- */
  copyright() {
    return legal(
      'copyright',
      'Copyright and takedowns',
      'We respect the people who write recipes and take photos. If something here is yours and shouldn’t be, tell us and we’ll look into it promptly.',
      [
        [
          'How we use other people’s work',
          `${bul(['The ingredients and steps on our recipe cards are our own versions of well-known dishes, in our own words. When we link to another cook’s recipe, we don’t copy their words or their photos. We only link to sites that welcome links.', 'Each linked recipe names its cook or site and links to the original.', 'Our photos come from Wikimedia Commons and Pexels, under the licenses shown beside them. Tap a picture that was made with AI and it says so.'])}<p>The full list is on the <a href="#credits">thank-you page</a>. Site design, logo, drawings, code and original writing © 2026 Emily Andres, 910 Design Co. All rights reserved.</p>`
        ],
        [
          'Ask us to take something down',
          `<p>${ext(CONTACT, 'Send us a message')} with:</p>${bul(['what the work is, and a link to the original if there is one', 'the link to it on KinCooks', 'your name, address, phone number and email', 'this statement: “I believe in good faith that this use isn’t authorized by the copyright owner, its agent or the law.”', 'this statement: “This notice is accurate, and under penalty of perjury, I’m the copyright owner or allowed to act for the owner.”', 'your full name, typed as your signature'])}<p>Just want a credit changed or a link removed? A short note is fine.</p>`
        ],
        [
          'If we took down your post by mistake',
          '<p>Write to us with what was removed, where it was, your contact details, and why you believe it was a mistake. We’ll review it, and may share your message with the person who complained.</p>'
        ],
        [
          'Repeat problems',
          '<p>We take down posts from people who keep sharing work that isn’t theirs, and we may refuse their new ones.</p>'
        ]
      ]
    );
  },

  /* ---- Accessibility (#access) ---- */
  access() {
    return legal('access', 'Accessibility', 'Everybody gets a seat at this table.', [
      [
        'What we do',
        `${bul(['Pages work with a keyboard, and photos have descriptions.', 'Text can be enlarged, and pages fit phones and big screens.', 'The site can be read in other languages by machine translation.'])}<p>We aim for the Web Content Accessibility Guidelines (WCAG) 2.2, level AA. We haven’t had an outside audit, so there may be gaps.</p>`
      ],
      [
        'Tell us what’s in the way',
        `<p>If something doesn’t work for you, ${ext(CONTACT, 'let us know')} which page it was and what you use to browse. We’ll try to fix it, or get you the information another way.</p>`
      ]
    ]);
  }
});
