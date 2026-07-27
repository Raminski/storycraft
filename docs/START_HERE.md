# Start Here in Cursor
1. Open this folder in Cursor.
2. Run `npm install` and `npx expo install --fix`.
3. Run `npm run start` and confirm demo mode works.
4. Create a Supabase project and apply migrations 0001 then 0002.
5. Seed exercises by adapting `seed/exercises.json` to UUID rows.
6. Deploy `evaluate-submission` and set server secrets.
7. Replace local feedback calls with the Edge Function service.
8. Add tests for the five engines before adding community features.

Use `.cursor/rules/project.mdc` as the guardrail. Work through `CURSOR_EPICS.md` one epic at a time.
