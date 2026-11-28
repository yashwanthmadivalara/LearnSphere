# LearnSphere

LearnSphere is a developer-focused personal learning operating system built with React, Vite, Lucide, Recharts, and Supabase.

## Run locally

```bash
npm install
npm run dev
```

The app uses Supabase Auth, PostgreSQL, Storage, and Realtime when configured. A signed-in Supabase user is required for persistent workspace data.

## Verification commands

```bash
npm test
npm run lint
npm run typecheck
npm run build
npm run test:e2e
```

The E2E suite builds an isolated local mode with Supabase disabled, then tests the production preview. CI also installs Chromium before running it. `npm audit --omit=dev --audit-level=high` is included in CI; if the npm advisory service is unavailable, the audit must be rerun before release.

## Supabase setup

1. Create a Supabase project.
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to `.env.local`.
3. Run the SQL in `supabase/schema.sql`.
4. Create a public `resources` storage bucket and apply the documented user-scoped policy.

## Included product areas

Dashboard, course library, course creation, planning and tasks, notes, resource uploads, practice tracker, revision center, analytics, theme preferences, seeded courses, Google/email authentication, and configurable revision reminders.

## Supabase migrations

Run `supabase/schema.sql` for a complete idempotent setup, or apply the migrations in order for an existing project:

1. `20261128_phase1_curriculum.sql` — modules and topics with RLS.
2. `20261128_phase2_activity.sql` — learning activity and study sessions.
3. `20261128_phase3_revision_history.sql` — persisted review history.
4. `20261128_phase4_note_attachments.sql` — module/topic references on notes.
5. `20261128_phase5_assessments.sql` — assessment decks and attempts.
6. `20261128_phase6_profiles.sql` — synchronized profile preferences.

All canonical policies use `drop policy if exists` before creation so the schema can be safely rerun after partial setup.
