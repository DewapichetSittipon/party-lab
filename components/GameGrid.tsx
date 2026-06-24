"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import GameCard from "@/components/GameCard";
import { getT } from "@/utils/getT";
import type { GameGridProps } from "@/types/components";

const GameGrid = ({ games, locale }: GameGridProps) => {
  const t = getT(locale);
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="games" ref={sectionRef} className="max-w-7xl mx-auto w-full px-6 pb-24">
      {/* Header */}
      <div
        className={`flex items-end justify-between mb-8 transition-all duration-700 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div>
          <div className="flex items-center gap-3 mb-1">
            <div
              className={`h-0.5 bg-primary-container transition-all duration-700 delay-150 ${
                visible ? "w-6" : "w-0"
              }`}
            />
            <h2 className="font-heading text-xl md:text-2xl font-semibold text-on-surface">
              {t("popularGames")}
            </h2>
          </div>
          <p className="text-xs font-body text-on-surface/40">{t("popularSubtitle")}</p>
        </div>
        <Link
          href="/filter"
          className="text-xs font-mono tracking-[0.1em] text-on-surface/50 hover:text-on-surface transition-colors"
        >
          {t("viewAll")}
        </Link>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {games.slice(0, 6).map((game, i) => (
          <GameCard
            key={game.slug}
            game={game}
            locale={locale}
            className={visible ? "animate-card-deal" : "opacity-0"}
            style={{ "--stagger": i } as React.CSSProperties}
          />
        ))}
      </div>
    </section>
  );
};

export default GameGrid;
