import type { DifficultyLevel } from "@/types/game";

type Props = {
  difficulty: DifficultyLevel;
};

const LABEL: Record<DifficultyLevel, string> = {
  easy: "EASY",
  medium: "MEDIUM",
  hard: "HARD",
};

const STYLES: Record<DifficultyLevel, string> = {
  easy: "border-tertiary text-tertiary bg-tertiary/10",
  medium: "border-secondary-container text-secondary-container bg-secondary-container/10",
  hard: "border-primary-container text-primary-container bg-primary-container/10",
};

const DifficultyChip = ({ difficulty }: Props) => (
  <span
    className={`inline-flex items-center px-3 py-1 rounded-full border text-xs font-bold tracking-[0.1em] font-mono ${STYLES[difficulty]}`}
  >
    {LABEL[difficulty]}
  </span>
);

export default DifficultyChip;
