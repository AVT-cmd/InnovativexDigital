export interface PricingTier {
  id: string;
  tier: "Basic" | "Standard" | "Premium";
  name: string;
  startingPrice: string;
  billingCycle: string;
  summary: string;
  recommended?: boolean;
  features: string[];
}

export interface PricingCategory {
  id: string;
  label: string;
  shortLabel: string;
  enquiryValue: string;
  description: string;
  tiers: PricingTier[];
}

export interface AudienceSegment {
  id: "businesses" | "politicians" | "creators" | "job-seekers";
  title: string;
  subtitle: string;
  description: string;
  services: string[];
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta:
    | {
        kind: "booking";
        label: string;
        topic: string;
      }
    | {
        kind: "link";
        label: string;
        href: string;
      };
}

/**
 * Centralized Pricing Configuration.
 *
 * IMPORTANT: All prices below are temporary indicative placeholders ONLY.
 * Update the `startingPrice`, `billingCycle`, and `features` fields here
 * once final company-approved pricing is confirmed by the business owner.
 */
export const PRICING_META = {
  isPlaceholder: true,
  currency: "INR",
  badgeLabel: "Indicative Starting Ranges",
  disclaimer:
    "Displayed prices are temporary indicative placeholder ranges for planning purposes only and are subject to final scope confirmation after a discovery call. They do not represent final approved quotes.",
} as const;

export const PRICING_CATEGORIES: PricingCategory[] = [
  {
    id: "digital-growth",
    label: "Digital Growth & Marketing",
    shortLabel: "Digital Growth",
    enquiryValue: "Digital Growth (SEO & Performance Ads)",
    description:
      "Monthly acquisition retainers combining SEO, social media, content, and performance advertising.",
    tiers: [
      {
        id: "dg-basic",
        tier: "Basic",
        name: "Growth Starter",
        startingPrice: "₹18,000",
        billingCycle: "/month",
        summary:
          "Essential local visibility and consistent social presence for growing businesses.",
        features: [
          "Local SEO & Google Business Optimization",
          "12 Social Media Posts / Reels per month",
          "Basic Content Calendar & Copywriting",
          "Monthly Performance Summary Report",
        ],
      },
      {
        id: "dg-standard",
        tier: "Standard",
        name: "Growth Engine",
        startingPrice: "₹35,000",
        billingCycle: "/month",
        recommended: true,
        summary:
          "Balanced organic + paid acquisition system designed for steady lead generation.",
        features: [
          "Full Technical + Local SEO Architecture",
          "Google Ads & Meta Ads Management",
          "20 Social Posts + Short-Form Reels",
          "Dedicated Lead Funnel Setup",
          "Bi-Weekly Strategy & ROI Reporting",
        ],
      },
      {
        id: "dg-premium",
        tier: "Premium",
        name: "Scale Partner",
        startingPrice: "₹65,000",
        billingCycle: "/month",
        summary:
          "Full-funnel omnichannel growth team for ambitious brands scaling aggressively.",
        features: [
          "Omnichannel Performance Ads (Google, Meta, YouTube)",
          "Full SEO, Blog & Content Marketing Engine",
          "30+ Studio Creatives & Edited Reels",
          "Dedicated Growth Account Manager",
          "CRM & Dashboard Attribution Setup",
        ],
      },
    ],
  },
  {
    id: "personal-branding",
    label: "Personal Branding",
    shortLabel: "Personal Branding",
    enquiryValue: "Personal Branding",
    description:
      "Executive positioning for founders, doctors, CEOs, coaches, consultants, and public leaders.",
    tiers: [
      {
        id: "pb-basic",
        tier: "Basic",
        name: "Authority Foundation",
        startingPrice: "₹20,000",
        billingCycle: "/month",
        summary:
          "Build a clear narrative and consistent presence on your primary platform.",
        features: [
          "Personal Brand Audit & Strategy Blueprint",
          "LinkedIn OR Instagram Profile Optimization",
          "8 Authority Posts / Short-Form Reels",
          "Monthly Growth & Engagement Review",
        ],
      },
      {
        id: "pb-standard",
        tier: "Standard",
        name: "Executive Presence",
        startingPrice: "₹40,000",
        billingCycle: "/month",
        recommended: true,
        summary:
          "Multi-platform thought leadership crafted to turn expertise into inbound trust.",
        features: [
          "LinkedIn + Instagram Active Growth",
          "Executive Scripting & 16 Reels / Carousels",
          "Thought Leadership Content Calendar",
          "Audience & Online Reputation Monitoring",
          "Bi-Weekly Creative Review Call",
        ],
      },
      {
        id: "pb-premium",
        tier: "Premium",
        name: "Leader & Public Figure",
        startingPrice: "₹75,000",
        billingCycle: "/month",
        summary:
          "End-to-end positioning for CEOs, doctors, politicians, and high-visibility leaders.",
        features: [
          "Full Executive / Leader / Politician Positioning",
          "24+ Multi-Format Videos, Reels & Posts",
          "PR, Media & Podcast Pitching Support",
          "Public Speaking & Constituency Storytelling",
          "Dedicated Personal Brand Team",
        ],
      },
    ],
  },
  {
    id: "creative-studio",
    label: "Creative Studio & Content",
    shortLabel: "Creative Studio",
    enquiryValue: "Creative Studio (Branding, Video & Design)",
    description:
      "Visual identity, social creatives, motion graphics, photography, and commercial video production.",
    tiers: [
      {
        id: "cs-basic",
        tier: "Basic",
        name: "Brand Essentials",
        startingPrice: "₹15,000",
        billingCycle: "/project or mo",
        summary:
          "Sharp starter visuals for new launches, campaigns, and social refreshes.",
        features: [
          "Logo & Mini Brand Identity Kit",
          "10 Branded Social Media Creatives",
          "Performance Ad Creative Variations",
          "Source Files & Social Sizes",
        ],
      },
      {
        id: "cs-standard",
        tier: "Standard",
        name: "Studio Retainer",
        startingPrice: "₹32,000",
        billingCycle: "/month",
        recommended: true,
        summary:
          "Ongoing creative direction, video editing, and product visual storytelling.",
        features: [
          "Full Brand Identity System & Templates",
          "16 Edited Reels, Motion Graphics & Carousels",
          "Studio Product Photography Session",
          "High-CTR Paid Ad Creative Suite",
          "Dedicated Creative Art Direction",
        ],
      },
      {
        id: "cs-premium",
        tier: "Premium",
        name: "Production Flagship",
        startingPrice: "₹60,000",
        billingCycle: "/month",
        summary:
          "Complete corporate branding, commercial shoots, and UI/UX design support.",
        features: [
          "Complete Corporate Branding & Guidelines",
          "Commercial Video Production Shoots",
          "Full Motion Graphics & Campaign Films",
          "UI/UX & Landing Page Design Support",
          "Priority Turnaround & Review Rounds",
        ],
      },
    ],
  },
  {
    id: "tech-ai",
    label: "Websites, E-Commerce & AI Tech",
    shortLabel: "Tech & AI",
    enquiryValue: "Tech + AI (Websites, E-Commerce, Apps, CRM)",
    description:
      "Conversion-ready websites, online stores, WhatsApp API automation, AI chatbots, and dashboards.",
    tiers: [
      {
        id: "ta-basic",
        tier: "Basic",
        name: "Digital Launch",
        startingPrice: "₹25,000",
        billingCycle: "one-time",
        summary:
          "Fast, mobile-first web presence built to convert visitors into inquiries.",
        features: [
          "Conversion Landing Page or 5-Page Website",
          "Responsive Mobile-First UI Design",
          "On-Page SEO Setup & Meta Tags",
          "Secure Contact Form & Email Routing",
        ],
      },
      {
        id: "ta-standard",
        tier: "Standard",
        name: "Growth Flagship",
        startingPrice: "₹55,000",
        billingCycle: "one-time",
        recommended: true,
        summary:
          "Custom Next.js / WordPress flagship or WooCommerce store ready to scale.",
        features: [
          "Custom Next.js / WordPress Site or WooCommerce Store",
          "Technical SEO, Sitemap & Schema Markup",
          "WhatsApp & CRM Lead Integration",
          "Speed Optimization & Core Web Vitals",
          "Post-Launch Handover & Training",
        ],
      },
      {
        id: "ta-premium",
        tier: "Premium",
        name: "Custom Systems & AI",
        startingPrice: "₹1,10,000+",
        billingCycle: "one-time",
        summary:
          "End-to-end digital platforms paired with AI automation and live analytics.",
        features: [
          "Custom Full-Stack Web App / E-Commerce Platform",
          "AI Chatbot & WhatsApp API Automation",
          "Custom Marketing Analytics Dashboard",
          "API & Multi-System CRM Integrations",
          "Priority Support & Security Hardening",
        ],
      },
    ],
  },
];

export const AUDIENCE_SEGMENTS: AudienceSegment[] = [
  {
    id: "businesses",
    title: "Businesses",
    subtitle: "Startups, SMEs & Enterprises",
    description:
      "Full-funnel digital marketing, high-speed websites, creative branding, and AI automation built to turn attention into qualified leads.",
    services: [
      "Digital Growth (SEO & Performance Ads)",
      "Website & E-Commerce Development",
      "Brand Identity & Commercial Content",
      "CRM, WhatsApp API & AI Automation",
    ],
    primaryCta: {
      label: "Explore Business Services",
      href: "/services#digital-growth",
    },
    secondaryCta: {
      kind: "booking",
      label: "Book Strategy Call",
      topic: "Business Growth Strategy",
    },
  },
  {
    id: "politicians",
    title: "Politicians & Public Leaders",
    subtitle: "Representatives, Candidates & Public Figures",
    description:
      "Credible public positioning, constituency storytelling, digital reputation management, and disciplined multi-platform outreach.",
    services: [
      "Personal Brand & Public Image Strategy",
      "PR, Media & Press Positioning",
      "Public Speaking & Constituency Reels",
      "Reputation Management & Social Reach",
    ],
    primaryCta: {
      label: "Explore Personal Branding",
      href: "/services#personal-branding",
    },
    secondaryCta: {
      kind: "link",
      label: "Enquire Privately",
      href: "/contact?tab=brand&enquiry=Personal+Branding",
    },
  },
  {
    id: "creators",
    title: "Content Creators",
    subtitle: "Influencers, Artists, Musicians & Podcasters",
    description:
      "Transform follower counts into a structured creative business with brand partnerships, production support, and monetization strategy.",
    services: [
      "Creator Monetisation Playbook",
      "Brand Deal & Sponsorship Facilitation",
      "High-Retention Reels & Video Editing",
      "Personal Website & Audience Strategy",
    ],
    primaryCta: {
      label: "Join Creator Program",
      href: "/creator-program",
    },
    secondaryCta: {
      kind: "link",
      label: "Apply as Creator",
      href: "/contact?tab=creator&enquiry=Creator+Program",
    },
  },
  {
    id: "job-seekers",
    title: "Job Seekers & Creative Talent",
    subtitle: "Writers, Editors, Designers, Devs & Marketers",
    description:
      "Build your career inside a collaborative Hyderabad & remote studio working on real client campaigns with hands-on mentorship.",
    services: [
      "Remote & Hybrid Hyderabad Roles",
      "Live Client Campaign Experience",
      "Studio Operator Mentorship",
      "Fast-Track Leadership Paths",
    ],
    primaryCta: {
      label: "View Open Roles",
      href: "/careers",
    },
    secondaryCta: {
      kind: "link",
      label: "Apply Now",
      href: "/careers#apply-careers",
    },
  },
];
