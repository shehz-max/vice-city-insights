import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";

/**
 * Footer, identical on every page. Newsletter band above the
 * columns, brand block at the left of the first row, four columns
 * of text links, bottom bar with copyright year, disclaimer and
 * back-to-top. No large wordmark, no pop-up. Option 2, Research
 * Volume 6, 26 Nov 2026.
 */
const COLUMNS: { heading: string; links: { href: string; label: string }[] }[] = [
  {
    heading: "Guides",
    links: [
      { href: "/missions/gta-6-mission-list", label: "All 91 missions" },
      { href: "/map/gta-6-map-leonida-regions", label: "GTA 6 map" },
      { href: "/guides/gta-6-how-to-make-money", label: "How to make money" },
      { href: "/guides/gta-6-cheats-verified-codes", label: "Cheat codes" },
      { href: "/guides/gta-6-endings-explained", label: "Endings explained" },
    ],
  },
  {
    heading: "Game",
    links: [
      { href: "/news", label: "News" },
      { href: "/story", label: "Story" },
      { href: "/characters", label: "Characters" },
      { href: "/side-missions", label: "Side missions" },
      { href: "/rumours", label: "Rumours" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    heading: "Site",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/search", label: "Search" },
      { href: "/rss.xml", label: "RSS" },
      { href: "/sitemap.xml", label: "Sitemap" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms" },
      { href: "/disclaimer", label: "Disclaimer" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-12 border-t border-line bg-background">
      <div className="mx-auto w-full max-w-[1120px] px-4 pt-12 pb-8 sm:px-6">
        {/* Newsletter band: the form lifted out of the columns into
            its own band, hairline below it, one benefit sentence
            beside the field. The form wiring is untouched. */}
        <div className="border-b border-line pb-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="font-display text-[20px] font-bold leading-snug">
              One email a week. New guides first.
            </p>
            <NewsletterForm hideLabel className="mt-0" />
          </div>
        </div>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          {/* Brand block: wordmark at the existing 20px header size
              plus one line saying what the site is. */}
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-display text-[20px] font-bold leading-snug">
              <Link href="/" className="text-text hover:text-accent">
                Vice City Insights
              </Link>
            </p>
            <p className="mt-2 text-sm text-muted">
              Every GTA 6 mission, map, and number, checked against the game.
            </p>
          </div>
          {COLUMNS.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <p className="label text-muted">{col.heading}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="u-link text-text hover:text-accent">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-[13px] text-muted">© {year} Vice City Insights</p>
            <p className="mt-1 text-[13px] leading-relaxed text-muted">
              Vice City Insights is a fan-made guide site, not affiliated with
              Rockstar Games or Take-Two Interactive. GTA 6 launched 19 November
              2026 on PS5 and Xbox Series X and S.
            </p>
          </div>
          <a href="#top" className="shrink-0 text-[13px] font-semibold text-accent hover:underline">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
