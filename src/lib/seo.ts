import type { Community } from "@/lib/types";
import { formatPriceRange } from "@/lib/format";

export {
  BRAND_ICON_PATH,
  brandLogoUrl,
  homepageJsonLd,
  organizationId,
  organizationJsonLd,
  websiteId,
  websiteJsonLd,
} from "@/lib/brand";

export function communityJsonLd(community: Community) {
  return {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: community.name,
    description: community.description,
    telephone: community.phone,
    url: community.website,
    address: {
      "@type": "PostalAddress",
      streetAddress: community.address,
      addressLocality: community.city,
      addressRegion: community.state_code,
      postalCode: community.zip,
      addressCountry: "US",
    },
    amenityFeature: community.amenities.map((amenity) => ({
      "@type": "LocationFeatureSpecification",
      name: amenity,
    })),
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Monthly price range",
        value: formatPriceRange(community.price_min, community.price_max),
      },
    ],
  };
}

export function itemListJsonLd(name: string, communities: Community[], siteUrl?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: communities.length,
    itemListElement: communities.map((community, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: siteUrl ? `${siteUrl}/communities/${community.slug}` : `/communities/${community.slug}`,
      name: community.name,
    })),
  };
}
