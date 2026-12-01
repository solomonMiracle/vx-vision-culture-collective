import flyer from "@/assets/vx-tech-conference-flyer.jpg.asset.json";
import bulletin from "@/assets/vx-conference-bulletin.pdf.asset.json";
import brochure from "@/assets/vx-conference-brochure.pdf.asset.json";
import { getMember } from "@/lib/team";

export const programmeURL = "https://vxsummit.com/programme";
export const conferenceEvent = {
  name: "VX International Tech Conference UK",
  theme: "Building Trust in an AI Driven World",
  date: "Thursday 10 December 2026",
  time: "15:00 to 18:00 GMT",
  address: "115 Fairfield Street, Manchester M12 6EL, United Kingdom",
  mapsURL: "https://www.google.com/maps/search/?api=1&query=115%20Fairfield%20Street%2C%20Manchester%20M12%206EL%2C%20United%20Kingdom",
} as const;

// Reviewed conference brochure timings; shared with the public assistant.
export const programmeEntries = [
  ["15:00 to 15:15", "Registration, arrival and welcome networking"],
  ["15:15 to 15:25", "Opening remarks"],
  ["15:25 to 16:25", "Keynote session: four keynote addresses on technology, security, energy and innovation"],
  ["16:25 to 17:10", "Expert panel and audience Q&A: Beyond AI Adoption, Building Trust, Managing Risk and Driving Real World Impact"],
  ["17:10 to 17:25", "Book launch and author spotlight"],
  ["17:25 to 17:35", "Global talent and UK tech careers, the UK Global Talent route and endorsement pathways"],
  ["17:35 to 17:45", "Closing reflections and call to action"],
  ["17:45 to 18:00", "Networking, photographs and book signing"],
] as const;

export const programmeSpeakers = [
  { name: "Dr Shaheen Khatoon", role: "Keynote speaker" },
  { name: "Dr Sunday Ekpo", slug: "sunday-ekpo" },
  { name: "Miracle Agholor", slug: "miracle-agholor" },
  { name: "Deyrick Allen" },
  { name: "Oluchi Imoh", slug: "oluchi-imoh" },
  { name: "Paul Sheedy" },
  { name: "Michael Ejim", slug: "michael-ejim" },
  { name: "Darlyn Okojie", slug: "darlyn-okojie" },
  { name: "Chidiogo Maduka", slug: "chidiogo-maureen-maduka" },
] as const;

// Speaker cards for public pages: profile link, portrait and role come from the
// shared team data so a name never appears with two different titles.
export type ProgrammeSpeakerCard = { name: string; slug?: string; role?: string; photo?: string };

export const programmeSpeakerCards: ProgrammeSpeakerCard[] = programmeSpeakers.map((speaker) => {
  const member = "slug" in speaker ? getMember(speaker.slug) : undefined;
  const card: ProgrammeSpeakerCard = { name: speaker.name };
  if ("slug" in speaker) card.slug = speaker.slug;
  const role = "role" in speaker ? speaker.role : member?.role;
  if (role) card.role = role;
  if (member?.photo) card.photo = member.photo;
  return card;
});

export const conferenceDocuments = [
  { doc: "flyer", label: "Official flyer", meta: "JPG", href: flyer.url, file: "VX-International-Tech-Conference-2026-Flyer.jpg" },
  { doc: "bulletin", label: "Conference bulletin", meta: "PDF", href: bulletin.url, file: "VX-Conference-Bulletin.pdf" },
  { doc: "brochure", label: "Conference brochure", meta: "PDF", href: brochure.url, file: "VX-Conference-Brochure.pdf" },
] as const;