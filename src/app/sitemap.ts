import type { MetadataRoute } from "next";
import { businessConfig } from "@/data/business";
import { getPublishedPageRoutes } from "@/lib/verification";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = getPublishedPageRoutes();
  const lastModified = new Date(businessConfig.legal.lastUpdated);

  return routes.map((route) => ({
    url: new URL(route, businessConfig.siteUrl).toString(),
    lastModified,
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/book/" ? 0.9 : 0.7,
  }));
}
