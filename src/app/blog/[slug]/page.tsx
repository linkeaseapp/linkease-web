import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogNav from "@/components/blog/BlogNav";
import BlogPostBody from "@/components/blog/BlogPostBody";
import { SiteFooter } from "@/components/SiteFooter";
import { getBlogPost as getBlogContent } from "@/content/blog";
import { getBlogPost as getBlogMeta } from "@/lib/blog";
import "@/styles/homepage.css";
import "@/styles/blog-post.css";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return [{ slug: "worldschooling-hubs" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogMeta(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const meta = getBlogMeta(slug);
  const content = getBlogContent(slug);
  if (!meta || !content) notFound();

  return (
    <div className="le-blog-post-page">
      <section className="lebp-post">
        <BlogNav />

        <header className="lebp-hero">
          <div className="lebp-eyebrow">{content.eyebrow}</div>
          <div className="lebp-title">{content.title}</div>
          <p className="lebp-intro">{content.intro}</p>

          <ul className="lebp-meta">
            {content.meta.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <figure className="lebp-image lebp-image--cover">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={content.heroImage.src}
              alt={content.heroImage.alt}
              loading="eager"
            />
            <figcaption className="lebp-caption">
              {content.heroImage.caption}
            </figcaption>
          </figure>
        </header>

        <article className="lebp-content">
          <BlogPostBody blocks={content.blocks} />
        </article>
      </section>

      <SiteFooter />
    </div>
  );
}
