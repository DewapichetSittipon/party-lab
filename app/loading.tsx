import GameCardSkeleton from "@/components/GameCardSkeleton";

const HomeLoading = () => (
  <div className="flex flex-col min-h-screen animate-fade-in">
    {/* Navbar placeholder */}
    <div className="w-full border-b border-white/10 bg-surface/80 h-14 sticky top-0 z-50" />

    {/* Hero skeleton */}
    <section className="min-h-[65vh] flex flex-col items-center justify-center px-6 py-16 gap-6">
      <div className="skeleton h-16 w-52 rounded-xl" />
      <div className="skeleton h-4 w-64 rounded-full" />
      <div className="skeleton h-12 w-80 rounded-full" />
      <div className="flex gap-3 mt-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="skeleton h-7 w-28 rounded-full" />
        ))}
      </div>
    </section>

    {/* Grid skeleton */}
    <section className="max-w-7xl mx-auto w-full px-6 pb-24">
      <div className="skeleton h-5 w-40 rounded mb-8" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <GameCardSkeleton key={i} />
        ))}
      </div>
    </section>
  </div>
);

export default HomeLoading;
