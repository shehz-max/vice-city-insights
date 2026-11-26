import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Disclaimer: Vice City Insights is a fan-made guide site, not affiliated with Rockstar Games or Take-Two.",
  alternates: { canonical: "/disclaimer" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-[720px] space-y-6">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link href="/">Home</Link> <span aria-hidden="true">›</span> Disclaimer
      </nav>
      <h1 className="font-display text-[32px] font-bold leading-[1.2] text-text">Disclaimer</h1>
      <p><strong className="text-text">Vice City Insights is a fan-made guide site and is not affiliated with, endorsed by, or connected to Rockstar Games or Take-Two Interactive.</strong></p>
      <p>Grand Theft Auto, GTA, GTA 6, Vice City, Leonida and Rockstar Games are trademarks or registered trademarks of their respective owners.</p>
      <p>All text on this site is original writing based on Rockstar announcements and launch-week guides. We do not copy Rockstar artwork, trailer frames or map images, and we do not host or link to leaked footage, leaked files or pirated downloads.</p>
      <p>Information is provided as-is and may change. Release dates for unannounced versions, such as a PC release, are rumours until Rockstar confirms them. Check the label on each page: Confirmed, Reported or Rumour.</p>
      <p>This site currently runs no advertising. If advertising is added after approval, it will be clearly separated from guide content.</p>
    </div>
  );
}
