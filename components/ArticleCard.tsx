import Link from "next/link";
import Image from "next/image";
import Badge from "@/components/Badge";
import {
  articleUrl,
  formatDate,
  readTimeMinutes,
  type ArticleMeta,
} from "@/lib/article-routes";
import { articleImage } from "@/lib/article-images";

export function articleType(article: ArticleMeta): string {
  if (article.category === "Missions" || article.category === "Side Missions") return "Walkthrough";
  if (article.category === "Rumours") return "News";
  return "Guide";
}

/**
 * Card art, Phase 2. A real photograph where one exists, 16 by 9,
 * self hosted, no visible credit rendered on the image.
 * All 26 articles have a photograph (see lib/article-images.ts),
 * so the fallback below is a last resort for a future article
 * added without one: a plain typographic card naming its type,
 * never a generic figure and never a fake photo.
 */
function CardArt({ article }: { article: ArticleMeta }) {
  const image = articleImage(article.slug);
  if (image) {
    return (
      <div className="relative aspect-video">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1120px) 50vw, 357px"
          loading="lazy"
          style={{ objectPosition: image.position ?? "50% 50%" }}
          className="object-cover"
        />
      </div>
    );
  }
  return (
    <div className="flex aspect-video flex-col items-center justify-center bg-surface px-6 py-6 text-center">
      <p aria-hidden="true" className="font-display text-[3rem] font-semibold leading-none text-text">
        {articleType(article)}
      </p>
      <p className="label mt-3 text-muted">
        {article.category}
      </p>
    </div>
  );
}

function TrustRow({ article }: { article: ArticleMeta }) {
  return (
    <p className="text-[13px] leading-normal text-muted">
      Updated {formatDate(article.updated)} · {readTimeMinutes(article.wordCount)} min read
    </p>
  );
}

export default function ArticleCard({
  article,
  variant = "standard",
  index,
}: {
  article: ArticleMeta;
  variant?: "standard" | "list" | "search";
  index?: number;
}) {
  const url = articleUrl(article.slug);

  /* Most searched row, Option 2 (Research Volume 6): rank number,
     56px square thumbnail reusing the article's own cartoon art,
     title (max two lines) with type label and updated date beneath.
     The thumbnail is decorative beside its title, so it carries an
     empty alt. Never a 16 by 9 image, never a dek on a ranked row.
     Mobile: 48px thumb, 64px row. Desktop: 56px thumb, 72px row. */
  if (variant === "list") {
    const image = articleImage(article.slug);
    return (
      <li className="flex min-h-16 items-center gap-2 border-b border-line py-2 last:border-b-0 md:min-h-[72px] md:gap-4">
        {typeof index === "number" && (
          <span aria-hidden="true" className="w-8 shrink-0 font-display text-lg font-bold text-accent">
            {index + 1}
          </span>
        )}
        <Link href={url} className="group flex min-w-0 flex-1 items-center gap-2 md:gap-3">
          {image ? (
            <span className="relative block h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-line md:h-14 md:w-14">
              <Image
                src={image.src}
                alt=""
                fill
                sizes="(max-width: 767px) 48px, 56px"
                loading="lazy"
                style={{ objectPosition: image.position ?? "50% 50%" }}
                className="object-cover"
              />
            </span>
          ) : (
            <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-line bg-surface font-display text-lg font-bold text-text md:h-14 md:w-14">
              {articleType(article).charAt(0)}
            </span>
          )}
          <span className="min-w-0">
            <span className="text-[17px] leading-snug text-text line-clamp-2 group-hover:text-accent">
              {article.title}
            </span>
            <span className="mt-0.5 block text-[13px] text-muted">
              <span className="label">{articleType(article)}</span>
              <span aria-hidden="true"> · </span>
              Updated {formatDate(article.updated)}
            </span>
          </span>
        </Link>
      </li>
    );
  }

  /* Search result row: title, one-line dek, footer meta. No image. */
  if (variant === "search") {
    return (
      <li className="border-b border-line py-6 last:border-b-0">
        <h3 className="font-display text-[19px] font-bold leading-snug">
          <Link href={url} className="text-text hover:text-accent">
            {article.title}
          </Link>
        </h3>
        <p className="mt-1 line-clamp-1 text-[15px] text-muted">{article.description}</p>
        <p className="mt-1 text-[13px] text-muted">
          {articleType(article)} · Updated {formatDate(article.updated)} · Patch 01.002.002
        </p>
      </li>
    );
  }

  /* The one card component: full anatomy, featured and Latest grid only. */
  return (
    <article className="card group flex h-full flex-col">
      <div className="card-art border-b border-line">
        <CardArt article={article} />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="label text-muted">{articleType(article)}</span>
          <Badge status={article.status} />
        </div>
        <h3 className="font-display text-[19px] font-bold leading-[1.3] line-clamp-2">
          <Link href={url} className="text-text hover:text-accent">
            {article.title}
          </Link>
        </h3>
        <p className="line-clamp-1 flex-1 text-[15px] text-muted">{article.description}</p>
        <TrustRow article={article} />
        <Link href={url} className="mt-1 text-sm font-semibold text-text">
          Read guide <span aria-hidden="true" className="card-arrow">→</span>
        </Link>
      </div>
    </article>
  );
}
