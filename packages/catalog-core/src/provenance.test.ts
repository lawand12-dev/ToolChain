import type { CatalogRecord } from "@toolchain-run/catalog-schema";
import { describe, expect, it } from "vitest";
import {
  buildSlsaProvenanceStatement,
  computeProvenanceScore,
  generateEd25519KeyPair,
  sha256Digest,
  signArtifactBuffer,
  verifyArtifactBuffer,
} from "./provenance.js";

describe("provenance scoring & Ed25519 / SLSA attestation", () => {
  it("scores healthy verified records high and penalizes deprecated / critical CVE records", () => {
    const healthy = computeProvenanceScore({
      id: "tech:zod",
      kind: "library",
      name: "Zod",
      versions: { latest_stable: "4.6.7" },
      license: { spdx: "MIT", status: "verified", evidence_ids: [] },
      lifecycle: { status: "active", checked_at: "2026-12-01" },
      external_ids: { npm_package: "zod" },
      links: { documentation: "https://zod.dev", repository: "https://github.com/colinhacks/zod" },
      evidence: [{ id: "ev1" }, { id: "ev2" }],
    } as unknown as CatalogRecord);
    expect(healthy.score).toBe(100);
    expect(healthy.trust_tier).toBe("verified");

    const risky = computeProvenanceScore({
      id: "tech:old-pkg",
      kind: "library",
      name: "OldPkg",
      lifecycle: { status: "deprecated", checked_at: "2026-12-01" },
      security: { advisories: [{ id: "CVE-2026-0001", cvss_score: 9.8 }] },
    } as unknown as CatalogRecord);
    expect(risky.score).toBe(0);
    expect(risky.trust_tier).toBe("unverified");
    expect(risky.risks).toContain("critical-cve:9.8");
  });

  it("signs and verifies artifacts with Ed25519 and detects tampering", () => {
    const { privateKeyPem, publicKeyPem } = generateEd25519KeyPair();
    const payload = Buffer.from("toolchain-sqlite-snapshot-v2");
    const sig = signArtifactBuffer(payload, privateKeyPem);
    expect(verifyArtifactBuffer(payload, sig, publicKeyPem)).toBe(true);
    expect(verifyArtifactBuffer(Buffer.from("tampered"), sig, publicKeyPem)).toBe(false);

    const stmt = buildSlsaProvenanceStatement({
      subjects: [{ name: "catalog.sqlite", sha256: sha256Digest(payload) }],
      builderId: "https://github.com/toolchain-run/toolchain/.github/workflows/ci.yml",
      invocationId: "run-123",
      commitSha: "abc123",
    });
    expect(stmt._type).toBe("https://in-toto.io/Statement/v1");
    expect(stmt.subject[0]?.digest.sha256).toHaveLength(64);
  });
});
