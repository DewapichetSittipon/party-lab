"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/stores/themeStore";

const ThemeProvider = () => {
  const { theme } = useThemeStore();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return null;
};

export default ThemeProvider;
