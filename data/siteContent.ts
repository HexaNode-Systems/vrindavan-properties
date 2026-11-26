export type SearchIntent = "Buy" | "Rent" | "Commercial";

export type PropertyCategoryType =
  | "All"
  | "Residential Properties"
  | "Commercial Properties"
  | "Residential Plots"
  | "Investment Properties";

export interface SearchCriteria {
  intent: SearchIntent;
  location: string;
  propertyType: PropertyCategoryType;
  budget: string;
}

export interface DemoListing {
  id: string;
  title: string;
  category: Exclude<PropertyCategoryType, "All">;
  intent: SearchIntent;
  locationLabel: string;
  locationFilterKey: string;
  budgetTier: string;
  specs: string[];
  priceLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface CategoryItem {
  id: string;
  title: Exclude<PropertyCategoryType, "All">;
  subtitle: string;
  description: string;
  targetIntent: SearchIntent;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  icon: "consultation" | "transparent" | "guidance" | "service";
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface PlaceholderTestimonial {
  id: string;
  clientLabel: string;
  roleLabel: string;
  placeholderQuote: string;
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Properties", href: "#properties" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const LOCATION_OPTIONS = [
  { label: "All Preferred Zones", value: "all" },
  { label: "Prime Residential Corridor", value: "residential-corridor" },
  { label: "Central Business District", value: "business-district" },
  { label: "Planned Residential Sector", value: "planned-sector" },
  { label: "Emerging Growth Corridor", value: "growth-corridor" },
] as const;

export const PROPERTY_TYPE_OPTIONS: {
  label: string;
  value: PropertyCategoryType;
}[] = [
  { label: "All Categories", value: "All" },
  { label: "Residential Properties", value: "Residential Properties" },
  { label: "Commercial Properties", value: "Commercial Properties" },
  { label: "Residential Plots", value: "Residential Plots" },
  { label: "Investment Properties", value: "Investment Properties" },
];

export const BUDGET_OPTIONS = [
  { label: "Flexible / Consultation", value: "all" },
  { label: "Entry Range (Illustrative)", value: "entry" },
  { label: "Mid-Segment (Illustrative)", value: "mid" },
  { label: "Premium Segment (Illustrative)", value: "premium" },
] as const;

export const TRUST_INDICATORS = [
  {
    title: "Professional Property Consultation",
    description:
      "Structured advisory tailored to your residential, commercial, and land requirements without pressure.",
  },
  {
    title: "Transparent Assistance",
    description:
      "Clear communication, candid property insights, and guided clarity at every stage of your evaluation.",
  },
  {
    title: "Personalized Property Solutions",
    description:
      "Thoughtfully curated options matched to your preferred location, purpose, and long-term vision.",
  },
] as const;

export const DEMO_LISTINGS: DemoListing[] = [
  {
    id: "demo-res-01",
    title: "Contemporary Sky Residences",
    category: "Residential Properties",
    intent: "Buy",
    locationLabel: "Prime Residential Corridor (Sample Location)",
    locationFilterKey: "residential-corridor",
    budgetTier: "premium",
    specs: [
      "Sample Layout: 3 & 4 BHK",
      "Private Terrace Format",
      "Illustrative Spec",
    ],
    priceLabel: "Details Available Upon Consultation",
    summary:
      "Demonstration listing showcasing modern residential apartment architecture. Verified availability and configurations are shared directly during consultation.",
    image: "/images/property-residential.jpg",
    imageAlt:
      "Modern luxury residential apartment building with stone facade and glass balconies",
  },
  {
    id: "demo-com-01",
    title: "Executive Business Plaza",
    category: "Commercial Properties",
    intent: "Commercial",
    locationLabel: "Central Business District (Sample Location)",
    locationFilterKey: "business-district",
    budgetTier: "premium",
    specs: [
      "Sample Format: Office & Retail",
      "Flexible Floorplate",
      "Illustrative Spec",
    ],
    priceLabel: "Details Available Upon Consultation",
    summary:
      "Demonstration listing representing Grade-A commercial workspaces and retail storefronts. Verified commercial inventory is curated to client brief.",
    image: "/images/property-commercial.jpg",
    imageAlt:
      "Sleek modern commercial office tower with glass curtain wall and landscaped plaza",
  },
  {
    id: "demo-plot-01",
    title: "Serene Enclave Land Parcels",
    category: "Residential Plots",
    intent: "Buy",
    locationLabel: "Planned Residential Sector (Sample Location)",
    locationFilterKey: "planned-sector",
    budgetTier: "mid",
    specs: [
      "Sample Format: Custom Villa Plot",
      "Gated Avenue Layout",
      "Illustrative Spec",
    ],
    priceLabel: "Details Available Upon Consultation",
    summary:
      "Demonstration listing illustrating planned residential plot communities suited for bespoke home construction. Verified plot options are provided on enquiry.",
    image: "/images/property-plot.jpg",
    imageAlt:
      "Aerial view of a master-planned residential plot enclave with tree-lined avenues",
  },
  {
    id: "demo-inv-01",
    title: "Courtyard Mixed-Use Opportunity",
    category: "Investment Properties",
    intent: "Rent",
    locationLabel: "Emerging Growth Corridor (Sample Location)",
    locationFilterKey: "growth-corridor",
    budgetTier: "entry",
    specs: [
      "Sample Format: Lease & Yield Focus",
      "High-Visibility Corner",
      "Illustrative Spec",
    ],
    priceLabel: "Details Available Upon Consultation",
    summary:
      "Demonstration listing illustrating long-term investment and leasing opportunities. Verified property briefs are matched individually to investor goals.",
    image: "/images/property-investment.jpg",
    imageAlt:
      "Contemporary mixed-use architectural development with warm lighting at dusk",
  },
];

export const PROPERTY_CATEGORIES: CategoryItem[] = [
  {
    id: "cat-residential",
    title: "Residential Properties",
    subtitle: "Homes & Apartments",
    description:
      "Thoughtfully positioned residences, independent homes, and luxury apartments selected for lasting comfort and everyday convenience.",
    targetIntent: "Buy",
  },
  {
    id: "cat-commercial",
    title: "Commercial Properties",
    subtitle: "Offices & Retail",
    description:
      "Well-connected workspaces, executive suites, and retail destinations aligned with visibility, accessibility, and operational needs.",
    targetIntent: "Commercial",
  },
  {
    id: "cat-plots",
    title: "Residential Plots",
    subtitle: "Bespoke Land Parcels",
    description:
      "Planned residential land opportunities offering the freedom to design and build a home tailored to your family vision.",
    targetIntent: "Buy",
  },
  {
    id: "cat-investment",
    title: "Investment Properties",
    subtitle: "Long-Term Value",
    description:
      "Strategic residential and commercial assets evaluated with balanced market perspective for sustainable long-term growth.",
    targetIntent: "Buy",
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    title: "Personalized Consultation",
    description:
      "Every conversation begins by listening closely to your priorities—location, budget comfort, timeline, and future plans.",
    icon: "consultation",
  },
  {
    title: "Transparent Process",
    description:
      "We believe trust is built through clarity, straightforward communication, and honest guidance without hidden agendas.",
    icon: "transparent",
  },
  {
    title: "Property Guidance",
    description:
      "From shortlisting relevant options to coordinating site visits and evaluation, we guide every step with care.",
    icon: "guidance",
  },
  {
    title: "Customer-Focused Service",
    description:
      "Our focus remains on long-term client satisfaction rather than rushed transactions—your goal truly shapes our expertise.",
    icon: "service",
  },
];

export const HOW_IT_WORKS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Share Your Requirements",
    description:
      "Tell us what you are looking for—residential, commercial, plot, or investment—along with your preferred location and timeline.",
  },
  {
    step: "02",
    title: "Explore Properties",
    description:
      "Receive a curated shortlist of relevant options aligned with your preferences, saving you hours of unfocused searching.",
  },
  {
    step: "03",
    title: "Schedule a Visit",
    description:
      "Experience shortlisted properties firsthand with coordinated, unhurried site visits arranged around your schedule.",
  },
  {
    step: "04",
    title: "Get Expert Assistance",
    description:
      "Move forward with confidence supported by clear documentation coordination and attentive post-visit consultation.",
  },
];

export const PLACEHOLDER_TESTIMONIALS: PlaceholderTestimonial[] = [
  {
    id: "placeholder-1",
    clientLabel: "Client Name (Placeholder)",
    roleLabel: "Residential Homebuyer — Placeholder Entry",
    placeholderQuote:
      "Placeholder testimonial slot reserved for verified client feedback. Real client experiences regarding residential consultation and site-visit guidance will be published here once approved.",
  },
  {
    id: "placeholder-2",
    clientLabel: "Client Name (Placeholder)",
    roleLabel: "Commercial Space Client — Placeholder Entry",
    placeholderQuote:
      "Placeholder testimonial slot reserved for verified business client feedback. Authentic reviews covering commercial property shortlisting and transparent assistance will replace this text.",
  },
  {
    id: "placeholder-3",
    clientLabel: "Client Name (Placeholder)",
    roleLabel: "Plot & Investment Client — Placeholder Entry",
    placeholderQuote:
      "Placeholder testimonial slot reserved for verified investor feedback. Confirmed client reflections on personalized guidance and documentation support will appear here.",
  },
];

const WHATSAPP_DEFAULT_MESSAGE =
  "Hello Vrindavan Properties, I am interested in your properties. Please share more details.";

export const BUSINESS_CONTACT = {
  brandName: "VRINDAVAN PROPERTIES",
  tagline: "YOUR GOAL, OUR EXPERTISE",
  addressLines: [
    "Plot No. 30, Papdi Chauraha,",
    "Chaitanya Vihar Phase 1,",
    "Chaitanya Vihar,",
    "Vrindavan, Uttar Pradesh – 281121, India.",
  ],
  phoneDisplay: "+91 9927744794",
  phoneHref: "tel:+919927744794",
  whatsappMessage: WHATSAPP_DEFAULT_MESSAGE,
  whatsappHref: `https://wa.me/919927744794?text=${encodeURIComponent(
    WHATSAPP_DEFAULT_MESSAGE
  )}`,
} as const;
