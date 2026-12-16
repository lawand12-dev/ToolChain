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
});
