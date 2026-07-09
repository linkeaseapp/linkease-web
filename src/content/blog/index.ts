import type { BlogPostContent } from "./types";
import { worldschoolingHubsPost } from "./worldschooling-hubs";

export const blogPostsBySlug: Record<string, BlogPostContent> = {
  "worldschooling-hubs": worldschoolingHubsPost,
};

export function getBlogPost(slug: string): BlogPostContent | undefined {
  return blogPostsBySlug[slug];
}

export function getAllBlogSlugs(): string[] {
  return Object.keys(blogPostsBySlug);
}
