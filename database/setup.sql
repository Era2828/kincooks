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

create index if not exists recipes_live on public.recipes (created_at desc) where approved;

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
revoke all on public.recipes, public.recipe_keys, public.site_settings from anon, authenticated;
grant select on public.recipes to anon, authenticated;

drop policy if exists "Everyone can read approved recipes" on public.recipes;
create policy "Everyone can read approved recipes" on public.recipes
  for select to anon, authenticated using (approved);

-- Adding a recipe. This is the only way in, and visitors can’t approve their own.
create or replace function public.submit_recipe(p jsonb, remove_key text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  new_id uuid;
  live boolean;
  pic text := nullif(p->>'photo', '');
  words text := concat_ws(' ', p->>'title', p->>'cook', p->>'place', p->>'serves', p->>'ingredients', p->>'method', p->>'story', p->>'allergens');
begin
  if char_length(coalesce(remove_key, '')) not between 32 and 128 then
    raise exception 'Please try again from the recipe form.';
  end if;
  -- Web links are how spam gets in, so they’re turned away.
  if words ~* '(https?:|www\.|\.(com|net|org|ru|info|xyz|shop)\y|<[a-z/])' then
    raise exception 'Please take out any web links, then try again.';
  end if;
  -- A brake on spam: at most 40 new recipes an hour, and 500 waiting, across the whole site.
  if (select count(*) from public.recipes where created_at > now() - interval '1 hour') >= 40
     or (select count(*) from public.recipes where not approved) >= 500 then
    raise exception 'The recipe box is busy right now. Please try again later.';
  end if;
  select s.auto_publish into live from public.site_settings s;
  insert into public.recipes (approved, title, category, also, meals, countries, cook, place, serves, ingredients, method, story, allergens, version_of, agreed, photo)
  values (
    coalesce(live, false),
    btrim(p->>'title'),
    p->>'category',
    coalesce(array(select jsonb_array_elements_text(p->'also')), '{}'),
    coalesce(array(select jsonb_array_elements_text(p->'meals')), '{}'),
    coalesce(array(select jsonb_array_elements_text(p->'countries')), '{}'),
    coalesce(p->>'cook', ''), coalesce(p->>'place', ''), coalesce(p->>'serves', ''),
    btrim(p->>'ingredients'), btrim(p->>'method'),
    coalesce(p->>'story', ''), coalesce(p->>'allergens', ''), coalesce(p->>'version_of', ''), coalesce(p->>'agreed', ''), pic
  ) returning id into new_id;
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

revoke all on function public.submit_recipe(jsonb, text), public.remove_recipe(uuid, text) from public;
grant execute on function public.submit_recipe(jsonb, text), public.remove_recipe(uuid, text) to anon, authenticated;
