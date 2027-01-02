-- ============================================================================
--  KINCOOKS  |  DATABASE SETUP FOR SUPABASE
--  Open your project, choose SQL Editor, paste this whole file and press Run.
--  It’s safe to run again. It won’t erase any recipes.
-- ============================================================================

-- Family recipes. Visitors can only read the ones where “approved” is ticked.
create table if not exists public.recipes (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  approved boolean not null default false,
  title text not null check (char_length(title) between 2 and 70),
  category text not null check (category in ('dumplings','bread','cakes','pies','cookies','casseroles','rice','soups','mains','wraps','eggs','apps','dinners','sweets')),
  also text[] not null default '{}' check (cardinality(also) <= 5 and also <@ array['dumplings','bread','cakes','pies','cookies','casseroles','rice','soups','mains','wraps','eggs','apps','dinners','sweets']),
  meals text[] not null default '{}' check (cardinality(meals) <= 8 and meals <@ array['breakfast','lunch','dinner','appetizers','dessert','holiday','potluck','kids']),
  countries text[] not null default '{}' check (cardinality(countries) <= 3 and char_length(countries::text) <= 150),
  cook text not null default '' check (char_length(cook) <= 40),
  place text not null default '' check (char_length(place) <= 50),
  serves text not null default '' check (char_length(serves) <= 12),
  ingredients text not null check (char_length(ingredients) between 2 and 1500),
  method text not null check (char_length(method) between 2 and 3000),
  story text not null default '' check (char_length(story) <= 500),
  allergens text not null default '' check (char_length(allergens) <= 120),
  version_of text not null default '' check (char_length(version_of) <= 120),
  -- A small JPEG, stored with the recipe. The site shrinks photos before sending them.
  photo text check (photo is null or (char_length(photo) <= 300000 and photo ~ '^data:image/jpeg;base64,[A-Za-z0-9+/]+=*$')),
  has_photo boolean generated always as (photo is not null) stored
);

-- The date of the terms the cook agreed to.
alter table public.recipes add column if not exists agreed text not null default '' check (char_length(agreed) <= 20);

-- A YouTube or TikTok video, if there’s one. Only videos the food check said yes to get in.
alter table public.recipes add column if not exists video text not null default '' check (video ~ '^(https://www\.youtube\.com/watch\?v=[A-Za-z0-9_-]{11}|https://www\.tiktok\.com/@[A-Za-z0-9_.-]{1,40}/video/[0-9]{8,25})?$');

-- How many photos it has. Never more than 10.
alter table public.recipes add column if not exists photo_count int not null default 0 check (photo_count between 0 and 10);
update public.recipes set photo_count = 1 where photo is not null and photo_count = 0;

create index if not exists recipes_live on public.recipes (created_at desc) where approved;

-- Photos 2 to 10. The first photo stays with the recipe.
create table if not exists public.recipe_photos (
  recipe_id uuid not null references public.recipes on delete cascade,
  n int not null check (n between 2 and 10),
  photo text not null check (char_length(photo) <= 150000 and photo ~ '^data:image/jpeg;base64,[A-Za-z0-9+/]+=*$'),
  primary key (recipe_id, n)
);

-- Videos the food check has looked at. Only the “check-video” function can write here.
create table if not exists public.checked_videos (
  url text primary key,
  ok boolean not null,
  score real,
  title text not null default '',
  channel text not null default '',
  checked_at timestamptz not null default now()
);

-- What the AI learned from KinCooks’ own recipes, so it can sort new ones. Only our functions can read it.
create table if not exists public.ai_models (
  name text primary key,
  model jsonb not null,
  made_at timestamptz not null default now()
);

-- Star ratings, one per device for each recipe. The device’s key is scrambled, and nobody can read this table.
create table if not exists public.recipe_ratings (
  recipe_id uuid not null references public.recipes on delete cascade,
  rater bytea not null,
  stars int not null check (stars between 1 and 5),
  rated_at timestamptz not null default now(),
  primary key (recipe_id, rater)
);
create index if not exists recipe_ratings_recent on public.recipe_ratings (rated_at);

-- Rating totals everyone can see.
alter table public.recipes add column if not exists rating_count int not null default 0;
alter table public.recipes add column if not exists rating_sum int not null default 0;

-- Scrambled copies of the private keys that let people take down their own recipes. Nobody can read this table.
create table if not exists public.recipe_keys (
  recipe_id uuid primary key references public.recipes on delete cascade,
  key_hash bytea not null
);

-- Your choices.
--   auto_publish  true: every recipe goes live right away, photos included.
--                 false: every recipe waits until you tick “approved.”
create table if not exists public.site_settings (
  id boolean primary key default true check (id),
  auto_publish boolean not null default true
);
insert into public.site_settings (id) values (true) on conflict do nothing;

-- Lock everything, then open only what’s needed.
alter table public.recipes enable row level security;
alter table public.recipe_keys enable row level security;
alter table public.site_settings enable row level security;
alter table public.recipe_photos enable row level security;
alter table public.checked_videos enable row level security;
alter table public.ai_models enable row level security;
alter table public.recipe_ratings enable row level security;
revoke all on public.recipes, public.recipe_keys, public.site_settings, public.recipe_photos, public.checked_videos, public.ai_models, public.recipe_ratings from anon, authenticated;
grant select on public.recipes, public.recipe_photos to anon, authenticated;
grant select, insert, update on public.checked_videos, public.ai_models to service_role;
grant select on public.recipes to service_role;

drop policy if exists "Everyone can read approved recipes" on public.recipes;
create policy "Everyone can read approved recipes" on public.recipes
  for select to anon, authenticated using (approved);

drop policy if exists "Everyone can see photos of approved recipes" on public.recipe_photos;
create policy "Everyone can see photos of approved recipes" on public.recipe_photos
  for select to anon, authenticated using (exists (select 1 from public.recipes r where r.id = recipe_id and r.approved));

-- Adding a recipe. Only the “add-recipe” function can use this, after AI has checked the recipe for spam and sorted it.
create or replace function public.submit_recipe(p jsonb, remove_key text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  new_id uuid;
  live boolean;
  pic text := nullif(p->>'photo', '');
  more jsonb := case when jsonb_typeof(p->'photos') = 'array' then p->'photos' else '[]'::jsonb end;
  vid text := coalesce(p->>'video', '');
  words text := concat_ws(' ', p->>'title', p->>'cook', p->>'place', p->>'serves', p->>'ingredients', p->>'method', p->>'story', p->>'allergens');
begin
  if char_length(coalesce(remove_key, '')) not between 32 and 128 then
    raise exception 'Please try again from the recipe form.';
  end if;
  -- Web links are how spam gets in, so they’re turned away.
  if words ~* '(https?:|www\.|\.(com|net|org|ru|info|xyz|shop)\y|<[a-z/])' then
    raise exception 'Please take out any web links, then try again.';
  end if;
  -- At most 10 photos: the first one, and 9 more.
  if jsonb_array_length(more) > 9 or (pic is null and jsonb_array_length(more) > 0) then
    raise exception 'A recipe can have up to 10 photos.';
  end if;
  -- The free database holds 500 MB. Stop taking photos before it’s full, so recipes still fit.
  if pic is not null and pg_catalog.pg_database_size(pg_catalog.current_database()) > 400000000 then
    raise exception 'We’re out of room for photos right now. Please leave them out and try again.';
  end if;
  -- A video needs a yes from the food check first.
  if vid <> '' and not exists (select 1 from public.checked_videos v where v.url = vid and v.ok) then
    raise exception 'That video hasn’t passed our food check.';
  end if;
  -- A brake on spam: at most 40 new recipes an hour, and 500 waiting, across the whole site.
  if (select count(*) from public.recipes where created_at > now() - interval '1 hour') >= 40
     or (select count(*) from public.recipes where not approved) >= 500 then
    raise exception 'The recipe box is busy right now. Please try again later.';
  end if;
  select s.auto_publish into live from public.site_settings s;
  insert into public.recipes (approved, title, category, also, meals, countries, cook, place, serves, ingredients, method, story, allergens, version_of, agreed, photo, photo_count, video)
  values (
    coalesce(live, false),
    btrim(p->>'title'),
    p->>'category',
    coalesce(array(select jsonb_array_elements_text(p->'also')), '{}'),
    -- Cakes, cookies and sweets are always desserts, too.
    array(select distinct m from (
      select jsonb_array_elements_text(p->'meals') as m
      union select 'dessert' where p->>'category' in ('cakes', 'cookies', 'sweets')
    ) as x),
    coalesce(array(select jsonb_array_elements_text(p->'countries')), '{}'),
    coalesce(p->>'cook', ''), coalesce(p->>'place', ''), coalesce(p->>'serves', ''),
    btrim(p->>'ingredients'), btrim(p->>'method'),
    coalesce(p->>'story', ''), coalesce(p->>'allergens', ''), coalesce(p->>'version_of', ''), coalesce(p->>'agreed', ''), pic,
    case when pic is null then 0 else 1 + jsonb_array_length(more) end, vid
  ) returning id into new_id;
  insert into public.recipe_photos (recipe_id, n, photo)
    select new_id, (x.ord + 1)::int, x.v from jsonb_array_elements_text(more) with ordinality as x(v, ord);
  insert into public.recipe_keys values (new_id, sha256(convert_to(remove_key, 'UTF8')));
  return jsonb_build_object('id', new_id, 'approved', coalesce(live, false));
end $$;

-- Taking down your own recipe, with the private key saved on your device.
create or replace function public.remove_recipe(recipe uuid, remove_key text)
returns boolean language plpgsql security definer set search_path = '' as $$
begin
  delete from public.recipes r using public.recipe_keys k
    where r.id = recipe and k.recipe_id = r.id and k.key_hash = sha256(convert_to(remove_key, 'UTF8'));
  return found;
end $$;

-- Rating a recipe. Rating again changes your stars.
create or replace function public.rate_recipe(recipe uuid, stars int, rater_key text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  n int;
  total int;
begin
  if stars is null or stars not between 1 and 5 or char_length(coalesce(rater_key, '')) not between 32 and 128 then
    raise exception 'Please pick 1 to 5 stars.';
  end if;
  -- Locks the recipe, so two ratings at once still add up.
  perform 1 from public.recipes r where r.id = recipe and r.approved for update;
  if not found then
    raise exception 'That recipe isn’t here any more.';
  end if;
  -- A brake on misuse: 600 ratings an hour across the site.
  if (select count(*) from public.recipe_ratings x where x.rated_at > now() - interval '1 hour') >= 600 then
    raise exception 'Ratings are busy right now. Please try again later.';
  end if;
  insert into public.recipe_ratings as x (recipe_id, rater, stars)
    values (recipe, sha256(convert_to(rater_key, 'UTF8')), rate_recipe.stars)
    on conflict (recipe_id, rater) do update set stars = excluded.stars, rated_at = now();
  select count(*), coalesce(sum(x.stars), 0) into n, total from public.recipe_ratings x where x.recipe_id = recipe;
  update public.recipes r set rating_count = n, rating_sum = total where r.id = recipe;
  return jsonb_build_object('count', n, 'sum', total);
end $$;

-- Visitors can rate, and remove their own recipe. Adding one has to go through the AI check.
revoke all on function public.submit_recipe(jsonb, text), public.remove_recipe(uuid, text), public.rate_recipe(uuid, int, text) from public, anon, authenticated;
grant execute on function public.remove_recipe(uuid, text), public.rate_recipe(uuid, int, text) to anon, authenticated;
grant execute on function public.submit_recipe(jsonb, text) to service_role;

-- ============================================================================
-- ACCOUNTS: signing in and keeping each person’s cookbook
-- ============================================================================

-- An email (or a username, for accounts made before emails) and a scrambled recovery code. Only the “account” function can read this.
create table if not exists public.accounts (
  user_id uuid primary key references auth.users on delete cascade,
  username text not null unique check (username ~ '^[a-z0-9][a-z0-9._-]{1,18}[a-z0-9]$'),
  code_hash text not null,
  created_at timestamptz not null default now()
);

-- Tries at signing up or using a recovery code, so nobody can guess forever.
create table if not exists public.account_tries (
  who text not null,
  tried_at timestamptz not null default now()
);
create index if not exists account_tries_who on public.account_tries (who, tried_at);

-- Each person’s cookbook, in parts: saved recipes, books, memories and so on. Only they can read it.
create table if not exists public.saved_items (
  user_id uuid not null references auth.users on delete cascade,
  item text not null check (item in ('st-me', 'memories', 'books', 'cardnotes', 'mine', 'meas', 'culture', 'culturepics', 'rated', 'rk', 'fridge')),
  value jsonb not null,
  rev bigint not null default 1,
  saved_at timestamptz not null default now(),
  primary key (user_id, item)
);

alter table public.accounts enable row level security;
alter table public.account_tries enable row level security;
alter table public.saved_items enable row level security;
revoke all on public.accounts, public.account_tries, public.saved_items from anon, authenticated;
grant select on public.saved_items to authenticated;
grant select, insert, update, delete on public.accounts to service_role;
drop policy if exists "People can read their own cookbook" on public.saved_items;
create policy "People can read their own cookbook" on public.saved_items
  for select to authenticated using ((select auth.uid()) = user_id);

-- Saves one part of your cookbook. “was” is the version you last saw. If another device saved since, you get that one back to combine.
create or replace function public.save_item(item text, value jsonb, was bigint)
returns jsonb language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
declare
  me uuid := auth.uid();
  now_rev bigint;
  now_value jsonb;
  size bigint := octet_length(save_item.value::text);
begin
  if me is null or not exists (select 1 from public.accounts a where a.user_id = me) then
    raise exception 'Please sign in again.';
  end if;
  if save_item.value is null or size > 4000000 then
    raise exception 'That’s too big to save.';
  end if;
  -- Up to 6 MB each, and the free database stops at 500 MB.
  if size + coalesce((select sum(octet_length(s.value::text)) from public.saved_items s where s.user_id = me and s.item <> save_item.item), 0) > 6000000 then
    raise exception 'Your cookbook is full. Take out a few photos, then try again.';
  end if;
  if pg_catalog.pg_database_size(pg_catalog.current_database()) > 460000000 then
    raise exception 'KinCooks is out of room right now. Your changes are safe on this device.';
  end if;
  select s.rev, s.value into now_rev, now_value from public.saved_items s where s.user_id = me and s.item = save_item.item for update;
  if found and now_rev <> coalesce(was, 0) then
    return jsonb_build_object('conflict', true, 'rev', now_rev, 'value', now_value);
  end if;
  insert into public.saved_items as s (user_id, item, value) values (me, save_item.item, save_item.value)
    on conflict (user_id, item) do update set value = excluded.value, rev = s.rev + 1, saved_at = now()
    returning s.rev into now_rev;
  return jsonb_build_object('rev', now_rev);
end $$;

-- Counts a try. Says no after too many.
create or replace function public.account_try(name text, most int, minutes int)
returns boolean language plpgsql security definer set search_path = '' as $$
begin
  delete from public.account_tries t where t.tried_at < now() - interval '1 day';
  if (select count(*) from public.account_tries t where t.who = name and t.tried_at > now() - make_interval(mins => minutes)) >= most then
    return false;
  end if;
  insert into public.account_tries (who) values (name);
  return true;
end $$;

-- Signs someone out everywhere, after their password changes.
create or replace function public.account_sign_out(who uuid)
returns void language sql security definer set search_path = '' as $$
  delete from auth.sessions s where s.user_id = who;
$$;

revoke all on function public.save_item(text, jsonb, bigint), public.account_try(text, int, int), public.account_sign_out(uuid) from public, anon, authenticated;
grant execute on function public.save_item(text, jsonb, bigint) to authenticated;
grant execute on function public.account_try(text, int, int), public.account_sign_out(uuid) to service_role;

-- ============================================================================
-- SIGNING IN WITH AN EMAIL
-- email_ok means the person typed in a code we sent there. “reminded” is in the KinCooks Pro part below.
-- ============================================================================
alter table public.accounts alter column username drop not null;
alter table public.accounts add column if not exists email text;
alter table public.accounts add column if not exists email_ok boolean not null default false;
create unique index if not exists accounts_email on public.accounts (email);
do $$ begin
  if not exists (select 1 from pg_catalog.pg_constraint where conname = 'accounts_login') then
    alter table public.accounts add constraint accounts_login check (
      (username is not null or email is not null)
      and (email is null or (email = lower(email) and char_length(email) <= 254 and email ~ '^[^@[:space:]]+@[^@[:space:]]+[.][^@[:space:]]+$')));
  end if;
end $$;

-- Codes we’ve emailed, scrambled. Each one works once, for 15 minutes, with 5 tries.
create table if not exists public.account_codes (
  kind text not null check (kind in ('signup', 'reset', 'email')),
  email text not null,
  user_id uuid references auth.users on delete cascade,
  code_hash text not null,
  tries int not null default 0,
  made_at timestamptz not null default now(),
  primary key (kind, email)
);
alter table public.account_codes enable row level security;
revoke all on public.account_codes from public, anon, authenticated;

-- Finds an account by its email or username.
create or replace function public.account_find(login text)
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('user_id', a.user_id, 'email', a.email, 'email_ok', a.email_ok, 'username', a.username, 'code_hash', a.code_hash,
    'two', exists (select 1 from auth.mfa_factors f where f.user_id = a.user_id and f.status = 'verified'))
  from public.accounts a
  where case when position('@' in login) > 0 then a.email = lower(login) else a.username = lower(login) end;
$$;

create or replace function public.account_add(who uuid, mail text, hash text, ok boolean)
returns void language sql security definer set search_path = '' as $$
  insert into public.accounts (user_id, email, code_hash, email_ok) values (who, mail, hash, ok);
$$;

-- A sign-in with this email that never became a KinCooks account. Someone may have typed in an address that isn’t theirs.
create or replace function public.account_stray(mail text)
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('user_id', u.id, 'confirmed', u.email_confirmed_at is not null)
  from auth.users u where lower(u.email) = mail and not exists (select 1 from public.accounts a where a.user_id = u.id) limit 1;
$$;

create or replace function public.account_set(who uuid, hash text default null, mail text default null, ok boolean default null)
returns void language sql security definer set search_path = '' as $$
  update public.accounts a set code_hash = coalesce(hash, a.code_hash), email = coalesce(mail, a.email), email_ok = coalesce(ok, a.email_ok) where a.user_id = who;
$$;

create or replace function public.account_code_put(kind_is text, mail text, who uuid, hash text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  delete from public.account_codes c where c.made_at < now() - interval '1 day';
  insert into public.account_codes as c (kind, email, user_id, code_hash) values (kind_is, mail, who, hash)
    on conflict (kind, email) do update set user_id = excluded.user_id, code_hash = excluded.code_hash, tries = 0, made_at = now();
end $$;

-- Checks a code. Every wrong try counts, and a right one is used up.
create or replace function public.account_code_use(kind_is text, mail text, who uuid, hash text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  c public.account_codes;
begin
  select * into c from public.account_codes x where x.kind = kind_is and x.email = mail for update;
  if not found or c.tries >= 5 or c.made_at < now() - interval '15 minutes' or c.user_id is distinct from who then return false; end if;
  if c.code_hash <> hash then
    update public.account_codes x set tries = x.tries + 1 where x.kind = kind_is and x.email = mail;
    return false;
  end if;
  delete from public.account_codes x where x.kind = kind_is and x.email = mail;
  return true;
end $$;

-- Turns off two-step sign-in. Used when someone gets back in with their recovery code.
create or replace function public.account_two_off(who uuid)
returns void language sql security definer set search_path = '' as $$
  delete from auth.mfa_factors f where f.user_id = who;
$$;

-- What the account page shows, for the person who’s signed in.
create or replace function public.account_read()
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('email', a.email, 'ok', a.email_ok, 'username', a.username,
    'two', exists (select 1 from auth.mfa_factors f where f.user_id = a.user_id and f.status = 'verified'))
  from public.accounts a where a.user_id = auth.uid();
$$;

revoke all on function public.account_find(text), public.account_add(uuid, text, text, boolean), public.account_stray(text), public.account_set(uuid, text, text, boolean), public.account_code_put(text, text, uuid, text), public.account_code_use(text, text, uuid, text), public.account_two_off(uuid), public.account_read() from public, anon, authenticated;
grant execute on function public.account_find(text), public.account_add(uuid, text, text, boolean), public.account_stray(text), public.account_set(uuid, text, text, boolean), public.account_code_put(text, text, uuid, text), public.account_code_use(text, text, uuid, text), public.account_two_off(uuid) to service_role;
grant execute on function public.account_read() to authenticated;

-- Runs before every request from the site. A pass stops working the moment its person signs out or changes their password,
-- and anyone with two-step sign-in has to have finished the second step.
create or replace function public.api_gate()
returns void language plpgsql stable security definer set search_path = '' as $$
declare
  j jsonb := nullif(current_setting('request.jwt.claims', true), '')::jsonb;
begin
  if j->>'role' is distinct from 'authenticated' then return; end if;
  if not exists (select 1 from auth.sessions s where s.id::text = j->>'session_id' and s.user_id::text = j->>'sub')
    or (j->>'aal' is distinct from 'aal2' and exists (select 1 from auth.mfa_factors f where f.user_id::text = j->>'sub' and f.status = 'verified')) then
    raise sqlstate 'PGRST' using
      message = json_build_object('code', 'signin', 'message', 'Please sign in again.')::text,
      detail = json_build_object('status', 401, 'headers', json_build_object())::text;
  end if;
end $$;
revoke all on function public.api_gate() from public;
grant execute on function public.api_gate() to anon, authenticated, service_role;
alter role authenticator set pgrst.db_pre_request = 'public.api_gate';
notify pgrst, 'reload config';

-- ============================================================================
-- CIRCLES: private sharing between the people who have a circle’s code
-- ============================================================================

-- What people send to their circles. “tag” is a one-way fingerprint of the circle’s code, and “d” is scrambled with that code.
-- slot: me = a member’s name, r = a shared recipe, f = a favorite cook, b = who makes a dish best.
-- Nothing here expires. It stays until the person takes it back, leaves or deletes their account.
create table if not exists public.circle_posts (
  tag text not null check (tag ~ '^[0-9a-f]{20}$'),
  user_id uuid not null references auth.users on delete cascade,
  slot text not null check (slot ~ '^(me|[rfb]:[0-9a-f]{16})$'),
  iv text not null check (char_length(iv) between 12 and 40),
  d text not null check (char_length(d) between 16 and 200000),
  made_at timestamptz not null default now(),
  saved_at timestamptz not null default now(),
  primary key (tag, user_id, slot)
);
create index if not exists circle_posts_person on public.circle_posts (user_id);
alter table public.circle_posts enable row level security;
revoke all on public.circle_posts from anon, authenticated;

-- Reads your circles. You need each circle’s fingerprint, which only its code can make. Anything older than “since” comes without its contents.
create or replace function public.circle_read(tags text[], since timestamptz default null)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
begin
  if me is null or not exists (select 1 from public.accounts a where a.user_id = me) then
    raise exception 'Please sign in again.';
  end if;
  if coalesce(cardinality(tags), 0) > 40 then
    raise exception 'That’s too many circles at once.';
  end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'g', x.tag, 'slot', x.slot, 'iv', x.iv, 'me', x.user_id = me,
      'who', left(encode(sha256(convert_to(x.user_id::text || x.tag, 'UTF8')), 'hex'), 16),
      'at', x.made_at, 'up', x.saved_at,
      'd', case when since is null or x.saved_at >= since then x.d end))
    from (select * from public.circle_posts p where p.tag = any (tags) order by p.saved_at desc limit 1500) x
  ), '[]'::jsonb);
end $$;

-- Sends one thing to a circle, or changes it.
create or replace function public.circle_send(tag text, slot text, iv text, d text)
returns void language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
declare
  me uuid := auth.uid();
begin
  if me is null or not exists (select 1 from public.accounts a where a.user_id = me) then
    raise exception 'Please sign in again.';
  end if;
  if (select count(*) >= 400 or coalesce(sum(char_length(p.d)), 0) + char_length(circle_send.d) > 4000000
      from public.circle_posts p
      where p.user_id = me and (p.tag, p.slot) is distinct from (circle_send.tag, circle_send.slot)) then
    raise exception 'You’ve shared as much as your account can hold. Take back a few older recipes, then try again.';
  end if;
  if pg_catalog.pg_database_size(pg_catalog.current_database()) > 460000000 then
    raise exception 'KinCooks is out of room right now. Please try again later.';
  end if;
  insert into public.circle_posts as p (tag, user_id, slot, iv, d)
    values (circle_send.tag, me, circle_send.slot, circle_send.iv, circle_send.d)
    on conflict (tag, user_id, slot) do update set iv = excluded.iv, d = excluded.d, saved_at = now();
end $$;

-- Takes one thing back. With no slot, leaves the circle: your name and nominations go, and recipes you shared stay.
create or replace function public.circle_drop(tag text, slot text default null)
returns void language sql security definer set search_path = '' as $$
  delete from public.circle_posts p
  where p.user_id = auth.uid() and p.tag = circle_drop.tag
    and case when circle_drop.slot is null then p.slot not like 'r:%' else p.slot = circle_drop.slot end;
$$;

revoke all on function public.circle_read(text[], timestamptz), public.circle_send(text, text, text, text), public.circle_drop(text, text) from public, anon, authenticated;
grant execute on function public.circle_read(text[], timestamptz), public.circle_send(text, text, text, text), public.circle_drop(text, text) to authenticated;

-- ============================================================================
-- MY PEOPLE: linking two adults’ profiles, so they can share cookbooks and recipes
-- ============================================================================

-- What linked people see: a name you choose and a line about your cooking. Your username is never shown.
create table if not exists public.kin_profiles (
  user_id uuid primary key references public.accounts on delete cascade,
  name text not null check (char_length(name) between 1 and 40),
  about text not null default '' check (char_length(about) <= 120)
);

-- Two linked people. Each one picks what to call the link, and whether the other can open their cookbook.
create table if not exists public.kin_links (
  id uuid primary key default gen_random_uuid(),
  a uuid not null references public.accounts on delete cascade,
  b uuid not null references public.accounts on delete cascade,
  a_kind text not null check (a_kind in ('partner', 'friend', 'family')),
  b_kind text not null check (b_kind in ('partner', 'friend', 'family')),
  a_shares boolean not null default false,
  b_shares boolean not null default false,
  a_seen timestamptz not null default now(),
  b_seen timestamptz not null default now(),
  made_at timestamptz not null default now(),
  check (a <> b)
);
create unique index if not exists kin_links_pair on public.kin_links (least(a, b), greatest(a, b));
create index if not exists kin_links_a on public.kin_links (a);
create index if not exists kin_links_b on public.kin_links (b);

-- Invites. Each code works once, for 7 days.
create table if not exists public.kin_invites (
  code text primary key check (code ~ '^[0-9a-f]{16}$'),
  user_id uuid not null references public.accounts on delete cascade,
  kind text not null check (kind in ('partner', 'friend', 'family')),
  shares boolean not null default false,
  made_at timestamptz not null default now()
);
create index if not exists kin_invites_person on public.kin_invites (user_id);

-- Single recipes one person sent the other: “ref” for a recipe that’s already in the app, or “card” for a person’s own.
create table if not exists public.kin_recipes (
  id uuid primary key default gen_random_uuid(),
  link uuid not null references public.kin_links on delete cascade,
  sender uuid not null references public.accounts on delete cascade,
  title text not null check (char_length(title) between 1 and 120),
  ref text check (ref ~ '^r:[A-Za-z0-9_-]{1,150}$'),
  card jsonb check (card is null or (jsonb_typeof(card) = 'object' and octet_length(card::text) <= 40000)),
  note text not null default '' check (char_length(note) <= 300),
  sent_at timestamptz not null default now(),
  check ((ref is null) <> (card is null))
);
create index if not exists kin_recipes_link on public.kin_recipes (link, sent_at desc);
create index if not exists kin_recipes_sender on public.kin_recipes (sender, sent_at);

-- Nobody reads these tables directly. Everything goes through the functions below.
alter table public.kin_profiles enable row level security;
alter table public.kin_links enable row level security;
alter table public.kin_invites enable row level security;
alter table public.kin_recipes enable row level security;
revoke all on public.kin_profiles, public.kin_links, public.kin_invites, public.kin_recipes from anon, authenticated;

-- Who’s asking? Only for the functions below.
create or replace function public.kin_who()
returns uuid language plpgsql stable security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
begin
  if me is null or not exists (select 1 from public.accounts a where a.user_id = me) then
    raise exception 'Please sign in again.';
  end if;
  return me;
end $$;

-- Saves your profile.
create or replace function public.kin_me(name text, about text default '')
returns void language plpgsql security definer set search_path = '' as $$
declare
  me uuid := public.kin_who();
begin
  if btrim(coalesce(kin_me.name, '')) = '' then
    raise exception 'Please type a name.';
  end if;
  insert into public.kin_profiles as p (user_id, name, about)
    values (me, left(btrim(kin_me.name), 40), left(btrim(coalesce(kin_me.about, '')), 120))
    on conflict (user_id) do update set name = excluded.name, about = excluded.about;
end $$;

-- Your profile, your people, your open invites, and the recipes sent either way (without their contents).
create or replace function public.kin_read()
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  me uuid := public.kin_who();
begin
  return jsonb_build_object(
    'now', now(),
    'me', (select jsonb_build_object('n', p.name, 'about', p.about) from public.kin_profiles p where p.user_id = me),
    'people', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', l.id, 'n', p.name, 'about', p.about, 'at', l.made_at,
        'kind', case when l.a = me then l.a_kind else l.b_kind end,
        'mine', case when l.a = me then l.a_shares else l.b_shares end,
        'theirs', case when l.a = me then l.b_shares else l.a_shares end,
        'new', l.made_at > case when l.a = me then l.a_seen else l.b_seen end) order by p.name, l.id)
      from public.kin_links l
      join public.kin_profiles p on p.user_id = case when l.a = me then l.b else l.a end
      where me in (l.a, l.b)), '[]'::jsonb),
    'invites', coalesce((
      select jsonb_agg(jsonb_build_object('code', i.code, 'kind', i.kind, 'shares', i.shares, 'until', i.made_at + interval '7 days') order by i.made_at desc)
      from public.kin_invites i where i.user_id = me and i.made_at > now() - interval '7 days'), '[]'::jsonb),
    'recipes', coalesce((
      select jsonb_agg(jsonb_build_object('id', x.id, 'link', x.link, 'me', x.sender = me, 't', x.title, 'ref', x.ref,
        'note', x.note, 'at', x.sent_at, 'new', x.sender <> me and x.sent_at > x.seen) order by x.sent_at desc)
      from (
        select r.*, case when l.a = me then l.a_seen else l.b_seen end as seen
        from public.kin_recipes r join public.kin_links l on l.id = r.link
        where me in (l.a, l.b) order by r.sent_at desc limit 200) x), '[]'::jsonb));
end $$;

-- Makes an invite.
create or replace function public.kin_invite(kind text, shares boolean)
returns text language plpgsql security definer set search_path = '' as $$
declare
  me uuid := public.kin_who();
  -- 60-odd random bits. The ends of a random uuid, skipping its fixed parts.
  u text := replace(gen_random_uuid()::text, '-', '');
  c text := left(u, 12) || right(u, 4);
begin
  if not exists (select 1 from public.kin_profiles p where p.user_id = me) then
    raise exception 'Please fill in your profile first.';
  end if;
  delete from public.kin_invites i where i.made_at < now() - interval '7 days';
  if (select count(*) from public.kin_invites i where i.user_id = me) >= 10 then
    raise exception 'You have 10 invites open already. Cancel one first.';
  end if;
  insert into public.kin_invites (code, user_id, kind, shares) values (c, me, kin_invite.kind, coalesce(kin_invite.shares, false));
  return c;
end $$;

-- Cancels an invite.
create or replace function public.kin_uninvite(code text)
returns void language sql security definer set search_path = '' as $$
  delete from public.kin_invites i where i.code = kin_uninvite.code and i.user_id = auth.uid();
$$;

-- Who sent this invite? Twenty tries an hour, so nobody can guess codes. It answers instead of raising, so each try counts.
create or replace function public.kin_peek(code text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  me uuid := public.kin_who();
  i public.kin_invites;
begin
  if not public.account_try('kin:' || me, 20, 60) then
    return jsonb_build_object('ok', false, 'reason', 'slow');
  end if;
  select * into i from public.kin_invites x where x.code = kin_peek.code and x.made_at > now() - interval '7 days';
  if not found then
    return jsonb_build_object('ok', false, 'reason', 'gone');
  end if;
  if i.user_id = me then
    return jsonb_build_object('ok', false, 'reason', 'self');
  end if;
  if exists (select 1 from public.kin_links l where least(l.a, l.b) = least(me, i.user_id) and greatest(l.a, l.b) = greatest(me, i.user_id)) then
    return jsonb_build_object('ok', false, 'reason', 'already');
  end if;
  return (select jsonb_build_object('ok', true, 'n', p.name, 'about', p.about, 'kind', i.kind, 'shares', i.shares)
    from public.kin_profiles p where p.user_id = i.user_id);
end $$;

-- Says yes to an invite. The code stops working.
create or replace function public.kin_join(code text, shares boolean)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  me uuid := public.kin_who();
  look jsonb := public.kin_peek(kin_join.code);
  i public.kin_invites;
  new_id uuid;
begin
  if not (look->>'ok')::boolean then
    return look;
  end if;
  if not exists (select 1 from public.kin_profiles p where p.user_id = me) then
    raise exception 'Please fill in your profile first.';
  end if;
  delete from public.kin_invites x where x.code = kin_join.code returning * into i;
  if not found then
    return jsonb_build_object('ok', false, 'reason', 'gone');
  end if;
  if (select count(*) from public.kin_links l where me in (l.a, l.b)) >= 60
     or (select count(*) from public.kin_links l where i.user_id in (l.a, l.b)) >= 60 then
    raise exception 'A profile can be linked with up to 60 people.';
  end if;
  -- The person who sent the invite sees this as news. The person joining doesn’t need to.
  insert into public.kin_links (a, b, a_kind, b_kind, a_shares, b_shares, a_seen)
    values (i.user_id, me, i.kind, i.kind, i.shares, coalesce(kin_join.shares, false), now() - interval '1 second')
    on conflict do nothing
    returning id into new_id;
  if new_id is null then
    return jsonb_build_object('ok', false, 'reason', 'already');
  end if;
  return jsonb_build_object('ok', true, 'id', new_id);
end $$;

-- Changes your side of a link: what you call it, and whether they can open your cookbook.
create or replace function public.kin_set(link uuid, kind text, shares boolean)
returns void language plpgsql security definer set search_path = '' as $$
declare
  me uuid := public.kin_who();
begin
  update public.kin_links l set
    a_kind = case when l.a = me then kin_set.kind else l.a_kind end,
    b_kind = case when l.b = me then kin_set.kind else l.b_kind end,
    a_shares = case when l.a = me then kin_set.shares else l.a_shares end,
    b_shares = case when l.b = me then kin_set.shares else l.b_shares end
  where l.id = kin_set.link and me in (l.a, l.b);
  if not found then
    raise exception 'You aren’t linked any more.';
  end if;
end $$;

-- Unlinks two people. Either one can, and it ends for both. Recipes they already saved stay in their own cookbooks.
create or replace function public.kin_unlink(link uuid)
returns void language sql security definer set search_path = '' as $$
  delete from public.kin_links l where l.id = kin_unlink.link and auth.uid() in (l.a, l.b);
$$;

-- Opens a linked person’s cookbook, if they turned that on. Always the latest version.
-- Only recipes and library names. Never their lists, circles and codes, notes, memories, reviews or which ones are favorites.
create or replace function public.kin_cookbook(link uuid)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  me uuid := public.kin_who();
  them uuid;
  v jsonb;
begin
  select case when l.a = me then l.b else l.a end into them from public.kin_links l
    where l.id = kin_cookbook.link and ((l.a = me and l.b_shares) or (l.b = me and l.a_shares));
  if them is null then
    raise exception 'This cookbook isn’t shared with you right now.';
  end if;
  select s.value into v from public.saved_items s where s.user_id = them and s.item = 'st-me';
  return jsonb_build_object(
    'cards', coalesce((
      select jsonb_object_agg(c.key, (
        select coalesce(jsonb_object_agg(f.key, f.value), '{}'::jsonb) from jsonb_each(c.value) f
        where f.key in ('t', 'k', 'n', 'w', 'i', 'm', 's', 'y', 'sv', 'al', 'at')))
      from jsonb_each(case when jsonb_typeof(v->'cards') = 'object' then v->'cards' else '{}'::jsonb end) c
      where jsonb_typeof(c.value) = 'object'), '{}'::jsonb),
    'libs', coalesce((
      select jsonb_agg(jsonb_build_object('id', l.value->'id', 'n', l.value->'n') order by l.ordinality)
      from jsonb_array_elements(case when jsonb_typeof(v->'libs') = 'array' then v->'libs' else '[]'::jsonb end) with ordinality l
      where jsonb_typeof(l.value) = 'object'), '[]'::jsonb),
    'put', case when jsonb_typeof(v->'put') = 'object' then v->'put' else '{}'::jsonb end,
    'saved', coalesce((
      select jsonb_agg(distinct k.key) from (
        select x.key from jsonb_each(case when jsonb_typeof(v->'fav') = 'object' then v->'fav' else '{}'::jsonb end) x
        union select x.key from jsonb_each(case when jsonb_typeof(v->'box') = 'object' then v->'box' else '{}'::jsonb end) x
        union select x.key from jsonb_each(case when jsonb_typeof(v->'put') = 'object' then v->'put' else '{}'::jsonb end) x
          where x.value <> '[]'::jsonb
      ) k where k.key like 'r:%'), '[]'::jsonb));
end $$;

-- Sends one recipe to one person.
create or replace function public.kin_send(link uuid, title text, ref text, card jsonb, note text)
returns void language plpgsql security definer set search_path = '' as $$
declare
  me uuid := public.kin_who();
begin
  if not exists (select 1 from public.kin_links l where l.id = kin_send.link and me in (l.a, l.b)) then
    raise exception 'You aren’t linked any more.';
  end if;
  if (select count(*) from public.kin_recipes r where r.sender = me and r.sent_at > now() - interval '1 hour') >= 60 then
    raise exception 'That’s a lot of recipes. Please wait an hour, then send more.';
  end if;
  if (select count(*) from public.kin_recipes r where r.sender = me) >= 500 then
    raise exception 'You’ve sent as many recipes as your account can hold. Take back a few older ones, then try again.';
  end if;
  if pg_catalog.pg_database_size(pg_catalog.current_database()) > 460000000 then
    raise exception 'KinCooks is out of room right now. Please try again later.';
  end if;
  insert into public.kin_recipes (link, sender, title, ref, card, note)
    values (kin_send.link, me, left(btrim(kin_send.title), 120), kin_send.ref, kin_send.card, left(btrim(coalesce(kin_send.note, '')), 300));
end $$;

-- Reads one recipe that was sent to you, or that you sent.
create or replace function public.kin_recipe(recipe uuid)
returns jsonb language sql stable security definer set search_path = '' as $$
  select r.card from public.kin_recipes r join public.kin_links l on l.id = r.link
  where r.id = kin_recipe.recipe and auth.uid() in (l.a, l.b);
$$;

-- Takes a recipe back, or clears away one that was sent to you.
create or replace function public.kin_drop(recipe uuid)
returns void language sql security definer set search_path = '' as $$
  delete from public.kin_recipes r using public.kin_links l
  where r.id = kin_drop.recipe and l.id = r.link and auth.uid() in (l.a, l.b);
$$;

-- Remembers that you’ve seen what’s new.
create or replace function public.kin_seen(upto timestamptz)
returns void language sql security definer set search_path = '' as $$
  update public.kin_links l set
    a_seen = case when l.a = auth.uid() then greatest(l.a_seen, least(upto, now())) else l.a_seen end,
    b_seen = case when l.b = auth.uid() then greatest(l.b_seen, least(upto, now())) else l.b_seen end
  where auth.uid() in (l.a, l.b);
$$;

revoke all on function public.kin_who(), public.kin_me(text, text), public.kin_read(), public.kin_invite(text, boolean), public.kin_uninvite(text), public.kin_peek(text), public.kin_join(text, boolean), public.kin_set(uuid, text, boolean), public.kin_unlink(uuid), public.kin_cookbook(uuid), public.kin_send(uuid, text, text, jsonb, text), public.kin_recipe(uuid), public.kin_drop(uuid), public.kin_seen(timestamptz) from public, anon, authenticated;
grant execute on function public.kin_me(text, text), public.kin_read(), public.kin_invite(text, boolean), public.kin_uninvite(text), public.kin_peek(text), public.kin_join(text, boolean), public.kin_set(uuid, text, boolean), public.kin_unlink(uuid), public.kin_cookbook(uuid), public.kin_send(uuid, text, text, jsonb, text), public.kin_recipe(uuid), public.kin_drop(uuid), public.kin_seen(timestamptz) to authenticated;


-- ============================================================================
-- KINCOOKS PRO
-- Who has paid, and until when. “pro” is the one plan, and it opens every Pro tool. “calc” and “diet” are from before, when tools were sold separately.
-- Only the pro-pay function can change it, and only after Stripe signs the message. People can read only their own.
-- ============================================================================
create table if not exists public.pro_members (
  user_id uuid not null references auth.users (id) on delete cascade,
  product text not null check (product in ('pro', 'calc', 'diet')),
  plan text not null check (plan in ('month', 'year', 'once')),
  until timestamptz not null,
  renews boolean not null default false,
  stripe_sub text,
  stripe_customer text,
  updated_at timestamptz not null default now(),
  primary key (user_id, product)
);
create index if not exists pro_members_sub on public.pro_members (stripe_sub);

-- Databases from before the one plan. Everyone who had a tool gets all of them, until the latest date they had.
do $$
declare t text;
begin
  foreach t in array array['pro_members', 'pro_orders'] loop
    if to_regclass('public.' || t) is not null then
      execute format('alter table public.%I drop constraint if exists %I', t, t || '_product_check');
      execute format('alter table public.%I add constraint %I check (product in (''pro'', ''calc'', ''diet''))', t, t || '_product_check');
    end if;
  end loop;
end $$;
-- The renewal date we last emailed a yearly member about, so nobody hears twice.
alter table public.pro_members add column if not exists reminded timestamptz;
insert into public.pro_members (user_id, product, plan, until)
  select m.user_id, 'pro', 'once', max(m.until) from public.pro_members m
  where m.product in ('calc', 'diet') and m.until > now() group by m.user_id
  on conflict do nothing;

-- Messages from Stripe we've already handled, so a repeat never adds a second month.
create table if not exists public.pro_events (
  id text primary key,
  at timestamptz not null default now()
);
alter table public.pro_members enable row level security;
alter table public.pro_events enable row level security;
revoke all on public.pro_members, public.pro_events from public, anon, authenticated;

-- What the signed-in person has.
create or replace function public.pro_read()
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(
    (select jsonb_object_agg(m.product, jsonb_build_object('plan', m.plan, 'until', m.until, 'renews', m.renews))
     from public.pro_members m where m.user_id = auth.uid()),
    '{}'::jsonb);
$$;

-- Every payment, for Order History. An invoice can arrive before we know whose plan it is, so user_id can start empty.
create table if not exists public.pro_orders (
  id text primary key,
  user_id uuid references auth.users (id) on delete cascade,
  product text check (product in ('pro', 'calc', 'diet')),
  plan text check (plan in ('month', 'year', 'once')),
  cents int not null,
  currency text not null default 'usd',
  stripe_sub text,
  link text,
  at timestamptz not null default now()
);
create index if not exists pro_orders_user on public.pro_orders (user_id, at desc);
create index if not exists pro_orders_sub on public.pro_orders (stripe_sub);
alter table public.pro_orders enable row level security;
revoke all on public.pro_orders from public, anon, authenticated;

-- The signed-in person's payments, newest first.
create or replace function public.pro_orders_read()
returns jsonb language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(jsonb_build_object('at', o.at, 'product', o.product, 'plan', o.plan, 'cents', o.cents, 'currency', o.currency, 'link', o.link) order by o.at desc), '[]'::jsonb)
  from (select * from public.pro_orders x where x.user_id = auth.uid() order by x.at desc limit 100) o;
$$;

-- Handles one message from Stripe, and writes down each payment. Kinds: once, sub (a new plan), paid (a renewal), renews, stops, ended.
drop function if exists public.pro_apply(text, text, uuid, text, text, text, text, timestamptz);
create or replace function public.pro_apply(event text, kind text, who uuid, item text, plan_is text, sub text, customer text, ends timestamptz, cents int default null, money text default 'usd', link text default null)
returns text language plpgsql security definer set search_path = '' as $$
declare
  long interval := case when plan_is = 'year' then interval '1 year' else interval '1 month' end;
begin
  insert into public.pro_events (id) values (event) on conflict do nothing;
  if not found then return 'seen'; end if;
  delete from public.pro_events e where e.at < now() - interval '90 days';
  if kind in ('once', 'sub') then
    if who is null or item is null or not exists (select 1 from auth.users u where u.id = who) then return 'nobody'; end if;
    if kind = 'once' then
      insert into public.pro_members as m (user_id, product, plan, until, stripe_customer)
      values (who, item, 'once', now() + interval '1 month', customer)
      on conflict (user_id, product) do update set until = greatest(m.until, now()) + interval '1 month',
        plan = case when m.renews then m.plan else 'once' end, updated_at = now();
      if cents > 0 then
        insert into public.pro_orders (id, user_id, product, plan, cents, currency, link) values (event, who, item, 'once', cents, coalesce(money, 'usd'), link) on conflict do nothing;
      end if;
    else
      -- Three extra days, so a slow renewal never locks anyone out.
      insert into public.pro_members as m (user_id, product, plan, until, renews, stripe_sub, stripe_customer)
      values (who, item, plan_is, now() + long + interval '3 days', true, sub, customer)
      on conflict (user_id, product) do update set plan = plan_is, until = greatest(m.until, now() + long + interval '3 days'),
        renews = true, stripe_sub = sub, stripe_customer = customer, updated_at = now();
      -- The first invoice may have come in before this message. Now we know whose it is.
      update public.pro_orders o set user_id = who, product = item, plan = plan_is where o.stripe_sub = sub and o.user_id is null;
    end if;
    return 'ok';
  end if;
  if sub is null then return 'nobody'; end if;
  if kind = 'paid' and cents > 0 then
    insert into public.pro_orders (id, user_id, product, plan, cents, currency, stripe_sub, link)
    select event, m.user_id, m.product, m.plan, cents, coalesce(money, 'usd'), sub, link
    from (select 1) one left join public.pro_members m on m.stripe_sub = sub limit 1
    on conflict do nothing;
  end if;
  update public.pro_members m set
    until = case kind when 'paid' then greatest(m.until, ends + interval '3 days') when 'ended' then least(m.until, now()) else m.until end,
    renews = case kind when 'paid' then m.renews when 'renews' then true else false end,
    updated_at = now()
  where m.stripe_sub = sub;
  return case when found then 'ok' else 'nobody' end;
end $$;
revoke all on function public.pro_read(), public.pro_orders_read(), public.pro_apply(text, text, uuid, text, text, text, text, timestamptz, int, text, text) from public, anon, authenticated;
grant execute on function public.pro_read(), public.pro_orders_read() to authenticated;
grant execute on function public.pro_apply(text, text, uuid, text, text, text, text, timestamptz, int, text, text) to service_role;

-- Yearly members whose plan renews in the next 30 days and who haven’t been told. Asking marks them as told, so two runs never send two emails.
-- “until” has three extra days on it, so the real renewal is three days sooner.
create or replace function public.pro_remind_take()
returns jsonb language sql security definer set search_path = '' as $$
  with due as (
    update public.pro_members m set reminded = m.until
    from public.accounts a
    where a.user_id = m.user_id and a.email_ok and m.product = 'pro' and m.plan = 'year' and m.renews
      and m.until - interval '3 days' between now() and now() + interval '30 days'
      and m.reminded is distinct from m.until
    returning m.user_id, a.email, m.until - interval '3 days' as renews_on)
  select coalesce(jsonb_agg(to_jsonb(due)), '[]'::jsonb) from due;
$$;
-- The email didn’t go out, so try again tomorrow.
create or replace function public.pro_remind_undo(who uuid)
returns void language sql security definer set search_path = '' as $$
  update public.pro_members m set reminded = null where m.user_id = who and m.product = 'pro';
$$;
revoke all on function public.pro_remind_take(), public.pro_remind_undo(uuid) from public, anon, authenticated;
grant execute on function public.pro_remind_take(), public.pro_remind_undo(uuid) to service_role;
