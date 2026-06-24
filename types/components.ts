import type { Game } from "@/types/game";
import type { Locale } from "@/types/locale";

export type GameCardProps = {
  game: Game;
  locale: Locale;
  className?: string;
  style?: React.CSSProperties;
};

export type GameGridProps = {
  games: Game[];
  locale: Locale;
};

export type FilterGameCardProps = {
  game: Game;
  wide?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

export type DualRangeSliderProps = {
  min: number;
  max: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
  step?: number;
  formatValue?: (v: number) => string;
  label: string;
};

export type FilterSidebarProps = {
  query: string;
  onQueryChange: (q: string) => void;
  onClose?: () => void;
};

export type NavProgressState = "idle" | "loading" | "completing";

export type GameDetailsProps = {
  params: Promise<{ slug: string }>;
};
