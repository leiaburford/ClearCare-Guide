export const BRAND_ICON_PATH = "/icon.png";

export function organizationId(siteUrl: string) {
  return `${siteUrl}/#organization`;
}

export function websiteId(siteUrl: string) {
  return `${siteUrl}/#website`;
}

export function brandLogoUrl(siteUrl: string) {
  return `${siteUrl}${BRAND_ICON_PATH}`;
}

export function organizationJsonLd(siteUrl: string) {
  return {
    "@type": "Organization" as const,
    "@id": organizationId(siteUrl),
    name: "ClearCare Guide",
    url: siteUrl,
    logo: {
      "@type": "ImageObject" as const,
      url: brandLogoUrl(siteUrl),
      width: 512,
      height: 512,
    },
    description:
      "An independent senior-living community directory covering senior living, assisted living, memory care, and independent living, with transparent monthly price ranges.",
  };
}

export function websiteJsonLd(siteUrl: string) {
  return {
    "@type": "WebSite" as const,
    "@id": websiteId(siteUrl),
    name: "ClearCare Guide",
    url: siteUrl,
    description:
      "Independent directory of senior living communities. Compare published monthly price ranges and contact communities directly.",
    publisher: {
      "@id": organizationId(siteUrl),
    },
  };
}

export function homepageJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org" as const,
    "@graph": [websiteJsonLd(siteUrl), organizationJsonLd(siteUrl)],
  };
}
