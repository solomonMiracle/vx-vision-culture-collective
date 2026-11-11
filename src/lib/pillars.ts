import tech from "@/assets/photos/tech-circuit.jpg.asset.json";
import business from "@/assets/photos/business-panel.jpg.asset.json";
import innovation from "@/assets/photos/innovation-lab.jpg.asset.json";
import art from "@/assets/photos/art-paint.jpg.asset.json";
import fashion from "@/assets/photos/fashion-portrait.jpg.asset.json";

export type Pillar = {
  image: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  topics: string[];
};

export const pillars: Pillar[] = [
  {
    slug: "tech",
    image: tech.url,
    name: "Tech",
    tagline: "Build what comes next.",
    description:
      "AI, robotics, blockchain and the emerging technologies reshaping how the world works — showcased by the people building them.",
    topics: ["Artificial Intelligence", "Robotics & Automation", "Blockchain & Fintech", "Engineering", "Digital Infrastructure"],
  },
  {
    slug: "business",
    image: business.url,
    name: "Business",
    tagline: "Ideas into enterprise.",
    description:
      "Founders, investors and leaders turning bold ideas into companies, partnerships and economic growth across borders.",
    topics: ["Entrepreneurship", "Investment & Capital", "Digital Transformation", "Global Markets", "Leadership"],
  },
  {
    slug: "innovation",
    image: innovation.url,
    name: "Innovation",
    tagline: "Challenge the conventional.",
    description:
      "Research, science and practical breakthroughs in education, healthcare, energy and infrastructure that create real-world impact.",
    topics: ["Science & Research", "Healthcare", "Energy & Climate", "Education", "Policy & Society"],
  },
  {
    slug: "art-culture",
    image: art.url,
    name: "Art & Culture",
    tagline: "Expression without borders.",
    description:
      "Artists, storytellers and cultural voices — from Africa and the world — shaping identity and imagination in a digital age.",
    topics: ["Visual Arts", "Music & Film", "Storytelling", "Heritage", "Creative Technology"],
  },
  {
    slug: "fashion",
    image: fashion.url,
    name: "Fashion",
    tagline: "Where design meets the future.",
    description:
      "Designers and brands redefining fashion through craft, sustainability and technology on a global stage.",
    topics: ["Design", "Sustainable Fashion", "Fashion Tech", "Brands & Retail", "Craft & Textiles"],
  },
];

export const getPillar = (slug: string) => pillars.find((p) => p.slug === slug);
