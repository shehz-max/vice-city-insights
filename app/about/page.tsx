import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "About Vice City Insights, a fan-made GTA 6 guide site.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-[720px] space-y-6">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/">Home</Link> <span aria-hidden="true">›</span> About
      </nav>
      <header>
        <h1 className="text-[32px] leading-[1.2]">About Vice City Insights</h1>
        <p className="mt-3 text-[17px] text-text">
          Vice City Insights is a fan-made guide site for Grand Theft Auto VI.
          It exists to answer the questions players actually ask: when GTA 6 is
          coming to PC, how much it costs, where everything is on the Leonida
          map, how the 91 missions work, and how to get the best ending.
        </p>
      </header>

      <section aria-labelledby="who">
        <h2 id="who" className="font-display text-[22px] font-bold">Who writes it</h2>
        <p className="mt-3 text-[17px] text-text">
          The site is run by Shehzad Akhtar, a full-stack developer from
          Pakistan. It is built with Next.js and TypeScript and hosted on
          Vercel.
        </p>
        <p className="mt-3 text-[17px] text-text">
          Every guide starts from one player question and gives a direct
          answer at the top. Guides are checked against launch-week guides
          and Rockstar announcements, verified in patch 01.002.002
          (23 November 2026), and dated with a Published and an Updated date.
          Every guide lists its sources. A byline states what was actually
          played and checked, and nothing more.
        </p>
      </section>

      <section aria-labelledby="how">
        <h2 id="how" className="font-display text-[22px] font-bold">How guides are made</h2>
        <p className="mt-3 text-[17px] text-text">
          Every fact on the site carries one of three labels, in words.
        </p>
        <ul className="mt-3 space-y-3 text-[17px] text-text">
          <li>
            <strong>Confirmed</strong> — Rockstar, Take-Two or the game
            itself. For example, GTA 6 launched 19 November 2026 on PS5 and
            Xbox Series X and S.
          </li>
          <li>
            <strong>Reported</strong> — two or more launch guides agree. For
            example, a PC release in Q1 2027, reported by GamesBeat citing
            four anonymous industry sources.
          </li>
          <li>
            <strong>Rumour</strong> — unconfirmed, single-source or an
            anonymous claim. For example, a 2027 multiplayer date based on a
            Twitch interview — that is the speaker&apos;s expectation, not a
            Rockstar date.
          </li>
        </ul>
        <p className="mt-3 text-[17px] text-text">
          Rumours are kept separate from confirmed guides and are never
          presented as fact.
        </p>
      </section>

      <section aria-labelledby="standards">
        <h2 id="standards" className="font-display text-[22px] font-bold">Editorial standards and corrections</h2>
        <p className="mt-3 text-[17px] text-text">
          Before a guide is published it is checked for a direct answer at
          the top, labelled facts, named sources, and a patch version and
          dates. When a guide is wrong, the correction goes at the top of
          the page with the date — never a silent edit.
        </p>
        <p className="mt-3 text-[17px] text-text">
          If you spot an error, tell us on the{" "}
          <Link href="/contact" className="u-link font-semibold text-accent">Contact</Link>{" "}
          page. We read every message and usually reply within 2 days.
        </p>
      </section>

      <section aria-labelledby="disclaimer">
        <h2 id="disclaimer" className="font-display text-[22px] font-bold">Disclaimer</h2>
        <p className="mt-3 text-[17px] text-text">
          Vice City Insights is a fan-made guide site and is not affiliated
          with, endorsed by, or connected to Rockstar Games or Take-Two
          Interactive. See the{" "}
          <Link href="/disclaimer" className="u-link font-semibold text-accent">Disclaimer</Link>.
        </p>
      </section>
    </div>
  );
}
