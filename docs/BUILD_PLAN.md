# Build plan

## Phase 1 — Universal shell

- Expo Router setup
- Auth and tab route groups
- Mobile-first visual system
- Safe-area and keyboard handling
- iOS, Android and web smoke tests

Exit condition: all primary routes open on each platform.

## Phase 2 — Authentication and onboarding

- Supabase session provider
- Registration, login, logout and recovery
- Deep links
- Protected routes
- Four-screen onboarding

Exit condition: a new user reaches Home and their preferences persist.

## Phase 3 — Exercise system

- Seed curated exercises
- Daily selection
- Practice library
- Exercise player
- Local auto-save and recovery

Exit condition: closing and reopening the app does not lose a draft.

## Phase 4 — AI coaching

- Edge Function
- Structured output validation
- Idempotent submission
- Feedback UI
- Server-owned XP

Exit condition: one complete submission works without exposing secrets.

## Phase 5 — Progress and revision

- Revision comparison
- User skill signals
- XP, levels and streaks
- Progress visualisation

Exit condition: progression remains consistent after signing into another platform.

## Phase 6 — Native polish

- Haptics
- Local reminders
- Offline messaging
- Preview builds
- Accessibility and performance pass

## Phase 7 — Private pilot

Test with 10–20 fiction writers. Observe confusion, feedback usefulness, draft reliability and repeat-practice behaviour before adding community or payments.
