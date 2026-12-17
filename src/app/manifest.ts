import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TermDX — Independent engineering studio",
    short_name: "TermDX",
    description:
      "TermDX helps founders and product teams turn an idea into a scoped MVP, then build and launch it with UI, security and analytics checked from day one.",
    start_url: "/",
    display: "standalone",
    background_color: "#bdeee5",
    theme_color: "#bdeee5",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
