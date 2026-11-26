import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { ReactNode } from "react";
import Accordion from "@/components/Accordion";
import ArticleImage from "@/components/ArticleImage";
import CheatCodes from "@/components/CheatCodes";
import ShareRow from "@/components/ShareRow";
import SpoilerReveal from "@/components/SpoilerReveal";
import TrailerEmbed from "@/components/TrailerEmbed";
import { articleImage } from "@/lib/article-images";
import {
  formatDate,
  readTimeMinutes,
  getAllArticles,
  getArticle,
  getRelated,
  articleUrl,
  SITE_URL,
  type Article,
} from "@/lib/articles";

const CATEGORY_HUB: Record<string, string> = {
  Guides: "/guides",
  Rumours: "/rumours",
  Missions: "/missions",
  "Side Missions": "/side-missions",
  Map: "/map",
  Characters: "/characters",
  Story: "/story",
  News: "/news",
};

/*
 * Official trailers, Phase 2. Only Rockstar's own YouTube uploads,
 * verified IDs, facade only (nothing loads until the reader taps
 * play). The release-date guide carries both trailers; the story
 * and characters guides carry Trailer 2, the one that introduces
 * Jason and Lucia. No leaked footage, no trailer frames as
 * article images.
 */
const TRAILERS: Record<string, { id: string; title: string; date: string }[]> = {
  "gta-6-release-date-platforms-price-editions": [
    { id: "QdBZY2fkU-0", title: "Grand Theft Auto VI Trailer 1", date: "4 Dec 2023" },
    { id: "VQRLujxTm3c", title: "Grand Theft Auto VI Trailer 2", date: "6 May 2025" },
  ],
  "gta-6-story-explained": [
    { id: "VQRLujxTm3c", title: "Grand Theft Auto VI Trailer 2", date: "6 May 2025" },
  ],
  "gta-6-characters-jason-lucia-full-cast": [
    { id: "VQRLujxTm3c", title: "Grand Theft Auto VI Trailer 2", date: "6 May 2025" },
  ],
};

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllArticles().map((a) => {
    const route = articleUrl(a.slug).split("/").filter(Boolean);
    return { slug: route };
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug[slug.length - 1]);
  if (!article) return {};
  const url = `${SITE_URL}${articleUrl(article.slug)}`;
  /* Per-article social image where one exists; the Ocean Drive
     hero is the fallback, never a Rockstar frame. */
  const image = articleImage(article.slug) ?? {
    src: "/images/hero-leonida-night.webp",
    alt: "Neon-lit Art Deco beachfront street at night, palm trees and classic cars, Vice City style",
  };
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: articleUrl(article.slug) },
    openGraph: {
      title: article.title,
      description: article.description,
      type: "article",
      url,
      images: [
        {
          url: image.src,
          width: 1200,
          height: 675,
          alt: image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      images: [image.src],
    },
  };
}

function JsonLd({ article }: { article: Article }) {
  const url = `${SITE_URL}${articleUrl(article.slug)}`;
  const image = articleImage(article.slug);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.description,
        image: `${SITE_URL}${image?.src ?? "/images/hero-leonida-night.webp"}`,
        datePublished: article.date,
        dateModified: article.updated,
        author: { "@type": "Organization", name: "Vice City Insights", url: SITE_URL },
        publisher: { "@type": "Organization", name: "Vice City Insights" },
        mainEntityOfPage: url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: article.category,
            item: `${SITE_URL}${CATEGORY_HUB[article.category] ?? "/guides"}`,
          },
          { "@type": "ListItem", position: 3, name: article.title, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: article.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function headingText(children: ReactNode): string {
  if (typeof children === "string") return children;
  if (Array.isArray(children)) return children.map(headingText).join("");
  return "";
}

function H2({ children }: { children?: ReactNode }) {
  const text = headingText(children);
  return <h2 id={slugify(text)}>{children}</h2>;
}

function tocHeadings(content: string): { id: string; text: string }[] {
  return [...content.matchAll(/^## (.+)$/gm)].map((m) => ({
    id: slugify(m[1]),
    text: m[1],
  }));
}

function TocLinks({ toc }: { toc: { id: string; text: string }[] }) {
  return (
    <ol className="mt-3 space-y-1">
      {toc.map((h, i) => (
        <li key={h.id}>
          <Link
            href={`#${h.id}`}
            className="u-link flex min-h-10 items-center text-[15px] text-text hover:text-accent"
          >
            {i + 1}. {h.text}
          </Link>
        </li>
      ))}
    </ol>
  );
}

/**
 * Article template, design system v3, in order: breadcrumb, H1, dek,
 * byline (Published + Updated + patch + read time), How this guide
 * was tested, Recent updates, direct answer, TOC (narrow rail at
 * 1280px+, box below that), body, newsletter box, Next up (one link),
 * Further reading (3 links), FAQ, sources. No sidebar, no comments,
 * no floating share buttons. No ad slot is rendered: AdSense is not
 * approved yet; slot positions live in lib/adsense.ts only.
 */
export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug[slug.length - 1]);
  if (!article) notFound();
  const url = `${SITE_URL}${articleUrl(article.slug)}`;
  const related = getRelated(article);
  const hub = CATEGORY_HUB[article.category] ?? "/guides";
  const toc = tocHeadings(article.content);
  const nextUp = related[0];
  const isSpoiler = article.content.trimStart().startsWith("**Spoiler warning:**");
  const mdx = (
    <div className="mdx-content">
      <MDXRemote source={article.content} components={{ h2: H2, CheatCodes }} />
    </div>
  );

  return (
    <div className="xl:grid xl:grid-cols-[220px_minmax(0,720px)] xl:justify-center xl:gap-12">
      {/* TOC rail, 1280px and above only. Jump links only, no ads,
          no related posts, no newsletter, no social buttons. The aside
          is always rendered so the article column stays in place. */}
      <aside className="hidden xl:block">
        {toc.length > 0 && (
          <nav aria-label="On this page" className="sticky top-24">
            <p className="label text-muted">On this page</p>
            <TocLinks toc={toc} />
          </nav>
        )}
      </aside>

      <article className="min-w-0 space-y-6">
        <JsonLd article={article} />
        <nav aria-label="Breadcrumb" className="text-[13px] text-muted">
          <Link href="/" className="u-link">Home</Link> <span aria-hidden="true">/</span>{" "}
          <Link href={hub} className="u-link">{article.category}</Link> <span aria-hidden="true">/</span>{" "}
          <span className="text-text">{article.title}</span>
        </nav>

        <header>
          <h1>{article.title}</h1>
          <p className="mt-3 text-[18px] leading-relaxed text-muted">{article.description}</p>
          <p className="mt-4 text-sm text-muted">
            By <Link href="/about" className="u-link text-text">Vice City Insights</Link>
            {" · "}Published {formatDate(article.date)}
            {" · "}Updated {formatDate(article.updated)}
            {" · "}Patch 01.002.002
            {" · "}{readTimeMinutes(article.wordCount)} min read
          </p>
        </header>

        {/* Article hero, Phase 2: the article's own photograph,
            16 by 9, descriptive caption, no credit rendered. Only
            rendered where a real photo exists for this article. */}
        {articleImage(article.slug) && (
          <ArticleImage image={articleImage(article.slug)!} />
        )}

        {/* How this guide was tested: 1px bordered Surface box, 16px padding. */}
        <aside className="rounded-lg border border-line bg-surface p-4">
          <p className="text-sm text-muted">
            How this guide was tested: checked against launch-week guides and
            Rockstar announcements, verified in patch 01.002.002 (23 November 2026).
            Facts are labelled Confirmed, Reported or Rumour in the text.
          </p>
        </aside>

        {/* Recent updates box, at the top of living articles. */}
        <aside className="rounded-lg border border-line bg-surface p-4">
          <p className="label text-muted">Recent updates</p>
          <ul className="mt-2 space-y-2 text-sm text-muted">
            <li>
              <span className="text-text">26 Nov 2026 — </span>
              Verified against patch 01.002.002 (23 November 2026). No changes to
              this guide since launch.
            </li>
          </ul>
        </aside>

        {/* Direct answer box: Surface, 1px border, 8px radius, 20px padding. */}
        <aside className="rounded-lg border border-line bg-surface p-5">
          <p className="label text-muted">Direct answer</p>
          <p className="mt-2 text-[17px] leading-relaxed text-text">{article.summary}</p>
        </aside>

        {article.status === "Rumour" && (
          <aside className="rounded-lg border border-line bg-surface p-5">
            <p className="font-semibold text-text">Rumour — not confirmed</p>
            <p className="mt-1 text-sm text-muted">
              Everything on this page is unconfirmed or reported by anonymous
              sources. Rockstar has not announced it. Do not treat it as fact.
            </p>
          </aside>
        )}

        {/* On this page box, below 1280px only. */}
        {toc.length > 0 && (
          <nav aria-label="On this page" className="rounded-lg border border-line bg-card p-5 xl:hidden">
            <p className="label text-muted">On this page</p>
            <TocLinks toc={toc} />
          </nav>
        )}

        {/* Official trailers, facade only, on the three pages where
            the video is the story. Nothing loads until tapped. */}
        {(TRAILERS[article.slug] ?? []).length > 0 && (
          <section aria-label="Official trailers" className="space-y-4">
            <p className="label text-muted">Official trailers — Rockstar Games</p>
            {TRAILERS[article.slug].map((t) => (
              <TrailerEmbed key={t.id} videoId={t.id} title={t.title} date={t.date} />
            ))}
          </section>
        )}

        {isSpoiler ? <SpoilerReveal>{mdx}</SpoilerReveal> : mdx}

        {/* Newsletter box, mid-article only, never a pop-up. */}
        <aside className="rounded-lg border border-line bg-surface p-6">
          <p className="label text-muted">Never miss a guide</p>
          <p className="mt-2 text-sm text-muted">
            New GTA 6 guides land here first — patches, PC news, and the next
            mission walkthroughs. Tell us which guide to write next.
          </p>
          <Link href="/contact" className="btn-secondary mt-4">
            Suggest the next guide
          </Link>
        </aside>

        {/* Next up: one link only. */}
        {nextUp && (
          <aside className="rounded-lg border border-line bg-card p-5">
            <p className="label text-muted">Next up</p>
            <Link
              href={articleUrl(nextUp.slug)}
              className="mt-2 block font-display text-[19px] font-bold leading-snug text-text hover:text-accent"
            >
              {nextUp.title}
            </Link>
          </aside>
        )}

        {/* Further reading: 3 text links. */}
        {related.length > 0 && (
          <section aria-labelledby="further">
            <h2 id="further" className="font-display text-[22px] font-bold">Further reading</h2>
            <ul className="mt-4 space-y-2">
              {related.slice(0, 3).map((r) => (
                <li key={r.slug}>
                  <Link href={articleUrl(r.slug)} className="u-link text-base text-text hover:text-accent">
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* FAQ, same pattern as the hub. */}
        {article.faqs.length > 0 && (
          <section aria-labelledby="faq">
            <h2 id="faq" className="font-display text-[22px] font-bold">Frequently asked questions</h2>
            <div className="mt-6">
              <Accordion items={article.faqs} rowMin="min-h-14" />
            </div>
          </section>
        )}

        <section aria-labelledby="sources">
          <h2 id="sources" className="font-display text-[22px] font-bold">Sources</h2>
          <ul className="mt-4 space-y-2 text-[13px] break-all">
            {article.sources.map((s) => (
              <li key={s}>
                <a href={s} target="_blank" rel="noopener noreferrer" className="u-link text-muted hover:text-text">{s}</a>
              </li>
            ))}
          </ul>
        </section>

        {/* Share row, at the end of the article, never floating. */}
        <ShareRow url={url} title={article.title} />
      </article>
    </div>
  );
}
