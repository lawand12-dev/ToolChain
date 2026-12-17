import { describe, expect, it } from "vitest";
import { applyDeltasToFirewallResults, parseDeltasNdjson, verifySignedDeltas } from "./deltas.js";
import type { DependencyCheck } from "./firewall.js";
import { generateEd25519KeyPair, signArtifactBuffer } from "./provenance.js";

describe("signed zero-day advisory delta feed", () => {
  it("verifies Ed25519-signed deltas.ndjson and blocks affected packages", () => {
    const { privateKeyPem, publicKeyPem } = generateEd25519KeyPair();
    const ndjson = [
      "# comment line",
      "not-valid-json",
      JSON.stringify({ package: "" }),
      JSON.stringify({
        package: "zod",
        ecosystem: "npm",
        action: "compromised",
        cvss: 9.8,
        id: "OSV-2026-4242",
        fixed_version: "4.6.8",
        note: "Compromised maintainer release",
      }),
      JSON.stringify({ package: "oldlib", action: "yanked", note: "Yanked by maintainer" }),
      JSON.stringify({ package: "cvelib", action: "advisory", cvss: 9.2, id: "CVE-2026-9999" }),
      JSON.stringify({ package: "lowlib", action: "advisory", cvss: 3.1 }),
      JSON.stringify({ package: "eollib", action: "eol", affected_versions: ["1.0.0"] }),
    ].join("\n");

    const sig = signArtifactBuffer(ndjson, privateKeyPem);
    const verified = verifySignedDeltas(ndjson, sig, publicKeyPem);
    expect(verified.ok).toBe(true);
    expect(verified.entries).toHaveLength(5);

    const bad = verifySignedDeltas(ndjson, "bad-sig", publicKeyPem);
    expect(bad.ok).toBe(false);
    expect(bad.entries).toEqual([]);

    const mk = (name: string) =>
      ({
        input: { name, version: "1.0.0" },
        verdict: "pass",
        reason_codes: [],
        record_id: `tech:${name}`,
        pinned_version: "1.0.0",
        note: "ok",
      }) as unknown as DependencyCheck;

    expect(applyDeltasToFirewallResults([mk("zod")], [])).toHaveLength(1);

    const overlaid = applyDeltasToFirewallResults(
      [mk("zod"), mk("oldlib"), mk("cvelib"), mk("lowlib"), mk("untouched")],
      parseDeltasNdjson(ndjson),
      9.0,
    );
    expect(overlaid[0]?.verdict).toBe("block");
    expect(overlaid[0]?.reason_codes).toContain("delta-compromised");
    expect(overlaid[0]?.pinned_version).toBe("4.6.8");
    expect(overlaid[1]?.reason_codes).toContain("delta-yanked");
    expect(overlaid[2]?.reason_codes).toContain("delta-advisory");
    expect(overlaid[3]?.verdict).toBe("pass");
    expect(overlaid[4]?.verdict).toBe("pass");
  });
});
