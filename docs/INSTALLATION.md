# Installation

## 1. Create the Expo project

```bash
npx create-expo-app@latest storycraft
cd storycraft
```

## 2. Merge this starter kit

Copy the kit contents over the generated project. Keep the generated package versions and native-compatible Expo dependency versions.

## 3. Install libraries

```bash
npx expo install expo-router expo-secure-store expo-notifications expo-device expo-constants expo-linking expo-haptics @react-native-async-storage/async-storage react-native-safe-area-context react-native-screens @expo/vector-icons
npm install @supabase/supabase-js react-native-url-polyfill zod
```

Optional testing packages:

```bash
npm install -D jest-expo @testing-library/react-native
```

## 4. Configuration

- Merge `app.json.example` into the generated `app.json`.
- Replace the bundle identifier and Android package with identifiers you own.
- Copy `.env.example` to `.env.local`.
- Create a Supabase project.
- Apply `supabase/migrations/0001_initial_schema.sql`.
- Configure `storycraft://**` as an allowed authentication redirect.

## 5. Start development

```bash
npx expo start
```

Other useful commands:

```bash
npx expo start --ios
npx expo start --android
npx expo start --web
```

## 6. Configure the Edge Function

From a Supabase CLI project:

```bash
supabase functions deploy evaluate-submission
supabase secrets set OPENAI_API_KEY=...
supabase secrets set OPENAI_MODEL=...
```

The Supabase runtime normally provides project URL and keys. Confirm the expected environment names in your project before deployment.
