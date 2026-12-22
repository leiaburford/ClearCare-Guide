export const CARE_TYPES = [
  "Assisted Living",
  "Memory Care",
  "Independent Living",
  "Continuing Care",
] as const;

export type CareType = (typeof CARE_TYPES)[number];

export const TIERS = ["none", "verified", "featured", "sponsor"] as const;
export type ListingTier = (typeof TIERS)[number];

export const TIER_PLANS = {
  verified: {
    id: "verified",
    name: "Verified Listing",
    price: 79,
    amountCents: 7900,
    summary: "A verified badge, complete pricing details, and a direct inquiry form.",
  },
  featured: {
    id: "featured",
    name: "Featured Placement",
    price: 199,
    amountCents: 19900,
    summary: "Homepage and directory prominence, plus everything in Verified Listing.",
  },
  sponsor: {
    id: "sponsor",
    name: "Exclusive City Sponsor",
    price: 399,
    amountCents: 39900,
    summary: "Exclusive city sponsorship, top placement, and everything in Featured Placement.",
  },
} as const;

export type PaidTier = keyof typeof TIER_PLANS;

export type Community = {
  id: number;
  slug: string;
  name: string;
  city: string;
  city_slug: string;
  state: string;
  state_code: string;
  state_slug: string;
  zip: string;
  address: string;
  care_types: string[];
  price_min: number | null;
  price_max: number | null;
  room_types: string[];
  amenities: string[];
  phone: string;
  website: string;
  description: string;
  verified: boolean;
  featured: boolean;
  sponsor: boolean;
  tier: string;
  is_sample: boolean;
  published: boolean;
};

export type Lead = {
  id: number;
  community_id: number | null;
  community_slug: string;
  community_name: string;
  full_name: string;
  email: string;
  phone: string;
  preferred_date: string | null;
  message: string;
  created_at: string;
};

export type DirectoryFilters = {
  q?: string;
  state?: string;
  city?: string;
  care?: string;
  budgetMin?: number;
  budgetMax?: number;
  verifiedOnly?: boolean;
};
