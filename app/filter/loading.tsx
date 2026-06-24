import FilterGameCardSkeleton from "@/components/FilterGameCardSkeleton";

const FilterLoading = () => (
  <div className="flex flex-col min-h-screen animate-fade-in">
    {/* Navbar placeholder */}
    <div className="w-full border-b border-white/10 bg-surface/80 h-14 sticky top-0 z-50" />

    <div className="max-w-7xl mx-auto w-full px-6 py-10 flex gap-8 items-start">
      {/* Sidebar skeleton */}
      <div className="hidden md:flex flex-col gap-5 w-64 shrink-0">
        <div className="skeleton h-11 w-full rounded-xl" />
        <div className="skeleton h-3 w-20 rounded-full" />
        <div className="flex flex-col gap-2.5">
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton h-9 w-full rounded-lg" />
          ))}
        </div>
        <div className="skeleton h-3 w-24 rounded-full mt-2" />
        <div className="flex flex-col gap-2.5">
          {[1, 2].map((i) => (
            <div key={i} className="skeleton h-9 w-full rounded-lg" />
          ))}
        </div>
      </div>

      {/* Results skeleton */}
      <div className="flex-1 flex flex-col gap-6 min-w-0">
        <div>
          <div className="skeleton h-8 w-48 rounded mb-2" />
          <div className="skeleton h-4 w-24 rounded" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {[1, 2, 3, 4].map((i) => (
            <FilterGameCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default FilterLoading;
