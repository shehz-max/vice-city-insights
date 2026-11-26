import type { Metadata } from "next";
import Link from "next/link";
import Checklist from "@/components/Checklist";

export const metadata: Metadata = {
  title: "GTA 6 100% checklist",
  description:
    "All 35 tasks for 100% completion in GTA 6: story and tasks, exploration and activities, and discovery. Tick them off and your progress is saved on this device.",
  alternates: { canonical: "/checklist" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-[720px]">
      <nav aria-label="Breadcrumb" className="text-[13px] text-muted">
        <Link href="/" className="hover:text-accent hover:underline">
          Home
        </Link>{" "}
        / <span>100% checklist</span>
      </nav>
      <h1 className="mt-3">GTA 6 100% checklist</h1>
      <p className="mt-3 text-[18px] leading-relaxed text-muted">
        Every task the in-game Progress menu counts toward 100% completion, in one place. The list appears in
        Progress, Stats, 100% Completion, and only after the story. Nothing required is permanently missable.
      </p>
      <p className="mt-3 text-[15px] text-muted">
        By Vice City Insights · Published 26 Nov 2026 · Updated 26 Nov 2026 · Patch 01.002.002
      </p>
      <p className="mt-3 text-[17px] leading-relaxed">
        100% completion takes about 100 to 120 hours done efficiently, and up to 200 hours at a relaxed pace. The
        weighting is Story and Tasks 45%, Exploration and Activities 45%, and Discovery 10%. Only about 60% of
        everything in the game is actually required: 100% needs 200 of 277 vehicles scanned and 50 of 66 weapons
        discovered, not all of them.
      </p>
      <div className="mt-8">
        <Checklist />
      </div>
      <p className="mt-8 text-[15px] text-muted">
        Progress is saved on this device only, in your browser. Clearing site data resets it.{" "}
        <Link href="/guides/gta-6-collectibles-guide" className="text-accent hover:underline">
          Collectibles guide
        </Link>{" "}
        ·{" "}
        <Link href="/missions/gta-6-mission-list" className="text-accent hover:underline">
          All 91 missions
        </Link>{" "}
        ·{" "}
        <Link href="/side-missions/gta-6-side-missions-strangers-and-freaks" className="text-accent hover:underline">
          Side missions
        </Link>
      </p>
    </div>
  );
}
