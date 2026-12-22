import type { MetadataRoute } from "next";
import { listCommunities, listStates, listCitiesForState } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [communities, states] = await Promise.all([listCommunities(), listStates()]);
  const cityEntries = (
    await Promise.all(
      states.map(async (state) => {
        const cities = await listCitiesForState(state.state_slug);
        return cities.map((city) => ({
          url: `/states/${state.state_slug}/${city.city_slug}`,
        }));
      }),
    )
  ).flat();

  return [
    { url: "/" },
    { url: "/directory" },
    { url: "/for-communities" },
    { url: "/about" },
    { url: "/privacy" },
    ...states.map((state) => ({ url: `/states/${state.state_slug}` })),
    ...cityEntries,
    ...communities.map((community) => ({ url: `/communities/${community.slug}` })),
  ];
}
