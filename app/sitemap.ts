import type { MetadataRoute } from "next";
import { brand } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = brand.url.replace(/\/$/, "");
  const routes = [
    "/",
    "/transport",
    "/formations",
    "/rejoindre",
    "/rejoindre/devenir-chauffeur",
    "/rejoindre/devenir-sous-traitant",
    "/contact",
    "/mentions-legales",
    "/politique-de-confidentialite",
    "/termes-et-conditions",
  ];
  return routes.map((r) => ({
    url: `${base}${r}`,
    lastModified: now,
    changeFrequency: r === "/" ? "monthly" : "yearly",
    priority: r === "/" ? 1 : r.includes("legales") ? 0.3 : 0.7,
  }));
}
