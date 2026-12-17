import type { MetadataRoute } from "next";
import { portfolioData } from "@/data/portfolio";

const ROUTES = [
  "",
  "/about",
  "/jairosoft",
  "/pldt",
  "/certificate",
  "/documents",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map((route) => ({
    url: `${portfolioData.siteUrl}${route}`,
    lastModified,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
