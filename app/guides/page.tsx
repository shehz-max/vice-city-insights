import type { Metadata } from "next";
import HubLayout from "@/components/HubLayout";
import { getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Guides",
  description: "Money, endings, cheats, editions, weapons, trophies, radio, gangs, robberies, Easter eggs, shops and release info.",
  alternates: { canonical: "/guides" },
};

export default function Page() {
  const articles = getAllArticles().filter((a) => ["gta-6-release-date-platforms-price-editions","gta-6-endings-explained","gta-6-how-to-make-money","gta-6-cheats-verified-codes","gta-6-standard-vs-ultimate-edition","gta-6-download-size-preload-guide","gta-6-how-long-to-beat","gta-6-beginner-guide-first-10-hours","gta-6-best-settings-performance-guide","gta-6-wanted-level-heat-system","gta-6-collectibles-guide","gta-6-all-vehicles","gta-6-weapons-guide","gta-6-trophies-guide","gta-6-radio-music-guide","gta-6-phone-apps-guide","gta-6-gangs-factions-guide","gta-6-robberies-guide","gta-6-easter-eggs-guide","gta-6-shops-fences-safehouses-guide"].includes(a.slug));
  const faqs = articles.find((a) => a.slug === "gta-6-release-date-platforms-price-editions")?.faqs ?? [];
  return (
    <HubLayout
      title="Guides"
      intro="Practical guides for playing GTA 6: how to make money in every chapter, how the endings work, which cheat codes are actually verified, which edition to buy, every weapon and trophy, all 22 radio stations, every phone app, the 9 gangs, every robbery system, all 46 Easter eggs, and where to shop, sell and sleep."
      articles={articles}
      facts={[
        "20 guides",
        "8 of 61 cheats verified",
        "9 endings documented",
        "Last updated 26 Nov 2026",
      ]}
      startHere={[
        { href: "/guides/gta-6-how-to-make-money", title: "How to make money", desc: "Best methods by chapter, from Moses cars to bank vaults." },
        { href: "/guides/gta-6-endings-explained", title: "Endings explained", desc: "The 9 documented endings and how to get the best one." },
      ]}
      listHeading="All guides"
      faqs={faqs}
    />
  );
}
