import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  // /password/* must stay crawlable: Google only sees their noindex if it can open them.
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/forms"] },
    sitemap: "https://reelly.ai/sitemap.xml",
    host: "https://reelly.ai",
  };
}
