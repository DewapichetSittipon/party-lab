"use client";

import Link from "next/link";
import Image from "next/image";
import type { Game } from "@/types/game";
import DifficultyChip from "@/components/DifficultyChip";
import { Users } from "lucide-react";
import { getT } from "@/utils/getT";
import useTilt from "@/hooks/useTilt";
import type { GameCardProps } from "@/types/components";

const NAME_COLOR: Record<Game["difficulty"], string> = {
  easy: "text-tertiary",
  medium: "text-secondary-container",
  hard: "text-primary-container",
};

const GLOW: Record<Game["difficulty"], string> = {
  easy: "hover:shadow-[0_0_48px_#94db0040,0_8px_32px_#94db0020]",
  medium: "hover:shadow-[0_0_48px_#00eefc40,0_8px_32px_#00eefc20]",
  hard: "hover:shadow-[0_0_48px_#bd00ff40,0_8px_32px_#bd00ff20]",
};

const BORDER_GLOW: Record<Game["difficulty"], string> = {
  easy: "hover:border-tertiary/40",
  medium: "hover:border-secondary-container/40",
  hard: "hover:border-primary-container/40",
};

const GameCard = ({ game, locale, className = "", style }: GameCardProps) => {
  const t = getT(locale);
  const { ref, onMouseMove, onMouseLeave } = useTilt(12);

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
        className={`group flex flex-col rounded-xl overflow-hidden bg-surface-container-low border border-white/10 ${BORDER_GLOW[game.difficulty]} ${GLOW[game.difficulty]} transition-all duration-300 h-full`}
      >
        {/* Image area */}
        <div className="relative h-52 overflow-hidden">
          {game.image ? (
            <Image
              src={game.image}
              alt={game.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full bg-surface-container flex items-center justify-center">
              <span className="text-8xl font-heading font-extrabold text-white/8 select-none">
                {game.name[0]}
              </span>
            </div>
          )}

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low via-surface-container-low/30 to-transparent" />

          {/* Neon shimmer on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden pointer-events-none">
            <div className="neon-scan-line" />
          </div>

          {/* Difficulty chip */}
          <div className="absolute top-3 left-3">
            <DifficultyChip difficulty={game.difficulty} />
          </div>

          {/* Player count */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
            <Users size={11} className="text-on-surface/55" />
            <span className="text-[11px] font-mono tracking-[0.07em] text-on-surface/55 uppercase">
              {t("playerCount", { min: game.playerCount.min, max: game.playerCount.max })}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-2 p-5 pb-6">
          <h3
            className={`font-heading font-bold text-xl md:text-2xl ${NAME_COLOR[game.difficulty]} transition-all duration-300 group-hover:drop-shadow-[0_0_14px_currentColor]`}
          >
            {game.name}
          </h3>
          <p className="text-sm font-body text-on-surface/50 line-clamp-2 leading-relaxed">
            {game.description}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default GameCard;
