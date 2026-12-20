import paul from "@/assets/contributors/paul-sheedy.webp.asset.json";
import deyrick from "@/assets/contributors/deyrick-allen.webp.asset.json";
import shaheen from "@/assets/contributors/shaheen-khatoon.webp.asset.json";
import moses from "@/assets/contributors/moses-bankole.webp.asset.json";
import miracle from "@/assets/highlights/miracle-keynote-trust.webp.asset.json";
import miracleHero from "@/assets/highlights/miracle-agholor-keynote.jpg.asset.json";
import oluchi from "@/assets/highlights/oluchi-book-launch.webp.asset.json";
import nicky from "@/assets/highlights/nicky-verd-portrait.jpg.asset.json";
import mfonobong from "@/assets/highlights/mfonobong-on-stage.webp.asset.json";
import sunday from "@/assets/highlights/sunday-ekpo-keynote.webp.asset.json";
import michael from "@/assets/michael_ejim.jpg.asset.json";
import { getMember } from "@/lib/team";
import allianceEmblem from "@/assets/partner-asset-vizion-emblem.webp.asset.json";
import assetCouncilLogo from "@/assets/partner-asset-council.png.asset.json";
import togetherArtwork from "@/assets/artwork/mimike-we-are-together.jpg.asset.json";
import reflectionArtwork from "@/assets/artwork/mimike-reflection.jpg.asset.json";
import optimismArtwork from "@/assets/artwork/mimike-optimism.jpg.asset.json";

export const CONTACT_EMAIL = "info@vxsummit.com";
export const partnerMailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Partnering with VX")}`;

export const alliancePartner = {
  name: "ASSET VIZION ALLIANCE",
  designation: "Founding research and innovation partner",
  url: "https://vizionalliance.org/",
  logo: allianceEmblem.url,
  description: "An international research, innovation and collaboration network connecting academics, researchers, engineers, entrepreneurs, businesses and institutions. The Alliance launched at the VX International Tech Conference in Manchester in December 2026.",
  council: {
    name: "Academic Council",
    url: "https://vizionalliance.org/governance",
    description: "The Alliance’s Academic Council provides academic leadership, research direction and scholarly collaboration, with responsibilities for academic quality, publications, events and researcher development.",
  },
} as const;

export const innovationEcosystem = [
  { name: alliancePartner.name, purpose: "The research network", detail: "Connects expertise across disciplines and institutions to develop research and innovation collaborations." },
  { name: "VizionMinds Technology Group", purpose: "The technology enterprise", detail: "Brings technology development, agentic AI and commercial expertise. VizionMinds Ltd provides administrative and operational support to the Alliance during its founding phase." },
  { name: "VX International", purpose: "The international stage", detail: "Brings research, enterprise and creative practice to conferences, business summits, exhibitions and public conversations." },
] as const;

export const assetCouncilPartner = {
  name: "ASSET Council",
  designation: "Academic collaboration partner",
  url: "https://assetgrp.org/",
  logo: assetCouncilLogo.url,
  description: "ASSET stands for Adaptive and Sustainable Science, Engineering and Technology. Its Council connects experts and professionals through knowledge exchange and multidisciplinary research, while the ASSET conference provides a forum for researchers, practitioners and educators to share ideas and findings.",
  distinction: "ASSET Council and the ASSET conference organisation are separate from ASSET VIZION ALLIANCE and its Academic Council.",
} as const;

export const technologyPartners = [
  {
    name: "Twin Insights",
    url: "https://www.twininsights.ai/",
    description: "Connects occupancy, safety, facilities and asset data in a live digital twin to support better building decisions.",
    contribution: "Paul Sheedy brought Twin Insights to the Manchester expert panel on trust, risk and real world impact.",
  },
  {
    name: "Sustainable Smart Technologies",
    url: "https://www.sustainablesmarttech.com/",
    description: "Provides monitoring and data insights for occupancy, indoor environments and energy to support smarter buildings and sustainability.",
    contribution: "Commercial Director Deyrick Allen delivered a keynote on AI accountability and joined the Manchester expert panel.",
  },
] as const;

export const culturalPartner = {
  name: "Mimike Art & Interiors",
  designation: "Cultural & Ambience Partner",
  url: "https://mimikeart.com/",
  description: "Curating original, hand painted artwork and executive ambience for the VX International Tech Summit.",
  showcase: {
    context: "An online selection connecting original art with VX’s themes of collaboration, vision and progress. This is not a record of artwork displayed at a past VX event.",
    artworks: [
      { name: "We Are Together", theme: "Collaboration", description: "Interlocking forms bring distinct elements together. For VX, the work reflects the strength of partnerships across research, enterprise and creative practice.", image: togetherArtwork.url, width: 1200, height: 1529, url: "https://mimikeart.com/products/we-are-together" },
      { name: "Reflection", theme: "Vision", description: "A cityscape and its reflections invite a moment of clarity. It connects with VX’s interest in thoughtful leadership, smart cities and the futures we choose to shape.", image: reflectionArtwork.url, width: 1200, height: 1568, url: "https://mimikeart.com/products/reflection" },
      { name: "Optimism", theme: "Progress", description: "Colour and textured movement suggest possibility. Our selection celebrates the constructive thinking that brings innovators and creative voices to the same table.", image: optimismArtwork.url, width: 1200, height: 1592, url: "https://mimikeart.com/products/optimism" },
    ],
  },
} as const;

export const academicCollaboration = {
  title: "Research meets the international stage.",
  status: "In planning",
  description: "VX plans to work with the separate ASSET Council and conference organisation on ASSET VX Week and academic talks, alongside its own tech conference and business summit. Together with ASSET VIZION ALLIANCE, we aim to connect researchers with industry through presentations, research showcases and knowledge exchange.",
  symposium: "An ASSET research symposium is being explored as part of this collaboration. Its format, academic review arrangements, hosts, dates and programme will be announced once agreed.",
  independence: "The Alliance, VizionMinds and VX retain distinct identities and responsibilities. Collaboration does not imply shared ownership, automatic appointments or endorsement by participating institutions.",
  publication: "A joint research and innovation review is under consideration. No publication date or call for papers has been announced.",
} as const;

export const vxPodcast = {
  description: "A monthly VX podcast is planned to connect research, technology and enterprise through conversations with researchers, innovators and business leaders, including voices from the Alliance.",
  status: "In preparation",
  release: "The first episode and release schedule will be announced.",
} as const;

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

// Themes are editorial summaries, not attributed quotations or a confirmed 2027 lineup.
export const heroVoices = [
  { name: "Nicky Verd", role: "Digital futurist and keynote speaker", photo: nicky.url, format: "portrait", theme: "AI. Truth. Trust. Accountability.", detail: "Her opening VX keynote explored AI and the global battle for truth, trust and accountability.", context: "Manchester 2026 · Opening keynote" },
  { name: "Miracle Agholor", role: "Founder and Chair, VX International", photo: miracleHero.url, format: "stage", imageAlt: "Miracle Agholor speaking at a previous keynote", theme: "Turning bold ideas into enterprise.", detail: "VizionMinds Founder and CEO, and VX Chair, connecting agentic AI, responsible innovation and research with real world opportunity.", context: "Founder perspective · Technology leadership", profileSlug: "miracle-agholor" },
  { name: "Oluchi Imoh", role: getMember("oluchi-imoh")?.note ?? "Digital Entrepreneur. Product Builder. AI Literacy Coach.", photo: oluchi.url, format: "stage", theme: "Ideas made visible.", detail: "Oluchi brought Visible by Design to the VX stage, connecting digital innovation, confidence and opportunity.", context: "Manchester 2026 · Book launch", profileSlug: "oluchi-imoh" },
  { name: "Dr. Mfonobong Charles Uko", role: "Head of Technology, VX · CTO, TISG Ltd", photo: mfonobong.url, format: "stage", theme: "Engineering what comes next.", detail: "Dr. Uko brings expertise in RF engineering, connected systems and technology leadership to VX.", context: "Manchester 2026 · On stage", profileSlug: "mfonobong-charles-uko" },
  { name: "Dr. Sunday Ekpo", role: "Partnerships Lead & Strategic Director", photo: sunday.url, format: "stage", theme: "Shaping the future of innovation.", detail: "Dr. Ekpo delivered a guest keynote on plans for innovation, bringing academic expertise, industry collaboration and hardware security standards to the VX stage.", context: "Manchester 2026 · Guest keynote", profileSlug: "sunday-ekpo" },
  { name: "Deyrick Allen", role: "Commercial Director, Sustainable Smart Technologies", photo: deyrick.url, format: "portrait", theme: "Would you trust AI with your home?", detail: "Deyrick’s keynote brought AI accountability into the places we live and work. He also joined the expert panel.", context: "Manchester 2026 · Keynote and panel" },
  { name: "Paul Sheedy", role: "Expert panellist · Twin Insights", photo: paul.url, format: "portrait", theme: "Beyond AI adoption.", detail: "Paul joined the panel on building trust, managing risk and driving real world impact, and presented Dr. Sunday Ekpo’s certificate.", context: "Manchester 2026 · Expert panel" },
  { name: "Michael Ejim", role: "Vice Chair, VX · CEO and Co-founder, TISG Ltd", photo: michael.url, format: "portrait", theme: "Turning ideas into enterprise.", detail: "Michael leads TISG’s vision and partnerships, with experience across SITA, Roche and Tech Mahindra. He joined the VX expert panel.", context: "Manchester 2026 · Enterprise and panel", profileSlug: "michael-ejim" },
  { name: "Dr. Shaheen Khatoon", role: "University of East London · Guest keynote speaker", photo: shaheen.url, format: "portrait", theme: "An academic perspective on AI.", detail: "Dr. Khatoon addressed the Manchester conference under the theme Building Trust in an AI Driven World.", context: "Manchester 2026 · Guest keynote" },
  { name: "Dr. Moses Bankole", role: "AI cybersecurity expert", photo: moses.url, format: "portrait", theme: "The conversation continues.", detail: "Dr. Bankole will join a future VX podcast exploring AI cybersecurity. The episode date will be announced.", context: "Looking ahead · Future podcast guest" },
] as const;

export const partnerOpportunities = [
  { title: "Sponsor", detail: "Put your organisation in front of founders, investors, researchers and policymakers at VX 2027 and the editions that follow." },
  { title: "Exhibit", detail: "Showcase products, prototypes and research on the exhibition floor and on stage." },
  { title: "Speak", detail: "Share your work as a keynote speaker, panellist or podcast guest." },
  { title: "Institutional partner", detail: "Professional bodies, innovation agencies and universities can shape programme themes and reach new talent with us." },
  { title: "Media partner", detail: "Cover VX events and collaborate on interviews, articles and podcast episodes." },
] as const;
