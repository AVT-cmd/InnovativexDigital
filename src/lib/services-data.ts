export type ServiceIconKey =
  | "megaphone"
  | "search"
  | "share2"
  | "video"
  | "barchart"
  | "compass"
  | "usercheck"
  | "pentool"
  | "mic"
  | "shield"
  | "palette"
  | "briefcase"
  | "layers"
  | "zap"
  | "camera"
  | "globe"
  | "shoppingbag"
  | "smartphone"
  | "message"
  | "bot";

export interface PillarServiceCard {
  id: string;
  title: string;
  description: string;
  tags: string[];
  iconKey: ServiceIconKey;
  enquiryLabel: string;
}

export interface ServicePillar {
  id: "digital-growth" | "personal-branding" | "creative-studio" | "tech-ai";
  number: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  idealFor: string[];
  image: string;
  imageAlt: string;
  imageCaption: string;
  accent: "green" | "gold";
  surface: "white" | "muted";
  enquiryValue: string;
  bookingTopic: string;
  primaryCtaLabel: string;
  services: PillarServiceCard[];
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "digital-growth",
    number: "01",
    navLabel: "Digital Growth",
    eyebrow: "Pillar 01 · Acquisition & Visibility",
    title: "Digital Growth",
    description:
      "Search visibility, paid media, and content calendars structured around trackable lead generation and honest monthly reporting — built to bring steady buyer intent to your business.",
    idealFor: ["Startups & SMEs", "Clinics & Local Brands", "D2C & E-Commerce"],
    image: "/images/services/pillar-digital-growth.jpg",
    imageAlt:
      "Innovative X Digital — Digital Growth visual representing search, paid acquisition, and conversion architecture",
    imageCaption: "Search, paid campaigns & conversion tracking",
    accent: "green",
    surface: "white",
    enquiryValue: "Digital Growth (SEO & Performance Ads)",
    bookingTopic: "Digital Growth Strategy",
    primaryCtaLabel: "Plan Your Growth Strategy",
    services: [
      {
        id: "performance-marketing",
        title: "Performance Marketing",
        description:
          "Structured Google Search, Display, YouTube, and Meta ad campaigns built around clean conversion tracking and cost-per-lead discipline.",
        tags: ["Google Ads", "Meta Ads", "YouTube PPC"],
        iconKey: "megaphone",
        enquiryLabel: "Performance Marketing",
      },
      {
        id: "seo-local-search",
        title: "SEO & Local Search",
        description:
          "Technical audits, on-page structure, schema markup, and Google Business optimization tailored for Hyderabad and regional search discovery.",
        tags: ["Technical SEO", "Local SEO", "Google Maps"],
        iconKey: "search",
        enquiryLabel: "SEO & Local Search",
      },
      {
        id: "social-media-management",
        title: "Social Media Management",
        description:
          "Channel strategy, consistent editorial calendars, copywriting, and community responsiveness across Instagram, LinkedIn, and Facebook.",
        tags: ["Content Calendar", "Community", "Reporting"],
        iconKey: "share2",
        enquiryLabel: "Social Media Management",
      },
      {
        id: "content-video-marketing",
        title: "Short-Form Content & Video Marketing",
        description:
          "Scripted Reels, YouTube Shorts, and educational carousels designed to communicate product value clearly in the first three seconds.",
        tags: ["Reels & Shorts", "Carousels", "Storytelling"],
        iconKey: "video",
        enquiryLabel: "Short-Form Content & Video Marketing",
      },
      {
        id: "conversion-lead-generation",
        title: "Conversion & Lead Generation",
        description:
          "Dedicated campaign landing journeys, inquiry routing, and plain-English monthly reporting focused on qualified leads rather than vanity metrics.",
        tags: ["Lead Funnels", "Attribution", "Monthly Reports"],
        iconKey: "barchart",
        enquiryLabel: "Conversion & Lead Generation",
      },
    ],
  },
  {
    id: "personal-branding",
    number: "02",
    navLabel: "Personal Branding",
    eyebrow: "Pillar 02 · Executive & Public Authority",
    title: "Personal Branding",
    description:
      "People evaluate the leader behind the logo before they inquire. We organize all nine facets of personal positioning — from narrative blueprint to PR and reputation care — into one discreet execution cadence.",
    idealFor: [
      "Founders & CEOs",
      "Doctors & Consultants",
      "Politicians & Public Leaders",
      "Coaches & Speakers",
    ],
    image: "/images/services/pillar-personal-branding.jpg",
    imageAlt:
      "Innovative X Digital — Personal Branding visual representing executive authority, PR, and thought leadership",
    imageCaption: "Positioning, executive content & reputation stewardship",
    accent: "gold",
    surface: "muted",
    enquiryValue: "Personal Branding",
    bookingTopic: "Personal Branding Consultation",
    primaryCtaLabel: "Build Your Authority Plan",
    services: [
      {
        id: "brand-strategy-narrative",
        title: "Personal Brand Strategy & Narrative",
        description:
          "Defining your core positioning, audience pillars, tone of voice, and visual direction so every channel reinforces the same message.",
        tags: ["Positioning", "Narrative", "Voice Guide"],
        iconKey: "compass",
        enquiryLabel: "Personal Brand Strategy & Narrative",
      },
      {
        id: "linkedin-instagram-growth",
        title: "LinkedIn & Instagram Growth",
        description:
          "Profile architecture, headline positioning, bio refinement, and steady publishing cadences tailored to decision-makers and public audiences.",
        tags: ["LinkedIn Growth", "Instagram Branding", "Bio Audit"],
        iconKey: "usercheck",
        enquiryLabel: "LinkedIn & Instagram Growth",
      },
      {
        id: "thought-leadership-content",
        title: "Thought Leadership & Executive Content",
        description:
          "Done-for-you editorial scripts, long-form LinkedIn insights, carousels, and talking-head reel production built from quick voice briefs.",
        tags: ["Thought Leadership", "Executive Scripts", "Carousels"],
        iconKey: "pentool",
        enquiryLabel: "Thought Leadership & Executive Content",
      },
      {
        id: "pr-media-podcast",
        title: "PR, Media & Podcast Positioning",
        description:
          "Curated press outreach, podcast guest pitching, and public speaking brand materials that expand credibility beyond your own feeds.",
        tags: ["PR & Media", "Podcast Pitching", "Public Speaking"],
        iconKey: "mic",
        enquiryLabel: "PR, Media & Podcast Positioning",
      },
      {
        id: "online-reputation-management",
        title: "Online Reputation Management",
        description:
          "Ongoing search sentiment monitoring, authoritative profile alignment, and disciplined response guidance to protect long-term trust.",
        tags: ["Search Presence", "Credibility", "Monitoring"],
        iconKey: "shield",
        enquiryLabel: "Online Reputation Management",
      },
    ],
  },
  {
    id: "creative-studio",
    number: "03",
    navLabel: "Creative Studio",
    eyebrow: "Pillar 03 · Identity, Design & Production",
    title: "Creative Studio",
    description:
      "Cohesive visual systems, commercial shoots, and performance-ready ad assets crafted under one roof — so your website, packaging, films, and social feeds speak the same design language.",
    idealFor: [
      "New Brand Launches",
      "Hospitality & Food",
      "D2C & Corporate Teams",
    ],
    image: "/images/services/pillar-creative-studio.jpg",
    imageAlt:
      "Innovative X Digital — Creative Studio visual representing brand identity, cinematography, and motion design",
    imageCaption: "Brand identity systems, studio shoots & motion craft",
    accent: "green",
    surface: "white",
    enquiryValue: "Creative Studio (Branding, Video & Design)",
    bookingTopic: "Creative Studio Brief",
    primaryCtaLabel: "Discuss a Creative Brief",
    services: [
      {
        id: "brand-identity-logo",
        title: "Brand Identity & Logo Design",
        description:
          "Original logo marks, typography pairings, color palettes, and usage guidelines designed to remain sharp from favicon to storefront signage.",
        tags: ["Logo Design", "Identity System", "Guidelines"],
        iconKey: "palette",
        enquiryLabel: "Brand Identity & Logo Design",
      },
      {
        id: "corporate-branding-collateral",
        title: "Corporate Branding & Collateral",
        description:
          "Investor pitch decks, company profiles, packaging layouts, event collateral, and stationery built for consistent real-world presentation.",
        tags: ["Corporate Branding", "Pitch Decks", "Packaging"],
        iconKey: "briefcase",
        enquiryLabel: "Corporate Branding & Collateral",
      },
      {
        id: "ui-ux-graphic-design",
        title: "UI/UX & Graphic Design",
        description:
          "Wireframes, mobile-first interface design, campaign posters, and modular social design templates engineered for clarity and visual polish.",
        tags: ["UI/UX Design", "Graphic Design", "Templates"],
        iconKey: "layers",
        enquiryLabel: "UI/UX & Graphic Design",
      },
      {
        id: "motion-graphics-ad-creatives",
        title: "Motion Graphics & Ad Creatives",
        description:
          "Kinetic typography, animated explainers, and structured A/B ad creative packs built for Meta, Google Display, and YouTube campaigns.",
        tags: ["Motion Graphics", "Ad Creatives", "Explainers"],
        iconKey: "zap",
        enquiryLabel: "Motion Graphics & Ad Creatives",
      },
      {
        id: "photography-commercial-video",
        title: "Product Photography & Commercial Video",
        description:
          "Concept development, scripting, studio or on-location shoots, color grading, and sound design for food, D2C, clinics, and hospitality venues.",
        tags: ["Product Shoots", "Commercial Film", "Post-Production"],
        iconKey: "camera",
        enquiryLabel: "Product Photography & Commercial Video",
      },
    ],
  },
  {
    id: "tech-ai",
    number: "04",
    navLabel: "Tech & AI",
    eyebrow: "Pillar 04 · Engineering & Automation",
    title: "Technology & AI Solutions",
    description:
      "Campaigns only compound when the website, checkout, CRM, and follow-up workflows keep pace. We engineer fast digital flagships and practical automation pipelines that eliminate dropped leads.",
    idealFor: [
      "Service Businesses",
      "D2C Storefronts",
      "High-Volume Lead Teams",
    ],
    image: "/images/services/pillar-tech-ai.jpg",
    imageAlt:
      "Innovative X Digital — Technology and AI Solutions visual representing web engineering, CRM, and workflow automation",
    imageCaption: "Web engineering, CRM pipelines & WhatsApp/AI automation",
    accent: "green",
    surface: "muted",
    enquiryValue: "Tech + AI (Websites, E-Commerce, Apps, CRM)",
    bookingTopic: "Tech & AI Architecture Call",
    primaryCtaLabel: "Scope Your Build",
    services: [
      {
        id: "custom-websites-landing",
        title: "Custom Websites & Landing Pages",
        description:
          "Fast, mobile-first Next.js and WordPress sites structured for clean SEO indexing, security headers, accessibility, and direct inquiry conversion.",
        tags: ["Next.js", "WordPress", "Landing Pages"],
        iconKey: "globe",
        enquiryLabel: "Custom Websites & Landing Pages",
      },
      {
        id: "ecommerce-storefronts",
        title: "E-Commerce Storefronts",
        description:
          "Catalog architecture, smooth mobile checkout flows, and WooCommerce or custom D2C online stores tailored for browse-to-order clarity.",
        tags: ["WooCommerce", "D2C Stores", "Catalog UX"],
        iconKey: "shoppingbag",
        enquiryLabel: "E-Commerce Storefronts",
      },
      {
        id: "mobile-app-development",
        title: "Mobile App Development",
        description:
          "Intuitive iOS and Android customer applications connecting bookings, loyalty, notifications, and streamlined digital service delivery.",
        tags: ["iOS & Android", "UI Architecture", "API Sync"],
        iconKey: "smartphone",
        enquiryLabel: "Mobile App Development",
      },
      {
        id: "crm-whatsapp-api",
        title: "CRM & WhatsApp API Integration",
        description:
          "Automatic lead capture into your sales pipeline paired with official WhatsApp API acknowledgments and follow-up reminders.",
        tags: ["CRM Integration", "WhatsApp API", "Lead Routing"],
        iconKey: "message",
        enquiryLabel: "CRM & WhatsApp API Integration",
      },
      {
        id: "ai-chatbots-dashboards",
        title: "AI Chatbots, Automation & Dashboards",
        description:
          "Round-the-clock inquiry qualification assistants, workflow automation between tools, and centralized reporting dashboards for ad spend and leads.",
        tags: ["AI Chatbots", "Automation", "Dashboards"],
        iconKey: "bot",
        enquiryLabel: "AI Chatbots, Automation & Dashboards",
      },
    ],
  },
];
