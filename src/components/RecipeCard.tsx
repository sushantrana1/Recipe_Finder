import {
  ExternalLink,
  Heart,
  MapPin,
  Play,
  ArrowUpRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import type { Meal } from "../types/recipe";

interface RecipeCardProps {
  meal: Meal;
  isFavorite?: boolean;
  onToggleFavorite?: (meal: Meal) => void;
}

export default function RecipeCard({
  meal,
  isFavorite = false,
  onToggleFavorite,
}: RecipeCardProps) {
  return (
    <motion.article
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
        amount: 0.1,
      }}
      whileHover={{
        y: -4,
      }}
      transition={{
        duration: 0.25,
      }}
      className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/10 sm:rounded-3xl"
    >
      {/* ============================================================
          IMAGE
      ============================================================ */}

      <div className="relative aspect-[4/3] overflow-hidden">
        <Link to={`/recipe/${meal.idMeal}`}>
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Gradient */}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

        {/* ========================================================
            CATEGORY
        ======================================================== */}

        {meal.strCategory && (
          <span className="absolute bottom-2.5 left-2.5 rounded-full bg-orange-500 px-2.5 py-1 text-[9px] font-bold text-white shadow-md sm:bottom-3 sm:left-3 sm:px-3 sm:py-1.5 sm:text-[11px]">
            {meal.strCategory}
          </span>
        )}

        {/* ========================================================
            FAVORITE
        ======================================================== */}

        <button
          type="button"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();

            onToggleFavorite?.(meal);
          }}
          aria-label={
            isFavorite
              ? "Remove from favorites"
              : "Add to favorites"
          }
          className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-gray-600 shadow-md backdrop-blur transition-all duration-200 hover:scale-110 hover:text-red-500 active:scale-95 sm:right-3 sm:top-3 sm:h-10 sm:w-10"
        >
          <Heart
            size={15}
            fill={
              isFavorite
                ? "currentColor"
                : "none"
            }
            className={
              isFavorite
                ? "text-red-500 sm:h-[18px] sm:w-[18px]"
                : "text-gray-600 sm:h-[18px] sm:w-[18px]"
            }
          />
        </button>

        {/* ========================================================
            YOUTUBE PLAY BUTTON
        ======================================================== */}

        {meal.strYoutube && (
          <a
            href={meal.strYoutube}
            target="_blank"
            rel="noreferrer"
            onClick={(event) =>
              event.stopPropagation()
            }
            aria-label="Watch recipe video"
            className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-red-500 text-white shadow-lg transition-all duration-200 hover:scale-110 hover:bg-red-600 active:scale-95 sm:bottom-3 sm:right-3 sm:h-10 sm:w-10"
          >
            <Play
              size={13}
              fill="currentColor"
              className="ml-0.5 sm:h-[15px] sm:w-[15px]"
            />
          </a>
        )}
      </div>

      {/* ============================================================
          CONTENT
      ============================================================ */}

      <div className="p-3 sm:p-4">
        {/* Cuisine */}

        <div className="flex min-w-0 items-center gap-1 text-[9px] font-semibold text-gray-400 sm:text-xs">
          <MapPin
            size={11}
            className="shrink-0 text-orange-500 sm:h-3.5 sm:w-3.5"
          />

          <span className="truncate">
            {meal.strArea ||
              "International"}{" "}
            cuisine
          </span>
        </div>

        {/* ========================================================
            TITLE
        ======================================================== */}

        <Link to={`/recipe/${meal.idMeal}`}>
          <h3 className="mt-1.5 line-clamp-2 min-h-[40px] text-xs font-bold leading-5 text-gray-900 transition-colors duration-200 group-hover:text-orange-500 sm:mt-2 sm:min-h-[48px] sm:text-base sm:leading-6">
            {meal.strMeal}
          </h3>
        </Link>

        {/* ========================================================
            TAGS
        ======================================================== */}

        {meal.strTags && (
          <div className="mt-2 flex flex-wrap gap-1 sm:mt-3 sm:gap-1.5">
            {meal.strTags
              .split(",")
              .slice(0, 2)
              .map((tag) => (
                <span
                  key={tag}
                  className="max-w-[100px] truncate rounded-full bg-gray-50 px-2 py-0.5 text-[8px] font-medium text-gray-500 sm:max-w-[130px] sm:px-2.5 sm:py-1 sm:text-[10px]"
                >
                  #{tag.trim()}
                </span>
              ))}
          </div>
        )}

        {/* ========================================================
            ACTIONS
        ======================================================== */}

        <div className="mt-3 flex items-center gap-2 sm:mt-4">
          {/* View Recipe */}

          <Link
            to={`/recipe/${meal.idMeal}`}
            className="group/button flex min-w-0 flex-1 items-center justify-between rounded-lg border border-gray-100 bg-gray-50 px-2.5 py-2 text-[9px] font-bold text-gray-700 transition-all duration-200 hover:border-orange-100 hover:bg-orange-50 hover:text-orange-600 sm:rounded-xl sm:px-3 sm:py-2.5 sm:text-xs"
          >
            <span className="truncate">
              View recipe
            </span>

            <span className="ml-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-white shadow-sm transition-transform duration-200 group-hover/button:translate-x-0.5 sm:h-7 sm:w-7 sm:rounded-lg">
              <ArrowUpRight
                size={11}
                className="sm:h-3.5 sm:w-3.5"
              />
            </span>
          </Link>

          {/* Video */}

          {meal.strYoutube && (
            <a
              href={meal.strYoutube}
              target="_blank"
              rel="noreferrer"
              onClick={(event) =>
                event.stopPropagation()
              }
              className="flex shrink-0 items-center gap-1 rounded-lg px-1.5 py-2 text-[9px] font-bold text-red-500 transition hover:bg-red-50 sm:gap-1.5 sm:rounded-xl sm:px-2.5 sm:py-2.5 sm:text-xs"
            >
              <Play
                size={11}
                fill="currentColor"
                className="sm:h-3.5 sm:w-3.5"
              />

              <span>Video</span>

              <ExternalLink
                size={9}
                className="sm:h-3 sm:w-3"
              />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}