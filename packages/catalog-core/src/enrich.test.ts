import { describe, expect, it } from "vitest";
import { inferManifestFile } from "./ecosystems";
import { deriveMcpControlLinks } from "./edges";
import { enrichCatalogRecords, type OsvAdvisoryIndex } from "./enrich";
import { makeTestRecord } from "./make-test-record";
import { isProseVersionString, resolveMachinePin } from "./pin";

describe("Phase 2 deterministic enrichment & pin hygiene", () => {
  it("infers manifest_file and target_ecosystems across package ecosystems", () => {
    const npmRec = makeTestRecord({
      id: "tech:zod",
      external_ids: { npm_package: "zod" },
    });
    const rustRec = makeTestRecord({
      id: "tech:tokio",
      external_ids: { crates_crate: "tokio" },
    });
    const pyRec = makeTestRecord({
      id: "tech:pydantic",
      external_ids: { pypi_package: "pydantic" },
    });
    expect(inferManifestFile(npmRec)).toBe("package.json");
    expect(inferManifestFile(rustRec)).toBe("Cargo.toml");
    expect(inferManifestFile(pyRec)).toBe("pyproject.toml");

    const enriched = enrichCatalogRecords([npmRec, rustRec, pyRec]);
    expect(enriched[0]?.target_ecosystems).toEqual(["javascript-typescript"]);
    expect(enriched[0]?.manifest_file).toBe("package.json");
    expect(enriched[1]?.target_ecosystems).toEqual(["rust"]);
    expect(enriched[1]?.manifest_file).toBe("Cargo.toml");
    expect(enriched[2]?.target_ecosystems).toEqual(["python"]);
    expect(enriched[2]?.manifest_file).toBe("pyproject.toml");
  });

  it("derives controlled_by_mcp edges by canonical slug without matching MCP host clients", () => {
    const stripe = makeTestRecord({ id: "tech:stripe", name: "Stripe" });
    const stripeMcp = makeTestRecord({
      id: "mcp:stripe-mcp",
      kind: "mcp_server",
      name: "Stripe MCP",
    });
    const cursor = makeTestRecord({ id: "tech:cursor", name: "Cursor" });
    const cursorMcp = makeTestRecord({
      id: "mcp:cursor-mcp",
      kind: "mcp_server",
      name: "Cursor MCP",
    });

    const linked = deriveMcpControlLinks([stripe, stripeMcp, cursor, cursorMcp]);
    const linkedStripe = linked.find((r) => r.id === "tech:stripe");
    const linkedCursor = linked.find((r) => r.id === "tech:cursor");

    expect(linkedStripe?.agent_access?.mcp_server_id).toBe("mcp:stripe-mcp");
    expect(linkedStripe?.relationships?.some((e) => e.relation === "controlled_by_mcp")).toBe(true);
    expect(linkedCursor?.agent_access?.mcp_server_id).toBeUndefined();
  });

  it("hydrates version-scoped OSV advisories without overwriting existing advisories", () => {
    const rec = makeTestRecord({ id: "tech:example", external_ids: { npm_package: "example" } });
    const osvIndex: OsvAdvisoryIndex = {
      records: {
        "tech:example": {
          ecosystem: "npm",
          package_name: "example",
          version: "1.2.3",
          checked_at: "2026-12-16",
          advisories: [
            {
              id: "GHSA-test-1234",
              severity: "high",
              cvss_score: 7.5,
              url: "https://github.com/advisories/GHSA-test-1234",
            },
          ],
        },
      },
    };
    const [out] = enrichCatalogRecords([rec], { osvIndex });
    expect(out?.security?.advisories_checked_at).toBe("2026-12-16");
    expect(out?.security?.advisories).toHaveLength(1);
    expect(out?.security?.advisories?.[0]?.cvss_score).toBe(7.5);
  });

  it("prefers machine-parseable latest_stable over prose recommended_version", () => {
    expect(isProseVersionString("8.x (new apps); 7.x")).toBe(true);
    expect(isProseVersionString("8.5.4")).toBe(false);
    const rec = makeTestRecord({
      id: "tech:react-router",
      versions: {
        scheme: "semver",
        latest_stable: "8.5.4",
        recommended_version: "8.x (new apps on React 19.2+); 7.x (existing v7 apps)",
      },
    });
    expect(resolveMachinePin(rec)).toBe("8.5.4");
  });

  it("hydrates trap intelligence (ai_coding_fit, runtime_targets, symmetric incompatible_with) and MCP health", () => {
    const nextjs = makeTestRecord({ id: "tech:nextjs", name: "Next.js" });
    const vite = makeTestRecord({ id: "tech:vite", name: "Vite" });
    const mcp = makeTestRecord({ id: "mcp:example", kind: "mcp_server", name: "Example MCP" });

    const out = enrichCatalogRecords([nextjs, vite, mcp], {
      trapIndex: {
        records: {
          "tech:nextjs": {
            source_url: "https://nextjs.org/docs",
            runtime_targets: ["node", "vercel-edge"],
            ai_coding_fit: {
              api_stability: "churning",
              llm_hallucination_traps: ["cookies() is async in Next.js 15+."],
            },
            incompatible_with: [{ target_id: "tech:vite", conditions: "Competing bundlers." }],
          },
        },
      },
      mcpHealthIndex: {
        records: {
          "mcp:example": {
            remote_url: "https://example.com/mcp",
            health_status: "healthy",
            auth_required: false,
            verification_method: "handshake_only",
            last_health_check_at: "2026-12-16",
            approved_definition_hash: "sha256:abc123",
            tool_count: 5,
            latency_ms: 42,
          },
        },
      },
    });

    const outNext = out.find((r) => r.id === "tech:nextjs");
    const outVite = out.find((r) => r.id === "tech:vite");
    const outMcp = out.find((r) => r.id === "mcp:example");

    expect(outNext?.ai_coding_fit?.llm_hallucination_traps?.[0]).toContain("async");
    expect(outNext?.runtime_targets).toEqual(["node", "vercel-edge"]);
    expect(
      outVite?.relationships?.some(
        (e) => e.relation === "incompatible_with" && e.target_id === "tech:nextjs",
      ),
    ).toBe(true);
    expect(outMcp?.spec?.["health_status"]).toBe("healthy");
    expect(outMcp?.spec?.["approved_definition_hash"]).toBe("sha256:abc123");
  });

  it("skips trap incompatible_with when target already has a reverse edge to source", () => {
    const a = makeTestRecord({ id: "tech:alpha", name: "Alpha" });
    const b = makeTestRecord({
      id: "tech:beta",
      name: "Beta",
      relationships: [
        {
          target_id: "tech:alpha",
          relation: "alternative_to",
          status: "verified",
          version_constraint: null,
          conditions: null,
          evidence_ids: [],
        },
      ],
    });
    const out = enrichCatalogRecords([a, b], {
      trapIndex: {
        records: {
          "tech:alpha": {
            source_url: "https://example.com",
            incompatible_with: [{ target_id: "tech:beta", conditions: "Should be skipped." }],
          },
        },
      },
    });
    const outA = out.find((r) => r.id === "tech:alpha");
    expect(outA?.relationships?.some((e) => e.relation === "incompatible_with")).toBe(false);
    expect(outA?.relationships?.some((e) => e.relation === "alternative_to")).toBe(true);
  });
});
