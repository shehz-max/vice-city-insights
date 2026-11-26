import type { Metadata } from "next";
import Link from "next/link";
import HubLayout from "@/components/HubLayout";

export const metadata: Metadata = {
  title: "Patch notes",
  description: "Every GTA 6 patch, what changed, and what is still broken. Patch 01.002.002 from 23 November 2026 is the latest documented update.",
  alternates: { canonical: "/patch-notes" },
};

/**
 * Patch-notes hub. A table of contents, not a blog archive:
 * breadcrumb, H1, intro, fact strip, one bordered block per
 * documented patch, then what the notes do not cover. Only one
 * patch so far carries official notes, patch 01.002.002, and the
 * page says so plainly instead of padding the list. New patches
 * are added at the top as Rockstar ships them.
 */
export default function Page() {
  return (
    <HubLayout
      title="Patch notes"
      intro="Rockstar has shipped three updates since GTA 6 launched on 19 November 2026. Only the latest one, patch 01.002.002 from 23 November 2026, comes with official notes. This page lists every documented patch, what each one changed, and what is still broken, and it updates as new patches land."
      articles={[]}
      facts={[
        "3 patches since launch",
        "Latest 01.002.002",
        "23 Nov 2026",
        "No new content yet",
      ]}
      startHere={[
        {
          href: "/news/gta-6-reviews-metacritic-performance-bugs",
          title: "Reviews, performance and bugs",
          desc: "Launch bugs, performance and what patch 01.002.002 did not fix.",
        },
        {
          href: "/guides/gta-6-beginner-guide-first-10-hours",
          title: "Beginner guide, first 10 hours",
          desc: "The systems you need on day one, including manual saves.",
        },
      ]}
      faqs={[
        {
          q: "What is the latest GTA 6 patch?",
          a: "Patch 01.002.002, released 23 November 2026. It is the third update since launch and the first one Rockstar published notes for.",
        },
        {
          q: "Did patch 01.002.002 add any new content?",
          a: "No. Rockstar's notes list seven fixes only, covering crashes, weather, autosave, phone calls, the Wanted level, the gym deadlift bar and partners handing over bags. No new missions, vehicles or features.",
        },
        {
          q: "Does GTA 6 have a 60fps mode after the patch?",
          a: "No, and that is not a bug. There is no 60fps mode on any console, including PS5 Pro. Rockstar targets 30fps, and no patch has changed that.",
        },
        {
          q: "Is there a newer patch after 01.002.002?",
          a: "Not that Rockstar has documented. A viral claim of a 25 November patch was unsupported as of 23 November 2026. This page updates when Rockstar ships and documents the next one.",
        },
      ]}
    >
      <section aria-labelledby="all-patches">
        <h2 id="all-patches" className="font-display text-[22px] font-bold">All patches</h2>
        <div className="mt-6 space-y-6">
          <article className="rounded-lg border border-line bg-card p-6">
            <h3 className="font-display text-[20px] font-bold">Patch 01.002.002 — 23 Nov 2026</h3>
            <p className="mt-1 text-[15px] text-muted">
              Confirmed by Rockstar Support. About 603 to 604 MB on PS5, about 1.6 GB on Xbox Series X and S, rolled out in waves. The first patch with published notes.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-text">
              <li>Fixed several crash issues.</li>
              <li>Fixed weather not changing.</li>
              <li>Fixed autosave not working correctly.</li>
              <li>Fixed phone calls not triggering, including story and mission content.</li>
              <li>Fixed being unable to lose a Wanted level.</li>
              <li>Fixed being unable to use the deadlift bar in the gym.</li>
              <li>Fixed partners not handing over bags, so players can sell to fences again.</li>
            </ul>
            <p className="mt-4 text-[15px] text-muted">No new content.</p>
          </article>

          <article className="rounded-lg border border-line bg-card p-6">
            <h3 className="font-display text-[20px] font-bold">Patch 01.002.001 — 16 Nov 2026</h3>
            <p className="mt-1 text-[15px] text-muted">
              No Rockstar notes published for this update. It is listed here so the record is complete, not because anything about it is confirmed.
            </p>
          </article>

          <article className="rounded-lg border border-line bg-card p-6">
            <h3 className="font-display text-[20px] font-bold">Patch 01.002.000 — 13 Nov 2026</h3>
            <p className="mt-1 text-[15px] text-muted">
              No Rockstar notes published for this update. It is listed here so the record is complete, not because anything about it is confirmed.
            </p>
          </article>
        </div>
      </section>

      <section aria-labelledby="not-in-notes">
        <h2 id="not-in-notes" className="font-display text-[22px] font-bold">What the notes do not cover</h2>
        <p className="mt-4 max-w-[68ch] text-[17px] leading-relaxed text-text">
          Players still report bugs Rockstar has not confirmed, and there is no known-issues list as of 23 November 2026. Reported, not confirmed: falling or clipping through the map and floor, repeated crashes in the prologue, the PS5 error CE-108255-1 crash to the home screen, and softlocks such as Jason being greyed out after Missing Persons in Chapter 3. The last two are reported as not fixed by patch 01.002.002.
        </p>
        <p className="mt-4 max-w-[68ch] text-[17px] leading-relaxed text-text">
          Two things are confirmed separately. PS5 will not start the game without system software 26.07-14.23.00, confirmed by PlayStation Support. And there is no 60fps mode on any console, including PS5 Pro, which is a design choice, not a bug. The workaround guides recommend for now is rotating manual saves across the 15 save slots and reloading the last save for falls and softlocks.
        </p>
        <p className="mt-4 max-w-[68ch] text-[17px] leading-relaxed text-text">
          See the full bug list in the{" "}
          <Link href="/news/gta-6-reviews-metacritic-performance-bugs" className="u-link text-accent">
            reviews, performance and bugs guide
          </Link>
          .
        </p>
      </section>
    </HubLayout>
  );
}
