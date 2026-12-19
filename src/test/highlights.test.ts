import { describe, expect, it } from "vitest";
import { awardHighlights, conferenceHighlights, homepageHighlights } from "@/lib/highlights";

describe("Conference photo collection", () => {
  it("includes both batches of uploaded photographs", () => {
    expect(conferenceHighlights).toHaveLength(20);
    expect(conferenceHighlights.map(photo => photo.id)).toContain("P1066839");
    expect(conferenceHighlights.map(photo => photo.id)).toContain("P1066751_2");
  });
  it("keeps the homepage curated rather than showing the whole collection", () => {
    expect(homepageHighlights).toHaveLength(4);
    expect(homepageHighlights.every(photo => awardHighlights.includes(photo))).toBe(true);
  });
});
