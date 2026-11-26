"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS } from "@/lib/nav";
import SearchBox from "@/components/SearchBox";
import ThemeToggle from "@/components/ThemeToggle";

/**
 * Header, design system v4. 48px desktop / 56px mobile, warm canvas,
 * 1px bottom hairline. Wordmark left, nav centre, search field
 * (200px) + ⌘K quick search + About text link + theme toggle
 * right. The row is measured, not guessed: at the 1120px container
 * the row is 1072px, and wordmark 179 + nav 521 (8 links at 20px
 * gaps) + search 200 + About 41 + toggle 44 + 4 x 16px gaps =
 * 1049px, 23px to spare. The Phase 2 theme toggle (+44px) broke
 * the old 240px search / 24px nav gaps, which overflowed the nav
 * 22px into the wordmark; do not widen either without re-measuring.
 * No CTA button, no patch chip, no ad. Mobile: wordmark, search
 * icon, menu icon; the search icon opens the command palette, the
 * menu opens a full-width drop-down, one link per row, 48px,
 * Inter 16px.
 */
export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
  const openPalette = () => {
    window.dispatchEvent(new Event("vci:open-palette"));
  };

  return (
    <header id="top" className="sticky top-0 z-40 border-b border-line bg-background">
      <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6">
        <div className="flex h-14 items-center gap-4 md:h-12">
          <Link href="/" className="shrink-0 no-underline hover:no-underline">
            <span className="font-display text-lg font-bold text-text md:text-xl">
              Vice City Insights
            </span>
          </Link>

          <nav aria-label="Main" className="hidden min-w-0 flex-1 items-center justify-center gap-5 xl:flex">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`u-link whitespace-nowrap text-[15px] leading-none hover:no-underline ${
                  isActive(l.href)
                    ? "font-semibold text-text underline decoration-accent decoration-2 underline-offset-8"
                    : "text-text hover:text-accent"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden min-w-[120px] flex-1 md:block md:max-w-[200px] xl:flex-none">
            <SearchBox />
          </div>
          <Link
            href="/about"
            className="u-link hidden shrink-0 text-[15px] text-text hover:text-accent hover:no-underline md:block"
          >
            About
          </Link>
          <div className="hidden shrink-0 md:block">
            <ThemeToggle />
          </div>

          <div className="ml-auto flex items-center gap-2 xl:hidden">
            <ThemeToggle />
            <button
              type="button"
              aria-label="Open quick search"
              onClick={openPalette}
              className="flex min-h-11 min-w-11 items-center justify-center text-text md:hidden"
            >
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="9" cy="9" r="6" />
                <path d="M13.5 13.5 L17 17" />
              </svg>
            </button>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => {
                setMenuOpen((v) => !v);
              }}
              className="flex min-h-11 min-w-11 items-center justify-center text-text"
            >
              {menuOpen ? (
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 5l10 10M15 5L5 15" />
                </svg>
              ) : (
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 5h14M3 10h14M3 15h14" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav aria-label="Mobile" className="border-t border-line pb-2 xl:hidden">
            {[...NAV_LINKS, { href: "/about", label: "About" }].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-12 items-center border-b border-line text-base last:border-b-0 ${
                  isActive(l.href) ? "font-semibold text-accent" : "text-text"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
