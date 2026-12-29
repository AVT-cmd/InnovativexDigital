export interface HeroStudioScene {
  id: string;
  label: string;
  projectTitle: string;
  caption: string;
  href: string;
  image: string;
  imageAlt: string;
  imageFit: "cover" | "contain";
  surfaceClass: string;
}

/**
 * Centralized Hero Media Configuration.
 *
 * Flip `hasStudioVideo` to `true` after placing genuine Innovate X Digital
 * footage at `public/videos/hero-showreel.mp4` (and optional `.webm`).
 * See `public/videos/README.md` for compression guidelines.
 */
export const HERO_MEDIA_CONFIG = {
  hasStudioVideo: false,
  mp4Src: "/videos/hero-showreel.mp4",
  webmSrc: "/videos/hero-showreel.webm",
  posterSrc: "/images/hero-poster.jpg",
} as const;

export const HERO_STUDIO_SCENES: HeroStudioScene[] = [
  {
    id: "01",
    label: "Brand & Venues",
    projectTitle: "Lush Castle",
    caption: "Hospitality web showcase & digital storytelling",
    href: "/case-studies/lush-castle-venue",
    image: "/images/case-studies/lush-castle-hero.webp",
    imageAlt:
      "Aerial view of Lush Castle 11-acre private farmhouse event venue in Hyderabad",
    imageFit: "cover",
    surfaceClass: "bg-[#0d3320]",
  },
  {
    id: "02",
    label: "Healthcare & Authority",
    projectTitle: "Krisara Skin Clinic",
    caption: "Doctor personal brand & Next.js clinic flagship",
    href: "/case-studies/krisara-skin-clinic",
    image: "/images/case-studies/krisara-hero.webp",
    imageAlt:
      "Krisara Skin Clinic dermatology website and Dr. Rashmika Reddy personal brand",
    imageFit: "contain",
    surfaceClass: "bg-[#1a1615]",
  },
  {
    id: "03",
    label: "D2C & E-Commerce",
    projectTitle: "Vishalta Millet Magic",
    caption: "WooCommerce superfood storefront & identity",
    href: "/case-studies/vishalta-millet-magic",
    image: "/images/case-studies/vishalta-hero-square.webp",
    imageAlt:
      "Vishalta Millet Magic brand mark featured on the milletmagic.co storefront",
    imageFit: "contain",
    surfaceClass: "bg-[#050507]",
  },
];
