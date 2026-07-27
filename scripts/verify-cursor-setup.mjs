import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const required = [
  'AGENTS.md',
  '.cursor/rules/00-project.mdc',
  '.cursor/rules/10-typescript-expo.mdc',
  '.cursor/rules/20-supabase-security.mdc',
  '.cursor/rules/30-learning-system.mdc',
  '.cursor/rules/40-ai-coach.mdc',
  '.cursor/rules/50-content-quality.mdc',
  '.cursor/rules/90-quality-gates.mdc',
  '.cursor/agents/expo-ui-engineer.md',
  '.cursor/agents/supabase-engineer.md',
  '.cursor/agents/learning-system-engineer.md',
  '.cursor/agents/ai-coaching-engineer.md',
  '.cursor/agents/content-designer.md',
  '.cursor/agents/qa-security-reviewer.md',
  '.cursor/agents/release-engineer.md',
  '.cursor/commands/build-feature.md',
  '.cursor/commands/review-feature.md',
  '.cursor/commands/create-exercise-pack.md',
  '.cursor/commands/release-check.md',
  'docs/CURSOR_AGENTS_SETUP.md',
  'package.json',
];

const missing = required.filter((file) => !existsSync(resolve(process.cwd(), file)));

if (missing.length > 0) {
  console.error('StoryCraft Cursor setup is incomplete. Missing:');
  for (const file of missing) console.error(`- ${file}`);
  console.error('\nRun this command from the StoryCraft project root.');
  process.exit(1);
}

console.log('StoryCraft Cursor setup looks complete.');
console.log('Open the project in Cursor and ask the agent to read AGENTS.md before planning work.');
