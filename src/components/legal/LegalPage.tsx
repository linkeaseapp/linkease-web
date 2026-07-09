import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPageBody } from "@/components/legal/LegalPageBody";
import { PageShell } from "@/components/PageShell";
import { getLegalPage } from "@/content/legal";
import "@/styles/legal-page.css";

type Props = {
  slug: string;
  showTitle?: boolean;
};

export function createLegalPageMetadata(slug: string): Metadata {
  const page = getLegalPage(slug);
  if (!page) return {};

  return {
    title: page.title,
    description: page.description ?? `${page.title} for LinkEase.`,
  };
}

export function LegalPage({ slug, showTitle = true }: Props) {
  const page = getLegalPage(slug);
  if (!page) notFound();

  return (
    <PageShell toggleId={`le-legal-${slug}-nav-toggle`}>
      <main className="legal-page">
        {showTitle && !page.blocks?.some((block) => block.type === "h1") && (
          <h1>{page.title}</h1>
        )}
        <LegalPageBody content={page} />
      </main>
    </PageShell>
  );
}
