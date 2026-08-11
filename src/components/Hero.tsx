import { motion } from "framer-motion";
import {
  ArrowDown,
  ChefHat,
  Sparkles,
  Utensils,
} from "lucide-react";

import SearchBar from "./SearchBar";

interface HeroProps {
  onSearch: (query: string) => void;
}

export default function Hero({ onSearch }: HeroProps) {
  const scrollToRecipes = () => {
    document.getElementById("recipes")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section
      className="
        relative
        isolate
        overflow-hidden
        border-b
        border-gray-100
        bg-gradient-to-b
        from-[#fffaf5]
        via-white
        to-white
      "
    >
      {/* ============================================================
          BACKGROUND DECORATIONS
      ============================================================ */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Very subtle orange glow */}

        <div
          className="
            absolute
            -left-32
            -top-32
            h-72
            w-72
            rounded-full
            bg-orange-200/20
            blur-3xl
            sm:h-96
            sm:w-96
          "
        />

        {/* Very subtle amber glow */}

        <div
          className="
            absolute
            -bottom-40
            -right-32
            h-80
            w-80
            rounded-full
            bg-amber-200/15
            blur-3xl
            sm:h-[28rem]
            sm:w-[28rem]
          "
        />

        {/* Small floating decoration */}

        <motion.div
          animate={{
            y: [0, -10, 0],
            opacity: [0.35, 0.6, 0.35],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            right-[12%]
            top-[20%]
            hidden
            h-2.5
            w-2.5
            rounded-full
            bg-orange-300/40
            sm:block
          "
        />

        <motion.div
          animate={{
            y: [0, 8, 0],
            opacity: [0.25, 0.5, 0.25],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            bottom-[24%]
            left-[10%]
            hidden
            h-2
            w-2
            rounded-full
            bg-amber-300/40
            sm:block
          "
        />

        {/* Subtle grid */}

        <div
          className="
            absolute
            inset-0
            opacity-[0.025]
            [background-image:linear-gradient(to_right,#f97316_1px,transparent_1px),linear-gradient(to_bottom,#f97316_1px,transparent_1px)]
            [background-size:40px_40px]
          "
        />
      </div>

      {/* ============================================================
          HERO CONTENT
      ============================================================ */}

      <div
        className="
          relative
          mx-auto
          flex
          min-h-[540px]
          max-w-7xl
          flex-col
          items-center
          justify-center
          px-4
          py-10
          text-center

          sm:min-h-[600px]
          sm:px-6
          sm:py-14

          lg:min-h-[640px]
          lg:px-8
          lg:py-16
        "
      >
        {/* ========================================================
            BADGE
        ======================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 12,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
          }}
          className="
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            border-orange-100
            bg-white/80
            px-3.5
            py-2
            text-xs
            font-semibold
            text-orange-600
            shadow-sm
            shadow-orange-500/5
            backdrop-blur-sm

            sm:px-4
            sm:text-sm
          "
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-50">
            <Sparkles
              size={12}
              className="text-orange-500"
            />
          </span>

          <span>Discover something delicious</span>
        </motion.div>

        {/* ========================================================
            HEADING
        ======================================================== */}

        <motion.h1
          initial={{
            opacity: 0,
            y: 22,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.1,
          }}
          className="
            mt-5
            max-w-4xl
            text-4xl
            font-black
            leading-[1.05]
            tracking-tight
            text-gray-900

            sm:mt-6
            sm:text-5xl

            md:text-6xl

            lg:text-7xl
          "
        >
          Find your next

          <span
            className="
              block
              bg-gradient-to-r
              from-orange-500
              via-orange-500
              to-amber-500
              bg-clip-text
              text-transparent
            "
          >
            favorite recipe.
          </span>
        </motion.h1>

        {/* ========================================================
            DESCRIPTION
        ======================================================== */}

        <motion.p
          initial={{
            opacity: 0,
            y: 18,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.2,
          }}
          className="
            mt-5
            max-w-xl
            px-3
            text-sm
            leading-6
            text-gray-500

            sm:mt-6
            sm:px-0
            sm:text-base
            sm:leading-7
          "
        >
          Explore delicious recipes, discover new
          flavors, and find the perfect meal for
          every occasion.
        </motion.p>

        {/* ========================================================
            SEARCH
        ======================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 18,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.3,
          }}
          className="
            mt-7
            w-full
            max-w-2xl

            sm:mt-9
          "
        >
          <div
            className="
              rounded-2xl
              border
              border-gray-100
              bg-white/90
              p-1.5
              shadow-lg
              shadow-gray-900/[0.04]
              backdrop-blur-sm

              sm:rounded-3xl
              sm:p-2
            "
          >
            <SearchBar
              onSearch={onSearch}
              placeholder="Search chicken, pasta, curry..."
            />
          </div>
        </motion.div>

        {/* ========================================================
            QUICK INFO
        ======================================================== */}

        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.6,
            delay: 0.45,
          }}
          className="
            mt-6
            flex
            flex-wrap
            items-center
            justify-center
            gap-x-5
            gap-y-2
            text-xs
            text-gray-400

            sm:mt-7
            sm:text-sm
          "
        >
          <span className="inline-flex items-center gap-1.5">
            <ChefHat
              size={14}
              className="text-orange-500"
            />

            Delicious recipes
          </span>

          <span className="hidden h-1 w-1 rounded-full bg-gray-300 sm:block" />

          <span className="inline-flex items-center gap-1.5">
            <Utensils
              size={14}
              className="text-orange-500"
            />

            Explore cuisines
          </span>
        </motion.div>

        {/* ========================================================
            EXPLORE BUTTON
        ======================================================== */}

        <motion.button
          type="button"
          onClick={scrollToRecipes}
          initial={{
            opacity: 0,
            y: 12,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
            delay: 0.55,
          }}
          whileHover={{
            y: -2,
          }}
          whileTap={{
            scale: 0.97,
          }}
          className="
            group
            mt-8
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            border-gray-200
            bg-white
            px-5
            py-2.5
            text-xs
            font-semibold
            text-gray-600
            shadow-sm
            transition-all
            duration-200

            hover:border-orange-200
            hover:bg-orange-50
            hover:text-orange-600
            hover:shadow-md

            sm:mt-9
            sm:px-6
            sm:py-3
            sm:text-sm
          "
        >
          <span>Explore recipes</span>

          <ArrowDown
            size={15}
            className="
              transition-transform
              duration-300
              group-hover:translate-y-1
            "
          />
        </motion.button>
      </div>

      {/* ============================================================
          BOTTOM FADE
      ============================================================ */}

      <div
        className="
          pointer-events-none
          absolute
          bottom-0
          left-0
          right-0
          h-12
          bg-gradient-to-t
          from-white
          to-transparent
        "
      />
    </section>
  );
}