import { conferenceHighlights } from "./highlights";

// A fixed, reviewed collection about Manchester 2026, not an expanding news archive.
export const vxReflections = [
  {
    slug: "miracle-agholor-trust-and-innovation",
    title: "Trust at the heart of innovation: Miracle Agholor at VX Manchester",
    description: "A VX reflection on Miracle Agholor’s Manchester keynote and why trust matters when turning technology into opportunity.",
    category: "Technology & enterprise",
    photoId: "miracle-keynote-trust",
    profileSlug: "miracle-agholor",
    contributor: "Miracle Agholor",
    sections: [
      { heading: "From technical possibility to human confidence", text: "At the Manchester conference on 10 December 2026, Miracle Agholor, Founder and Chair of VX, explored building technology people can trust and turning innovation into opportunity. His keynote connected two questions that matter to technology leaders: what can we create, and why should people choose to use it?" },
      { heading: "The VX perspective", text: "For VX, trust is not a finishing touch to innovation. It belongs in the conversation from the beginning. A demonstration can explain what a product does, but a meaningful exchange also gives people room to question its purpose, limitations and relevance. Bringing researchers, founders and practitioners together creates space for those questions without treating technical progress and human judgement as competing priorities." },
      { heading: "A conversation for partners", text: "This is why VX connects technology with enterprise and creative practice. Research needs opportunities to be understood beyond its immediate discipline, while organisations need a clear view of how ideas could serve people. We invite potential partners to contribute expertise, demonstrations and thoughtful discussion to that exchange. The next edition is VX 2027; its date and location have not been announced." },
    ],
  },
  {
    slug: "sunday-ekpo-research-and-innovation",
    title: "Research meets opportunity: Dr. Sunday Ekpo’s VX guest keynote",
    description: "Dr. Sunday Ekpo’s guest keynote on plans for innovation offers a starting point for VX’s research, industry and academic conversations.",
    category: "Research & innovation",
    photoId: "sunday-ekpo-keynote",
    profileSlug: "sunday-ekpo",
    contributor: "Dr. Sunday Ekpo",
    sections: [
      { heading: "An academic voice on the stage", text: "Dr. Sunday Ekpo delivered a guest keynote on plans for innovation at the VX International Tech Conference UK in Manchester. As VX’s Partnerships Lead and Strategic Director, he brings academic expertise and an interest in industry collaboration to the platform. The event photograph records his lecture, while a separate recognition photograph documents the Certificate of Distinguished Contribution presented to him by Paul Sheedy." },
      { heading: "The VX perspective", text: "Research and commercial opportunity are most useful together when neither loses its identity. Academic work needs room for careful inquiry. Industry discussion brings questions about application, implementation and the people an idea might serve. VX’s role is to create a stage where those perspectives can meet, rather than to claim that every promising idea is already a finished solution." },
      { heading: "Connecting distinct organisations", text: "ASSET Vizion Alliance is VX’s founding research and innovation partner, with academic collaboration also part of its purpose. The separate ASSET conference organisation contributes a distinct academic relationship. These organisations retain their own identities. Future academic collaboration is planned, not a published programme or a confirmed event schedule. Research groups and technology organisations can speak with VX about contributing to that conversation." },
    ],
  },
  {
    slug: "beyond-ai-adoption-trust-risk-impact",
    title: "Beyond AI adoption: trust, risk and real world impact at VX",
    description: "A VX reflection on the Manchester expert panel moderated by Chidiogo Maureen Maduka, connecting AI adoption with trust, risk and impact.",
    category: "AI & responsible innovation",
    photoId: "expert-panel-chidiogo-maduka",
    profileSlug: "chidiogo-maureen-maduka",
    contributor: "Chidiogo Maureen Maduka",
    sections: [
      { heading: "Beyond the decision to adopt", text: "Chidiogo Maureen Maduka moderated the Manchester expert panel, Beyond AI Adoption: Building Trust, Managing Risk and Driving Real World Impact. Paul Sheedy of Twin Insights and Deyrick Allen of Sustainable Smart Technologies joined the discussion. Deyrick’s keynote, Would you trust AI with your home?, also connected accountability with housing, data and human judgement." },
      { heading: "The VX perspective", text: "Adoption alone is not a complete measure of progress. For VX, the more useful conversation asks what changes for people when a technology is introduced. That means leaving room for questions about responsibility and risk alongside the excitement of a new capability. These are editorial reflections on the panel’s stated theme, not a transcript or quotations attributed to individual panellists." },
      { heading: "An invitation to contribute", text: "A panel gives different disciplines space to challenge assumptions in public. VX wants that exchange to continue through conferences, demonstrations and its planned podcast. Technology partners can contribute practical experience; researchers can bring questions that deserve closer investigation. Organisations interested in participating can explore VX’s partnership opportunities. The VX 2027 programme and podcast release dates remain to be announced." },
    ],
  },
] as const;

export function getVXReflection(slug: string) {
  const reflection = vxReflections.find(item => item.slug === slug);
  if (!reflection) return undefined;
  const photo = conferenceHighlights.find(item => item.id === reflection.photoId);
  return photo ? { ...reflection, photo } : undefined;
}