// Client-safe article metadata: no node:fs here, so client components
// can import it without breaking the build.
export type Faq = { q: string; a: string };

export type ArticleMeta = {
  title: string;
  description: string;
  date: string;
  updated: string;
  category: string;
  slug: string;
  status: "Confirmed" | "Reported" | "Rumour";
  summary: string;
  sources: string[];
  faqs: Faq[];
  related: string[];
  wordCount: number;
};

export const ARTICLE_ROUTES: Record<string, string> = {
  "gta-6-release-date-platforms-price-editions": "/guides/gta-6-release-date-platforms-price-editions",
  "gta-6-pc-release-date": "/rumours/gta-6-pc-release-date",
  "gta-6-mission-list": "/missions/gta-6-mission-list",
  "gta-6-side-missions-strangers-and-freaks": "/side-missions/gta-6-side-missions-strangers-and-freaks",
  "gta-6-map-leonida-regions": "/map/gta-6-map-leonida-regions",
  "gta-6-characters-jason-lucia-full-cast": "/characters/gta-6-characters-jason-lucia-full-cast",
  "gta-6-endings-explained": "/guides/gta-6-endings-explained",
  "gta-6-how-to-make-money": "/guides/gta-6-how-to-make-money",
  "gta-6-cheats-verified-codes": "/guides/gta-6-cheats-verified-codes",
  "gta-6-standard-vs-ultimate-edition": "/guides/gta-6-standard-vs-ultimate-edition",
  "gta-6-vice-city-map-guide": "/map/gta-6-vice-city-map-guide",
  "gta-6-leonida-keys-guide": "/map/gta-6-leonida-keys-guide",
  "gta-6-grassrivers-port-gellhorn-ambrosia-mount-kalaga-guide": "/map/gta-6-grassrivers-port-gellhorn-ambrosia-mount-kalaga-guide",
  "gta-6-story-explained": "/story/gta-6-story-explained",
  "gta-6-voice-actors-full-cast": "/characters/gta-6-voice-actors-full-cast",
  "gta-6-reviews-metacritic-performance-bugs": "/news/gta-6-reviews-metacritic-performance-bugs",
  "gta-6-online-what-we-know": "/rumours/gta-6-online-what-we-know",
  "gta-6-leaks-rumours-real-fake": "/rumours/gta-6-leaks-rumours-real-fake",
  "gta-6-sales-preorders-launch-numbers": "/news/gta-6-sales-preorders-launch-numbers",
  "gta-6-update-1-003-patch-notes": "/news/gta-6-update-1-003-patch-notes",
};

export function articleUrl(slug: string): string {
  return ARTICLE_ROUTES[slug] ?? `/guides/${slug}`;
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** "2026-11-26" -> "26 Nov 2026". Dates are shown human, never ISO. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** Read time at 200 words per minute, minimum 1 minute. */
export function readTimeMinutes(wordCount: number): number {
  return Math.max(1, Math.round(wordCount / 200));
}
