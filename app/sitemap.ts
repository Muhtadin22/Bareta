import type { MetadataRoute } from "next";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://barettamotoart.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/layanan", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/hasil-kerja", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/katalog", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/tentang-kami", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/kontak", priority: 0.9, changeFrequency: "monthly" as const },
  ];

  return routes.map((r) => ({
    url: `${BASE_URL}${r.path}`,
    lastModified: new Date(),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
