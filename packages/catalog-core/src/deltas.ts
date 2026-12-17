/**
 * Signed zero-day advisory delta feed (`deltas.ndjson`) parser, verifier,
 * and runtime firewall overlay applier.
 */
import type { DependencyCheck } from "./firewall.js";
import { verifyArtifactBuffer } from "./provenance.js";

export interface AdvisoryDeltaEntry {
  package: string;
  ecosystem?: string;
  action: "advisory" | "compromised" | "yanked" | "eol";
  affected_versions?: string[];
  cvss?: number;
  id?: string;
  fixed_version?: string;
  note?: string;
  published_at?: string;
}

/** Parse newline-delimited JSON (`deltas.ndjson`) into typed advisory delta entries. */
export function parseDeltasNdjson(raw: string): AdvisoryDeltaEntry[] {
  const out: AdvisoryDeltaEntry[] = [];
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    try {
      const parsed = JSON.parse(trimmed) as Record<string, unknown>;
      const pkg = parsed["package"];
      if (typeof pkg !== "string" || !pkg.trim()) continue;
      const actionRaw = typeof parsed["action"] === "string" ? parsed["action"] : "advisory";
      const action: AdvisoryDeltaEntry["action"] =
        actionRaw === "compromised" || actionRaw === "yanked" || actionRaw === "eol"
          ? actionRaw
          : "advisory";
      out.push({
        package: pkg.trim(),
        ecosystem: typeof parsed["ecosystem"] === "string" ? parsed["ecosystem"] : undefined,
        action,
        affected_versions: Array.isArray(parsed["affected_versions"])
          ? parsed["affected_versions"].filter((x): x is string => typeof x === "string")
          : undefined,
        cvss: typeof parsed["cvss"] === "number" ? parsed["cvss"] : undefined,
        id: typeof parsed["id"] === "string" ? parsed["id"] : undefined,
        fixed_version:
          typeof parsed["fixed_version"] === "string" ? parsed["fixed_version"] : undefined,
        note: typeof parsed["note"] === "string" ? parsed["note"] : undefined,
        published_at:
          typeof parsed["published_at"] === "string" ? parsed["published_at"] : undefined,
      });
    } catch {
      // Skip malformed lines cleanly
    }
  }
  return out;
}

/** Verify an Ed25519-signed `deltas.ndjson` payload before accepting it. */
export function verifySignedDeltas(
  rawNdjson: string,
  signatureBase64: string,
  publicKeyPem: string,
): { ok: boolean; entries: AdvisoryDeltaEntry[] } {
  const ok = verifyArtifactBuffer(rawNdjson, signatureBase64, publicKeyPem);
  return { ok, entries: ok ? parseDeltasNdjson(rawNdjson) : [] };
}

/**
 * Immutably overlay real-time zero-day deltas onto `evaluateDependencyProposals` results.
 */
export function applyDeltasToFirewallResults(
  results: readonly DependencyCheck[],
  deltas: readonly AdvisoryDeltaEntry[],
  maxCvssBlock = 9.0,
): DependencyCheck[] {
  if (deltas.length === 0) return [...results];
  const byPkg = new Map<string, AdvisoryDeltaEntry[]>();
  for (const d of deltas) {
    const key = d.package.toLowerCase();
    const list = byPkg.get(key) ?? [];
    list.push(d);
    byPkg.set(key, list);
  }

  return results.map((res) => {
    const hits = byPkg.get(res.input.name.trim().toLowerCase());
    if (!hits || hits.length === 0) return res;
    const blocking = hits.find(
      (d) =>
        d.action === "compromised" ||
        d.action === "yanked" ||
        (typeof d.cvss === "number" && d.cvss >= maxCvssBlock),
    );
    if (!blocking) return res;
    const code =
      blocking.action === "compromised"
        ? "delta-compromised"
        : blocking.action === "yanked"
          ? "delta-yanked"
          : "delta-advisory";
    const codes = new Set([...res.reason_codes, code]);
    return {
      ...res,
      verdict: "block",
      reason_codes: [...codes],
      pinned_version: blocking.fixed_version ?? res.pinned_version,
      note: `Blocked by zero-day delta (${blocking.id ?? blocking.action}): ${blocking.note ?? "package flagged in live advisory feed."}`,
    };
  });
}
