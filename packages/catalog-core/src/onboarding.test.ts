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

  it("emits StackLock v2 with catalog/policy metadata, deduped pins, and evidence ids", () => {
    const bp = prepareProjectBlueprint(records, [], {
      description: "TypeScript SaaS web app with PostgreSQL database",
      languages: ["TypeScript"],
      constraints: ["open-source-only"],
      include_mcp: true,
    });
    // Force a duplicate primary (same id as a layer candidate) to prove dedupe.
    const primary = bp.layers[0]?.candidates[0];
    expect(primary).toBeDefined();
    if (primary) bp.mcp_servers.push(primary);

    type LockV2 = {
      schema_version: string;
      generated_at: string;
      catalog: { generated_at: string; fingerprint: string | null };
      policy: { license_policy: string };
      pins: {
        id: string;
        name: string;
        kind: string;
        pinned_version: string | null;
        latest_stable: string | null;
        license_spdx: string | null;
        evidence_ids: string[];
      }[];
    };
    const lock = JSON.parse(formatToolchainLockJson(bp)) as LockV2;
    expect(lock.schema_version).toBe("2.0.0");
    expect(lock.generated_at).toBe(bp.generated_at);
    expect(lock.catalog).toEqual({ generated_at: bp.generated_at, fingerprint: null });
    expect(lock.policy).toEqual({ license_policy: "no-copyleft" });

    const ids = lock.pins.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toContain("tech:nextjs");

    const nextPin = lock.pins.find((p) => p.id === "tech:nextjs");
    expect(nextPin).toBeDefined();
    expect(nextPin?.name).toBe("Next.js");
    expect(nextPin?.kind).toBe("framework");
    expect(nextPin?.pinned_version).toBe("16.x");
    expect(nextPin?.latest_stable).toBe("16.4.6");
    expect(nextPin?.license_spdx).toBe("MIT");
    expect(nextPin?.evidence_ids).toEqual(["ev-example-001"]);
  });

  it("keeps unknown versions as null in StackLock pins (honest unknown)", () => {
    const bp = prepareProjectBlueprint(records, [], {
      description: "TypeScript SaaS web app with PostgreSQL database",
      languages: ["TypeScript"],
    });
    const primary = bp.layers[0]?.candidates[0];
    expect(primary).toBeDefined();
    if (!primary) return;
    primary.recommended_version = null;
    primary.latest_stable = null;
    primary.evidence_ids = [];
    const lock = JSON.parse(formatToolchainLockJson(bp)) as {
      pins: { id: string; pinned_version: string | null; latest_stable: string | null }[];
    };
    const pin = lock.pins.find((p) => p.id === primary.id);
    expect(pin?.pinned_version).toBeNull();
    expect(pin?.latest_stable).toBeNull();
  });
});
