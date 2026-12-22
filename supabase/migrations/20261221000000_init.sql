-- ============================================================
-- Moovylist — database schema v0.2 (follows BSD v0.2)
-- Shared titles table, watchlist without status, diary with rewatches.
-- profiles is private (owner-only); other tables reference auth.users directly.
-- ============================================================

-- 0. Profiles (private; one row per auth user, created automatically on signup)
create table public.profiles (
  id           uuid primary key references auth.users (id) on delete cascade,
  display_name text check (display_name is null or char_length(btrim(display_name)) between 1 and 50),
  avatar_url   text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create or replace function public.profiles_guard()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    new.created_at := now();
    new.updated_at := now();
  else
    if new.id is distinct from old.id then
      raise exception 'id cannot be changed' using errcode = '42501';
    end if;
    new.created_at := old.created_at;
    new.updated_at := now();
  end if;
  return new;
end;
$$;

create trigger profiles_guard_trg
  before insert or update on public.profiles
  for each row execute function public.profiles_guard();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name, avatar_url)
  values (
    new.id,
    nullif(left(btrim(coalesce(
      new.raw_user_meta_data ->> 'full_name',
      new.raw_user_meta_data ->> 'name',
      split_part(new.email, '@', 1)
    )), 50), ''),
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Backfill users that existed before this migration
insert into public.profiles (id, display_name, avatar_url)
select u.id,
       nullif(left(btrim(coalesce(u.raw_user_meta_data ->> 'full_name',
                                  u.raw_user_meta_data ->> 'name',
                                  split_part(u.email, '@', 1))), 50), ''),
       u.raw_user_meta_data ->> 'avatar_url'
from auth.users u
on conflict (id) do nothing;

-- 1. Shared title references (films and TV series)
create table public.titles (
  id                  uuid primary key default gen_random_uuid(),
  media_type          text not null check (media_type in ('movie', 'tv')),
  tmdb_id             integer not null,
  imdb_id             text check (imdb_id is null or imdb_id ~ '^tt[0-9]+$'),
  title               text not null check (char_length(btrim(title)) > 0),
  poster_path         text,
  release_date        date,
  metadata_fetched_at timestamptz not null default now(),
  created_at          timestamptz not null default now(),
  unique (media_type, tmdb_id)
);

-- 2. Watchlist (no status; watched state is derived from diary_entries)
create table public.watchlist_items (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users (id) on delete cascade,
  title_id   uuid not null references public.titles (id) on delete restrict,
  created_at timestamptz not null default now(),
  unique (user_id, title_id)
);

create index watchlist_items_user_created_idx
  on public.watchlist_items (user_id, created_at desc, id desc);

-- 3. Diary (repeat viewings allowed; watched_on may be null = undated)
-- rating is stored 1-10 and shown as 0.5-5 stars. Note limit 5,000 is proposed in the PRD.
create table public.diary_entries (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references auth.users (id) on delete cascade,
  title_id      uuid not null references public.titles (id) on delete restrict,
  watched_on    date,
  rating        smallint check (rating between 1 and 10),
  note          text check (note is null or char_length(note) <= 5000),
  submission_id uuid not null,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  unique (user_id, submission_id)
);

create index diary_entries_user_watched_idx
  on public.diary_entries (user_id, watched_on desc nulls last, created_at desc, id desc);
create index diary_entries_user_title_idx
  on public.diary_entries (user_id, title_id);

-- 4. Trusted timestamps and immutable ownership on diary_entries
create or replace function public.diary_entries_guard()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    new.created_at := now();
    new.updated_at := now();
  else
    if new.user_id is distinct from old.user_id
       or new.title_id is distinct from old.title_id
       or new.submission_id is distinct from old.submission_id then
      raise exception 'user_id, title_id, and submission_id cannot be changed'
        using errcode = '42501';
    end if;
    new.created_at := old.created_at;
    new.updated_at := now();
  end if;
  return new;
end;
$$;

create trigger diary_entries_guard_trg
  before insert or update on public.diary_entries
  for each row execute function public.diary_entries_guard();

-- 5. Row Level Security
alter table public.profiles enable row level security;
alter table public.titles enable row level security;
alter table public.watchlist_items enable row level security;
alter table public.diary_entries enable row level security;

-- profiles: owner select / update only (rows are created by trigger, removed with the auth user)
create policy "profiles_select_own"
  on public.profiles for select to authenticated
  using ((select auth.uid()) = id);

create policy "profiles_update_own"
  on public.profiles for update to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

-- titles: read-only for signed-in clients; written only through upsert_title (service_role)
create policy "titles_select_authenticated"
  on public.titles for select to authenticated
  using (true);

-- watchlist_items: owner select / insert / delete; no update policy
create policy "watchlist_select_own"
  on public.watchlist_items for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "watchlist_insert_own"
  on public.watchlist_items for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "watchlist_delete_own"
  on public.watchlist_items for delete to authenticated
  using ((select auth.uid()) = user_id);

-- diary_entries: owner select / insert / update / delete
create policy "diary_select_own"
  on public.diary_entries for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "diary_insert_own"
  on public.diary_entries for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "diary_update_own"
  on public.diary_entries for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "diary_delete_own"
  on public.diary_entries for delete to authenticated
  using ((select auth.uid()) = user_id);

  -- Table privileges: guests get nothing; clients cannot write titles
  revoke all on public.profiles, public.titles, public.watchlist_items, public.diary_entries from anon;
  revoke insert, delete, truncate on public.profiles from authenticated;
  revoke insert, update, delete, truncate on public.titles from authenticated;
  revoke update, truncate on public.watchlist_items from authenticated;
  revoke truncate on public.diary_entries from authenticated;

-- 6. upsert_title: server-only (service_role)
create or replace function public.upsert_title(
  p_media_type   text,
  p_tmdb_id      integer,
  p_imdb_id      text,
  p_title        text,
  p_poster_path  text,
  p_release_date date
)
returns uuid
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_id uuid;
begin
  insert into public.titles (media_type, tmdb_id, imdb_id, title, poster_path, release_date, metadata_fetched_at)
  values (p_media_type, p_tmdb_id, p_imdb_id, p_title, p_poster_path, p_release_date, now())
  on conflict (media_type, tmdb_id) do update
    set imdb_id             = coalesce(excluded.imdb_id, public.titles.imdb_id),
        title               = excluded.title,
        poster_path         = excluded.poster_path,
        release_date        = excluded.release_date,
        metadata_fetched_at = now()
  returning id into v_id;
  return v_id;
end;
$$;

revoke execute on function public.upsert_title(text, integer, text, text, text, date)
  from public, anon, authenticated;
grant execute on function public.upsert_title(text, integer, text, text, text, date)
  to service_role;

-- 7. log_diary_entry: atomic create + watchlist removal, safe to retry
-- Runs as the caller (security invoker), so RLS applies. A replayed submission
-- returns the original entry; reusing the ID with different values raises P0409 (HTTP 409).
create or replace function public.log_diary_entry(
  p_title_id      uuid,
  p_watched_on    date,
  p_rating        smallint,
  p_note          text,
  p_submission_id uuid
)
returns public.diary_entries
language plpgsql
security invoker
set search_path = ''
as $$
declare
  v_user  uuid := auth.uid();
  v_entry public.diary_entries;
begin
  if v_user is null then
    raise exception 'not authenticated' using errcode = '28000';
  end if;
  if p_submission_id is null then
    raise exception 'submission_id is required' using errcode = '22023';
  end if;

  insert into public.diary_entries (user_id, title_id, watched_on, rating, note, submission_id)
  values (v_user, p_title_id, p_watched_on, p_rating, p_note, p_submission_id)
  on conflict (user_id, submission_id) do nothing
  returning * into v_entry;

  if v_entry.id is null then
    select * into v_entry
    from public.diary_entries
    where user_id = v_user and submission_id = p_submission_id;

    if v_entry.title_id is distinct from p_title_id
       or v_entry.watched_on is distinct from p_watched_on
       or v_entry.rating is distinct from p_rating
       or v_entry.note is distinct from p_note then
      raise exception 'submission_id was already used with different values'
        using errcode = 'P0409';
    end if;
    return v_entry;
  end if;

  delete from public.watchlist_items
  where user_id = v_user and title_id = p_title_id;

  return v_entry;
end;
$$;

revoke execute on function public.log_diary_entry(uuid, date, smallint, text, uuid)
  from public, anon;
grant execute on function public.log_diary_entry(uuid, date, smallint, text, uuid)
  to authenticated;
