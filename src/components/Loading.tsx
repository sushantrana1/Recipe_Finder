export default function Loading() {
  const skeletons = Array.from({ length: 8 });

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
      {skeletons.map((_, index) => (
        <div
          key={index}
          className="group overflow-hidden rounded-3xl border border-gray-100/80 bg-white shadow-sm"
        >
          {/* ========================================================
              IMAGE SKELETON
          ======================================================== */}

          <div className="relative h-56 overflow-hidden bg-gray-100 sm:h-60">
            {/* Shimmer */}

            <div
              className="absolute inset-0 animate-[shimmer_1.8s_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent"
              style={{
                animationDelay: `${index * 120}ms`,
              }}
            />

            {/* Image placeholder */}

            <div className="absolute inset-0 bg-gradient-to-br from-gray-100 via-gray-200/70 to-gray-100" />

            {/* Category badge */}

            <div className="absolute left-4 top-4 h-7 w-20 animate-pulse rounded-full bg-white/70" />

            {/* Favorite button */}

            <div className="absolute right-4 top-4 h-10 w-10 animate-pulse rounded-full bg-white/80 shadow-sm" />
          </div>

          {/* ========================================================
              CONTENT
          ======================================================== */}

          <div className="space-y-4 p-5">

            {/* Category */}

            <div className="h-3 w-20 animate-pulse rounded-full bg-gray-200" />

            {/* Title */}

            <div className="space-y-2">
              <div className="h-5 w-full animate-pulse rounded-md bg-gray-200" />

              <div className="h-5 w-3/4 animate-pulse rounded-md bg-gray-200" />
            </div>

            {/* Metadata */}

            <div className="flex items-center justify-between pt-1">

              <div className="h-3.5 w-24 animate-pulse rounded-full bg-gray-100" />

              <div className="h-3.5 w-16 animate-pulse rounded-full bg-gray-100" />
            </div>

            {/* Bottom line */}

            <div className="border-t border-gray-100 pt-4">
              <div className="h-3 w-28 animate-pulse rounded-full bg-gray-100" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}