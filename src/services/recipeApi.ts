import type {
  Meal,
  MealPreview,
  MealResponse,
  MealPreviewResponse,
} from "../types/recipe";

const BASE_URL =
  "https://www.themealdb.com/api/json/v1/1";

/* ============================================================
   SEARCH MEALS
============================================================ */

export async function searchMeals(
  query: string
): Promise<Meal[]> {
  const response = await fetch(
    `${BASE_URL}/search.php?s=${encodeURIComponent(
      query
    )}`
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch recipes"
    );
  }

  const data: MealResponse =
    await response.json();

  return data.meals ?? [];
}

/* ============================================================
   GET MEAL BY ID
============================================================ */

export async function getMealById(
  id: string
): Promise<Meal | null> {
  const response = await fetch(
    `${BASE_URL}/lookup.php?i=${encodeURIComponent(
      id
    )}`
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch recipe"
    );
  }

  const data: MealResponse =
    await response.json();

  return data.meals?.[0] ?? null;
}

/* ============================================================
   RANDOM MEAL
============================================================ */

export async function getRandomMeal(): Promise<
  Meal | null
> {
  const response = await fetch(
    `${BASE_URL}/random.php`
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch random recipe"
    );
  }

  const data: MealResponse =
    await response.json();

  return data.meals?.[0] ?? null;
}

/* ============================================================
   MEALS BY CATEGORY
============================================================ */

export async function getMealsByCategory(
  category: string
): Promise<MealPreview[]> {
  const response = await fetch(
    `${BASE_URL}/filter.php?c=${encodeURIComponent(
      category
    )}`
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch category recipes"
    );
  }

  const data: MealPreviewResponse =
    await response.json();

  return data.meals ?? [];
}

/* ============================================================
   FULL MEALS BY CATEGORY
============================================================ */

export async function getFullMealsByCategory(
  category: string
): Promise<Meal[]> {
  const previews =
    await getMealsByCategory(category);

  const limitedMeals =
    previews.slice(0, 8);

  const meals = await Promise.all(
    limitedMeals.map((meal) =>
      getMealById(meal.idMeal)
    )
  );

  return meals.filter(
    (meal): meal is Meal =>
      meal !== null
  );
}

/* ============================================================
   MEALS BY AREA / CUISINE
============================================================ */

export async function getMealsByArea(
  area: string
): Promise<MealPreview[]> {
  const response = await fetch(
    `${BASE_URL}/filter.php?a=${encodeURIComponent(
      area
    )}`
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch cuisine recipes"
    );
  }

  const data: MealPreviewResponse =
    await response.json();

  return data.meals ?? [];
}

/* ============================================================
   FULL MEALS BY AREA / CUISINE
============================================================ */

export async function getFullMealsByArea(
  area: string
): Promise<Meal[]> {
  const previews =
    await getMealsByArea(area);

  const limitedMeals =
    previews.slice(0, 8);

  const meals = await Promise.all(
    limitedMeals.map((meal) =>
      getMealById(meal.idMeal)
    )
  );

  return meals.filter(
    (meal): meal is Meal =>
      meal !== null
  );
}