import type { Metadata } from "next";
import Link from "next/link";
import HubLayout from "@/components/HubLayout";

export const metadata: Metadata = {
  title: "Patch notes",
  description: "Every GTA 6 patch, what changed, and what is still broken. Title Update 930.087.001 (1.003) from 30 November 2026 is the latest documented update.",
  alternates: { canonical: "/patch-notes" },
};

/**
 * Patch-notes hub. A table of contents, not a blog archive:
 * breadcrumb, H1, intro, fact strip, one bordered block per
 * documented patch, then what the notes do not cover. Two
 * patches carry official notes so far, 01.002.002 and Title
 * Update 930.087.001 (1.003), and the page says so plainly
 * instead of padding the list. New patches
 * are added at the top as Rockstar ships them.
 */
export default function Page() {
  return (
    <HubLayout
      title="Patch notes"
      intro="Rockstar has shipped four updates since GTA 6 launched on 19 November 2026. The latest, Title Update 930.087.001 (1.003) from 30 November 2026, is the second to come with official notes, and outlets count 117 fix entries in it. This page lists every documented patch, what each one changed, and what is still broken, and it updates as new patches land."
      articles={[]}
      facts={[
        "4 patches since launch",
        "Latest 1.003",
        "30 Nov 2026",
        "No new content yet",
      ]}
      startHere={[
        {
          href: "/news/gta-6-update-1-003-patch-notes",
          title: "Update 1.003: all 117 fixes",
          desc: "Mission blockers, crashes, graphics fixes and what to do if you are still stuck.",
        },
        {
          href: "/news/gta-6-reviews-metacritic-performance-bugs",
          title: "Reviews, performance and bugs",
          desc: "Launch bugs, performance and what the patches did not fix.",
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
          a: "Title Update 930.087.001, released 30 November 2026. It displays as 01.003.000 on PS5 and 1.0.3.0 on Xbox, and it is the second post-launch update with published Rockstar notes.",
        },
        {
          q: "Did update 1.003 add any new content?",
          a: "No. Rockstar's notes list fixes only, 117 entries counted by outlets across ten sections, led by mission-progression blockers, crashes, stuck weather and graphics fixes. No new missions, vehicles or features, and still no PC version.",
        },
        {
          q: "Does GTA 6 have a 60fps mode after the patch?",
          a: "No, and that is not a bug. There is no 60fps mode on any console, including PS5 Pro. Rockstar targets 30fps, and no patch has changed that.",
        },
        {
          q: "What if my mission is still blocked after update 1.003?",
          a: "Restart the game first: Rockstar says rebooting now resolves the Catering Truck mission appearing twice. If another mission stays blocked, reload an earlier manual save if you have one and report the block to Rockstar Support; the notes give no general recovery procedure.",
        },
      ]}
    >
      <section aria-labelledby="all-patches">
        <h2 id="all-patches" className="font-display text-[22px] font-bold">All patches</h2>
        <div className="mt-6 space-y-6">
          <article className="rounded-lg border border-line bg-card p-6">
            <h3 className="font-display text-[20px] font-bold">Title Update 930.087.001 (1.003) — 30 Nov 2026</h3>
            <p className="mt-1 text-[15px] text-muted">
              Confirmed by Rockstar Support notes dated 30 November 2026. Displays as 01.003.000 on PS5 and 1.0.3.0 on Xbox Series X and S. Outlets count 117 fix entries across ten sections; Rockstar prints no total and lists no download size, and reported sizes conflict. The second patch with published notes.
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-text">
              <li>Fixed a significant number of issues across all chapters that were blocking progress, plus optional missions getting stuck and story missions not becoming available.</li>
              <li>Rebooting the game now resolves the Catering Truck mission appearing twice and preventing completion.</li>
              <li>Fixed being unable to switch characters in Chapter 3 after completing Missing Tourists, and the disappearing map blip for It&apos;s a Date.</li>
              <li>Fixed a significant number of crashes, black screens, missing or out-of-sync audio and the incorrect unable-to-autosave warning.</li>
              <li>Fixed weather progression getting stuck or changing very rapidly, and the incorrect Xbox framerate after resuming the game.</li>
              <li>17 graphical fixes, including blurry road textures, flickering shadows, ghosting around characters and vehicle pop-in.</li>
              <li>Player, partner, NPC, vehicle, GPS, store and Wanted-system fixes, including Wanted levels applied with no witnesses.</li>
            </ul>
            <p className="mt-4 text-[15px] text-muted">No new content. Full breakdown in the update 1.003 article linked above.</p>
          </article>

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
          Players still report bugs Rockstar has not confirmed, and there is no known-issues list as of 30 November 2026. Update 1.003 addresses many launch blockers, but its notes do not name every reported softlock, so an unnamed blocker still needs a save reload or a Rockstar Support report. Claims that patching downgraded the graphics are player allegations with no independent comparison and no Rockstar confirmation; the 1.003 notes list 17 graphical fixes and mention no rendering-resolution change.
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
