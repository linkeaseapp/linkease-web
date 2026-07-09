export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  image: string;
  tags: string[];
  readingTime: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "worldschooling-hubs",
    title:
      "Worldschooling Hubs: How to Find Community While Traveling With Kids",
    description:
      "A practical guide for traveling families who want real connection on the road — hubs, camps, informal communities and how to choose the right one.",
    date: "2026-07-07",
    image: "/images/blog/worldschooling_hub_linkease.jpg",
    tags: ["worldschooling", "hubs", "family-travel"],
    readingTime: "10 min",
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
