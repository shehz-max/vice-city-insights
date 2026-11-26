import type { Metadata } from "next";
import Link from "next/link";
import FaqList, { type FaqGroup } from "@/components/FaqList";

export const metadata: Metadata = {
  title: "GTA 6 FAQ — 20 Most Asked Questions",
  description: "Answers to the 20 most asked GTA 6 questions: release date, PC, price, missions, endings, money, cheats and more.",
  alternates: { canonical: "/faq" },
};

/**
 * The same 20 questions as before, grouped under the four design
 * subheadings. Each answer is at most 3 sentences and ends with a
 * text link to the full guide where one exists.
 */
const GROUPS: FaqGroup[] = [
  {
    heading: "Release and platforms",
    items: [
      {
        q: "When did GTA 6 release?",
        a: "GTA 6 released worldwide on Thursday 19 November 2026, at midnight local time in each region.",
        href: "/guides/gta-6-release-date-platforms-price-editions",
        hrefLabel: "Full guide: GTA 6 release date, platforms, price and editions",
      },
      {
        q: "What platforms is GTA 6 on?",
        a: "PlayStation 5, Xbox Series X and Xbox Series S only at launch. There is no PS4 or Xbox One version.",
        href: "/guides/gta-6-release-date-platforms-price-editions",
        hrefLabel: "Full guide: GTA 6 release date, platforms, price and editions",
      },
      {
        q: "How much does GTA 6 cost?",
        a: "Standard Edition is $79.99 and Ultimate Edition is $99.99. The Ultimate Edition is digital-only.",
        href: "/guides/gta-6-standard-vs-ultimate-edition",
        hrefLabel: "Full guide: GTA 6 Standard vs Ultimate edition",
      },
      {
        q: "Is GTA 6 on PS4?",
        a: "No. GTA 6 is only on PS5 and Xbox Series X|S. There is no PS4 version.",
        href: "/guides/gta-6-release-date-platforms-price-editions",
        hrefLabel: "Full guide: GTA 6 release date, platforms, price and editions",
      },
      {
        q: "Is GTA 6 on PC?",
        a: "No PC version has been announced. The most credible report, from GamesBeat in October 2026 citing four anonymous industry sources, points to Q1 2027 — but Rockstar has not commented, so it is still a rumour.",
        href: "/rumours/gta-6-pc-release-date",
        hrefLabel: "Full guide: GTA 6 PC release date",
      },
    ],
  },
  {
    heading: "Missions and story",
    items: [
      {
        q: "How many missions are in GTA 6?",
        a: "There are 91 mandatory story missions across 5 chapters, taking about 60–80 hours. Other counts you see online include optional jobs and heist sub-steps.",
        href: "/missions/gta-6-mission-list",
        hrefLabel: "Full guide: GTA 6 mission list",
      },
      {
        q: "Can you replay missions in GTA 6?",
        a: "No. There is no mission replay or chapter select at launch. Keep manual saves — there are 15 save slots.",
        href: "/missions/gta-6-mission-list",
        hrefLabel: "Full guide: GTA 6 mission list",
      },
      {
        q: "Who are the main characters in GTA 6?",
        a: "Jason Duval and Lucia Caminos, a couple in Leonida. You can switch between them.",
        href: "/characters/gta-6-characters-jason-lucia-full-cast",
        hrefLabel: "Full guide: GTA 6 characters",
      },
      {
        q: "How many endings does GTA 6 have?",
        a: "At least 7 core endings, with 9 documented by PC Gamer. Higher counts count $2m epilogue variants as separate endings. Only one ending lets Jason, Lucia and their son all survive together.",
        href: "/guides/gta-6-endings-explained",
        hrefLabel: "Full guide: GTA 6 endings explained",
      },
      {
        q: "How do you get the best ending in GTA 6?",
        a: "In reported guides: keep a strong relationship (4/4 Hot Together), keep both criminal profiles Professional, save $2,000,000 in the shared BuckMe Family Savings before Protective Custody, shoot Mendez, then choose Swim for It and Exit.",
        href: "/guides/gta-6-endings-explained",
        hrefLabel: "Full guide: GTA 6 endings explained",
      },
      {
        q: "How long does it take to beat GTA 6?",
        a: "About 60–80 hours for the main story. 100% completion takes about 100–120 hours if you are efficient, up to 200 hours relaxed.",
        href: "/missions/gta-6-mission-list",
        hrefLabel: "Full guide: GTA 6 mission list",
      },
    ],
  },
  {
    heading: "Money, cheats and collectibles",
    items: [
      {
        q: "How do you make money fast in GTA 6?",
        a: "It depends on the chapter. In Chapter 3, jewellery stores pay $10,000–$25,000 and small banks $5,000–$45,000. In Chapters 4 and 5, large bank vaults pay $65,000–$205,000 each. Always fence loot — it is worth nothing until a fence takes it.",
        href: "/guides/gta-6-how-to-make-money",
        hrefLabel: "Full guide: GTA 6 how to make money",
      },
      {
        q: "What are GTA 6 cheats and how do you unlock them?",
        a: "There are 61 cheats, but they are locked until you finish the main story, and each needs its own unlock challenge. Only 8 codes are verified by two or more guides so far. Using a cheat disables saving and trophies for that session.",
        href: "/guides/gta-6-cheats-verified-codes",
        hrefLabel: "Full guide: GTA 6 cheats",
      },
      {
        q: "How big is the GTA 6 map?",
        a: "Leonida is about twice the size of GTA 5's map, and Rockstar calls it its largest map by some degree. It has six regions: Vice City, Leonida Keys, Grassrivers, Port Gellhorn, Ambrosia and Mount Kalaga National Park.",
        href: "/map/gta-6-map-leonida-regions",
        hrefLabel: "Full guide: GTA 6 map",
      },
      {
        q: "What are Strangers and Freaks in GTA 6?",
        a: "They are GTA 6's side missions. Eight strands count toward the Strangers and Freaks trophy: Dr. Merle, Freddie, Kirk, Kyle, Alvan, Yago, Papa Audacity and Pilot Pete.",
        href: "/side-missions/gta-6-side-missions-strangers-and-freaks",
        hrefLabel: "Full guide: GTA 6 side missions",
      },
      {
        q: "What is the difference between GTA 6 Standard and Ultimate Edition?",
        a: "Ultimate costs $20 more ($99.99 vs $79.99) and adds 16 bonus items that unlock gradually by chapter — vehicles, weapon variants, shops and outfits. It gives no extra story and no early access.",
        href: "/guides/gta-6-standard-vs-ultimate-edition",
        hrefLabel: "Full guide: GTA 6 Standard vs Ultimate edition",
      },
    ],
  },
  {
    heading: "PC and Online",
    items: [
      {
        q: "Does GTA 6 have online multiplayer?",
        a: "No, not at launch. GTA 6 is a single-player experience. The current GTA Online (GTA 5) keeps running.",
      },
      {
        q: "Is GTA 6 60fps?",
        a: "No. GTA 6 targets 30fps on every console, including PS5 Pro. There is no 60fps mode.",
      },
      {
        q: "How big is the GTA 6 download?",
        a: "Up to 212 GB. Preload began on 10 November 2026.",
        href: "/guides/gta-6-release-date-platforms-price-editions",
        hrefLabel: "Full guide: GTA 6 release date, platforms, price and editions",
      },
      {
        q: "Is there a GTA 6 PC download?",
        a: "No. Every GTA 6 PC download, demo or beta is fake, and some carry malware. Do not download them.",
        href: "/rumours/gta-6-pc-release-date",
        hrefLabel: "Full guide: GTA 6 PC release date",
      },
    ],
  },
];

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: GROUPS.flatMap((g) =>
      g.items.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      }))
    ),
  };
  return (
    <div className="mx-auto max-w-[720px] space-y-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/">Home</Link> <span aria-hidden="true">›</span> FAQ
      </nav>
      <header>
        <h1 className="text-[32px] leading-[1.2]">GTA 6 questions, answered</h1>
        <p className="mt-3 text-[17px] text-text">
          The questions people actually search for, with the shortest honest
          answer first. Every answer states whether it is confirmed, reported,
          or a rumour.
        </p>
      </header>
      <FaqList groups={GROUPS} />
    </div>
  );
}
