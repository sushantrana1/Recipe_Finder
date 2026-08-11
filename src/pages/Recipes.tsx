import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  Search,
  SlidersHorizontal,
  X,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

import RecipeGrid from "../components/RecipeGrid";
import Loading from "../components/Loading";
import SearchBar from "../components/SearchBar";

import {
  getFullMealsByArea,
  getFullMealsByCategory,
  searchMeals,
} from "../services/recipeApi";

import {
  getFavorites,
  toggleFavorite as toggleFavoriteStorage,
} from "../utils/favorites";

import type { Meal } from "../types/recipe";

/* ============================================================
   CONSTANTS
============================================================ */

const categories = [
  "Beef",
  "Chicken",
  "Dessert",
  "Seafood",
  "Vegetarian",
  "Pasta",
];

const areas = [
  "Thai",
  "British",
  "Canadian",
  "Chinese",
  "Croatian",
  "Egyptian",
  "Greek",
  "Irish",
  "Italian",
  "Jamaican",
  "Japanese",
  "Mexican",
  "Moroccan",
  "Polish",
  "Portuguese",
  "Turkish",
  "Vietnamese",
  "Malaysian",
  "Russian",
  "Spanish",
  "Tunisian",
];

/* ============================================================
   CATEGORY COLORS
============================================================ */

const categoryStyles: Record<
  string,
  {
    active: string;
    icon: string;
  }
> = {
  Beef: {
    active: "bg-red-500 text-white shadow-red-500/20",
    icon: "text-red-500 bg-red-50",
  },

  Chicken: {
    active: "bg-orange-500 text-white shadow-orange-500/20",
    icon: "text-orange-500 bg-orange-50",
  },

  Dessert: {
    active: "bg-pink-500 text-white shadow-pink-500/20",
    icon: "text-pink-500 bg-pink-50",
  },

  Seafood: {
    active: "bg-blue-500 text-white shadow-blue-500/20",
    icon: "text-blue-500 bg-blue-50",
  },

  Vegetarian: {
    active: "bg-green-500 text-white shadow-green-500/20",
    icon: "text-green-500 bg-green-50",
  },

  Pasta: {
    active: "bg-yellow-500 text-white shadow-yellow-500/20",
    icon: "text-yellow-600 bg-yellow-50",
  },
};

/* ============================================================
   COMPONENT
============================================================ */

export default function Recipes() {
  const [searchParams, setSearchParams] = useSearchParams();

  /* ============================================================
     URL FILTERS
  ============================================================ */

  const searchQuery = searchParams.get("search") || "";

  const selectedCategory =
    searchParams.get("category") || "";

  const selectedArea =
    searchParams.get("area") || "";

  /* ============================================================
     STATE
  ============================================================ */

  const [meals, setMeals] = useState<Meal[]>([]);
  const [favorites, setFavorites] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  /*
   * This tells us that the user clicked a filter/search.
   * We do NOT scroll immediately because the recipes are
   * still loading.
   */
  const shouldScrollToResults = useRef(false);

  /* ============================================================
     RESULTS REF
  ============================================================ */

  const resultsRef = useRef<HTMLDivElement | null>(null);

  /* ============================================================
     SCROLL TO RESULTS
  ============================================================ */

  const scrollToResults = () => {
    /*
     * requestAnimationFrame lets React finish rendering
     * the new recipe list before scrolling.
     */
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const element = resultsRef.current;

        if (!element) return;

        const navbarOffset = 90;

        const elementPosition =
          element.getBoundingClientRect().top +
          window.scrollY;

        window.scrollTo({
          top: elementPosition - navbarOffset,
          behavior: "smooth",
        });
      });
    });
  };

  /* ============================================================
     LOAD FAVORITES
  ============================================================ */

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);

  /* ============================================================
     LOAD RECIPES
  ============================================================ */

  useEffect(() => {
    let cancelled = false;

    const loadRecipes = async () => {
      try {
        setLoading(true);
        setError(false);

        let results: Meal[] = [];

        /* CATEGORY */

        if (selectedCategory) {
          results =
            await getFullMealsByCategory(
              selectedCategory
            );
        }

        /* CUISINE */

        else if (selectedArea) {
          results =
            await getFullMealsByArea(
              selectedArea
            );
        }

        /* SEARCH */

        else if (searchQuery) {
          results =
            await searchMeals(searchQuery);
        }

        /* DEFAULT */

        else {
          results =
            await searchMeals("chicken");
        }

        if (!cancelled) {
          setMeals(results);
        }
      } catch (err) {
        console.error(err);

        if (!cancelled) {
          setMeals([]);
          setError(true);

          toast.error(
            "Something went wrong while loading recipes"
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadRecipes();

    return () => {
      cancelled = true;
    };
  }, [
    searchQuery,
    selectedCategory,
    selectedArea,
  ]);

  /* ============================================================
     SCROLL AFTER FILTER RESULTS ARE READY
  ============================================================ */

  useEffect(() => {
    /*
     * Don't scroll on the initial page load.
     */
    if (!shouldScrollToResults.current) {
      return;
    }

    /*
     * Wait until loading is finished.
     */
    if (loading) {
      return;
    }

    /*
     * Reset first so this doesn't trigger repeatedly.
     */
    shouldScrollToResults.current = false;

    /*
     * Only scroll if there are actual results or
     * an empty-result section.
     */
    if (!error) {
      scrollToResults();
    }
  }, [loading, meals, error]);

  /* ============================================================
     SEARCH
  ============================================================ */

  const handleSearch = (query: string) => {
    const params =
      new URLSearchParams(searchParams);

    const trimmedQuery = query.trim();

    if (trimmedQuery) {
      params.set("search", trimmedQuery);
    } else {
      params.delete("search");
    }

    params.delete("category");
    params.delete("area");

    /*
     * Tell the page that this action should scroll
     * to the results after the API finishes.
     */
    shouldScrollToResults.current = true;

    setSearchParams(params);
  };

  /* ============================================================
     CATEGORY
  ============================================================ */

  const handleCategory = (category: string) => {
    const params =
      new URLSearchParams(searchParams);

    params.delete("search");
    params.delete("area");

    if (selectedCategory === category) {
      params.delete("category");
    } else {
      params.set("category", category);
    }

    /*
     * Enable automatic scroll after recipes load.
     */
    shouldScrollToResults.current = true;

    setSearchParams(params);
  };

  /* ============================================================
     CUISINE
  ============================================================ */

  const handleArea = (area: string) => {
    const params =
      new URLSearchParams(searchParams);

    params.delete("search");
    params.delete("category");

    if (selectedArea === area) {
      params.delete("area");
    } else {
      params.set("area", area);
    }

    /*
     * Same behavior for cuisines.
     */
    shouldScrollToResults.current = true;

    setSearchParams(params);
  };

  /* ============================================================
     CLEAR FILTERS
  ============================================================ */

  const clearFilters = () => {
    setSearchParams({});
  };

  /* ============================================================
     REMOVE SEARCH
  ============================================================ */

  const removeSearch = () => {
    const params =
      new URLSearchParams(searchParams);

    params.delete("search");

    setSearchParams(params);
  };

  /* ============================================================
     REMOVE CATEGORY
  ============================================================ */

  const removeCategory = () => {
    const params =
      new URLSearchParams(searchParams);

    params.delete("category");

    setSearchParams(params);
  };

  /* ============================================================
     REMOVE AREA
  ============================================================ */

  const removeArea = () => {
    const params =
      new URLSearchParams(searchParams);

    params.delete("area");

    setSearchParams(params);
  };

  /* ============================================================
     FAVORITES
  ============================================================ */

  const toggleFavorite = (meal: Meal) => {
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
     FILTER STATUS
  ============================================================ */

  const hasFilter = Boolean(
    searchQuery ||
      selectedCategory ||
      selectedArea
  );

  const isAllActive =
    !searchQuery &&
    !selectedCategory &&
    !selectedArea;

  /* ============================================================
     RENDER
  ============================================================ */

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#fffdfa] via-white to-orange-50/20">
      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">

        {/* ======================================================
            PAGE HEADER
        ====================================================== */}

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
            duration: 0.45,
          }}
          className="mb-8 sm:mb-10"
        >
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-orange-500">
            <Sparkles size={14} />
            Discover
          </div>

          <h1 className="mt-2 text-3xl font-black tracking-tight text-gray-900 sm:text-4xl lg:text-[42px]">
            Explore recipes
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base sm:leading-7">
            Search delicious recipes, explore
            different cuisines, and discover
            something new to cook today.
          </p>
        </motion.section>

        {/* ======================================================
            SEARCH
        ====================================================== */}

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
            duration: 0.45,
            delay: 0.05,
          }}
          className="mb-8 sm:mb-10"
        >
          <SearchBar
            initialValue={searchQuery}
            onSearch={handleSearch}
            placeholder="Search chicken, pasta, curry..."
          />
        </motion.section>

        {/* ======================================================
            FILTER PANEL
        ====================================================== */}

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
            duration: 0.45,
            delay: 0.1,
          }}
          className="
            relative
            overflow-hidden
            rounded-3xl
            border
            border-orange-100/80
            bg-gradient-to-br
            from-orange-50/55
            via-white
            to-amber-50/35
            p-4
            shadow-sm
            sm:p-6
            lg:p-7
          "
        >
          {/* Decorative glow */}

          <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-orange-200/20 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-28 -left-20 h-48 w-48 rounded-full bg-amber-200/20 blur-3xl" />

          <div className="relative">

            {/* ==================================================
                CATEGORY HEADER
            ================================================== */}

            <div className="mb-4 flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-2.5">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white shadow-sm shadow-orange-500/20">
                  <SlidersHorizontal
                    size={17}
                    strokeWidth={2.2}
                  />
                </div>

                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-orange-500 sm:text-xs">
                    Categories
                  </p>

                  <h2 className="mt-0.5 truncate text-sm font-bold text-gray-900 sm:text-base">
                    Browse by category
                  </h2>
                </div>
              </div>

              {selectedCategory && (
                <button
                  type="button"
                  onClick={removeCategory}
                  className="
                    hidden
                    shrink-0
                    items-center
                    gap-1.5
                    rounded-full
                    bg-white
                    px-3
                    py-1.5
                    text-xs
                    font-semibold
                    text-orange-500
                    shadow-sm
                    ring-1
                    ring-orange-100
                    transition
                    hover:bg-orange-50
                    sm:flex
                  "
                >
                  Clear
                  <X size={13} />
                </button>
              )}
            </div>

            {/* ==================================================
                CATEGORY BUTTONS
            ================================================== */}

            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              {/* ALL */}

              <button
                type="button"
                onClick={clearFilters}
                className={`
                  flex
                  items-center
                  justify-center
                  gap-1.5
                  rounded-xl
                  border
                  px-3
                  py-2.5
                  text-xs
                  font-bold
                  transition-all
                  duration-200
                  sm:shrink-0
                  sm:px-5
                  sm:py-3
                  sm:text-sm
                  ${
                    isAllActive
                      ? "border-orange-500 bg-orange-500 text-white shadow-md shadow-orange-500/20"
                      : "border-gray-200 bg-white text-gray-600 hover:-translate-y-0.5 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
                  }
                `}
              >
                {isAllActive && (
                  <Check
                    size={14}
                    strokeWidth={2.5}
                  />
                )}

                All
              </button>

              {/* CATEGORIES */}

              {categories.map((category) => {
                const active =
                  selectedCategory === category;

                const style =
                  categoryStyles[category];

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() =>
                      handleCategory(category)
                    }
                    className={`
                      flex
                      items-center
                      justify-center
                      gap-1.5
                      rounded-xl
                      border
                      px-3
                      py-2.5
                      text-xs
                      font-semibold
                      transition-all
                      duration-200
                      sm:shrink-0
                      sm:px-5
                      sm:py-3
                      sm:text-sm
                      ${
                        active
                          ? `${style.active} border-transparent shadow-md`
                          : "border-gray-200 bg-white text-gray-600 hover:-translate-y-0.5 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
                      }
                    `}
                  >
                    {active ? (
                      <Check
                        size={14}
                        strokeWidth={2.5}
                      />
                    ) : (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          style.icon.split(" ")[0]
                        } bg-current opacity-60`}
                      />
                    )}

                    {category}
                  </button>
                );
              })}
            </div>

            {/* ==================================================
                DIVIDER
            ================================================== */}

            <div className="my-6 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent sm:my-7" />

            {/* ==================================================
                CUISINE HEADER
            ================================================== */}

            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-gray-400 sm:text-xs">
                  Explore by cuisine
                </p>

                <h2 className="mt-1 text-sm font-bold text-gray-900 sm:text-base">
                  Choose a cuisine
                </h2>
              </div>

              {selectedArea && (
                <button
                  type="button"
                  onClick={removeArea}
                  className="
                    flex
                    shrink-0
                    items-center
                    gap-1
                    rounded-full
                    px-2
                    py-1
                    text-xs
                    font-semibold
                    text-orange-500
                    transition
                    hover:bg-orange-50
                    hover:text-orange-600
                  "
                >
                  Clear
                  <X size={13} />
                </button>
              )}
            </div>

            {/* ==================================================
                CUISINE BUTTONS
            ================================================== */}

            <div className="flex flex-wrap gap-2">
              {areas.map((area) => {
                const active =
                  selectedArea === area;

                return (
                  <button
                    key={area}
                    type="button"
                    onClick={() =>
                      handleArea(area)
                    }
                    className={`
                      group
                      inline-flex
                      items-center
                      gap-1.5
                      rounded-full
                      border
                      px-3.5
                      py-2
                      text-xs
                      font-medium
                      transition-all
                      duration-200
                      sm:px-4
                      sm:py-2.5
                      sm:text-sm
                      ${
                        active
                          ? "border-gray-900 bg-gray-900 text-white shadow-md shadow-gray-900/10"
                          : "border-gray-200 bg-white/90 text-gray-600 hover:-translate-y-0.5 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
                      }
                    `}
                  >
                    {active && (
                      <Check
                        size={13}
                        strokeWidth={2.5}
                      />
                    )}

                    {area}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* ======================================================
            ACTIVE FILTERS
        ====================================================== */}

        {hasFilter && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: "auto",
            }}
            className="mt-5 flex flex-wrap items-center gap-2.5"
          >
            <span className="mr-1 text-xs font-semibold text-gray-400 sm:text-sm">
              Active:
            </span>

            {searchQuery && (
              <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-orange-100 bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-600 sm:text-sm">
                <Search size={13} />

                <span className="max-w-[180px] truncate sm:max-w-[260px]">
                  "{searchQuery}"
                </span>

                <button
                  type="button"
                  onClick={removeSearch}
                  aria-label="Remove search filter"
                  className="rounded-full p-0.5 transition hover:bg-orange-200 hover:text-orange-900"
                >
                  <X size={13} />
                </button>
              </span>
            )}

            {selectedCategory && (
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-100 bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-600 sm:text-sm">
                Category: {selectedCategory}

                <button
                  type="button"
                  onClick={removeCategory}
                  aria-label="Remove category filter"
                  className="rounded-full p-0.5 transition hover:bg-orange-200 hover:text-orange-900"
                >
                  <X size={13} />
                </button>
              </span>
            )}

            {selectedArea && (
              <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-700 sm:text-sm">
                Cuisine: {selectedArea}

                <button
                  type="button"
                  onClick={removeArea}
                  aria-label="Remove cuisine filter"
                  className="rounded-full p-0.5 transition hover:bg-gray-200 hover:text-gray-900"
                >
                  <X size={13} />
                </button>
              </span>
            )}

            <button
              type="button"
              onClick={clearFilters}
              className="ml-1 text-xs font-bold text-gray-400 transition hover:text-orange-500 sm:text-sm"
            >
              Clear all
            </button>
          </motion.div>
        )}

        {/* ======================================================
            RESULTS SECTION
           
            IMPORTANT:
            The ref is attached HERE.
            Therefore clicking a category/cuisine/search
            scrolls directly to this exact position.
        ====================================================== */}

        <section
          ref={resultsRef}
          id="recipe-results"
          className="scroll-mt-24"
        >
          {/* ====================================================
              RESULTS HEADER
          ==================================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.35,
            }}
            className="mb-6 mt-9 flex items-end justify-between gap-4 sm:mt-11"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
                  <Search
                    size={16}
                    strokeWidth={2.2}
                  />
                </div>

                <h2 className="text-sm font-bold text-gray-900 sm:text-base">
                  {loading
                    ? "Finding recipes..."
                    : `${meals.length} ${
                        meals.length === 1
                          ? "recipe"
                          : "recipes"
                      } found`}
                </h2>
              </div>

              {selectedArea && (
                <p className="mt-2 pl-10 text-xs text-gray-400 sm:text-sm">
                  Showing {selectedArea} cuisine
                  recipes
                </p>
              )}

              {selectedCategory && (
                <p className="mt-2 pl-10 text-xs text-gray-400 sm:text-sm">
                  Showing {selectedCategory} recipes
                </p>
              )}

              {searchQuery && (
                <p className="mt-2 pl-10 text-xs text-gray-400 sm:text-sm">
                  Search results for "{searchQuery}"
                </p>
              )}
            </div>

            {hasFilter && !loading && (
              <div className="hidden shrink-0 items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-600 sm:flex">
                <Sparkles size={12} />
                Filtered
              </div>
            )}
          </motion.div>

          {/* ====================================================
              LOADING
          ==================================================== */}

          {loading && <Loading />}

          {/* ====================================================
              ERROR
          ==================================================== */}

          {!loading && error && (
            <motion.div
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="
                rounded-3xl
                border
                border-red-100
                bg-gradient-to-b
                from-red-50
                to-white
                px-5
                py-16
                text-center
                shadow-sm
                sm:px-6
              "
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-100 text-red-500">
                <AlertCircle size={28} />
              </div>

              <h2 className="mt-5 text-xl font-bold text-gray-900">
                Something went wrong
              </h2>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                We couldn't load the recipes right
                now. Please try again.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="
                  mt-6
                  inline-flex
                  items-center
                  gap-2
                  rounded-xl
                  bg-orange-500
                  px-5
                  py-3
                  text-sm
                  font-bold
                  text-white
                  shadow-md
                  shadow-orange-500/20
                  transition
                  hover:-translate-y-0.5
                  hover:bg-orange-600
                  active:scale-95
                "
              >
                Try again
                <ChevronRight size={16} />
              </button>
            </motion.div>
          )}

          {/* ====================================================
              EMPTY
          ==================================================== */}

          {!loading &&
            !error &&
            meals.length === 0 && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                className="
                  rounded-3xl
                  border
                  border-dashed
                  border-gray-200
                  bg-white
                  px-5
                  py-20
                  text-center
                  shadow-sm
                  sm:px-6
                "
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
                  <Search size={28} />
                </div>

                <h2 className="mt-5 text-xl font-bold text-gray-900">
                  No recipes found
                </h2>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                  We couldn't find anything matching
                  your current filters. Try another
                  search, category, or cuisine.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="
                    mt-6
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    bg-orange-500
                    px-5
                    py-3
                    text-sm
                    font-bold
                    text-white
                    shadow-md
                    shadow-orange-500/20
                    transition
                    hover:-translate-y-0.5
                    hover:bg-orange-600
                    active:scale-95
                  "
                >
                  Clear filters
                  <X size={16} />
                </button>
              </motion.div>
            )}

          {/* ====================================================
              RESULTS
          ==================================================== */}

          {!loading &&
            !error &&
            meals.length > 0 && (
              <RecipeGrid
                meals={meals}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            )}
        </section>
      </div>
    </main>
  );
}