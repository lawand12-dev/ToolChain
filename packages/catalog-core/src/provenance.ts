/**
 * Supply-chain provenance scoring & cryptographic Ed25519 / SLSA v1.0 attestation.
 *
 * Uses Node.js native `node:crypto` (Ed25519 + SHA-256) with zero external
 * dependencies to sign/verify `catalog.sqlite`, `firewall.sqlite`, and
 * `deltas.ndjson`, plus compute deterministic provenance scores per record.
 */
import { createHash, generateKeyPairSync, sign, verify } from "node:crypto";
import type { CatalogRecord } from "@toolchain-run/catalog-schema";

export type TrustTier = "verified" | "standard" | "caution" | "unverified";

export interface ProvenanceReport {
  score: number;
  trust_tier: TrustTier;
  signals: string[];
  risks: string[];
}

export interface SlsaProvenanceStatement {
  _type: "https://in-toto.io/Statement/v1";
  subject: { name: string; digest: { sha256: string } }[];
  predicateType: "https://slsa.dev/provenance/v1";
  predicate: {
    buildDefinition: {
      buildType: string;
      externalParameters: Record<string, string>;
    };
    runDetails: {
      builder: { id: string };
      metadata: { invocationId: string; finishedOn: string };
    };
  };
}

/** Compute deterministic 0-100 supply-chain provenance score for a catalog record. */
export function computeProvenanceScore(record: CatalogRecord): ProvenanceReport {
  let score = 40;
  const signals: string[] = [];
  const risks: string[] = [];

  if (record.links?.documentation || record.links?.official_site) {
    score += 10;
    signals.push("official-docs");
  }
  if (record.links?.repository) {
    score += 10;
    signals.push("public-repository");
  }
  if (record.license?.spdx) {
    score += 10;
    signals.push(`spdx:${record.license.spdx}`);
  } else {
    risks.push("missing-license-spdx");
  }
  if (record.versions?.latest_stable) {
    score += 10;
    signals.push("verified-latest-stable");
  }
  const ext = record.external_ids;
  if (ext?.npm_package || ext?.pypi_package || ext?.crates_crate || ext?.purl) {
    score += 10;
    signals.push("registry-linked");
  }
  if ((record.security?.openssf_scorecard ?? 0) >= 7.0) {
    score += 5;
    signals.push(`openssf:${record.security?.openssf_scorecard}`);
  }
  if ((record.evidence?.length ?? 0) >= 2) {
    score += 10;
    signals.push("multi-source-evidence");
  }

  const lcStatus = record.lifecycle?.status;
  const swState = record.software_status?.state;
  if (
    lcStatus === "deprecated" ||
    lcStatus === "unavailable" ||
    swState === "deprecated" ||
    swState === "archived" ||
    swState === "discontinued"
  ) {
    score -= 35;
    risks.push(`lifecycle:${swState ?? lcStatus}`);
  } else if (swState === "maintenance" || lcStatus === "stale") {
    score -= 10;
    risks.push(`lifecycle:${swState ?? lcStatus}`);
  }

  const advisories = record.security?.advisories ?? [];
  const maxCvss = advisories.reduce((acc, a) => Math.max(acc, a.cvss_score ?? 0), 0);
  if (maxCvss >= 9.0) {
    score -= 35;
    risks.push(`critical-cve:${maxCvss.toFixed(1)}`);
  } else if (maxCvss >= 7.0) {
    score -= 15;
    risks.push(`high-cve:${maxCvss.toFixed(1)}`);
  }

  const bounded = Math.max(0, Math.min(100, score));
  const trust_tier: TrustTier =
    bounded >= 80
      ? "verified"
      : bounded >= 60
        ? "standard"
        : bounded >= 40
          ? "caution"
          : "unverified";

  return { score: bounded, trust_tier, signals, risks };
}

/** Generate an Ed25519 keypair in PEM format (for release signing & testing). */
export function generateEd25519KeyPair(): { privateKeyPem: string; publicKeyPem: string } {
  const { privateKey, publicKey } = generateKeyPairSync("ed25519", {
    privateKeyEncoding: { type: "pkcs8", format: "pem" },
    publicKeyEncoding: { type: "spki", format: "pem" },
  });
  return { privateKeyPem: privateKey, publicKeyPem: publicKey };
}

/** Compute SHA-256 hex digest of a buffer or string. */
export function sha256Digest(data: Uint8Array | string): string {
  return createHash("sha256").update(data).digest("hex");
}

/** Sign raw artifact bytes with an Ed25519 private key (returns base64 signature). */
export function signArtifactBuffer(data: Uint8Array | string, privateKeyPem: string): string {
  const buf = typeof data === "string" ? Buffer.from(data, "utf8") : Buffer.from(data);
  return sign(null, buf, privateKeyPem).toString("base64");
}

/** Verify raw artifact bytes against a base64 Ed25519 signature and public key PEM. */
export function verifyArtifactBuffer(
  data: Uint8Array | string,
  signatureBase64: string,
  publicKeyPem: string,
): boolean {
  try {
    const buf = typeof data === "string" ? Buffer.from(data, "utf8") : Buffer.from(data);
    const sig = Buffer.from(signatureBase64.trim(), "base64");
    return verify(null, buf, publicKeyPem, sig);
  } catch {
    return false;
  }
}

/** Build a SLSA v1.0 in-toto provenance attestation statement for release artifacts. */
export function buildSlsaProvenanceStatement(input: {
  subjects: { name: string; sha256: string }[];
  builderId: string;
  invocationId: string;
  commitSha?: string;
  finishedOn?: string;
}): SlsaProvenanceStatement {
  return {
    _type: "https://in-toto.io/Statement/v1",
    subject: input.subjects.map((s) => ({ name: s.name, digest: { sha256: s.sha256 } })),
    predicateType: "https://slsa.dev/provenance/v1",
    predicate: {
      buildDefinition: {
        buildType: "https://toolchain.run/build-types/catalog-sqlite/v1",
        externalParameters: {
          ...(input.commitSha ? { commit: input.commitSha } : {}),
        },
      },
      runDetails: {
        builder: { id: input.builderId },
        metadata: {
          invocationId: input.invocationId,
          finishedOn: input.finishedOn ?? new Date().toISOString(),
        },
      },
    },
  };
}
