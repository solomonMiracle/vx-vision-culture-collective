import paul from "@/assets/contributors/paul-sheedy.webp.asset.json";
import deyrick from "@/assets/contributors/deyrick-allen.webp.asset.json";
import shaheen from "@/assets/contributors/shaheen-khatoon.webp.asset.json";
import moses from "@/assets/contributors/moses-bankole.webp.asset.json";
import miracle from "@/assets/highlights/miracle-keynote-trust.webp.asset.json";
import oluchi from "@/assets/highlights/oluchi-book-launch.webp.asset.json";

export const CONTACT_EMAIL = "info@vxsummit.com";
export const partnerMailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Partnering with VX")}`;

// The next edition. Date and city stay unannounced until the owner confirms them.
export const nextEdition = {
  name: "VX 2027",
  status: "Upcoming",
  date: "To be announced",
  location: "To be announced",
  consideration: "Birmingham, United Kingdom is under consideration",
  registration: "Not yet open",
} as const;

// Where VX has been and where it intends to go. Only Manchester has taken place.
export const destinations = [
  { place: "Manchester", country: "United Kingdom", status: "Held · December 2026" },
  { place: "Birmingham", country: "United Kingdom", status: "Under consideration · 2027" },
  { place: "Nigeria", country: "Africa", status: "On our roadmap" },
  { place: "China", country: "Asia", status: "On our roadmap" },
  { place: "Japan", country: "Asia", status: "On our roadmap" },
  { place: "Worldwide", country: "Every region", status: "Our ambition" },
] as const;

// Newsletter style announcements of contributions to the Manchester conference and what follows.
export const dispatches = [
  {
    id: "paul-sheedy",
    name: "Paul Sheedy",
    role: "Twin Insights",
    tag: "Expert panel",
    edition: "Manchester 2026",
    headline: "Paul Sheedy joins the expert panel on trust and real world impact",
    body: "Paul Sheedy of Twin Insights joined the expert panel, Beyond AI Adoption: Building Trust, Managing Risk and Driving Real World Impact. He also presented the Certificate of Distinguished Contribution to Dr. Sunday Ekpo.",
    photo: paul.url,
  },
  {
    id: "deyrick-allen",
    name: "Deyrick Allen",
    role: "Commercial Director, Sustainable Smart Technologies",
    tag: "Keynote on AI",
    edition: "Manchester 2026",
    headline: "Deyrick Allen asks: would you trust AI with your home?",
    body: "His keynote connected AI accountability with practical questions about housing, data and human judgement. He then joined the expert panel to continue the discussion.",
    photo: deyrick.url,
  },
  {
    id: "shaheen-khatoon",
    name: "Dr. Shaheen Khatoon",
    role: "Senior Lecturer, University of East London",
    tag: "Guest keynote",
    edition: "Manchester 2026",
    headline: "Dr. Shaheen Khatoon brings an academic voice to the keynote stage",
    body: "Dr. Shaheen Khatoon addressed the conference as a guest keynote speaker, under the theme Building Trust in an AI Driven World.",
    photo: shaheen.url,
  },
  {
    id: "moses-bankole",
    name: "Dr. Moses Bankole",
    role: "AI cybersecurity expert",
    tag: "VX podcast",
    edition: "Coming soon",
    headline: "Dr. Moses Bankole to join a future VX podcast",
    body: "An expert in AI cybersecurity, Dr. Moses Bankole will be a guest on a forthcoming episode of the VX podcast. The release date will be announced.",
    photo: moses.url,
  },
  {
    id: "miracle-agholor",
    name: "Miracle Agholor",
    role: "Founder and Chair, VX International",
    tag: "Founder keynote",
    edition: "Manchester 2026",
    headline: "Miracle Agholor puts trust at the heart of innovation",
    body: "In his keynote, Miracle Agholor explored building technology that people can trust and turning innovation into opportunity. The Founder and CEO of VizionMinds brings experience in agentic AI and responsible innovation to VX. His vision for the platform connects technology, business, innovation, art and culture, and fashion through conferences, exhibitions and international collaboration.",
    photo: miracle.url,
  },
  {
    id: "oluchi-imoh",
    name: "Oluchi Imoh",
    role: "Digital Entrepreneur. Product Builder. AI Literacy Coach.",
    tag: "Book launch",
    edition: "Manchester 2026",
    headline: "Oluchi Imoh brings Visible by Design to the VX stage",
    body: "Oluchi Imoh presented her book Visible by Design at the Manchester conference. A Digital Entrepreneur, Product Builder and AI Literacy Coach, she connects digital innovation with confidence and opportunity. Her YouTube community includes over 30,000 subscribers. As VX General Secretary, she helps connect ideas and people as the platform looks towards its next edition.",
    photo: oluchi.url,
  },
] as const;

export const partnerOpportunities = [
  { title: "Sponsor", detail: "Put your organisation in front of founders, investors, researchers and policymakers at VX 2027 and the editions that follow." },
  { title: "Exhibit", detail: "Showcase products, prototypes and research on the exhibition floor and on stage." },
  { title: "Speak", detail: "Share your work as a keynote speaker, panellist or podcast guest." },
  { title: "Institutional partner", detail: "Professional bodies, innovation agencies and universities can shape programme themes and reach new talent with us." },
  { title: "Media partner", detail: "Cover VX events and collaborate on interviews, articles and podcast episodes." },
] as const;
