import { th } from "@/locales/th";
import { en } from "@/locales/en";
import type { TranslationKeys } from "@/locales/th";
import type { Locale } from "@/types/locale";

export const getT = (locale: Locale) => {
  const dict = locale === "en" ? en : th;
  return (key: TranslationKeys, params?: Record<string, string | number>): string => {
    let str = dict[key];
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        str = str.replace(`{${k}}`, String(v));
      });
    }
    return str;
  };
};
