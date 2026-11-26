import type { Metadata } from "next";
import HubLayout from "@/components/HubLayout";
import { getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Story",
  description: "Spoiler-light chapter summaries and the endings.",
  alternates: { canonical: "/story" },
};

const CHAPTERS = [
  { title: "Chapter 1 — Just Like Paradise", text: "Jason in the Leonida Keys, working for Brian Heder. Lucia is released from prison on parole and they reunite." },
  { title: "Chapter 2 — Paradise Lost", text: "Hiding in Port Gellhorn, Lucia leads while Jason recovers. They rob to fund a move to Vice City." },
  { title: "Chapter 3 — Tits Ass Drug Money", text: "Vice City. Work for Boobie Ike and bank robber Raul Bautista, building to the Cartel Heist at Sinfrontera National Bank." },
  { title: "Chapter 4 — Vice City, Baby", text: "New identities through lawyer Abe Gonzalez, and the VCIA Takedown airport heist." },
  { title: "Chapter 5 — Top of the World, Ma", text: "A pardon is offered for one more job. The deal falls apart, and the final mission decides the ending." },
];

export default function Page() {
  const articles = getAllArticles().filter((a) => ["gta-6-story-explained","gta-6-endings-explained","gta-6-characters-jason-lucia-full-cast"].includes(a.slug));
  const faqs = articles.find((a) => a.slug === "gta-6-story-explained")?.faqs ?? [];
  return (
    <HubLayout
      title="Story"
      intro="Jason and Lucia, a couple in Leonida, see an easy score go wrong and get caught in a criminal conspiracy across the state. The summaries below are spoiler-light; the endings page carries a full spoiler warning."
      articles={articles}
      facts={[
        "5 chapters",
        "91 story missions",
        "9 documented endings",
        "Last updated 26 Nov 2026",
      ]}
      startHere={[
        { href: "/story/gta-6-story-explained", title: "Story explained", desc: "Spoiler-light: the setup, the two leads and the five chapters." },
        { href: "/guides/gta-6-endings-explained", title: "Endings explained", desc: "How the story ends, and how to get the best ending." },
      ]}
      listHeading="All story guides"
      faqs={faqs}
    >
      <section aria-label="Chapter summaries">
        <h2 className="font-display text-[22px] font-bold">The five chapters</h2>
        <ol className="mt-4 space-y-3">
          {CHAPTERS.map((c) => (
            <li key={c.title} className="rounded-lg border border-line bg-surface p-4">
              <p className="font-semibold text-text">{c.title}</p>
              <p className="mt-1 text-[15px] text-text">{c.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </HubLayout>
  );
}
