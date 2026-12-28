import techPhoto from "@/assets/photos/engineering-workstation.jpg.asset.json";
import businessPhoto from "@/assets/photos/business_session.jpg.asset.json";
import innovationPhoto from "@/assets/photos/innovation_workspace.jpg.asset.json";
import artPhoto from "@/assets/photos/gallery_discussion.jpg.asset.json";
import fashionPhoto from "@/assets/photos/fashion_studio.jpg.asset.json";

const tech = techPhoto.url;
const business = businessPhoto.url;
const innovation = innovationPhoto.url;
const art = artPhoto.url;
const fashion = fashionPhoto.url;

export type Pillar = {
  image: string;
  imageCaption: string;
  slug: string;
  searchTitle: string;
  name: string;
  tagline: string;
  description: string;
  topics: string[];
};

export const pillars: Pillar[] = [
  {
    slug: "tech",
    searchTitle: "Tech: AI, Robotics & Emerging Technology",
    image: tech,
    name: "Tech",
    imageCaption: "Engineering and technology",
    tagline: "Build what comes next.",
    description:
      "Explore artificial intelligence, robotics, blockchain and emerging technologies through demonstrations and discussions with the people building them.",
    topics: [
      "Artificial Intelligence",
      "Robotics & Automation",
      "Blockchain & Fintech",
      "Engineering",
      "Digital Infrastructure",
    ],
  },
  {
    slug: "business",
    searchTitle: "Business: Founders, Investors & Enterprise",
    image: business,
    name: "Business",
    imageCaption: "Enterprise and knowledge exchange",
    tagline: "Ideas into enterprise.",
    description:
      "Founders, investors and leaders turning bold ideas into companies, partnerships and economic growth across borders.",
    topics: [
      "Entrepreneurship",
      "Investment & Capital",
      "Digital Transformation",
      "Global Markets",
      "Leadership",
    ],
  },
  {
    slug: "innovation",
    searchTitle: "Innovation: Research & Practical Breakthroughs",
    image: innovation,
    name: "Innovation",
    imageCaption: "Collaborative workspaces",
    tagline: "Challenge the conventional.",
    description:
      "Research, science and practical breakthroughs in education, healthcare, energy and infrastructure that address real challenges.",
    topics: [
      "Science & Research",
      "Healthcare",
      "Energy & Climate",
      "Education",
      "Policy & Society",
    ],
  },
  {
    slug: "art-culture",
    searchTitle: "Art & Culture: Artists & Creative Practice",
    image: art,
    name: "Art & Culture",
    imageCaption: "Art and cultural exchange",
    tagline: "Expression without borders.",
    description:
      "Artists, storytellers and cultural voices from every part of the world exploring identity, heritage and creative practice in a digital age.",
    topics: ["Visual Arts", "Music & Film", "Storytelling", "Heritage", "Creative Technology"],
  },
  {
    slug: "fashion",
    searchTitle: "Fashion: Craft, Sustainability & Technology",
    image: fashion,
    name: "Fashion",
    imageCaption: "Fashion design studio",
    tagline: "Where design meets the future.",
    description:
      "Designers and brands redefining fashion through craft, sustainability and technology on a global stage.",
    topics: [
      "Design",
      "Sustainable Fashion",
      "Fashion Tech",
      "Brands & Retail",
      "Craft & Textiles",
    ],
  },
];

export const getPillar = (slug: string) => pillars.find((p) => p.slug === slug);
