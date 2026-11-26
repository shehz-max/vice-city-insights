"use client";

import { useSyncExternalStore } from "react";

/*
 * Theme toggle, Phase 2. Light is the default theme (the owner's
 * locked light decision). The toggle switches to the full dark
 * theme, persists the choice in localStorage under "vci-theme",
 * and when nothing is stored the inline script in the layout
 * follows the OS preference. The button shows the theme you can
 * switch TO, with a text label for screen readers, never an
 * icon alone. 44px tap target, same hairline treatment as the
 * header, no new colours.
 */
export const THEME_STORAGE_KEY = "vci-theme";

function readTheme(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function subscribeTheme(onChange: () => void): () => void {
  window.addEventListener("vci:theme-change", onChange);
  return () => window.removeEventListener("vci:theme-change", onChange);
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "light");

  const toggle = () => {
    const next = theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* Storage unavailable; the theme still switches this session. */
    }
    window.dispatchEvent(new Event("vci:theme-change"));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
      title={theme === "light" ? "Dark theme" : "Light theme"}
      className="flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-line bg-card text-text hover:border-text"
    >
      {theme === "dark" ? (
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="10" cy="10" r="4" />
          <path d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.4 1.4M14.6 14.6L16 16M16 4l-1.4 1.4M5.4 14.6L4 16" />
        </svg>
      ) : (
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M17.5 12.5A7.5 7.5 0 1 1 7.5 2.5a6 6 0 0 0 10 10Z" />
        </svg>
      )}
    </button>
  );
}
