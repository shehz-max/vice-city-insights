import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CommandPalette, { type PaletteEntry } from "@/components/CommandPalette";
import { NAV_LINKS } from "@/lib/nav";
import { articleUrl } from "@/lib/article-routes";
import { getAllArticles } from "@/lib/articles";

/*
 * Design system v4, locked. Two faces only: Source Serif 4 (600 headings,
 * 700 wordmark) and Inter (400 body, 600 nav/buttons/labels). Self-hosted
 * via next/font, font-display swap, adjustFontFallback. No mono face.
 */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  adjustFontFallback: true,
});
const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vicecityinsights.com"),
  title: {
    default: "Vice City Insights — Every GTA 6 Answer, in One Place",
    template: "%s | Vice City Insights",
  },
  description:
    "Fan-made GTA 6 guides: release date, PC news, map, characters, all 91 missions, side missions, endings, money, cheats and editions. Confirmed facts kept separate from rumours.",
  alternates: {
    types: { "application/rss+xml": "/rss.xml" },
  },
  openGraph: {
    siteName: "Vice City Insights",
    type: "website",
    images: [
      {
        url: "/images/hero-leonida-night.webp",
        width: 1200,
        height: 675,
        alt: "Neon-lit Art Deco beachfront street at night, palm trees and classic cars, Vice City style",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vice City Insights — Every GTA 6 Answer, in One Place",
    description:
      "Fan-made GTA 6 guides: release date, PC news, map, characters, all 91 missions, side missions, endings, money, cheats and editions.",
    images: ["/images/hero-leonida-night.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  /*
   * Command palette index: every article plus every section, built
   * once on the server. Ten articles, eight sections, two pages.
   * Plain data, no node:fs in the client bundle.
   */
  const entries: PaletteEntry[] = [
    ...getAllArticles().map((a) => ({
      title: a.title,
      href: articleUrl(a.slug),
      label: a.category,
      status: a.status,
    })),
    ...NAV_LINKS.map((l) => ({ title: l.label, href: l.href, label: "Section" })),
    { title: "About", href: "/about", label: "Page" },
    { title: "Contact", href: "/contact", label: "Page" },
  ];

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${sourceSerif.variable} h-full`}
    >
      {/*
       * Theme init, runs before first paint so there is no flash of
       * the wrong theme. Stored choice wins; with nothing stored the
       * OS preference decides; anything else falls back to light,
       * the default theme. Keep this script dependency free.
       */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){try{var t=localStorage.getItem("vci-theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",t);}catch(e){document.documentElement.setAttribute("data-theme","light");}})();`,
        }}
      />
      <body className="min-h-full flex flex-col bg-background text-text font-sans">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1 w-full max-w-[1120px] mx-auto px-4 sm:px-6 py-6">
          {children}
        </main>
        <Footer />
        <CommandPalette entries={entries} />
      </body>
    </html>
  );
}
