import { create } from "zustand";
import type { FilterState, GameCategory } from "@/types/filter";
import type { DifficultyLevel } from "@/types/game";
import { DEFAULT_FILTER } from "@/utils/filterGames";

type FilterStore = FilterState & {
  setFilter: (filter: FilterState) => void;
  toggleDifficulty: (d: DifficultyLevel) => void;
  toggleCategory: (c: GameCategory) => void;
  setPlayerCount: (range: [number, number]) => void;
  setDuration: (range: [number, number]) => void;
  reset: () => void;
};

export const useFilterStore = create<FilterStore>((set) => ({
  ...DEFAULT_FILTER,

  setFilter: (filter) => set(filter),

  toggleDifficulty: (d) =>
    set((state) => ({
      difficulty: state.difficulty.includes(d)
        ? state.difficulty.filter((x) => x !== d)
        : [...state.difficulty, d],
    })),

  toggleCategory: (c) =>
    set((state) => ({
      categories: state.categories.includes(c)
        ? state.categories.filter((x) => x !== c)
        : [...state.categories, c],
    })),

  setPlayerCount: (range) => set({ playerCount: range }),

  setDuration: (range) => set({ duration: range }),

  reset: () => set(DEFAULT_FILTER),
}));
