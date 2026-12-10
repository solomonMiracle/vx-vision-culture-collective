import { describe, expect, it } from "vitest";
import { conferenceDocuments, conferenceEvent, programmeEntries, programmeSpeakers, programmeURL, slidoURL } from "@/lib/conference-programme";
import { conferenceSources } from "@/lib/conference-content";
import { getMember } from "@/lib/team";

describe("Conference badge programme", () => {
  it("keeps the printed pass destination on the public domain", () => {
    expect(programmeURL).toBe("https://vxsummit.com/programme");
  });
  it("publishes the documented afternoon schedule without gaps", () => {
    expect(programmeEntries).toHaveLength(7);
    expect(programmeEntries[0]?.time).toBe("14:45 to 15:00");
    expect(programmeEntries.at(-1)?.time).toBe("17:47 to 18:00");
    for (let i = 1; i < programmeEntries.length; i++) {
      expect(programmeEntries[i]?.time.split(" to ")[0]).toBe(programmeEntries[i - 1]?.time.split(" to ")[1]);
    }
    expect(conferenceSources().programme.entries).toEqual(programmeEntries);
  });
  it("uses the confirmed date and exact venue address for directions", () => {
    expect(conferenceEvent.date).toBe("Thursday 10 December 2026");
    expect(conferenceEvent.time).toBe("14:45 to 18:00 GMT");
    expect(new URL(conferenceEvent.mapsURL).searchParams.get("query")).toBe(conferenceEvent.address);
  });
  it("links named contributors only to existing profiles", () => {
    for (const speaker of programmeSpeakers) {
      if ("slug" in speaker) expect(getMember(speaker.slug)).toBeDefined();
    }
  });
  it("publishes the scanned live Q&A destination on the programme page", () => {
    expect(slidoURL).toBe("https://qr.sli.do/6eYvY5mWGDG41VEJxcJDHF");
    expect(conferenceSources().website.liveQuestions.url).toBe(slidoURL);
  });
  it("retains same origin downloads and all three tracking categories", () => {
    expect(conferenceDocuments.map(document => document.doc)).toEqual(["flyer", "bulletin", "brochure"]);
    for (const document of conferenceDocuments) expect(document.href.startsWith("/__l5e/assets-v1/")).toBe(true);
  });
});