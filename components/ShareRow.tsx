"use client";

import { useEffect, useState } from "react";

/**
 * Share row, at the END of every article, never floating. Plain
 * share URLs, no third-party scripts. Copy link uses the clipboard
 * API with a "Copied" state. Design system v4: secondary buttons,
 * Inter 600 labels, accent only on hover.
 */
export default function ShareRow({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const links = [
    {
      label: "Share on X",
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    },
    {
      label: "Share on Reddit",
      href: `https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`,
    },
    {
      label: "Share on WhatsApp",
      href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
    },
  ];

  return (
    <section aria-label="Share this guide" className="rounded-lg border border-line bg-surface p-5">
      <p className="label text-muted">Share this guide</p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={copyLink} className="btn-secondary">
          {copied ? "Copied" : "Copy link"}
        </button>
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            {l.label}
          </a>
        ))}
      </div>
    </section>
  );
}
