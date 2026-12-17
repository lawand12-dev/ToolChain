import type { CatalogRecord } from "@toolchain-run/catalog-schema";
import { describe, expect, it } from "vitest";
import { proposeUpgradePatch } from "./auto-fix.js";

const MOCK_RECORDS = [
  {
    id: "tech:zod",
    kind: "library",
    name: "Zod",
    external_ids: { npm_package: "zod" },
    versions: {
      latest_stable: "4.6.7",
      tracked_majors: [{ major: "2", status: "eol", migration_url: "https://zod.dev/v4" }],
    },
  },
  {
    id: "mcp:filesystem",
    kind: "mcp_server",
    name: "Filesystem MCP",
    external_ids: { npm_package: "@modelcontextprotocol/server-filesystem" },
    versions: { latest_stable: "2025.8.1" },
  },
] as unknown as CatalogRecord[];

describe("proposeUpgradePatch auto-remediation", () => {
  it("upgrades EOL dependency in package.json and emits unified diff + breaking notes", () => {
    const content = JSON.stringify({ dependencies: { zod: "^2.0.0" } }, null, 2);
    const res = proposeUpgradePatch(MOCK_RECORDS, {
      filename: "package.json",
      content,
      overrides: { qs: ">=6.13.0" },
    });
    expect(res.changed).toBe(true);
    expect(res.changes).toHaveLength(2);
    expect(res.updated_content).toContain('"zod": "^4.6.7"');
    expect(res.updated_content).toContain('"qs": ">=6.13.0"');
    expect(res.unified_diff).toContain('-    "zod": "^2.0.0"');
    expect(res.unified_diff).toContain('+    "zod": "^4.6.7"');
    expect(res.breaking_change_notes[0]?.highlights[0]).toContain("https://zod.dev/v4");
  });

  it("redacts plaintext secrets and pins unpinned npx servers in .mcp.json", () => {
    const content = JSON.stringify(
      {
        mcpServers: {
          fs: {
            command: "npx",
            args: ["-y", "@modelcontextprotocol/server-filesystem", "/tmp"],
            env: { OPENAI_API_KEY: "sk-proj-abcdefghijklmnopqrstuvwxyz123456" },
          },
        },
      },
      null,
      2,
    );
    const res = proposeUpgradePatch(MOCK_RECORDS, { filename: ".mcp.json", content });
    expect(res.changed).toBe(true);
    expect(res.updated_content).toContain(`"OPENAI_API_KEY": "\${OPENAI_API_KEY}"`);
    expect(res.updated_content).toContain('"@modelcontextprotocol/server-filesystem@2025.8.1"');
    expect(res.updated_content).not.toContain("sk-proj-");
  });
});
