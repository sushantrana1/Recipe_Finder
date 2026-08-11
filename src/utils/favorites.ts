import type { Meal } from "../types/recipe";

const FAVORITES_KEY = "recipe-favorites";

export function getFavorites(): Meal[] {
  const stored = localStorage.getItem(FAVORITES_KEY);

  if (!stored) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(stored);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed as Meal[];
  } catch {
    localStorage.removeItem(FAVORITES_KEY);
    return [];
  }
}

export function isFavorite(id: string): boolean {
  return getFavorites().some(
    (meal) => meal.idMeal === id
  );
}

export function toggleFavorite(
  meal: Meal
): {
  added: boolean;
  favorites: Meal[];
} {
  const favorites = getFavorites();

  const exists = favorites.some(
    (item) => item.idMeal === meal.idMeal
  );

  const updated = exists
    ? favorites.filter(
        (item) => item.idMeal !== meal.idMeal
      )
    : [...favorites, meal];

  localStorage.setItem(
    FAVORITES_KEY,
    JSON.stringify(updated)
  );

  return {
    added: !exists,
    favorites: updated,
  };
}

export function removeFavorite(id: string): Meal[] {
  const favorites = getFavorites();

  const updated = favorites.filter(
    (meal) => meal.idMeal !== id
  );

  localStorage.setItem(
    FAVORITES_KEY,
    JSON.stringify(updated)
  );

  return updated;
}

export function clearFavorites(): void {
  localStorage.removeItem(FAVORITES_KEY);
}