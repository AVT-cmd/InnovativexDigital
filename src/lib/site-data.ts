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

export interface IndustryItem {
  id: string;
  code: string;
  name: string;
  focus: string;
  description: string;
  relevantServices: string[];
}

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

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  focus: string;
}

export const SITE_CONFIG = {
  name: "Innovate X Digital",
  tagline: "Turning digital ambition into meaningful growth.",
  description:
    "Innovate X Digital is a Hyderabad-based digital marketing and web design agency combining search strategy, performance marketing, creative branding, and modern web engineering to help ambitious businesses grow.",
  url: "https://innovatexdigital.com",
  email: "Hello@innovatexdigital.com",
  phone: "+91 918 218 9149",
  phoneHref: "tel:+919182189149",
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
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Industries", href: "/#industries" },
  { label: "Work", href: "/#work" },
  { label: "Insights", href: "/#process" },
  { label: "Contact", href: "/contact" },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "seo",
    number: "01",
    title: "Search Engine Optimization",
    category: "Organic Visibility",
    group: "Growth & Web",
    description:
      "Technical SEO, local search optimization, and structured content architecture designed to rank your business for high-intent customer searches.",
    benefit: "Compounds qualified organic traffic without rising ad spend.",
    deliverables: ["Technical SEO", "Local SEO", "Search Architecture"],
  },
  {
    id: "performance-marketing",
    number: "02",
    title: "Performance Marketing & Google Ads",
    category: "Paid Acquisition",
    group: "Growth & Web",
    description:
      "Targeted Google Search, YouTube, and PPC campaigns built around disciplined bidding, clean conversion tracking, and transparent reporting.",
    benefit: "Captures ready-to-buy demand with measurable cost per acquisition.",
    deliverables: ["Google Ads", "YouTube Ads", "PPC Management"],
  },
  {
    id: "social-media",
    number: "03",
    title: "Social Media Marketing",
    category: "Audience & Engagement",
    group: "Brand & Creators",
    description:
      "Platform-native content strategy, short-form creative direction, and paid social campaigns that build brand recall and active communities.",
    benefit: "Turns passive social reach into consistent brand trust and inquiries.",
    deliverables: ["Social Strategy", "Paid Social", "Short-Form Content"],
  },
  {
    id: "web-design",
    number: "04",
    title: "Website Design & Development",
    category: "Digital Flagships",
    group: "Growth & Web",
    description:
      "Fast, mobile-first websites engineered with clear UX, editorial typography, and conversion-ready architecture.",
    benefit: "Elevates first impressions and converts more visitors into leads.",
    deliverables: ["UI/UX Design", "Next.js & Web Dev", "Core Web Vitals"],
  },
  {
    id: "branding",
    number: "05",
    title: "Branding & Creative",
    category: "Visual Identity",
    group: "Brand & Creators",
    description:
      "Cohesive brand positioning, visual identity systems, and campaign creative that distinguish your business in competitive markets.",
    benefit: "Creates unmistakable brand recall across every digital touchpoint.",
    deliverables: ["Brand Identity", "Messaging", "Campaign Creative"],
  },
  {
    id: "lead-generation",
    number: "06",
    title: "Content Marketing & Lead Generation",
    category: "Pipeline Growth",
    group: "Content Studio",
    description:
      "Intent-driven content marketing and dedicated landing funnels built to attract, educate, and qualify commercial prospects.",
    benefit: "Delivers a predictable, scalable pipeline for your sales team.",
    deliverables: ["Content Strategy", "Landing Funnels", "Conversion Optimization"],
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: "startups",
    code: "01",
    name: "Startups & High-Growth Ventures",
    focus: "Go-to-Market Velocity",
    description:
      "Helping emerging companies establish category credibility, launch fast digital flagships, and acquire their first waves of qualified customers.",
    relevantServices: ["Website Design", "Performance Marketing", "Branding"],
  },
  {
    id: "smb",
    code: "02",
    name: "Local & Regional Businesses",
    focus: "Search Authority & Footfall",
    description:
      "Positioning service providers, clinics, and regional businesses at the top of local search results and high-intent social feeds.",
    relevantServices: ["Local SEO", "Google Ads", "Social Media Marketing"],
  },
  {
    id: "ecommerce",
    code: "03",
    name: "E-Commerce & Consumer Brands",
    focus: "Conversion & Repeat Demand",
    description:
      "Combining conversion-led storefronts, scroll-stopping creative, and disciplined paid acquisition to scale profitable online orders.",
    relevantServices: ["Performance Marketing", "Content Marketing", "CRO"],
  },
  {
    id: "enterprise",
    code: "04",
    name: "B2B & Enterprise Organizations",
    focus: "Authority & Lead Pipeline",
    description:
      "Building executive-grade web presence, technical search dominance, and structured lead-generation funnels for longer sales cycles.",
    relevantServices: ["Technical SEO", "Web Development", "Lead Generation"],
  },
];

export const FEATURED_WORK_PLACEHOLDERS: WorkPlaceholder[] = [
  {
    id: "project-placeholder-01",
    label: "Development Placeholder · 01",
    client: "Client Name Placeholder (Pending Approval)",
    title: "Digital Flagship Redesign & Search Growth Architecture",
    industry: "B2B & Enterprise",
    services: ["Website Design & Development", "Search Engine Optimization", "Branding"],
    description:
      "Reserved editorial case study slot for a verified Innovate X Digital client engagement. Replace with approved project imagery, verified client name, and documented outcomes.",
    aspect: "wide",
    motif: "growth-prism",
  },
  {
    id: "project-placeholder-02",
    label: "Development Placeholder · 02",
    client: "Client Name Placeholder (Pending Approval)",
    title: "Full-Funnel Google Ads & Landing Conversion System",
    industry: "E-Commerce & Consumer",
    services: ["Performance Marketing", "Google Ads", "Lead Generation"],
    description:
      "Reserved showcase slot for a verified paid acquisition engagement. Structured to display campaign creative and confirmed business impact.",
    aspect: "standard",
    motif: "editorial-grid",
  },
  {
    id: "project-placeholder-03",
    label: "Development Placeholder · 03",
    client: "Client Name Placeholder (Pending Approval)",
    title: "Brand Positioning & Multi-Channel Social Presence",
    industry: "Startups & High-Growth Ventures",
    services: ["Branding & Creative", "Social Media Marketing", "Content Marketing"],
    description:
      "Reserved showcase slot for a verified brand and social growth engagement. Ready for genuine campaign visuals and case study details.",
    aspect: "standard",
    motif: "signal-orbit",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    summary:
      "We audit your current digital footprint, audience search behavior, competitive landscape, and conversion gaps to establish an honest baseline.",
    focus: "Research & Audit",
  },
  {
    number: "02",
    title: "Strategize",
    summary:
      "We translate research into a clear growth blueprint—defining positioning, channel priorities, creative direction, and measurable KPIs.",
    focus: "Growth Roadmap",
  },
  {
    number: "03",
    title: "Create",
    summary:
      "Our designers, strategists, and developers craft cohesive brand assets, search-ready content, ad campaigns, and fast web experiences.",
    focus: "Design & Engineering",
  },
  {
    number: "04",
    title: "Launch",
    summary:
      "We deploy campaigns and digital platforms with clean analytics instrumentation, technical QA, and seamless cross-device performance.",
    focus: "Precision Rollout",
  },
  {
    number: "05",
    title: "Optimize",
    summary:
      "Through ongoing testing, search refinement, and performance reporting, we compound results and adapt as your business scales.",
    focus: "Compounding Impact",
  },
];

export const CANVAS_WORKFLOWS: CanvasWorkflow[] = [];
