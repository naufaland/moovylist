-- ============================================================
-- Moovylist — Initial Database Schema (Supabase PostgreSQL)
-- ============================================================

-- 1. Custom Enums
create type public.media_type as enum ('movie', 'tv');
create type public.watch_status as enum ('planned', 'watching', 'watched');

-- 2. Profiles Table (Linked to auth.users)
create table public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  username     text unique not null,
  display_name text,
  avatar_url   text,
  bio          text,
  is_public    boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- 3. Watchlist Items Table
create table public.watchlist_items (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references public.profiles(id) on delete cascade,
  tmdb_id      integer not null,
  media_type   public.media_type not null,
  title        text not null,
  poster_path  text,
  release_year smallint,
  vote_average numeric(3,1),
  status       public.watch_status not null default 'planned',
  rating       smallint check (rating between 1 and 10),
  notes        text,
  added_at     timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  unique (user_id, tmdb_id, media_type)
);

create index watchlist_items_user_status_idx on public.watchlist_items (user_id, status);
create index profiles_username_idx on public.profiles (username);

-- 4. Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.watchlist_items enable row level security;

-- Profiles Policies
create policy "Profil publik dapat dilihat semua orang"
  on public.profiles
  for select
  using (is_public = true or auth.uid() = id);

create policy "Pengguna mengelola profilnya sendiri"
  on public.profiles
  for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Watchlist Policies
create policy "Watchlist publik dapat dilihat semua orang"
  on public.watchlist_items
  for select
  using (
    auth.uid() = user_id
    or exists (
      select 1
      from public.profiles p
      where p.id = watchlist_items.user_id
        and p.is_public = true
    )
  );

create policy "Pemilik mengelola watchlist sendiri"
  on public.watchlist_items
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 5. Auto-create Profile on User Signup Trigger
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
declare
  base_username text;
  final_username text;
begin
  base_username := lower(regexp_replace(split_part(new.email, '@', 1), '[^a-zA-Z0-9_]', '', 'g'));
  if base_username = '' or base_username is null then
    base_username := 'moovyuser';
  end if;
  final_username := base_username || '_' || substr(replace(new.id::text, '-', ''), 1, 6);

  insert into public.profiles (id, username, display_name, avatar_url)
  values (
    new.id,
    final_username,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data ->> 'avatar_url'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

