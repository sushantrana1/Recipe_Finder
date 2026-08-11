import { useEffect, useMemo, useState } from "react";
import {
  Heart,
  Search,
  Trash2,
  Utensils,
  X,
  Sparkles,
  Play,
  ArrowRight,
  ExternalLink,
  MapPin,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

import type { Meal } from "../types/recipe";

import {
  getFavorites,
  toggleFavorite as toggleFavoriteStorage,
  clearFavorites as clearFavoritesStorage,
} from "../utils/favorites";

export default function Favorites() {
  const navigate = useNavigate();

  const [favorites, setFavorites] =
    useState<Meal[]>([]);

  const [search, setSearch] = useState("");

  /* ============================================================
     LOAD FAVORITES
  ============================================================ */

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  /* ============================================================
     FILTER FAVORITES
  ============================================================ */

  const filteredFavorites = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return favorites;
    }

    return favorites.filter((meal) => {
      const name =
        meal.strMeal?.toLowerCase() || "";

      const category =
        meal.strCategory?.toLowerCase() || "";

      const area =
        meal.strArea?.toLowerCase() || "";

      return (
        name.includes(query) ||
        category.includes(query) ||
        area.includes(query)
      );
    });
  }, [favorites, search]);

  /* ============================================================
     TOGGLE FAVORITE
  ============================================================ */

  const handleFavorite = (meal: Meal) => {
    const result =
      toggleFavoriteStorage(meal);

    setFavorites(result.favorites);

    toast.success(
      result.added
        ? "Added to favorites"
        : "Removed from favorites"
    );
  };

  /* ============================================================
     CLEAR ALL
  ============================================================ */

  const clearFavorites = () => {
    if (favorites.length === 0) {
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to remove all favorite recipes?"
    );

    if (!confirmed) {
      return;
    }

    clearFavoritesStorage();

    setFavorites([]);
    setSearch("");

    toast.success("All favorites removed");
  };

  /* ============================================================
     CLEAR SEARCH
  ============================================================ */

  const clearSearch = () => {
    setSearch("");
  };

  /* ============================================================
     EMPTY FAVORITES
  ============================================================ */

  if (favorites.length === 0) {
    return (
      <main className="min-h-[calc(100vh-68px)] bg-gradient-to-b from-orange-50/40 via-gray-50 to-white px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto flex min-h-[70vh] max-w-3xl items-center justify-center">
          <motion.div
            initial={{
              opacity: 0,
              y: 25,
              scale: 0.98,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 0.5,
            }}
            className="relative w-full overflow-hidden rounded-3xl border border-gray-100 bg-white px-5 py-12 text-center shadow-xl shadow-gray-900/[0.05] sm:px-10 sm:py-16"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-orange-100/60 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-red-100/50 blur-3xl" />

            <div className="relative">
              <motion.div
                initial={{
                  scale: 0.8,
                  opacity: 0,
                }}
                animate={{
                  scale: 1,
                  opacity: 1,
                }}
                transition={{
                  delay: 0.15,
                  duration: 0.4,
                }}
                className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-red-50 to-orange-50 text-red-500 shadow-inner sm:h-24 sm:w-24"
              >
                <Heart
                  size={38}
                  fill="currentColor"
                  strokeWidth={1.8}
                  className="sm:h-11 sm:w-11"
                />
              </motion.div>

              <div className="mt-7 inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-orange-500">
                <Sparkles size={13} />
                Your collection
              </div>

              <h1 className="mt-4 text-2xl font-black tracking-tight text-gray-900 sm:text-4xl">
                No favorite recipes yet
              </h1>

              <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-gray-500 sm:text-base sm:leading-7">
                Save recipes you love and build your
                personal collection of delicious meals
                to cook later.
              </p>

              <button
                type="button"
                onClick={() =>
                  navigate("/recipes")
                }
                className="group mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-xl active:scale-95 sm:mt-8"
              >
                <Utensils
                  size={17}
                  className="transition-transform group-hover:rotate-[-8deg]"
                />

                Explore recipes
              </button>
            </div>
          </motion.div>
        </div>
      </main>
    );
  }

  /* ============================================================
     MAIN PAGE
  ============================================================ */

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">

        {/* HEADER */}

        <motion.section
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
          }}
          className="mb-7 sm:mb-10"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-red-500">
                <Heart
                  size={14}
                  fill="currentColor"
                />

                Saved recipes
              </div>

              <h1 className="mt-3 text-3xl font-black tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                My Favorites
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base sm:leading-7">
                Your favorite recipes, all in one
                place. Find something delicious to
                cook whenever you're ready.
              </p>
            </div>

            <div className="flex w-full items-center gap-2.5 sm:gap-3 lg:w-auto">

              {/* COUNT */}

              <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-orange-100 bg-white px-4 py-3 shadow-sm sm:min-w-[120px] sm:px-5 sm:py-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                  <Heart
                    size={17}
                    fill="currentColor"
                  />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-lg font-black leading-none text-gray-900 sm:text-xl">
                    {favorites.length}
                  </p>

                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                    Saved
                  </p>
                </div>
              </div>

              {/* CLEAR */}

              <button
                type="button"
                onClick={clearFavorites}
                className="group flex shrink-0 items-center justify-center gap-2 rounded-2xl border border-red-100 bg-white px-4 py-3 text-sm font-semibold text-red-500 shadow-sm transition-all duration-200 hover:border-red-200 hover:bg-red-50 hover:shadow-md active:scale-95 sm:px-5 sm:py-3.5"
              >
                <Trash2
                  size={17}
                  className="transition-transform group-hover:scale-105"
                />

                <span className="hidden sm:inline">
                  Clear all
                </span>
              </button>
            </div>
          </div>
        </motion.section>

        {/* SEARCH */}

        <motion.section
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
            delay: 0.1,
          }}
          className="mb-7 sm:mb-9"
        >
          <div className="relative w-full max-w-2xl">
            <div className="pointer-events-none absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl bg-orange-50 text-orange-500 sm:left-4">
              <Search size={17} />
            </div>

            <input
              type="text"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search your favorite recipes..."
              aria-label="Search favorite recipes"
              className="w-full rounded-2xl border border-gray-200 bg-white py-3.5 pl-14 pr-12 text-sm font-medium text-gray-800 shadow-sm outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-orange-200 focus:border-orange-300 focus:ring-4 focus:ring-orange-500/10 sm:py-4"
            />

            {search && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-xl bg-gray-50 text-gray-400 transition-all duration-200 hover:bg-gray-100 hover:text-gray-700 active:scale-90"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </motion.section>

        {/* RESULTS HEADER */}

        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 0.2,
          }}
          className="mb-5 flex min-w-0 items-end justify-between gap-3 sm:mb-6"
        >
          <div className="min-w-0">
            <h2 className="text-base font-bold text-gray-900 sm:text-lg">
              {search
                ? `${filteredFavorites.length} ${
                    filteredFavorites.length === 1
                      ? "recipe"
                      : "recipes"
                  } found`
                : `${favorites.length} ${
                    favorites.length === 1
                      ? "recipe"
                      : "recipes"
                  } saved`}
            </h2>

            {search && (
              <p className="mt-1 truncate text-xs text-gray-400 sm:text-sm">
                Results for "{search}"
              </p>
            )}
          </div>

          {search && (
            <div className="shrink-0 rounded-full bg-orange-50 px-3 py-1.5 text-[10px] font-bold text-orange-500 sm:hidden">
              Filtered
            </div>
          )}
        </motion.div>

        {/* SEARCH EMPTY */}

        {filteredFavorites.length === 0 && (
          <motion.div
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="rounded-3xl border border-dashed border-gray-200 bg-white px-5 py-14 text-center shadow-sm sm:px-6 sm:py-20"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
              <Search
                size={28}
                strokeWidth={1.8}
              />
            </div>

            <h2 className="mt-5 text-xl font-bold text-gray-900">
              No matching recipes
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
              We couldn't find a favorite recipe
              matching{" "}
              <span className="font-semibold text-gray-700">
                "{search}"
              </span>
              .
            </p>

            <button
              type="button"
              onClick={clearSearch}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-lg active:scale-95"
            >
              <X size={16} />
              Clear search
            </button>
          </motion.div>
        )}

        {/* FAVORITE RECIPES */}

        {filteredFavorites.length > 0 && (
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
              duration: 0.4,
            }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filteredFavorites.map(
              (meal, index) => (
                <motion.article
                  key={meal.idMeal}
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.05,
                  }}
                  className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-orange-100 hover:shadow-xl hover:shadow-gray-900/[0.08]"
                >

                  {/* IMAGE */}

                  <div
                    className="relative aspect-[4/3] cursor-pointer overflow-hidden bg-gray-100"
                    onClick={() =>
                      navigate(
                        `/recipe/${meal.idMeal}`
                      )
                    }
                  >
                    <img
                      src={meal.strMealThumb}
                      alt={meal.strMeal}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                    {/* CATEGORY */}

                    {meal.strCategory && (
                      <span className="absolute bottom-3 left-3 rounded-full bg-orange-500 px-2.5 py-1 text-[10px] font-bold text-white shadow-md sm:text-xs">
                        {meal.strCategory}
                      </span>
                    )}

                    {/* FAVORITE */}

                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        handleFavorite(meal);
                      }}
                      aria-label="Remove from favorites"
                      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-red-500 shadow-lg backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:bg-white active:scale-90 sm:h-10 sm:w-10"
                    >
                      <Heart
                        size={17}
                        fill="currentColor"
                        strokeWidth={2}
                        className="sm:h-[18px] sm:w-[18px]"
                      />
                    </button>

                    {/* YOUTUBE */}

                    {meal.strYoutube && (
                      <a
                        href={meal.strYoutube}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(event) =>
                          event.stopPropagation()
                        }
                        aria-label={`Watch ${meal.strMeal} video`}
                        className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-red-500 text-white shadow-lg shadow-red-900/20 transition-all duration-200 hover:scale-110 hover:bg-red-600 active:scale-90 sm:h-10 sm:w-10"
                      >
                        <Play
                          size={15}
                          fill="currentColor"
                          strokeWidth={2}
                        />
                      </a>
                    )}
                  </div>

                  {/* CONTENT */}

                  <div className="p-3.5 sm:p-4">

                    {/* AREA */}

                    {meal.strArea && (
                      <div className="flex items-center gap-1.5 text-[10px] font-medium text-gray-400 sm:text-xs">
                        <MapPin
                          size={12}
                          className="text-orange-400"
                        />

                        {meal.strArea} cuisine
                      </div>
                    )}

                    {/* NAME */}

                    <h3
                      onClick={() =>
                        navigate(
                          `/recipe/${meal.idMeal}`
                        )
                      }
                      className="mt-1.5 line-clamp-2 cursor-pointer text-sm font-bold leading-5 text-gray-900 transition-colors group-hover:text-orange-500 sm:text-base sm:leading-6"
                    >
                      {meal.strMeal}
                    </h3>

                    {/* ACTIONS */}

                    <div className="mt-3 flex items-center justify-between gap-2">

                      {/* VIEW RECIPE */}

                      <button
                        type="button"
                        onClick={() =>
                          navigate(
                            `/recipe/${meal.idMeal}`
                          )
                        }
                        className="group/button flex min-w-0 items-center gap-1.5 rounded-lg bg-orange-50 px-3 py-2 text-[11px] font-bold text-orange-600 transition-all hover:bg-orange-500 hover:text-white active:scale-95 sm:text-xs"
                      >
                        <span>
                          View recipe
                        </span>

                        <ArrowRight
                          size={13}
                          className="transition-transform group-hover/button:translate-x-0.5"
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
                          className="flex shrink-0 items-center gap-1 rounded-lg px-2 py-2 text-[10px] font-semibold text-red-500 transition hover:bg-red-50 sm:text-xs"
                        >
                          <Play
                            size={12}
                            fill="currentColor"
                          />

                          <span className="hidden sm:inline">
                            Video
                          </span>

                          <ExternalLink
                            size={10}
                          />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              )
            )}
          </motion.div>
        )}
      </div>
    </main>
  );
}