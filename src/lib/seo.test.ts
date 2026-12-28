import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { brandLogoUrl, homepageJsonLd, organizationId, websiteId } from "./brand.ts";

describe("homepageJsonLd", () => {
  const siteUrl = "https://clearcarefinder.com";
  const data = homepageJsonLd(siteUrl);
  const graph = data["@graph"];
  const website = graph.find((node) => node["@type"] === "WebSite");
  const organization = graph.find((node) => node["@type"] === "Organization");

  it("includes WebSite and Organization with consistent @id values", () => {
    assert.equal(data["@context"], "https://schema.org");
    assert.ok(website);
    assert.ok(organization);
    assert.equal(website["@id"], websiteId(siteUrl));
    assert.equal(organization["@id"], organizationId(siteUrl));
    assert.equal(website["@id"], "https://clearcarefinder.com/#website");
    assert.equal(organization["@id"], "https://clearcarefinder.com/#organization");
  });

  it("points WebSite.publisher at the Organization and uses an absolute 512px logo URL", () => {
    assert.ok(website);
    assert.ok(organization);
    assert.deepEqual(website.publisher, { "@id": organizationId(siteUrl) });
    assert.equal(organization.logo.url, brandLogoUrl(siteUrl));
    assert.equal(organization.logo.url, "https://clearcarefinder.com/icon.png");
    assert.equal(organization.logo.width, 512);
    assert.equal(organization.logo.height, 512);
    assert.match(organization.description, /independent senior-living community directory/i);
  });
});
