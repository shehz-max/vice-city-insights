import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import HeroLayers from "@/components/HeroLayers";
import {
  formatDate,
  readTimeMinutes,
  articleUrl,
} from "@/lib/article-routes";
import { getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/rss.xml" },
  },
};

/**
 * Home, design system v4. Locked order: featured article, Latest
 * (uniform 3-column grid of identical cards), guides grouped by
 * section (plain link lists with counts), Most searched (numbered
 * hairline rows), footer. No bento, no wordmark hero, no counters
 * strip, no live strip, no grain, no gradient, no glow.
 * The featured hero is an AI-generated photorealistic image,
 * no visible credit, never a Rockstar frame. No ad slot is rendered:
 * AdSense is not approved yet. Slot positions live as constants
 * in lib/adsense.ts only.
 */
const MOST_SEARCHED_SLUGS = [
  "gta-6-mission-list",
  "gta-6-cheats-verified-codes",
  "gta-6-map-leonida-regions",
  "gta-6-how-to-make-money",
  "gta-6-endings-explained",
  "gta-6-characters-jason-lucia-full-cast",
  "gta-6-standard-vs-ultimate-edition",
  "gta-6-pc-release-date",
];

const SECTIONS: {
  title: string;
  desc: string;
  links: { href: string; text: string; desc: string }[];
  seeAll: { href: string; text: string };
}[] = [
  {
    title: "Missions",
    desc: "Every story mission, in order.",
    links: [
      { href: "/missions/gta-6-mission-list", text: "All 91 missions", desc: "The full list in story order, with the missable missions marked." },
      { href: "/side-missions/gta-6-side-missions-strangers-and-freaks", text: "Strangers and Freaks, 8 trophy strands", desc: "Optional side missions and stranger encounters, strand by strand." },
      { href: "/guides/gta-6-how-long-to-beat", text: "How long to beat GTA 6", desc: "Story length, 100 percent time, and how the endings change it." },
    ],
    seeAll: { href: "/missions", text: "See all missions guides" },
  },
  {
    title: "Map and locations",
    desc: "All 6 Leonida regions.",
    links: [
      { href: "/map/gta-6-map-leonida-regions", text: "GTA 6 map, all 6 Leonida regions", desc: "Their districts, landmarks, and what each region holds." },
      { href: "/map/gta-6-vice-city-map-guide", text: "Vice City map guide, districts and landmarks", desc: "Named districts, stations, and key landmarks across the city." },
      { href: "/map/gta-6-leonida-keys-guide", text: "Leonida Keys guide", desc: "Bridges, islands, and what to find across the Keys." },
      { href: "/map/gta-6-grassrivers-port-gellhorn-ambrosia-mount-kalaga-guide", text: "Grassrivers, Port Gellhorn, Ambrosia and Mount Kalaga", desc: "Swamps, a faded resort town, farmland, and the mountain north." },
    ],
    seeAll: { href: "/map", text: "See all map guides" },
  },
  {
    title: "Characters and story",
    desc: "Jason, Lucia and the full cast.",
    links: [
      { href: "/characters/gta-6-characters-jason-lucia-full-cast", text: "Jason, Lucia and the full cast, 30+ characters", desc: "Jason and Lucia plus 30 reported characters, with who they are." },
      { href: "/guides/gta-6-endings-explained", text: "Endings explained, 9 documented endings", desc: "How the endings branch, and what decides which one you get." },
      { href: "/story/gta-6-story-explained", text: "Story explained, spoiler-light", desc: "The full story so far, without the big twists spoiled." },
      { href: "/characters/gta-6-voice-actors-full-cast", text: "Voice actors, full cast", desc: "Who voices Jason, Lucia, and the rest of the cast." },
    ],
    seeAll: { href: "/characters", text: "See all characters and story guides" },
  },
  {
    title: "Money and progress",
    desc: "Money, cheats, and 100 percent completion.",
    links: [
      { href: "/guides/gta-6-how-to-make-money", text: "How to make money fast", desc: "The best ways to earn and keep cash, chapter by chapter." },
      { href: "/guides/gta-6-cheats-verified-codes", text: "All 61 cheat codes, the 8 we have verified", desc: "Every reported code, with the 8 verified ones marked clearly." },
      { href: "/guides/gta-6-beginner-guide-first-10-hours", text: "Beginner guide, first 10 hours", desc: "What to do first, what to skip, and what not to waste." },
      { href: "/guides/gta-6-wanted-level-heat-system", text: "Wanted level and Heat system", desc: "Stars, Heat, and how the police hunt you down." },
      { href: "/guides/gta-6-collectibles-guide", text: "Collectibles guide, 480 cards and more", desc: "All 480 cards in 18 sets, plus flamingos, animals, and more." },
      { href: "/checklist", text: "100 percent checklist, 35 tasks", desc: "Every task for 100 percent, ticked off in your browser." },
    ],
    seeAll: { href: "/guides", text: "See all money and progress guides" },
  },
  {
    title: "World and vehicles",
    desc: "Vehicles, weapons, and where to shop and sell.",
    links: [
      { href: "/guides/gta-6-all-vehicles", text: "All vehicles, 557 total", desc: "Street cars, aircraft, boats, and the rarest rides to find." },
      { href: "/guides/gta-6-weapons-guide", text: "Weapons guide, 196 entries and 66 standard issue", desc: "Every weapon entry, with the 66 standard-issue ones listed." },
      { href: "/guides/gta-6-shops-fences-safehouses-guide", text: "Shops, fences and safehouses guide", desc: "Where to buy, where to sell stolen goods, and where to sleep." },
    ],
    seeAll: { href: "/guides", text: "See all vehicles and gear guides" },
  },
  {
    title: "Life in Leonida",
    desc: "Radio, phone apps, gangs, robberies, and secrets.",
    links: [
      { href: "/guides/gta-6-radio-music-guide", text: "Radio and music guide, all 22 stations", desc: "All 22 stations from the start, plus the unlockable 23rd." },
      { href: "/guides/gta-6-phone-apps-guide", text: "Phone apps guide, every app explained", desc: "Every phone app, what it does, and when it unlocks." },
      { href: "/guides/gta-6-gangs-factions-guide", text: "Gangs and factions guide, 9 groups and 39 operations", desc: "Nine groups, 39 illegal operations, and who runs them." },
      { href: "/guides/gta-6-robberies-guide", text: "Robberies guide, every system and payout", desc: "Every robbery system, and the payouts the guides report." },
      { href: "/guides/gta-6-easter-eggs-guide", text: "Easter eggs guide, 46 entries with status", desc: "Forty-six entries, each marked confirmed, reported, or rumour." },
      { href: "/guides/gta-6-trophies-guide", text: "Trophies guide, all 55 by name and grade", desc: "All 55 trophies by name and grade, from Bronze to Platinum." },
    ],
    seeAll: { href: "/guides", text: "See all Leonida life guides" },
  },
  {
    title: "Game info",
    desc: "Release, editions, settings, and patches.",
    links: [
      { href: "/guides/gta-6-release-date-platforms-price-editions", text: "Release date, platforms, price and editions", desc: "Launch date, platforms, price, and which edition to buy." },
      { href: "/guides/gta-6-standard-vs-ultimate-edition", text: "Standard vs Ultimate edition", desc: "What each edition includes, and which one is worth it." },
      { href: "/guides/gta-6-download-size-preload-guide", text: "Download size and preload guide", desc: "How big the download is, and how to preload it." },
      { href: "/guides/gta-6-best-settings-performance-guide", text: "Best settings and performance guide", desc: "Best settings for smooth play on PS5 and Xbox." },
      { href: "/patch-notes", text: "Patch notes, 01.002.002 and earlier", desc: "Every patch so far, with what each one actually changed." },
    ],
    seeAll: { href: "/guides", text: "See all game info guides" },
  },
];

export default function Home() {
  const articles = getAllArticles();
  const bySlug = (slug: string) => articles.find((a) => a.slug === slug);
  const featured = bySlug("gta-6-mission-list");
  /* Latest is date-driven: newest updated first, featured excluded.
     Ties on the updated date fall back to title order, so the list
     is stable and needs no hand edit when a new guide is published. */
  const latest = articles
    .filter((a) => a.slug !== "gta-6-mission-list")
    .sort((a, b) =>
      a.updated < b.updated ? 1 : a.updated > b.updated ? -1 : a.title < b.title ? -1 : 1
    )
    .slice(0, 6);
  const mostSearched = MOST_SEARCHED_SLUGS.map(bySlug).filter(
    (a): a is (typeof articles)[number] => Boolean(a)
  );

  return (
    <div className="space-y-8">
      {/* Featured article: two columns desktop (640px photo + 456px text),
          single column mobile with the photo BELOW the dek. */}
      {featured && (
        <section aria-label="Featured guide" className="blur-fade">
          <div className="grid gap-4 lg:grid-cols-[640px_minmax(0,1fr)] lg:gap-x-6 lg:gap-y-0">
            <div className="order-1 lg:col-start-2 lg:row-start-1">
              <p className="label text-muted">
                Featured guide · Updated {formatDate(featured.updated)}
              </p>
              <h1 className="mt-3">
                <Link href={articleUrl(featured.slug)} className="text-text hover:text-accent">
                  {featured.title}
                </Link>
              </h1>
              <p className="mt-3 line-clamp-3 text-[17px] leading-relaxed text-muted md:line-clamp-2">
                {featured.description}
              </p>
            </div>
            <figure className="order-2 lg:col-start-1 lg:row-start-1 lg:row-span-2">
              <div className="shine-border aspect-video overflow-hidden rounded-lg border border-line bg-surface">
                <Image
                  src="/images/hero-leonida-night.webp"
                  alt="Stylized cartoon illustration, Vice City style: neon-lit Art Deco beachfront street at night, palm trees and classic cars"
                  width={1200}
                  height={675}
                  sizes="(max-width: 640px) 100vw, 640px"
                  priority
                  className="ken-burns h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-2 text-[13px] text-muted">
                A neon-lit Art Deco street at night, drawn as a stylized cartoon in the style of Vice City.
              </figcaption>
            </figure>
            <div className="order-3 lg:col-start-2 lg:row-start-2">
              <p className="text-sm text-muted">
                By Vice City Insights · {readTimeMinutes(featured.wordCount)} min read · Patch 01.002.002
              </p>
              <Link
                href={articleUrl(featured.slug)}
                className="mt-3 inline-block text-[15px] font-semibold text-accent hover:underline"
              >
                Read the mission list <span aria-hidden="true" className="card-arrow">→</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Hero layers: a line-art Leonida skyline band under the
          featured article, four layers drifting at different rates.
          Decoration only, static under reduced motion. */}
      <HeroLayers />

      {/* Stats strip, the hub fact-strip pattern: four plain facts,
          1px dividers, no animation, no counting. Real numbers from
          the knowledge base only, never prices, never fake live data. */}
      <section aria-label="GTA 6 in numbers">
        <p className="label text-muted">Leonida at a glance</p>
        <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-[15px] text-text md:flex md:flex-wrap">
          <div>
            <dt className="sr-only">Story missions</dt>
            <dd>91 story missions</dd>
          </div>
          <div className="md:border-l md:border-line md:pl-6">
            <dt className="sr-only">Vehicles</dt>
            <dd>557 vehicles</dd>
          </div>
          <div className="md:border-l md:border-line md:pl-6">
            <dt className="sr-only">Collectible cards</dt>
            <dd>480 cards in 18 sets</dd>
          </div>
          <div className="md:border-l md:border-line md:pl-6">
            <dt className="sr-only">Map markers</dt>
            <dd>933 map markers</dd>
          </div>
        </dl>
      </section>

      {/* Latest in Leonida: uniform 3-column grid, one card component. */}
      <section aria-labelledby="latest" className="border-t border-line pt-8">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="latest" className="font-display text-[22px] font-bold">Latest in Leonida</h2>
          <Link href="/news" className="shrink-0 text-[15px] font-semibold text-accent hover:underline">
            All news <span aria-hidden="true" className="card-arrow">→</span>
          </Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </section>

      {/* Facts ticker: one slow line of real numbers from the
          knowledge base. No live data, nothing fake, pauses on
          hover, static under reduced motion. */}
      <section aria-label="GTA 6 in numbers" className="facts-ticker">
        <div className="facts-ticker-track">
          <div className="flex">
            {[
              "91 story missions",
              "557 vehicles",
              "480 collectible cards",
              "933 map markers",
              "55 trophies",
              "8 verified cheat codes",
              "6 Leonida regions",
              "30fps target on all consoles",
              "$79.99 Standard edition",
              "19 Nov 2026 launch",
            ].map((fact) => (
              <span key={fact} className="facts-ticker-item">{fact}</span>
            ))}
          </div>
          <div className="flex" aria-hidden="true">
            {[
              "91 story missions",
              "557 vehicles",
              "480 collectible cards",
              "933 map markers",
              "55 trophies",
              "8 verified cheat codes",
              "6 Leonida regions",
              "30fps target on all consoles",
              "$79.99 Standard edition",
              "19 Nov 2026 launch",
            ].map((fact) => (
              <span key={fact} className="facts-ticker-item">{fact}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Guides by section, Option 2 (Research Volume 6): count label
          in each heading, first link as a serif Start here lead with
          its dek and a hairline under it, every link with a short
          descriptor. No tiles, no icons, no images in this section. */}
      <section aria-labelledby="guides-by-section" className="border-t border-line pt-8">
        <h2 id="guides-by-section" className="font-display text-[22px] font-bold">Guides by section</h2>
        <div className="mt-6 space-y-8">
          {SECTIONS.map((s) => {
            const [lead, ...rest] = s.links;
            return (
              <div key={s.title}>
                <h3 className="font-display text-[22px] font-bold">
                  {s.title}{" "}
                  <span className="label text-muted">· {s.links.length} guides</span>
                </h3>
                <p className="mt-1 text-[15px] text-muted">{s.desc}</p>
                {lead && (
                  <div className="mt-4 border-b border-line pb-4">
                    <Link
                      href={lead.href}
                      className="flex min-h-11 items-center font-display text-[19px] font-bold leading-snug text-text hover:text-accent"
                    >
                      {lead.text}
                    </Link>
                    <p className="mt-1 text-[15px] text-muted">{lead.desc}</p>
                  </div>
                )}
                <ul className="mt-2 grid gap-x-6 sm:grid-cols-2">
                  {rest.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="group block min-h-11 py-2">
                        <span className="text-base font-semibold text-text group-hover:text-accent">
                          {l.text}
                        </span>
                        <span className="text-[15px] text-muted"> — {l.desc}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={s.seeAll.href}
                  className="mt-2 inline-block text-[15px] font-semibold text-accent hover:underline"
                >
                  {s.seeAll.text} <span aria-hidden="true" className="card-arrow">→</span>
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Statement divider, Option 2 (Research Volume 6): hairlines
          above and below at full container width, 64px of space
          outside each rule, text centred at 720px, one supporting
          line under the statement. */}
      <section aria-label="About this site" className="mb-8 mt-8 border-y border-line py-12 text-center">
        <p className="label text-muted">Vice City Insights — Leonida</p>
        <p className="mx-auto mt-3 max-w-[720px] font-display text-[28px] font-semibold leading-[1.2] text-text md:text-[40px]">
          Leonida, mapped. Every mission, every secret, every number — in one place.
        </p>
        <p className="mx-auto mt-3 max-w-[720px] text-[15px] text-muted">
          91 missions. 557 vehicles. 480 cards. Every number checked against the game.
        </p>
      </section>

      {/* Most searched, Option 2 (Research Volume 6): one column of
          8 rows, each with a 56px square thumbnail reusing the
          article's own cartoon art, rank number, title, type label
          and updated date. Never a 16 by 9 image, never a dek. */}
      <section aria-labelledby="searched" className="border-t border-line pt-8">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="searched" className="font-display text-[22px] font-bold">Most searched</h2>
          <Link href="/guides" className="shrink-0 text-[15px] font-semibold text-accent hover:underline">
            See all guides <span aria-hidden="true" className="card-arrow">→</span>
          </Link>
        </div>
        <ol className="mt-6 border-t border-line">
          {mostSearched.map((a, i) => (
            <ArticleCard key={a.slug} article={a} variant="list" index={i} />
          ))}
        </ol>
      </section>
    </div>
  );
}
