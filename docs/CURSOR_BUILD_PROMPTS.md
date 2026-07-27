# Sequential Cursor build prompts

Give Cursor one prompt at a time. Review and commit after every phase.

## Prompt 1 — Inspect and plan

```text
Read README.md, all files in docs, the database migration and the current application before changing anything.

This is a universal Expo Router application for iOS, Android and web. Supabase is the shared backend. OpenAI evaluation must happen only in a protected server function.

Report:
1. Current architecture.
2. Missing dependencies.
3. Files to keep, replace or create.
4. A staged implementation plan.
5. Security and cross-platform risks.

Do not modify code yet.
```

## Prompt 2 — Foundation

```text
Implement the universal application shell using Expo Router and TypeScript.

Create route groups for authentication, onboarding and authenticated tabs. The tab bar contains Home, Practice, Progress and Profile. Keep the existing exercise, feedback and revision routes.

Requirements:
- mobile-first layout
- responsive web width
- safe-area handling
- keyboard-aware forms
- accessible labels and touch targets
- reusable primitives
- loading, empty and error states

Do not add AI behaviour. Run type checking and report changed files.
```

## Prompt 3 — Authentication

```text
Implement a Supabase AuthProvider and session-aware routing.

Add email registration, login, logout, verification handling, password recovery, session restoration and protected authenticated routes. Configure mobile deep links and web redirects.

Never use a service-role key in the client. Add tests for route protection and session transitions.
```

## Prompt 4 — Onboarding

```text
Build a short onboarding flow that captures experience level, preferred session length, weekly practice goal and the first skill the user wants to improve.

Persist the result in profiles. Make onboarding resumable and skip it for completed users. Do not ask more than one decision per screen.
```

## Prompt 5 — Exercise data and daily lessons

```text
Import the seed exercises into Supabase and build typed exercise queries.

Implement a deterministic daily selector:
- one exercise for the weakest skill
- one review exercise
- one exercise for variety
- avoid exercises completed in the previous seven days when alternatives exist

Add unit tests for empty pools, small pools and duplicate avoidance.
```

## Prompt 6 — Mobile exercise player

```text
Complete the exercise player.

It must display the objective, prompt, constraints, word range and estimated time. Add a multiline editor, accurate word count, auto-save state and submission validation.

Requirements:
- save locally while typing
- restore after restart
- periodically sync drafts when authenticated and online
- preserve work during errors
- prevent accidental deletion
- keep actions visible above the keyboard
- work on iOS, Android and web
```

## Prompt 7 — Evaluation function

```text
Harden the evaluate-submission Supabase Edge Function.

Requirements:
- authenticated request
- validated exerciseId, response and idempotency key
- server-side exercise lookup
- active exercise check
- structured model response
- validated feedback
- no full-response logging
- transactional save, XP award, activity update and skill update through one SQL RPC
- duplicate requests return the existing result
- useful safe errors

The coach must not rewrite the user's response.
```

## Prompt 8 — Feedback and revision

```text
Connect the app to the evaluation function and build the feedback screen.

Show a concise summary, evidence-based strengths, one priority improvement and a revision question. Add an optional expanded rubric.

Build one revision attempt and compare the original with the revision. Explain what improved without reducing the experience to a single score.
```

## Prompt 9 — Progress

```text
Build progress using server-owned data.

Show total XP, level, streak, exercises completed and eight skill signals. Label skill values as estimated signals rather than objective ratings.

Add empty and new-user states. Verify that progress synchronises across iOS, Android and web.
```

## Prompt 10 — Notifications and native polish

```text
Add optional local daily practice reminders with Expo Notifications.

Explain the benefit before requesting permission. Let the user choose a time and disable reminders. Handle denied permissions without repeated pressure.

Add restrained haptics for exercise completion and level-up. Verify dark mode, text scaling, screen readers and reduced-motion preferences.
```

## Prompt 11 — Release readiness

```text
Run a release-readiness pass.

Check TypeScript, tests, linting, environment separation, Row Level Security, secret exposure, deep links, offline draft recovery and duplicate reward protection.

Create a concise report divided into blockers, important issues and later improvements. Fix blockers only, then rerun checks.
```
