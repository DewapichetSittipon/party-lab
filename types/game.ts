export type DifficultyLevel = "easy" | "medium" | "hard";

export type SectionType = "setup" | "gameplay";

export type SubStep = {
  text: string;
  note: string;
  warning: string;
};

export type Step = {
  text: string;
  note: string;
  warning: string;
  subSteps: SubStep[];
};

export type Game = {
  slug: string;
  name: string;
  description: string;
  image: string;
  difficulty: DifficultyLevel;
  playerCount: { min: number; max: number };
  duration: number;
  tags: string[];
  minAge: number;
  sections: Partial<Record<SectionType, Step[]>>;
};

export type GameTranslation = {
  name?: string;
  description: string;
  tags: string[];
  sections: Partial<Record<SectionType, Step[]>>;
};
