"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useT } from "@/hooks/useT";

const QUICK_TAGS = ["#Werewolf", "#PokerRules", "#ExplodingKittens"];

const HeroSearch = () => {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const { t } = useT();

  const handleSearch = (q = query) => {
    const trimmed = q.trim();
    router.push(trimmed ? `/filter?q=${encodeURIComponent(trimmed)}` : "/filter");
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-2xl">
      <div className="flex items-center w-full bg-surface-container border border-white/10 rounded-full overflow-hidden">
        <Search size={16} className="ml-5 text-outline shrink-0" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          placeholder={t("searchPlaceholder")}
          className="flex-1 bg-transparent px-4 py-3.5 text-sm font-body text-on-surface placeholder:text-outline/70 outline-none min-w-0"
        />
        <button
          onClick={() => handleSearch()}
          className="bg-primary-container text-white text-xs font-bold font-mono tracking-widest px-6 py-3.5 hover:bg-primary-container/85 hover:shadow-[0_0_20px_#bd00ff66] transition-all shrink-0"
        >
          SEARCH
        </button>
      </div>

      <div className="flex items-center gap-3 flex-wrap justify-center">
        {QUICK_TAGS.map((tag) => (
          <button
            key={tag}
            onClick={() => handleSearch(tag.replace("#", ""))}
            className="px-4 py-1.5 rounded-full border border-white/15 text-xs font-mono text-on-surface/50 hover:border-white/30 hover:text-on-surface/80 transition-all"
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};

export default HeroSearch;
