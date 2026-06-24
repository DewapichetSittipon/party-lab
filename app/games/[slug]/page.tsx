import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Users, BarChart2, BookOpen, AlertTriangle } from "lucide-react";
import Navbar from "@/components/Navbar";
import RuleList from "@/components/RuleList";
import { getLocale } from "@/utils/locale";
import { getLocalizedGames } from "@/utils/localizedGames";
import { getT } from "@/utils/getT";
import type { DifficultyLevel } from "@/types/game";
import type { GameDetailsProps } from "@/types/components";

const SECTION_LABEL: Record<string, string> = {
  setup: "Game Setup",
  gameplay: "How to Play",
};

const HERO_BG: Record<DifficultyLevel, string> = {
  easy: "from-tertiary/30 via-tertiary/10 to-surface",
  medium: "from-secondary-container/30 via-secondary-container/10 to-surface",
  hard: "from-primary-container/30 via-primary-container/10 to-surface",
};

const DIFF_LABEL: Record<DifficultyLevel, string> = {
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
};

const DIFF_COLOR: Record<DifficultyLevel, string> = {
  easy: "text-tertiary",
  medium: "text-secondary-container",
  hard: "text-primary-container",
};

const GameDetailsPage = async ({ params }: GameDetailsProps) => {
  const { slug } = await params;
  const locale = await getLocale();
  const t = getT(locale);
  const games = getLocalizedGames(locale);
  const game = games.find((g) => g.slug === slug);

  if (!game) notFound();

  const sections = (["setup", "gameplay"] as const).filter((s) => game.sections[s]);

  const expertNote = sections
    .flatMap((s) => game.sections[s]!)
    .flatMap((step) => [step.warning, ...step.subSteps.map((sub) => sub.warning)])
    .find(Boolean) ?? null;

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative w-full h-[40vh] md:h-[55vh] min-h-[280px] md:min-h-[400px] overflow-hidden">
        {game.image ? (
          <Image
            src={game.image}
            alt={game.name}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-br ${HERO_BG[game.difficulty]}`}>
            <span className="absolute inset-0 flex items-center justify-center font-heading font-extrabold text-white/5 select-none text-[20vw]">
              {game.name[0]}
            </span>
          </div>
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-transparent" />

        {/* Vignette edge pulse */}
        <div className="hero-vignette-pulse z-10" />

        {/* Hero content */}
        <div className="absolute inset-0 flex flex-col justify-end z-20">
          <div className="max-w-7xl mx-auto w-full px-6 pb-12">
            {/* Tags */}
            <div className="flex items-center gap-2 mb-4 animate-slide-in-left" style={{ "--stagger": 0 } as React.CSSProperties}>
              {game.tags.slice(0, 1).map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full border border-white/20 text-[11px] font-mono text-on-surface/75 bg-surface/30 backdrop-blur-sm uppercase tracking-[0.12em]"
                >
                  {tag}
                </span>
              ))}
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-secondary-container/40 text-[11px] font-mono text-secondary-container bg-secondary-container/10 backdrop-blur-sm tracking-[0.12em]">
                🔥 TRENDING
              </span>
            </div>

            {/* Title */}
            <h1
              className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-none mb-4 animate-reveal-up"
              style={{ "--stagger": 1, textShadow: "0 0 60px rgba(255,255,255,0.15)" } as React.CSSProperties}
            >
              {game.name}
            </h1>

            {/* Description */}
            <p className="font-body text-base text-white/60 max-w-xl leading-relaxed mb-8 animate-reveal-up" style={{ "--stagger": 2 } as React.CSSProperties}>
              {game.description}
            </p>
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        {/* Back */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-body text-on-surface/40 hover:text-on-surface transition-colors mb-8 group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
          {t("backHome")}
        </Link>

        {/* Stats + Recommended row */}
        <div className="flex flex-col md:flex-row gap-4 mb-10 animate-bounce-spring" style={{ "--stagger": 0 } as React.CSSProperties}>
          {/* Stats */}
          <div className="flex flex-1 rounded-xl border border-white/10 bg-surface-container-low divide-x divide-white/10 overflow-hidden">
            <div className="group/stat flex flex-col items-center gap-1.5 flex-1 py-7 hover:bg-primary-container/5 transition-colors duration-300">
              <Users size={22} className="text-on-surface/30 mb-1 group-hover/stat:text-primary-container group-hover/stat:drop-shadow-[0_0_8px_#bd00ff] transition-all duration-300" />
              <span className="text-[11px] font-mono text-outline uppercase tracking-widest">Players</span>
              <span className="font-heading text-2xl font-bold text-primary-container group-hover/stat:drop-shadow-[0_0_12px_#bd00ff] transition-all duration-300">
                {game.playerCount.min}–{game.playerCount.max}
              </span>
            </div>
            <div className="group/stat flex flex-col items-center gap-1.5 flex-1 py-7 hover:bg-secondary-container/5 transition-colors duration-300">
              <Clock size={22} className="text-on-surface/30 mb-1 group-hover/stat:text-secondary-container group-hover/stat:drop-shadow-[0_0_8px_#00eefc] transition-all duration-300" />
              <span className="text-[11px] font-mono text-outline uppercase tracking-widest">Duration</span>
              <span className="font-heading text-2xl font-bold text-on-surface group-hover/stat:text-secondary-container group-hover/stat:drop-shadow-[0_0_12px_#00eefc] transition-all duration-300">
                {game.duration}m
              </span>
            </div>
            <div className="group/stat flex flex-col items-center gap-1.5 flex-1 py-7 hover:bg-white/3 transition-colors duration-300">
              <BarChart2 size={22} className={`mb-1 ${DIFF_COLOR[game.difficulty]} opacity-60 group-hover/stat:opacity-100 group-hover/stat:drop-shadow-[0_0_8px_currentColor] transition-all duration-300`} />
              <span className="text-[11px] font-mono text-outline uppercase tracking-widest">Difficulty</span>
              <span className={`font-heading text-2xl font-bold ${DIFF_COLOR[game.difficulty]} group-hover/stat:drop-shadow-[0_0_12px_currentColor] transition-all duration-300`}>
                {DIFF_LABEL[game.difficulty]}
              </span>
            </div>
          </div>

          {/* Recommended Lab Setup */}
          <div className="w-full md:w-72 shrink-0 rounded-xl border border-white/10 bg-surface-container-low p-5 flex flex-col gap-4">
            <span className="font-heading font-semibold text-sm text-on-surface">
              Recommended Lab Setup
            </span>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-container/40 to-secondary-container/20 flex items-center justify-center shrink-0 border border-white/10 text-base">
                🎵
              </div>
              <div>
                <p className="text-[11px] font-mono text-outline">Music Playlist</p>
                <p className="text-sm font-body text-on-surface">Party Vibes Mix</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center shrink-0 border border-white/10 text-base">
                ⏱
              </div>
              <div>
                <p className="text-[11px] font-mono text-outline">Companion Tool</p>
                <p className="text-sm font-body text-on-surface">Smart Turn Timer</p>
              </div>
            </div>
          </div>
        </div>

        {/* Content: Rules + Sidebar */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* Left: Rulebook */}
          <div className="flex-1 flex flex-col gap-6 min-w-0">
            <div className="flex items-center gap-2.5">
              <BookOpen size={20} className="text-secondary-container shrink-0" />
              <h2 className="font-heading text-xl font-bold text-secondary-container">
                {t("rulebook")}
              </h2>
            </div>

            {sections.map((sectionKey, i) => (
              <div
                key={sectionKey}
                style={{ "--stagger": i } as React.CSSProperties}
                className="rounded-xl border border-white/10 bg-surface-container-low p-6 animate-flip-in-3d"
              >
                <h3 className="font-heading text-base font-semibold text-on-surface mb-4 pb-3 border-b border-white/8">
                  {SECTION_LABEL[sectionKey]}
                </h3>
                <RuleList steps={game.sections[sectionKey]!} />
              </div>
            ))}
          </div>

          {/* Right: Sidebar */}
          <div className="w-full md:w-72 shrink-0 flex flex-col gap-4">
            {expertNote && (
              <div className="rounded-xl border border-yellow-500/25 bg-yellow-500/5 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle size={15} className="text-yellow-400 shrink-0" />
                  <span className="font-mono text-xs font-bold text-yellow-400 tracking-widest uppercase">
                    Expert Note
                  </span>
                </div>
                <p className="text-sm font-body text-yellow-100/65 leading-relaxed">
                  {expertNote}
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default GameDetailsPage;
