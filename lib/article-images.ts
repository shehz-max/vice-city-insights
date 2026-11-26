/*
 * Article images. One AI-generated cartoon cel-shaded
 * illustration per article, self hosted in public/images/,
 * human-eye verified against the quality gate, topic-matched
 * to its article, all 35 images in one consistent GTA key-art
 * style: bold flat colours, thick clean outlines, hot pink,
 * turquoise and sunset orange. No visible credits are rendered
 * anywhere on the site, AI images have no photographers. Alt
 * text describes the scene as stylized cartoon art in a Vice
 * City style, never a claim it is a GTA 6 screenshot or a real
 * place. Never an AI-generated map, never a Rockstar frame,
 * never a leaked image. All 34 articles have an entry; no
 * article falls back to a generic figure.
 * The image manifest is files/Phase2-Image-Manifest.md.
 */
export type ArticleImage = {
  src: string;
  alt: string;
  /*
   * Optional object-position for the 16 by 9 display crop.
   * Default is centre. Set it only when the centre crop misses
   * the subject — verified by viewing the rendered crop, never
   * guessed. Format is CSS object-position, e.g. "50% 85%".
   */
  position?: string;
};

export const ARTICLE_IMAGES: Record<string, ArticleImage> = {
  "gta-6-mission-list": {
    src: "/images/gta-6-mission-list.webp",
    alt: "Stylized cartoon illustration, Vice City style: sun-drenched boulevard at golden hour, palm trees, pastel Art Deco buildings, classic cars, two distant silhouetted figures walking away",
  },
  "gta-6-map-leonida-regions": {
    src: "/images/gta-6-map-leonida-regions.webp",
    alt: "Stylized cartoon illustration, Vice City style: aerial view of a coastal city skyline at sunset over the bay",
  },
  "gta-6-endings-explained": {
    src: "/images/gta-6-endings-explained.webp",
    alt: "Stylized cartoon illustration, Vice City style: city crossroads at night from above, car light trails on wet streets",
  },
  "gta-6-how-to-make-money": {
    src: "/images/gta-6-how-to-make-money.webp",
    alt: "Stylized cartoon illustration: open leather briefcase overflowing with neat stacks of blank banknotes on a dark wooden table",
  },
  "gta-6-cheats-verified-codes": {
    src: "/images/gta-6-cheats-verified-codes.webp",
    alt: "Stylized cartoon illustration: close-up of a retro arcade joystick with glowing neon buttons in a dark arcade",
  },
  "gta-6-characters-jason-lucia-full-cast": {
    src: "/images/gta-6-characters-jason-lucia-full-cast.webp",
    alt: "Stylized cartoon illustration, Vice City style: two people seen from behind as silhouettes walking down a city street at sunset",
  },
  "gta-6-pc-release-date": {
    src: "/images/gta-6-pc-release-date.webp",
    alt: "Stylized cartoon illustration: high-end gaming PC with glowing orange fans beside a monitor in a dark room",
  },
  "gta-6-release-date-platforms-price-editions": {
    src: "/images/gta-6-release-date-platforms-price-editions.webp",
    alt: "Stylized cartoon illustration: modern white game console with a generic wireless controller on a wooden table in a bright living room",
  },
  "gta-6-side-missions-strangers-and-freaks": {
    src: "/images/gta-6-side-missions-strangers-and-freaks.webp",
    alt: "Stylized cartoon illustration, Vice City style: carnival parade performer in a colourful feathered costume dancing in a sunny street",
  },
  "gta-6-standard-vs-ultimate-edition": {
    src: "/images/gta-6-standard-vs-ultimate-edition.webp",
    alt: "Stylized cartoon illustration: dark luxury sports car at a brightly lit gas station at night, neon reflections on wet asphalt",
  },
  "gta-6-download-size-preload-guide": {
    src: "/images/gta-6-download-size-preload-guide.webp",
    alt: "Stylized cartoon illustration: young man holding a gamepad, gaming in a cosy living room at night, TV glow",
  },
  "gta-6-vice-city-map-guide": {
    src: "/images/gta-6-vice-city-map-guide.webp",
    alt: "Stylized cartoon illustration, Vice City style: pastel Art Deco hotel on a beachfront street in daytime, palm trees, a yellow taxi",
  },
  "gta-6-leonida-keys-guide": {
    src: "/images/gta-6-leonida-keys-guide.webp",
    alt: "Stylized cartoon illustration: long overseas highway bridge over turquoise tropical water to a small island",
  },
  "gta-6-grassrivers-port-gellhorn-ambrosia-mount-kalaga-guide": {
    src: "/images/gta-6-grassrivers-port-gellhorn-ambrosia-mount-kalaga-guide.webp",
    alt: "Stylized cartoon illustration: aerial view of a vast mangrove forest and winding waterways, an airboat gliding through the swamp at golden hour",
  },
  "gta-6-story-explained": {
    src: "/images/gta-6-story-explained.webp",
    alt: "Stylized cartoon illustration, Vice City style: lone figure seen from behind walking along a riverside urban promenade at sunset, city skyline across the water",
  },
  "gta-6-voice-actors-full-cast": {
    src: "/images/gta-6-voice-actors-full-cast.webp",
    alt: "Stylized cartoon illustration: close-up of a professional studio condenser microphone with a pop filter in a dark recording studio",
  },
  "gta-6-how-long-to-beat": {
    src: "/images/gta-6-how-long-to-beat.webp",
    alt: "Stylized cartoon illustration: brass hourglass with sand running on a dark wooden table, moody side light",
  },
  "gta-6-beginner-guide-first-10-hours": {
    src: "/images/gta-6-beginner-guide-first-10-hours.webp",
    alt: "Stylized cartoon illustration: two hands holding a generic black game controller, top view, dark background",
  },
  "gta-6-best-settings-performance-guide": {
    src: "/images/gta-6-best-settings-performance-guide.webp",
    alt: "Stylized cartoon illustration: curved gaming monitor with a glowing RGB keyboard and a PC tower on a desk in a dark room",
  },
  "gta-6-wanted-level-heat-system": {
    src: "/images/gta-6-wanted-level-heat-system.webp",
    alt: "Stylized cartoon illustration: generic American police car with flashing red and blue lights speeding down a city road at night, rain-soaked street",
  },
  "gta-6-reviews-metacritic-performance-bugs": {
    src: "/images/gta-6-reviews-metacritic-performance-bugs.webp",
    alt: "Stylized cartoon illustration: generic game controller beside a mechanical keyboard on a dark desk, moody light",
  },
  "gta-6-online-what-we-know": {
    src: "/images/gta-6-online-what-we-know.webp",
    alt: "Stylized cartoon illustration: three friends wearing gaming headsets playing together in a dark room lit by neon pink and blue light",
  },
  "gta-6-leaks-rumours-real-fake": {
    src: "/images/gta-6-leaks-rumours-real-fake.webp",
    alt: "Stylized cartoon illustration: magnifying glass on a desk beside blank paper sheets and crumpled paper balls, detective mood",
  },
  "gta-6-sales-preorders-launch-numbers": {
    src: "/images/gta-6-sales-preorders-launch-numbers.webp",
    alt: "Stylized cartoon illustration: crowd of people queuing outside a colourful storefront at dusk in a city",
  },
  "gta-6-collectibles-guide": {
    src: "/images/gta-6-collectibles-guide.webp",
    alt: "Stylized cartoon illustration: pink plastic flamingo lawn figurine against a teal wall",
  },
  "gta-6-all-vehicles": {
    src: "/images/gta-6-all-vehicles.webp",
    alt: "Stylized cartoon illustration: daytime car meet, a silver sports coupe, a blue sedan and a yellow sports car parked together",
  },
  "gta-6-weapons-guide": {
    src: "/images/gta-6-weapons-guide.webp",
    alt: "Stylized cartoon illustration: gun shop counter with a display wall of generic cartoon weapons on a rack, warm shop light",
  },
  "gta-6-trophies-guide": {
    src: "/images/gta-6-trophies-guide.webp",
    alt: "Stylized cartoon illustration: golden trophy cups and medals on a shelf, warm celebratory light",
  },
  "gta-6-radio-music-guide": {
    src: "/images/gta-6-radio-music-guide.webp",
    alt: "Stylized cartoon illustration: retro car radio and boombox with floating music notes, neon pink and turquoise",
  },
  "gta-6-phone-apps-guide": {
    src: "/images/gta-6-phone-apps-guide.webp",
    alt: "Stylized cartoon illustration: smartphone showing a grid of colourful abstract app icons",
  },
  "gta-6-gangs-factions-guide": {
    src: "/images/gta-6-gangs-factions-guide.webp",
    alt: "Stylized cartoon illustration, Vice City style: street corner at dusk with a small crew of figures seen from behind as silhouettes",
  },
  "gta-6-robberies-guide": {
    src: "/images/gta-6-robberies-guide.webp",
    alt: "Stylized cartoon illustration: bank vault door slightly open with gold bars and a duffel bag inside",
  },
  "gta-6-easter-eggs-guide": {
    src: "/images/gta-6-easter-eggs-guide.webp",
    alt: "Stylized cartoon illustration: glowing egg nest on a radio tower at night with a small UFO in the starry sky",
  },
  "gta-6-shops-fences-safehouses-guide": {
    src: "/images/gta-6-shops-fences-safehouses-guide.webp",
    alt: "Stylized cartoon illustration, Vice City style: colourful shopping street with clothing, gun and pawn shop storefronts, daytime",
  },
};

export function articleImage(slug: string): ArticleImage | null {
  return ARTICLE_IMAGES[slug] ?? null;
}
