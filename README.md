# Affirmation

Expo + React Native app to browse affirmations by topic, save favorites, and switch between swipe cards and a list view.

## Run

```bash
npm install
npx expo start
```

Use Expo Go, an iOS simulator, or an Android emulator. After NativeWind/Metro config changes:

```bash
npx expo start -c
```

## What’s included

- Topics: Confidence, Calm, Motivation
- Swipe deck (`react-native-deck-swiper`) plus Back / Favorite / Next controls
- Favorites stored locally with AsyncStorage
- Optional list view (2-column grid)
- First-run Guideway tour
- Sample data from `src/data/affirmations.json` (no backend)

## Layout

```
src/
  app/            # Expo Router screens
  components/     # TopicChips, SwipeDeck, AffirmationGrid, ActionBar
  hooks/          # useFavorites
  constants/      # theme tokens
  types/
  tour.ts
  data/affirmations.json
patches/          # RN compatibility fixes for deck-swiper + guideway
```

`patch-package` reapplies the patches on `npm install`.

## Replay the tour

```ts
await AsyncStorage.removeItem("guideway:seen:welcome");
```

Then reload the app.

## Notes

- Favorites stay on device only
- No favorites-only screen
- No auth, paywall, or API
