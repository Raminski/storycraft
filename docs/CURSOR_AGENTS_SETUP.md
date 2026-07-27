# Cursor Agents Setup for StoryCraft

This package adds repository instructions, scoped rules, specialist agents, and reusable commands.

## Files installed

```text
AGENTS.md
.cursor/
  rules/
  agents/
  commands/
scripts/verify-cursor-setup.mjs
```

## Installation

Copy `AGENTS.md`, `.cursor`, and `scripts` into the root of the StoryCraft project. The project root is the folder that contains `package.json`, `app.json`, `app/`, `docs/`, and `supabase/`.

After copying, the structure should resemble:

```text
storycraft-ultimate-starter/
  .cursor/
  AGENTS.md
  app/
  docs/
  scripts/
  supabase/
  package.json
```

Do not place `.cursor` inside `app`, `docs`, or another nested folder.

## Verify

From the project root run:

```bash
node scripts/verify-cursor-setup.mjs
```

Then close and reopen the project in Cursor if the rules or commands are not immediately visible.

## First recommended prompt

Open Agent chat, switch to Plan Mode, and enter:

```text
Read AGENTS.md and docs/START_HERE.md. Review the current repository without editing. Summarise what already works, identify the next smallest vertical slice from docs/CURSOR_EPICS.md, and produce acceptance criteria and a file-by-file plan.
```

## First build command

Use the custom command:

```text
/build-feature Implement the next incomplete StoryCraft epic as the smallest complete vertical slice. Preserve demo mode and do not change the database schema unless necessary.
```

## Recommended permission policy

Allow ordinary file reads, project edits, safe test commands, TypeScript checks, and Git status/diff.

Require confirmation before dependency installation, file deletion, native configuration changes, database migrations, Edge Function deployment, production data writes, EAS builds, Git pushes, or secret changes.

## Suggested workflow

1. Create a Git branch.
2. Start in Plan Mode.
3. Let the lead agent inspect and plan.
4. Use specialists for focused analysis or review.
5. Have one implementation owner edit a given set of files.
6. Run checks.
7. Request the QA and Security Reviewer.
8. Inspect the final diff before committing.

## Notes

Cursor capabilities can vary by version and plan. `AGENTS.md` and `.cursor/rules` provide the durable core. The specialist files and commands remain useful as prompt templates even when a particular Cursor build exposes them differently.
