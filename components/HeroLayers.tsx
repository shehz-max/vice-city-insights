"use client";

import { useEffect, useRef } from "react";

/*
 * Hero layers, Phase 2. A decorative band under the featured
 * article: four line-art SVG layers (distant skyline, nearer
 * buildings, palms, foreground) that drift at different rates on
 * scroll, the Firewatch pattern at under 200 KB — the four SVGs
 * together are a few kilobytes, no WebGL, no video. The hero
 * photo itself is untouched. Transform only, rAF throttled,
 * passive listener, and completely static under
 * prefers-reduced-motion. aria-hidden: decoration only.
 *
 * Line art follows the site's diagram rules: 1.5px stroke in
 * Text, no fills, no gradients, no glow. The drawing is an
 * abstract Vice City style skyline, not a map and not a copy of
 * any Rockstar art.
 */
const FACTORS = [0.02, 0.05, 0.09, 0.14];

function SkylineBack() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1120 120" preserveAspectRatio="xMidYMax slice" className="h-full w-full">
      <path
        d="M0 120 V78 H36 V58 H72 V82 H110 V46 H150 V70 H190 V88 H230 V60 H268 V80 H310 V52 H350 V74 H392 V90 H430 V64 H470 V84 H512 V56 H552 V76 H592 V92 H632 V66 H672 V82 H712 V54 H752 V72 H792 V88 H832 V62 H872 V80 H912 V50 H952 V70 H992 V86 H1032 V64 H1072 V82 H1120 V120 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function BuildingsMid() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1120 120" preserveAspectRatio="xMidYMax slice" className="h-full w-full">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M60 120 V84 H140 V120" />
        <path d="M180 120 V66 H260 V120" />
        <path d="M200 66 V54 H240 V66" />
        <path d="M420 120 V76 H500 V120" />
        <path d="M560 120 V88 H640 V120" />
        <path d="M700 120 V70 H790 V120" />
        <path d="M860 120 V80 H940 V120" />
        <path d="M980 120 V72 H1060 V120" />
        <path d="M330 120 V96 h28 M330 104 h28" />
        <circle cx="760" cy="58" r="10" />
        <path d="M752 68 L748 96 M768 68 L772 96 M748 96 H772" />
        <path d="M90 96 H110 M90 106 H110 M210 80 H230 M210 92 H230 M450 90 H470 M450 102 H470 M730 84 H760 M730 96 H760 M890 94 H910 M890 104 H910" />
      </g>
    </svg>
  );
}

function Palms() {
  const palm = (x: number) => (
    <g key={x} fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d={`M${x} 120 Q${x + 4} 92 ${x} 72`} />
      <path d={`M${x} 72 Q${x - 22} 58 ${x - 34} 66`} />
      <path d={`M${x} 72 Q${x - 12} 52 ${x - 28} 50`} />
      <path d={`M${x} 72 Q${x + 2} 50 ${x - 8} 44`} />
      <path d={`M${x} 72 Q${x + 18} 52 ${x + 30} 50`} />
      <path d={`M${x} 72 Q${x + 24} 60 ${x + 36} 68`} />
    </g>
  );
  return (
    <svg aria-hidden="true" viewBox="0 0 1120 120" preserveAspectRatio="xMidYMax slice" className="h-full w-full">
      {palm(150)}
      {palm(560)}
      {palm(960)}
    </svg>
  );
}

function Foreground() {
  return (
    <svg aria-hidden="true" viewBox="0 0 1120 120" preserveAspectRatio="xMidYMax slice" className="h-full w-full">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M0 118 H1120" />
        <path d="M80 118 h24 M180 118 h24 M280 118 h24 M380 118 h24 M480 118 h24 M580 118 h24 M680 118 h24 M780 118 h24 M880 118 h24 M980 118 h24" />
        <path d="M340 118 v-14 M340 104 h10" />
        <path d="M740 118 v-18 M740 100 h12" />
        <circle cx="346" cy="100" r="3" />
        <circle cx="746" cy="96" r="3" />
      </g>
    </svg>
  );
}

const LAYERS = [SkylineBack, BuildingsMid, Palms, Foreground];
const OPACITIES = [0.2, 0.4, 0.6, 0.9];

export default function HeroLayers() {
  const bandRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const band = bandRef.current;
      if (!band) return;
      const rect = band.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;
      const progress = rect.top + rect.height / 2 - window.innerHeight / 2;
      layerRefs.current.forEach((el, i) => {
        if (!el) return;
        const shift = Math.max(-12, Math.min(12, -progress * FACTORS[i]));
        el.style.transform = `translateY(${shift.toFixed(1)}px)`;
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={bandRef} aria-hidden="true" className="hero-layers h-20 text-text md:h-[120px]">
      {LAYERS.map((Layer, i) => (
        <div
          key={i}
          ref={(el) => {
            layerRefs.current[i] = el;
          }}
          className="hero-layer"
          style={{ opacity: OPACITIES[i] }}
        >
          <Layer />
        </div>
      ))}
    </div>
  );
}
