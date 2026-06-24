import { games } from "@/data/games";
import { gamesEn } from "@/data/games.en";
import type { Game } from "@/types/game";
import type { Locale } from "@/types/locale";

export const getLocalizedGames = (locale: Locale): Game[] => {
  if (locale === "th") return [...games];
  return games.map((game) => {
    const t = gamesEn[game.slug];
    return t ? { ...game, ...t } : game;
  });
};
