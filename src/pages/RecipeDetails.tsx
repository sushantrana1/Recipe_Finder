import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChefHat,
  Clock3,
  ExternalLink,
  Heart,
  MapPin,
  Play,
  Utensils,
} from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import Loading from "../components/Loading";

import {
  getFullMealsByCategory,
  getMealById,
} from "../services/recipeApi";

import type { Meal } from "../types/recipe";

import {
  getFavorites,
  toggleFavorite,
} from "../utils/favorites";

interface Ingredient {
  name: string;
  measure: string;
}

export default function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [meal, setMeal] = useState<Meal | null>(null);
  const [relatedMeals, setRelatedMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  /* ============================================================
     LOAD RECIPE
  ============================================================ */

  useEffect(() => {
    if (!id) {
      setError(true);
      setLoading(false);
      return;
    }

    const loadRecipe = async () => {
      try {
        setLoading(true);
        setError(false);

        const result = await getMealById(id);

        if (!result) {
          setError(true);
          return;
        }

        setMeal(result);

        /* Check favorite */

        const favorites = getFavorites();

        setIsFavorite(
          favorites.some(
            (item) => item.idMeal === result.idMeal
          )
        );

        /* Load related recipes */

        if (result.strCategory) {
          try {
            const related = await getFullMealsByCategory(
              result.strCategory
            );

            const filtered = related
              .filter(
                (item) =>
                  item.idMeal !== result.idMeal
              )
              .slice(0, 4);

            setRelatedMeals(filtered);
          } catch {
            setRelatedMeals([]);
          }
        }
      } catch {
        setError(true);
        toast.error("Unable to load recipe");
      } finally {
        setLoading(false);
      }
    };

    loadRecipe();
  }, [id]);

  /* ============================================================
     INGREDIENTS
  ============================================================ */

  const ingredients = useMemo<Ingredient[]>(() => {
    if (!meal) {
      return [];
    }

    const result: Ingredient[] = [];

    for (let i = 1; i <= 20; i++) {
      const ingredient =
        meal[`strIngredient${i}` as keyof Meal];

      const measure =
        meal[`strMeasure${i}` as keyof Meal];

      if (
        typeof ingredient === "string" &&
        ingredient.trim()
      ) {
        result.push({
          name: ingredient.trim(),
          measure:
            typeof measure === "string"
              ? measure.trim()
              : "",
        });
      }
    }

    return result;
  }, [meal]);

  /* ============================================================
     INSTRUCTIONS
  ============================================================ */

  const instructions = useMemo(() => {
    if (!meal?.strInstructions) {
      return [];
    }

    return meal.strInstructions
      .split(/\r?\n/)
      .map((step) => step.trim())
      .filter(Boolean);
  }, [meal]);

  /* ============================================================
     FAVORITE
  ============================================================ */

  const handleFavorite = () => {
    if (!meal) {
      return;
    }

    /*
      Important:
      We save the FULL meal object here.
      This includes strYoutube.
    */

    const result = toggleFavorite(meal);

    setIsFavorite(result.added);

    toast.success(
      result.added
        ? "Added to favorites"
        : "Removed from favorites"
    );
  };

  /* ============================================================
     LOADING
  ============================================================ */

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl px-3 py-10 sm:px-5 sm:py-14 lg:px-6">
        <Loading />
      </main>
    );
  }

  /* ============================================================
     ERROR
  ============================================================ */

  if (error || !meal) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-4 py-10">
        <div className="w-full max-w-md rounded-3xl border border-gray-100 bg-white px-5 py-12 text-center shadow-sm sm:px-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-orange-50 text-orange-500">
            <ChefHat size={25} />
          </div>

          <h1 className="mt-5 text-xl font-bold text-gray-900 sm:text-2xl">
            Recipe not found
          </h1>

          <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
            We couldn't find the recipe you're
            looking for.
          </p>

          <button
            type="button"
            onClick={() => navigate("/recipes")}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-600"
          >
            <ArrowLeft size={16} />
            Back to recipes
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="overflow-hidden bg-gray-50">

      {/* ============================================================
          BACK BUTTON
      ============================================================ */}

      <div className="mx-auto max-w-6xl px-3 pt-4 sm:px-5 sm:pt-5 lg:px-6">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="group inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 transition hover:text-orange-500 sm:text-sm"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white shadow-sm transition group-hover:bg-orange-50 sm:h-9 sm:w-9 sm:rounded-xl">
            <ArrowLeft size={14} />
          </span>

          Back
        </button>
      </div>

      {/* ============================================================
          HERO
      ============================================================ */}

      <section className="mx-auto max-w-6xl px-3 pb-9 pt-4 sm:px-5 sm:pb-12 sm:pt-5 lg:px-6">
        <motion.div
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.45,
          }}
          className="overflow-hidden rounded-2xl bg-white shadow-sm sm:rounded-3xl"
        >
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">

            {/* ======================================================
                IMAGE
            ====================================================== */}

            <div className="relative h-[235px] overflow-hidden sm:h-[310px] lg:h-[400px]">
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-[1.02]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

              {/* Favorite */}

              <button
                type="button"
                onClick={handleFavorite}
                aria-label={
                  isFavorite
                    ? "Remove from favorites"
                    : "Add to favorites"
                }
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-gray-600 shadow-lg backdrop-blur transition hover:scale-105 hover:text-red-500 active:scale-95 sm:right-4 sm:top-4 sm:h-10 sm:w-10"
              >
                <Heart
                  size={17}
                  fill={
                    isFavorite
                      ? "currentColor"
                      : "none"
                  }
                  className={
                    isFavorite
                      ? "text-red-500"
                      : ""
                  }
                />
              </button>

              {/* Badges */}

              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
                <div className="flex flex-wrap gap-1.5">
                  {meal.strCategory && (
                    <span className="rounded-full bg-orange-500 px-2.5 py-1 text-[9px] font-bold text-white sm:px-3 sm:py-1.5 sm:text-[10px]">
                      {meal.strCategory}
                    </span>
                  )}

                  {meal.strArea && (
                    <span className="rounded-full bg-white/20 px-2.5 py-1 text-[9px] font-semibold text-white backdrop-blur-md sm:px-3 sm:py-1.5 sm:text-[10px]">
                      {meal.strArea}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* ======================================================
                RECIPE INFORMATION
            ====================================================== */}

            <div className="flex flex-col justify-center p-4 sm:p-6 lg:p-8">

              {/* Label */}

              <div className="flex items-center gap-1.5 text-[11px] font-bold text-orange-500 sm:text-xs">
                <Utensils size={14} />
                Recipe details
              </div>

              {/* Title */}

              <h1 className="mt-2 text-xl font-black leading-tight tracking-tight text-gray-900 sm:text-2xl lg:text-3xl">
                {meal.strMeal}
              </h1>

              {/* Description */}

              <p className="mt-2 max-w-xl text-[11px] leading-5 text-gray-500 sm:mt-3 sm:text-xs sm:leading-6">
                A delicious{" "}
                {meal.strArea || "international"}{" "}
                {meal.strCategory
                  ? meal.strCategory.toLowerCase()
                  : "recipe"}{" "}
                ready to add to your recipe collection.
              </p>

              {/* ====================================================
                  INFO GRID
              ==================================================== */}

              <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:gap-2.5">

                {/* Category */}

                <div className="rounded-xl bg-orange-50 p-2.5 sm:p-3">
                  <div className="flex items-center gap-1.5 text-orange-500">
                    <ChefHat size={14} />

                    <span className="text-[9px] font-bold sm:text-[10px]">
                      Category
                    </span>
                  </div>

                  <p className="mt-1 truncate text-[10px] font-bold text-gray-900 sm:text-xs">
                    {meal.strCategory || "General"}
                  </p>
                </div>

                {/* Cuisine */}

                <div className="rounded-xl bg-blue-50 p-2.5 sm:p-3">
                  <div className="flex items-center gap-1.5 text-blue-500">
                    <MapPin size={14} />

                    <span className="text-[9px] font-bold sm:text-[10px]">
                      Cuisine
                    </span>
                  </div>

                  <p className="mt-1 truncate text-[10px] font-bold text-gray-900 sm:text-xs">
                    {meal.strArea || "International"}
                  </p>
                </div>

                {/* Ingredients */}

                <div className="rounded-xl bg-green-50 p-2.5 sm:p-3">
                  <div className="flex items-center gap-1.5 text-green-500">
                    <Utensils size={14} />

                    <span className="text-[9px] font-bold sm:text-[10px]">
                      Ingredients
                    </span>
                  </div>

                  <p className="mt-1 text-[10px] font-bold text-gray-900 sm:text-xs">
                    {ingredients.length} items
                  </p>
                </div>

                {/* Instructions */}

                <div className="rounded-xl bg-purple-50 p-2.5 sm:p-3">
                  <div className="flex items-center gap-1.5 text-purple-500">
                    <Clock3 size={14} />

                    <span className="text-[9px] font-bold sm:text-[10px]">
                      Recipe
                    </span>
                  </div>

                  <p className="mt-1 text-[10px] font-bold text-gray-900 sm:text-xs">
                    Step by step
                  </p>
                </div>
              </div>

              {/* ====================================================
                  TAGS
              ==================================================== */}

              {meal.strTags && (
                <div className="mt-4 sm:mt-5">
                  <p className="mb-1.5 text-[9px] font-bold uppercase tracking-wider text-gray-400">
                    Tags
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {meal.strTags
                      .split(",")
                      .map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-gray-100 px-2 py-1 text-[9px] font-medium text-gray-600 sm:text-[10px]"
                        >
                          #{tag.trim()}
                        </span>
                      ))}
                  </div>
                </div>
              )}

              {/* ====================================================
                  YOUTUBE
              ==================================================== */}

              {meal.strYoutube && (
                <a
                  href={meal.strYoutube}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 flex items-center justify-center gap-1.5 rounded-xl bg-red-500 px-4 py-2.5 text-[11px] font-bold text-white shadow-md shadow-red-500/20 transition hover:bg-red-600 hover:shadow-lg sm:mt-5 sm:py-3 sm:text-xs"
                >
                  <Play
                    size={14}
                    fill="currentColor"
                  />

                  Watch recipe video

                  <ExternalLink size={12} />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ============================================================
          INGREDIENTS + INSTRUCTIONS
      ============================================================ */}

      <section className="mx-auto max-w-6xl px-3 pb-12 sm:px-5 sm:pb-14 lg:px-6">
        <div className="grid gap-5 lg:grid-cols-[300px_1fr] lg:gap-6">

          {/* ======================================================
              INGREDIENTS
          ====================================================== */}

          <motion.aside
            initial={{
              opacity: 0,
              x: -15,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            className="h-fit rounded-2xl bg-white p-4 shadow-sm sm:rounded-3xl sm:p-5 lg:sticky lg:top-24"
          >
            {/* Header */}

            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-orange-500 sm:h-9 sm:w-9">
                <Utensils size={15} />
              </div>

              <div>
                <h2 className="text-xs font-bold text-gray-900 sm:text-sm">
                  Ingredients
                </h2>

                <p className="text-[9px] text-gray-400 sm:text-[10px]">
                  {ingredients.length} ingredients
                </p>
              </div>
            </div>

            {/* ====================================================
                MOBILE = 2 COLUMNS
                TABLET/LAPTOP = 1 COLUMN
            ==================================================== */}

            <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-6 sm:grid-cols-1 sm:gap-2.5">
              {ingredients.map(
                (ingredient, index) => (
                  <motion.div
                    key={`${ingredient.name}-${index}`}
                    initial={{
                      opacity: 0,
                      y: 8,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      delay: index * 0.02,
                    }}
                    className="group flex min-w-0 items-start gap-1.5 rounded-lg border border-gray-100 bg-gray-50 p-2 transition-all duration-200 hover:border-orange-100 hover:bg-orange-50 sm:gap-2.5 sm:rounded-xl sm:p-2.5"
                  >
                    {/* Number */}

                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-orange-100 text-[8px] font-bold text-orange-600 sm:h-5 sm:w-5 sm:text-[9px]">
                      {index + 1}
                    </span>

                    {/* Ingredient */}

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[9px] font-semibold capitalize text-gray-800 sm:text-[11px]">
                        {ingredient.name}
                      </p>

                      {ingredient.measure && (
                        <p className="mt-0.5 truncate text-[8px] text-gray-400 sm:text-[9px]">
                          {ingredient.measure}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )
              )}
            </div>
          </motion.aside>

          {/* ======================================================
              INSTRUCTIONS
          ====================================================== */}

          <motion.section
            initial={{
              opacity: 0,
              x: 15,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
            }}
            className="rounded-2xl bg-white p-4 shadow-sm sm:rounded-3xl sm:p-5 lg:p-6"
          >
            {/* Header */}

            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-orange-500 sm:h-9 sm:w-9">
                <ChefHat size={15} />
              </div>

              <div>
                <h2 className="text-xs font-bold text-gray-900 sm:text-sm">
                  How to prepare
                </h2>

                <p className="text-[9px] text-gray-400 sm:text-[10px]">
                  Follow the steps below
                </p>
              </div>
            </div>

            {/* Steps */}

            <div className="mt-5 space-y-5 sm:mt-6 sm:space-y-6">
              {instructions.length > 0 ? (
                instructions.map(
                  (instruction, index) => (
                    <motion.div
                      key={index}
                      initial={{
                        opacity: 0,
                        y: 10,
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                      }}
                      viewport={{
                        once: true,
                      }}
                      transition={{
                        delay: index * 0.025,
                      }}
                      className="flex gap-2.5 sm:gap-3"
                    >
                      {/* Number */}

                      <div className="relative flex shrink-0 flex-col items-center">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-500 text-[9px] font-bold text-white shadow-sm shadow-orange-500/20 sm:h-8 sm:w-8 sm:text-[10px]">
                          {index + 1}
                        </div>

                        {index <
                          instructions.length - 1 && (
                          <div className="mt-1 h-full w-px bg-orange-100" />
                        )}
                      </div>

                      {/* Text */}

                      <div className="min-w-0 flex-1 pb-2">
                        <h3 className="mb-1 text-[10px] font-bold text-gray-900 sm:text-xs">
                          Step {index + 1}
                        </h3>

                        <p className="text-[11px] leading-5 text-gray-600 sm:text-xs sm:leading-6">
                          {instruction}
                        </p>
                      </div>
                    </motion.div>
                  )
                )
              ) : (
                <p className="text-xs text-gray-500">
                  No preparation instructions are
                  available for this recipe.
                </p>
              )}
            </div>
          </motion.section>
        </div>
      </section>

      {/* ============================================================
          RELATED RECIPES
      ============================================================ */}

      {relatedMeals.length > 0 && (
        <section className="mx-auto max-w-6xl px-3 pb-12 sm:px-5 sm:pb-14 lg:px-6">
          <motion.div
            initial={{
              opacity: 0,
              y: 15,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
          >
            {/* Header */}

            <div className="mb-5 flex items-end justify-between gap-3 sm:mb-6">
              <div className="min-w-0">
                <p className="text-[9px] font-bold uppercase tracking-wider text-orange-500 sm:text-[10px]">
                  You might also like
                </p>

                <h2 className="mt-1 text-lg font-bold text-gray-900 sm:text-xl">
                  More {meal.strCategory} recipes
                </h2>

                <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
                  More delicious recipes from this
                  category.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  navigate(
                    `/recipes?category=${encodeURIComponent(
                      meal.strCategory
                    )}`
                  )
                }
                className="hidden shrink-0 items-center gap-1.5 text-[10px] font-semibold text-orange-500 transition hover:text-orange-600 sm:flex"
              >
                View all
                <ArrowRight size={13} />
              </button>
            </div>

            {/* Related Grid */}

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
              {relatedMeals.map(
                (relatedMeal, index) => (
                  <motion.button
                    key={relatedMeal.idMeal}
                    type="button"
                    onClick={() =>
                      navigate(
                        `/recipe/${relatedMeal.idMeal}`
                      )
                    }
                    initial={{
                      opacity: 0,
                      y: 15,
                    }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      delay: index * 0.05,
                    }}
                    className="group overflow-hidden rounded-xl bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:rounded-2xl"
                  >
                    {/* Image */}

                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={
                          relatedMeal.strMealThumb
                        }
                        alt={relatedMeal.strMeal}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />

                      <div className="absolute bottom-2 right-2 flex h-6 w-6 translate-y-1 items-center justify-center rounded-full bg-white text-orange-500 opacity-0 shadow-md transition group-hover:translate-y-0 group-hover:opacity-100 sm:h-7 sm:w-7">
                        <ArrowRight size={13} />
                      </div>
                    </div>

                    {/* Content */}

                    <div className="p-2 sm:p-3">
                      <p className="truncate text-[8px] font-bold uppercase tracking-wider text-orange-500 sm:text-[9px]">
                        {relatedMeal.strCategory}
                      </p>

                      <h3 className="mt-1 line-clamp-2 text-[10px] font-bold leading-4 text-gray-900 transition group-hover:text-orange-500 sm:text-xs sm:leading-5">
                        {relatedMeal.strMeal}
                      </h3>

                      {relatedMeal.strArea && (
                        <p className="mt-1 text-[8px] text-gray-400 sm:text-[9px]">
                          {relatedMeal.strArea} cuisine
                        </p>
                      )}
                    </div>
                  </motion.button>
                )
              )}
            </div>

            {/* Mobile View All */}

            <button
              type="button"
              onClick={() =>
                navigate(
                  `/recipes?category=${encodeURIComponent(
                    meal.strCategory
                  )}`
                )
              }
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-orange-100 bg-orange-50 px-4 py-2.5 text-[10px] font-bold text-orange-600 transition hover:bg-orange-500 hover:text-white sm:hidden"
            >
              View all {meal.strCategory} recipes

              <ArrowRight size={13} />
            </button>
          </motion.div>
        </section>
      )}

      {/* ============================================================
          BOTTOM CTA
      ============================================================ */}

      <section className="mx-auto max-w-6xl px-3 pb-3 sm:px-5 sm:pb-6 lg:px-6">
        <motion.div
          initial={{
            opacity: 0,
            y: 15,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="rounded-2xl bg-gray-900 px-4 py-7 text-center text-white shadow-sm sm:rounded-3xl sm:px-7 sm:py-8"
        >
          {/* Icon */}

          <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 sm:h-10 sm:w-10">
            <Check size={17} />
          </div>

          <h2 className="mt-3 text-lg font-bold sm:text-xl">
            Ready to try this recipe?
          </h2>

          <p className="mx-auto mt-1.5 max-w-md text-[10px] leading-5 text-gray-400 sm:text-xs sm:leading-6">
            Save this recipe to your favorites so
            you can easily find it again later.
          </p>

          {/* Favorite */}

          <button
            type="button"
            onClick={handleFavorite}
            className={`mt-4 inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-[10px] font-bold transition sm:px-5 sm:py-2.5 sm:text-xs ${
              isFavorite
                ? "bg-red-500 text-white hover:bg-red-600"
                : "bg-white text-gray-900 hover:bg-orange-500 hover:text-white"
            }`}
          >
            <Heart
              size={14}
              fill={
                isFavorite
                  ? "currentColor"
                  : "none"
              }
            />

            {isFavorite
              ? "Saved to favorites"
              : "Save recipe"}
          </button>
        </motion.div>
      </section>
    </main>
  );
}