import type { MetadataRoute } from "next";
import { siteConfig } from "@/site.config";

const ROUTES = [
  { path: "/", priority: 1.0, changeFrequency: "monthly" as const },
  { path: "/why-adblue", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/configurator", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/how-it-works", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/models", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/business-setup", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/projects", priority: 0.75, changeFrequency: "monthly" as const },
  { path: "/about", priority: 0.7, changeFrequency: "yearly" as const },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.company.siteUrl.replace(/\/$/, "");
  return ROUTES.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date("2026-12-02T00:00:00.000Z"),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
