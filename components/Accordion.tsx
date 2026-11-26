"use client";

import { useState } from "react";
import Link from "next/link";

export type AccordionItem = {
  q: string;
  a: string;
  href?: string;
  hrefLabel?: string;
};

/**
 * Plain text rows with a plus on the right, expanding in place, 200ms.
 * Question in Source Serif 4, 700, 18px. Answer in Inter 17px, max
 * 3 sentences, ending with a text link to the full guide where one
 * exists. Used by hub FAQs, article FAQs and the FAQ page.
 */
export default function Accordion({
  items,
  rowMin = "min-h-16",
}: {
  items: AccordionItem[];
  /** Row height: 64px on the FAQ page, 56px on hubs. */
  rowMin?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className={`flex w-full items-center justify-between gap-4 py-4 text-left ${rowMin}`}
            >
              <span className="font-display text-[18px] font-bold leading-snug text-text">
                {item.q}
              </span>
              <svg
                aria-hidden="true"
                className="accordion-icon text-text"
                data-open={isOpen}
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M10 4v12M4 10h12" />
              </svg>
            </button>
            <div className="accordion-panel" data-open={isOpen}>
              <div>
                <p className="pb-4 text-[17px] leading-relaxed text-text">
                  {item.a}
                  {item.href && (
                    <>
                      {" "}
                      <Link href={item.href} className="font-semibold text-accent hover:underline">
                        {item.hrefLabel ?? "Full guide"}
                        <span aria-hidden="true" className="card-arrow"> →</span>
                      </Link>
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
