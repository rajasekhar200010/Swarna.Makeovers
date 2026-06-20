import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Swarna Makeovers",
    short_name: "Swarna",
    description: "Luxury bridal makeup artist portfolio website",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF7F2",
    theme_color: "#D4A373",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png"
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png"
      }
    ]
  };
}
