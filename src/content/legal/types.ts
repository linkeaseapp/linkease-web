export type LegalInlinePart =
  | { type: "text"; value: string }
  | { type: "strong"; value: string }
  | { type: "em"; value: string }
  | { type: "link"; href: string; value: string }
  | { type: "br" };

export type LegalBlock =
  | { type: "h1"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "paragraph"; parts: LegalInlinePart[] }
  | { type: "list"; ordered?: boolean; items: LegalInlinePart[][] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "hr" };

export type LegalFaqItem = {
  question: string;
  paragraphs: string[];
};

export type LegalPageContent = {
  slug: string;
  title: string;
  description?: string;
  blocks?: LegalBlock[];
  faq?: LegalFaqItem[];
};
