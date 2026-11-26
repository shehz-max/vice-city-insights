import type { Metadata } from "next";
import Link from "next/link";
import SearchBox from "@/components/SearchBox";
import ArticleCard from "@/components/ArticleCard";
import { searchArticles } from "@/lib/articles";

/**
 * Search, design system v3. H1 28px, "Results for query". Result
 * count + "Sorted by relevance" in 15px muted. Filter chips in one
 * row above the list (active chip filled text with white text).
 * Results: single column, 720px, centred, 96px rows, hairlines
 * between, title serif 19px, one-line dek, footer meta. No images,
 * no cards. No ad slot. No results gives one sentence plus three
 * text links to the most searched guides.
 */
export const metadata: Metadata = {
  title: "Search GTA 6 guides",
  description: "Search every GTA 6 guide on Vice City Insights — missions, map, characters, money, cheats and more.",
  alternates: { canonical: "/search" },
};

const FILTERS = [
  { label: "All", type: "" },
  { label: "Guides", type: "guides" },
  { label: "News", type: "news" },
  { label: "Cheats", type: "cheats" },
  { label: "Map", type: "map" },
] as const;

type FilterType = (typeof FILTERS)[number]["type"];

function filterByType(
  results: ReturnType<typeof searchArticles>,
  type: FilterType
) {
  if (!type) return results;
  if (type === "guides")
    return results.filter((a) =>
      ["Guides", "Missions", "Side Missions", "Characters"].includes(a.category)
    );
  if (type === "news")
    return results.filter(
      (a) => a.category === "Rumours" || a.slug.includes("release-date")
    );
  if (type === "cheats") return results.filter((a) => a.slug.includes("cheats"));
  if (type === "map") return results.filter((a) => a.category === "Map");
  return results;
}

const MOST_SEARCHED = [
  { href: "/missions/gta-6-mission-list", text: "GTA 6 mission list: all 91 story missions and chapters" },
  { href: "/guides/gta-6-cheats-verified-codes", text: "GTA 6 cheats: verified codes and how to unlock them" },
  { href: "/map/gta-6-map-leonida-regions", text: "GTA 6 map: Leonida regions, Vice City districts and landmarks" },
];

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; type?: string }>;
}) {
  const { q = "", type = "" } = await searchParams;
  const results = filterByType(searchArticles(q), type as FilterType);
  const typeParam = (t: string) =>
    `/search?q=${encodeURIComponent(q)}${t ? `&type=${t}` : ""}`;

  return (
    <div className="mx-auto max-w-[720px] space-y-6">
      <header>
        <h1 className="text-[28px] leading-[1.2]">
          {q ? `Results for ${q}` : "Search the guides"}
        </h1>
      </header>
      <SearchBox defaultValue={q} size="page" />
      {q ? (
        <>
          <p className="text-[15px] text-muted">
            {results.length} guide{results.length === 1 ? "" : "s"} · Sorted by relevance
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter results">
            {FILTERS.map((f) => (
              <Link
                key={f.label}
                href={typeParam(f.type)}
                aria-current={type === f.type || (!type && f.type === "") ? "true" : undefined}
                className="chip"
              >
                {f.label}
              </Link>
            ))}
          </div>
          {results.length > 0 ? (
            <ol className="border-t border-line">
              {results.map((a) => (
                <ArticleCard key={a.slug} article={a} variant="search" />
              ))}
            </ol>
          ) : (
            <div>
              <p className="text-[17px] text-text">
                No guides match “{q}” yet. Try missions, cheats or map.
              </p>
              <ul className="mt-4 space-y-2">
                {MOST_SEARCHED.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="u-link text-base text-text hover:text-accent">
                      {l.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      ) : (
        <p className="text-muted">Type a question or keyword above to search all guides.</p>
      )}
    </div>
  );
}
