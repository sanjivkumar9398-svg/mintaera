import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mintaera Consulting",
    short_name: "Mintaera",
    description: "Business Growth. Sales Strategy. Revenue Acceleration.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B2420",
    theme_color: "#0B2420",
    icons: [
      { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
      { src: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
