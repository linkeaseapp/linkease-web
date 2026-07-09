#!/usr/bin/env python3
"""Convert extracted legal JSON into editable TypeScript content modules."""

from __future__ import annotations

import json
from pathlib import Path

GENERATED = Path(__file__).resolve().parents[1] / "src/content/legal/generated"
OUT = Path(__file__).resolve().parents[1] / "src/content/legal/pages"

SLUGS = [
    "privacy-policy",
    "cookie-policy",
    "terms-of-use-eula",
    "safety",
    "terms-for-partners-and-partner-agreement",
    "faq",
]

EXPORT_NAMES = {
    "privacy-policy": "privacyPolicyPage",
    "cookie-policy": "cookiePolicyPage",
    "terms-of-use-eula": "termsOfUseEulaPage",
    "safety": "safetyPage",
    "terms-for-partners-and-partner-agreement": "partnerAgreementPage",
    "faq": "faqPage",
}


def ts_string(value: str) -> str:
    return json.dumps(value, ensure_ascii=False)


def render_inline_part(part: dict) -> str:
    if part["type"] == "br":
        return "{ type: 'br' }"
    fields = [f"type: '{part['type']}'", f"value: {ts_string(part.get('value', ''))}"]
    if part["type"] == "link":
        fields.append(f"href: {ts_string(part.get('href', ''))}")
    return "{ " + ", ".join(fields) + " }"


def render_block(block: dict, indent: str = "  ") -> str:
    t = block["type"]
    if t in {"h1", "h2", "h3"}:
        return f"{indent}{{ type: '{t}', text: {ts_string(block['text'])} }},"
    if t == "hr":
        return f"{indent}{{ type: 'hr' }},"
    if t == "paragraph":
        parts = ", ".join(render_inline_part(p) for p in block["parts"])
        return f"{indent}{{ type: 'paragraph', parts: [{parts}] }},"
    if t == "list":
        items = []
        for item in block["items"]:
            parts = ", ".join(render_inline_part(p) for p in item)
            items.append(f"[{parts}]")
        ordered = "true" if block.get("ordered") else "false"
        return f"{indent}{{ type: 'list', ordered: {ordered}, items: [{', '.join(items)}] }},"
    if t == "table":
        headers = ", ".join(ts_string(h) for h in block["headers"])
        rows = []
        for row in block["rows"]:
            rows.append("[" + ", ".join(ts_string(cell) for cell in row) + "]")
        return (
            f"{indent}{{ type: 'table', headers: [{headers}], "
            f"rows: [{', '.join(rows)}] }},"
        )
    raise ValueError(f"Unknown block type: {t}")


def render_faq_item(item: dict, indent: str = "    ") -> str:
    paragraphs = ", ".join(ts_string(p) for p in item["paragraphs"])
    return (
        f"{indent}{{\n"
        f"{indent}  question: {ts_string(item['question'])},\n"
        f"{indent}  paragraphs: [{paragraphs}],\n"
        f"{indent}}},"
    )


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for slug in SLUGS:
        data = json.loads((GENERATED / f"{slug}.json").read_text(encoding="utf-8"))
        export_name = EXPORT_NAMES[slug]
        lines = [
            'import type { LegalPageContent } from "../types";',
            "",
            f"export const {export_name}: LegalPageContent = {{",
            f"  slug: {ts_string(data['slug'])},",
            f"  title: {ts_string(data['title'])},",
        ]
        if "faq" in data:
            lines.append("  faq: [")
            for item in data["faq"]:
                lines.append(render_faq_item(item))
            lines.append("  ],")
        else:
            lines.append("  blocks: [")
            for block in data["blocks"]:
                lines.append(render_block(block))
            lines.append("  ],")
        lines.append("};")
        lines.append("")
        (OUT / f"{slug}.ts").write_text("\n".join(lines), encoding="utf-8")
        print(f"Wrote {OUT / f'{slug}.ts'}")


if __name__ == "__main__":
    main()
