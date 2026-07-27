# StoryCraft Ultimate Starter

A runnable Expo/React Native foundation for a Duolingo-style creative-writing academy on iOS, Android and web.

## Included now
- Local demo mode: Today, Academy, Practice Lab, Writing DNA and Story Studio screens
- 12 skill paths and 25 handcrafted exercises
- XP, levels, skill signals, mastery and adaptive selection engines
- Constraint drills, rewrite tasks, scenes and a boss challenge
- Draft autosave and revision workflow
- Local coaching fallback plus secure Supabase AI function scaffold
- Supabase learning-platform schema, RLS, quests, achievements, challenges and Story Studio tables
- Product, pedagogy, architecture, AI, analytics, safety, QA and Cursor implementation guides

## Start
```bash
npm install
npx expo install --fix
cp .env.example .env.local
npm run start
```
The app runs with `EXPO_PUBLIC_DEMO_MODE=true`; Supabase is optional for the first launch.

## Important compatibility note
This starter targets the Expo SDK 57 transition-era toolchain. Run `npx expo install --fix` after installation so Expo selects exact compatible package versions for your machine and SDK patch level.

## Recommended first milestone
Ship the full local loop before community features: choose skill → write → receive coaching → revise → earn XP → see Writing DNA update.
