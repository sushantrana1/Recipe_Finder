import {
  ArrowRight,
  ExternalLink,
  Heart,
  Play,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

import type { Meal } from "../types/recipe";

interface RecipeGridProps {
  meals: Meal[];
  favorites: Meal[];
  onToggleFavorite: (meal: Meal) => void;
}

export default function RecipeGrid({
  meals,
  favorites,
  onToggleFavorite,
}: RecipeGridProps) {
  const navigate = useNavigate();

  const isFavorite = (meal: Meal) =>
    favorites.some(
      (item) => item.idMeal === meal.idMeal
    );

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
      {meals.map((meal, index) => {
        const favorite = isFavorite(meal);

        return (
          <motion.article
            key={meal.idMeal}
            initial={{
              opacity: 0,
              y: 18,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.35,
              delay: index * 0.04,
            }}
            className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:rounded-3xl"
          >
            {/* IMAGE */}
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />

              {/* IMAGE GRADIENT */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

              {/* FAVORITE BUTTON */}
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  onToggleFavorite(meal);
                }}
                aria-label={
                  favorite
                    ? "Remove from favorites"
                    : "Add to favorites"
                }
                className={`absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full shadow-md backdrop-blur transition-all duration-200 active:scale-90 sm:right-3 sm:top-3 sm:h-10 sm:w-10 ${
                  favorite
                    ? "bg-red-50 text-red-500 hover:bg-red-100"
                    : "bg-white/95 text-gray-600 hover:scale-105 hover:text-red-500"
                }`}
              >
                <Heart
                  size={15}
                  fill={
                    favorite
                      ? "currentColor"
                      : "none"
                  }
                  strokeWidth={2}
                  className="sm:h-[18px] sm:w-[18px]"
                />
              </button>

              {/* CATEGORY */}
              {meal.strCategory && (
                <span className="absolute bottom-2.5 left-2.5 rounded-full bg-orange-500 px-2.5 py-1 text-[9px] font-bold text-white shadow-sm sm:bottom-3 sm:left-3 sm:px-3 sm:py-1.5 sm:text-[11px]">
                  {meal.strCategory}
                </span>
              )}

              {/* VIDEO PLAY */}
              {meal.strYoutube && (
                <a
                  href={meal.strYoutube}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(event) =>
                    event.stopPropagation()
                  }
                  aria-label="Watch recipe video"
                  className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-red-500 text-white shadow-lg transition hover:scale-110 hover:bg-red-600 active:scale-95 sm:bottom-3 sm:right-3 sm:h-10 sm:w-10"
                >
                  <Play
                    size={14}
                    fill="currentColor"
                    className="ml-0.5 sm:h-4 sm:w-4"
                  />
                </a>
              )}
            </div>

            {/* CONTENT */}
            <div className="p-3 sm:p-4">
              {/* AREA */}
              {meal.strArea && (
                <p className="flex items-center gap-1 truncate text-[9px] font-semibold text-gray-400 sm:text-xs">
                  <span className="text-orange-500">
                    ◉
                  </span>

                  {meal.strArea} cuisine
                </p>
              )}

              {/* TITLE */}
              <h3 className="mt-1 line-clamp-2 text-xs font-bold leading-5 text-gray-900 transition group-hover:text-orange-500 sm:text-base sm:leading-6">
                {meal.strMeal}
              </h3>

              {/* ACTIONS */}
              <div className="mt-3 flex items-center justify-between gap-2 sm:mt-4">
                {/* VIEW RECIPE */}
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      `/recipe/${meal.idMeal}`
                    )
                  }
                  className="inline-flex min-w-0 items-center gap-1.5 rounded-lg bg-orange-50 px-2.5 py-2 text-[10px] font-bold text-orange-600 transition hover:bg-orange-500 hover:text-white sm:rounded-xl sm:px-3.5 sm:py-2.5 sm:text-xs"
                >
                  <span className="truncate">
                    View recipe
                  </span>

                  <ArrowRight
                    size={12}
                    className="shrink-0 sm:h-3.5 sm:w-3.5"
                  />
                </button>

                {/* VIDEO */}
                {meal.strYoutube && (
                  <a
                    href={meal.strYoutube}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(event) =>
                      event.stopPropagation()
                    }
                    className="inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold text-red-500 transition hover:text-red-600 sm:text-xs"
                  >
                    <Play
                      size={12}
                      fill="currentColor"
                      className="sm:h-3.5 sm:w-3.5"
                    />

                    <span>Video</span>

                    <ExternalLink
                      size={10}
                      className="sm:h-3 sm:w-3"
                    />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}