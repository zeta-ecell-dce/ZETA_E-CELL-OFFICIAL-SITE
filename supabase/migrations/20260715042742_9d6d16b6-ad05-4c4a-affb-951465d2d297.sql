create table public.members (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null unique,
  role text not null,
  vision text not null check (char_length(vision) <= 160 and char_length(vision) > 0),
  photo_url text,
  linkedin text,
  approved boolean not null default true,
  created_at timestamptz not null default now()
);

grant select, insert on public.members to anon, authenticated;
grant all on public.members to service_role;

alter table public.members enable row level security;

create policy "public can read approved members"
  on public.members for select
  to anon, authenticated
  using (approved = true);

create policy "anyone can insert a member"
  on public.members for insert
  to anon, authenticated
  with check (true);

alter publication supabase_realtime add table public.members;