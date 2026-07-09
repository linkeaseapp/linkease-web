import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { blogPosts } from "@/lib/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "worldschoolingatlas",
    "partners",
    "blog",
    "faq",
    "safety",
    "privacy-policy",
    "cookie-policy",
    "terms-of-use-eula",
    "terms-for-partners-and-partner-agreement",
  ];

  return [
    ...staticPages.map((path) => ({
      url: `${SITE_URL}/${path}`,
      lastModified: new Date(),
    })),
    ...blogPosts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}/`,
      lastModified: new Date(post.date),
    })),
  ];
}
