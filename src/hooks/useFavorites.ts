import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCallback, useEffect, useState } from "react";

const FAVORITES_KEY = "affirmation:favorites";

export function useFavorites() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  useEffect(() => {
    AsyncStorage.getItem(FAVORITES_KEY)
      .then((raw) => {
        if (raw) setFavorites(new Set(JSON.parse(raw) as string[]));
      })
      .catch(() => undefined);
  }, []);

  const persist = useCallback((next: Set<string>) => {
    setFavorites(next);
    AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify([...next])).catch(
      () => undefined,
    );
  }, []);

  const isFavorite = useCallback(
    (id: string) => favorites.has(id),
    [favorites],
  );

  const toggleFavorite = useCallback(
    (id: string) => {
      const next = new Set(favorites);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      persist(next);
    },
    [favorites, persist],
  );

  return {
    favorites,
    favoriteCount: favorites.size,
    isFavorite,
    toggleFavorite,
  };
}
