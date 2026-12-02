# Affirmation

A small Expo + React Native app for browsing positive affirmations.

Pick a topic (Confidence, Calm, or Motivation), swipe through cards one at a time, save favorites, or switch to a 2-column list view. Favorites are stored on the device with AsyncStorage, so they stay after you close the app. A short first-run tour walks through the main controls. All content comes from local JSON — no backend or API.

## Setup

```bash
npm install
npx expo start
```

Open with Expo Go on a phone, or use an iOS/Android simulator.

If Metro acts up after config changes:

```bash
npx expo start -c
```

## Project layout

```
src/
  app/            # screens (Expo Router)
  components/     # topic chips, swipe deck, list grid, action bar
  hooks/          # favorites persistence
  constants/      # theme tokens
  types/
  tour.ts         # first-run walkthrough steps
  data/affirmations.json
patches/          # small RN compatibility fixes (applied on npm install)
```

## Notes

- Favorites are local only (no sync)
- No auth, paywall, or remote API
