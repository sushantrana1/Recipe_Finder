import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Flame, Shuffle } from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import Hero from "../components/Hero";
import RecipeGrid from "../components/RecipeGrid";
import CategoryCard from "../components/CategoryCard";
import Loading from "../components/Loading";

import {
  getFullMealsByCategory,
  getRandomMeal,
  searchMeals,
} from "../services/recipeApi";

import type { Meal } from "../types/recipe";

import { getFavorites, toggleFavorite } from "../utils/favorites";

const categories = [
  "Beef",
  "Chicken",
  "Dessert",
  "Seafood",
  "Vegetarian",
  "Pasta",
];

export default function Home() {
  const navigate = useNavigate();

  const [meals, setMeals] = useState<Meal[]>([]);
  const [favorites, setFavorites] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);

  // Load favorites + popular recipes
  useEffect(() => {
    setFavorites(getFavorites());

    const loadRecipes = async () => {
      try {
        setLoading(true);

        const results = await searchMeals("chicken");

        setMeals(results.slice(0, 8));
      } catch {
        toast.error("Unable to load recipes");
      } finally {
        setLoading(false);
      }
    };

    loadRecipes();
  }, []);

  // Search
  const handleSearch = (query: string) => {
    navigate(`/recipes?search=${encodeURIComponent(query)}`);
  };

  // Favorite
  const handleToggleFavorite = (meal: Meal) => {
    const result = toggleFavorite(meal);

    setFavorites(result.favorites);

    toast.success(
      result.added ? "Added to favorites" : "Removed from favorites",
    );
  };

  // Category
  const handleCategory = async (category: string) => {
    try {
      setLoading(true);

      const results = await getFullMealsByCategory(category);

      setMeals(results.slice(0, 8));

      document.getElementById("recipes")?.scrollIntoView({
        behavior: "smooth",
      });
    } catch {
      toast.error("Unable to load category");
    } finally {
      setLoading(false);
    }
  };

  // Random recipe
  const randomRecipe = async () => {
    try {
      const meal = await getRandomMeal();

      if (meal) {
        navigate(`/recipe/${meal.idMeal}`);
      }
    } catch {
      toast.error("Unable to find random recipe");
    }
  };

  return (
    <main>
      {/* Hero */}
      <Hero onSearch={handleSearch} />

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">
              Browse
            </p>

            <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
              Explore categories
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Find recipes based on what you're craving.
            </p>
          </div>

          {/* Desktop Surprise Button */}
          <button
            type="button"
            onClick={randomRecipe}
            className="hidden items-center gap-2 rounded-xl bg-orange-50 px-4 py-2.5 text-sm font-semibold text-orange-600 transition hover:bg-orange-500 hover:text-white sm:flex"
          >
            <Shuffle size={16} />
            Surprise me
          </button>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-3 gap-3 sm:flex sm:gap-4 sm:overflow-x-auto sm:pb-3">
          {categories.map((category) => (
            <CategoryCard
              key={category}
              name={category}
              onClick={handleCategory}
            />
          ))}
        </div>
        {/* Mobile Surprise Button */}
        <button
          type="button"
          onClick={randomRecipe}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-50 px-4 py-3 text-sm font-semibold text-orange-600 transition hover:bg-orange-500 hover:text-white sm:hidden"
        >
          <Shuffle size={16} />
          Surprise me
        </button>
      </section>

      {/* Recipes */}
      <section
        id="recipes"
        className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8"
      >
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Flame size={22} className="text-orange-500" />

              <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">
                Trending
              </p>
            </div>

            <h2 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
              Popular recipes
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Discover recipes you'll love.
            </p>
          </div>

          {/* View All */}
          <button
            type="button"
            onClick={() => navigate("/recipes")}
            className="hidden items-center gap-2 text-sm font-semibold text-orange-500 transition hover:text-orange-600 sm:flex"
          >
            View all
            <ArrowRight size={16} />
          </button>
        </div>

        {/* Mobile View All */}
        <button
          type="button"
          onClick={() => navigate("/recipes")}
          className="mb-6 flex items-center gap-2 text-sm font-semibold text-orange-500 sm:hidden"
        >
          View all recipes
          <ArrowRight size={16} />
        </button>

        {/* Loading */}
        {loading ? (
          <Loading />
        ) : meals.length > 0 ? (
          <RecipeGrid
            meals={meals}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        ) : (
          <div className="rounded-3xl border border-dashed border-gray-200 px-6 py-16 text-center">
            <h3 className="text-lg font-bold text-gray-900">
              No recipes available
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Try selecting another category.
            </p>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
          }}
          className="overflow-hidden rounded-3xl bg-gradient-to-r from-orange-500 to-amber-500 p-8 text-center text-white shadow-xl shadow-orange-500/10 sm:p-12"
        >
          <h2 className="text-2xl font-bold sm:text-3xl">
            Hungry for something delicious?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-orange-50 sm:text-base">
            Search through hundreds of recipes and discover your next favorite
            meal.
          </p>

          <button
            type="button"
            onClick={() => navigate("/recipes")}
            className="mt-6 rounded-xl bg-white px-6 py-3 text-sm font-bold text-orange-600 shadow-lg transition duration-200 hover:scale-105 hover:shadow-xl"
          >
            Explore recipes
          </button>
        </motion.div>
      </section>
    </main>
  );
}
