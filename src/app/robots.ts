import type { MetadataRoute } from "next"

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://manavi-learning.com"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/profile", "/basket", "/payment", "/api"],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  }
}
