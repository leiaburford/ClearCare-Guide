import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  DESCRIPTION_MAX,
  PAGE_SEO_OVERRIDES,
  TITLE_MAX,
  citySeo,
  communitySeo,
  communityTitle,
  fitDescription,
  pageMetadata,
  stateSeo,
} from "./page-seo.ts";
import type { Community } from "./types.ts";

const sampleCommunity = {
  slug: "sample-community",
  name: "Sample Community",
  city: "Austin",
  state_code: "TX",
  care_types: ["Assisted Living", "Memory Care"],
} as Community;

describe("PAGE_SEO_OVERRIDES", () => {
  const entries = Object.entries(PAGE_SEO_OVERRIDES);

  it("keeps every override title and description within the spec limits", () => {
    assert.equal(entries.length, 30);
    for (const [path, seo] of entries) {
      assert.ok(seo.title.length <= TITLE_MAX, `${path} title is ${seo.title.length}`);
      assert.ok(seo.description.length <= DESCRIPTION_MAX, `${path} description is ${seo.description.length}`);
      assert.equal(seo.description.includes("ZIP"), false);
    }
  });

  it("uses unique titles and descriptions", () => {
    const titles = entries.map(([, seo]) => seo.title);
    const descriptions = entries.map(([, seo]) => seo.description);
    assert.equal(new Set(titles).size, titles.length);
    assert.equal(new Set(descriptions).size, descriptions.length);
  });

  it("emits absolute titles and self-referencing canonicals", () => {
    const metadata = pageMetadata("/states/colorado", PAGE_SEO_OVERRIDES["/states/colorado"]);
    assert.deepEqual(metadata.title, { absolute: "Assisted Living Cost in Colorado | ClearCare Guide" });
    assert.deepEqual(metadata.alternates, { canonical: "/states/colorado" });
  });
});

describe("template metadata", () => {
  it("builds community, state, and city templates when no override exists", () => {
    assert.equal(
      communitySeo(sampleCommunity).title,
      "Sample Community in Austin, TX | ClearCare Guide",
    );
    assert.match(communitySeo(sampleCommunity).description, /assisted living and memory care/);
    assert.equal(stateSeo({ state: "Texas", state_slug: "texas" }, "Austin").title, "Senior Living Cost in Texas | ClearCare Guide");
    assert.equal(
      citySeo({ city: "Austin", city_slug: "austin", state_code: "TX", state_slug: "texas" }).title,
      "Senior Living in Austin, TX | ClearCare Guide",
    );
  });

  it("prefers exact URL overrides over templates", () => {
    const community = {
      ...sampleCommunity,
      slug: "aravilla-sarasota",
      name: "Aravilla Sarasota",
      city: "Sarasota",
      state_code: "FL",
    } as Community;
    assert.equal(communitySeo(community).title, "Aravilla Sarasota: Assisted Living & Memory Care Guide");
  });

  it("shortens long community titles and descriptions", () => {
    assert.equal(
      communityTitle({
        name: "First Choice Assisted Living",
        city: "Phoenix",
        state_code: "AZ",
      }),
      "First Choice Assisted Living in Phoenix, AZ",
    );
    const description = fitDescription(
      "Explore Maravilla Scottsdale for independent living, assisted living, and memory care in Scottsdale, AZ. Review community details and amenities, then ask about pricing and availability.",
    );
    assert.ok(description.length <= DESCRIPTION_MAX);
  });
});
