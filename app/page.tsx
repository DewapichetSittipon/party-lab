import Navbar from "@/components/Navbar";
import GameGrid from "@/components/GameGrid";
import HeroSearch from "@/components/HeroSearch";
import { getLocale } from "@/utils/locale";
import { getLocalizedGames } from "@/utils/localizedGames";
import { getT } from "@/utils/getT";

const HomePage = async () => {
  const locale = await getLocale();
  const games = getLocalizedGames(locale);
  const t = getT(locale);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[65vh] flex flex-col items-center justify-center text-center overflow-hidden px-6 py-16">
        {/* Glow blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="animate-float absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-primary-container/12 blur-3xl" />
          <div className="animate-float-slow absolute top-1/4 right-1/4 w-80 h-80 rounded-full bg-secondary-container/10 blur-3xl" />
          <div className="animate-float-alt absolute bottom-1/4 left-1/2 w-64 h-64 rounded-full bg-tertiary/8 blur-3xl" />
          <div className="animate-glow-drift-slow absolute top-1/2 right-1/5 w-48 h-48 rounded-full bg-primary/6 blur-2xl" />
        </div>

        {/* Scanline sweep */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="scanline-bar" />
        </div>

        <div className="relative flex flex-col items-center gap-5 max-w-2xl mx-auto animate-fade-up">
          <h1
            data-text="Party Lab"
            className="glitch-title font-heading text-6xl md:text-7xl font-extrabold text-primary-container leading-none"
            style={{ textShadow: "0 0 40px #bd00ff88, 0 0 80px #bd00ff44, 0 0 140px #bd00ff22" }}
          >
            Party Lab
          </h1>
          <p className="animate-neon-flicker font-body text-sm md:text-base text-on-surface/55 max-w-sm">
            {t("heroSubtitle")}
          </p>
          <HeroSearch />
        </div>
      </section>

      <GameGrid games={games} locale={locale} />
    </div>
  );
};

export default HomePage;
