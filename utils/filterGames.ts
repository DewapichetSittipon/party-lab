import type { Game } from "@/types/game";
import type { FilterState, GameCategory } from "@/types/filter";

export const PLAYER_COUNT_BOUNDS: [number, number] = [2, 20];
export const DURATION_BOUNDS: [number, number] = [5, 120];

export const DEFAULT_FILTER: FilterState = {
  difficulty: [],
  playerCount: PLAYER_COUNT_BOUNDS,
  duration: DURATION_BOUNDS,
  categories: [],
};

export const getGameCategories = (game: Game): GameCategory[] => {
  const isCard = game.tags.some((t) => t === "ไพ่" || t === "ไพ่ไทย" || t === "Cards" || t === "Thai Cards");
  const isBoard = game.tags.some((t) => t === "บอร์ดเกม" || t === "Board Game");
  if (isBoard) return ["Board Games"];
  if (isCard) return ["Card Games"];
  return ["Party Games"];
};

const overlaps = (
  game: { min: number; max: number },
  filter: [number, number]
): boolean => game.min <= filter[1] && game.max >= filter[0];

export const filterGames = (games: Game[], filter: FilterState): Game[] =>
  games.filter((game) => {
    if (filter.difficulty.length > 0 && !filter.difficulty.includes(game.difficulty)) return false;
    if (!overlaps(game.playerCount, filter.playerCount)) return false;
    if (!overlaps({ min: game.duration, max: game.duration }, filter.duration)) return false;
    if (filter.categories.length > 0) {
      const gameCats = getGameCategories(game);
      if (!filter.categories.some((c) => gameCats.includes(c))) return false;
    }
    return true;
  });
