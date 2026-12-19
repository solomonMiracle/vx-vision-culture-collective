import { describe, expect, it } from "vitest";
import { conferenceEvent, programmeEntries, programmeSpeakers } from "@/lib/conference-programme";
import { getMember } from "@/lib/team";

describe("Manchester conference record", () => {
  it("keeps the documented afternoon schedule without gaps", () => {
    expect(programmeEntries).toHaveLength(7);
    expect(programmeEntries[0]?.time).toBe("14:45 to 15:00");
    expect(programmeEntries.at(-1)?.time).toBe("17:47 to 18:00");
    for (let i = 1; i < programmeEntries.length; i++) {
      expect(programmeEntries[i]?.time.split(" to ")[0]).toBe(programmeEntries[i - 1]?.time.split(" to ")[1]);
    }
  });
  it("records the date and marks the event concluded", () => {
    expect(conferenceEvent.date).toBe("Thursday 10 December 2026");
    expect(conferenceEvent.status).toBe("Concluded");
  });
  it("links named contributors only to existing profiles", () => {
    for (const speaker of programmeSpeakers) {
      if ("slug" in speaker) expect(getMember(speaker.slug)).toBeDefined();
    }
  });
});
