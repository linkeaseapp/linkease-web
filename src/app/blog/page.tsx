import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { blogPosts } from "@/lib/blog";
import "@/styles/homepage.css";
import "@/styles/blog-index.css";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical guides for worldschooling families and long-term travelers who want more real connection on the road.",
};

function formatBlogDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function BlogIndexPage() {
  return (
    <div className="le-blog-index-page le-homepage-wrap">
      <SiteHeader toggleId="le-blog-index-nav-toggle" />

      <main className="le-blog-index-main">
        <section className="le-blog-index-hero">
          <div className="le-blog-index-kicker">LinkEase Blog</div>
          <h1>Blog</h1>
          <p>
            Practical guides for worldschooling families and long-term travelers
            who want more real connection on the road.
          </p>
        </section>

        <section className="le-blog-index-list" aria-label="Latest blog articles">
          <div className="le-blog-index-grid">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}/`}
                className="le-blog-card"
              >
                <div className="le-blog-card-image">
                  <img src={post.image} alt={post.title} />
                </div>

                <div className="le-blog-card-text">
                  <p className="le-blog-card-meta">
                    {formatBlogDate(post.date)} · {post.readingTime}
                  </p>
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
