/**
 * AdSense slot map — documented positions only.
 *
 * AdSense is NOT approved yet, so NO slot container is rendered anywhere
 * in this build: no empty grey boxes, no ad script, Auto Ads off.
 * When AdSense is approved, each slot below becomes a fixed-height
 * 250px container (300x250 rectangle), Surface background, 1px border,
 * muted "Advertisement" label, rendered only when the slot is live.
 *
 * Home, 2 slots max:
 *   H1  In-feed, after the 6th Latest item (after row 2).
 *   H2  In-feed, after the Most searched list, before the footer.
 * Article, 3 slots max:
 *   A1  In-article, after the direct answer box (~200 words in), every article.
 *   A2  In-article, 50-60% scroll depth, between H2 sections,
 *       articles over 1,000 words only.
 *   A3  Display rectangle, end of article, after FAQ and sources,
 *       articles over 600 words only.
 * No slot on hub, search, FAQ, map, checklist, About, Contact or
 * rumours pages at launch. No anchor, vignette or sticky ads.
 * Safe density target: 20% or less of viewport pixels on mobile,
 * 30% or less on desktop.
 */
export const ADSENSE_SLOT_HEIGHT_PX = 250;

export const ADSENSE_AUTO_ADS = false;

export const ADSENSE_SLOTS = {
  home: [
    {
      id: "H1",
      format: "in-feed",
      position: "After the 6th Latest item (after row 2)",
      heightPx: ADSENSE_SLOT_HEIGHT_PX,
    },
    {
      id: "H2",
      format: "in-feed",
      position: "After the Most searched list, before the footer",
      heightPx: ADSENSE_SLOT_HEIGHT_PX,
    },
  ],
  article: [
    {
      id: "A1",
      format: "in-article",
      position: "After the direct answer box, about 200 words in",
      heightPx: ADSENSE_SLOT_HEIGHT_PX,
      everyArticle: true,
    },
    {
      id: "A2",
      format: "in-article",
      position: "50 to 60 percent scroll depth, between H2 sections",
      heightPx: ADSENSE_SLOT_HEIGHT_PX,
      minWords: 1000,
    },
    {
      id: "A3",
      format: "display",
      position: "End of article, after FAQ and sources",
      heightPx: ADSENSE_SLOT_HEIGHT_PX,
      minWords: 600,
    },
  ],
} as const;
