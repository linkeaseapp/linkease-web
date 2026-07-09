#!/usr/bin/env python3
"""Extract WordPress legal pages into structured JSON for Next.js content files."""

from __future__ import annotations

import json
import re
from html import unescape
from html.parser import HTMLParser
from pathlib import Path

XML_PATH = Path(__file__).resolve().parents[2] / "Linkease-Wordpress/linkease.WordPress.2026-07-08.xml"
OUT_DIR = Path(__file__).resolve().parents[1] / "src/content/legal/generated"

SLUGS = [
    "privacy-policy",
    "cookie-policy",
    "terms-of-use-eula",
    "safety",
    "terms-for-partners-and-partner-agreement",
    "faq",
]


def extract_page_xml(slug: str) -> tuple[str, str]:
    xml = XML_PATH.read_text(encoding="utf-8", errors="replace")
    items = re.findall(r"<item>(.*?)</item>", xml, re.DOTALL)
    for item in items:
        if not re.search(
            rf"<wp:post_name><!\[CDATA\[{re.escape(slug)}\]\]></wp:post_name>", item
        ):
            continue
        ptype = re.search(r"<wp:post_type><!\[CDATA\[(.*?)\]\]></wp:post_type>", item)
        if not ptype or ptype.group(1) != "page":
            continue
        title = re.search(r"<title><!\[CDATA\[(.*?)\]\]></title>", item)
        content = re.search(
            r"<content:encoded><!\[CDATA\[(.*?)\]\]></content:encoded>", item, re.DOTALL
        )
        return title.group(1) if title else slug, content.group(1) if content else ""
    raise ValueError(f"Page not found: {slug}")


def clean_wp_html(html: str) -> str:
    html = unescape(html)
    html = re.sub(r"\[/?vc_[^\]]+\]", "", html)
    html = re.sub(r"\[/?intro[^\]]*\]", "", html)
    html = re.sub(r"<!--.*?-->", "", html, flags=re.DOTALL)
    html = re.sub(r"<p>\s*</p>", "", html)
    html = re.sub(r'<span[^>]*style="[^"]*"[^>]*>', "<span>", html)
    html = re.sub(r"<span>\s*(.*?)\s*</span>", r"\1", html, flags=re.DOTALL)
    html = re.sub(r'data-[a-z-]+="[^"]*"', "", html)
    html = re.sub(r"<p>\[vc_row\].*?\[vc_column_text[^\]]*\]", "<p>", html)
    html = re.sub(r"\u00a0", " ", html)
    return wrap_bare_text(html)


def wrap_bare_text(html: str) -> str:
    """Wrap only standalone text lines; keep inline list/strong markup intact."""
    lines = html.split("\n")
    out: list[str] = []
    buf: list[str] = []

    def flush_buf() -> None:
        if not buf:
            return
        text = " ".join(buf).strip()
        buf.clear()
        if text:
            out.append(f"<p>{text}</p>")

    for line in lines:
        stripped = line.strip()
        if not stripped:
            flush_buf()
            continue
        if stripped.startswith("<"):
            flush_buf()
            out.append(stripped)
        else:
            buf.append(stripped)

    flush_buf()
    return "\n".join(out)


def parse_faq_toggles(html: str) -> list[dict]:
    items = []
    pattern = re.compile(
        r'\[vc_toggle title="([^"]+)"[^\]]*\](.*?)\[/vc_toggle\]',
        re.DOTALL,
    )
    for match in pattern.finditer(html):
        question = unescape(match.group(1).strip())
        answer_html = match.group(2)
        answer_html = re.sub(r"<br\s*/?>", "\n", answer_html)
        answer_html = re.sub(r"</p>\s*<p>", "\n\n", answer_html)
        answer_html = re.sub(r"<[^>]+>", "", answer_html)
        answer_html = unescape(answer_html).strip()
        paragraphs = [p.strip() for p in re.split(r"\n\s*\n", answer_html) if p.strip()]
        if not paragraphs:
            paragraphs = [answer_html] if answer_html else []
        items.append({"question": question, "paragraphs": paragraphs})
    return items


class BlockParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.blocks: list[dict] = []
        self._inline: list[dict] = []
        self._tag_stack: list[str] = []
        self._list_items: list[list[dict]] = []
        self._in_heading: str | None = None
        self._heading_text = ""
        self._table_headers: list[str] = []
        self._table_rows: list[list[str]] = []
        self._current_row: list[str] = []
        self._in_th = False
        self._in_td = False
        self._cell_text = ""

    def _flush_inline_to_paragraph(self) -> None:
        parts = [p for p in self._inline if p.get("value", True) or p["type"] == "br"]
        if parts:
            self.blocks.append({"type": "paragraph", "parts": parts})
        self._inline = []

    def _append_text(self, text: str) -> None:
        text = unescape(text)
        if not text:
            return
        if self._in_heading:
            self._heading_text += text
            return
        if self._in_th or self._in_td:
            self._cell_text += text
            return
        if self._tag_stack and self._tag_stack[-1] == "li":
            if self._inline and self._inline[-1]["type"] == "text":
                self._inline[-1]["value"] += text
            else:
                self._inline.append({"type": "text", "value": text})
            return
        if self._inline and self._inline[-1]["type"] == "text":
            self._inline[-1]["value"] += text
        else:
            self._inline.append({"type": "text", "value": text})

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attrs_dict = {k: v or "" for k, v in attrs}
        self._tag_stack.append(tag)
        if tag in {"h1", "h2", "h3"}:
            self._flush_inline_to_paragraph()
            self._in_heading = tag
            self._heading_text = ""
        elif tag == "p":
            if "li" not in self._tag_stack:
                self._flush_inline_to_paragraph()
        elif tag == "hr":
            self._flush_inline_to_paragraph()
            self.blocks.append({"type": "hr"})
        elif tag == "strong":
            self._inline.append({"type": "strong", "value": ""})
        elif tag == "em":
            self._inline.append({"type": "em", "value": ""})
        elif tag == "a":
            href = attrs_dict.get("href", "")
            self._inline.append({"type": "link", "href": href, "value": ""})
        elif tag == "br":
            self._inline.append({"type": "br"})
        elif tag == "ul":
            self._flush_inline_to_paragraph()
            self._list_items = []
        elif tag == "ol":
            self._flush_inline_to_paragraph()
            self._list_items = []
        elif tag == "li":
            self._inline = []
        elif tag == "table":
            self._flush_inline_to_paragraph()
            self._table_headers = []
            self._table_rows = []
        elif tag == "th":
            self._in_th = True
            self._cell_text = ""
        elif tag == "td":
            self._in_td = True
            self._cell_text = ""

    def handle_endtag(self, tag: str) -> None:
        if self._tag_stack and self._tag_stack[-1] == tag:
            self._tag_stack.pop()
        if tag == self._in_heading:
            text = " ".join(self._heading_text.split()).strip()
            if text:
                self.blocks.append({"type": tag, "text": text})
            self._in_heading = None
            self._heading_text = ""
        elif tag == "p":
            if "li" not in self._tag_stack:
                self._flush_inline_to_paragraph()
        elif tag == "li":
            self._list_items.append(self._inline[:])
            self._inline = []
        elif tag in {"ul", "ol"}:
            self.blocks.append(
                {"type": "list", "ordered": tag == "ol", "items": self._list_items[:]}
            )
            self._list_items = []
        elif tag == "th":
            self._in_th = False
            self._table_headers.append(self._cell_text.strip())
            self._cell_text = ""
        elif tag == "td":
            self._in_td = False
            self._current_row.append(self._cell_text.strip())
            self._cell_text = ""
        elif tag == "tr":
            if self._current_row:
                self._table_rows.append(self._current_row[:])
            self._current_row = []
        elif tag == "table":
            self.blocks.append(
                {
                    "type": "table",
                    "headers": self._table_headers[:],
                    "rows": self._table_rows[:],
                }
            )

    def handle_data(self, data: str) -> None:
        if self._in_heading:
            if (
                self._heading_text
                and not self._heading_text.endswith(" ")
                and data
                and not data.startswith(" ")
                and self._heading_text[-1].isalnum()
                and data[0].isalnum()
            ):
                self._heading_text += " "
            self._heading_text += data
            return
        if self._inline and self._inline[-1]["type"] in {"strong", "em", "link"}:
            self._inline[-1]["value"] += data
            return
        self._append_text(data)


def postprocess_blocks(blocks: list[dict], slug: str) -> list[dict]:
    result: list[dict] = []
    for block in blocks:
        if block["type"] != "paragraph":
            result.append(block)
            continue

        parts = block["parts"]
        if not parts:
            continue

        if slug == "safety" and block["type"] == "paragraph":
            strong = next((p for p in parts if p["type"] == "strong"), None)
            if strong:
                title = strong["value"].strip()
                if not result and title.startswith("Trust"):
                    result.append({"type": "h1", "text": title})
                    continue
                if re.match(r"^\d+\.\s", title) or title.endswith("Essentials"):
                    result.append({"type": "h2", "text": title})
                    continue

        # Safety page uses plain text section titles instead of headings.
        if slug == "safety" and block["type"] == "paragraph" and len(parts) == 1:
            value = parts[0].get("value", "").strip()
            if parts[0]["type"] in {"text", "strong"} and value:
                if not result and value.startswith("Trust"):
                    result.append({"type": "h1", "text": value})
                    continue
                if re.match(r"^\d+\.\s", value) or value.endswith("Essentials"):
                    result.append({"type": "h2", "text": value})
                    continue

        if slug == "safety":
            if len(parts) == 1 and parts[0]["type"] == "strong":
                result.append({"type": "h2", "text": parts[0]["value"].strip()})
                continue
            if parts[0]["type"] == "strong":
                title = parts[0]["value"].strip()
                rest = parts[1:]
                if len(title) < 120:
                    heading_type = "h1" if not result else "h2"
                    result.append({"type": heading_type, "text": title})
                    if rest:
                        result.append({"type": "paragraph", "parts": rest})
                    continue

        # Cookie policy bold pseudo-headings
        if slug == "cookie-policy" and len(parts) == 1 and parts[0]["type"] == "strong":
            result.append({"type": "h2", "text": parts[0]["value"].strip()})
            continue

        result.append(block)
    return result


def html_to_blocks(html: str, slug: str) -> list[dict]:
    parser = BlockParser()
    parser.feed(clean_wp_html(html))
    parser._flush_inline_to_paragraph()
    return postprocess_blocks(parser.blocks, slug)


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for slug in SLUGS:
        title, raw = extract_page_xml(slug)
        if slug == "faq":
            data = {"slug": slug, "title": title, "faq": parse_faq_toggles(raw)}
        else:
            data = {"slug": slug, "title": title, "blocks": html_to_blocks(raw, slug)}
        out = OUT_DIR / f"{slug}.json"
        out.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
        print(f"Wrote {out}")


if __name__ == "__main__":
    main()
