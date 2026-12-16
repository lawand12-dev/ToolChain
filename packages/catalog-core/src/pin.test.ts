import { describe, expect, it } from "vitest";
import { makeTestRecord } from "./make-test-record";
import { neverUseFor, pinFor } from "./pin";
import type { CatalogRecord } from "./types";

function cleanRecord(overrides: Partial<CatalogRecord> = {}): CatalogRecord {
  return makeTestRecord({
    id: "lib:clean-tool",
    name: "Clean Tool",
    kind: "library",
    license: { spdx: "MIT", status: "verified", evidence_ids: [] },
    verification: {
      status: "verified",
      last_verified_at: "2099-01-01",
      review_interval_days: 90,
    },
    versions: {
      scheme: "semver",
      latest_stable: "2.1.0",
      recommended_version: "2.1.0",
      tracked_majors: [{ major: "2", status: "current" }],
    },
    ...overrides,
  });
}

describe("pinFor", () => {
  it("pins an npm record with an exact JSON snippet", () => {
    const record = cleanRecord({ external_ids: { npm_package: "clean-tool-pkg" } });
    const result = pinFor([record], { id: "lib:clean-tool" });
    expect(result.status).toBe("pass");
    expect(result.id).toBe("lib:clean-tool");
    expect(result.pinned_version).toBe("2.1.0");
    expect(result.snippet_format).toBe("package.json");
    expect(JSON.parse(result.manifest_snippet ?? "{}")).toEqual({
      "clean-tool-pkg": "2.1.0",
    });
    expect(result.license_spdx).toBe("MIT");
    expect(result.evidence_ids).toContain("ev-example-001");
  });

  it("reports unknown (not pass) when the firewall verdict is unknown", () => {
    const record = cleanRecord({
      external_ids: { npm_package: "clean-tool-pkg" },
      license: { spdx: "", status: "unknown", evidence_ids: [] },
    });
    const result = pinFor([record], { id: "lib:clean-tool", licensePolicy: "permissive-only" });
    expect(result.firewall?.verdict).toBe("unknown");
    expect(result.status).toBe("unknown");
  });

  it("resolves by npm package name and uses catalog range style", () => {
    const record = cleanRecord({ external_ids: { npm_package: "clean-tool-pkg" } });
    const result = pinFor([record], { name: "CLEAN-TOOL-PKG", rangeStyle: "catalog" });
    expect(result.id).toBe("lib:clean-tool");
    expect(JSON.parse(result.manifest_snippet ?? "{}")).toEqual({
      "clean-tool-pkg": "^2.1.0",
    });
  });

  it("pins a PyPI record with a requirements snippet", () => {
    const record = cleanRecord({
      id: "lib:py-tool",
      name: "Py Tool",
      external_ids: { pypi_package: "clean-tool-py" },
    });
    const exact = pinFor([record], { name: "Py Tool" });
    expect(exact.status).toBe("pass");
    expect(exact.manifest_snippet).toBe("clean-tool-py==2.1.0");
    expect(exact.snippet_format).toBe("requirements.txt");

    const catalog = pinFor([record], { name: "Py Tool", rangeStyle: "catalog" });
    expect(catalog.manifest_snippet).toBe("clean-tool-py>=2.1.0,<3");
  });

  it("pins a crates record with a Cargo.toml line in both styles", () => {
    const record = cleanRecord({
      id: "lib:rust-tool",
      name: "Rust Tool",
      external_ids: { crates_crate: "rust-tool" },
    });
    for (const rangeStyle of ["exact", "catalog"] as const) {
      const result = pinFor([record], { name: "Rust Tool", rangeStyle });
      expect(result.manifest_snippet).toBe('rust-tool = "=2.1.0"');
      expect(result.snippet_format).toBe("Cargo.toml");
    }
  });

  it("uses spec package fields for ecosystem detection", () => {
    const record = cleanRecord({
      id: "lib:spec-tool",
      name: "Spec Tool",
      spec: { package_ecosystem: "crates.io", package_name: "spec-tool" },
    });
    const result = pinFor([record], { name: "Spec Tool" });
    expect(result.manifest_snippet).toBe('spec-tool = "=2.1.0"');
  });

  it("falls back to the recorded install command verbatim", () => {
    const record = cleanRecord({
      id: "lib:cli-tool",
      name: "CLI Tool",
      spec: { install_command: "brew install clean-tool" },
    });
    const result = pinFor([record], { name: "CLI Tool" });
    expect(result.snippet_format).toBe("install_command");
    expect(result.manifest_snippet).toBe("brew install clean-tool");
    expect(result.note).toContain("review before running");
  });

  it("reports version-unknown honestly when the catalog has no pin", () => {
    const record = cleanRecord({
      id: "lib:unversioned",
      name: "Unversioned",
      versions: { scheme: "unversioned", latest_stable: null },
      links: {
        official_site: "https://example.com",
        documentation: "https://example.com/docs",
      },
    });
    const result = pinFor([record], { name: "Unversioned" });
    expect(result.status).toBe("unknown");
    expect(result.pinned_version).toBeNull();
    expect(result.manifest_snippet).toBeNull();
    expect(result.snippet_format).toBeNull();
    expect(result.reason_codes).toContain("version-unknown");
    expect(result.note).toContain("https://example.com");
    expect(result.note).toContain("https://example.com/docs");
  });

  it("blocks when the desired version is on an EOL major", () => {
    const record = cleanRecord({
      external_ids: { npm_package: "clean-tool-pkg" },
      versions: {
        scheme: "semver",
        latest_stable: "2.1.0",
        recommended_version: "2.1.0",
        tracked_majors: [
          { major: "1", status: "eol" },
          { major: "2", status: "current" },
        ],
      },
    });
    const result = pinFor([record], { name: "Clean Tool", desiredVersion: "1.5.0" });
    expect(result.status).toBe("block");
    expect(result.reason_codes).toContain("eol-version");
    expect(result.firewall?.verdict).toBe("block");
    expect(result.pinned_version).toBe("2.1.0");
    expect(result.upgrade_from).toBe("2.1.0");
  });

  it("sets upgrade_from only for a bad/untracked desired version, not at the pin", () => {
    const record = cleanRecord({ external_ids: { npm_package: "clean-tool-pkg" } });
    const untracked = pinFor([record], { name: "Clean Tool", desiredVersion: "5.0.0" });
    expect(untracked.reason_codes).toContain("version-untracked-major");
    expect(untracked.upgrade_from).toBe("2.1.0");

    const atPin = pinFor([record], { name: "Clean Tool", desiredVersion: "2.1.0" });
    expect(atPin.upgrade_from).toBeNull();

    const noDesired = pinFor([record], { name: "Clean Tool" });
    expect(noDesired.upgrade_from).toBeNull();
  });

  it("marks compatibility unknown without a catalog edge", () => {
    const a = cleanRecord({
      id: "lib:a-tool",
      name: "A Tool",
      external_ids: { npm_package: "a-tool" },
    });
    const b = cleanRecord({ id: "lib:b-tool", name: "B Tool" });
    const result = pinFor([a, b], { name: "A Tool", compatibleWith: "lib:b-tool" });
    expect(result.status).toBe("unknown");
    expect(result.reason_codes).toContain("compat-unknown");
  });

  it("blocks on an explicit incompatible edge and passes on a works_with edge", () => {
    const a = cleanRecord({
      id: "lib:a-tool",
      name: "A Tool",
      external_ids: { npm_package: "a-tool" },
      relationships: [
        {
          target_id: "lib:b-tool",
          relation: "incompatible_with",
          status: "verified",
          evidence_ids: ["ev-1"],
        },
      ],
    });
    const b = cleanRecord({ id: "lib:b-tool", name: "B Tool" });
    const blocked = pinFor([a, b], { name: "A Tool", compatibleWith: "lib:b-tool" });
    expect(blocked.status).toBe("block");
    expect(blocked.reason_codes).toContain("incompatible");

    const friendly = cleanRecord({
      id: "lib:a-tool",
      name: "A Tool",
      external_ids: { npm_package: "a-tool" },
      relationships: [
        {
          target_id: "lib:b-tool",
          relation: "works_with",
          status: "verified",
          evidence_ids: ["ev-1"],
        },
      ],
    });
    const ok = pinFor([friendly, b], { name: "A Tool", compatibleWith: "lib:b-tool" });
    expect(ok.status).toBe("pass");
    expect(ok.reason_codes).not.toContain("compat-unknown");
  });

  it("is unknown (never pass) for a record outside the catalog", () => {
    const result = pinFor([], { name: "Nope Tool" });
    expect(result.status).toBe("unknown");
    expect(result.id).toBeNull();
    expect(result.reason_codes).toContain("not-in-catalog");
    expect(result.note).toContain("not in catalog");
  });
});

describe("neverUseFor", () => {
  const clean = cleanRecord({
    id: "lib:clean-tool",
    name: "Clean Tool",
    primary_category: "testing-quality",
    subcategory: "testing-frameworks",
  });
  const deprecated = cleanRecord({
    id: "lib:old-tool",
    name: "Old Tool",
    primary_category: "testing-quality",
    subcategory: "testing-frameworks",
    lifecycle: { status: "deprecated", checked_at: "2026-11-30" },
  });
  const eolOnly = cleanRecord({
    id: "lib:eol-tool",
    name: "Eol Tool",
    primary_category: "testing-quality",
    subcategory: "testing-frameworks",
    versions: {
      scheme: "semver",
      latest_stable: "1.0.0",
      tracked_majors: [{ major: "1", status: "eol" }],
    },
  });
  const vulnerable = cleanRecord({
    id: "lib:vuln-tool",
    name: "Vuln Tool",
    primary_category: "testing-quality",
    subcategory: "testing-frameworks",
    security: {
      advisories: [{ id: "CVE-1", severity: "critical", cvss_score: 9.8 }],
    },
  });
  const elsewhere = cleanRecord({
    id: "lib:other-old",
    name: "Other Old",
    primary_category: "data-systems",
    subcategory: "orms-query-builders",
    lifecycle: { status: "deprecated", checked_at: "2026-11-30" },
  });
  const records = [clean, deprecated, eolOnly, vulnerable, elsewhere];

  it("returns only deprecated/EOL/critical-CVSS records from the stack pool", () => {
    const result = neverUseFor(records, { stackIds: ["lib:clean-tool"] });
    expect(result.total).toBe(3);
    expect(result.items.map((i) => i.id)).toEqual([
      "lib:eol-tool",
      "lib:old-tool",
      "lib:vuln-tool",
    ]);
    const byId = new Map(result.items.map((i) => [i.id, i]));
    expect(byId.get("lib:old-tool")?.reason_codes).toContain("deprecated-record");
    expect(byId.get("lib:eol-tool")?.reason_codes).toContain("eol-version");
    expect(byId.get("lib:vuln-tool")?.reason_codes).toContain("known-vulnerable");
    expect(byId.get("lib:clean-tool")).toBeUndefined();
    expect(byId.get("lib:other-old")).toBeUndefined();
  });

  it("filters by category, subcategory, and query tokens", () => {
    expect(neverUseFor(records, { category: "data-systems" }).total).toBe(1);
    expect(neverUseFor(records, { subcategory: "testing-frameworks" }).total).toBe(3);
    const byQuery = neverUseFor(records, { query: "vuln" });
    expect(byQuery.items.map((i) => i.id)).toEqual(["lib:vuln-tool"]);
  });

  it("caps the limit at 50 and defaults to 10", () => {
    const many = Array.from({ length: 60 }, (_, i) =>
      cleanRecord({
        id: `lib:old-${i}`,
        name: `Old ${String(i).padStart(2, "0")}`,
        lifecycle: { status: "deprecated", checked_at: "2026-11-30" },
      }),
    );
    expect(neverUseFor(many, {}).items).toHaveLength(10);
    expect(neverUseFor(many, {}).total).toBe(60);
    expect(neverUseFor(many, { limit: 999 }).items).toHaveLength(50);
  });

  it("scopes domain queries to specific terms and ranks relevant deprecated tools first", () => {
    const pool = [
      cleanRecord({
        id: "tech:angularjs",
        name: "AngularJS",
        summary: "Legacy JavaScript web framework.",
        tags: ["javascript", "framework"],
        lifecycle: { status: "deprecated", checked_at: "2026-12-01" },
      }),
      cleanRecord({
        id: "tech:mxnet",
        name: "Apache MXNet",
        summary: "Deep learning framework.",
        tags: ["deep-learning", "framework"],
        lifecycle: { status: "deprecated", checked_at: "2026-12-01" },
      }),
      cleanRecord({
        id: "tech:martini",
        name: "Martini (Go)",
        summary: "Go web framework.",
        tags: ["go", "framework"],
        lifecycle: { status: "deprecated", checked_at: "2026-12-01" },
      }),
      cleanRecord({
        id: "tech:create-react-app",
        name: "Create React App",
        summary: "Deprecated React web toolchain and starter.",
        tags: ["react", "frontend"],
        lifecycle: { status: "deprecated", checked_at: "2026-12-01" },
      }),
      cleanRecord({
        id: "tech:legacy-fullstack-react",
        name: "Legacy Fullstack React",
        summary: "Deprecated fullstack React framework.",
        tags: ["react", "fullstack", "framework"],
        lifecycle: { status: "deprecated", checked_at: "2026-12-01" },
      }),
    ];
    const result = neverUseFor(pool, { query: "fullstack react framework" });
    expect(result.items.map((i) => i.id)).toEqual([
      "tech:legacy-fullstack-react",
      "tech:create-react-app",
    ]);
    expect(result.total).toBe(2);
  });
});
