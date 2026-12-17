import { makeTestRecord } from "@toolchain-run/catalog-core";
import { describe, expect, it } from "vitest";
import { jsonSource } from "./source";
import { compareResourcesTool, selectStackTool } from "./tools";

describe("repo-aware MCP compare_resources and select_stack", () => {
  const zod = makeTestRecord({
    id: "tech:zod",
    name: "Zod",
    aliases: ["zod"],
    versions: { scheme: "semver", latest_stable: "4.6.7", tracked_majors: [] },
  });
  const drizzle = makeTestRecord({
    id: "tech:drizzle-orm",
    name: "Drizzle ORM",
    primary_category: "data-systems",
    subcategory: "orm",
    runtime_targets: ["node", "cloudflare-workers"],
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
  const legacyOrm = makeTestRecord({
    id: "tech:legacy-orm",
    name: "Legacy ORM",
    primary_category: "data-systems",
    subcategory: "orm",
    runtime_targets: ["node"],
    relationships: [
      {
        target_id: "tech:zod",
        relation: "incompatible_with",
        status: "verified",
        evidence_ids: ["ev-example-001"],
      },
    ],
    license: { spdx: "MIT", status: "verified", evidence_ids: ["ev-example-001"] },
  });

  const source = jsonSource({
    records: [zod, drizzle, legacyOrm],
    taxonomy: [],
    collections: [],
    playbooks: [],
    redirects: new Map(),
    redirectsRegistry: { schema_version: "1.0.0", redirects: [] },
    skillMarkdown: "",
  });
  const repoFiles = [
    {
      filename: "package.json",
      content: JSON.stringify({
        dependencies: { zod: "^4.6.7" },
        devDependencies: { typescript: "^5.8.0" },
      }),
    },
    { filename: "wrangler.toml", content: 'name = "edge-api"\n' },
  ];

  it("attaches repo_context and repo_fit to compare_resources when repo_files are passed", () => {
    const res = compareResourcesTool(source, ["tech:drizzle-orm", "tech:legacy-orm"], undefined, {
      repoFiles,
    });
    expect("repo_context" in res && res.repo_context?.runtime_targets).toContain(
      "cloudflare-workers",
    );
    expect("repo_fit" in res && res.repo_fit).toHaveLength(2);
    const legacy = "repo_fit" in res ? res.repo_fit?.find((f) => f.id === "tech:legacy-orm") : null;
    expect(legacy?.verdict).toBe("conflict");
  });

  it("auto-merges detected repo context into select_stack", () => {
    const res = selectStackTool(
      source,
      { description: "Edge TypeScript API with ORM" },
      { repoFiles },
    );
    expect("repo_context" in res && res.repo_context?.languages).toContain("TypeScript");
    expect("repo_context" in res && res.repo_context?.existing_ids).toContain("tech:zod");
  });
});
