"use client";

import { useState } from "react";
import Link from "next/link";
import Accordion, { type AccordionItem } from "@/components/Accordion";

export type FaqGroup = { heading: string; items: AccordionItem[] };

/**
 * FAQ list: search field (720px, 48px) filtering the list in place
 * as you type, no page reload. 20 questions under 4 subheadings.
 * Bottom box with one link.
 */
export default function FaqList({ groups }: { groups: FaqGroup[] }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const filtered = groups
    .map((g) => ({
      heading: g.heading,
      items: g.items.filter(
        (item) =>
          !q ||
          `${item.q} ${item.a}`.toLowerCase().includes(q)
      ),
    }))
    .filter((g) => g.items.length > 0);
  const total = filtered.reduce((n, g) => n + g.items.length, 0);

  return (
    <div>
      <label htmlFor="faq-search" className="sr-only">
        Search questions
      </label>
      <input
        id="faq-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search questions"
        className="h-12 w-full rounded-lg border border-line bg-card px-4 text-base text-text placeholder:text-muted focus:border-accent"
      />
      {q && (
        <p className="mt-3 text-[15px] text-muted">
          {total} question{total === 1 ? "" : "s"} matching “{query}”.
        </p>
      )}
      {total === 0 ? (
        <div className="mt-6">
          <p className="text-[17px] text-text">
            No questions match “{query}” yet. Try missions, cheats or map.
          </p>
          <ul className="mt-4 space-y-2">
            <li>
              <Link href="/missions/gta-6-mission-list" className="u-link text-base text-text hover:text-accent">
                GTA 6 mission list: all 91 story missions and chapters
              </Link>
            </li>
            <li>
              <Link href="/guides/gta-6-cheats-verified-codes" className="u-link text-base text-text hover:text-accent">
                GTA 6 cheats: verified codes and how to unlock them
              </Link>
            </li>
            <li>
              <Link href="/map/gta-6-map-leonida-regions" className="u-link text-base text-text hover:text-accent">
                GTA 6 map: Leonida regions, Vice City districts and landmarks
              </Link>
            </li>
          </ul>
        </div>
      ) : (
        filtered.map((g) => (
          <section key={g.heading} aria-labelledby={`faq-${g.heading}`} className="mt-8">
            <h2 id={`faq-${g.heading}`} className="font-display text-[22px] font-bold">{g.heading}</h2>
            <div className="mt-4">
              <Accordion items={g.items} />
            </div>
          </section>
        ))
      )}
      <aside className="mt-8 rounded-lg border border-line bg-card p-6">
        <p className="text-[17px] text-text">
          Still stuck?{" "}
          <Link href="/missions/gta-6-mission-list" className="font-semibold text-accent hover:underline">
            Read the GTA 6 mission list
          </Link>
        </p>
      </aside>
    </div>
  );
}
