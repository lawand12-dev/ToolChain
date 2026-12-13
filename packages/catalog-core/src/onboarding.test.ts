import { describe, expect, it } from "vitest";
import { checkLockDrift } from "./audit";
import { prepareProjectBlueprint } from "./blueprint";
import { makeTestRecord } from "./make-test-record";
import {
  buildOnboardingStarterKit,
  formatAgentsMd,
  formatMcpJson,
  formatStackAdr,
  formatToolchainLockJson,
} from "./onboarding";
import { buildLockToolPins, checkToolPinning } from "./vet-mcp";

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

  const makeBlueprint = () =>
    prepareProjectBlueprint(records, [], {
      description: "TypeScript SaaS web app with PostgreSQL database",
      languages: ["TypeScript"],
      constraints: ["open-source-only"],
      include_mcp: true,
    });

  it("omits tool_pins unchanged when toolPins is omitted", () => {
    const bp = makeBlueprint();
    const lockJson = formatToolchainLockJson(bp);
    expect(lockJson).not.toContain("tool_pins");
    expect(Object.keys(JSON.parse(lockJson) as Record<string, unknown>)).toEqual([
      "schema_version",
      "generated_at",
      "catalog",
      "policy",
      "pins",
    ]);
    expect(formatToolchainLockJson(bp, undefined)).toBe(lockJson);
  });

  it("embeds supplied tool pins sorted by name with version preserved or null when unknown", () => {
    const bp = makeBlueprint();
    const toolPins = [
      { name: "write_file", fingerprint: "b".repeat(64), version: "2.0.0", source: "mcp:acme-mcp" },
      { name: "search", fingerprint: "a".repeat(64) },
      { name: "fetch_docs", fingerprint: "c".repeat(64), version: "  ", source: null },
    ];
    const lock = JSON.parse(formatToolchainLockJson(bp, toolPins)) as {
      pins: { id: string }[];
      tool_pins: {
        name: string;
        fingerprint: string;
        version: string | null;
        source: string | null;
      }[];
    };
    expect(lock.pins.map((p) => p.id)).toContain("tech:nextjs");
    expect(lock.tool_pins).toEqual([
      { name: "fetch_docs", fingerprint: "c".repeat(64), version: null, source: null },
      { name: "search", fingerprint: "a".repeat(64), version: null, source: null },
      { name: "write_file", fingerprint: "b".repeat(64), version: "2.0.0", source: "mcp:acme-mcp" },
    ]);
    // Input array is not mutated by sorting.
    expect(toolPins.map((p) => p.name)).toEqual(["write_file", "search", "fetch_docs"]);
  });

  it("embeds an empty tool_pins array when an explicit empty list is supplied", () => {
    const bp = makeBlueprint();
    const lock = JSON.parse(formatToolchainLockJson(bp, [])) as { tool_pins?: unknown[] };
    expect(lock.tool_pins).toEqual([]);
  });

  it("starter kit lock omits tool_pins unchanged when toolPins is omitted", () => {
    const bp = makeBlueprint();
    const kit = buildOnboardingStarterKit(bp);
    expect(kit.toolchain_lock_json).not.toContain("tool_pins");
    expect(kit.toolchain_lock_json).toBe(formatToolchainLockJson(bp));
    expect(buildOnboardingStarterKit(bp, undefined).toolchain_lock_json).toBe(
      kit.toolchain_lock_json,
    );
  });

  it("starter kit embeds supplied tool pins sorted by name in the lock JSON", () => {
    const bp = makeBlueprint();
    const toolPins = [
      { name: "write_file", fingerprint: "b".repeat(64), version: "2.0.0", source: "mcp:acme-mcp" },
      { name: "search", fingerprint: "a".repeat(64) },
    ];
    const kit = buildOnboardingStarterKit(bp, toolPins);
    const lock = JSON.parse(kit.toolchain_lock_json) as {
      tool_pins: {
        name: string;
        fingerprint: string;
        version: string | null;
        source: string | null;
      }[];
    };
    expect(lock.tool_pins).toEqual([
      { name: "search", fingerprint: "a".repeat(64), version: null, source: null },
      { name: "write_file", fingerprint: "b".repeat(64), version: "2.0.0", source: "mcp:acme-mcp" },
    ]);
    // Input array is not mutated by sorting.
    expect(toolPins.map((p) => p.name)).toEqual(["write_file", "search"]);
  });

  it("round-trips emitted tool pins through checkToolPinning with no findings", () => {
    const bp = makeBlueprint();
    const tools = [
      {
        name: "search",
        description: "Search the docs",
        inputSchema: {
          type: "object",
          properties: { q: { type: "string" } },
          required: ["q"],
        },
        annotations: { readOnlyHint: true },
      },
      {
        name: "write_file",
        description: "Write a file",
        inputSchema: {
          type: "object",
          properties: { path: { type: "string" }, content: { type: "string" } },
          required: ["path", "content"],
        },
      },
    ];
    const pins = buildLockToolPins(tools, { version: "2.0.0", source: "mcp:acme-mcp" });
    const lockJson = formatToolchainLockJson(bp, [...pins].reverse());
    const lock = JSON.parse(lockJson) as {
      tool_pins: {
        name: string;
        fingerprint: string;
        version: string | null;
        source: string | null;
      }[];
    };
    expect(lock.tool_pins.map((p) => p.name)).toEqual(["search", "write_file"]);
    expect(checkToolPinning(tools, lock.tool_pins)).toEqual([]);
    // Existing StackLock parsing (audit.ts parseLockPins) still accepts the lock.
    expect(checkLockDrift([], lockJson)).toEqual([]);
  });
});
