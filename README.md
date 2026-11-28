# LearnSphere

LearnSphere is a developer-focused personal learning operating system built with React, Vite, Lucide, Recharts, and a Supabase-ready persistence path.

## Run locally

```bash
npm install
npm run dev
```

The current app uses local browser storage so the experience works immediately without credentials. It is structured to move persistence to Supabase when a project URL and anon key are supplied.

## Supabase setup

1. Create a Supabase project.
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `.env.local`.
3. Run the SQL in `supabase/schema.sql`.
4. Create a public `resources` storage bucket and apply the documented user-scoped policy.

## Included product areas

Dashboard, course library, course creation, planning and tasks, notes, resource uploads, practice tracker, assessments, revision center, analytics, theme preferences, seeded courses, and local persistence across refreshes.
