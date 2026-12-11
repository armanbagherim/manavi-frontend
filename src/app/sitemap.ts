import type { MetadataRoute } from "next"

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://manavi-learning.com"

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/courses",
    "/marketplace",
    "/blogs",
    "/user-reviews",
    "/about-us",
    "/contact-us",
    "/support",
    "/sessions",
    "/gratitude-wall",
    "/events",
    "/login",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }))

  return staticRoutes
}
