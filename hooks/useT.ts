"use client";

import { useLocaleStore } from "@/stores/localeStore";
import { th } from "@/locales/th";
import { en } from "@/locales/en";
import type { TranslationKeys } from "@/locales/th";

export const useT = () => {
  const { locale } = useLocaleStore();
  const dict = locale === "en" ? en : th;

  const t = (key: TranslationKeys, params?: Record<string, string | number>): string => {
    let str = dict[key];
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        str = str.replace(`{${k}}`, String(v));
      });
    }
    return str;
  };

  return { locale, t };
};
