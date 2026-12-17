import { describe, expect, it } from "vitest";
import { applyDeltasToFirewallResults, verifySignedDeltas } from "./deltas.js";
import type { DependencyCheck } from "./firewall.js";
import { generateEd25519KeyPair, signArtifactBuffer } from "./provenance.js";

describe("signed zero-day advisory delta feed", () => {
  it("verifies Ed25519-signed deltas.ndjson and blocks affected packages", () => {
    const { privateKeyPem, publicKeyPem } = generateEd25519KeyPair();
    const ndjson = `${JSON.stringify({
      package: "zod",
      ecosystem: "npm",
      action: "compromised",
      cvss: 9.8,
      id: "OSV-2026-4242",
      fixed_version: "4.6.8",
      note: "Compromised maintainer release",
    })}\n`;
    const sig = signArtifactBuffer(ndjson, privateKeyPem);
    const verified = verifySignedDeltas(ndjson, sig, publicKeyPem);
    expect(verified.ok).toBe(true);
    expect(verified.entries).toHaveLength(1);

    const baseResult = {
      input: { name: "zod", version: "4.6.7" },
      verdict: "pass",
      reason_codes: [],
      record_id: "tech:zod",
      pinned_version: "4.6.7",
      note: "ok",
    } as unknown as DependencyCheck;

    const overlaid = applyDeltasToFirewallResults([baseResult], verified.entries, 9.0);
    expect(overlaid[0]?.verdict).toBe("block");
    expect(overlaid[0]?.reason_codes).toContain("delta-compromised");
    expect(overlaid[0]?.pinned_version).toBe("4.6.8");
  });
});
