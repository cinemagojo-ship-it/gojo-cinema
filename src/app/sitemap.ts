import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL.replace(/\/$/, "");
  const now = new Date();
  const routes = [
    "",
    "/about",
    "/experiences",
    "/experiences/private-movie",
    "/experiences/birthday-celebration",
    "/experiences/kitty-party",
    "/experiences/private-dining",
    "/experiences/anniversary",
    "/experiences/private-parties",
    "/gallery",
    "/book",
    "/contact",
    "/privacy-policy",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/experiences/") ? 0.9 : 0.8,
  }));
}
