import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      // Search engines need to crawl the site to read its noindex directive.
      allow: "/",
    },
  }
}
