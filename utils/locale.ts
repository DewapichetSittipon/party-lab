import "server-only";
import { cookies } from "next/headers";
import type { Locale } from "@/types/locale";

export const getLocale = async (): Promise<Locale> => {
  const store = await cookies();
  const val = store.get("party-lab-locale")?.value;
  return val === "en" ? "en" : "th";
};
