create extension if not exists "uuid-ossp";

create type room_role as enum ('owner', 'moderator', 'member');
create type timer_state as enum ('idle', 'running', 'paused', 'completed', 'abandoned');
create type timer_mode as enum ('focus', 'break');
create type penguin_mood as enum ('idle', 'study', 'happy', 'sleepy', 'sad');
create type resource_kind as enum ('note', 'image', 'pdf', 'link');
create type cosmetic_category as enum ('scarf', 'glasses', 'hat', 'jacket', 'theme');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  avatar_url text,
  timezone text not null default 'UTC',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.penguins (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  name text not null default 'Pengu',
  xp integer not null default 0 check (xp >= 0),
  mood penguin_mood not null default 'idle',
  abandoned_sessions integer not null default 0 check (abandoned_sessions >= 0),
  equipped_cosmetics jsonb not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.cosmetics (
  id text primary key,
  name text not null,
  category cosmetic_category not null,
  requirement text not null,
  asset_url text,
  created_at timestamptz not null default now()
);

create table public.user_cosmetics (
  user_id uuid not null references public.profiles(id) on delete cascade,
  cosmetic_id text not null references public.cosmetics(id) on delete cascade,
  unlocked_at timestamptz not null default now(),
  primary key (user_id, cosmetic_id)
);

create table public.study_sessions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  room_id uuid,
  mode timer_mode not null,
  state timer_state not null default 'idle',
  planned_seconds integer not null check (planned_seconds > 0),
  elapsed_seconds integer not null default 0 check (elapsed_seconds >= 0),
  xp_awarded integer not null default 0 check (xp_awarded >= 0),
  started_at timestamptz,
  ended_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.study_rooms (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  invite_code text not null unique,
  ambience text not null default 'lofi',
  is_private boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.study_sessions
  add constraint study_sessions_room_id_fkey foreign key (room_id) references public.study_rooms(id) on delete set null;

create table public.room_members (
  room_id uuid not null references public.study_rooms(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role room_role not null default 'member',
  joined_at timestamptz not null default now(),
  primary key (room_id, user_id)
);

create table public.room_reactions (
  id uuid primary key default uuid_generate_v4(),
  room_id uuid not null references public.study_rooms(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  reaction text not null check (reaction in ('👍', '🔥', '😭', '🐧')),
  created_at timestamptz not null default now()
);

create table public.resources (
  id uuid primary key default uuid_generate_v4(),
  room_id uuid not null references public.study_rooms(id) on delete cascade,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  kind resource_kind not null,
  title text not null,
  body text,
  storage_path text,
  external_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint resource_has_content check (body is not null or storage_path is not null or external_url is not null)
);

create table public.saved_resources (
  resource_id uuid not null references public.resources(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  saved_at timestamptz not null default now(),
  primary key (resource_id, user_id)
);

create table public.colonies (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table public.colony_members (
  colony_id uuid not null references public.colonies(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (colony_id, user_id)
);

create table public.colony_milestones (
  id uuid primary key default uuid_generate_v4(),
  colony_id uuid not null references public.colonies(id) on delete cascade,
  title text not null,
  target_minutes integer not null check (target_minutes > 0),
  reward_cosmetic_id text references public.cosmetics(id) on delete set null,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.penguins enable row level security;
alter table public.user_cosmetics enable row level security;
alter table public.study_sessions enable row level security;
alter table public.study_rooms enable row level security;
alter table public.room_members enable row level security;
alter table public.room_reactions enable row level security;
alter table public.resources enable row level security;
alter table public.saved_resources enable row level security;
alter table public.colonies enable row level security;
alter table public.colony_members enable row level security;
alter table public.colony_milestones enable row level security;

create policy "profiles are visible to authenticated users" on public.profiles
  for select using (auth.role() = 'authenticated');

create policy "users manage their profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "users manage their penguin" on public.penguins
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "members can read rooms" on public.study_rooms
  for select using (exists (
    select 1 from public.room_members
    where room_members.room_id = study_rooms.id and room_members.user_id = auth.uid()
  ));

create policy "owners create rooms" on public.study_rooms
  for insert with check (auth.uid() = owner_id);

create policy "owners update rooms" on public.study_rooms
  for update using (auth.uid() = owner_id) with check (auth.uid() = owner_id);

create policy "memberships visible to room members" on public.room_members
  for select using (exists (
    select 1 from public.room_members member_check
    where member_check.room_id = room_members.room_id and member_check.user_id = auth.uid()
  ));

create policy "users join as themselves" on public.room_members
  for insert with check (auth.uid() = user_id);

create policy "users manage own sessions" on public.study_sessions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "room members create reactions" on public.room_reactions
  for insert with check (auth.uid() = user_id and exists (
    select 1 from public.room_members
    where room_members.room_id = room_reactions.room_id and room_members.user_id = auth.uid()
  ));

create policy "room members read reactions" on public.room_reactions
  for select using (exists (
    select 1 from public.room_members
    where room_members.room_id = room_reactions.room_id and room_members.user_id = auth.uid()
  ));

create policy "room members manage resources" on public.resources
  for all using (exists (
    select 1 from public.room_members
    where room_members.room_id = resources.room_id and room_members.user_id = auth.uid()
  )) with check (auth.uid() = owner_id and exists (
    select 1 from public.room_members
    where room_members.room_id = resources.room_id and room_members.user_id = auth.uid()
  ));

create publication supabase_realtime for table
  public.study_sessions,
  public.room_members,
  public.room_reactions,
  public.resources,
  public.colony_milestones;
