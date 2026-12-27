// These editorial versions use adapted VX backdrops; source archive images are kept separately.
export const presentationPhotos: Record<string,string> = {
  "miracle-keynote-trust": "/vx-editions/miracle-keynote-trust.webp",
  "miracle-keynote-opportunity": "/vx-editions/miracle-keynote-opportunity.webp",
  "P1066871": "/vx-editions/oluchi-book-launch.webp",
  "P1066867": "/vx-editions/mfonobong-on-stage.webp",
  "sunday-ekpo-keynote": "/vx-editions/sunday-ekpo-keynote.webp",
  "414491": "/vx-editions/414491.webp",
  "P1066751_2": "/vx-editions/P1066751_2.webp",
  "P1066754": "/vx-editions/P1066754.webp",
  "P1066780": "/vx-editions/P1066780.webp",
  "P1066761_1": "/vx-editions/P1066761_1.webp",
  "P1066769": "/vx-editions/P1066769.webp",
  "P1066785": "/vx-editions/P1066785.webp",
  "P1066791": "/vx-editions/P1066791.webp",
  "P1066807": "/vx-editions/P1066807.webp",
  "P1066796": "/vx-editions/P1066796.webp",
  "P1066835": "/vx-editions/P1066835.webp",
  "P1066803": "/vx-editions/P1066803.webp",
  "P1066812_1": "/vx-editions/P1066812_1.webp",
  "P1066820": "/vx-editions/P1066820.webp",
  "P1066815_1": "/vx-editions/P1066815_1.webp",
  "P1066829": "/vx-editions/P1066829.webp",
  "P1066824": "/vx-editions/P1066824.webp",
};
export function presentedPhoto(photo:{id:string;url:string}) {
  return presentationPhotos[photo.id] ?? photo.url;
}
export function isBackdropEdited(photo:{id:string;url:string}) {
  return Boolean(presentationPhotos[photo.id]);
}

export const brandedVoices: Record<string,string> = {
  "Oluchi Imoh": presentationPhotos["P1066871"]!,
  "Dr. Mfonobong Charles Uko": presentationPhotos["P1066867"]!,
  "Miracle Agholor": "/vx-editions/founder-perspective.webp",
  "Nicky Verd": "/vx-editions/nicky-vx.webp",
  "Deyrick Allen": "/vx-editions/deyrick-vx.webp",
  "Paul Sheedy": "/vx-editions/paul-vx.webp",
  "Michael Ejim": "/vx-editions/michael-vx.webp",
  "Dr. Shaheen Khatoon": "/vx-editions/shaheen-vx.webp",
  "Dr. Moses Bankole": "/vx-editions/moses-vx.webp",
  "Dr. Sunday Ekpo": "/vx-editions/sunday-ekpo-keynote.webp",
};

// Keep Manchester-event images in dispatches, rather than substituting an older keynote portrait.
export function dispatchPresentedPhoto(story:{id:string;name:string;photo:string}) {
  if (story.id === "miracle-agholor") return presentationPhotos["miracle-keynote-trust"]!;
  if (story.id === "oluchi-imoh") return presentationPhotos["P1066871"]!;
  return brandedVoices[story.name] ?? story.photo;
}
export const usesInsetStagePhoto = (name:string) => name === "Oluchi Imoh" || name === "Dr. Mfonobong Charles Uko";
