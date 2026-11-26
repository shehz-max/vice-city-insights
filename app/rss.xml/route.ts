import { getAllArticles, articleUrl, SITE_URL } from "@/lib/articles";

/**
 * RSS feed, all articles, newest updated first. Linked from the
 * root layout via alternates.types and from the footer Site column.
 * Served as application/rss+xml. No ad slot, no tracking.
 */
function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const articles = [...getAllArticles()].sort((a, b) =>
    a.updated < b.updated ? 1 : a.updated > b.updated ? -1 : a.title < b.title ? -1 : 1
  );
  const items = articles
    .map((a) => {
      const link = `${SITE_URL}${articleUrl(a.slug)}`;
      return [
        "  <item>",
        `    <title>${escapeXml(a.title)}</title>`,
        `    <link>${link}</link>`,
        `    <guid>${link}</guid>`,
        `    <pubDate>${new Date(a.date).toUTCString()}</pubDate>`,
        `    <description>${escapeXml(a.description)}</description>`,
        "  </item>",
      ].join("\n");
    })
    .join("\n");
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0">',
    "  <channel>",
    "    <title>Vice City Insights</title>",
    `    <link>${SITE_URL}</link>`,
    "    <description>Fan-made GTA 6 guides: release date, PC news, map, characters, all 91 missions, side missions, endings, money, cheats and editions. Confirmed facts kept separate from rumours.</description>",
    items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
