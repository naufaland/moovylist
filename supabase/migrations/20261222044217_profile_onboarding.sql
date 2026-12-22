alter table public.profiles
  add column username text,
  add column birth_date date,
  add column gender text,
  add column onboarded_at timestamptz;

alter table public.profiles
  add constraint profiles_username_format
    check (username is null or username ~ '^[a-z0-9_]{3,20}$'),
  add constraint profiles_gender_check
    check (gender is null or gender in ('female', 'male')),
  add constraint profiles_birth_date_check
    check (birth_date is null or (birth_date >= date '1900-01-01' and birth_date <= current_date));

alter table public.profiles
  add constraint profiles_username_key unique (username);
