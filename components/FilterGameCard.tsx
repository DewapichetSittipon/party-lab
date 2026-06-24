"use client";

import Link from "next/link";
import Image from "next/image";
import DifficultyChip from "@/components/DifficultyChip";
import { Users, Clock, ChevronRight } from "lucide-react";
import { useT } from "@/hooks/useT";
import useTilt from "@/hooks/useTilt";
import type { FilterGameCardProps } from "@/types/components";

const FilterGameCard = ({ game, wide = false, className = "", style }: FilterGameCardProps) => {
  const { t } = useT();
  const { ref, onMouseMove, onMouseLeave } = useTilt(10);

  if (wide) {
    return (
      <div
        ref={ref}
        className={`will-change-transform ${className}`}
        style={style}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
      >
        <Link
          href={`/games/${game.slug}`}
          className="group flex rounded-xl overflow-hidden bg-surface-container-low border border-white/10 hover:border-primary-container/35 hover:shadow-[0_0_48px_#bd00ff30,0_8px_32px_#bd00ff15] transition-all duration-300"
        >
          {/* Image left */}
          <div className="relative w-2/5 shrink-0 min-h-[220px] overflow-hidden">
            {game.image ? (
              <Image
                src={game.image}
                alt={game.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                sizes="40vw"
              />
            ) : (
              <div className="w-full h-full bg-surface-container flex items-center justify-center">
                <span className="text-7xl font-heading font-extrabold text-white/8 select-none">
                  {game.name[0]}
                </span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-surface-container-low/60" />
            {/* Neon shimmer */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden pointer-events-none">
              <div className="neon-scan-line" />
            </div>
            <div className="absolute top-3 left-3">
              <DifficultyChip difficulty={game.difficulty} />
            </div>
          </div>

          {/* Content right */}
          <div className="flex flex-col gap-3 p-6 flex-1 min-w-0">
            <div className="flex items-center gap-4 text-xs font-mono text-outline">
              <span className="flex items-center gap-1.5">
                <Users size={11} />
                {t("playerCount", { min: game.playerCount.min, max: game.playerCount.max })}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={11} />
                {t("durationCard", { n: game.duration })}
              </span>
            </div>

            <h3 className="font-heading font-bold text-2xl md:text-3xl text-on-surface group-hover:text-primary group-hover:drop-shadow-[0_0_12px_#ecb2ff] transition-all duration-300">
              {game.name}
            </h3>

            <p className="text-sm font-body text-on-surface/50 line-clamp-2 leading-relaxed flex-1">
              {game.description}
            </p>

            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex flex-wrap gap-2">
                {game.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full border border-white/10 text-xs font-mono text-on-surface/50 group-hover:border-white/20 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="flex items-center gap-1.5 text-sm font-body text-on-surface border border-white/20 rounded-full px-4 py-1.5 group-hover:border-primary-container/50 group-hover:text-primary-container group-hover:shadow-[0_0_16px_#bd00ff44] transition-all whitespace-nowrap shrink-0">
                {t("viewDetails")} <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </div>
        </Link>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={`will-change-transform ${className}`}
      style={style}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <Link
        href={`/games/${game.slug}`}
        className="group flex flex-col rounded-xl overflow-hidden bg-surface-container-low border border-white/10 hover:border-primary-container/35 hover:shadow-[0_0_40px_#bd00ff28,0_8px_24px_#bd00ff14] transition-all duration-300 h-full"
      >
        {/* Image */}
        <div className="relative h-52 overflow-hidden">
          {game.image ? (
            <Image
              src={game.image}
              alt={game.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
              sizes="(max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full bg-surface-container flex items-center justify-center">
              <span className="text-7xl font-heading font-extrabold text-white/8 select-none">
                {game.name[0]}
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low/85 via-transparent to-transparent" />

          {/* Neon shimmer */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden pointer-events-none">
            <div className="neon-scan-line" />
          </div>

          {/* Difficulty chip */}
          <div className="absolute top-3 left-3">
            <DifficultyChip difficulty={game.difficulty} />
          </div>

          {/* Meta info */}
          <div className="absolute bottom-3 left-3 flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-[11px] font-mono text-on-surface/60">
              <Users size={11} />
              {t("playerCount", { min: game.playerCount.min, max: game.playerCount.max })}
            </span>
            <span className="flex items-center gap-1.5 text-[11px] font-mono text-on-surface/60">
              <Clock size={11} />
              {t("durationCard", { n: game.duration })}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-2.5 p-5">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-heading font-bold text-xl text-on-surface group-hover:text-primary group-hover:drop-shadow-[0_0_10px_#ecb2ff] transition-all duration-300">
              {game.name}
            </h3>
            <ChevronRight size={16} className="text-outline mt-1 shrink-0 group-hover:text-primary-container group-hover:translate-x-0.5 transition-all" />
          </div>
          <p className="text-sm font-body text-on-surface/50 line-clamp-2 leading-relaxed">
            {game.description}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {game.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full border border-white/10 text-xs font-mono text-on-surface/40 group-hover:border-white/20 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default FilterGameCard;
