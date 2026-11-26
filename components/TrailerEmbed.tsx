"use client";

import { useState } from "react";

/*
 * Official trailer embed, Phase 2. A lightweight facade: the
 * official YouTube poster plus a play button costs nothing until
 * clicked, and only then loads the privacy-enhanced player from
 * Rockstar's own YouTube channel. No autoplay, no sound, no
 * leaked footage. The poster is the video's own thumbnail from
 * YouTube, never a trailer frame used as an article image.
 * The poster is a plain img, not next/image: the Next image
 * optimizer fetches remote images server-side, and this VM's DNS
 * resolves i.ytimg.com to a CGNAT address (198.18.x.x) which the
 * optimizer refuses as a private IP, so the poster 400d. The
 * browser fetches the same URL directly with no such guard, and
 * the CSP already allows img-src from i.ytimg.com. The poster is
 * YouTube's own 480x360 thumbnail, so no resizing is lost.
 * Video IDs verified against Rockstar's YouTube channel via
 * multiple independent sources, 26 Nov 2026: Trailer 1
 * QdBZY2fkU-0 (4 Dec 2023), Trailer 2 VQRLujxTm3c (6 May 2025).
 */
export default function TrailerEmbed({
  videoId,
  title,
  date,
}: {
  videoId: string;
  title: string;
  date: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;

  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-surface">
      {loaded ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="aspect-video w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          aria-label={`Play ${title} on YouTube`}
          className="relative block aspect-video w-full cursor-pointer text-left"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- plain img by design, see header comment */}
          <img
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            alt=""
            width={480}
            height={360}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-fill text-white">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5.5v13l11-6.5-11-6.5Z" />
              </svg>
            </span>
          </span>
          <span className="absolute bottom-0 left-0 right-0 bg-black/60 px-4 py-2 text-[14px] font-semibold text-white">
            {title} · {date}
          </span>
        </button>
      )}
      <figcaption className="px-4 py-3 text-[13px] leading-relaxed text-muted">
        Official trailer from Rockstar Games on YouTube.{" "}
        <a href={watchUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
          Watch on YouTube
        </a>
      </figcaption>
    </figure>
  );
}
