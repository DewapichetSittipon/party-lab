"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { ChevronDown, Filter } from "lucide-react";
import { useFilterStore } from "@/stores/filterStore";
import { useLocaleStore } from "@/stores/localeStore";
import { useT } from "@/hooks/useT";
import { filterGames } from "@/utils/filterGames";
import { parseFilterFromUrl, serializeFilterToUrl } from "@/utils/filterUrl";
import { getLocalizedGames } from "@/utils/localizedGames";
import FilterSidebar from "@/components/FilterSidebar";
import FilterGameCard from "@/components/FilterGameCard";

const FilterPageClient = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const store = useFilterStore();
  const { locale } = useLocaleStore();
  const { t } = useT();
  const [query, setQuery] = useState(() => searchParams.get("q") ?? "");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const skipFirstSync = useRef(true);

  const games = getLocalizedGames(locale);

  useEffect(() => {
    store.setFilter(parseFilterFromUrl(searchParams));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (skipFirstSync.current) {
      skipFirstSync.current = false;
      return;
    }
    const params = serializeFilterToUrl({
      difficulty: store.difficulty,
      playerCount: store.playerCount,
      duration: store.duration,
      categories: store.categories,
    });
    if (query.trim()) params.set("q", query.trim());
    const qs = params.toString();
    router.replace(qs ? `/filter?${qs}` : "/filter", { scroll: false });
  }, [store.difficulty, store.playerCount, store.duration, store.categories, query, router]);

  const filtered = filterGames(games, {
    difficulty: store.difficulty,
    playerCount: store.playerCount,
    duration: store.duration,
    categories: store.categories,
  });

  const results = query.trim()
    ? filtered.filter((g) => g.name.toLowerCase().includes(query.toLowerCase()))
    : filtered;

  const isOdd = results.length % 2 === 1;
  const gridGames = isOdd ? results.slice(0, -1) : results;
  const wideGame = isOdd ? results[results.length - 1] : null;

  const resultsKey = [
    store.difficulty.join(","),
    store.playerCount.join(","),
    store.duration.join(","),
    (store.categories ?? []).join(","),
    query,
  ].join("|");

  return (
    <div className="flex gap-8 items-start">
      {/* Mobile backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar panel — drawer on mobile, static on desktop */}
      <div
        className={`fixed top-0 left-0 h-full w-72 z-50 bg-surface overflow-y-auto px-5 py-6 transition-transform duration-300 ease-in-out md:sticky md:top-14 md:h-auto md:max-h-[calc(100vh-56px)] md:overflow-y-auto md:w-auto md:bg-transparent md:p-0 md:translate-x-0 md:z-10 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <FilterSidebar
          query={query}
          onQueryChange={setQuery}
          onClose={() => setIsSidebarOpen(false)}
        />
      </div>

      {/* Results */}
      <div className="flex-1 flex flex-col gap-6 min-w-0">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl md:text-3xl font-bold text-on-surface">
              {t("filterTitle")}
            </h1>
            <p className="text-sm font-body text-on-surface/40 mt-1">
              {t("resultsCount", { n: results.length })}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0 mt-2">
            <button
              className="flex items-center gap-1.5 md:hidden px-3 py-2 rounded-lg border border-white/15 text-sm font-body text-on-surface/70 hover:border-white/30 hover:text-on-surface transition-colors"
              onClick={() => setIsSidebarOpen(true)}
            >
              <Filter size={14} />
              {t("filterButton")}
            </button>
            <div className="flex items-center gap-2">
              <span className="text-sm font-body text-on-surface/50">{t("sortBy")}</span>
              <button className="flex items-center gap-1 text-sm font-body text-primary-container font-medium hover:text-primary transition-colors">
                {t("sortPopular")}
                <ChevronDown size={14} />
              </button>
            </div>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
            <span className="text-4xl">🔬</span>
            <p className="font-heading text-xl text-on-surface/60">{t("noResults")}</p>
            <p className="font-body text-sm text-outline">{t("noResultsHint")}</p>
          </div>
        ) : (
          <div key={resultsKey} className="flex flex-col gap-5">
            {gridGames.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {gridGames.map((game, i) => (
                  <FilterGameCard
                    key={game.slug}
                    game={game}
                    className="animate-bounce-spring"
                    style={{ "--stagger": i } as React.CSSProperties}
                  />
                ))}
              </div>
            )}
            {wideGame && (
              <FilterGameCard
                game={wideGame}
                wide
                className="animate-bounce-spring"
                style={{ "--stagger": gridGames.length } as React.CSSProperties}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterPageClient;
