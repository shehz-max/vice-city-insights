"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

/**
 * Site search. Header variant: 36px high, 1px border, radius 6px,
 * placeholder "Search GTA 6 guides", submit on Enter, no button.
 * Page variant: 48px high, full width, with an accent submit button.
 */
export default function SearchBox({
  defaultValue = "",
  size = "header",
}: {
  defaultValue?: string;
  size?: "header" | "page";
}) {
  const [value, setValue] = useState(defaultValue);
  const router = useRouter();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) router.push(`/search?q=${encodeURIComponent(value.trim())}`);
  };

  if (size === "page") {
    return (
      <form role="search" onSubmit={submit} className="flex gap-2">
        <label htmlFor="site-search" className="sr-only">
          Search GTA 6 guides
        </label>
        <input
          id="site-search"
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search GTA 6 guides"
          className="h-12 min-w-0 flex-1 rounded-lg border border-line bg-card px-4 text-base text-text placeholder:text-muted focus:border-accent"
        />
        <button type="submit" className="btn-primary shrink-0">
          Search
        </button>
      </form>
    );
  }

  return (
    <form role="search" onSubmit={submit} className="relative">
      <label htmlFor="site-search-header" className="sr-only">
        Search GTA 6 guides
      </label>
      <input
        id="site-search-header"
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search GTA 6 guides"
        className="h-9 w-full rounded-md border border-line bg-card px-3 pr-10 text-[15px] text-text placeholder:text-muted focus:border-accent"
      />
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event("vci:open-palette"))}
        aria-label="Open quick search (Control K)"
        className="absolute right-1 top-1/2 flex h-7 -translate-y-1/2 items-center rounded border border-line bg-surface px-1.5 text-[11px] font-semibold text-muted"
      >
        ⌘K
      </button>
    </form>
  );
}
