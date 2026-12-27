import type { MetadataRoute } from "next";
import { listCommunities, listStates, listCitiesForState } from "@/lib/queries";
import { absoluteUrl, getSiteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [communities, states, siteUrl] = await Promise.all([listCommunities(), listStates(), getSiteUrl()]);
  const cityEntries = (
    await Promise.all(
      states.map(async (state) => {
        const cities = await listCitiesForState(state.state_slug);
        return cities.map((city) => ({
          url: absoluteUrl(siteUrl, `/states/${state.state_slug}/${city.city_slug}`),
        }));
      }),
    )
  ).flat();

  return [
    { url: absoluteUrl(siteUrl, "/") },
    { url: absoluteUrl(siteUrl, "/directory") },
    { url: absoluteUrl(siteUrl, "/for-communities") },
    { url: absoluteUrl(siteUrl, "/about") },
    { url: absoluteUrl(siteUrl, "/privacy") },
    ...states.map((state) => ({ url: absoluteUrl(siteUrl, `/states/${state.state_slug}`) })),
    ...cityEntries,
    ...communities.map((community) => ({ url: absoluteUrl(siteUrl, `/communities/${community.slug}`) })),
  ];
}
