import Skeleton from "@/components/Skeleton";

const GameLoading = () => (
  <div className="flex flex-col min-h-screen animate-fade-in">
    {/* Navbar placeholder */}
    <div className="w-full border-b border-white/10 bg-surface/80 h-14 sticky top-0 z-50" />

    {/* Hero skeleton */}
    <section className="relative w-full h-[40vh] md:h-[55vh] min-h-[280px] md:min-h-[400px] skeleton" />

    <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
      {/* Back link */}
      <Skeleton className="h-4 w-20 mb-8" />

      {/* Stats row */}
      <div className="flex flex-col md:flex-row gap-4 mb-10">
        <div className="flex flex-1 rounded-xl border border-white/10 bg-surface-container-low divide-x divide-white/10 overflow-hidden">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex flex-col items-center gap-2.5 flex-1 py-7">
              <Skeleton className="h-5 w-5" />
              <Skeleton className="h-3 w-16 rounded-full" />
              <Skeleton className="h-7 w-12" />
            </div>
          ))}
        </div>
        <div className="w-full md:w-72 shrink-0 rounded-xl border border-white/10 bg-surface-container-low p-5 flex flex-col gap-4">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-12 w-full rounded-lg" />
          <Skeleton className="h-12 w-full rounded-lg" />
        </div>
      </div>

      {/* Rules skeleton */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-2.5">
          <Skeleton className="h-5 w-5 rounded" />
          <Skeleton className="h-6 w-28" />
        </div>
        <div className="rounded-xl border border-white/10 bg-surface-container-low p-6 flex flex-col gap-4">
          <Skeleton className="h-4 w-36 mb-2" />
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex gap-4">
              <Skeleton className="h-4 w-6 shrink-0 rounded-full" />
              <Skeleton className={`h-4 rounded ${i % 3 === 0 ? "w-full" : i % 3 === 1 ? "w-3/4" : "w-5/6"}`} />
            </div>
          ))}
        </div>
      </div>
    </main>
  </div>
);

export default GameLoading;
