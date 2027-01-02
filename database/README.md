# Give KinCooks a database

GitHub Pages can only hand out files, so it can't remember what visitors type. A free Supabase project does the remembering. The code is already in the site. It switches on when you paste in two settings.

**About 10 minutes, no coding.**

1. Go to [supabase.com](https://supabase.com), make a free account and choose **New project**. Name it `kincooks`, let it create a database password and save that in your password manager. The site never needs it.
2. In the project, open **SQL Editor**, paste in everything from [`setup.sql`](setup.sql) and press **Run**.
3. Open **Project Settings → API Keys** and copy the **publishable** key (or the older **anon public** key). Your project's address is on the same settings pages and looks like `https://abcdefgh.supabase.co`.
4. Open **Edge Functions → Deploy a new function** and add five: `pro-pay` with [`pro-pay/index.ts`](pro-pay/index.ts), `recipe-ideas` with [`recipe-ideas/index.ts`](recipe-ideas/index.ts), `check-video` with [`check-video/index.ts`](check-video/index.ts), `add-recipe` with [`add-recipe/index.ts`](add-recipe/index.ts), and `account` with [`account/index.ts`](account/index.ts). Turn off **Verify JWT** for all five (they check the key themselves).
5. Paste both into [`app/js/00-database-settings.js`](../app/js/00-database-settings.js), save, and publish `main` to `gh-pages`.

The publishable key is meant to be seen, so it's fine in a public file. **Never paste the `secret` or `service_role` key.** The site refuses keys that start with `sb_secret_`.

## Running it

- **Take one down:** untick `approved`, or delete the row.
- **AI checks every recipe, then it goes live by itself.** The [`add-recipe`](add-recipe/index.ts) Edge Function blocks spam, ads, links, contact details, insults, unsafe ingredients, copies and anything that isn't a recipe. Then it picks the sections. If it isn't sure, the recipe goes in one general section only: Desserts & sweets or Dinners around the world. Known dishes also get their country, from the `DISHES` list. To change the function, save it here first, then deploy a small `index.ts` that points at that exact commit. The database refuses recipes that come any other way. What the AI learned from the site's own recipes is in the `ai_models` table, so a brand new project needs that row copied over.
- **Ratings** are one per device for each recipe, in `recipe_ratings`. The totals are on the recipe. To check each one first, open `site_settings` and set `auto_publish` to `false`, then tick `approved` on the ones you like.
- **Up to 10 photos per recipe.** The database refuses more, and stops taking photos at 400 MB so the free 500 MB never fills up.
- **Videos are checked by AI first.** The [`check-video`](check-video/index.ts) Edge Function looks up a YouTube video's title and channel, and Supabase's built-in AI decides if it's about food. The database only accepts videos with `ok` ticked in `checked_videos`, so to overrule it, change that tick. It reads the title, not the footage. TikTok stopped sharing captions, so its videos can't be checked and are turned away.
- **AI sorts recipe ideas.** The [`recipe-ideas`](recipe-ideas/index.ts) Edge Function compares what someone types with every recipe. It learns 10 new recipes each time it’s used, and keeps what it learned in `ai_models`. After adding recipes, run `node database/recipe-ideas/make-words.js` and publish. If it’s off, the pages match words instead.
- **People can remove their own recipe** from the device they posted it on.

## Accounts

People sign in with a username and password. There's no email, because Supabase's free email only goes to your own team, so visitors would never get a reset message. Instead, each account gets a **recovery code**, shown once. Passwords and codes are stored scrambled, so nobody can look them up, including you.

- **Who has one:** the `accounts` table lists usernames. Each person's cookbook is in `saved_items`, up to 6 MB each. Please don't open it unless someone asks for help.
- **Remove one:** delete the user in **Authentication → Users**. Everything they saved goes with it.
- **Space:** the free plan holds 500 MB in all. Saving stops at 460 MB, and people see a message.
- **Backups:** the free plan doesn't make any, so people can download their own cookbook from the account page.
- Kids' profiles are never sent here.

## My People

Two adults can link their profiles with an invite that works once, for 7 days. Nobody can search for anyone else, and usernames are never shown.

- **Already have a database?** Run [`setup.sql`](setup.sql) again before you publish the site. It adds the new tables and leaves everything else alone.
- **Tables:** `kin_profiles` (names), `kin_links` (who's linked, and who shares a cookbook), `kin_invites` and `kin_recipes` (single recipes sent). The site can only reach them through the `kin_` functions.
- **Shared cookbooks** aren't copied. The person sees the latest recipes and library names, and nothing else.
- **Break a link:** delete its row in `kin_links`. The recipes sent between those two people go with it.

## KinCooks Pro

The Recipe Calculator and Restrictions Manager are sold separately through [Stripe](https://stripe.com). Each one is locked until someone pays, and can't be bought until its three links are in `app/js/00-database-settings.js`. **About 30 minutes.** Start in Stripe's test mode, then do the same steps again in live mode.

1. Make a Stripe account and finish its business details, so it can pay you.
2. Under **Product catalog**, add two products, each with three prices in US dollars:

   | Product | Monthly (recurring) | Yearly (recurring) | One month (one-off) |
   | --- | --- | --- | --- |
   | Recipe Calculator | $5 | $48 | $6 |
   | Restrictions Manager | $6 | $60 | $8 |

3. Make a **Payment Link** for each of the six prices. In each one:
   - Under **After payment**, choose to redirect to `https://era2828.github.io/kincooks/app/#prothanks`.
   - Under **Metadata**, add `product` with `calc` or `diet`, and `plan` with `month`, `year` or `once`.
   - Don't turn on free trials or coupons. Without the labels above, the app tells tools apart by price.
4. Under **Settings → Billing → Customer portal**, let customers cancel and update cards, and turn on the portal link.
5. Under **Developers → Webhooks**, add `https://YOUR-PROJECT.supabase.co/functions/v1/pro-pay` with these events: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `invoice.paid`, `customer.subscription.updated` and `customer.subscription.deleted`.
6. Copy the webhook's **signing secret** (it starts with `whsec_`). In Supabase, open **Edge Functions → Secrets** and save it as `STRIPE_WEBHOOK_SECRET`. Never put it in a file here.
7. Paste the six links and the portal link into `app/js/00-database-settings.js`, and publish.
8. Buy one yourself in test mode with Stripe's test card, and check that the tool unlocks.

- **Who has it:** the `pro_members` table. To give someone free access, add a row with their `user_id`, `calc` or `diet`, `once` and a date.
- **Payments:** the `pro_orders` table, which fills Order History. If your project was set up before it existed, run the KinCooks Pro part of `setup.sql` again and redeploy `pro-pay`.
- **Refunds:** refund in Stripe, then delete the person's row in `pro_members`.
- **Good to know:** KinCooks runs in the browser and its code is public, so a determined programmer could get around the lock. It's the normal trade-off for a site on GitHub Pages.
- **Before you launch:** have a lawyer look at the Pro part of the terms. Many states have rules about plans that renew.

## What visitors can't do

They can't read recipes that are waiting, approve their own, change anyone else's, or see the removal keys. `setup.sql` sets all of that up with row-level security.

## Good to know

- The free plan pauses a project after a week with no activity. Press **Restore** in Supabase to wake it up, or move to a paid plan. Recipes people added are also kept on their own devices.
- Kids Mode never sends anything to this database.
- Once you collect recipes and names from the public, the privacy policy on the site switches its wording to match. Have a lawyer look at the policies in `app/js/25-legal-pages.js`, since the site has a children's section.
