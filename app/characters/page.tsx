import type { Metadata } from "next";
import HubLayout from "@/components/HubLayout";
import { getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Characters & Story",
  description: "Jason Duval, Lucia Caminos and the full cast.",
  alternates: { canonical: "/characters" },
};

export default function Page() {
  const articles = getAllArticles().filter((a) => ["gta-6-characters-jason-lucia-full-cast","gta-6-endings-explained","gta-6-voice-actors-full-cast"].includes(a.slug));
  const faqs = articles.find((a) => a.slug === "gta-6-characters-jason-lucia-full-cast")?.faqs ?? [];
  return (
    <HubLayout
      title="Characters & Story"
      intro="Jason Duval and Lucia Caminos are the two playable leads. Around them are six characters with official Rockstar bios, plus more than 25 others who appear in the story — including the antagonist Captain Aldo Mendez and billionaire Giorgio Gallo."
      articles={articles}
      facts={[
        "2 playable leads",
        "8 Rockstar bios",
        "25+ more characters",
        "9 documented endings",
      ]}
      startHere={[
        { href: "/characters/gta-6-characters-jason-lucia-full-cast", title: "Jason, Lucia and the full cast", desc: "Every major character, with who voices them." },
        { href: "/guides/gta-6-endings-explained", title: "Endings explained", desc: "How the story ends, and how to get the best ending." },
      ]}
      listHeading="All characters and story guides"
      faqs={faqs}
    />
  );
}
