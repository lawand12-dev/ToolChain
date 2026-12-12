import { describe, expect, it } from "vitest";
import { prepareProjectBlueprint } from "./blueprint";
import { makeTestRecord } from "./make-test-record";
import {
  buildOnboardingStarterKit,
  formatAgentsMd,
  formatMcpJson,
  formatStackAdr,
  formatToolchainLockJson,
} from "./onboarding";

describe("onboarding starter kit generator", () => {
  const records = [
    makeTestRecord({
      id: "tech:nextjs",
      name: "Next.js",
      kind: "framework",
      primary_category: "application-engineering",
      subcategory: "fullstack-frameworks",
      tags: ["typescript", "react", "ssr"],
      versions: { scheme: "semver", latest_stable: "16.4.6", recommended_version: "16.x" },
      license: { spdx: "MIT", status: "verified", evidence_ids: ["e1"] },
      pricing: {
        model: "open_source_free",
        summary: "Free",
        status: "verified",
        evidence_ids: ["e1"],
      },
      links: { official_site: "https://nextjs.org", documentation: "https://nextjs.org/docs" },
      profile: {
        languages: ["TypeScript"],
        platforms: ["cloud", "linux"],
      },
    }),
    makeTestRecord({
      id: "tech:postgresql",
      name: "PostgreSQL",
      kind: "database_engine",
      primary_category: "data-systems",
      subcategory: "relational-databases",
      tags: ["sql", "postgres", "acid"],
      versions: { scheme: "major_minor", latest_stable: "19.x" },
      license: { spdx: "PostgreSQL", status: "verified", evidence_ids: ["e1"] },
      pricing: {
        model: "open_source_free",
        summary: "Free",
        status: "verified",
        evidence_ids: ["e1"],
      },
      links: { official_site: "https://www.postgresql.org" },
      profile: { languages: ["SQL"], platforms: ["linux", "cloud"] },
    }),
    makeTestRecord({
      id: "mcp:upstash-context7",
      name: "Context7 MCP",
      kind: "mcp_server",
      primary_category: "agent-ecosystem",
      subcategory: "mcp-servers",
      tags: ["mcp", "documentation"],
      versions: { scheme: "semver", latest_stable: "4.0.3" },
      license: { spdx: "MIT", status: "verified", evidence_ids: ["e1"] },
      pricing: {
        model: "open_source_free",
        summary: "Free",
        status: "verified",
        evidence_ids: ["e1"],
      },
      links: { official_site: "https://context7.com" },
      security: {
        execution_model: "remote_api",
        permissions_required: ["outbound_https"],
        trust_notes: "Read-only library documentation retrieval.",
      },
    }),
  ];

  it("emits valid AGENTS.md, .mcp.json, and ADR-001 from a project blueprint", () => {
    const bp = prepareProjectBlueprint(records, [], {
      description: "TypeScript SaaS web app with PostgreSQL database",
      languages: ["TypeScript"],
      constraints: ["open-source-only"],
      include_mcp: true,
    });
    const kit = buildOnboardingStarterKit(bp);

    expect(kit.agents_md).toBe(formatAgentsMd(bp));
    expect(kit.agents_md).toContain("# AGENTS.md");
    expect(kit.agents_md).toContain("tech:nextjs");
    expect(kit.agents_md).toContain("https://toolchain.run/api/mcp");
    expect(kit.agents_md).toContain("Version Currency Notes (Since-Cutoff Guardrails)");
    expect(kit.agents_md).toContain("Setup Prerequisites & Environment (Catalog Facts Only)");
    const lock = JSON.parse(kit.toolchain_lock_json) as { pins: { id: string }[] };
    expect(lock.pins.map((p) => p.id)).toContain("tech:nextjs");

    const parsedMcp = JSON.parse(formatMcpJson(bp)) as {
      mcpServers: Record<string, { url?: string; _catalog_id?: string }>;
    };
    expect(parsedMcp.mcpServers["toolchain"]?.url).toBe("https://toolchain.run/api/mcp");
    expect(parsedMcp.mcpServers["upstash-context7"]?._catalog_id).toBe("mcp:upstash-context7");

    expect(formatStackAdr(bp)).toContain("# ADR-001:");
    expect(formatStackAdr(bp)).toContain("Primary-Source Evidence");
  });
});
