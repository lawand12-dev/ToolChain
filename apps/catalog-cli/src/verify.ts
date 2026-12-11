import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export function sha256OfFile(path: string): string {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

export type SumsEntry = { file: string; sha256: string };

/** Parse sha256sum-format lines (`<hex>  <file>` or `<hex> *<file>`), skipping blanks/comments. */
export function parseSha256Sums(text: string): SumsEntry[] {
  const out: SumsEntry[] = [];
  for (const rawLine of text.split("\n")) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const match = line.match(/^([0-9a-fA-F]{64})\s+\*?(\S.*)$/);
    if (match) out.push({ file: match[2] as string, sha256: (match[1] as string).toLowerCase() });
  }
  return out;
}

export type VerifiedFile = {
  file: string;
  expected: string;
  actual: string | null;
  ok: boolean;
};

export function verifyEntries(dir: string, entries: SumsEntry[]): VerifiedFile[] {
  return entries.map((entry) => {
    const target = join(dir, entry.file);
    const actual = existsSync(target) ? sha256OfFile(target) : null;
    return { file: entry.file, expected: entry.sha256, actual, ok: actual === entry.sha256 };
  });
}

/** Verify a directory against its SHA256SUMS, falling back to manifest.json checksums. */
export function verifyDirectory(dir: string): { source: string; files: VerifiedFile[] } {
  const sumsPath = join(dir, "SHA256SUMS");
  if (existsSync(sumsPath)) {
    const entries = parseSha256Sums(readFileSync(sumsPath, "utf8"));
    return { source: sumsPath, files: verifyEntries(dir, entries) };
  }
  const manifestPath = join(dir, "manifest.json");
  if (existsSync(manifestPath)) {
    const manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as {
      checksums?: Record<string, string>;
    };
    const entries = Object.entries(manifest.checksums ?? {}).map(([file, sha256]) => ({
      file,
      sha256: sha256.toLowerCase(),
    }));
    return { source: manifestPath, files: verifyEntries(dir, entries) };
  }
  throw new Error(`no SHA256SUMS or manifest.json checksums in ${dir}; nothing to verify against`);
}

export function allOk(files: VerifiedFile[]): boolean {
  return files.length > 0 && files.every((f) => f.ok);
}
