import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.seoName} — iPhone Repair`,
    short_name: site.name,
    description: "Doorstep iPhone screen, battery and camera repair across Dubai in 20 minutes.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    theme_color: "#0072bc",
    background_color: "#0b2447",
    icons: [
      { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
