import {
  ArrowUp,
  Heart,
  Mail,
  Utensils,
} from "lucide-react";

import {
  FaGithub,
  FaInstagram,
} from "react-icons/fa";

import { Link } from "react-router-dom";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="mt-16 border-t border-orange-100 bg-white sm:mt-20">
      {/* =========================================================
          MAIN FOOTER
      ========================================================= */}

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div
          className="
            grid
            grid-cols-2
            gap-x-6
            gap-y-10
            lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]
            lg:gap-10
          "
        >
          {/* =====================================================
              BRAND
          ===================================================== */}

          <div className="col-span-2 lg:col-span-1">
            <Link
              to="/"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2.5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-500/20">
                <Utensils size={21} />
              </span>

              <span className="text-xl font-black tracking-tight text-gray-900">
                Recipe
                <span className="text-orange-500">
                  Finder
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-6 text-gray-500 sm:leading-7">
              Discover delicious recipes, explore
              cuisines from around the world, and
              find something amazing to cook today.
            </p>

            {/* Social */}

            <div className="mt-6 flex items-center gap-3">
              {/* GitHub */}

              <a
                href="https://github.com/sushantrana1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="
                  flex h-10 w-10 items-center
                  justify-center rounded-xl
                  border border-gray-200
                  bg-gray-50 text-gray-600
                  shadow-sm
                  transition-all duration-200
                  hover:-translate-y-1
                  hover:border-gray-900
                  hover:bg-gray-900
                  hover:text-white
                "
              >
                <FaGithub size={18} />
              </a>

              {/* Instagram */}

              <a
                href="https://www.instagram.com/canikissyou8848/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="
                  flex h-10 w-10 items-center
                  justify-center rounded-xl
                  border border-gray-200
                  bg-gray-50 text-gray-600
                  shadow-sm
                  transition-all duration-200
                  hover:-translate-y-1
                  hover:border-pink-200
                  hover:bg-pink-500
                  hover:text-white
                "
              >
                <FaInstagram size={18} />
              </a>

              {/* Email */}

              <a
                href="mailto:sushantrana1121@gmail.com"
                aria-label="Email"
                className="
                  flex h-10 w-10 items-center
                  justify-center rounded-xl
                  border border-gray-200
                  bg-gray-50 text-gray-600
                  shadow-sm
                  transition-all duration-200
                  hover:-translate-y-1
                  hover:border-orange-200
                  hover:bg-orange-500
                  hover:text-white
                "
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* =====================================================
              EXPLORE
          ===================================================== */}

          <div className="col-span-1">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
              Explore
            </h3>

            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  to="/"
                  onClick={scrollToTop}
                  className="text-sm text-gray-500 transition-colors hover:text-orange-500"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/recipes"
                  onClick={scrollToTop}
                  className="text-sm text-gray-500 transition-colors hover:text-orange-500"
                >
                  Browse Recipes
                </Link>
              </li>

              <li>
                <Link
                  to="/favorites"
                  onClick={scrollToTop}
                  className="text-sm text-gray-500 transition-colors hover:text-orange-500"
                >
                  My Favorites
                </Link>
              </li>
            </ul>
          </div>

          {/* =====================================================
              POPULAR
          ===================================================== */}

          <div className="col-span-1">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
              Popular
            </h3>

            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  to="/recipes?category=Chicken"
                  onClick={scrollToTop}
                  className="text-sm text-gray-500 transition-colors hover:text-orange-500"
                >
                  Chicken
                </Link>
              </li>

              <li>
                <Link
                  to="/recipes?category=Beef"
                  onClick={scrollToTop}
                  className="text-sm text-gray-500 transition-colors hover:text-orange-500"
                >
                  Beef
                </Link>
              </li>

              <li>
                <Link
                  to="/recipes?category=Seafood"
                  onClick={scrollToTop}
                  className="text-sm text-gray-500 transition-colors hover:text-orange-500"
                >
                  Seafood
                </Link>
              </li>

              <li>
                <Link
                  to="/recipes?category=Dessert"
                  onClick={scrollToTop}
                  className="text-sm text-gray-500 transition-colors hover:text-orange-500"
                >
                  Desserts
                </Link>
              </li>
            </ul>
          </div>

          {/* =====================================================
              CTA
          ===================================================== */}

          <div className="col-span-2 lg:col-span-1">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
              Find your next meal
            </h3>

            <p className="mt-5 max-w-sm text-sm leading-6 text-gray-500">
              Don't know what to cook? Explore our
              collection and discover your next
              favorite recipe.
            </p>

            <Link
              to="/recipes"
              onClick={scrollToTop}
              className="
                mt-5
                inline-flex
                w-full
                items-center
                justify-center
                gap-2
                rounded-xl
                bg-orange-500
                px-5
                py-3
                text-sm
                font-bold
                text-white
                shadow-lg
                shadow-orange-500/20
                transition-all
                duration-200
                hover:-translate-y-0.5
                hover:bg-orange-600
                hover:shadow-xl
                sm:w-auto
              "
            >
              <Utensils size={16} />

              Explore recipes
            </Link>
          </div>
        </div>

        {/* =========================================================
            DIVIDER
        ========================================================= */}

        <div className="my-8 h-px bg-gray-100 sm:my-10" />

        {/* =========================================================
            BOTTOM
        ========================================================= */}

        <div
          className="
            flex
            flex-col
            gap-5
            text-center
            sm:flex-row
            sm:items-center
            sm:justify-between
            sm:text-left
          "
        >
          {/* Copyright */}

          <p className="text-xs leading-5 text-gray-400 sm:text-sm">
            © {new Date().getFullYear()} RecipeFinder.
            <span className="block sm:inline">
              {" "}
              All rights reserved.
            </span>
          </p>

          {/* Made with */}

          <div className="flex items-center justify-center gap-1.5 text-xs text-gray-400">
            Made with

            <Heart
              size={13}
              className="fill-red-500 text-red-500"
            />

            for food lovers
          </div>

          {/* Back to top */}

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="
              group
              mx-auto
              flex
              items-center
              gap-2
              rounded-xl
              border
              border-gray-200
              bg-gray-50
              px-4
              py-2.5
              text-xs
              font-semibold
              text-gray-500
              transition-all
              duration-200
              hover:border-orange-200
              hover:bg-orange-50
              hover:text-orange-500
              sm:mx-0
            "
          >
            Back to top

            <ArrowUp
              size={14}
              className="transition-transform duration-200 group-hover:-translate-y-0.5"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}