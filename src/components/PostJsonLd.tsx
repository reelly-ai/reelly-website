import { posts } from "@/lib/posts";

const SITE = "https://reelly.ai";
const abs = (src: string) => (src.startsWith("/") ? SITE + src : src);

/** schema.org NewsArticle data of a news post, built from src/lib/posts.ts. */
export default function PostJsonLd({ slug }: { slug: string }) {
  const post = posts.find((p) => p.slug === slug);
  if (!post) throw new Error(`Post "${slug}" is missing in src/lib/posts.ts`);
  const url = `${SITE}/blog-posts/${slug}`;
  const org = { "@type": "Organization", name: "Reelly", url: SITE };
  const data = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    description: post.description,
    image: [abs(post.image)],
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    mainEntityOfPage: url,
    url,
    author: org,
    publisher: org,
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
