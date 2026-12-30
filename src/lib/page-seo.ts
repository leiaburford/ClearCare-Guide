import type { Metadata } from "next";
import type { Community } from "./types";

export const TITLE_MAX = 60;
export const DESCRIPTION_MAX = 155;
const BRAND_SUFFIX = " | ClearCare Guide";

export type PageSeo = {
  title: string;
  description: string;
};

export const PAGE_SEO_OVERRIDES: Record<string, PageSeo> = {
  "/states/colorado": {
    title: "Assisted Living Cost in Colorado | ClearCare Guide",
    description:
      "Compare assisted living costs in Colorado, with communities in Denver and across the state. Review monthly prices and ask about availability online.",
  },
  "/states/arizona": {
    title: "Cost of Assisted Living in Arizona | ClearCare Guide",
    description:
      "Compare the cost of assisted living in Arizona, including communities in Scottsdale and across the state. Review monthly prices and ask about availability.",
  },
  "/states/north-carolina": {
    title: "Senior Living Cost in North Carolina | ClearCare Guide",
    description:
      "Compare senior living costs in North Carolina, including Raleigh and Charlotte. Review monthly prices and care options, then ask about availability.",
  },
  "/communities/aravilla-sarasota": {
    title: "Aravilla Sarasota Memory Care, FL | ClearCare Guide",
    description:
      "Explore Aravilla Sarasota memory care and assisted living services in Sarasota, FL. Review community details and ask about pricing and availability.",
  },
  "/states/colorado/denver": {
    title: "Senior Living in Denver, CO | ClearCare Guide",
    description:
      "Explore senior living in Denver, CO, including assisted living and memory care communities. Compare monthly prices and ask about tours and availability.",
  },
  "/communities/brookdale-green-hills-cumberland": {
    title: "Brookdale Green Hills Cumberland, Nashville, TN",
    description:
      "Explore Brookdale Green Hills Cumberland for assisted living in Green Hills, Nashville, TN, plus memory care and pricing. Ask about availability online.",
  },
  "/communities/brookdale-the-heights": {
    title: "Brookdale The Heights in Houston, TX | ClearCare Guide",
    description:
      "Explore Brookdale The Heights for assisted living and memory care in Houston, TX. Review monthly pricing and amenities, then ask about availability.",
  },
  "/communities/cadence-north-raleigh": {
    title: "Cadence North Raleigh in Raleigh, NC | ClearCare Guide",
    description:
      "Explore Cadence North Raleigh for assisted living and memory care in Raleigh, NC. Review community amenities and ask about pricing and availability online.",
  },
  "/states/florida/sarasota": {
    title: "Memory Care in Sarasota, FL | ClearCare Guide",
    description:
      "Explore memory care in Sarasota, FL, along with assisted living and other senior living communities. Compare monthly prices and ask about availability.",
  },
  "/communities/81-oaks-senior-living": {
    title: "81 Oaks Senior Living in Sarasota, FL | ClearCare Guide",
    description:
      "Learn about 81 Oaks Senior Living in Sarasota, FL, offering independent living, assisted living, and memory care. Request pricing and availability online.",
  },
  "/communities/arden-courts-at-tampa": {
    title: "Arden Courts at Tampa, FL: Memory Care | ClearCare Guide",
    description:
      "Learn more about Arden Courts at Tampa, a memory care community in Tampa, FL focused on Alzheimer's and dementia care. Ask about pricing and availability.",
  },
  "/communities/sunrise-of-raleigh": {
    title: "Sunrise of Raleigh in Raleigh, NC | ClearCare Guide",
    description:
      "Explore Sunrise of Raleigh for assisted living and memory care in Raleigh, NC. Review monthly pricing and amenities, then ask about availability online.",
  },
  "/communities/abes-garden-nashville": {
    title: "Abe's Garden Community in Nashville, TN | ClearCare Guide",
    description:
      "Learn about Abe's Garden Community in Nashville, TN, offering independent living, assisted living, and memory support. Ask about pricing and availability.",
  },
  "/communities/gentry-park-orlando": {
    title: "Gentry Park Senior Living in Orlando, FL | ClearCare Guide",
    description:
      "Explore Gentry Park senior living in Orlando, FL, with independent living, assisted living, and memory care. Ask about pricing and availability online.",
  },
  "/communities/morningstar-at-observatory-park": {
    title: "MorningStar Denver: Observatory Park, CO | ClearCare Guide",
    description:
      "Explore MorningStar in Denver, CO at Observatory Park, with independent living, assisted living, and memory care. Ask about pricing and availability.",
  },
  "/communities/presbyterian-village-north": {
    title: "Presbyterian Village North in Dallas, TX | ClearCare Guide",
    description:
      "Explore Presbyterian Village North and its memory support options in Dallas, TX. Review monthly pricing and details, then ask about availability online.",
  },
  "/communities/sunrise-at-pinehurst": {
    title: "Sunrise at Pinehurst in Denver, CO | ClearCare Guide",
    description:
      "Explore Sunrise at Pinehurst for assisted living and memory care in Denver, CO. Review monthly pricing and amenities, then ask about availability online.",
  },
  "/for-communities": {
    title: "List Your Senior Living Community | ClearCare Guide",
    description:
      "Manage your senior living community's listing on ClearCare Guide. Compare listing plans and claim your profile to reach families looking for care.",
  },
  "/communities/blakeford-at-green-hills": {
    title: "Blakeford at Green Hills in Nashville, TN | ClearCare Guide",
    description:
      "Find Blakeford contact details and learn about Blakeford at Green Hills, a memory care community in Nashville, TN. Ask about pricing and availability.",
  },
  "/communities/brookdale-sarasota-midtown": {
    title: "Brookdale Sarasota Midtown, Sarasota, FL | ClearCare Guide",
    description:
      "Explore Brookdale Sarasota Midtown for assisted living and memory care in Sarasota, FL. Review monthly pricing and ask about availability online.",
  },
  "/communities/brookdale-south-park": {
    title: "Brookdale South Park in Charlotte, NC | ClearCare Guide",
    description:
      "Explore Brookdale South Park, a memory care community in Charlotte, NC. Review monthly pricing and amenities, then ask about availability online.",
  },
  "/communities/champions-healthcare-assisted-living-memory-care": {
    title: "Champions Healthcare Assisted Living, Houston, TX",
    description:
      "Explore Champions Healthcare assisted living and memory care in Houston, TX. Review the community details and amenities, then ask about pricing online.",
  },
  "/communities/falls-river-raleigh": {
    title: "Falls River Senior Living in Raleigh, NC | ClearCare Guide",
    description:
      "Explore Falls River for assisted living and memory care in Raleigh, NC. Review community details and amenities, then ask about pricing and availability.",
  },
  "/communities/honeys-house-assisted-living": {
    title: "Honey's House Assisted Living in Austin, TX",
    description:
      "Learn about Honey's House, an assisted living home in Austin, TX. Review community details and amenities, then ask about pricing and availability online.",
  },
  "/communities/inspired-living-at-ocoee": {
    title: "Inspired Living at Ocoee: Senior Care, Ocoee, FL",
    description:
      "Explore Inspired Living at Ocoee for assisted living and memory care in Ocoee, FL, near Orlando. Review amenities and ask about pricing and availability.",
  },
  "/communities/juniper-village-at-preston-hollow": {
    title: "Juniper Village at Preston Hollow, Dallas, TX",
    description:
      "Explore Juniper Village at Preston Hollow for assisted living and memory care in Dallas, TX. Review amenities and ask about pricing and availability.",
  },
  "/communities/silverado-hermann-park": {
    title: "Silverado Memory Care Houston: Hermann Park",
    description:
      "Explore Silverado memory care in Houston, TX at Silverado Hermann Park, which also offers assisted living. Ask about pricing and availability online.",
  },
  "/communities/the-sage-oak-lakewood": {
    title: "The Sage Oak Lakewood in Dallas, TX | ClearCare Guide",
    description:
      "Explore The Sage Oak in Lakewood, Dallas, TX, a small residential setting for assisted living and memory care. Ask about pricing and availability online.",
  },
  "/states/arizona/scottsdale": {
    title: "Senior Living Cost in Scottsdale, AZ | ClearCare Guide",
    description:
      "Compare senior living costs in Scottsdale, AZ, including assisted living and memory care communities. Review monthly prices and ask about availability.",
  },
  "/states/texas/dallas": {
    title: "Senior Living in Dallas, TX | ClearCare Guide",
    description:
      "Explore senior living in Dallas, TX, including assisted living and memory care communities. Compare monthly prices and ask about availability online.",
  },
};

const CARE_TYPE_LABELS: Record<string, string> = {
  "Assisted Living": "assisted living",
  "Memory Care": "memory care",
  "Independent Living": "independent living",
  "Continuing Care": "continuing care",
};

export function canonicalPath(path: string) {
  if (!path.startsWith("/")) return `/${path}`;
  return path === "" ? "/" : path;
}

export function pageMetadata(path: string, seo: PageSeo): Metadata {
  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical: canonicalPath(path) },
  };
}

export function overrideSeo(path: string): PageSeo | null {
  return PAGE_SEO_OVERRIDES[canonicalPath(path)] ?? null;
}

function joinList(items: string[]) {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

export function careTypePhrase(careTypes: string[]) {
  const labels = careTypes
    .map((careType) => CARE_TYPE_LABELS[careType] ?? careType.toLowerCase())
    .filter(Boolean);
  return joinList(labels) || "senior living";
}

function nameContains(name: string, value: string) {
  return name.toLowerCase().includes(value.toLowerCase());
}

export function fitTitle(title: string) {
  if (title.length <= TITLE_MAX) return title;
  if (title.endsWith(BRAND_SUFFIX)) {
    const withoutBrand = title.slice(0, -BRAND_SUFFIX.length);
    if (withoutBrand.length <= TITLE_MAX) return withoutBrand;
  }
  return title;
}

export function communityTitle(community: Pick<Community, "name" | "city" | "state_code">) {
  const withBrand = `${community.name} in ${community.city}, ${community.state_code}${BRAND_SUFFIX}`;
  if (withBrand.length <= TITLE_MAX) return withBrand;

  const withoutBrand = `${community.name} in ${community.city}, ${community.state_code}`;
  if (withoutBrand.length <= TITLE_MAX) return withoutBrand;

  const compact = `${community.name}, ${community.city}, ${community.state_code}`;
  if (compact.length <= TITLE_MAX) return compact;

  const omitCity = nameContains(community.name, community.city);
  const omitState = nameContains(community.name, community.state_code);
  if (omitCity && omitState) return community.name;
  if (omitCity) return `${community.name}, ${community.state_code}`;
  if (omitState) return `${community.name}, ${community.city}`;
  return compact;
}

export function fitDescription(description: string) {
  if (description.length <= DESCRIPTION_MAX) return description;

  const shortened = [
    description.replace(" and amenities", ""),
    description.replace(
      " Review community details and amenities, then ask about pricing and availability.",
      " Ask about pricing and availability.",
    ),
    description.replace(
      " Review community details and amenities, then ask about pricing and availability.",
      "",
    ),
  ];

  for (const candidate of shortened) {
    if (candidate.length <= DESCRIPTION_MAX) return candidate;
  }

  return description.slice(0, DESCRIPTION_MAX - 1).trimEnd() + ".";
}

export function communitySeo(community: Community): PageSeo {
  const override = overrideSeo(`/communities/${community.slug}`);
  if (override) return override;

  return {
    title: communityTitle(community),
    description: fitDescription(
      `Explore ${community.name} for ${careTypePhrase(community.care_types)} in ${community.city}, ${community.state_code}. Review community details and amenities, then ask about pricing and availability.`,
    ),
  };
}

export function stateSeo(state: { state: string; state_slug: string }, mainCity?: string | null): PageSeo {
  const override = overrideSeo(`/states/${state.state_slug}`);
  if (override) return override;

  const cityClause = mainCity ? `, including ${mainCity}` : "";
  return {
    title: fitTitle(`Senior Living Cost in ${state.state}${BRAND_SUFFIX}`),
    description: fitDescription(
      `Compare senior living costs in ${state.state}${cityClause}. Review monthly prices and care options, then ask about availability online.`,
    ),
  };
}

export function citySeo(city: {
  city: string;
  city_slug: string;
  state_code: string;
  state_slug: string;
}): PageSeo {
  const override = overrideSeo(`/states/${city.state_slug}/${city.city_slug}`);
  if (override) return override;

  return {
    title: fitTitle(`Senior Living in ${city.city}, ${city.state_code}${BRAND_SUFFIX}`),
    description: fitDescription(
      `Explore senior living in ${city.city}, ${city.state_code}, including assisted living communities. Compare monthly prices and amenities, then ask about availability.`,
    ),
  };
}

export function mainCityName(
  cities: { city: string; community_count: number }[],
): string | null {
  if (cities.length === 0) return null;
  return [...cities].sort((a, b) => b.community_count - a.community_count || a.city.localeCompare(b.city))[0]
    .city;
}
