"use client";

import { useCallback, useState } from "react";
import { createPortal } from "react-dom";

const STORAGE_KEY = "theme";

type ThemeMode = "default" | "calm";

function readThemeFromDom(): ThemeMode {
  if (typeof document === "undefined") {
    return "default";
  }
  return document.documentElement.getAttribute("data-theme") === "calm"
    ? "calm"
    : "default";
}

export function ThemeToggle() {
  const [mode, setMode] = useState<ThemeMode>(() => readThemeFromDom());

  const applyTheme = useCallback((next: ThemeMode) => {
    const value = next === "calm" ? "calm" : "default";
    document.documentElement.setAttribute("data-theme", value);
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* ignore quota / private mode */
    }
    setMode(next);
  }, []);

  const isCalm = mode === "calm";

  const button = (
    <button
      type="button"
      className="seva-theme-toggle"
      onClick={() => applyTheme(isCalm ? "default" : "calm")}
      aria-pressed={isCalm}
      aria-label={isCalm ? "Switch to terminal (Focus) mode" : "Switch to Calm mode"}
    >
      <span className="seva-theme-toggle__icon" aria-hidden>
        {isCalm ? ">" : "🌿"}
      </span>
      <span className="seva-theme-toggle__label">{isCalm ? "Focus" : "Calm"}</span>
    </button>
  );

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(button, document.body);
}
