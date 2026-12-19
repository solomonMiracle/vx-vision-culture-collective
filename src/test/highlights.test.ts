import { describe, expect, it } from "vitest";
import { conferenceHighlights, homepageHighlights } from "@/lib/highlights";

describe("Conference photo collection", () => {
  it("includes both batches of uploaded photographs", () => {
    expect(conferenceHighlights).toHaveLength(23);
    expect(conferenceHighlights.map(photo => photo.id)).toContain("P1066839");
    expect(conferenceHighlights.map(photo => photo.id)).toContain("P1066751_2");
  });
  it("keeps presentation six without the duplicate presentation five", () => {
    expect(conferenceHighlights.map(photo => photo.id)).not.toContain("P1066773");
    expect(conferenceHighlights.find(photo => photo.id === "P1066775_1")?.title).toBe("Award presentation 06");
  });
  it("keeps the homepage curated rather than showing the whole collection", () => {
    expect(homepageHighlights).toHaveLength(4);
    expect(homepageHighlights.map(photo => photo.category)).toEqual(["awards", "awards", "speaking", "speaking"]);
    expect(homepageHighlights.map(photo => photo.id)).toEqual(["P1066751_2", "P1066754", "miracle-keynote-trust", "P1066867"]);
  });
});
