import { posts } from "@/lib/posts";

const fmt = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

/** Plain list of every post, so older news stay linked after they leave the 10-item lists. */
export default function AllPosts() {
  return (
    <section className="blog-section">
      <div className="w-layout-blockcontainer blog-container w-container" style={{ paddingTop: 60, paddingBottom: 40 }}>
        <h2 className="blog-h2-block">All news</h2>
        <div className="blog-list-articles-block">
          {posts.map((p) => (
            <a key={p.slug} href={`/blog-posts/${p.slug}`} className="blog-articles-block w-inline-block" style={{ width: "100%" }}>
              <time dateTime={p.date} className="blog-articles-category">
                {fmt.format(new Date(p.date))}
              </time>
              <p className="blog-articles-paragraph">{p.title}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
