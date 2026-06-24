import type { DifficultyLevel } from "@/types/game";

export type GameCategory = "Board Games" | "Card Games" | "Party Games";

export type FilterState = {
  difficulty: DifficultyLevel[];
  playerCount: [number, number];
  duration: [number, number];
  categories: GameCategory[];
};
