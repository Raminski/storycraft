# Cursor workflow

1. Start every phase in a clean Git working tree.
2. Paste one build prompt.
3. Ask Cursor to inspect before editing.
4. Review the proposed files.
5. Let it implement only that phase.
6. Run the app on at least one phone and web.
7. Run type checks and tests.
8. Review security-sensitive code manually.
9. Commit the phase.

Suggested commit sequence:

```text
chore: create universal Expo shell
feat: add Supabase authentication
feat: add onboarding
feat: add exercise library and daily selection
feat: persist local drafts
feat: add secure AI coaching
feat: add revision comparison
feat: add progress signals
feat: add practice reminders
```

Avoid prompts such as “build the whole app”. Small vertical changes are easier to test, understand and reverse.
