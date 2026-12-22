import type { MetadataRoute } from "next";

import { env } from "@/config/env";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${env.siteUrl}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${env.siteUrl}/enquiry`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${env.siteUrl}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ];
}
