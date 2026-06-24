import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import FilterGameCardSkeleton from "@/components/FilterGameCardSkeleton";
import FilterPageClient from "./FilterPageClient";

const FilterSuspenseFallback = () => (
  <div className="flex gap-8 items-start animate-fade-in">
    <div className="hidden md:flex flex-col gap-5 w-64 shrink-0">
      <div className="skeleton h-11 w-full rounded-xl" />
      <div className="skeleton h-3 w-20 rounded-full" />
      {[1, 2, 3].map((i) => (
        <div key={i} className="skeleton h-9 w-full rounded-lg" />
      ))}
    </div>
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
);

const FilterPage = () => (
  <div className="flex flex-col min-h-screen">
    <Navbar />
    <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-10">
      <Suspense fallback={<FilterSuspenseFallback />}>
        <FilterPageClient />
      </Suspense>
    </main>
  </div>
);

export default FilterPage;
