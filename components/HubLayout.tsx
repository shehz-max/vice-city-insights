import type { ReactNode } from "react";
import Link from "next/link";
import Accordion, { type AccordionItem } from "@/components/Accordion";
import { articleUrl, formatDate, type ArticleMeta } from "@/lib/article-routes";

export type StartHere = { href: string; title: string; desc: string };

/**
 * A hub page is a table of contents, not a blog archive.
 * Breadcrumb, H1 (32px), intro (17px, 68ch), fact strip (one row of
 * plain facts, 1px vertical dividers), Start here box, plain link
 * list with counts, FAQ at the bottom. No cards, no images, no bento,
 * no ad slot.
 */
export default function HubLayout({
  title,
  intro,
  articles,
  facts,
  startHere,
  listHeading = "All guides in this section",
  faqs,
  children,
}: {
  title: string;
  intro: string;
  articles: ArticleMeta[];
  facts?: string[];
  startHere?: StartHere[];
  listHeading?: string;
  faqs?: AccordionItem[];
  children?: ReactNode;
}) {
  return (
    <div className="space-y-8">
      <nav aria-label="Breadcrumb" className="text-[13px] text-muted">
        <Link href="/" className="u-link">Home</Link> <span aria-hidden="true">/</span> {title}
      </nav>

      <header>
        <h1 className="text-[32px] leading-[1.2]">{title}</h1>
        <p className="mt-4 max-w-[68ch] text-[17px] leading-relaxed text-text">{intro}</p>
      </header>

      {facts && facts.length > 0 && (
        <dl aria-label="At a glance" className="flex flex-wrap gap-y-2">
          {facts.map((f, i) => (
            <div
              key={f}
              className={`pr-6 text-[15px] text-text ${i > 0 ? "border-l border-line pl-6" : ""} ${i === facts.length - 1 ? "pr-0" : ""}`}
            >
              {f}
            </div>
          ))}
        </dl>
      )}

      {startHere && startHere.length > 0 && (
        <section aria-labelledby="start-here" className="rounded-lg border border-line bg-card p-6">
          <p id="start-here" className="label text-muted">Start here</p>
          <ol className="mt-4 space-y-3">
            {startHere.map((s, i) => (
              <li key={s.href} className="flex items-baseline gap-3">
                <span aria-hidden="true" className="shrink-0 text-[17px] text-muted">{i + 1}.</span>
                <div>
                  <Link href={s.href} className="u-link text-[17px] text-text hover:text-accent">
                    {s.title}
                  </Link>
                  <p className="text-[15px] text-muted">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {children}

      {articles.length > 0 && (
        <section aria-label={listHeading}>
          <h2 className="font-display text-[22px] font-bold">{listHeading}</h2>
          <ol className="mt-6 divide-y divide-line border-y border-line">
            {articles.map((a) => (
              <li key={a.slug} className="py-4">
                <Link href={articleUrl(a.slug)} className="u-link text-base text-text hover:text-accent">
                  {a.title}
                </Link>
                <span className="text-base text-muted"> — {a.description}</span>
                <p className="mt-1 text-[13px] text-muted">
                  Updated {formatDate(a.updated)} · {a.status}
                </p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {faqs && faqs.length > 0 && (
        <section aria-labelledby="hub-faq">
          <h2 id="hub-faq" className="font-display text-[22px] font-bold">Frequently asked questions</h2>
          <div className="mt-6">
            <Accordion items={faqs} rowMin="min-h-14" />
          </div>
        </section>
      )}
    </div>
  );
}
