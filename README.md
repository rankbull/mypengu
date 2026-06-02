# MyPengu

MyPengu is a cozy social study platform inspired by Forest. Students grow an adorable penguin through Pomodoro focus sessions, study together in shared rooms, exchange notes, and unlock warm winter cosmetics without turning studying into a stressful leaderboard.

## Stack

- Next.js app router, React, TypeScript
- Tailwind CSS responsive mobile-first UI
- Framer Motion for mascot, logo, and gentle interaction motion
- Supabase Auth, Postgres, Storage, and Realtime

## Architecture

- `src/app` contains the application shell and global styles.
- `src/components` contains feature modules: timer, rooms, resources, colony, dashboard, auth, ambience, logo, and mascot.
- `src/lib` contains domain types, progression rules, demo data, and the Supabase client.
- `supabase/schema.sql` defines the production database tables, RLS policies, and realtime publication.

## Supabase Flow

1. Users authenticate through Supabase magic links or OAuth.
2. A profile and penguin row are created after signup.
3. Focus sessions write to `study_sessions`; completed sessions award XP to `penguins`.
4. Shared rooms use `room_members` for access and Supabase Realtime for timer presence, reactions, and resources.
5. Notes and images use `resources` plus Supabase Storage paths.
6. Colony progress aggregates member study minutes into shared milestones.

## Realtime Channels

- `room:{roomId}:presence` tracks active timers, pause state, and remaining time.
- `room:{roomId}:reactions` listens to `room_reactions` inserts.
- `room:{roomId}:resources` listens to resource uploads and saved resources.
- `colony:{colonyId}:milestones` listens to shared progress unlocks.

## Run Locally

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and add Supabase keys to enable real authentication.

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Production Notes

- Use Supabase RLS from `supabase/schema.sql` before exposing real room data.
- Move XP awards into a Postgres function or server action to avoid client-side tampering.
- Store uploaded files in private Supabase Storage buckets and sign downloads per room membership.
- Add generated TypeScript database types with `supabase gen types typescript`.
- Add E2E tests for timer completion, abandoned sessions, invite joins, and resource uploads.
