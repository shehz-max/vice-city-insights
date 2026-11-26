import type { Metadata } from "next";
import HubLayout from "@/components/HubLayout";
import LeonidaMap from "@/components/LeonidaMap";
import { getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Map — Leonida",
  description: "Interactive map of Leonida with 933 named places, all 6 regions, districts, landmarks, shops and fences.",
  alternates: { canonical: "/map" },
};

export default function Page() {
  const articles = getAllArticles().filter((a) => ["gta-6-map-leonida-regions","gta-6-vice-city-map-guide","gta-6-leonida-keys-guide","gta-6-grassrivers-port-gellhorn-ambrosia-mount-kalaga-guide"].includes(a.slug));
  const faqs = articles[0]?.faqs ?? [];
  return (
    <HubLayout
      title="Map — Leonida"
      intro="Leonida is Rockstar's fictional Florida, about twice the size of GTA 5's map. Rockstar has not published a full official map. This map is the GTA VI Mapping Community render with GTADB community landmark data, both shared under CC BY 4.0. Positions are approximate, never surveyed."
      articles={articles}
      facts={[
        "6 regions",
        "933 named places",
        "557 vehicles",
        "18 card sets, 480 cards",
        "Last updated 26 Nov 2026",
      ]}
      startHere={[
        { href: "/map/gta-6-map-leonida-regions", title: "Leonida regions guide", desc: "All 6 regions, districts and landmarks." },
      ]}
      listHeading="All map guides"
      faqs={faqs}
    >
      <section aria-label="Interactive map of Leonida">
        <LeonidaMap />
        <p className="mt-3 text-[13px] leading-relaxed text-muted">
          Base map: GTA VI Mapping Community (Yanis) and GTADB, shared under{" "}
          <a href="https://creativecommons.org/licenses/by/4.0/" className="text-accent hover:underline">
            CC BY 4.0
          </a>
          . Landmark data: GTADB community reconstruction, also CC BY 4.0. Full attribution is in{" "}
          <a href="/map/ATTRIBUTION.md" className="text-accent hover:underline">
            the map attribution file
          </a>
          . Fan-made, not affiliated with Rockstar Games or Take-Two. The map is a community reconstruction from
          trailers, screenshots, and post-launch play; unknown areas are left unknown rather than invented.
        </p>
      </section>
    </HubLayout>
  );
}
