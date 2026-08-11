import { useState } from "react";
import {
  ChefHat,
  Heart,
  Home,
  Menu,
  Search,
  X,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import {
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const location = useLocation();

  const navItems = [
    {
      name: "Home",
      path: "/",
      icon: Home,
    },
    {
      name: "Recipes",
      path: "/recipes",
      icon: Search,
    },
    {
      name: "Favorites",
      path: "/favorites",
      icon: Heart,
    },
  ];

  const closeMenu = () => {
    setIsOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const isRecipesPage =
    location.pathname === "/recipes";

  return (
    <header className="sticky top-0 z-50 border-b border-orange-100/70 bg-white/90 shadow-sm backdrop-blur-xl">

      {/* ============================================================
          NAVBAR CONTAINER
      ============================================================ */}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* ==========================================================
            MAIN NAVIGATION
        ========================================================== */}

        <div className="flex h-[66px] items-center justify-between gap-3 sm:h-[72px] sm:gap-5">

          {/* ========================================================
              LOGO
          ======================================================== */}

          <Link
            to="/"
            onClick={closeMenu}
            className="group flex min-w-0 shrink-0 items-center gap-2.5"
          >
            {/* Logo */}

            <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-orange-600 text-white shadow-md shadow-orange-500/20 transition-all duration-300 group-hover:-rotate-3 group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-orange-500/30 sm:h-11 sm:w-11">
              <ChefHat
                size={20}
                strokeWidth={2.3}
                className="sm:h-[23px] sm:w-[23px]"
              />

              {/* Decoration */}

              <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-yellow-400 shadow-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
              </span>
            </div>

            {/* Brand */}

            <div className="min-w-0">
              <h1 className="truncate text-[16px] font-black tracking-tight text-gray-900 sm:text-lg">
                Flavor
                <span className="text-orange-500">
                  Find
                </span>
              </h1>

              <p className="hidden text-[10px] font-medium leading-none text-gray-400 sm:block">
                Discover delicious recipes
              </p>
            </div>
          </Link>

          {/* ========================================================
              DESKTOP NAVIGATION
          ======================================================== */}

          <nav className="hidden items-center gap-1 rounded-2xl border border-gray-100 bg-gray-50/80 p-1 md:flex">
            {navItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `
                    group relative flex items-center gap-2
                    rounded-xl px-4 py-2.5
                    text-sm font-semibold
                    transition-all duration-200
                    ${
                      isActive
                        ? "bg-white text-orange-600 shadow-sm"
                        : "text-gray-500 hover:bg-white hover:text-gray-900"
                    }
                    `
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={17}
                        strokeWidth={
                          isActive ? 2.4 : 2
                        }
                        className={
                          isActive
                            ? "text-orange-500"
                            : "text-gray-400 transition-colors group-hover:text-orange-500"
                        }
                      />

                      <span>{item.name}</span>

                      {/* Active dot */}

                      {isActive && (
                        <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-orange-500" />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* ========================================================
              DESKTOP RIGHT SIDE
          ======================================================== */}

          <div className="hidden items-center gap-3 md:flex">

            {/* Tagline */}

            <div className="hidden items-center gap-1.5 rounded-full border border-orange-100 bg-orange-50/80 px-3 py-2 lg:flex">
              <Sparkles
                size={13}
                className="text-orange-500"
              />

              <span className="text-[11px] font-semibold text-orange-600">
                Cook something amazing
              </span>
            </div>

            {/* CTA */}

            <Link
              to="/recipes"
              onClick={closeMenu}
              className={`
                group flex items-center gap-2
                rounded-xl px-4 py-2.5
                text-sm font-bold text-white
                shadow-md
                transition-all duration-200
                hover:-translate-y-0.5
                hover:shadow-lg
                active:scale-95
                ${
                  isRecipesPage
                    ? "bg-gray-900 shadow-gray-900/20 hover:bg-gray-800"
                    : "bg-orange-500 shadow-orange-500/20 hover:bg-orange-600"
                }
              `}
            >
              <Search
                size={16}
                className="transition-transform duration-200 group-hover:scale-110"
              />

              <span>Find a Recipe</span>
            </Link>
          </div>

          {/* ========================================================
              MOBILE MENU BUTTON
          ======================================================== */}

          <button
            type="button"
            onClick={() =>
              setIsOpen((previous) => !previous)
            }
            aria-label={
              isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isOpen}
            className={`
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-xl border
              transition-all duration-200
              md:hidden
              ${
                isOpen
                  ? "border-orange-200 bg-orange-50 text-orange-500"
                  : "border-gray-200 bg-gray-50 text-gray-700 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-500"
              }
            `}
          >
            {isOpen ? (
              <X size={21} />
            ) : (
              <Menu size={21} />
            )}
          </button>
        </div>

        {/* ==========================================================
            MOBILE MENU
        ========================================================== */}

        <div
          className={`
            overflow-hidden
            transition-all duration-300 ease-out
            md:hidden
            ${
              isOpen
                ? "max-h-[520px] pb-4 opacity-100"
                : "max-h-0 opacity-0"
            }
          `}
        >
          <div className="rounded-2xl border border-gray-100 bg-gray-50/90 p-2 shadow-sm">

            {/* Mobile Navigation */}

            <nav className="flex flex-col gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `
                      flex items-center justify-between
                      rounded-xl px-4 py-3.5
                      text-sm font-semibold
                      transition-all duration-200
                      ${
                        isActive
                          ? "bg-orange-500 text-white shadow-md shadow-orange-500/20"
                          : "text-gray-600 hover:bg-white hover:text-orange-500"
                      }
                      `
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="flex items-center gap-3">
                          <Icon
                            size={18}
                            strokeWidth={
                              isActive ? 2.4 : 2
                            }
                            className={
                              isActive
                                ? "text-white"
                                : "text-gray-400"
                            }
                          />

                          {item.name}
                        </span>

                        {isActive && (
                          <span className="rounded-full bg-white/20 px-2 py-1 text-[9px] font-bold uppercase tracking-wide">
                            Active
                          </span>
                        )}
                      </>
                    )}
                  </NavLink>
                );
              })}

              {/* Mobile CTA */}

              <Link
                to="/recipes"
                onClick={closeMenu}
                className="
                  group
                  mt-1
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-gray-900
                  px-4
                  py-3.5
                  text-sm
                  font-bold
                  text-white
                  shadow-md
                  transition-all
                  duration-200
                  hover:bg-orange-500
                  active:scale-[0.98]
                "
              >
                <Search
                  size={17}
                  className="transition-transform group-hover:scale-110"
                />

                Find a Recipe

                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </nav>

            {/* Mobile tagline */}

            <div className="mt-3 flex items-center justify-center gap-1.5 px-2 py-2">
              <Sparkles
                size={13}
                className="text-orange-500"
              />

              <span className="text-[10px] font-medium text-gray-400">
                Discover something delicious today
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}