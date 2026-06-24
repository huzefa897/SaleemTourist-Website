import type { MetadataRoute } from "next";
import { routes } from "@/lib/routes";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/fares", "/fleet", "/about"].map((path) => ({
    url: `${siteConfig.url}${path}`,
  }));

  const routePages = routes.map((route) => ({
    url: `${siteConfig.url}/routes/${route.slug}`,
  }));

  return [...staticPages, ...routePages];
}
