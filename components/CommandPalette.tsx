"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

/*
 * Command palette, design system v4. Opens with Ctrl/Cmd+K or from
 * the header search button. Keyboard navigable, Escape closes,
 * Enter opens the highlighted result. The header dispatches a
 * "vci:open-palette" event; the palette itself owns the open state.
 * Entries are a static index built in the root layout, articles
 * plus sections, no fetch, no extra JavaScript beyond this file.
 */
export type PaletteEntry = {
  title: string;
  href: string;
  label: string;
  status?: string;
};

export default function CommandPalette({ entries }: { entries: PaletteEntry[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const openRef = useRef(false);

  const openPalette = () => {
    setQuery("");
    setActive(0);
    openRef.current = true;
    setOpen(true);
  };
  const closePalette = () => {
    openRef.current = false;
    setOpen(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (openRef.current) closePalette();
        else openPalette();
      } else if (e.key === "Escape") {
        closePalette();
      }
    };
    const onOpen = () => openPalette();
    window.addEventListener("keydown", onKey);
    window.addEventListener("vci:open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("vci:open-palette", onOpen);
    };
  }, []);

  /* Focusing the input is a DOM sync, which is what effects are for. */
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open ]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 8);
    return entries
      .filter((e) => `${e.title} ${e.label} ${e.status ?? ""}`.toLowerCase().includes(q))
      .slice(0, 8);
  }, [query, entries]);

  const go = (href: string) => {
    closePalette();
    router.push(href);
  };

  const onInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = results[active];
      if (target) go(target.href);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Quick search">
      <button
        type="button"
        aria-label="Close quick search"
        onClick={closePalette}
        className="absolute inset-0 h-full w-full cursor-default bg-text/40"
      />
      <div className="relative mx-auto mt-[12vh] w-[min(560px,calc(100%-32px))] overflow-hidden rounded-lg border border-line bg-card">
        <div className="flex items-center gap-3 border-b border-line px-4">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="shrink-0 text-muted">
            <circle cx="9" cy="9" r="6" />
            <path d="M13.5 13.5 L17 17" />
          </svg>
          <label htmlFor="command-palette-input" className="sr-only">
            Search GTA 6 guides
          </label>
          <input
            ref={inputRef}
            id="command-palette-input"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Search guides, missions, map, characters…"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-palette-list"
            aria-activedescendant={results[active] ? `palette-${active}` : undefined}
            className="h-12 min-w-0 flex-1 bg-transparent text-base text-text placeholder:text-muted focus:outline-none"
          />
          <kbd className="hidden shrink-0 rounded border border-line bg-surface px-2 py-1 text-[11px] font-semibold text-muted sm:block">
            Esc
          </kbd>
        </div>
        <ul ref={listRef} id="command-palette-list" role="listbox" className="max-h-[320px] overflow-y-auto py-2">
          {results.length === 0 && (
            <li className="px-4 py-3 text-[15px] text-muted">
              No guides match “{query}”. Try the full search page.
            </li>
          )}
          {results.map((r, i) => (
            <li key={r.href} id={`palette-${i}`} role="option" aria-selected={i === active}>
              <button
                type="button"
                onClick={() => go(r.href)}
                onMouseEnter={() => setActive(i)}
                className={`flex w-full items-baseline justify-between gap-3 px-4 py-3 text-left ${
                  i === active ? "bg-surface" : ""
                }`}
              >
                <span className="min-w-0 text-[15px] font-semibold text-text">{r.title}</span>
                <span className="shrink-0 text-[13px] text-muted">
                  {r.label}
                  {r.status ? ` · ${r.status}` : ""}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="border-t border-line px-4 py-2 text-[13px] text-muted">
          ↑↓ to navigate · Enter to open · Esc to close
        </p>
      </div>
    </div>
  );
}
