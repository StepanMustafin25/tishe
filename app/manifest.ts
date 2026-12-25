import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "тише.", short_name: "тише.", description: "Пространство поддержки без осуждения", lang: "ru", start_url: "/", display: "standalone", background_color: "#F7F6F1", theme_color: "#F7F6F1",
    icons: [{ src: "/icons/192.png", sizes: "192x192", type: "image/png" }, { src: "/icons/512.png", sizes: "512x512", type: "image/png" }, { src: "/icons/512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }] };
}
