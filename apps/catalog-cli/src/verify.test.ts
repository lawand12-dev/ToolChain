import { createHash } from "node:crypto";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { allOk, parseSha256Sums, verifyDirectory } from "./verify";

let dir: string;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "toolchain-verify-"));
});
afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
});

const sha = (text: string) => createHash("sha256").update(text).digest("hex");

describe("catalog verify", () => {
  it("parses sha256sum lines incl binary marker and comments", () => {
    const entries = parseSha256Sums(
      `# comment\n${"a".repeat(64)}  catalog.sqlite\n${"B".repeat(64)} *manifest.json\n\n`,
    );
    expect(entries).toEqual([
      { file: "catalog.sqlite", sha256: "a".repeat(64) },
      { file: "manifest.json", sha256: "b".repeat(64) },
    ]);
  });

  it("verifies SHA256SUMS matches and detects tampering", () => {
    writeFileSync(join(dir, "catalog.sqlite"), "snapshot-bytes");
    writeFileSync(join(dir, "SHA256SUMS"), `${sha("snapshot-bytes")}  catalog.sqlite\n`);
    const ok = verifyDirectory(dir);
    expect(allOk(ok.files)).toBe(true);

    writeFileSync(join(dir, "catalog.sqlite"), "tampered");
    const bad = verifyDirectory(dir);
    expect(allOk(bad.files)).toBe(false);
    expect(bad.files[0]?.actual).toBe(sha("tampered"));
  });

  it("falls back to manifest.json checksums and reports missing files", () => {
    writeFileSync(join(dir, "catalog.sqlite"), "snapshot-bytes");
    writeFileSync(
      join(dir, "manifest.json"),
      JSON.stringify({
        checksums: { "catalog.sqlite": sha("snapshot-bytes"), "gone.json": "c".repeat(64) },
      }),
    );
    const result = verifyDirectory(dir);
    expect(result.source.endsWith("manifest.json")).toBe(true);
    expect(result.files.find((f) => f.file === "gone.json")?.actual).toBeNull();
    expect(allOk(result.files)).toBe(false);
  });
});
