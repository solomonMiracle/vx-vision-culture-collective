
// Record of the concluded Manchester conference, shared with the public assistant.
export const conferenceEvent = {
  name: "VX International Tech Conference UK",
  theme: "Building Trust in an AI Driven World",
  status: "Concluded",
  date: "Thursday 10 December 2026",
  time: "14:45 to 18:00 GMT",
  address: "115 Fairfield Street, Manchester M12 6EL, United Kingdom",
} as const;

export type ProgrammeEntry = {
  time: string;
  title: string;
  kind: "session" | "break";
  detail?: string;
  items?: readonly { time: string; name: string; role?: string }[];
  panel?: { members: readonly { name: string; org: string }[]; moderator: { name: string; role: string } };
};

// Official conference programme document (VX_Tech_Summit_2026_Programme.pdf); shared with the public assistant.
export const programmeEntries: readonly ProgrammeEntry[] = [
  { time: "14:45 to 15:00", kind: "break", title: "Registration, arrival and welcome", detail: "Check in, refreshments and opening welcome · 15 mins" },
  { time: "15:00 to 15:43", kind: "session", title: "Keynote session · Part 1", detail: "Building Trust in an AI Driven World: Responsible Innovation and Global Opportunities", items: [
    { time: "15:00 to 15:05", name: "Opening remarks and introduction to the keynote session" },
    { time: "15:05 to 15:27", name: "Nicky Verd", role: "Futurist In Residence (Human Centric AI)" },
    { time: "15:27 to 15:43", name: "Miracle Agholor", role: "Founder and CEO, VizionMinds Technology Group" },
  ] },
  { time: "15:43 to 15:53", kind: "break", title: "Ice breaker and games", detail: "Get to know you activity to re energise the room · 10 mins" },
  { time: "15:53 to 16:42", kind: "session", title: "Keynote session · Part 2", items: [
    { time: "15:53 to 16:10", name: "Dr Shaheen Khatoon", role: "Senior Lecturer, University of East London" },
    { time: "16:10 to 16:27", name: "Dr Sunday Ekpo", role: "Chartered Engineer; Chair, IEEE P3718, Manchester Metropolitan University" },
    { time: "16:27 to 16:42", name: "Deyrick Allen", role: "Sustainable Smart Technologies" },
  ] },
  { time: "16:42 to 16:57", kind: "break", title: "Break and photographs", detail: "15 mins" },
  { time: "16:57 to 17:47", kind: "session", title: "Expert panel discussion and audience Q&A", detail: "Beyond AI Adoption: Building Trust, Managing Risk and Driving Real World Impact · 50 mins (35 discussion, 15 Q&A)", panel: {
    members: [
      { name: "Deyrick Allen", org: "Sustainable Smart Technologies" },
      { name: "Paul Sheedy", org: "Twin Insights" },
      { name: "Oluchi Imoh", org: "DoValley Ltd" },
      { name: "Michael Ejim", org: "CEO, TISG" },
    ],
    moderator: { name: "Chidiogo Maduka", role: "AI Strategist" },
  } },
  { time: "17:47 to 18:00", kind: "session", title: "Book launch, awards and networking", detail: "Official book launch, presentation of awards, networking and close" },
];

export const programmeSpeakers = [
  { name: "Nicky Verd", role: "Keynote · Futurist In Residence" },
  { name: "Miracle Agholor", role: "Keynote", slug: "miracle-agholor" },
  { name: "Dr Shaheen Khatoon", role: "Keynote · University of East London" },
  { name: "Dr Sunday Ekpo", role: "Keynote", slug: "sunday-ekpo" },
  { name: "Deyrick Allen", role: "Keynote and panellist" },
  { name: "Paul Sheedy", role: "Panellist · Twin Insights" },
  { name: "Oluchi Imoh", role: "Panellist", slug: "oluchi-imoh" },
  { name: "Michael Ejim", role: "Panellist", slug: "michael-ejim" },
  { name: "Chidiogo Maduka", role: "Panel moderator", slug: "chidiogo-maureen-maduka" },
] as const;
