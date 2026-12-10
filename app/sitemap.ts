import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const pages = ["", "about/", "experience/", "projects/", "contact/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return (["fa", "en"] as const).flatMap((locale) =>
    pages.map((page) => ({
      url: `${SITE_URL}/${locale}/${page}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: page === "" ? 1 : 0.7,
    }))
  );
}
