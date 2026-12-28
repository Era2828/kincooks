# Give KinCooks a database

GitHub Pages can only hand out files, so it can't remember what visitors type. A free Supabase project does the remembering. The code is already in the site. It switches on when you paste in two settings.

**About 10 minutes, no coding.**

1. Go to [supabase.com](https://supabase.com), make a free account and choose **New project**. Name it `kincooks`, let it create a database password and save that in your password manager. The site never needs it.
2. In the project, open **SQL Editor**, paste in everything from [`setup.sql`](setup.sql) and press **Run**.
3. Open **Project Settings → API Keys** and copy the **publishable** key (or the older **anon public** key). Your project's address is on the same settings pages and looks like `https://abcdefgh.supabase.co`.
4. Paste both into [`app/js/00-database-settings.js`](../app/js/00-database-settings.js), save, and publish `main` to `gh-pages`.

The publishable key is meant to be seen, so it's fine in a public file. **Never paste the `secret` or `service_role` key.** The site refuses keys that start with `sb_secret_`.

## Running it

- **Approve a recipe:** Table Editor → `recipes` → tick `approved`.
- **Take one down:** untick `approved`, or delete the row.
- **What goes live by itself:** recipes with no photo and no links. Photos and links always wait for you. To check every recipe first, open `site_settings` and set `auto_publish` to `false`.
- **People can remove their own recipe** from the device they posted it on.

## What visitors can't do

They can't read recipes that are waiting, approve their own, change anyone else's, or see the removal keys. `setup.sql` sets all of that up with row-level security.

## Good to know

- The free plan pauses a project after a week with no activity. Press **Restore** in Supabase to wake it up, or move to a paid plan. Recipes people added are also kept on their own devices.
- Kids Mode never sends anything to this database.
- Once you collect recipes and names from the public, the privacy policy on the site switches its wording to match. Have a lawyer look at the policies in `app/js/25-legal-pages.js`, since the site has a children's section.
