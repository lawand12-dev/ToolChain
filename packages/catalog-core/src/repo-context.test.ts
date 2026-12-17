import { describe, expect, it } from "vitest";
import { makeTestRecord } from "./make-test-record.js";
import { detectRepoContext, evaluateRepoFit } from "./repo-context.js";

describe("detectRepoContext", () => {
  it("detects TypeScript, Cloudflare Workers runtime, and installed catalog IDs", () => {
    const zod = makeTestRecord({
      id: "tech:zod",
      name: "Zod",
      aliases: ["zod"],
      versions: { scheme: "semver", latest_stable: "4.6.7", tracked_majors: [] },
    });
    const ctx = detectRepoContext(
      [zod],
      [
        {
          filename: "package.json",
          content: JSON.stringify({
            type: "module",
            dependencies: { zod: "^4.6.7" },
            devDependencies: { typescript: "^5.8.0", wrangler: "^4.0.0" },
          }),
        },
        { filename: "wrangler.toml", content: 'name = "edge-api"\n' },
      ],
    );
    expect(ctx.languages).toContain("TypeScript");
    expect(ctx.ecosystems).toContain("npm");
    expect(ctx.runtime_targets).toContain("cloudflare-workers");
    expect(ctx.existing_ids).toContain("tech:zod");
    expect(ctx.installed_versions["tech:zod"]).toBe("^4.6.7");
    expect(ctx.is_esm).toBe(true);
  });
});

describe("evaluateRepoFit", () => {
  it("flags runtime incompatibilities, incompatible_with edges, and AI traps", () => {
    const existing = makeTestRecord({
      id: "tech:zod",
      name: "Zod",
      aliases: ["zod"],
    });
    const edgeFriendly = makeTestRecord({
      id: "tech:drizzle-orm",
      name: "Drizzle ORM",
      runtime_targets: ["node", "cloudflare-workers", "vercel-edge"],
      relationships: [
        {
          target_id: "tech:zod",
          relation: "works_with",
          status: "verified",
          evidence_ids: ["ev-example-001"],
        },
      ],
      license: { spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-example-001"] },
    });
    const nodeOnly = makeTestRecord({
      id: "tech:legacy-orm",
      name: "Legacy ORM",
      runtime_targets: ["node"],
      relationships: [
        {
          target_id: "tech:zod",
          relation: "incompatible_with",
          status: "verified",
          conditions: "breaks with Zod v4",
          evidence_ids: ["ev-example-001"],
        },
      ],
      ai_coding_fit: { llm_hallucination_traps: ["LLMs invent v2 query builder API"] },
      license: { spdx: "MIT", status: "verified", evidence_ids: ["ev-example-001"] },
    });

    const repo = detectRepoContext(
      [existing, edgeFriendly, nodeOnly],
      [
        {
          filename: "package.json",
          content: JSON.stringify({ dependencies: { zod: "^4.6.7" } }),
        },
        { filename: "wrangler.toml", content: 'name = "worker"\n' },
      ],
    );

    const results = evaluateRepoFit(
      [existing, edgeFriendly, nodeOnly],
      ["tech:drizzle-orm", "tech:legacy-orm"],
      repo,
    );
    const drizzle = results.find((r) => r.id === "tech:drizzle-orm");
    const legacy = results.find((r) => r.id === "tech:legacy-orm");

    expect(drizzle?.verdict).toBe("fit");
    expect(drizzle?.runtime_status).toBe("compatible");
    expect(drizzle?.compatible_with_existing).toContain("tech:zod");

    expect(legacy?.verdict).toBe("conflict");
    expect(legacy?.runtime_status).toBe("incompatible");
    expect(legacy?.incompatible_with_existing).toHaveLength(1);
    expect(legacy?.ai_traps).toContain("LLMs invent v2 query builder API");
  });
});
