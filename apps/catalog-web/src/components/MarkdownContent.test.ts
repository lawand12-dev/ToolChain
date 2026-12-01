import { describe, expect, it } from "vitest";
import { parseMarkdownBlocks } from "./MarkdownContent";

describe("parseMarkdownBlocks", () => {
  it("parses headings, paragraphs, lists, fenced code blocks, and tables", () => {
    const md = [
      "### Quick setup",
      "",
      "Install with npm or pnpm.",
      "",
      "```bash",
      "npm install hono",
      "```",
      "",
      "- Fast routing",
      "- Edge compatible",
      "",
      "| Col A | Col B |",
      "| :--- | :--- |",
      "| Val 1 | Val 2 |",
    ].join("\n");

    const blocks = parseMarkdownBlocks(md);
    expect(blocks.map((b) => b.type)).toEqual(["heading", "paragraph", "code", "list", "table"]);
    expect(blocks[2]).toEqual({ type: "code", lang: "bash", content: "npm install hono" });
    expect(blocks[4]).toEqual({
      type: "table",
      headers: ["Col A", "Col B"],
      rows: [["Val 1", "Val 2"]],
    });
  });

  it("handles ordered lists without merging into paragraphs", () => {
    const md = "1. First step\n2. Second step\n\nFollow-up paragraph.";
    const blocks = parseMarkdownBlocks(md);
    expect(blocks).toEqual([
      { type: "list", ordered: true, items: ["First step", "Second step"] },
      { type: "paragraph", text: "Follow-up paragraph." },
    ]);
  });
});
