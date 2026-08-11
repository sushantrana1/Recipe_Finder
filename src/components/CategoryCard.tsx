import {
  ArrowRight,
  Beef,
  CakeSlice,
  CookingPot,
  Fish,
  Leaf,
  Pizza,
} from "lucide-react";

interface CategoryCardProps {
  name: string;
  onClick: (category: string) => void;
}

/* ============================================================
   CATEGORY ICONS
============================================================ */

const icons = {
  Beef,
  Chicken: CookingPot,
  Dessert: CakeSlice,
  Seafood: Fish,
  Vegetarian: Leaf,
  Pasta: Pizza,
};

/* ============================================================
   CATEGORY COLORS
============================================================ */

const colors = {
  Beef: {
    icon: "bg-red-50 text-red-500 group-hover:bg-red-500",
    hover: "hover:border-red-200 hover:shadow-red-500/10",
    dot: "bg-red-400",
    arrow: "text-red-500",
  },

  Chicken: {
    icon: "bg-orange-50 text-orange-500 group-hover:bg-orange-500",
    hover: "hover:border-orange-200 hover:shadow-orange-500/10",
    dot: "bg-orange-400",
    arrow: "text-orange-500",
  },

  Dessert: {
    icon: "bg-pink-50 text-pink-500 group-hover:bg-pink-500",
    hover: "hover:border-pink-200 hover:shadow-pink-500/10",
    dot: "bg-pink-400",
    arrow: "text-pink-500",
  },

  Seafood: {
    icon: "bg-blue-50 text-blue-500 group-hover:bg-blue-500",
    hover: "hover:border-blue-200 hover:shadow-blue-500/10",
    dot: "bg-blue-400",
    arrow: "text-blue-500",
  },

  Vegetarian: {
    icon: "bg-green-50 text-green-500 group-hover:bg-green-500",
    hover: "hover:border-green-200 hover:shadow-green-500/10",
    dot: "bg-green-400",
    arrow: "text-green-500",
  },

  Pasta: {
    icon: "bg-yellow-50 text-yellow-500 group-hover:bg-yellow-500",
    hover: "hover:border-yellow-200 hover:shadow-yellow-500/10",
    dot: "bg-yellow-400",
    arrow: "text-yellow-500",
  },
};

/* ============================================================
   COMPONENT
============================================================ */

export default function CategoryCard({
  name,
  onClick,
}: CategoryCardProps) {
  const Icon =
    icons[name as keyof typeof icons] ?? CookingPot;

  const categoryColor =
    colors[name as keyof typeof colors] ?? {
      icon:
        "bg-orange-50 text-orange-500 group-hover:bg-orange-500",
      hover:
        "hover:border-orange-200 hover:shadow-orange-500/10",
      dot: "bg-orange-400",
      arrow: "text-orange-500",
    };

  return (
    <button
      type="button"
      onClick={() => onClick(name)}
      aria-label={`Explore ${name} recipes`}
      className={`
        group
        relative
        flex
        min-w-[135px]
        flex-1
        shrink-0
        flex-col
        items-center
        justify-center
        overflow-hidden
        rounded-2xl
        border
        border-gray-100
        bg-white/90
        px-4
        py-5
        shadow-sm
        backdrop-blur-sm
        outline-none
        transition-all
        duration-300

        hover:-translate-y-1
        hover:bg-white
        hover:shadow-xl

        ${categoryColor.hover}

        focus-visible:border-orange-300
        focus-visible:ring-4
        focus-visible:ring-orange-500/10

        active:scale-[0.97]

        sm:min-w-[145px]
        sm:rounded-3xl
        sm:px-5
        sm:py-6
      `}
    >
      {/* ========================================================
          BACKGROUND DECORATION
      ======================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          -right-8
          -top-8
          h-24
          w-24
          rounded-full
          bg-orange-50
          opacity-0
          blur-xl
          transition-all
          duration-500
          group-hover:scale-125
          group-hover:opacity-70
        "
      />

      <div
        className={`
          pointer-events-none
          absolute
          -bottom-8
          -left-8
          h-20
          w-20
          rounded-full
          opacity-0
          blur-2xl
          transition-opacity
          duration-500
          group-hover:opacity-20
          ${categoryColor.dot}
        `}
      />

      {/* ========================================================
          TOP DOTS
      ======================================================== */}

      <div className="absolute right-4 top-4 flex gap-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <span
          className={`h-1.5 w-1.5 rounded-full ${categoryColor.dot}`}
        />

        <span className="h-1.5 w-1.5 rounded-full bg-gray-200" />
      </div>

      {/* ========================================================
          ICON
      ======================================================== */}

      <div
        className={`
          relative
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-2xl
          shadow-sm
          transition-all
          duration-300

          group-hover:scale-110
          group-hover:rotate-[-3deg]
          group-hover:text-white
          group-hover:shadow-lg

          ${categoryColor.icon}

          sm:h-16
          sm:w-16
          sm:rounded-2xl
        `}
      >
        <Icon
          size={25}
          strokeWidth={2}
          className="
            transition-transform
            duration-300
            group-hover:scale-110
          "
        />

        {/* Small sparkle */}

        <span
          className={`
            absolute
            -right-1.5
            -top-1.5
            h-3
            w-3
            rounded-full
            opacity-0
            transition-all
            duration-300
            group-hover:scale-100
            group-hover:opacity-100
            ${categoryColor.dot}
          `}
        />
      </div>

      {/* ========================================================
          CATEGORY NAME
      ======================================================== */}

      <div className="relative mt-3 flex items-center gap-1.5 sm:mt-4">
        <span
          className="
            text-xs
            font-extrabold
            tracking-tight
            text-gray-800
            transition-colors
            duration-300
            group-hover:text-gray-900
            sm:text-sm
          "
        >
          {name}
        </span>

        <ArrowRight
          size={13}
          className={`
            opacity-0
            -translate-x-1
            transition-all
            duration-300
            group-hover:translate-x-0
            group-hover:opacity-100
            ${categoryColor.arrow}
          `}
        />
      </div>

      {/* ========================================================
          SUBTEXT
      ======================================================== */}

      <span
        className="
          relative
          mt-1
          text-[9px]
          font-medium
          text-gray-400
          transition-colors
          duration-300
          group-hover:text-gray-500
          sm:text-[10px]
        "
      >
        Explore recipes
      </span>

      {/* ========================================================
          BOTTOM INDICATOR
      ======================================================== */}

      <span
        className={`
          absolute
          bottom-0
          left-1/2
          h-0.5
          w-0
          -translate-x-1/2
          rounded-full
          transition-all
          duration-300
          group-hover:w-12
          ${categoryColor.dot}
        `}
      />
    </button>
  );
}