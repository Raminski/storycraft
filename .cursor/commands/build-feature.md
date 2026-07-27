Read `AGENTS.md` and the relevant project documentation.

Feature request:

$ARGUMENTS

Use Plan Mode before editing.

First:

1. Inspect the existing implementation.
2. Define acceptance criteria.
3. Identify affected systems and files.
4. Delegate focused reviews to relevant specialist agents when useful.
5. Produce a staged plan.

Then implement the smallest complete vertical slice.

After implementation:

- run TypeScript checks
- run affected tests
- inspect the diff
- request an independent QA and Security review
- fix blockers
- report changed files and known limitations
