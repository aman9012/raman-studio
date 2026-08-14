export type GalleryCategory = "wedding" | "portrait" | "product" | "commercial";

export type GalleryTileSize = "sm" | "wide" | "tall" | "lg";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
  size: GalleryTileSize;
}
