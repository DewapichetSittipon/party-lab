import type { FilterState, GameCategory } from "@/types/filter";
import type { DifficultyLevel } from "@/types/game";
import { DEFAULT_FILTER, PLAYER_COUNT_BOUNDS, DURATION_BOUNDS } from "@/utils/filterGames";

const VALID_DIFFICULTIES = new Set<DifficultyLevel>(["easy", "medium", "hard"]);

const CAT_KEY: Record<string, GameCategory> = {
  board: "Board Games",
  card: "Card Games",
  party: "Party Games",
};
const CAT_TO_KEY: Record<GameCategory, string> = {
  "Board Games": "board",
  "Card Games": "card",
  "Party Games": "party",
};

const parseRange = (raw: string | null, bounds: [number, number]): [number, number] => {
  if (!raw) return bounds;
  const segments = raw.split("-");
  if (segments.length !== 2 || segments.some((s) => s === "")) return bounds;
  const parts = segments.map(Number);
  if (parts.some(isNaN) || parts[0] > parts[1]) return bounds;
  return [
    Math.max(bounds[0], Math.min(parts[0], bounds[1])),
    Math.max(bounds[0], Math.min(parts[1], bounds[1])),
  ];
};

export const parseFilterFromUrl = (params: URLSearchParams): FilterState => {
  const rawDifficulty = params.get("difficulty");
  const difficulty = rawDifficulty
    ? (rawDifficulty.split(",").filter((d) => VALID_DIFFICULTIES.has(d as DifficultyLevel)) as DifficultyLevel[])
    : [];

  const rawCat = params.get("cat");
  const categories: GameCategory[] = rawCat
    ? (rawCat.split(",").map((k) => CAT_KEY[k]).filter(Boolean) as GameCategory[])
    : [];

  return {
    difficulty,
    playerCount: parseRange(params.get("players"), PLAYER_COUNT_BOUNDS),
    duration: parseRange(params.get("duration"), DURATION_BOUNDS),
    categories,
  };
};

export const serializeFilterToUrl = (filter: FilterState): URLSearchParams => {
  const params = new URLSearchParams();

  if (filter.difficulty.length > 0) params.set("difficulty", filter.difficulty.join(","));

  if (
    filter.playerCount[0] !== DEFAULT_FILTER.playerCount[0] ||
    filter.playerCount[1] !== DEFAULT_FILTER.playerCount[1]
  ) {
    params.set("players", `${filter.playerCount[0]}-${filter.playerCount[1]}`);
  }

  if (
    filter.duration[0] !== DEFAULT_FILTER.duration[0] ||
    filter.duration[1] !== DEFAULT_FILTER.duration[1]
  ) {
    params.set("duration", `${filter.duration[0]}-${filter.duration[1]}`);
  }

  if (filter.categories.length > 0) {
    params.set("cat", filter.categories.map((c) => CAT_TO_KEY[c]).join(","));
  }

  return params;
};
