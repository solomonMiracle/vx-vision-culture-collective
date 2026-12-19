import photo0 from "@/assets/highlights/P1066751_2.webp.asset.json";
import photo1 from "@/assets/highlights/P1066754.webp.asset.json";
import photo2 from "@/assets/highlights/P1066761_1.webp.asset.json";
import photo3 from "@/assets/highlights/P1066769.webp.asset.json";
import photo4 from "@/assets/highlights/P1066773.webp.asset.json";
import photo5 from "@/assets/highlights/P1066775_1.webp.asset.json";
import photo6 from "@/assets/highlights/P1066780.webp.asset.json";
import photo7 from "@/assets/highlights/P1066785.webp.asset.json";
import photo8 from "@/assets/highlights/P1066791.webp.asset.json";
import photo9 from "@/assets/highlights/P1066796.webp.asset.json";
import photo10 from "@/assets/highlights/P1066803.webp.asset.json";
import photo11 from "@/assets/highlights/P1066807.webp.asset.json";
import photo12 from "@/assets/highlights/P1066812_1.webp.asset.json";
import photo13 from "@/assets/highlights/P1066815_1.webp.asset.json";
import photo14 from "@/assets/highlights/P1066820.webp.asset.json";
import photo15 from "@/assets/highlights/P1066824.webp.asset.json";
import photo16 from "@/assets/highlights/P1066829.webp.asset.json";
import photo17 from "@/assets/highlights/P1066835.webp.asset.json";
import photo18 from "@/assets/highlights/P1066839.webp.asset.json";
import photo19 from "@/assets/highlights/P1066873_1.webp.asset.json";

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
  { id: "P1066796", url: photo9.url, title: "Award presentation 10", caption: "An award is presented on stage at the VX International Tech Conference UK.", category: "awards" },
  { id: "P1066803", url: photo10.url, title: "Award presentation 11", caption: "An award is presented on stage at the VX International Tech Conference UK.", category: "awards" },
  { id: "P1066807", url: photo11.url, title: "Award presentation 12", caption: "An award is presented on stage at the VX International Tech Conference UK.", category: "awards" },
  { id: "P1066812_1", url: photo12.url, title: "Award presentation 13", caption: "An award is presented on stage at the VX International Tech Conference UK.", category: "awards" },
  { id: "P1066815_1", url: photo13.url, title: "Award presentation 14", caption: "An award is presented on stage at the VX International Tech Conference UK.", category: "awards" },
  { id: "P1066820", url: photo14.url, title: "Award presentation 15", caption: "An award is presented on stage at the VX International Tech Conference UK.", category: "awards" },
  { id: "P1066824", url: photo15.url, title: "Award presentation 16", caption: "An award is presented on stage at the VX International Tech Conference UK.", category: "awards" },
  { id: "P1066829", url: photo16.url, title: "Award presentation 17", caption: "An award is presented on stage at the VX International Tech Conference UK.", category: "awards" },
  { id: "P1066835", url: photo17.url, title: "Award presentation 18", caption: "An award is presented on stage at the VX International Tech Conference UK.", category: "awards" },
  { id: "P1066839", url: photo18.url, title: "Award presentation 19", caption: "An award is presented on stage at the VX International Tech Conference UK.", category: "awards" },
  { id: "P1066873_1", url: photo19.url, title: "On stage", caption: "A speaker addresses the audience at the VX International Tech Conference UK.", category: "speaking" },
] as const;
export const awardHighlights = conferenceHighlights.filter(photo => photo.category === "awards");
export const homepageHighlights = awardHighlights.filter((_, index) => [0, 1, 10, 17].includes(index));
