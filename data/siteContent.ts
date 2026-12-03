export type SearchIntent = "Buy" | "Sell" | "Consultation";

export type PropertyCategoryType =
  | "All"
  | "Residential Plots"
  | "Flats & Apartments"
  | "Independent Houses & Villas"
  | "Commercial Properties"
  | "Investment Properties";

export type BrajLocationKey =
  | "all"
  | "vrindavan"
  | "mathura"
  | "govardhan"
  | "barsana";

export interface SearchCriteria {
  intent: SearchIntent;
  location: BrajLocationKey;
  propertyType: PropertyCategoryType;
  purpose: string;
}

export interface VerifiedProperty {
  id: string;
  title: string;
  category: Exclude<PropertyCategoryType, "All">;
  intent: "Buy" | "Rent" | "Commercial";
  location: Exclude<BrajLocationKey, "all">;
  locality: string;
  specs: string[];
  priceDisplay: string;
  summary: string;
  image: string;
  imageAlt: string;
  verifiedDate: string;
}

export interface CategoryShowcaseItem {
  id: string;
  title: Exclude<PropertyCategoryType, "All">;
  subtitle: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
}

export interface LocationPortalItem {
  id: Exclude<BrajLocationKey, "all">;
  name: string;
  regionLabel: string;
  summary: string;
  href: string;
  image: string;
  imageAlt: string;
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

export interface ClientRelationship {
  id: string;
  name: string;
  label: string;
}

export const SITE_URL = "https://vrindavanproperties.co";

const WHATSAPP_NUMBER = "919927744794";
const WHATSAPP_DEFAULT_MESSAGE =
  "Hello Vrindavan Properties, I would like to enquire about property options in Vrindavan and the Braj region. Please share details.";

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage?.trim() || WHATSAPP_DEFAULT_MESSAGE;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const BUSINESS_CONTACT = {
  brandName: "VRINDAVAN PROPERTIES",
  legalName: "Vrindavan Properties",
  tagline: "YOUR GOAL, OUR EXPERTISE",
  domain: SITE_URL,
  adminEmail: "Vrindavanproperties.co@gmail.com",
  founder: {
    name: "Satyam Shukla",
    designation: "Owner, Vrindavan Properties",
    image: "/images/owner.jpg",
    imageAlt: "Satyam Shukla, Owner of Vrindavan Properties",
  },
  logo: "/logo.jpeg",
  logoAlt: "Vrindavan Properties — Your Goal, Our Expertise",
  addressLines: [
    "Plot No. 30, Papdi Chauraha,",
    "Chaitanya Vihar Phase 1,",
    "Chaitanya Vihar,",
    "Vrindavan, Uttar Pradesh 281121, India.",
  ],
  fullAddress:
    "Plot No. 30, Papdi Chauraha, Chaitanya Vihar Phase 1, Chaitanya Vihar, Vrindavan, Uttar Pradesh 281121, India",
  phoneDisplay: "+91 9927744794",
  phoneSchema: "+91-9927744794",
  phoneHref: "tel:+919927744794",
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappMessage: WHATSAPP_DEFAULT_MESSAGE,
  whatsappHref: buildWhatsAppUrl(WHATSAPP_DEFAULT_MESSAGE),
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Properties", href: "/properties" },
  { label: "About Us", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

export const LOCATION_OPTIONS: { label: string; value: BrajLocationKey }[] = [
  { label: "All Braj Locations", value: "all" },
  { label: "Vrindavan", value: "vrindavan" },
  { label: "Mathura", value: "mathura" },
  { label: "Govardhan", value: "govardhan" },
  { label: "Barsana", value: "barsana" },
];

export const PROPERTY_TYPE_OPTIONS: {
  label: string;
  value: PropertyCategoryType;
}[] = [
  { label: "All Property Types", value: "All" },
  { label: "Residential Plots", value: "Residential Plots" },
  { label: "Flats & Apartments", value: "Flats & Apartments" },
  { label: "Independent Houses & Villas", value: "Independent Houses & Villas" },
  { label: "Commercial Properties", value: "Commercial Properties" },
  { label: "Investment Properties", value: "Investment Properties" },
];

export const PURPOSE_OPTIONS = [
  { label: "Flexible / Discuss on Call", value: "flexible" },
  { label: "Personal Residence / Family Home", value: "residence" },
  { label: "Spiritual Retreat / Second Home", value: "retreat" },
  { label: "Long-Term Holding / Land", value: "long-term" },
  { label: "Selling an Existing Property", value: "sell" },
] as const;

export const TRUST_INDICATORS = [
  {
    title: "Personalized Property Consultation",
    description:
      "Focused one-to-one property guidance across Vrindavan, Mathura, Govardhan, and Barsana tailored to your practical goals.",
  },
  {
    title: "Transparent Communication",
    description:
      "Honest discussions around locality context, documentation checks, and next steps without pressure or overstated promises.",
  },
  {
    title: "End-to-End Local Assistance",
    description:
      "Support with requirement shortlisting, coordinated site visits, and buyer-seller communication across the Braj region.",
  },
] as const;

/**
 * Verified live property inventory.
 * Remains intentionally empty until verified property listings with confirmed
 * availability and pricing are supplied by Vrindavan Properties.
 */
export const VERIFIED_PROPERTIES: VerifiedProperty[] = [];

export const PROPERTY_CATEGORIES: CategoryShowcaseItem[] = [
  {
    id: "cat-plots",
    title: "Residential Plots",
    subtitle: "Planned Land Parcels",
    description:
      "Guidance for buyers evaluating residential plots in Vrindavan and nearby Braj corridors, with clarity on surroundings and document checks.",
    href: "/residential-plots-in-vrindavan",
    image: "/images/property-plot.jpg",
    imageAlt:
      "Aerial view of a planned residential plot community with tree-lined roads",
  },
  {
    id: "cat-flats",
    title: "Flats & Apartments",
    subtitle: "Ready & Upcoming Living",
    description:
      "Consultation for families and devotees exploring apartment living in Vrindavan, balancing convenience, maintenance, and connectivity.",
    href: "/flats-in-vrindavan",
    image: "/images/property-residential.jpg",
    imageAlt:
      "Contemporary residential apartment architecture with warm stone facade",
  },
  {
    id: "cat-houses",
    title: "Independent Houses & Villas",
    subtitle: "Private Family Homes",
    description:
      "Explore independent homes and villas in Vrindavan designed for privacy, multi-generational stays, and tranquil residential living.",
    href: "/houses-for-sale-in-vrindavan",
    image: "/images/hero-residence.jpg",
    imageAlt:
      "Architectural independent house exterior with landscaped courtyard at twilight",
  },
  {
    id: "cat-investment",
    title: "Investment Properties",
    subtitle: "Long-Term Braj Perspectives",
    description:
      "Balanced guidance for evaluating residential and commercial opportunities across Vrindavan with careful attention to verification.",
    href: "/property-investment-in-vrindavan",
    image: "/images/property-investment.jpg",
    imageAlt:
      "Modern mixed-use and residential architectural development illuminated at dusk",
  },
];

export const BRAJ_LOCATIONS: LocationPortalItem[] = [
  {
    id: "vrindavan",
    name: "Vrindavan",
    regionLabel: "Primary Advisory Hub",
    summary:
      "Explore residential plots, flats, and independent houses across Chaitanya Vihar, Sunrakh Road, Rukmani Vihar, and key approach roads.",
    href: "/properties-in-vrindavan",
    image: "/images/property-residential.jpg",
    imageAlt: "Residential architecture representative of modern homes in Vrindavan",
  },
  {
    id: "mathura",
    name: "Mathura",
    regionLabel: "District Urban Center",
    summary:
      "Discover residential colonies, family homes, and well-connected localities across Mathura with practical connectivity to NH-19 and Vrindavan.",
    href: "/properties-in-mathura",
    image: "/images/property-commercial.jpg",
    imageAlt: "Modern urban building facade representing Mathura real estate corridors",
  },
  {
    id: "govardhan",
    name: "Govardhan",
    regionLabel: "Serene Braj Destination",
    summary:
      "Learn about residential land and second-home considerations around Govardhan with calm surroundings and dedicated local assistance.",
    href: "/properties-in-govardhan",
    image: "/images/property-plot.jpg",
    imageAlt: "Planned green residential enclave suitable for peaceful living near Govardhan",
  },
  {
    id: "barsana",
    name: "Barsana",
    regionLabel: "Peaceful Residential Enclave",
    summary:
      "Understand residential property options in Barsana for peaceful stays, family plots, and long-term regional connection.",
    href: "/properties-in-barsana",
    image: "/images/about-interior.jpg",
    imageAlt: "Warm tranquil residential interior representing peaceful living in Barsana",
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    title: "Personalized Consultation",
    description:
      "Every conversation starts with listening carefully to your purpose, preferred locality in Braj, timeline, and budget comfort.",
    icon: "consultation",
  },
  {
    title: "Transparent Communication",
    description:
      "Straightforward guidance on locality pros and cons, required verification steps, and realistic next steps without sales pressure.",
    icon: "transparent",
  },
  {
    title: "Regional Braj Familiarity",
    description:
      "On-ground familiarity across Vrindavan, Mathura, Govardhan, and Barsana helps narrow down options that genuinely fit your brief.",
    icon: "guidance",
  },
  {
    title: "Dedicated Buyer & Seller Support",
    description:
      "Whether you plan to buy a home or sell an existing property in Vrindavan, we coordinate visits and discussions with care.",
    icon: "service",
  },
];

export const HOW_IT_WORKS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Share Your Goal",
    description:
      "Tell us whether you are buying or selling, your preferred Braj location, property category, and comfort range.",
  },
  {
    step: "02",
    title: "Curated Shortlisting",
    description:
      "We discuss relevant locality pockets and share verified property options matched to your requirements when available.",
  },
  {
    step: "03",
    title: "Coordinated Site Visits",
    description:
      "Visit shortlisted sites in person at a pace that lets you evaluate roads, surroundings, and neighborhood convenience.",
  },
  {
    step: "04",
    title: "Verification & Next Steps",
    description:
      "Proceed thoughtfully with guidance on standard document checks, registry preparation, and clear buyer-seller coordination.",
  },
];

/**
 * Authorized client names displayed strictly without fabricated quotes,
 * ratings, dates, photographs, or invented transaction histories.
 */
export const CLIENT_RELATIONSHIPS: ClientRelationship[] = [
  {
    id: "client-rahul",
    name: "Rahul",
    label: "Authorized Client Relationship",
  },
  {
    id: "client-jitendra",
    name: "Jitendra",
    label: "Authorized Client Relationship",
  },
  {
    id: "client-harshit",
    name: "Harshit",
    label: "Authorized Client Relationship",
  },
];

export const SEO_GUIDE_LINKS = [
  { label: "Properties in Vrindavan", href: "/properties-in-vrindavan" },
  { label: "Properties in Mathura", href: "/properties-in-mathura" },
  { label: "Properties in Govardhan", href: "/properties-in-govardhan" },
  { label: "Properties in Barsana", href: "/properties-in-barsana" },
  { label: "Residential Plots in Vrindavan", href: "/residential-plots-in-vrindavan" },
  { label: "Flats in Vrindavan", href: "/flats-in-vrindavan" },
  { label: "Houses for Sale in Vrindavan", href: "/houses-for-sale-in-vrindavan" },
  { label: "Property Investment in Vrindavan", href: "/property-investment-in-vrindavan" },
  { label: "Buy Property in Vrindavan", href: "/buy-property-in-vrindavan" },
  { label: "Sell Property in Vrindavan", href: "/sell-property-in-vrindavan" },
] as const;
