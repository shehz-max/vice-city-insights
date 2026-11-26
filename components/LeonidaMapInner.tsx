"use client";

import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./leaflet-overrides.css";
import {
  MAP_MARKERS,
  MAP_BOUNDS,
  MAP_INITIAL_BOUNDS,
  type MapMarker,
  type MapMarkerCategory,
} from "@/lib/map-markers";

/*
 * Leonida interactive map, design system v4. Leaflet with CRS.Simple
 * over the Yanis / GTA VI Mapping Community base render (CC BY 4.0)
 * and GTADB named landmarks (CC BY 4.0). Written from scratch
 * following the public Leaflet CRS.Simple pattern; no code copied
 * from the Leonida Atlas repo, which is AGPL-3.0.
 *
 * Markers are GTADB canonical coordinates (east, north) plotted as
 * Leaflet latlng [north, east]. Positions are approximate, never
 * surveyed. Only named landmarks are plotted; unnamed community
 * places are not shown. Filters use the dataset's own taxonomy,
 * Landmarks, Businesses, Activities. Found state is local only,
 * stored in localStorage, and never leaves the reader's browser.
 */
const FOUND_KEY = "vci-map-found-v1";

const CATEGORIES: { id: MapMarkerCategory | "all"; label: string }[] = [
  { id: "all", label: "All places" },
  { id: "landmarks", label: "Landmarks" },
  { id: "businesses", label: "Businesses" },
  { id: "activities", label: "Activities" },
];

const CATEGORY_LABEL: Record<MapMarkerCategory, string> = {
  landmarks: "Landmark",
  businesses: "Business",
  activities: "Activity",
};

function loadFound(): Set<string> {
  try {
    const raw = localStorage.getItem(FOUND_KEY);
    return raw ? new Set(JSON.parse(raw) as string[]) : new Set();
  } catch {
    return new Set();
  }
}

function initialBounds(): L.LatLngBoundsExpression {
  return [
    [MAP_INITIAL_BOUNDS.south, MAP_INITIAL_BOUNDS.west],
    [MAP_INITIAL_BOUNDS.north, MAP_INITIAL_BOUNDS.east],
  ];
}

export default function LeonidaMapInner() {
  const mapRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);
  const [category, setCategory] = useState<MapMarkerCategory | "all">("all");
  const [query, setQuery] = useState("");
  const [hideFound, setHideFound] = useState(false);
  const [found, setFound] = useState<Set<string>>(loadFound);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selected, setSelected] = useState<MapMarker | null>(null);
  const [visibleCount, setVisibleCount] = useState(MAP_MARKERS.length);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;
    const map = L.map(mapRef.current, {
      crs: L.CRS.Simple,
      preferCanvas: true,
      minZoom: -5,
      maxZoom: 3,
      zoomSnap: 0.25,
      zoomControl: false,
      attributionControl: true,
      maxBounds: [
        [MAP_BOUNDS.south, MAP_BOUNDS.west],
        [MAP_BOUNDS.north, MAP_BOUNDS.east],
      ],
      maxBoundsViscosity: 1,
    });
    /* Zoom control at bottom left, never under the sticky header. */
    L.control.zoom({ position: "bottomleft" }).addTo(map);
    L.imageOverlay(
      "/map/leonida-basemap.svg",
      [
        [MAP_BOUNDS.south, MAP_BOUNDS.west],
        [MAP_BOUNDS.north, MAP_BOUNDS.east],
      ],
      {
        attribution:
          "Base map: GTA VI Mapping Community (Yanis) and GTADB, CC BY 4.0",
      }
    ).addTo(map);
    map.fitBounds(initialBounds());
    layerRef.current = L.layerGroup().addTo(map);
    mapInstance.current = map;
    setReady(true);
    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, []);

  useEffect(() => {
    if (!ready || !layerRef.current) return;
    const layer = layerRef.current;
    layer.clearLayers();
    const q = query.trim().toLowerCase();
    const visible = MAP_MARKERS.filter((m) => {
      if (category !== "all" && m.category !== category) return false;
      if (hideFound && found.has(m.id)) return false;
      if (q && !`${m.name} ${m.area}`.toLowerCase().includes(q)) return false;
      return true;
    });
    for (const m of visible) {
      const isFound = found.has(m.id);
      const marker = L.circleMarker([m.y, m.x], {
        radius: 5,
        color: "#ffffff",
        weight: 1.5,
        fillColor: isFound ? "#be185d" : "#131313",
        fillOpacity: isFound ? 1 : 0.85,
      });
      marker.bindTooltip(`${m.name} — ${m.area}`, {
        direction: "top",
        offset: [0, -6],
      });
      marker.on("click", () => setSelected(m));
      marker.addTo(layer);
    }
    setVisibleCount(visible.length);
  }, [ready, category, query, hideFound, found]);

  const toggleFound = (id: string) => {
    setFound((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        localStorage.setItem(FOUND_KEY, JSON.stringify([...next]));
      } catch {
        /* Storage full or blocked; the in-memory state still works. */
      }
      return next;
    });
  };

  const resetView = () => {
    mapInstance.current?.fitBounds(initialBounds());
  };

  const toggleFullscreen = () => {
    const el = wrapperRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void el.requestFullscreen?.();
    }
  };

  const filters = (
    <div className="hud-panel space-y-4 p-4">
      <div>
        <p className="label text-muted">Category</p>
        <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Filter places by category">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-current={category === c.id}
              onClick={() => setCategory(c.id)}
              className="chip hud-chip"
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label htmlFor="map-search" className="label text-muted">
          Search places
        </label>
        <input
          id="map-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a place or district"
          className="mt-2 h-11 w-full rounded-lg border border-line bg-card px-3 text-[15px] text-text placeholder:text-muted focus:border-accent"
        />
      </div>
      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[15px] text-text">
        <input
          type="checkbox"
          checked={hideFound}
          onChange={(e) => setHideFound(e.target.checked)}
          className="h-5 w-5 accent-accent"
        />
        Hide places I have found
      </label>
      <div>
        <p className="hud-readout text-[22px] leading-none text-text" aria-live="polite">
          {found.size} / {MAP_MARKERS.length} found
        </p>
        <p className="mt-1 text-[13px] text-muted">
          Showing {visibleCount} of {MAP_MARKERS.length} places
        </p>
        <div
          className="mt-2 h-1 overflow-hidden rounded-full bg-surface"
          role="progressbar"
          aria-valuenow={found.size}
          aria-valuemin={0}
          aria-valuemax={MAP_MARKERS.length}
          aria-label="Places found"
        >
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-200"
            style={{ width: `${(found.size / MAP_MARKERS.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="btn-secondary md:hidden"
          aria-expanded={drawerOpen}
        >
          Filters
        </button>
        <button type="button" onClick={resetView} className="btn-secondary">
          Reset view
        </button>
        <button type="button" onClick={toggleFullscreen} className="btn-secondary">
          Fullscreen
        </button>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
        <div className="hidden lg:block">{filters}</div>
        <div ref={wrapperRef} className="min-w-0">
          <div
            ref={mapRef}
            role="application"
            aria-label="Interactive map of Leonida, GTA 6. Drag to pan, scroll to zoom."
            className="hud-panel h-[420px] w-full overflow-hidden md:h-[600px]"
          />
        </div>
      </div>

      {selected && (
        <div className="hud-panel mt-4 p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-[19px] font-bold leading-snug">{selected.name}</h3>
              <p className="mt-1 text-[15px] text-muted">
                {selected.area} · {CATEGORY_LABEL[selected.category]}
              </p>
              <p className="mt-1 text-[13px] text-muted">Position approximate, community mapped.</p>
            </div>
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close place details"
              className="flex min-h-11 min-w-11 items-center justify-center text-text"
            >
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 5l10 10M15 5L5 15" />
              </svg>
            </button>
          </div>
          <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-3 text-[15px] text-text">
            <input
              type="checkbox"
              checked={found.has(selected.id)}
              onChange={() => toggleFound(selected.id)}
              className="h-5 w-5 accent-accent"
            />
            Mark as found
          </label>
        </div>
      )}

      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Map filters">
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setDrawerOpen(false)}
            className="absolute inset-0 h-full w-full cursor-default bg-text/40"
          />
          <div className="absolute inset-y-0 right-0 w-[300px] max-w-[85vw] overflow-y-auto border-l border-line bg-card p-4">
            <div className="flex items-center justify-between">
              <p className="label text-muted">Map filters</p>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close filters"
                className="flex min-h-11 min-w-11 items-center justify-center text-text"
              >
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 5l10 10M15 5L5 15" />
                </svg>
              </button>
            </div>
            <div className="mt-4">{filters}</div>
            <button type="button" onClick={() => setDrawerOpen(false)} className="btn-primary mt-6 w-full">
              Show places
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
