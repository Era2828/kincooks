# KinCooks

A family recipe app and website: swap the recipes your family really makes, measure Grandma's handful, and keep it all in your own cookbook.

KinCooks connects cultures and generations through recipes. Its tools and parent portal make cooking with your kid easier, so the traditions get passed on.

**[Open the app](https://era2828.github.io/kincooks/)**

Designed by Emily Andres, [910 Design Co.](https://910designco.wordpress.com)

![The KinCooks app on a computer and two phones](screenshots/KinCooks_App_Screens.jpg)

## Look around

| What | Where |
| --- | --- |
| Brand kit (PDF) | [brand/KinCooks_Brand_Kit.pdf](brand/KinCooks_Brand_Kit.pdf) |
| Logos and profile pictures | [brand/logo](brand/logo) |
| My Utensils pictures | [brand/utensils](brand/utensils) |
| Marketing campaign | [PDF](marketing/KinCooks_Marketing_Campaign.pdf) and [PowerPoint](marketing/KinCooks_Marketing_Campaign.pptx) |
| Recipe video | [marketing/KinCooks_Soda_Bread_Reel.mp4](marketing/KinCooks_Soda_Bread_Reel.mp4) (AI-generated animation) |
| Social media graphics | [social-graphics](social-graphics) |
| App screens | [screenshots](screenshots) |
| App code | [app](app) |

## What the app does

- **My Cookbook:** personal recipe libraries, favorites, lists and private family circles, saved to a free account so it's there on every device
- **My People:** link your profile with a partner or friend, open each other’s cookbooks, and send single recipes. Adults who share a device can each have a profile and switch between them
- **My Kids:** a tab in My Cookbook and in the menu at the top. Link a child's profile, share recipes with them, and give them tasks, projects and cooking assignments to finish and hand in
- **Manage Kids:** change a kid's nickname, age group, cooking level and likes, leave out foods they skip, and decide what they can do on their own as they grow. Safety rules by age always stay on
- **Growing up:** at 18, a child can stay linked or move their whole cookbook into their own account
- **Printing:** 3 x 5 recipe cards, and 6 x 9 softcover or hardcover books with family memories, gift notes, themes and your own cover photo. The PDFs follow Lulu's print sizes
- **44 languages:** the button is at the bottom of every page
- **KinCooks Pro:** one plan opens Fridge Assistant, Recipe Calculator and Restrictions Manager. $10 for one month, $9 a month, or $96 a year
- **Secure accounts:** sign in with an email and password, get strong password suggestions, and add two-step sign-in with an authenticator app
- **Fridge Assistant (Pro)** and **Restrictions Manager (Pro):** every recipe in the collection that fits what you have and every dietary need at the table. Rules decide what fits, and AI only puts the ideas in order
- **Photo dropdowns:** busy nights, star ingredients and other long lists open with a tap (`drop` in `app/js/02-photos-and-drawings.js`)
- **Results pages:** every tool that finds recipes shows all its matches, 25 to a page, with a count, page numbers and filters for kind of food, meal, country and time (`app/js/30c-results.js`)
- **Ingredient Muse:** type one ingredient and see the recipes that show it off, what it goes well with, and ways to use it by meal and time
- **My Family:** profiles for Dad, Mom and other grown-ups, linked to each other and the kids, with a cooking level that changes the recipes and the start-to-finish plan
- **Recipe Calculator (Pro):** converts amounts, turns pinches and glugs into real ones, translates a whole family recipe, remembers your family's handfuls, and lets cooks who have made a dish fine-tune the amounts
- **My Utensils:** every kitchen tool in one place, each drawn as its own utensil, with kitchen timers, and how-to guides for kids
- **Little KinCooks in Training:** a separate kids' space, set up by a parent and locked with a PIN
- **Family recipes:** a form that files each recipe under every category, meal and country it fits
- **Recipe cards:** our own version of every dish, in a card at the top of its page that opens into the whole recipe and prints at 3 × 5
- **Kids’ how-to guides:** safe jobs by age, with photos and steps
- 713 recipes by country, meal and food, each with our own recipe card, and **Star ingredients** pages for fig jam, hot pepper jelly, great cheeses, grilled cheeses and omelets, plus job lists and holiday plans

## Find your way around the code

Every file opens with a short description and a list of what's inside. Files load in number order.

| File | What's in it |
| --- | --- |
| `app/index.html` | Header, menus, home page and footer |
| `app/css/styles.css` | All styles, in four numbered sections |
| `app/js/01-helpers.js` | Shortcuts used everywhere |
| `app/js/02-photos-and-drawings.js` | Photo credits, AI-made pictures and the illustrated plates |
| `app/js/03-recipes.js` | The first recipes |
| `app/js/03a-sources.js` | New recipes, which sites we link to, and which dishes don’t show. The rules for adding a recipe are at the top |
| `app/js/03b-cards.js` | Our own ingredients, steps and times for every dish |
| `app/js/04-categories.js` | Foods, meals and countries |
| `app/js/05-state-and-cards.js` | Saved data, recipe cards, sharing and reviews |
| `app/js/06-pages.js` | The main pages |
| `app/js/07-page-tools.js` | Search, calculator, jobs and timers |
| `app/js/08-router.js` | Moving between pages |
| `app/js/09-kitchen-data.js` | Libraries, lists and kids' profiles |
| `app/js/10-family-circles.js` | Encrypted family sharing |
| `app/js/11-kitchen-items.js` | Account syncing and saved recipes |
| `app/js/12-popups.js` | Organize window, grown-up check and PIN |
| `app/js/13-measuring.js` | The math behind the Recipe Calculator |
| `app/js/14-kitchen-pages.js` | My Cookbook, My Utensils and Kids Mode pages |
| `app/js/15-kids-setup.js` | Kids Mode setup and permission |
| `app/js/16-kids-jobs.js` | Linked kids' profiles, shared recipes and jobs |
| `app/js/16a-manage-kids.js` | Manage Kids: cooking levels, likes, foods to skip and what each kid may do |
| `app/js/17-kitchen-actions.js` | Taps and forms in My Cookbook and Kids Mode |
| `app/js/18-cookbook-maker.js` | Memories, growing up, recipe cards and printed books |
| `app/js/19-languages.js` | The language button and translations |
| `app/js/20-grandmas-words.js` | The word converter and guide |
| `app/js/21-kids-safety.js` | Safe jobs by age, and the how-to guides |
| `app/js/22-recipe-cards.js` | The index card on every recipe |
| `app/js/22a-our-cards.js` | The recipe card at the top of each page and its pop-up |
| `app/js/23-database.js` | The shared recipe database (settings are in `00-database-settings.js`) |
| `app/js/24-family-recipes.js` | The family recipe form and pages |
| `app/js/25-legal-pages.js` | Privacy, terms, food safety, copyright and accessibility |
| `app/js/26-recipe-box.js` | Files saved recipes behind the right divider |
| `app/js/27-culture-night.js` | Kitchen Travel Guide: themes, menus and amounts |
| `app/js/27a-travel-guide.js` | Kitchen Travel Guide: the guide, its route, country phrases and passport |
| `app/js/28-country-versions.js` | “Italian version” and “Moroccan twist” swaps at the bottom of every recipe |
| `app/js/29-accounts.js` | Signing in, the profile menu and saving each cookbook to its account |
| `app/js/30-fridge.js` | Fridge Assistant: usual ingredients for every dish, and the matching |
| `app/js/30a-diets.js` | Restrictions Manager: dietary needs, easy trades and hidden ingredients. Add new recipes’ flour, soy or wine here |
| `app/js/30b-ingredient-inspo.js` | Ingredient Muse |
| `app/js/31-holidays.js` | Holiday Features: every holiday, its dates, recipes and plan |
| `app/js/32-circles.js` | My Circles: who’s in them, what’s new, and nominating the best cooks |
| `app/js/33-kids-additions.js` | Kids Mode game: type a dish, get ideas for what to add |
| `app/js/34-my-people.js` | My People: linking with a partner or friend, shared cookbooks, and switching adults on one device |
| `app/js/34a-family.js` | My Family: grown-ups’ profiles, cooking levels, picks and the start-to-finish plan |
| `app/js/34b-pro.js` | KinCooks Pro: the plan, its prices and the Pro labels |
| `app/js/03c-stars.js` | Star ingredients: fig jam, hot pepper jelly, cheeses, grilled cheeses and omelets |
| `app/js/34e-stars.js` | The star ingredient pages and home section |
| `app/js/34f-scenes.js` | Pictures for sections that used to be only words |
| `app/js/34c-busy.js` | Busy nights: times, few steps, familiar ingredients, low cost, one pot and hands-off |
| `app/js/34d-billing.js` | Shopping List, My Plans, Payments and Order History |
| `app/photo-check.html` | A helper page for checking that every photo matches its dish and finding free replacements. Nothing links to it |
| `app/data/recipe-words.json` | The recipe list the AI reads. Made by `database/recipe-ideas/make-words.js` |
| `app/js/35-actions-and-start.js` | Taps, forms and start-up |
| `database/` | Database setup, with a [10-minute guide](database/README.md) |

## Run it

Open `app/index.html` in a browser. There's nothing to install.

To work on it in GitHub Codespaces, press **Code**, then **Codespaces**, then **Create**. The app starts by itself on port 8000. If it doesn't, run `python3 -m http.server 8000` and open port 8000 from the Ports tab.

To share it, use the public address above. A codespace is a private workspace that goes to sleep, so its link only works for the person who made it.

Quick photo uploads on a recipe’s page need the version hosted in Claude. In this copy, libraries, lists, jobs and Kids Mode save in the browser, and the Recipe Calculator uses its measuring chart. The menus are translated into every language, and Google Translate or the browser does the rest of each page.

Kids Mode is a parental gate. It does not verify anyone's identity or age. Anyone launching it to the public should have a lawyer review children's privacy rules, such as COPPA in the United States, first.

## Credits

See [CREDITS.md](CREDITS.md). Photos and linked recipes belong to their owners. Brand, artwork and code © 2026 Emily Andres, 910 Design Co. All rights reserved.
