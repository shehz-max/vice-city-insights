import type { Metadata } from "next";
import HubLayout from "@/components/HubLayout";
import { getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Missions",
  description: "All 91 story missions in order, across 5 chapters.",
  alternates: { canonical: "/missions" },
};

export default function Page() {
  const articles = getAllArticles().filter((a) => ["gta-6-mission-list","gta-6-side-missions-strangers-and-freaks","gta-6-how-long-to-beat"].includes(a.slug));
  const faqs = articles.find((a) => a.slug === "gta-6-mission-list")?.faqs ?? [];
  return (
    <HubLayout
      title="Missions"
      intro="GTA 6 has 91 mandatory story missions in 5 chapters, taking about 60–80 hours. There is no mission replay, no chapter select and no gold medals on story missions at launch — keep manual saves, with 15 save slots. Optional jobs are listed separately."
      articles={articles}
      facts={[
        "91 story missions",
        "5 chapters",
        "60 to 80 hours",
        "Patch 01.002.002",
      ]}
      startHere={[
        { href: "/missions/gta-6-mission-list", title: "All 91 missions in order", desc: "The full mission list, chapter by chapter." },
        { href: "/side-missions/gta-6-side-missions-strangers-and-freaks", title: "Side missions", desc: "Strangers and Freaks, the side missions that count toward 100%." },
      ]}
      listHeading="All mission guides"
      faqs={faqs}
    />
  );
}
