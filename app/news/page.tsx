import type { Metadata } from "next";
import HubLayout from "@/components/HubLayout";
import { getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "News",
  description: "GTA 6 news and updates, newest first.",
  alternates: { canonical: "/news" },
};

const TIMELINE = [
  {
    date: "30 Nov 2026 · Confirmed",
    title: "Title Update 930.087.001 (1.003) released",
    text: "Rockstar's second patch with notes: 117 fix entries counted by outlets, led by mission blockers across all chapters, crashes, stuck weather, the Xbox resume framerate bug and 17 graphics fixes. No new content, no PC version.",
  },
  {
    date: "23 Nov 2026 · Confirmed",
    title: "Patch 01.002.002 released",
    text: "Fixes crashes, autosave, phone calls, the wanted level, the gym deadlift bar and partners not handing over bags. About 603 MB on PS5, about 1.6 GB on Xbox. No new content.",
  },
  {
    date: "19 Nov 2026 · Confirmed",
    title: "GTA 6 launches worldwide",
    text: "Grand Theft Auto VI releases at midnight local time on PS5 and Xbox Series X|S. Standard $79.99, Ultimate $99.99. Single-player only at launch.",
  },
  {
    date: "10 Nov 2026 · Confirmed",
    title: "Preload begins, up to 212 GB",
    text: "Digital preload opens on 10 November 2026. PS5 at 12:00 AM local time, Xbox at 12:00 AM GMT.",
  },
  {
    date: "13 Oct 2026 · Reported",
    title: "PC release reported for Q1 2027",
    text: "GamesBeat, citing four anonymous industry sources, reports a PC release in January–March 2027. Rockstar has not commented.",
  },
];

export default function Page() {
  const articles = getAllArticles().filter((a) => ["gta-6-update-1-003-patch-notes","gta-6-reviews-metacritic-performance-bugs","gta-6-sales-preorders-launch-numbers"].includes(a.slug));
  const faqs = articles.find((a) => a.slug === "gta-6-reviews-metacritic-performance-bugs")?.faqs ?? [];
  return (
    <HubLayout
      title="News"
      intro="GTA 6 launched on 19 November 2026 on PS5 and Xbox Series X|S. The biggest news since launch is Title Update 930.087.001 (1.003) on 30 November 2026, Rockstar's second patch with notes, fixing mission blockers, crashes and graphics bugs across 117 counted entries. We only publish news we can date and source — estimates are labelled as estimates, rumours as rumours."
      articles={articles}
      facts={[
        "Latest patch 1.003",
        "Patch date 30 Nov 2026",
        "Launch 19 Nov 2026",
        "Last updated 1 Dec 2026",
      ]}
      startHere={[
        { href: "/news/gta-6-update-1-003-patch-notes", title: "Update 1.003: all 117 fixes", desc: "What Rockstar fixed, what it did not, and what to do if you are still stuck." },
        { href: "/news/gta-6-reviews-metacritic-performance-bugs", title: "Reviews: 99 Metacritic", desc: "Scores, performance and the launch bugs, player-reported." },
        { href: "/rumours/gta-6-pc-release-date", title: "PC release date", desc: "What is confirmed and what is only rumour." },
      ]}
      listHeading="All news"
      faqs={faqs}
    >
      <section aria-label="News timeline">
        <h2 className="font-display text-[22px] font-bold">News timeline</h2>
        <ul className="mt-4 space-y-3">
          {TIMELINE.map((item) => (
            <li key={item.title} className="rounded-lg border border-line bg-surface p-4">
              <p className="text-[13px] text-muted">{item.date}</p>
              <p className="mt-1 font-semibold text-text">{item.title}</p>
              <p className="mt-1 text-[15px] text-text">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </HubLayout>
  );
}
