import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for Vice City Insights.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-[720px] space-y-6">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/">Home</Link> <span aria-hidden="true">›</span> Terms
      </nav>
      <h1 className="font-display text-[32px] font-bold leading-[1.2] text-text">Terms</h1>
      <p className="text-sm text-muted">Last updated: 26 November 2026</p>
      <h2 className="font-display text-[22px] font-bold text-text">Using the site</h2>
      <p>The guides on Vice City Insights are provided for personal use. Information is based on Rockstar announcements and launch-week guides, and it can change — patch notes, PC announcements and corrections are updated as they appear.</p>
      <h2 className="font-display text-[22px] font-bold text-text">Accuracy</h2>
      <p>We label facts as Confirmed, Reported or Rumour. Reported facts come from two or more guides agreeing; rumours are never presented as confirmed. If you spot an error, tell us on the <Link href="/contact">Contact</Link> page.</p>
      <h2 className="font-display text-[22px] font-bold text-text">Do not misuse the guides</h2>
      <p>Do not use anything on this site to download pirated copies of the game, to access leaked files, or to download fake PC versions of GTA 6. Many fake PC downloads carry malware.</p>
      <h2 className="font-display text-[22px] font-bold text-text">Intellectual property</h2>
      <p>Grand Theft Auto, GTA, Vice City and Rockstar Games are trademarks of their owners. This is a fan-made guide site and is not affiliated with Rockstar Games or Take-Two Interactive.</p>
    </div>
  );
}
