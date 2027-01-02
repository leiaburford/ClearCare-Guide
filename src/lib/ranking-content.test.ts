import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { CONTEXTUAL_LINKS, RANKING_SECTIONS, faqJsonLd } from "./ranking-content.ts";

describe("ranking content", () => {
  it("covers the six ranking-push pages with H1, section, and FAQ copy", () => {
    assert.deepEqual(Object.keys(RANKING_SECTIONS).sort(), [
      "/communities/81-oaks-senior-living",
      "/communities/aravilla-sarasota",
      "/states/arizona",
      "/states/colorado/denver",
      "/states/florida/sarasota",
      "/states/north-carolina",
    ]);

    for (const section of Object.values(RANKING_SECTIONS)) {
      assert.ok(section.h1.length > 0);
      assert.ok(section.heading.length > 0);
      assert.ok(section.paragraphs.length >= 4);
      assert.ok(section.faq.question.length > 0);
      assert.ok(section.faq.answer.length > 0);
    }
  });

  it("builds FAQ JSON-LD that matches the visible question and answer", () => {
    const faq = RANKING_SECTIONS["/states/florida/sarasota"].faq;
    const data = faqJsonLd(faq);
    assert.equal(data["@type"], "FAQPage");
    assert.equal(data.mainEntity[0].name, faq.question);
    assert.equal(data.mainEntity[0].acceptedAnswer.text, faq.answer);
  });

  it("adds the specified internal-link sources", () => {
    assert.ok(CONTEXTUAL_LINKS["/"].some((link) => link.href === "/states/florida/sarasota"));
    assert.ok(CONTEXTUAL_LINKS["/directory"].some((link) => link.href === "/communities/aravilla-sarasota"));
    assert.ok(CONTEXTUAL_LINKS["/states/florida"].some((link) => link.href === "/communities/81-oaks-senior-living"));
  });
});
