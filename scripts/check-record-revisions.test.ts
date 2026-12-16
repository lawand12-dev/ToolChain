import { describe, expect, it } from "vitest";
import { isResourceRecordPath, parseNameStatus, parseRevision } from "./check-record-revisions.js";

describe("parseRevision", () => {
  it("parses a plain revision", () => {
    expect(parseRevision("---\nrecord_revision: 3\n---\nbody")).toEqual({ kind: "ok", value: 3 });
  });

  it("tolerates BOM, CRLF, quotes, and trailing comments", () => {
    const text = '\uFEFF---\r\nrecord_revision: "7" # bumped\r\n---\r\nbody';
    expect(parseRevision(text)).toEqual({ kind: "ok", value: 7 });
  });

  it("reports unparsable when missing or non-numeric", () => {
    expect(parseRevision("---\nname: x\n---\n")).toEqual({ kind: "unparsable" });
    expect(parseRevision("---\nrecord_revision: soon\n---\n")).toEqual({ kind: "unparsable" });
    expect(parseRevision("no frontmatter")).toEqual({ kind: "unparsable" });
  });
});

describe("parseNameStatus", () => {
  it("parses modified, added, and deleted entries", () => {
    const out =
      "M\0knowledge/resources/a.md\0A\0knowledge/resources/b.md\0D\0knowledge/resources/c.md\0";
    expect(parseNameStatus(out)).toEqual([
      { status: "M", path: "knowledge/resources/a.md" },
      { status: "A", path: "knowledge/resources/b.md" },
      { status: "D", path: "knowledge/resources/c.md" },
    ]);
  });

  it("pairs rename old/new paths", () => {
    const out = "R100\0knowledge/resources/old.md\0knowledge/resources/new.md\0";
    expect(parseNameStatus(out)).toEqual([
      { status: "R100", oldPath: "knowledge/resources/old.md", path: "knowledge/resources/new.md" },
    ]);
  });

  it("returns empty for empty output", () => {
    expect(parseNameStatus("")).toEqual([]);
  });
});

describe("isResourceRecordPath", () => {
  it("accepts resource markdown records and excludes generated README indexes", () => {
    expect(isResourceRecordPath("knowledge/resources/ai-ml/agent-frameworks/langgraph.md")).toBe(
      true,
    );
    expect(isResourceRecordPath("knowledge/resources/product-collaboration/README.md")).toBe(false);
    expect(isResourceRecordPath("knowledge/resources/README.md")).toBe(false);
    expect(isResourceRecordPath("knowledge/resources/ai-ml/notes.txt")).toBe(false);
  });
});
