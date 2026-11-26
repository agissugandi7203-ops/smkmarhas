import type { MetadataRoute } from "next";

const BASE_URL = "https://smkmarhas.sch.id";
const LAST_MODIFIED = "2026-11-26";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0 },
    { path: "/jurusan/pplg", priority: 0.9 },
    { path: "/jurusan/teknik-mesin", priority: 0.9 },
    { path: "/bursa-kerja", priority: 0.9 },
    { path: "/berita", priority: 0.8 },
    { path: "/fasilitas", priority: 0.8 },
    { path: "/guru-staf", priority: 0.7 },
    { path: "/ekstrakurikuler", priority: 0.7 },
    { path: "/galeri", priority: 0.7 },
    { path: "/kontak", priority: 0.8 },
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: route.priority,
  }));
}
