"use client";

import { useEffect, useState } from "react";
import SwitchButton from "@/components/kokonutui/switch-button";

type Theme = "light" | "dark";

const STORAGE_KEY = "next_anim:theme";

function readInitialTheme(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTheme(readInitialTheme());
  }, []);

  const handleThemeChange = (next: Theme) => {
    setTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
  };

  if (!mounted) {
    return (
      <div className="w-8 h-8 rounded-lg bg-surface-1/50 border border-rule/50" />
    );
  }

  return (
    <div
      data-theme-toggle
      className="relative z-[99999] flex items-center justify-center"
      style={{ viewTransitionName: "theme-toggle" }}
    >
      <SwitchButton
        size="sm"
        showLabel={false}
        theme={theme}
        onThemeChange={handleThemeChange}
        className="h-8 w-8 rounded-lg relative z-[99999]"
      />
    </div>
  );
}
