"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type { NavProgressState } from "@/types/components";

const NavigationProgress = () => {
  const pathname = usePathname();
  const prevPath = useRef(pathname);
  const [state, setState] = useState<NavProgressState>("idle");
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const startLoading = () => {
      setState("loading");
      setWidth(12);
    };

    const onClickCapture = (e: MouseEvent) => {
      const anchor = (e.target as Element).closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") ?? "";
      if (!href || href.startsWith("http") || href.startsWith("#") || href.startsWith("mailto:")) return;
      const url = new URL(href, window.location.href);
      if (url.pathname === window.location.pathname) return;
      startLoading();
    };

    const originalPush = history.pushState.bind(history);
    history.pushState = function (...args: Parameters<typeof history.pushState>) {
      const raw = args[2];
      if (raw != null) {
        try {
          const newPath = new URL(String(raw), window.location.href).pathname;
          if (newPath !== window.location.pathname) {
            // Defer out of any React internal rendering context (e.g. useInsertionEffect)
            // that Next.js may invoke pushState from during its navigation pipeline.
            setTimeout(startLoading, 0);
          }
        } catch { /* malformed URL — ignore */ }
      }
      return originalPush(...args);
    };

    document.addEventListener("click", onClickCapture, true);
    return () => {
      document.removeEventListener("click", onClickCapture, true);
      history.pushState = originalPush;
    };
  }, []);

  useEffect(() => {
    if (state !== "loading") return;
    const ids = [
      setTimeout(() => setWidth(38), 200),
      setTimeout(() => setWidth(62), 600),
      setTimeout(() => setWidth(80), 1100),
    ];
    return () => ids.forEach(clearTimeout);
  }, [state]);

  useEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;
    if (state !== "loading") return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setState("completing");
    setWidth(100);
    const t = setTimeout(() => {
      setState("idle");
      setWidth(0);
    }, 800);
    return () => clearTimeout(t);
  }, [pathname, state]);

  if (state === "idle") return null;

  return (
    <div
      className="fixed top-0 left-0 z-[200] h-[2px] pointer-events-none"
      style={{
        width: `${width}%`,
        background: "linear-gradient(90deg, #bd00ff, #00eefc)",
        boxShadow: "0 0 10px #bd00ff99, 0 0 24px #bd00ff44",
        transition:
          state === "completing"
            ? "width 0.4s ease-out, opacity 0.35s ease-out 0.45s"
            : "width 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
        opacity: state === "completing" ? 0 : 1,
      }}
    />
  );
};

export default NavigationProgress;
