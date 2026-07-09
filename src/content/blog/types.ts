export type BlogContentBlock =
  | { type: "paragraph"; parts: BlogTextPart[] }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "list"; items: string[] }
  | { type: "pullquote"; label: string; text: string }
  | {
      type: "image";
      src: string;
      alt: string;
      caption: string;
      loading?: "eager" | "lazy";
    }
  | {
      type: "cta";
      id?: string;
      title: string;
      text: string;
    }
  | {
      type: "faq";
      title: string;
      items: { question: string; answer: string }[];
    };

export type BlogTextPart =
  | { type: "text"; value: string }
  | { type: "strong"; value: string };

export type BlogPostContent = {
  slug: string;
  eyebrow: string;
  title: string;
  intro: string;
  meta: string[];
  heroImage: {
    src: string;
    alt: string;
    caption: string;
  };
  blocks: BlogContentBlock[];
};

export function p(...parts: BlogTextPart[]): BlogContentBlock {
  return { type: "paragraph", parts };
}

export function text(value: string): BlogTextPart {
  return { type: "text", value };
}

export function strong(value: string): BlogTextPart {
  return { type: "strong", value };
}

export function h2(text: string): BlogContentBlock {
  return { type: "heading", level: 2, text };
}

export function h3(text: string): BlogContentBlock {
  return { type: "heading", level: 3, text };
}

export function list(items: string[]): BlogContentBlock {
  return { type: "list", items };
}

export function pullquote(label: string, text: string): BlogContentBlock {
  return { type: "pullquote", label, text };
}

export function image(
  src: string,
  alt: string,
  caption: string,
  loading: "eager" | "lazy" = "lazy",
): BlogContentBlock {
  return { type: "image", src, alt, caption, loading };
}

export function cta(
  title: string,
  text: string,
  id?: string,
): BlogContentBlock {
  return { type: "cta", title, text, id };
}

export function faq(
  title: string,
  items: { question: string; answer: string }[],
): BlogContentBlock {
  return { type: "faq", title, items };
}
