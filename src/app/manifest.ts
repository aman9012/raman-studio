import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// TODO: add /public/icons/icon-192.png and /public/icons/icon-512.png
// (square PNGs, transparent or brand-colored background).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F8F6F2",
    theme_color: "#F8F6F2",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
