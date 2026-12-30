import type { MetadataRoute } from "next";
import { readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { posts } from "@/lib/posts";

const BASE = "https://reelly.ai";
// Static pages served from public/ via rewrites in next.config.ts.
const EXTRA = ["/for-developer"];
// noindex pages, and /api whose canonical is /api-extended.
const EXCLUDE = new Set(["/password/login", "/password/sign-up", "/agent-profile", "/api"]);
const POST = "/blog-posts/";

// Every folder under src/app with a page.tsx is a public URL (built at build time).
function routes(dir: string, prefix = ""): string[] {
  const out: string[] = existsSync(join(dir, "page.tsx")) ? [prefix || "/"] : [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory() || /^[_(\[@.]/.test(e.name)) continue;
    out.push(...routes(join(dir, e.name), `${prefix}/${e.name}`));
  }
  return out;
}

// Pages with a known date of the last real change to the content. Update it together with the page.
const UPDATED: Record<string, string> = { "/about-company": "2026-12-30" };

// Only real dates: Google ignores lastmod when it is not accurate.
function lastModified(route: string): string | undefined {
  if (route === "/blog") return posts.map((p) => p.date).sort().at(-1);
  if (!route.startsWith(POST)) return UPDATED[route];
  const post = posts.find((p) => POST + p.slug === route);
  if (!post) throw new Error(`${route} is missing in src/lib/posts.ts`);
  return post.updated ?? post.date;
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [...routes(join(process.cwd(), "src/app")), ...EXTRA]
    .filter((r) => !EXCLUDE.has(r))
    .sort()
    .map((r) => ({
      url: BASE + (r === "/" ? "" : r),
      lastModified: lastModified(r),
      changeFrequency: r.startsWith("/blog-posts/") || r.startsWith("/terms/") ? "yearly" : "monthly",
      priority: r === "/" ? 1 : r.startsWith("/blog-posts/") || r.startsWith("/terms/") ? 0.5 : 0.8,
    }));
}
