export interface ResponsiveImage {
  src: string;
  avifSrcset: string;
  webpSrcset: string;
  width: number;
  height: number;
  alt: string;
}

export interface GameEntry {
  slug: string;
  title: string;
  href: string;
  itchUrl: string;
  priceLabel: string;
  featuredInNav: boolean;
  cover: ResponsiveImage;
}

export interface HeroReelFrame {
  href: string;
  ariaLabel: string;
  image: ResponsiveImage;
}

export const GAMES: readonly GameEntry[] = [
  {
    slug: "beelze-pub",
    title: "Beelze Pub",
    href: "/games/beelze-pub",
    itchUrl: "https://renhetstudio.itch.io/beelze-pub",
    priceLabel: "Free",
    featuredInNav: true,
    cover: {
      src: "/beelze-pub/beelze-pub-keyart.png",
      avifSrcset:
        "/optimized/beelze-pub-keyart-480.avif 480w, /optimized/beelze-pub-keyart-800.avif 800w, /optimized/beelze-pub-keyart-1200.avif 1200w",
      webpSrcset:
        "/optimized/beelze-pub-keyart-480.webp 480w, /optimized/beelze-pub-keyart-800.webp 800w, /optimized/beelze-pub-keyart-1200.webp 1200w",
      width: 1920,
      height: 980,
      alt: "Beelze Pub key art",
    },
  },
];

export const FEATURED_GAMES: readonly GameEntry[] = GAMES.filter(
  (game) => game.featuredInNav,
);

// Five frames ensure panning one full slide in either direction keeps outer frames visible.
export const HERO_REEL_FRAMES: readonly HeroReelFrame[] = [
  {
    href: "/games/beelze-pub",
    ariaLabel: "About Beelze Pub",
    image: {
      src: "/beelze-pub/screen-customers.jpg",
      avifSrcset:
        "/optimized/screen-customers-480.avif 480w, /optimized/screen-customers-800.avif 800w",
      webpSrcset:
        "/optimized/screen-customers-480.webp 480w, /optimized/screen-customers-800.webp 800w",
      width: 1000,
      height: 563,
      alt: "Regular customers at the Beelze Pub beach bar",
    },
  },
  {
    href: "/games/beelze-pub",
    ariaLabel: "About Beelze Pub",
    image: {
      src: "/beelze-pub/screen-cocktails.jpg",
      avifSrcset:
        "/optimized/screen-cocktails-480.avif 480w, /optimized/screen-cocktails-800.avif 800w, /optimized/screen-cocktails-1200.avif 1200w",
      webpSrcset:
        "/optimized/screen-cocktails-480.webp 480w, /optimized/screen-cocktails-800.webp 800w, /optimized/screen-cocktails-1200.webp 1200w",
      width: 2560,
      height: 1440,
      alt: "Mixing drinks in Beelze Pub",
    },
  },
  {
    href: "/games/beelze-pub",
    ariaLabel: "About Beelze Pub",
    image: {
      src: "/beelze-pub/beelze-pub-keyart.png",
      avifSrcset:
        "/optimized/beelze-pub-keyart-480.avif 480w, /optimized/beelze-pub-keyart-800.avif 800w, /optimized/beelze-pub-keyart-1200.avif 1200w",
      webpSrcset:
        "/optimized/beelze-pub-keyart-480.webp 480w, /optimized/beelze-pub-keyart-800.webp 800w, /optimized/beelze-pub-keyart-1200.webp 1200w",
      width: 1920,
      height: 980,
      alt: "Beelze Pub",
    },
  },
  {
    href: "/games/beelze-pub",
    ariaLabel: "About Beelze Pub",
    image: {
      src: "/beelze-pub/screen-dialogue.jpg",
      avifSrcset:
        "/optimized/screen-dialogue-480.avif 480w, /optimized/screen-dialogue-800.avif 800w, /optimized/screen-dialogue-1200.avif 1200w",
      webpSrcset:
        "/optimized/screen-dialogue-480.webp 480w, /optimized/screen-dialogue-800.webp 800w, /optimized/screen-dialogue-1200.webp 1200w",
      width: 2560,
      height: 1440,
      alt: "Night shift at the Beelze Pub beach bar",
    },
  },
  {
    href: "/games/beelze-pub",
    ariaLabel: "About Beelze Pub",
    image: {
      src: "/beelze-pub/screen-customers.jpg",
      avifSrcset:
        "/optimized/screen-customers-480.avif 480w, /optimized/screen-customers-800.avif 800w",
      webpSrcset:
        "/optimized/screen-customers-480.webp 480w, /optimized/screen-customers-800.webp 800w",
      width: 1000,
      height: 563,
      alt: "Regular customers at the Beelze Pub beach bar",
    },
  },
];
