import type { Metadata } from "next";
import HubLayout from "@/components/HubLayout";
import { getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Leaks & Rumours",
  description: "PC date, GTA Online and leaks — clearly labelled as rumour.",
  alternates: { canonical: "/rumours" },
};

export default function Page() {
  const articles = getAllArticles().filter((a) => ["gta-6-pc-release-date","gta-6-online-what-we-know","gta-6-leaks-rumours-real-fake"].includes(a.slug));
  const faqs = articles[0]?.faqs ?? [];
  return (
    <HubLayout
      title="Leaks & Rumours"
      intro="This section is for things Rockstar has not confirmed. Nothing here is presented as fact. The PC release date is the biggest open question: the most credible report points to Q1 2027, but Rockstar has said nothing."
      articles={articles}
      facts={[
        "PC announced: No",
        "PC reported: Q1 2027",
        "Online at launch: No",
        "Last updated 26 Nov 2026",
      ]}
      startHere={[
        { href: "/rumours/gta-6-pc-release-date", title: "PC release date", desc: "What is confirmed and what is only rumour." },
      ]}
      listHeading="All rumours"
      faqs={faqs}
    >
      <section aria-label="More rumours">
        <h2 className="font-display text-[22px] font-bold">GTA Online and leaks</h2>
        <div className="mt-4 space-y-3">
          <div className="rounded-lg border border-line bg-surface p-4">
            <p className="font-semibold text-text">GTA Online — no multiplayer at launch</p>
            <p className="mt-1 text-[15px] text-text">Confirmed: GTA 6 is single-player only at launch, and the current GTA Online (GTA 5) keeps running. Reported: a new GTA Online exists in development, per Rockstar&apos;s own tribunal filing in September 2026. Rumour: Twitch CEO Dan Clancy told Bloomberg in September 2026 he expects a bigger viewership bump next year when they launch multiplayer, meaning 2027. That is his expectation, not a Rockstar date.</p>
          </div>
          <div className="rounded-lg border border-line bg-surface p-4">
            <p className="font-semibold text-text">Leaks — what we do not publish</p>
            <p className="mt-1 text-[15px] text-text">We never host, embed or link to leaked footage or files. The 2022 footage leak pre-dates the finished game, and a group calling itself Cyberleek posted clips and files in August, October and November 2026. Authenticity is unverified and Rockstar has not commented.</p>
          </div>
        </div>
      </section>
    </HubLayout>
  );
}
