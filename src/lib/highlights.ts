import photo0 from "@/assets/highlights/P1066751_2.webp.asset.json";
import photo1 from "@/assets/highlights/P1066754.webp.asset.json";
import photo2 from "@/assets/highlights/P1066761_1.webp.asset.json";
import photo3 from "@/assets/highlights/P1066769.webp.asset.json";
import photo4 from "@/assets/highlights/P1066773.webp.asset.json";
import photo5 from "@/assets/highlights/P1066775_1.webp.asset.json";
import photo6 from "@/assets/highlights/P1066780.webp.asset.json";
import photo7 from "@/assets/highlights/P1066785.webp.asset.json";
import photo8 from "@/assets/highlights/P1066791.webp.asset.json";
import photo9 from "@/assets/highlights/P1066873_1.webp.asset.json";

export const conferenceHighlights = [
  { id: "P1066751_2", url: photo0.url, title: "Award presentation 01", caption: "An award is presented on stage at the VX International Tech Conference UK.", category: "awards" },
  { id: "P1066754", url: photo1.url, title: "Award presentation 02", caption: "An award is presented on stage at the VX International Tech Conference UK.", category: "awards" },
  { id: "P1066761_1", url: photo2.url, title: "Award presentation 03", caption: "An award is presented on stage at the VX International Tech Conference UK.", category: "awards" },
  { id: "P1066769", url: photo3.url, title: "Award presentation 04", caption: "An award is presented on stage at the VX International Tech Conference UK.", category: "awards" },
  { id: "P1066773", url: photo4.url, title: "Award presentation 05", caption: "An award is presented on stage at the VX International Tech Conference UK.", category: "awards" },
  { id: "P1066775_1", url: photo5.url, title: "Award presentation 06", caption: "An award is presented on stage at the VX International Tech Conference UK.", category: "awards" },
  { id: "P1066780", url: photo6.url, title: "Award presentation 07", caption: "An award is presented on stage at the VX International Tech Conference UK.", category: "awards" },
  { id: "P1066785", url: photo7.url, title: "Award presentation 08", caption: "An award is presented on stage at the VX International Tech Conference UK.", category: "awards" },
  { id: "P1066791", url: photo8.url, title: "Award presentation 09", caption: "An award is presented on stage at the VX International Tech Conference UK.", category: "awards" },
  { id: "P1066873_1", url: photo9.url, title: "On stage", caption: "A speaker addresses the audience at the VX International Tech Conference UK.", category: "speaking" },
] as const;

export const awardHighlights = conferenceHighlights.filter(photo => photo.category === "awards");
export const homepageHighlights = [awardHighlights[0], awardHighlights[1], awardHighlights[2], awardHighlights[8]].filter((photo): photo is NonNullable<typeof photo> => photo !== undefined);
