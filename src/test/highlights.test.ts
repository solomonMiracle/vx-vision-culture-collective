import { describe, expect, it } from "vitest";
import { conferenceHighlights, homepageHighlights, sundayRecognition, keynoteVoices } from "@/lib/highlights";

describe("Conference photo collection", () => {
  it("includes both batches of uploaded photographs", () => {
    expect(conferenceHighlights).toHaveLength(23);
    expect(conferenceHighlights.map(photo => photo.id)).toContain("P1066839");
    expect(conferenceHighlights.map(photo => photo.id)).toContain("P1066751_2");
  });
  it("shows Miracle once with trust and innovation combined, without repeated photographs", () => {
    expect(conferenceHighlights.map(photo => photo.id)).not.toContain("P1066773");
    const miraclePhotos = conferenceHighlights.filter(photo => photo.caption.includes("Miracle Agholor"));
    expect(miraclePhotos.map(photo => photo.id)).toEqual(["miracle-keynote-trust"]);
    expect(miraclePhotos[0]?.caption).toContain("turning innovation into opportunity");
    expect(keynoteVoices.map(voice => voice.name)).not.toContain("Miracle Agholor");
    const urls = [...conferenceHighlights.map(photo => photo.url), ...keynoteVoices.map(voice => voice.photo)];
    expect(new Set(urls).size).toBe(urls.length);
  });
  it("keeps the homepage curated rather than showing the whole collection", () => {
    expect(homepageHighlights).toHaveLength(4);
    expect(homepageHighlights.map(photo => photo.category)).toEqual(["speaking", "awards", "books", "speaking"]);
    expect(homepageHighlights.map(photo => photo.id)).toEqual(["miracle-keynote-trust", "P1066858", "P1066871", "P1066867"]);
  });
  it("uses the confirmed certificate photograph for Dr. Sunday's spotlight", () => {
    expect(sundayRecognition.id).toBe("P1066858");
    expect(sundayRecognition.caption).toContain("Paul Sheedy presents a Certificate of Distinguished Contribution to Dr. Sunday Ekpo");
  });
});
