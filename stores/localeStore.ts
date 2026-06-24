"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Locale } from "@/types/locale";

type LocaleStore = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

export const useLocaleStore = create<LocaleStore>()(
  persist(
    (set) => ({
      locale: "th",
      setLocale: (locale) => set({ locale }),
    }),
    {
      name: "party-lab-locale",
      onRehydrateStorage: () => (state) => {
        if (state) {
          document.cookie = `party-lab-locale=${state.locale};path=/;max-age=31536000`;
        }
      },
    }
  )
);
