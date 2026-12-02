import type { PlaybookRecord } from "@toolchain/catalog-schema/types";
import { describe, expect, it } from "vitest";
import {
  auditProjectManifests,
  detectManifestKind,
  extractVersionFromSpec,
  formatAuditMarkdown,
  parseCargoTomlManifest,
  parseGoModManifest,
  parsePackageJsonManifest,
  parsePyprojectTomlManifest,
} from "./audit";
import { makeTestRecord } from "./make-test-record";

const RECORDS = [
  makeTestRecord({
    id: "tech:react-router",
    name: "React Router",
    kind: "library",
    subcategory: "state-data-fetching",
    external_ids: { purl: "pkg:npm/react-router" },
    license: { spdx: "MIT", status: "verified", evidence_ids: ["e1"] },
    versions: {
      scheme: "semver",
      latest_stable: "8.5.3",
      tracked_majors: [
        { major: "8", status: "current" },
        { major: "6", status: "eol", migration_url: "https://reactrouter.com/upgrading/v6" },
      ],
    },
    relationships: [
      {
        target_id: "tech:react",
        relation: "requires",
        status: "verified",
        target_version_range: ">=18.0.0",
        evidence_ids: ["e1"],
      },
    ],
  }),
  makeTestRecord({
    id: "tech:react",
    name: "React",
    kind: "library",
    subcategory: "frontend-frameworks",
    external_ids: { purl: "pkg:npm/react" },
    license: { spdx: "MIT", status: "verified", evidence_ids: ["e1"] },
    versions: { scheme: "semver", latest_stable: "19.2.6" },
  }),
  makeTestRecord({
    id: "tech:redis",
    name: "Redis",
    kind: "database_engine",
    subcategory: "caching-kv",
    external_ids: { purl: "pkg:npm/ioredis" },
    license: { spdx: "AGPL-3.0-only", status: "verified", evidence_ids: ["e1"] },
    versions: { scheme: "semver", latest_stable: "8.8.1" },
  }),
  makeTestRecord({
    id: "tech:fastapi",
    name: "FastAPI",
    kind: "framework",
    subcategory: "backend-frameworks",
    external_ids: { purl: "pkg:pypi/fastapi" },
    license: { spdx: "MIT", status: "verified", evidence_ids: ["e1"] },
    versions: { scheme: "semver", latest_stable: "0.117.0" },
  }),
  makeTestRecord({
    id: "tech:ripgrep",
    name: "ripgrep",
    kind: "developer_tool",
    subcategory: "terminal-shells",
    external_ids: { purl: "pkg:cargo/ripgrep" },
    license: { spdx: "MIT", status: "verified", evidence_ids: ["e1"] },
    versions: { scheme: "semver", latest_stable: "16.0.0" },
  }),
  makeTestRecord({
    id: "tech:caddy",
    name: "Caddy",
    kind: "developer_tool",
    subcategory: "networking-edge",
    external_ids: { purl: "pkg:golang/github.com/caddyserver/caddy/v2" },
    license: { spdx: "Apache-2.0", status: "verified", evidence_ids: ["e1"] },
    versions: { scheme: "semver", latest_stable: "2.11.9" },
  }),
];

const PLAYBOOKS: PlaybookRecord[] = [
  {
    schema_version: "1.0.0",
    slug: "auth-session-security",
    title: "Session Hardening",
    domain: "application-security",
    summary: "Secure cookies and tokens.",
    symptoms: ["Session hijacking"],
    pitfalls: [{ title: "Missing HttpOnly", detail: "Always set HttpOnly." }],
    recommended_patterns: ["Use HttpOnly SameSite cookies"],
    related_resource_ids: ["tech:react-router", "tech:redis"],
    verification_checklist: ["Verify cookie flags"],
    sources: [{ label: "OWASP", url: "https://owasp.org" }],
    last_reviewed_at: "2026-12-01",
    body: "# Session Hardening",
    path: "knowledge/problems/auth-session-security.md",
  },
];

describe("manifest repo auditing", () => {
  it("parses package.json, pyproject.toml, Cargo.toml, and go.mod", () => {
    expect(extractVersionFromSpec("^6.28.0")).toBe("6.28.0");
    expect(extractVersionFromSpec("workspace:*")).toBeNull();

    const npmDeps = parsePackageJsonManifest(
      JSON.stringify({
        dependencies: { "react-router": "^6.28.0", react: "^17.0.2" },
        devDependencies: { ioredis: "^5.4.0" },
        engines: { node: ">=22.0.0" },
      }),
    );
    expect(npmDeps.map((d) => d.package_name)).toEqual([
      "react-router",
      "react",
      "ioredis",
      "node",
    ]);

    const pyDeps = parsePyprojectTomlManifest(
      `[project]\nrequires-python = ">=3.12"\ndependencies = [\n  "fastapi>=0.115.0",\n]\n[tool.poetry.dependencies]\nredis = "^5.0"\n`,
    );
    expect(pyDeps.map((d) => d.package_name)).toEqual(["python", "fastapi", "redis"]);

    const cargoDeps = parseCargoTomlManifest(
      `[dependencies]\nripgrep = "14.1.0"\nserde = { version = "1.0.200", features = ["derive"] }\n`,
    );
    expect(cargoDeps.map((d) => d.package_name)).toEqual(["ripgrep", "serde"]);

    const goDeps = parseGoModManifest(
      `module example.com/app\n\ngo 1.25.0\n\nrequire (\n\tgithub.com/caddyserver/caddy/v2 v2.10.0\n)\n`,
    );
    expect(goDeps.map((d) => d.package_name)).toEqual(["go", "github.com/caddyserver/caddy/v2"]);
  });

  it("detects manifest types from filenames and content", () => {
    expect(detectManifestKind({ filename: "package.json" })).toBe("package.json");
    expect(detectManifestKind({ filename: "pyproject.toml" })).toBe("pyproject.toml");
    expect(detectManifestKind({ filename: "Cargo.toml" })).toBe("Cargo.toml");
    expect(detectManifestKind({ filename: "go.mod" })).toBe("go.mod");
    expect(detectManifestKind({ content: '{"dependencies":{}}' })).toBe("package.json");
    expect(detectManifestKind({ content: "module github.com/foo/bar\n" })).toBe("go.mod");
  });

  it("audits manifests end-to-end with EOL, SemVer mismatch, copyleft, playbooks, and CycloneDX", () => {
    const report = auditProjectManifests(RECORDS, PLAYBOOKS, [
      {
        filename: "package.json",
        content: JSON.stringify({
          dependencies: {
            "react-router": "^6.28.0",
            react: "^17.0.2",
            ioredis: "^5.4.0",
            "untracked-internal-lib": "1.0.0",
          },
        }),
      },
    ]);

    expect(report.summary.resolved_count).toBe(3);
    expect(report.summary.unresolved_count).toBe(1);
    expect(report.summary.eol_count).toBe(1);
    expect(report.license_alerts.some((l) => l.resource_id === "tech:redis")).toBe(true);
    expect(
      report.stack_conflicts.some(
        (c) => c.kind === "version_range_mismatch" && c.resource_ids.includes("tech:react"),
      ),
    ).toBe(true);
    expect(report.recommended_playbooks[0]?.slug).toBe("auth-session-security");
    expect(report.cyclonedx_bom.bomFormat).toBe("CycloneDX");
    expect(report.cyclonedx_bom.components.length).toBe(3);

    const md = formatAuditMarkdown(report);
    expect(md).toContain("ToolChain Repository Manifest Audit");
    expect(md).toContain("tech:react-router");
    expect(md).toContain("version_range_mismatch");
    expect(md).toContain("Session Hardening");
  });

  it("audits structured dependency maps directly and handles malformed/empty manifests", () => {
    const report = auditProjectManifests(RECORDS, PLAYBOOKS, [
      { dependencies: { fastapi: "0.117.0", "github.com/caddyserver/caddy/v2": "2.11.9" } },
      { filename: "package.json", content: "{ invalid json" },
      { content: '[package]\nname = "demo"\n[dependencies]\nripgrep = "16.0.0"\n' },
      { content: '[project]\nname = "demo"\ndependencies = ["fastapi"]\n' },
      { content: "module example.com/demo\nrequire github.com/caddyserver/caddy/v2 v2.11.9\n" },
      { content: "" },
    ]);
    expect(report.summary.resolved_count).toBe(3);
    expect(report.summary.eol_count).toBe(0);
    expect(extractVersionFromSpec(null)).toBeNull();
    expect(extractVersionFromSpec("git+https://github.com/org/repo.git")).toBeNull();
    expect(detectManifestKind({ content: "plain text" })).toBe("manual");

    const emptyReport = auditProjectManifests(RECORDS, PLAYBOOKS, [{ content: "" }]);
    expect(formatAuditMarkdown(emptyReport)).toContain("ToolChain Repository Manifest Audit");
  });
});
