import type { GalleryImage } from "@/types/gallery";

// Drop your files into public/images/gallery/ using these exact names,
// or edit the `src` paths below to match whatever you upload.
//
// PERFORMANCE NOTE: these are currently .png files. PNG is a lossless
// format meant for graphics/screenshots — for real photographs it produces
// files several times larger than a well-compressed .jpg for no visible
// quality gain. Re-export these from Lightroom/Photoshop as .jpg (quality
// ~80-85) and update the extensions below; this alone can meaningfully
// cut your page weight, since this gallery is 10 full-size images.
const galleryData: GalleryImage[] = [
  { id: "g01", src: "/images/gallery/gallery-01.png", alt: "Bride and groom during golden hour", category: "wedding", size: "lg" },
  { id: "g02", src: "/images/gallery/gallery-02.png", alt: "Studio portrait, soft light", category: "portrait", size: "sm" },
  { id: "g03", src: "/images/gallery/gallery-03.png", alt: "Product shot, watch on marble", category: "product", size: "tall" },
  { id: "g04", src: "/images/gallery/gallery-04.png", alt: "Wedding ring exchange", category: "wedding", size: "sm" },
  { id: "g05", src: "/images/gallery/gallery-05.png", alt: "Commercial campaign, lifestyle shot", category: "commercial", size: "wide" },
  { id: "g06", src: "/images/gallery/gallery-06.png", alt: "Candid portrait outdoors", category: "portrait", size: "sm" },
  { id: "g07", src: "/images/gallery/gallery-07.png", alt: "First dance at reception", category: "wedding", size: "sm" },
  { id: "g08", src: "/images/gallery/gallery-08.png", alt: "Brand ad shoot, studio lighting", category: "commercial", size: "tall" },
  { id: "g09", src: "/images/gallery/gallery-09.png", alt: "Product flat lay", category: "product", size: "sm" },
  { id: "g10", src: "/images/gallery/gallery-10.png", alt: "Bridal portrait, veil detail", category: "wedding", size: "wide" },
];

export default galleryData;
