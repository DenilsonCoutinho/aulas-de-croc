import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tudo de Crochê",
    short_name: "Tudo de Crochê",
    start_url: "/",
    display: "standalone",
    background_color: "#f6efe4",
    theme_color: "#9a4560",
    icons: [
      { src: "/icone-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icone-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
