import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
const hostedOriginals = new Set(Object.values(import.meta.glob("../assets/highlights/*.asset.json", { eager: true, import: "default" })).map(asset => (asset as {url:string}).url));
const originalAvailable = (url:string) => url.startsWith("/__l5e/") ? hostedOriginals.has(url) : existsSync("public" + url);
import { presentedPhoto, presentationPhotos, brandedVoices, dispatchPresentedPhoto, isBackdropEdited } from "@/lib/presentation-photos";
import { dispatches } from "@/lib/platform";
import { conferenceHighlights, curatedHighlights, homepageHighlights, sundayRecognition, keynoteVoices } from "@/lib/highlights";

describe("Conference photo collection", () => {
  it("includes both batches of uploaded photographs", () => {
    expect(conferenceHighlights).toHaveLength(31);
    expect(conferenceHighlights.map(photo => photo.id)).toContain("P1066839");
    expect(conferenceHighlights.map(photo => photo.id)).toContain("P1066751_2");
  });
  it("excludes informal and repetitive imagery from the public-facing selection", () => {
    expect(conferenceHighlights.some(photo => String(photo.id) === "417961")).toBe(false);
    expect(curatedHighlights).toHaveLength(26);
    expect(curatedHighlights.map(photo => photo.id)).not.toContain("414493");
    expect(curatedHighlights.map(photo => photo.id)).not.toContain("417961");
    expect(curatedHighlights.every(photo => photo && conferenceHighlights.includes(photo))).toBe(true);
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
  it("preserves all curated awards and uses a consistent editorial backdrop or original VX stage backdrop", () => {
    const matchingOriginals = new Set(["P1066839", "P1066858"]);
    const awards = curatedHighlights.filter(photo => photo.category === "awards");
    expect(awards).toHaveLength(19);
    for (const photo of awards) {
      expect(presentedPhoto(photo)).toBe(matchingOriginals.has(photo.id) ? photo.url : presentationPhotos[photo.id]);
      expect(originalAvailable(photo.url)).toBe(true);
      expect(originalAvailable(presentedPhoto(photo)) || existsSync("public" + presentedPhoto(photo))).toBe(true);
    }
    for (const path of Object.values(brandedVoices)) expect(existsSync("public" + path)).toBe(true);
  });
  it("applies the three requested editorial backdrops without deleting the original stage photos", () => {
    for (const id of ["miracle-keynote-trust", "P1066871", "P1066867"]) {
      const photo = conferenceHighlights.find(p => p.id === id)!;
      expect(isBackdropEdited(photo)).toBe(true);
      expect(originalAvailable(photo.url)).toBe(true);
      expect(originalAvailable(presentedPhoto(photo)) || existsSync("public" + presentedPhoto(photo))).toBe(true);
      expect(presentedPhoto(photo)).not.toBe(photo.url);
    }
    expect(brandedVoices["Oluchi Imoh"]).toBe(presentationPhotos["P1066871"]);
    expect(brandedVoices["Dr. Mfonobong Charles Uko"]).toBe(presentationPhotos["P1066867"]);
    expect(dispatchPresentedPhoto(dispatches.find(d => d.id === "miracle-agholor")!)).toBe(presentationPhotos["miracle-keynote-trust"]);
    expect(dispatchPresentedPhoto(dispatches.find(d => d.id === "oluchi-imoh")!)).toBe(presentationPhotos["P1066871"]);
    expect(existsSync("public" + presentationPhotos["miracle-keynote-opportunity"])).toBe(true);
  });
  it("uses the confirmed certificate photograph for Dr. Sunday's spotlight", () => {
    expect(sundayRecognition.id).toBe("P1066858");
    expect(sundayRecognition.caption).toContain("Paul Sheedy presents a Certificate of Distinguished Contribution to Dr. Sunday Ekpo");
  });
});
