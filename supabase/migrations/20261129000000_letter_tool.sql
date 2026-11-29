-- Letter tool: anonymous counting, opt-in follow-ups and (later) SRC-delivered letters.
-- The browser uses the public anon key, so the anon role may INSERT only.
-- With RLS on and no SELECT/UPDATE/DELETE policies, nothing can be read back through the API;
-- read the data in the Supabase dashboard (Table Editor), which bypasses RLS.

-- 1. Anonymous letter counts. No name, programme, contact, IP or user agent.
create table public.letter_events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  action text not null check (action in ('email', 'copy', 'pdf', 'src')),
  hostel text check (char_length(hostel) <= 80),
  room_type text check (char_length(room_type) <= 40),
  fee_last_yearly int check (fee_last_yearly between 1 and 199998), -- semester fees are doubled
  fee_this_yearly int check (fee_this_yearly between 1 and 199998),
  increase_pct int check (increase_pct between -100 and 1000000),
  amount_basis text check (amount_basis in ('year', 'semester')),
  explained text check (explained in ('yes', 'partly', 'no'))
);

-- 2. Opt-in follow-up contacts.
create table public.followups (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  contact text not null check (char_length(contact) between 3 and 120),
  consent boolean not null check (consent)
);

-- 3. Letters handed to the SRC for delivery. Used only when srcDeliveryEnabled is true.
create table public.src_letters (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null check (char_length(full_name) between 1 and 120),
  letter_body text not null check (char_length(letter_body) between 1 and 6000),
  consent boolean not null check (consent)
);

-- Row Level Security: insert-only for anonymous visitors.
alter table public.letter_events enable row level security;
alter table public.followups enable row level security;
alter table public.src_letters enable row level security;

create policy "Anyone can record a letter event" on public.letter_events
  for insert to anon with check (true);
create policy "Anyone can leave a follow-up contact with consent" on public.followups
  for insert to anon with check (consent);
create policy "Anyone can hand a letter to the SRC with consent" on public.src_letters
  for insert to anon with check (consent);

-- Table privileges, belt and braces: remove everything, then allow inserting only the
-- data columns (so id and created_at cannot be forged).
revoke all on public.letter_events, public.followups, public.src_letters from anon, authenticated;

grant insert (action, hostel, room_type, fee_last_yearly, fee_this_yearly, increase_pct, amount_basis, explained)
  on public.letter_events to anon;
grant insert (contact, consent) on public.followups to anon;
grant insert (full_name, letter_body, consent) on public.src_letters to anon;
