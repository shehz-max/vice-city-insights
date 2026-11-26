import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

import { articleUrl, ARTICLE_ROUTES, formatDate, readTimeMinutes, type ArticleMeta, type Faq } from "@/lib/article-routes";

export type { ArticleMeta, Faq };
export { articleUrl, ARTICLE_ROUTES, formatDate, readTimeMinutes };

export type Article = ArticleMeta & { content: string; wordCount: number };

const CONTENT_DIR = path.join(process.cwd(), "content", "articles");

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://vicecityinsights.com";

export function getAllArticles(): Article[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
      const { data, content } = matter(raw);
      const meta = data as unknown as ArticleMeta;
      const wordCount = content.split(/\s+/).filter(Boolean).length;
      return { ...meta, content, wordCount };
    })
    .sort((a, b) => (a.title < b.title ? -1 : 1));
}

export function getArticle(slug: string): Article | null {
  const file = path.join(CONTENT_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const meta = data as unknown as ArticleMeta;
  return { ...meta, content, wordCount: content.split(/\s+/).filter(Boolean).length };
}

export function getRelated(article: Article): Article[] {
  return article.related
    .map((slug) => getArticle(slug))
    .filter((a): a is Article => a !== null);
}

/**
 * Search with real relevance ranking, so the "Sorted by relevance"
 * label on the search page is true. Every query word must match
 * somewhere (title, summary, category or body). Score: title 3,
 * summary 2, category 1, body 1 per word. Highest score first,
 * ties fall back to title order.
 */
export function searchArticles(query: string): ArticleMeta[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const words = q.split(/\s+/);
  return getAllArticles()
    .map((a) => {
      const title = a.title.toLowerCase();
      const summary = a.summary.toLowerCase();
      const category = a.category.toLowerCase();
      const content = a.content.toLowerCase();
      let score = 0;
      for (const word of words) {
        const inTitle = title.includes(word);
        const inSummary = summary.includes(word);
        const inCategory = category.includes(word);
        const inContent = content.includes(word);
        if (!inTitle && !inSummary && !inCategory && !inContent) return null;
        if (inTitle) score += 3;
        if (inSummary) score += 2;
        if (inCategory) score += 1;
        if (inContent) score += 1;
      }
      return { article: a as ArticleMeta, score };
    })
    .filter((x): x is { article: ArticleMeta; score: number } => x !== null)
    .sort(
      (x, y) =>
        y.score - x.score || (x.article.title < y.article.title ? -1 : 1)
    )
    .map((x) => x.article);
}
