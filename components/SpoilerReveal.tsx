"use client";

import { useState, type ReactNode } from "react";

/**
 * Tap to Reveal for spoiler content. Expands in place, 200ms, no
 * animation on the surrounding text. Content is inert until revealed.
 * Plain text toggle in accent, no coloured callout box.
 */
export default function SpoilerReveal({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="max-w-[720px] overflow-hidden rounded-lg border border-line bg-surface">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-11 w-full items-center justify-between gap-4 px-6 py-4 text-left"
      >
        <span>
          <span className="label block text-muted">Spoiler warning</span>
          <span className="mt-1 block font-display text-lg font-bold text-text">
            {open ? "Spoilers revealed" : "Tap to reveal — this guide contains ending spoilers"}
          </span>
          <span className="mt-1 block text-sm text-muted">
            Who lives, who dies, and how the final choice branches.
          </span>
        </span>
        <svg
          aria-hidden="true"
          className="spoiler-chevron shrink-0 text-text"
          data-open={open}
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M5 7.5 L10 12.5 L15 7.5" />
        </svg>
      </button>
      <div className="spoiler-body" data-open={open} inert={!open}>
        <div>
          <div className="border-t border-line px-6 pt-6 pb-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
