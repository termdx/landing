import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TermDX — Independent engineering studio",
    short_name: "TermDX",
    description:
      "Short on engineers? TermDX helps product teams ship features, agencies deliver client sites and founders launch their first product.",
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
