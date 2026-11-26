import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-4 py-12 text-center">
      <h1 className="font-display text-[32px] font-bold text-text">Page not found</h1>
      <p className="mx-auto max-w-md text-muted">
        That page does not exist on Vice City Insights. Try one of the main
        sections below instead.
      </p>
      <nav aria-label="Main sections" className="flex flex-wrap justify-center gap-2">
        {[
          { href: "/", label: "Home" },
          { href: "/news", label: "News" },
          { href: "/map", label: "Map" },
          { href: "/missions", label: "Missions" },
          { href: "/side-missions", label: "Side Missions" },
          { href: "/guides", label: "Guides" },
          { href: "/rumours", label: "Rumours" },
          { href: "/faq", label: "FAQ" },
        ].map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="rounded-full border border-line bg-surface px-3 py-1 text-sm text-text hover:border-accent hover:no-underline"
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
