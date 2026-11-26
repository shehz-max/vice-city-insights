"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { ArticleImage } from "@/lib/article-images";

/*
 * Article hero image, Phase 2. 16 by 9, 1200 by 675, one line
 * descriptive caption, no credit rendered. Click to
 * enlarge: a fullscreen lightbox, Esc or backdrop tap closes it,
 * no JavaScript library, no extra dependency. The caption states
 * what the photo actually is, never a screenshot and never GTA 6.
 */
export default function ArticleImage({ image }: { image: ArticleImage }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open ]);

  return (
    <figure>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Enlarge image: ${image.alt}`}
        className="block w-full cursor-zoom-in"
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={1200}
          height={675}
          sizes="(max-width: 720px) 100vw, 720px"
          loading="lazy"
          style={{ objectPosition: image.position ?? "50% 50%" }}
          className="aspect-video w-full rounded-lg border border-line object-cover"
        />
      </button>
      <figcaption className="mt-2 text-[13px] leading-relaxed text-muted">
        {image.alt}.
      </figcaption>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={image.alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close image"
            className="absolute right-4 top-4 flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-white/40 text-white"
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M5 5l10 10M15 5L5 15" />
            </svg>
          </button>
          <Image
            src={image.src}
            alt={image.alt}
            width={1200}
            height={675}
            sizes="100vw"
            className="max-h-[85vh] w-auto max-w-full rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </figure>
  );
}
