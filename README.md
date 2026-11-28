# LearnSphere

LearnSphere is a developer-focused personal learning operating system built with React, Vite, Lucide, Recharts, and Supabase.

## Run locally

```bash
npm install
npm run dev
```

The app uses Supabase Auth, PostgreSQL, Storage, and Realtime when configured. A signed-in Supabase user is required for persistent workspace data.

## Supabase setup

1. Create a Supabase project.
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `.env.local`.
3. Run the SQL in `supabase/schema.sql`.
4. Create a public `resources` storage bucket and apply the documented user-scoped policy.

## Included product areas

Dashboard, course library, course creation, planning and tasks, notes, resource uploads, practice tracker, revision center, analytics, theme preferences, seeded courses, Google/email authentication, and configurable revision reminders.
