"use client";

import dynamic from "next/dynamic";

/*
 * Map loader. Leaflet touches window at import time, so the map
 * itself is a client component loaded with ssr: false, per the
 * Next.js lazy loading guide. The loading state keeps the same
 * height as the map so the page does not jump.
 */
const LeonidaMapInner = dynamic(() => import("./LeonidaMapInner"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[420px] items-center justify-center rounded-lg border border-line bg-surface md:h-[600px]">
      <p className="text-[15px] text-muted">Loading the Leonida map…</p>
    </div>
  ),
});

export default function LeonidaMap() {
  return <LeonidaMapInner />;
}
