"use client";

import { Search, Users, Zap, Clock, X, Check, LayoutGrid } from "lucide-react";
import { useFilterStore } from "@/stores/filterStore";
import { useT } from "@/hooks/useT";
import { DURATION_BOUNDS, PLAYER_COUNT_BOUNDS } from "@/utils/filterGames";
import type { DifficultyLevel } from "@/types/game";
import type { GameCategory } from "@/types/filter";
import DualRangeSlider from "@/components/DualRangeSlider";
import type { FilterSidebarProps } from "@/types/components";

const DIFFICULTIES: DifficultyLevel[] = ["easy", "medium", "hard"];

const DIFFICULTY_STYLE: Record<DifficultyLevel, string> = {
  easy: "border-tertiary text-tertiary",
  medium: "border-secondary-container text-secondary-container",
  hard: "border-primary-container text-primary-container",
};

const CATEGORIES: GameCategory[] = ["Board Games", "Card Games", "Party Games"];

const FilterSidebar = ({ query, onQueryChange, onClose }: FilterSidebarProps) => {
  const { difficulty, playerCount, duration, categories, toggleDifficulty, toggleCategory, setPlayerCount, setDuration, reset } =
    useFilterStore();
  const { t } = useT();

  const PLAYER_PRESETS: { labelKey: "players12" | "players34" | "players58" | "players9plus"; range: [number, number] }[] = [
    { labelKey: "players12", range: [1, 2] },
    { labelKey: "players34", range: [3, 4] },
    { labelKey: "players58", range: [5, 8] },
    { labelKey: "players9plus", range: [9, 20] },
  ];

  const isPresetActive = (range: [number, number]) =>
    range[0] === playerCount[0] && range[1] === playerCount[1];

  const handlePreset = (range: [number, number]) => {
    if (isPresetActive(range)) {
      setPlayerCount(PLAYER_COUNT_BOUNDS);
    } else {
      setPlayerCount(range);
    }
  };

  const handleReset = () => {
    reset();
    onQueryChange("");
  };

  return (
    <aside className="flex flex-col gap-6 w-full md:w-64 shrink-0">
      {/* Mobile close button */}
      <div className="flex items-center justify-between md:hidden">
        <span className="text-sm font-heading font-semibold text-on-surface">{t("filtersLabel")}</span>
        <button
          onClick={onClose}
          className="p-1 text-outline hover:text-on-surface transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Search */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-mono text-outline/70 tracking-[0.08em]">{t("searchLabel")}</span>
        <div className="flex items-center gap-2 bg-surface-container border border-white/10 rounded-lg px-3 py-2.5">
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={t("searchGamePlaceholder")}
            className="flex-1 bg-transparent text-sm font-body text-on-surface placeholder:text-outline/60 outline-none min-w-0"
          />
          <Search size={14} className="text-outline shrink-0" />
        </div>
      </div>

      {/* Categories */}
      <div className="flex flex-col gap-3">
        <span className="flex items-center gap-1.5 text-xs font-mono font-bold tracking-[0.12em] text-outline uppercase">
          <LayoutGrid size={11} /> CATEGORIES
        </span>
        <div className="flex flex-col gap-2.5">
          {CATEGORIES.map((cat) => {
            const active = categories.includes(cat);
            return (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                className="flex items-center gap-3 text-sm font-body text-left hover:text-on-surface transition-colors"
              >
                <span
                  className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-all ${
                    active
                      ? "border-primary-container bg-primary-container/20"
                      : "border-white/20 bg-transparent"
                  }`}
                >
                  {active && <Check size={10} className="text-primary-container" />}
                </span>
                <span className={active ? "text-on-surface" : "text-on-surface/70"}>{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Players */}
      <div className="flex flex-col gap-3">
        <span className="flex items-center gap-1.5 text-xs font-mono font-bold tracking-[0.12em] text-outline uppercase">
          <Users size={11} /> PLAYERS
        </span>
        <div className="grid grid-cols-2 gap-2">
          {PLAYER_PRESETS.map((preset) => {
            const active = isPresetActive(preset.range);
            return (
              <button
                key={preset.labelKey}
                onClick={() => handlePreset(preset.range)}
                className={`py-2.5 rounded-lg border text-sm font-body transition-all ${
                  active
                    ? "bg-surface-container border-white/25 text-on-surface"
                    : "border-white/10 text-on-surface/50 hover:border-white/20 hover:text-on-surface/80"
                }`}
              >
                {t(preset.labelKey)}
              </button>
            );
          })}
        </div>
      </div>

      {/* Difficulty */}
      <div className="flex flex-col gap-3">
        <span className="flex items-center gap-1.5 text-xs font-mono font-bold tracking-[0.12em] text-outline uppercase">
          <Zap size={11} /> DIFFICULTY
        </span>
        <div className="flex gap-2">
          {DIFFICULTIES.map((d) => {
            const active = difficulty.includes(d);
            return (
              <button
                key={d}
                onClick={() => toggleDifficulty(d)}
                className={`flex-1 py-2 rounded-full border text-xs font-mono font-bold tracking-[0.06em] transition-all ${
                  active
                    ? `${DIFFICULTY_STYLE[d]} bg-white/5`
                    : "border-white/10 text-on-surface/40 hover:border-white/20 hover:text-on-surface/60"
                }`}
              >
                {d.toUpperCase()}
              </button>
            );
          })}
        </div>
      </div>

      {/* Play Time */}
      <div className="flex flex-col gap-3">
        <span className="flex items-center gap-1.5 text-xs font-mono font-bold tracking-[0.12em] text-outline uppercase">
          <Clock size={11} /> PLAY TIME
        </span>
        <DualRangeSlider
          min={DURATION_BOUNDS[0]}
          max={DURATION_BOUNDS[1]}
          step={5}
          value={duration}
          onChange={setDuration}
          label=""
          formatValue={(v) =>
            v >= DURATION_BOUNDS[1] ? "120+" : `${v}m`
          }
        />
      </div>

      {/* Reset */}
      <button
        onClick={handleReset}
        className="w-full py-3.5 rounded-xl bg-primary-container text-white text-sm font-body font-semibold hover:bg-primary-container/85 hover:shadow-[0_0_24px_#bd00ff55] transition-all"
      >
        {t("resetFilters")}
      </button>
    </aside>
  );
};

export default FilterSidebar;
