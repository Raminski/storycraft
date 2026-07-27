# StoryCraft Agent Instructions

## Product mission

StoryCraft is a cross-platform creative-writing training application. It trains writing through focused exercises, deliberate practice, constraints, adaptive lesson selection, evidence-based feedback, revision, spaced review, and visible progress.

StoryCraft must coach users rather than write stories for them.

## Technical stack

- Expo Router
- React Native
- TypeScript
- Supabase
- Supabase Edge Functions
- OpenAI called only from protected server-side functions
- iOS, Android, and web

## Source-of-truth documents

Before significant work, read the relevant files in `docs/`. Start with:

- `docs/START_HERE.md`
- `docs/ARCHITECTURE.md`
- `docs/PRODUCT_REQUIREMENTS.md`
- `docs/PEDAGOGY.md`
- `docs/AI_COACHING_SYSTEM.md`
- `docs/CURSOR_EPICS.md`

Do not silently contradict these documents. When implementation changes an agreed architecture or behaviour, explain the trade-off and update the relevant document.

## Working method

For every substantial task:

1. Inspect the relevant code and documentation.
2. State acceptance criteria.
3. Identify affected files and systems.
4. Produce a small implementation plan.
5. Implement one complete vertical slice.
6. Run relevant checks.
7. Review the diff.
8. Report remaining risks.

Do not begin with broad speculative rewrites.

## Scope discipline

Do not:

- rebuild unrelated features
- rename large directory trees without need
- introduce a second state-management system
- add dependencies when the existing stack is adequate
- alter database migrations that may already be deployed
- make visual redesigns during backend-only tasks
- implement community features before moderation and privacy requirements exist

Prefer small, reversible changes.

## Architecture rules

- Feature code belongs near the feature that owns it.
- Shared infrastructure belongs in clearly named core modules.
- Separate UI, domain logic, persistence, server calls, analytics, and AI prompt construction.
- Business logic must not live inside screen components.
- Use repository or service interfaces where both demo data and Supabase data are supported.

## TypeScript rules

- Use strict TypeScript.
- Avoid `any`.
- Validate external data at runtime.
- Use discriminated unions for important UI and request states.
- Keep domain types separate from raw database rows where useful.
- Never suppress errors merely to pass type checking.

## Cross-platform rules

Every user-facing feature must account for iOS, Android, and web, including safe areas, keyboard behaviour, screen-reader labels, text scaling, touch targets, reduced motion, loading states, empty states, error states, and intermittent connectivity.

Do not assume hover, mouse input, or desktop width.

## Supabase security

- Never expose the service-role key in the client.
- Never call OpenAI directly from the client.
- Enable Row Level Security for user-owned tables.
- Treat user identity as server-derived.
- Do not trust XP, skill scores, streaks, or rewards submitted by the client.
- Use idempotency for rewarded actions.
- Avoid logging full user writing.
- Store only data required by the product.

## AI coaching principles

AI feedback must:

- refer to evidence in the user's writing
- identify strengths and weaknesses
- select one priority improvement
- ask the writer to revise
- preserve the writer's voice
- avoid producing a full replacement passage
- avoid pretending subjective ratings are objective facts
- follow the exercise rubric

The AI may provide short illustrative fragments when necessary, but must not complete the exercise for the user.

## Learning-system rules

Each exercise must define:

- primary skill
- optional secondary skills
- objective
- prompt
- constraints
- difficulty
- expected duration
- word range
- feedback rubric
- completion criteria

Progress values are estimated learning signals, not authoritative measurements of talent.

Adaptive selection must balance user goals, weaker skills, review due dates, recent exercise history, appropriate difficulty, and variety.

## Definition of done

A feature is not complete until:

- TypeScript passes
- relevant tests pass
- loading, empty, and error states exist
- security implications are reviewed
- mobile and web behaviour are considered
- documentation is updated when behaviour changes
- no secrets are introduced
- changed files are listed in the final report

## Final response format

Report:

1. What changed
2. Why
3. Files changed
4. Checks run
5. Known limitations
6. Recommended next task
