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

-- A username and a scrambled recovery code. No email. Only the “account” function can read this.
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
