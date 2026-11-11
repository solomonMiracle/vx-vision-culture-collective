import tech from "@/assets/events/tech-expo.jpg";
import business from "@/assets/events/business-panel.jpg";
import innovation from "@/assets/events/innovation-pitch.jpg";
import art from "@/assets/events/art-installation.jpg";
import fashion from "@/assets/events/fashion-runway.jpg";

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
    image: tech,
    name: "Tech",
    tagline: "Build what comes next.",
    description:
      "Explore artificial intelligence, robotics, blockchain and emerging technologies through demonstrations and discussions with the people building them.",
    topics: ["Artificial Intelligence", "Robotics & Automation", "Blockchain & Fintech", "Engineering", "Digital Infrastructure"],
  },
  {
    slug: "business",
    image: business,
    name: "Business",
    tagline: "Ideas into enterprise.",
    description:
      "Founders, investors and leaders turning bold ideas into companies, partnerships and economic growth across borders.",
    topics: ["Entrepreneurship", "Investment & Capital", "Digital Transformation", "Global Markets", "Leadership"],
  },
  {
    slug: "innovation",
    image: innovation,
    name: "Innovation",
    tagline: "Challenge the conventional.",
    description:
      "Research, science and practical breakthroughs in education, healthcare, energy and infrastructure that address real challenges.",
    topics: ["Science & Research", "Healthcare", "Energy & Climate", "Education", "Policy & Society"],
  },
  {
    slug: "art-culture",
    image: art,
    name: "Art & Culture",
    tagline: "Expression without borders.",
    description:
      "Artists, storytellers and cultural voices from Africa and around the world exploring identity, heritage and creative practice in a digital age.",
    topics: ["Visual Arts", "Music & Film", "Storytelling", "Heritage", "Creative Technology"],
  },
  {
    slug: "fashion",
    image: fashion,
    name: "Fashion",
    tagline: "Where design meets the future.",
    description:
      "Designers and brands redefining fashion through craft, sustainability and technology on a global stage.",
    topics: ["Design", "Sustainable Fashion", "Fashion Tech", "Brands & Retail", "Craft & Textiles"],
  },
];

export const getPillar = (slug: string) => pillars.find((p) => p.slug === slug);
