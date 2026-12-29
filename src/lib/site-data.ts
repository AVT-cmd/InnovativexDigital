export type ServiceGroup =
  | "All"
  | "Growth & Web"
  | "Content Studio"
  | "Brand & Creators";

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: string;
  group: Exclude<ServiceGroup, "All">;
  description: string;
  benefit: string;
  deliverables: string[];
}

export type ClientCategory =
  | "All"
  | "Food & Cafes"
  | "Events & Venues"
  | "Music & Creators"
  | "Healthcare & Home"
  | "Auto, Solar & Logistics";

export interface ClientItem {
  id: string;
  number: string;
  name: string;
  industry: string;
  category: Exclude<ClientCategory, "All">;
  logo: string;
  website?: string;
  websiteLabel?: string;
  instagramHandle?: string;
  instagramUrl?: string;
}

export interface IndustryTag {
  code: string;
  name: string;
}

export interface CoreValueItem {
  code: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  focus: string;
}

const RESOLVED_SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://innovativex-digital.vercel.app"
).replace(/\/+$/, "");

const RESOLVED_SITE_DOMAIN = new URL(RESOLVED_SITE_URL).hostname;

export const SITE_CONFIG = {
  name: "Innovate X Digital",
  tagline: "Strategy-Led Digital Growth & Personal Branding.",
  pillarsTagline:
    "Digital Growth · Personal Branding · Creative Studio · Tech & AI.",
  description:
    "Innovate X Digital is a Kothaguda, Hyderabad digital marketing, personal branding, creative production, and web technology agency serving startups, SMEs, enterprises, founders, doctors, and creators across India.",
  url: RESOLVED_SITE_URL,
  domain: RESOLVED_SITE_DOMAIN,
  email:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
    "innovativexdigital@gmail.com",
  phone: "+91 8074 951 015",
  phoneHref: "tel:+918074951015",
  whatsappNumber: "918074951015",
  whatsappHref:
    "https://wa.me/918074951015?text=Hi%20Innovate%20X%20Digital%2C%20I%27d%20like%20to%20discuss%20a%20project.",
  instagramHandle: "@innovate_xdigital",
  instagramUrl: "https://www.instagram.com/innovate_xdigital/",
  stats: {
    happyClients: 180,
    yearsExperience: 11,
    industriesServed: 15,
    corePillars: 4,
  },
  address: {
    street: "101, Dharma Kutir, Kothaguda",
    city: "Hyderabad",
    region: "Telangana",
    postalCode: "500084",
    country: "India",
    full: "101, Dharma Kutir, Kothaguda, Hyderabad, Telangana 500084, India",
  },
} as const;

export const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Our Services", href: "/services" },
  { label: "Creator Program", href: "/creator-program" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

export const MISSION_POINTS = [
  "Build memorable brands.",
  "Generate measurable business growth.",
  "Empower entrepreneurs with powerful personal brands.",
  "Leverage AI and digital innovation for scalable success.",
  "Deliver transparent, ROI-focused marketing solutions.",
] as const;

export const CORE_VALUES: CoreValueItem[] = [
  {
    code: "01",
    title: "Innovation",
    description:
      "Embracing new ideas, AI workflows, and modern digital technologies to keep every client ahead of the curve.",
  },
  {
    code: "02",
    title: "Creativity",
    description:
      "Crafting memorable brand experiences, compelling visual identities, and stories the world actually remembers.",
  },
  {
    code: "03",
    title: "Integrity",
    description:
      "Building long-term trust through radical transparency, honest counsel, and clear performance reporting.",
  },
  {
    code: "04",
    title: "Excellence",
    description:
      "Delivering studio-grade quality without compromise across strategy, content production, and technology.",
  },
  {
    code: "05",
    title: "Growth",
    description:
      "Measuring our success strictly through tangible client outcomes, qualified leads, and sustainable ROI.",
  },
];

export const WHY_CHOOSE_US = [
  { code: "01", title: "Data-Driven Marketing" },
  { code: "02", title: "AI-Powered Strategies" },
  { code: "03", title: "Creative Storytelling" },
  { code: "04", title: "Performance-Focused Execution" },
  { code: "05", title: "Personal Branding Experts" },
  { code: "06", title: "Transparent Reporting" },
  { code: "07", title: "Dedicated Growth Team" },
  { code: "08", title: "End-to-End Digital Solutions" },
] as const;

export const RESULTS_WE_FOCUS_ON = [
  { code: "01", title: "Brand Awareness" },
  { code: "02", title: "Quality Lead Generation" },
  { code: "03", title: "Higher Conversion Rates" },
  { code: "04", title: "Increased Website Traffic" },
  { code: "05", title: "Strong Social Media Presence" },
  { code: "06", title: "Improved Search Rankings" },
  { code: "07", title: "Enhanced Personal Authority" },
  { code: "08", title: "Sustainable Business Growth" },
  { code: "09", title: "Better Return on Investment (ROI)" },
] as const;

export const ALL_INDUSTRIES: IndustryTag[] = [
  { code: "01", name: "Real Estate" },
  { code: "02", name: "Healthcare" },
  { code: "03", name: "Education" },
  { code: "04", name: "Restaurants & Cafes" },
  { code: "05", name: "Hospitality" },
  { code: "06", name: "Fashion & Lifestyle" },
  { code: "07", name: "E-Commerce" },
  { code: "08", name: "Construction" },
  { code: "09", name: "Finance" },
  { code: "10", name: "Startups" },
  { code: "11", name: "Manufacturing" },
  { code: "12", name: "Technology" },
  { code: "13", name: "Personal Brands" },
  { code: "14", name: "Influencers" },
  { code: "15", name: "Corporate Businesses" },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Understand",
    summary:
      "Deep-dive discovery into your business model, target audience, competitors, and commercial growth goals.",
    focus: "Business & Audience",
  },
  {
    number: "02",
    title: "Strategize",
    summary:
      "Architecting a customized digital growth, content, and positioning roadmap tailored to your market.",
    focus: "Custom Roadmap",
  },
  {
    number: "03",
    title: "Create",
    summary:
      "Producing scroll-stopping content, brand creatives, conversion-ready websites, and full-funnel ad assets.",
    focus: "Content, Web & Creative",
  },
  {
    number: "04",
    title: "Launch",
    summary:
      "Executing with precision across the right digital platforms with clean tracking and analytics.",
    focus: "Multi-Platform Execution",
  },
  {
    number: "05",
    title: "Optimize",
    summary:
      "Continuously testing creatives, analyzing audience signals, and refining campaigns to improve performance.",
    focus: "Test & Improve",
  },
  {
    number: "06",
    title: "Scale",
    summary:
      "Maximizing return on investment and accelerating sustainable, long-term brand momentum.",
    focus: "Maximize ROI",
  },
];

export const CLIENTS: ClientItem[] = [
  {
    id: "vishalta",
    number: "01",
    name: "Vishalta",
    industry: "Food",
    category: "Food & Cafes",
    logo: "/images/clients/vishalta.jpg",
    website: "https://milletmagic.co",
    websiteLabel: "milletmagic.co",
    instagramHandle: "@vishalta_superfood",
    instagramUrl: "https://www.instagram.com/vishalta_superfood/",
  },
  {
    id: "telangana-ruchulu",
    number: "02",
    name: "Telangana Ruchulu",
    industry: "Food",
    category: "Food & Cafes",
    logo: "/images/clients/telangana-ruchulu.jpg",
    instagramHandle: "@sri_telangana_ruchulu",
    instagramUrl: "https://www.instagram.com/sri_telangana_ruchulu/",
  },
  {
    id: "sri-padmavathi-events",
    number: "03",
    name: "Sri Padmavathi Events & Caterers",
    industry: "Events & Caterers",
    category: "Events & Venues",
    logo: "/images/clients/sri-padmavathi.jpg",
    instagramHandle: "@sripadmavathi_events_caterers",
    instagramUrl: "https://www.instagram.com/sripadmavathi_events_caterers/",
  },
  {
    id: "dynamic-detailing-studioo",
    number: "04",
    name: "Dynamic Detailing Studioo",
    industry: "Car Detailing Studio",
    category: "Auto, Solar & Logistics",
    logo: "/images/clients/dynamic-detailing.jpg",
    instagramHandle: "@dynamicdetailingstudioo",
    instagramUrl: "https://www.instagram.com/dynamicdetailingstudioo/",
  },
  {
    id: "kypas-solar",
    number: "05",
    name: "Kypas Solar",
    industry: "Solar Service",
    category: "Auto, Solar & Logistics",
    logo: "/images/clients/kypas-solar.jpg",
    instagramHandle: "@kypassolarkurnoolbranch",
    instagramUrl: "https://www.instagram.com/kypassolarkurnoolbranch/",
  },
  {
    id: "kms-convention",
    number: "06",
    name: "KMS Convention",
    industry: "Convention & Resort",
    category: "Events & Venues",
    logo: "/images/clients/kms-convention.jpg",
    instagramHandle: "@kms_convention",
    instagramUrl: "https://www.instagram.com/kms_convention/",
  },
  {
    id: "maahaamc",
    number: "07",
    name: "Maahaamc",
    industry: "Rapper, Music Director, Lyricist",
    category: "Music & Creators",
    logo: "/images/clients/maahaamc.jpg",
    website: "https://maahaamc.com",
    websiteLabel: "maahaamc.com",
    instagramHandle: "@maahaamc",
    instagramUrl: "https://www.instagram.com/maahaamc/",
  },
  {
    id: "lush-castle",
    number: "08",
    name: "Lush Castle",
    industry: "Event Venue",
    category: "Events & Venues",
    logo: "/images/clients/lush-castle.jpg",
    website: "https://lush-castle.com",
    websiteLabel: "lush-castle.com",
    instagramHandle: "@lush.castle",
    instagramUrl: "https://www.instagram.com/lush.castle/",
  },
  {
    id: "band-carvaantimes",
    number: "09",
    name: "Band Carvaantimes",
    industry: "Music Band",
    category: "Music & Creators",
    logo: "/images/clients/band-carvaantimes.jpg",
    instagramHandle: "@andcarvaantimes",
    instagramUrl: "https://www.instagram.com/andcarvaantimes/",
  },
  {
    id: "weather-on-demand",
    number: "10",
    name: "Weather On Demand",
    industry: "Air Conditioning Service",
    category: "Healthcare & Home",
    logo: "/images/clients/weather-on-demand.jpg",
    instagramHandle: "@weatherondemandhvac",
    instagramUrl: "https://www.instagram.com/weatherondemandhvac/",
  },
  {
    id: "coffee-katha",
    number: "11",
    name: "Coffee.Katha",
    industry: "Cafe",
    category: "Food & Cafes",
    logo: "/images/clients/coffee-katha.jpg",
    instagramHandle: "@coffee.katha",
    instagramUrl: "https://www.instagram.com/coffee.katha/",
  },
  {
    id: "krisara",
    number: "12",
    name: "Krisara",
    industry: "Dermatologist",
    category: "Healthcare & Home",
    logo: "/images/clients/krisara.jpg",
    website: "https://www.krisara.in",
    websiteLabel: "krisara.in",
    instagramHandle: "@dr.rashmikareddy",
    instagramUrl: "https://www.instagram.com/dr.rashmikareddy/",
  },
  {
    id: "gettodelivers",
    number: "13",
    name: "Gettodelivers",
    industry: "Delivery Service",
    category: "Auto, Solar & Logistics",
    logo: "/images/clients/gettodelivers.jpg",
    instagramHandle: "@gettodelivers",
    instagramUrl: "https://www.instagram.com/gettodelivers/",
  },
  {
    id: "bhukkad-dhaba",
    number: "14",
    name: "Bhukkad Dhaba",
    industry: "Food",
    category: "Food & Cafes",
    logo: "/images/clients/bhukkad-dhaba.jpg",
    instagramHandle: "@bhukkaddhaba.eu",
    instagramUrl: "https://www.instagram.com/bhukkaddhaba.eu/",
  },
  {
    id: "siri-events-caterings",
    number: "15",
    name: "Siri Events Caterings",
    industry: "Events & Caterings",
    category: "Events & Venues",
    logo: "/images/clients/siri-events.jpg",
    instagramHandle: "@sirieventscaterings",
    instagramUrl: "https://www.instagram.com/sirieventscaterings/",
  },
  {
    id: "vitality-detailing",
    number: "16",
    name: "Vitality Detailing",
    industry: "Car Detailing Studio",
    category: "Auto, Solar & Logistics",
    logo: "/images/clients/vitality-detailing.jpg",
    instagramHandle: "@vitalitydetailing.official",
    instagramUrl: "https://www.instagram.com/vitalitydetailing.official/",
  },
  {
    id: "milletty",
    number: "17",
    name: "Milletty",
    industry: "Food",
    category: "Food & Cafes",
    logo: "/images/clients/milletty.jpg",
    instagramHandle: "@milletty_official",
    instagramUrl: "https://www.instagram.com/milletty_official/",
  },
  {
    id: "nawabs",
    number: "18",
    name: "Nawabs",
    industry: "Music Band",
    category: "Music & Creators",
    logo: "/images/clients/nawabs.jpg",
    instagramHandle: "@vrnawabs",
    instagramUrl: "https://www.instagram.com/vrnawabs/",
  },
  {
    id: "shine-home-care",
    number: "19",
    name: "Shine Home Care",
    industry: "Home Care Services",
    category: "Healthcare & Home",
    logo: "/images/clients/shine-home-care.jpg",
    website: "https://shinehomecare.co.in",
    websiteLabel: "shinehomecare.co.in",
  },
  {
    id: "anagha-balanced-bites",
    number: "20",
    name: "Anagha Balanced Bites",
    industry: "Food",
    category: "Food & Cafes",
    logo: "/images/clients/anagha-balanced-bites.jpg",
  },
  {
    id: "the-nybr",
    number: "21",
    name: "The NYBR",
    industry: "Lifestyle & Community",
    category: "Music & Creators",
    logo: "/images/clients/the-nybr.jpg",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "digital-growth",
    number: "01",
    title: "Digital Growth",
    category: "Acquisition & Search",
    group: "Growth & Web",
    description:
      "Search visibility, paid acquisition on Google, Meta, and YouTube, social calendars, short-form video, and tracked lead generation.",
    benefit: "Builds steady search discovery and qualified buyer inquiries.",
    deliverables: [
      "Performance Marketing",
      "SEO + Local SEO",
      "Social Media Management",
      "Content + Video Marketing",
      "Conversion & Lead Generation",
    ],
  },
  {
    id: "personal-branding",
    number: "02",
    title: "Personal Branding",
    category: "Executive & Public Authority",
    group: "Brand & Creators",
    description:
      "Structured positioning, LinkedIn and Instagram growth, executive content, PR, podcast pitching, and reputation care for leaders.",
    benefit: "Turns domain expertise into credible, recognizable authority.",
    deliverables: [
      "Personal Brand Strategy",
      "LinkedIn & Instagram Growth",
      "Thought Leadership Content",
      "PR, Media & Podcast Positioning",
      "Reputation Management",
    ],
  },
  {
    id: "creative-studio",
    number: "03",
    title: "Creative Studio",
    category: "Identity, Design & Production",
    group: "Content Studio",
    description:
      "Visual identity, corporate collateral, UI/UX and graphic design, motion graphics, product photography, and commercial video production.",
    benefit: "Keeps every visual touchpoint sharp, cohesive, and unmistakable.",
    deliverables: [
      "Brand Identity & Logo",
      "Corporate Branding",
      "UI/UX & Graphic Design",
      "Motion Graphics & Ad Creatives",
      "Photography & Commercial Video",
    ],
  },
  {
    id: "tech-ai",
    number: "04",
    title: "Tech + AI Solutions",
    category: "Engineering & Automation",
    group: "Growth & Web",
    description:
      "Next.js and WordPress websites, WooCommerce storefronts, mobile apps, CRM and WhatsApp API integration, AI chatbots, and dashboards.",
    benefit: "Connects marketing demand directly to fast, automated follow-up.",
    deliverables: [
      "Websites & Landing Pages",
      "E-Commerce Storefronts",
      "Mobile App Development",
      "CRM & WhatsApp API",
      "AI Chatbots & Dashboards",
    ],
  },
];

export interface CaseStudyItem {
  slug: string;
  number: string;
  projectName: string;
  clientName: string;
  industry: string;
  location: string;
  logo: string;
  heroImage: string;
  detailImage: string;
  heroImageAlt: string;
  detailImageAlt: string;
  shortSummary: string;
  overview: string;
  challenge: string;
  solution: string;
  servicesProvided: string[];
  technologiesUsed: string[];
  achievements: string[];
  links: {
    website?: { url: string; label: string };
    instagram?: { url: string; handle: string };
  };
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: "vishalta-millet-magic",
    number: "01",
    projectName: "Vishalta Millet Magic — D2C Superfood Storefront & Digital Brand",
    clientName: "Vishalta Superfood",
    industry: "Food & D2C E-Commerce",
    location: "India",
    logo: "/images/clients/vishalta.jpg",
    heroImage: "/images/case-studies/vishalta-hero-square.webp",
    detailImage: "/images/case-studies/vishalta-hero.webp",
    heroImageAlt:
      "Vishalta Millet Magic brand mark featured on the milletmagic.co D2C superfood storefront",
    detailImageAlt:
      "Vishalta Millet Magic product campaign graphic showcasing flattened rice poha",
    shortSummary:
      "Launched a WooCommerce D2C storefront and unified digital brand presence showcasing Vishalta's millet, poha, and murmura superfood lineup.",
    overview:
      "Vishalta Superfood needed a direct-to-consumer digital storefront that could present its millet, poha, and murmura health-food catalog clearly while strengthening brand recognition across search and social channels.",
    challenge:
      "Shoppers discovering traditional millet-based foods online need clear dietary context and effortless product discovery to move from browsing on social media to placing an order.",
    solution:
      "We delivered a structured WooCommerce storefront on WordPress with Elementor, pairing goal-oriented product browsing and mobile-responsive layouts with cohesive visual branding tied directly to Vishalta's Instagram presence.",
    servicesProvided: [
      "E-Commerce Website Development",
      "Product Catalog Architecture",
      "Brand Storytelling & Visual Identity",
      "On-Page & Product SEO",
      "Instagram Brand Presence",
    ],
    technologiesUsed: [
      "WordPress",
      "WooCommerce",
      "Elementor",
      "Responsive Web Design",
      "Technical SEO",
    ],
    achievements: [
      "Launched a live WooCommerce D2C storefront at milletmagic.co showcasing Vishalta's millet, poha, and murmura superfood range.",
      "Structured goal-oriented product browsing so shoppers can discover superfoods aligned with their dietary needs.",
      "Unified digital visual identity across the e-commerce storefront and official Instagram (@vishalta_superfood).",
      "Delivered a mobile-responsive shopping and inquiry journey across desktop and mobile devices.",
    ],
    links: {
      website: {
        url: "https://milletmagic.co",
        label: "milletmagic.co",
      },
      instagram: {
        url: "https://www.instagram.com/vishalta_superfood/",
        handle: "@vishalta_superfood",
      },
    },
  },
  {
    slug: "krisara-skin-clinic",
    number: "02",
    projectName:
      "Krisara Skin Clinic — Dermatology Web Flagship & Doctor Personal Brand",
    clientName: "Krisara Skin Clinic (Dr. Rashmika Reddy, MD – DVL)",
    industry: "Healthcare & Medical Dermatology",
    location: "Kompally, Hyderabad",
    logo: "/images/clients/krisara.jpg",
    heroImage: "/images/case-studies/krisara-hero.webp",
    detailImage: "/images/case-studies/krisara-detail.webp",
    heroImageAlt:
      "Krisara Skin Clinic hero showcase from the official krisara.in dermatology website",
    detailImageAlt:
      "Krisara Skin Clinic precision dermatology services presentation on krisara.in",
    shortSummary:
      "Built a modern Next.js & React clinic website and doctor personal brand positioning Dr. Rashmika Reddy's dermatology practice across North Hyderabad.",
    overview:
      "Krisara Skin Clinic, led by Dr. Rashmika Reddy (MD – DVL) in Kompally, Hyderabad, needed a credible, patient-friendly web flagship aligned with local search discovery and an authentic doctor personal brand.",
    challenge:
      "Healthcare patients evaluating dermatology clinics search specifically for trusted doctors and clear treatment explanations near their neighborhood before booking a consultation.",
    solution:
      "We engineered a fast, mobile-first Next.js and React clinic site with clearly organized treatment pathways, Kompally and Secunderabad local SEO metadata, and direct linkage to Dr. Rashmika Reddy's official Instagram profile.",
    servicesProvided: [
      "Custom Website Design & Development",
      "Doctor Personal Branding",
      "Medical Treatment Content Architecture",
      "Local SEO (Kompally & Secunderabad)",
      "Instagram Positioning",
    ],
    technologiesUsed: [
      "Next.js",
      "React",
      "Modern Mobile-First UI",
      "Local SEO & Metadata Architecture",
    ],
    achievements: [
      "Built and launched a fast Next.js & React clinic website at krisara.in representing Dr. Rashmika Reddy's dermatology practice.",
      "Organized clear patient-friendly service pathways for Hair Fall (PRP/GFC), Acne, Scar Revision, Skin Lightening, and Anti-Ageing.",
      "Aligned local search metadata to serve patients across Kompally, Suchitra, Medchal, and Alwal in Hyderabad.",
      "Connected the clinic's digital flagship seamlessly with Dr. Rashmika Reddy's official Instagram (@dr.rashmikareddy).",
    ],
    links: {
      website: {
        url: "https://www.krisara.in",
        label: "krisara.in",
      },
      instagram: {
        url: "https://www.instagram.com/dr.rashmikareddy/",
        handle: "@dr.rashmikareddy",
      },
    },
  },
  {
    slug: "lush-castle-venue",
    number: "03",
    projectName:
      "Lush Castle — 11-Acre Luxury Farmhouse & Event Venue Digital Showcase",
    clientName: "Lush Castle",
    industry: "Luxury Event Venue & Hospitality",
    location: "Hyderabad, Telangana",
    logo: "/images/clients/lush-castle.jpg",
    heroImage: "/images/case-studies/lush-castle-hero.webp",
    detailImage: "/images/case-studies/lush-castle-detail.webp",
    heroImageAlt:
      "Aerial view of Lush Castle 11-acre private farmhouse and event venue in Hyderabad",
    detailImageAlt:
      "Lush Castle outdoor event grounds and celebration venue in Hyderabad",
    shortSummary:
      "Launched the official venue website and visual hospitality showcase highlighting Lush Castle's 11-acre private farmhouse for stays and celebrations.",
    overview:
      "Lush Castle is an 11-acre private farmhouse and event venue in Hyderabad designed for weekend stays, private parties, and large celebrations. The brand needed a cohesive digital home to convert discovery into direct booking inquiries.",
    challenge:
      "Event venue guests make quick visual judgments on mobile devices and need immediate access to aerial grounds photography, celebration capacity highlights, and direct call options.",
    solution:
      "We built a visual-first WordPress and Elementor venue website centered on responsive aerial and property galleries, direct call and inquiry flows, and consistent storytelling across the website and Instagram.",
    servicesProvided: [
      "Hospitality Website Development",
      "Venue Visual Storytelling",
      "Direct Call & Booking Inquiry Architecture",
      "Social Media Brand Alignment",
      "Local Venue SEO",
    ],
    technologiesUsed: [
      "WordPress",
      "Elementor",
      "Responsive Visual Gallery",
      "Direct Lead Capture Flows",
    ],
    achievements: [
      "Launched the official venue website at lush-castle.com highlighting the 11-acre private farmhouse, lawns, and celebration spaces.",
      "Designed direct call and booking inquiry touchpoints for weekend stays, private parties, and family celebrations.",
      "Harmonized visual venue presentation across the website and official Instagram showcase (@lush.castle).",
      "Delivered a responsive gallery experience tailored for fast venue evaluation on mobile phones.",
    ],
    links: {
      website: {
        url: "https://lush-castle.com",
        label: "lush-castle.com",
      },
      instagram: {
        url: "https://www.instagram.com/lush.castle/",
        handle: "@lush.castle",
      },
    },
  },
];

export interface WorkPlaceholder {
  id: string;
  label: string;
  client: string;
  title: string;
  industry: string;
  services: string[];
  description: string;
  aspect: "wide" | "tall" | "standard";
  motif: "growth-prism" | "editorial-grid" | "signal-orbit";
}

export interface CanvasNode {
  id: string;
  step: string;
  label: string;
  type: string;
  summary: string;
  tags: string[];
}

export interface CanvasWorkflow {
  id: string;
  tab: string;
  headline: string;
  subtitle: string;
  nodes: CanvasNode[];
}

export const FEATURED_WORK_PLACEHOLDERS: WorkPlaceholder[] = [];
export const CANVAS_WORKFLOWS: CanvasWorkflow[] = [];

