import { describe, expect, it } from "vitest";
import { conferenceDocuments, conferenceEvent, programmeEntries, programmeSpeakers, programmeURL } from "@/lib/conference-programme";
import { conferenceSources } from "@/lib/conference-content";
import { getMember } from "@/lib/team";

describe("Conference badge programme", () => {
  it("keeps the printed pass destination on the public domain", () => {
    expect(programmeURL).toBe("https://vxsummit.com/programme");
  });
  it("publishes the documented afternoon schedule without gaps", () => {
    expect(programmeEntries).toHaveLength(8);
    expect(programmeEntries[0]?.[0]).toBe("15:00 to 15:15");
    expect(programmeEntries.at(-1)?.[0]).toBe("17:45 to 18:00");
    for (let i = 1; i < programmeEntries.length; i++) {
      expect(programmeEntries[i]?.[0].split(" to ")[0]).toBe(programmeEntries[i - 1]?.[0].split(" to ")[1]);
    }
    expect(conferenceSources().programme.entries).toEqual(programmeEntries);
  });
  it("uses the confirmed date and exact venue address for directions", () => {
    expect(conferenceEvent.date).toBe("Thursday 10 December 2026");
    expect(conferenceEvent.time).toBe("15:00 to 18:00 GMT");
    expect(new URL(conferenceEvent.mapsURL).searchParams.get("query")).toBe(conferenceEvent.address);
  });
  it("links named contributors only to existing profiles", () => {
    for (const speaker of programmeSpeakers) {
      if ("slug" in speaker) expect(getMember(speaker.slug)).toBeDefined();
    }
  });
  it("retains same origin downloads and all three tracking categories", () => {
    expect(conferenceDocuments.map(document => document.doc)).toEqual(["flyer", "bulletin", "brochure"]);
    for (const document of conferenceDocuments) expect(document.href.startsWith("/__l5e/assets-v1/")).toBe(true);
  });
});