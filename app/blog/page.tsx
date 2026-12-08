import type { Metadata } from "next";
import BlogPostCard from "@/components/BlogPostCard";
import { fetchRSSPosts } from "@/lib/fetchRSS";
import { rssUrl } from "@/lib/content";

export const revalidate = 3600; // Refresh RSS hourly

export const metadata: Metadata = {
  title: "Writing",
  description: "Essays and notes by Rhys Earl.",
};

export default async function BlogPage() {
  const posts = await fetchRSSPosts(rssUrl, 12);

  return (
    <>
      <header className="wrap page-head">
        <p className="eyebrow" style={{ marginBottom: "1.25rem" }}>
          Writing
        </p>
        <h1 className="h1" style={{ maxWidth: "14ch" }}>
          Essays and notes
        </h1>
      </header>

      <div className="wrap page-body">
        {posts.length > 0 ? (
          <div className="post-grid">
            {posts.map((post) => (
              <BlogPostCard key={post.url} {...post} />
            ))}
          </div>
        ) : (
          <div className="card empty">
            <p>No posts yet. The first one is on its way.</p>
          </div>
        )}
      </div>
    </>
  );
}
