import { Search, X, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  initialValue?: string;
  placeholder?: string;
}

export default function SearchBar({
  onSearch,
  initialValue = "",
  placeholder = "Search recipes, ingredients, cuisines...",
}: SearchBarProps) {
  const [query, setQuery] = useState(initialValue);
  const [isFocused, setIsFocused] = useState(false);

  /* ============================================================
     SYNC INITIAL VALUE
  ============================================================ */

  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  /* ============================================================
     SUBMIT
  ============================================================ */

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      return;
    }

    onSearch(trimmedQuery);
  };

  /* ============================================================
     CLEAR
  ============================================================ */

  const clearSearch = () => {
    setQuery("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`
        group relative mx-auto flex w-full max-w-3xl
        items-center gap-1.5
        rounded-2xl border
        bg-white
        p-1.5
        shadow-lg
        transition-all duration-300
        sm:gap-2 sm:rounded-2xl sm:p-2

        ${
          isFocused
            ? "border-orange-300 shadow-orange-500/10 ring-4 ring-orange-500/[0.08]"
            : "border-gray-200 shadow-gray-900/[0.04] hover:border-orange-200 hover:shadow-xl"
        }
      `}
    >
      {/* ========================================================
          SUBTLE FOCUS GLOW
      ======================================================== */}

      <div
        className={`
          pointer-events-none absolute inset-0 -z-10
          rounded-2xl
          bg-orange-400/10
          blur-2xl
          transition-opacity duration-300
          ${isFocused ? "opacity-100" : "opacity-0"}
        `}
      />

      {/* ========================================================
          INPUT AREA
      ======================================================== */}

      <div className="flex min-w-0 flex-1 items-center">

        {/* Search Icon */}

        <div
          className={`
            ml-1 flex h-10 w-10 shrink-0
            items-center justify-center
            rounded-xl
            transition-all duration-300
            sm:ml-1.5 sm:h-11 sm:w-11

            ${
              isFocused
                ? "bg-orange-500 text-white shadow-md shadow-orange-500/20"
                : "bg-orange-50 text-orange-500"
            }
          `}
        >
          <Search
            size={19}
            strokeWidth={2.3}
            className={`
              transition-transform duration-300
              ${
                isFocused
                  ? "scale-110"
                  : "group-hover:scale-105"
              }
            `}
          />
        </div>

        {/* Input */}

        <div className="min-w-0 flex-1">

          <input
            type="text"
            value={query}
            onChange={(event) =>
              setQuery(event.target.value)
            }
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder}
            aria-label="Search recipes"
            className="
              w-full
              min-w-0
              bg-transparent
              px-3
              py-3
              text-sm
              font-medium
              text-gray-800
              outline-none
              placeholder:text-gray-400
              sm:px-4
              sm:py-3.5
              sm:text-base
            "
          />

        </div>

        {/* ======================================================
            CLEAR BUTTON
        ====================================================== */}

        {query && (
          <button
            type="button"
            onClick={clearSearch}
            aria-label="Clear search"
            className="
              mr-1
              flex h-9 w-9 shrink-0
              items-center justify-center
              rounded-xl
              bg-gray-50
              text-gray-400
              transition-all duration-200
              hover:bg-orange-50
              hover:text-orange-500
              active:scale-90
              sm:mr-1.5
            "
          >
            <X
              size={17}
              strokeWidth={2.4}
            />
          </button>
        )}
      </div>

      {/* ========================================================
          SEARCH BUTTON
      ======================================================== */}

      <button
        type="submit"
        disabled={!query.trim()}
        className="
          group/button
          flex shrink-0
          items-center justify-center
          gap-2
          rounded-xl
          bg-orange-500
          px-4
          py-3
          text-sm
          font-bold
          text-white
          shadow-md
          shadow-orange-500/20
          transition-all duration-200

          hover:-translate-y-0.5
          hover:bg-orange-600
          hover:shadow-lg
          hover:shadow-orange-500/25

          active:translate-y-0
          active:scale-[0.97]

          disabled:cursor-not-allowed
          disabled:bg-orange-100
          disabled:text-orange-300
          disabled:shadow-none

          sm:px-6
          sm:py-3.5
        "
      >
        <Search
          size={17}
          strokeWidth={2.5}
          className="
            transition-transform duration-200
            group-hover/button:scale-110
          "
        />

        <span className="hidden sm:inline">
          Search
        </span>
      </button>

      {/* ========================================================
          DECORATIVE SPARKLE
      ======================================================== */}

      <Sparkles
        size={12}
        className="
          pointer-events-none
          absolute
          -right-1
          -top-1
          text-orange-400
          opacity-0
          transition-opacity duration-300
          group-focus-within:opacity-100
        "
      />
    </form>
  );
}