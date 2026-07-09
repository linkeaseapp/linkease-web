import type { BlogContentBlock, BlogTextPart } from "@/content/blog/types";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/lib/constants";

function renderTextParts(parts: BlogTextPart[]) {
  return parts.map((part, index) =>
    part.type === "strong" ? (
      <strong key={index}>{part.value}</strong>
    ) : (
      <span key={index}>{part.value}</span>
    ),
  );
}

type Props = {
  blocks: BlogContentBlock[];
};

function BlogImage({
  src,
  alt,
  caption,
  loading = "lazy",
}: {
  src: string;
  alt: string;
  caption: string;
  loading?: "eager" | "lazy";
}) {
  const isExternal = src.startsWith("http");

  return (
    <figure
      className={`lebp-image${isExternal ? "" : " lebp-image--contain"}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading={loading} />
      <figcaption className="lebp-caption">{caption}</figcaption>
    </figure>
  );
}

function CtaBlock({
  title,
  text,
  id,
}: {
  title: string;
  text: string;
  id?: string;
}) {
  return (
    <div className="lebp-cta" id={id}>
      <h2>{title}</h2>
      <p>{text}</p>
      <div className="lebp-buttons">
        <a
          className="lebp-button"
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Download on the App Store
        </a>
        <a
          className="lebp-button"
          href={GOOGLE_PLAY_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Get it on Google Play
        </a>
      </div>
    </div>
  );
}

export default function BlogPostBody({ blocks }: Props) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return <p key={index}>{renderTextParts(block.parts)}</p>;

          case "heading":
            if (block.level === 2) {
              return <h2 key={index}>{block.text}</h2>;
            }
            return <h3 key={index}>{block.text}</h3>;

          case "list":
            return (
              <ul key={index}>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );

          case "pullquote":
            return (
              <div className="lebp-pull" key={index}>
                <strong>{block.label}</strong> {block.text}
              </div>
            );

          case "image":
            return (
              <BlogImage
                key={index}
                src={block.src}
                alt={block.alt}
                caption={block.caption}
                loading={block.loading}
              />
            );

          case "cta":
            return (
              <CtaBlock
                key={index}
                title={block.title}
                text={block.text}
                id={block.id}
              />
            );

          case "faq":
            return (
              <section className="lebp-faq" key={index}>
                <h2>{block.title}</h2>
                {block.items.map((item) => (
                  <details key={item.question}>
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </section>
            );

          default:
            return null;
        }
      })}
    </>
  );
}
