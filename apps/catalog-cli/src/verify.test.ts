import { createHash, generateKeyPairSync, sign } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { allOk, parseSha256Sums, verifyDirectory, verifySignature } from "./verify";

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

  it("rejects traversal entries without hashing outside files, normal entries still verify", () => {
    const outer = mkdtempSync(join(tmpdir(), "toolchain-verify-outer-"));
    try {
      const inner = join(outer, "catalog");
      mkdirSync(inner);
      writeFileSync(join(outer, "secret.txt"), "secret-bytes");
      writeFileSync(join(inner, "catalog.sqlite"), "snapshot-bytes");
      writeFileSync(
        join(inner, "SHA256SUMS"),
        `${sha("snapshot-bytes")}  catalog.sqlite\n` +
          `${sha("secret-bytes")}  ../secret.txt\n` +
          `${"0".repeat(64)}  ../../dev/zero\n`,
      );
      const result = verifyDirectory(inner);
      const normal = result.files.find((f) => f.file === "catalog.sqlite");
      expect(normal).toMatchObject({ actual: sha("snapshot-bytes"), ok: true });
      for (const escaping of ["../secret.txt", "../../dev/zero"]) {
        const entry = result.files.find((f) => f.file === escaping);
        expect(entry).toMatchObject({ actual: null, ok: false });
      }
      expect(allOk(result.files)).toBe(false);
    } finally {
      rmSync(outer, { recursive: true, force: true });
    }
  });

  it("rejects directory and symlink-escape entries as failures, not crashes", () => {
    const outer = mkdtempSync(join(tmpdir(), "toolchain-verify-outer-"));
    try {
      const inner = join(outer, "catalog");
      mkdirSync(inner);
      mkdirSync(join(inner, "subdir"));
      writeFileSync(join(outer, "secret.txt"), "secret-bytes");
      symlinkSync(join(outer, "secret.txt"), join(inner, "link.txt"));
      writeFileSync(join(inner, "catalog.sqlite"), "snapshot-bytes");
      writeFileSync(
        join(inner, "SHA256SUMS"),
        `${sha("snapshot-bytes")}  catalog.sqlite\n` +
          `${"0".repeat(64)}  subdir\n` +
          `${sha("secret-bytes")}  link.txt\n`,
      );
      const result = verifyDirectory(inner);
      expect(result.files.find((f) => f.file === "catalog.sqlite")?.ok).toBe(true);
      expect(result.files.find((f) => f.file === "subdir")).toMatchObject({
        actual: null,
        ok: false,
      });
      expect(result.files.find((f) => f.file === "link.txt")).toMatchObject({
        actual: null,
        ok: false,
      });
      expect(allOk(result.files)).toBe(false);
    } finally {
      rmSync(outer, { recursive: true, force: true });
    }
  });

  it("verifies an Ed25519 signature over SHA256SUMS and rejects tampered sums", () => {
    const { privateKey, publicKey } = generateKeyPairSync("ed25519");
    const pubPem = publicKey.export({ type: "spki", format: "pem" }).toString();
    const sumsPath = join(dir, "SHA256SUMS");
    const sigPath = join(dir, "SHA256SUMS.sig");
    writeFileSync(sumsPath, `${sha("snapshot-bytes")}  catalog.sqlite\n`);
    const sig = sign(null, readFileSync(sumsPath), privateKey);
    writeFileSync(sigPath, `${sig.toString("base64")}\n`);
    expect(verifySignature(sumsPath, sigPath, pubPem)).toBe(true);

    writeFileSync(sumsPath, `${sha("tampered")}  catalog.sqlite\n`);
    expect(verifySignature(sumsPath, sigPath, pubPem)).toBe(false);
  });

  it("accepts a public key PEM supplied as a file path and fails on a wrong key", () => {
    const signer = generateKeyPairSync("ed25519");
    const other = generateKeyPairSync("ed25519");
    const sumsPath = join(dir, "SHA256SUMS");
    const sigPath = join(dir, "SHA256SUMS.sig");
    const pubPath = join(dir, "pubkey.pem");
    writeFileSync(sumsPath, `${sha("snapshot-bytes")}  catalog.sqlite\n`);
    writeFileSync(
      sigPath,
      `${sign(null, readFileSync(sumsPath), signer.privateKey).toString("base64")}\n`,
    );
    writeFileSync(pubPath, signer.publicKey.export({ type: "spki", format: "pem" }));
    expect(verifySignature(sumsPath, sigPath, pubPath)).toBe(true);
    const wrongPem = other.publicKey.export({ type: "spki", format: "pem" }).toString();
    expect(verifySignature(sumsPath, sigPath, wrongPem)).toBe(false);
    expect(verifySignature(sumsPath, join(dir, "missing.sig"), wrongPem)).toBe(false);
  });
});
