import type { MetadataRoute } from "next";

import { admissionSession, school } from "@/config/school";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${school.name} — Admissions ${admissionSession.label}`,
    short_name: `${school.shortName} Admissions`,
    start_url: "/",
    display: "standalone",
    background_color: "#fbf8f2",
    theme_color: "#0a1f44",
    icons: [
      { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
