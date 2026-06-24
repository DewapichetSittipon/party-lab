"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sun, Moon } from "lucide-react";
import { useLocaleStore } from "@/stores/localeStore";
import { useThemeStore } from "@/stores/themeStore";
import { useT } from "@/hooks/useT";

const Navbar = () => {
  const router = useRouter();
  const { locale, setLocale } = useLocaleStore();
  const { theme, toggleTheme } = useThemeStore();
  const { t } = useT();

  const toggleLocale = () => {
    const next = locale === "th" ? "en" : "th";
    setLocale(next);
    document.cookie = `party-lab-locale=${next};path=/;max-age=31536000`;
    router.refresh();
  };

  return (
    <nav className="w-full border-b border-outline/20 bg-surface/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="font-heading font-extrabold text-on-surface text-lg tracking-tight">
          Party Lab
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="p-2 rounded border border-outline/30 text-on-surface/60 hover:border-outline/60 hover:text-on-surface/90 transition-all"
          >
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <button
            onClick={toggleLocale}
            className="px-4 py-1.5 rounded border border-outline/30 text-xs font-mono text-on-surface/60 hover:border-outline/60 hover:text-on-surface/90 transition-all"
          >
            {t("navbarToggle")}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
