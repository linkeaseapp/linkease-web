import type { LegalBlock, LegalFaqItem, LegalInlinePart, LegalPageContent } from "@/content/legal/types";

type Props = {
  content: LegalPageContent;
};

function renderLegalInlineParts(parts: LegalInlinePart[]) {
  return parts.map((part, index) => {
    switch (part.type) {
      case "strong":
        return <strong key={index}>{part.value}</strong>;
      case "em":
        return <em key={index}>{part.value}</em>;
      case "link":
        return (
          <a key={index} href={part.href}>
            {part.value}
          </a>
        );
      case "br":
        return <br key={index} />;
      default:
        return <span key={index}>{part.value}</span>;
    }
  });
}

function LegalBlockView({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case "h1":
      return <h1>{block.text}</h1>;
    case "h2":
      return <h2>{block.text}</h2>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "paragraph":
      return <p>{renderLegalInlineParts(block.parts)}</p>;
    case "list":
      if (block.ordered) {
        return (
          <ol>
            {block.items.map((item, index) => (
              <li key={index}>{renderLegalInlineParts(item)}</li>
            ))}
          </ol>
        );
      }
      return (
        <ul>
          {block.items.map((item, index) => (
            <li key={index}>{renderLegalInlineParts(item)}</li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="legal-table-wrap">
          <table className="legal-table">
            {block.headers.length > 0 && (
              <thead>
                <tr>
                  {block.headers.map((header) => (
                    <th key={header}>{header}</th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "hr":
      return <hr />;
    default:
      return null;
  }
}

function FaqSection({ items }: { items: LegalFaqItem[] }) {
  return (
    <section className="legal-faq">
      {items.map((item) => (
        <details key={item.question} open={item.question.startsWith("1.")}>
          <summary>{item.question}</summary>
          {item.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </details>
      ))}
    </section>
  );
}

export function LegalPageBody({ content }: Props) {
  if (content.faq) {
    return <FaqSection items={content.faq} />;
  }

  return (
    <>
      {content.blocks?.map((block, index) => (
        <LegalBlockView key={index} block={block} />
      ))}
    </>
  );
}
