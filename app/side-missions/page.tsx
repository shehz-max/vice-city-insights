import type { Metadata } from "next";
import HubLayout from "@/components/HubLayout";
import { getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Side Missions",
  description: "Strangers and Freaks, optional jobs, robberies and activities.",
  alternates: { canonical: "/side-missions" },
};

export default function Page() {
  const articles = getAllArticles().filter((a) => ["gta-6-side-missions-strangers-and-freaks","gta-6-mission-list","gta-6-how-to-make-money","gta-6-collectibles-guide"].includes(a.slug));
  const faqs = articles.find((a) => a.slug === "gta-6-side-missions-strangers-and-freaks")?.faqs ?? [];
  return (
    <HubLayout
      title="Side Missions"
      intro="In GTA 6, side missions are called Strangers and Freaks. Eight strands count toward the trophy, and all of them count toward the 100 optional tasks on the 100% checklist. Most stay available after the story — except time-sensitive ones."
      articles={articles}
      facts={[
        "8 trophy strands",
        "100 optional tasks",
        "39 of 39 gang operations",
        "Last updated 26 Nov 2026",
      ]}
      startHere={[
        { href: "/side-missions/gta-6-side-missions-strangers-and-freaks", title: "Strangers and Freaks guide", desc: "Every questline, by chapter, and which 8 count for the trophy." },
        { href: "/checklist", title: "100% checklist", desc: "All 35 tasks for 100% completion, tick them off as you go." },
      ]}
      listHeading="All side mission guides"
      faqs={faqs}
    />
  );
}
