import { createHash, createPublicKey, type KeyObject, verify } from "node:crypto";
import { existsSync, readFileSync, realpathSync, statSync } from "node:fs";
import { isAbsolute, join, relative, resolve, sep } from "node:path";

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

function isPathInside(root: string, target: string): boolean {
  const rel = relative(root, target);
  return rel === "" || (rel !== ".." && !rel.startsWith(`..${sep}`) && !isAbsolute(rel));
}

export function verifyEntries(dir: string, entries: SumsEntry[]): VerifiedFile[] {
  const root = resolve(dir);
  let realRoot: string | null = null;
  try {
    realRoot = realpathSync(root);
  } catch {
    realRoot = null;
  }
  return entries.map((entry) => {
    const rejected: VerifiedFile = {
      file: entry.file,
      expected: entry.sha256,
      actual: null,
      ok: false,
    };
    const target = resolve(root, entry.file);
    if (!isPathInside(root, target)) return rejected;
    let stat: ReturnType<typeof statSync>;
    try {
      stat = statSync(target);
    } catch {
      return rejected;
    }
    if (!stat.isFile()) return rejected;
    let fileToHash = target;
    if (realRoot !== null) {
      try {
        const realTarget = realpathSync(target);
        if (!isPathInside(realRoot, realTarget)) return rejected;
        fileToHash = realTarget;
      } catch {
        return rejected;
      }
    }
    let actual: string | null;
    try {
      actual = sha256OfFile(fileToHash);
    } catch {
      actual = null;
    }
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

/** Load an Ed25519 public key from a PEM string or a path to a PEM file. */
export function loadPublicKey(publicKeyPem: string): KeyObject {
  const pem =
    publicKeyPem.includes("BEGIN") || !existsSync(publicKeyPem)
      ? publicKeyPem
      : readFileSync(publicKeyPem, "utf8");
  return createPublicKey(pem);
}

function decodeSignature(sigPath: string): Buffer {
  const raw = readFileSync(sigPath);
  const isText = raw.every((b) => b === 9 || b === 10 || b === 13 || (b >= 32 && b <= 126));
  if (!isText) return raw;
  const text = raw.toString("utf8").trim();
  if (/^[0-9a-fA-F]{128}$/.test(text)) return Buffer.from(text, "hex");
  return Buffer.from(text, "base64");
}

/**
 * Verify an Ed25519 signature (base64 text, hex text, or raw bytes) over the
 * exact bytes of a SHA256SUMS file. Returns false on any failure; never throws.
 * `publicKeyPem` may be a PEM string or a path to a PEM file.
 */
export function verifySignature(sumsPath: string, sigPath: string, publicKeyPem: string): boolean {
  try {
    const sumsBytes = readFileSync(sumsPath);
    const sigBytes = decodeSignature(sigPath);
    return verify(null, sumsBytes, loadPublicKey(publicKeyPem), sigBytes);
  } catch {
    return false;
  }
}
