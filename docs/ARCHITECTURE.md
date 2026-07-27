# Architecture

## Client

One Expo Router application targets iOS, Android and web.

The client owns:

- presentation
- navigation
- local draft persistence
- optimistic UI
- offline awareness
- public Supabase requests under the user's session

The client does not own:

- AI secrets
- XP awards
- authoritative skill updates
- unrestricted database access

## Backend

Supabase provides:

- authentication
- Postgres
- Row Level Security
- Edge Functions
- optional storage and scheduled jobs

The `evaluate-submission` Edge Function authenticates the user, loads the curated exercise, calls the model, validates structured feedback and persists the result.

## Data flow

```text
Expo client
  -> authenticated Edge Function request
  -> load exercise from Postgres
  -> model evaluation
  -> validate response
  -> save submission and progression
  -> return compact feedback
```

## Offline behaviour

The MVP supports resilient local writing rather than full offline data replication.

- Downloaded exercise content remains available.
- Drafts are stored locally.
- Submission requires connectivity.
- Drafts can sync to Supabase after reconnection.

## Future split

A dedicated Next.js marketing or desktop product can be added later. Do not introduce a monorepo until web requirements genuinely diverge from mobile.
