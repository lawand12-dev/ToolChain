import type { PlaybookRecord } from "@toolchain-run/catalog-schema/types";
import { describe, expect, it } from "vitest";
import {
  auditProjectManifests,
  checkLockDrift,
  detectManifestKind,
  extractVersionFromSpec,
  formatAuditMarkdown,
  MAX_MANIFEST_CONTENT_LENGTH,
  parseCargoLockManifest,
  parseCargoTomlManifest,
  parseGemfileLockManifest,
  parseGemfileManifest,
  parseGoModManifest,
  parseGoSumManifest,
  parsePackageJsonManifest,
  parsePackageLockManifest,
  parsePipfileLockManifest,
  parsePipfileManifest,
  parsePnpmWorkspaceManifest,
  parsePoetryLockManifest,
  parsePomXmlManifest,
  parsePyprojectTomlManifest,
  parseRequirementsTxtManifest,
  parseYarnBerryLockManifest,
  parseYarnLockManifest,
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

  it("parses requirements.txt with markers, extras, ranges, and skipped VCS/URL/includes", () => {
    const deps = parseRequirementsTxtManifest(
      [
        "# pinned deps",
        "fastapi==0.115.0",
        "requests[security]>=2.31,<3.0",
        'uvicorn~=0.29; python_version >= "3.8"',
        "django",
        "package-with-hash==1.2.3 \\",
        "    --hash=sha256:abc123",
        "-r other-requirements.txt",
        "--index-url https://pypi.org/simple",
        "-e git+https://github.com/org/repo.git#egg=editable-pkg",
        "git+https://github.com/org/repo.git#egg=vcs-pkg",
        "https://example.com/pkg-1.0.tar.gz",
        "direct-ref @ https://example.com/direct-ref-1.0.whl",
      ].join("\n"),
    );
    expect(deps.map((d) => d.package_name)).toEqual([
      "fastapi",
      "requests",
      "uvicorn",
      "django",
      "package-with-hash",
    ]);
    expect(deps.map((d) => d.spec)).toEqual(["==0.115.0", ">=2.31,<3.0", "~=0.29", "*", "==1.2.3"]);
    expect(deps.map((d) => d.normalized_version)).toEqual([
      "0.115.0",
      "2.31",
      "0.29",
      null,
      "1.2.3",
    ]);
    expect(
      deps.every((d) => d.ecosystem === "pypi" && d.source_manifest === "requirements.txt"),
    ).toBe(true);
  });

  it("parses Pipfile and Pipfile.lock", () => {
    const pipfileDeps = parsePipfileManifest(
      `[[source]]\nurl = "https://pypi.org/simple"\n[packages]\nrequests = "==2.31.0"\nflask = {version = ">=2.0", extras = ["async"]}\ndjango = "*"\n[dev-packages]\npytest = "~=7.4"\n`,
    );
    expect(pipfileDeps.map((d) => d.package_name)).toEqual([
      "requests",
      "flask",
      "django",
      "pytest",
    ]);
    expect(pipfileDeps.map((d) => d.spec)).toEqual(["==2.31.0", ">=2.0", "*", "~=7.4"]);
    expect(pipfileDeps.map((d) => d.section)).toEqual([
      "packages",
      "packages",
      "packages",
      "dev-packages",
    ]);
    expect(pipfileDeps.every((d) => d.source_manifest === "Pipfile")).toBe(true);

    const lockDeps = parsePipfileLockManifest(
      JSON.stringify({
        _meta: { requires: { python_version: "3.12" } },
        default: {
          requests: { version: "==2.31.0", hashes: ["sha256:abc"] },
          flask: { version: ">=2.0" },
        },
        develop: { pytest: { version: "==7.4.0" } },
      }),
    );
    expect(lockDeps.map((d) => d.package_name)).toEqual(["requests", "flask", "pytest"]);
    expect(lockDeps.map((d) => d.spec)).toEqual(["==2.31.0", ">=2.0", "==7.4.0"]);
    expect(lockDeps.map((d) => d.section)).toEqual(["default", "default", "develop"]);
    expect(lockDeps.every((d) => d.source_manifest === "Pipfile.lock")).toBe(true);

    const fallbackDeps = parsePipfileLockManifest(
      '{"default": {"requests": {"version": "==2.31.0"},}',
    );
    expect(fallbackDeps.map((d) => d.package_name)).toEqual(["requests"]);
    expect(fallbackDeps.map((d) => d.spec)).toEqual(["==2.31.0"]);
  });

  it("parses Gemfile gem lines and ignores dynamic/commented entries", () => {
    const gemDeps = parseGemfileManifest(
      [
        'source "https://rubygems.org"',
        'gem "rails", "~> 7.1.0"',
        "gem 'puma', '>= 6.0'",
        'gem "sidekiq", "~> 7.2", require: false',
        'gem "debug"',
        '# gem "commented", "~> 1.0"',
        'gem ENV.fetch("DYNAMIC_GEM")',
        "group :test do",
        '  gem "rspec"',
        "end",
      ].join("\n"),
    );
    expect(gemDeps.map((d) => d.package_name)).toEqual([
      "rails",
      "puma",
      "sidekiq",
      "debug",
      "rspec",
    ]);
    expect(gemDeps.map((d) => d.spec)).toEqual(["~> 7.1.0", ">= 6.0", "~> 7.2", "*", "*"]);
    expect(gemDeps.map((d) => d.normalized_version)).toEqual(["7.1.0", "6.0", "7.2", null, null]);
    expect(gemDeps.every((d) => d.ecosystem === "ruby" && d.source_manifest === "Gemfile")).toBe(
      true,
    );
  });

  it("parses pom.xml dependencies, resolves properties, and excludes build plugins", () => {
    const pomDeps = parsePomXmlManifest(
      [
        "<project>",
        "<groupId>com.example</groupId><artifactId>app</artifactId><version>1.0.0</version>",
        "<properties><spring.version>6.1.0</spring.version></properties>",
        "<dependencies>",
        `<dependency><groupId>org.springframework</groupId><artifactId>spring-core</artifactId><version>\${spring.version}</version></dependency>`,
        "<dependency><groupId>junit</groupId><artifactId>junit</artifactId><version>4.13.2</version><scope>test</scope></dependency>",
        "<dependency><groupId>com.google.guava</groupId><artifactId>guava</artifactId></dependency>",
        `<dependency><groupId>com.example</groupId><artifactId>unresolved-prop</artifactId><version>\${unknown.version}</version></dependency>`,
        "</dependencies>",
        "<build><plugins><plugin><dependencies><dependency><groupId>should-not</groupId><artifactId>plugin-dep</artifactId><version>9.9.9</version></dependency></dependencies></plugin></plugins></build>",
        "</project>",
      ].join("\n"),
    );
    expect(pomDeps.map((d) => d.package_name)).toEqual([
      "org.springframework:spring-core",
      "junit:junit",
      "com.google.guava:guava",
      "com.example:unresolved-prop",
    ]);
    expect(pomDeps.map((d) => d.spec)).toEqual(["6.1.0", "4.13.2", "*", `\${unknown.version}`]);
    expect(pomDeps.map((d) => d.normalized_version)).toEqual(["6.1.0", "4.13.2", null, null]);
    expect(pomDeps.every((d) => d.ecosystem === "maven" && d.source_manifest === "pom.xml")).toBe(
      true,
    );
  });

  it("detects manifest types from filenames and content", () => {
    expect(detectManifestKind({ filename: "package.json" })).toBe("package.json");
    expect(detectManifestKind({ filename: "pyproject.toml" })).toBe("pyproject.toml");
    expect(detectManifestKind({ filename: "Cargo.toml" })).toBe("Cargo.toml");
    expect(detectManifestKind({ filename: "go.mod" })).toBe("go.mod");
    expect(detectManifestKind({ filename: "requirements.txt" })).toBe("requirements.txt");
    expect(detectManifestKind({ filename: "requirements-dev.txt" })).toBe("requirements.txt");
    expect(detectManifestKind({ filename: "Pipfile" })).toBe("Pipfile");
    expect(detectManifestKind({ filename: "Pipfile.lock" })).toBe("Pipfile.lock");
    expect(detectManifestKind({ filename: "Gemfile" })).toBe("Gemfile");
    expect(detectManifestKind({ filename: "pom.xml" })).toBe("pom.xml");
    expect(detectManifestKind({ content: '{"dependencies":{}}' })).toBe("package.json");
    expect(detectManifestKind({ content: "module github.com/foo/bar\n" })).toBe("go.mod");
    expect(detectManifestKind({ content: "fastapi==0.115.0\nrequests>=2.0\n" })).toBe(
      "requirements.txt",
    );
    expect(detectManifestKind({ content: '[packages]\nrequests = "==2.31.0"\n' })).toBe("Pipfile");
    expect(
      detectManifestKind({
        content: '{"_meta":{},"default":{"requests":{"version":"==2.31.0"}}}',
      }),
    ).toBe("Pipfile.lock");
    expect(detectManifestKind({ content: 'gem "rails", "~> 7.1.0"\n' })).toBe("Gemfile");
    expect(detectManifestKind({ content: "<project><artifactId>app</artifactId></project>" })).toBe(
      "pom.xml",
    );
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

  it("emits CRA-grade CycloneDX and SPDX evidence with an injectable clock", () => {
    const fixed = new Date("2026-12-12T09:30:00.000Z");
    const vulnerableReact = makeTestRecord({
      id: "tech:react",
      name: "React",
      kind: "library",
      subcategory: "frontend-frameworks",
      external_ids: { purl: "pkg:npm/react" },
      license: { spdx: "MIT", status: "verified", evidence_ids: ["e1"] },
      versions: { scheme: "semver", latest_stable: "19.2.6" },
      security: {
        advisories: [
          {
            id: "CVE-2026-0001",
            severity: "high",
            fixed_in: "19.0.1",
            url: "https://osv.dev/CVE-2026-0001",
          },
        ],
      },
    });
    const records = [...RECORDS.filter((record) => record.id !== "tech:react"), vulnerableReact];
    const inputs = [
      {
        filename: "package.json",
        content: JSON.stringify({
          name: "demo-app",
          version: "1.2.3",
          dependencies: { react: "^19.0.0", "untracked-internal-lib": "1.0.0" },
        }),
      },
    ];
    const options = { now: () => fixed };

    const report = auditProjectManifests(records, PLAYBOOKS, inputs, options);

    expect(report.audited_at).toBe("2026-12-12");
    // SBOM timestamps are second-precision (fractional seconds dropped) so
    // repeated audits in the same second are byte-identical across transports.
    expect(report.sbom.cyclonedx.metadata.timestamp).toBe("2026-12-12T09:30:00Z");
    expect(report.sbom.cyclonedx.metadata.component).toMatchObject({
      type: "application",
      name: "demo-app",
      version: "1.2.3",
    });
    expect(report.sbom.cyclonedx.components).toHaveLength(2);
    expect(
      report.sbom.cyclonedx.components.find((c) => c.name === "untracked-internal-lib")?.version,
    ).toBe("unknown");
    expect(report.sbom.cyclonedx.vulnerabilities?.[0]).toMatchObject({
      id: "CVE-2026-0001",
      ratings: [{ severity: "high" }],
      recommendation: expect.stringContaining("19.0.1"),
    });
    expect(report.sbom.cyclonedx.dependencies?.[0]?.dependsOn).toContain(
      "urn:toolchain:unresolved:npm:untracked-internal-lib",
    );

    expect(report.sbom.spdx.spdxVersion).toBe("SPDX-2.3");
    expect(report.sbom.spdx.packages.map((pkg) => pkg.name).sort()).toEqual([
      "demo-app",
      "react",
      "untracked-internal-lib",
    ]);

    // The legacy field stays resolved-only and unchanged for existing consumers.
    expect(report.cyclonedx_bom.components.map((component) => component.name)).toEqual(["react"]);

    const again = auditProjectManifests(records, PLAYBOOKS, inputs, options);
    expect(again.sbom).toEqual(report.sbom);
  });

  it("derives directness from the package-lock graph and marks unproven entries unknown", () => {
    const fixed = new Date("2026-12-12T09:30:00.000Z");
    const report = auditProjectManifests(
      RECORDS,
      PLAYBOOKS,
      [
        {
          filename: "package.json",
          content: JSON.stringify({ name: "lock-app", version: "9.0.0" }),
        },
        {
          filename: "package-lock.json",
          content: JSON.stringify({
            lockfileVersion: 3,
            packages: {
              "": {
                name: "lock-app",
                version: "9.0.0",
                dependencies: { ioredis: "^5.4.0" },
              },
              "node_modules/ioredis": { version: "5.4.0" },
              "node_modules/react-router": { version: "6.28.0" },
              "node_modules/react-router/node_modules/react": { version: "18.3.1" },
            },
          }),
        },
      ],
      { now: () => fixed },
    );

    const directness = (name: string) =>
      report.sbom.cyclonedx.components
        .find((component) => component.name === name)
        ?.properties.find((property) => property.name === "toolchain:directness")?.value;

    expect(directness("ioredis")).toBe("direct");
    expect(directness("react")).toBe("transitive");
    expect(directness("react-router")).toBe("unknown");
    expect(report.sbom.cyclonedx.metadata.component).toMatchObject({ name: "lock-app" });
    expect(report.sbom.cyclonedx.dependencies).toEqual([
      {
        ref: "urn:toolchain:root:lock-app",
        dependsOn: ["pkg:npm/ioredis@5.4.0"],
      },
    ]);
  });

  it("applies repo policy license_policy to license alerts, with explicit override", () => {
    const mplRecord = makeTestRecord({
      id: "tech:mpl-tool",
      name: "MPL Tool",
      kind: "library",
      license: { spdx: "MPL-2.0", status: "verified", evidence_ids: ["e1"] },
      versions: { scheme: "semver", latest_stable: "1.0.0" },
    });
    const records = [...RECORDS, mplRecord];
    const inputs = [{ dependencies: { ioredis: "5.4.0", "mpl-tool": "1.0.0" } }];

    // Legacy default: AGPL alerts, MPL does not.
    const legacy = auditProjectManifests(records, PLAYBOOKS, inputs);
    expect(legacy.license_alerts.map((l) => l.resource_id)).toEqual(["tech:redis"]);

    // permissive-only: both AGPL (warning) and MPL (info) alert.
    const permissive = auditProjectManifests(records, PLAYBOOKS, inputs, {
      policy: { license_policy: "permissive-only" },
    });
    expect(permissive.license_alerts.map((l) => l.resource_id).sort()).toEqual([
      "tech:mpl-tool",
      "tech:redis",
    ]);
    expect(
      permissive.license_alerts.find((l) => l.resource_id === "tech:mpl-tool")?.detail,
    ).toContain("permissive-only");

    // any: no license alerts.
    const anyPolicy = auditProjectManifests(records, PLAYBOOKS, inputs, {
      policy: { license_policy: "any" },
    });
    expect(anyPolicy.license_alerts).toEqual([]);

    // Explicit licensePolicy overrides the repo policy.
    const overridden = auditProjectManifests(records, PLAYBOOKS, inputs, {
      policy: { license_policy: "permissive-only" },
      licensePolicy: "any",
    });
    expect(overridden.license_alerts).toEqual([]);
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

  it("audits requirements.txt and structured ruby/maven deps end-to-end", () => {
    const report = auditProjectManifests(RECORDS, PLAYBOOKS, [
      { filename: "requirements.txt", content: "fastapi==0.117.0\n" },
      { dependencies: { rails: "~> 7.1.0" }, ecosystem: "ruby" },
      {
        dependencies: { "org.springframework:spring-core": "6.1.0" },
        ecosystem: "maven",
      },
      { filename: "Gemfile", content: 'gem "rails", "~> 7.1.0"\n' },
      {
        filename: "pom.xml",
        content:
          "<project><dependencies><dependency><groupId>org.springframework</groupId><artifactId>spring-core</artifactId><version>6.1.0</version></dependency></dependencies></project>",
      },
      { content: "fastapi>=0.115.0\n" },
    ]);
    expect(report.manifests_parsed).toEqual([
      { kind: "requirements.txt", dependency_count: 1 },
      { kind: "manual", dependency_count: 1 },
      { kind: "manual", dependency_count: 1 },
      { kind: "Gemfile", dependency_count: 1 },
      { kind: "pom.xml", dependency_count: 1 },
      { kind: "requirements.txt", dependency_count: 1 },
    ]);
    expect(report.summary.resolved_count).toBe(1);
    expect(report.resolved_dependencies[0]?.resource_id).toBe("tech:fastapi");
    expect(report.resolved_dependencies[0]?.source_manifest).toBe("requirements.txt");
    expect(
      report.unresolved_packages.some(
        (u) => u.package_name === "rails" && u.spec === "~> 7.1.0" && u.ecosystem === "ruby",
      ),
    ).toBe(true);
    expect(
      report.unresolved_packages.some(
        (u) =>
          u.package_name === "org.springframework:spring-core" &&
          u.spec === "6.1.0" &&
          u.ecosystem === "maven",
      ),
    ).toBe(true);
  });

  it("parses package-lock.json exact versions and flows them into EOL checks", () => {
    const content = JSON.stringify({
      lockfileVersion: 3,
      packages: {
        "": { name: "demo", version: "1.0.0", dependencies: { react: "^17.0.2" } },
        "node_modules/react-router": { version: "6.28.0" },
        "node_modules/react": { version: "17.0.2" },
        "node_modules/@tanstack/react-query": { version: "5.62.0" },
        "node_modules/foo/node_modules/react": { version: "18.3.1" },
      },
    });
    const deps = parsePackageLockManifest(content);
    expect(deps.map((d) => d.package_name)).toEqual([
      "react-router",
      "react",
      "@tanstack/react-query",
      "react",
    ]);
    expect(deps.map((d) => d.spec)).toEqual(["6.28.0", "17.0.2", "5.62.0", "18.3.1"]);
    expect(deps.map((d) => d.normalized_version)).toEqual(["6.28.0", "17.0.2", "5.62.0", "18.3.1"]);
    expect(deps.every((d) => d.spec === d.normalized_version)).toBe(true);
    expect(
      deps.every((d) => d.ecosystem === "npm" && d.source_manifest === "package-lock.json"),
    ).toBe(true);
    expect(detectManifestKind({ filename: "package-lock.json" })).toBe("package-lock.json");
    expect(detectManifestKind({ content })).toBe("package-lock.json");

    const report = auditProjectManifests(RECORDS, PLAYBOOKS, [
      {
        filename: "package.json",
        content: JSON.stringify({ dependencies: { "react-router": "*" } }),
      },
      { filename: "package-lock.json", content },
    ]);
    expect(report.manifests_parsed).toEqual([
      { kind: "package.json", dependency_count: 1 },
      { kind: "package-lock.json", dependency_count: 4 },
    ]);
    const lockResolved = report.resolved_dependencies.find(
      (d) => d.resource_id === "tech:react-router",
    );
    expect(lockResolved?.normalized_version).toBe("6.28.0");
    expect(lockResolved?.source_manifest).toBe("package-lock.json");
    expect(report.summary.eol_count).toBe(1);
  });

  it("parses yarn.lock v1 exact versions", () => {
    const content = [
      "# yarn lockfile v1",
      "",
      "react@^18.0.0, react@^18.2.0:",
      '  version "18.3.1"',
      '  resolved "https://registry.yarnpkg.com/react/-/react-18.3.1.tgz"',
      '"@tanstack/react-query@^5.0.0":',
      '  version "5.62.0"',
      "react-router@^6.28.0:",
      '  version "6.28.0"',
      "",
    ].join("\n");
    const deps = parseYarnLockManifest(content);
    expect(deps.map((d) => d.package_name)).toEqual([
      "react",
      "@tanstack/react-query",
      "react-router",
    ]);
    expect(deps.map((d) => d.spec)).toEqual(["18.3.1", "5.62.0", "6.28.0"]);
    expect(deps.map((d) => d.normalized_version)).toEqual(["18.3.1", "5.62.0", "6.28.0"]);
    expect(deps.every((d) => d.ecosystem === "npm" && d.source_manifest === "yarn.lock")).toBe(
      true,
    );
    expect(detectManifestKind({ filename: "yarn.lock" })).toBe("yarn.lock");
    expect(detectManifestKind({ content })).toBe("yarn.lock");
  });

  it("parses Cargo.lock [[package]] exact versions", () => {
    const content = [
      "# This file is automatically generated by Cargo.",
      "version = 3",
      "",
      "[[package]]",
      'name = "ripgrep"',
      'version = "14.1.0"',
      'source = "registry+https://github.com/rust-lang/crates.io-index"',
      'checksum = "abc123"',
      "",
      "[[package]]",
      'name = "serde"',
      'version = "1.0.219"',
      'source = "registry+https://github.com/rust-lang/crates.io-index"',
      'checksum = "def456"',
      "",
    ].join("\n");
    const deps = parseCargoLockManifest(content);
    expect(deps.map((d) => d.package_name)).toEqual(["ripgrep", "serde"]);
    expect(deps.map((d) => d.spec)).toEqual(["14.1.0", "1.0.219"]);
    expect(deps.map((d) => d.normalized_version)).toEqual(["14.1.0", "1.0.219"]);
    expect(deps.every((d) => d.ecosystem === "cargo" && d.source_manifest === "Cargo.lock")).toBe(
      true,
    );
    expect(detectManifestKind({ filename: "Cargo.lock" })).toBe("Cargo.lock");
    expect(detectManifestKind({ content })).toBe("Cargo.lock");
  });

  it("parses go.sum exact versions and dedupes /go.mod lines", () => {
    const content = [
      "github.com/caddyserver/caddy/v2 v2.10.0 h1:abc123=",
      "github.com/caddyserver/caddy/v2 v2.10.0/go.mod h1:def456=",
      "example.com/other v1.2.3/go.mod h1:ghi789=",
      "example.com/other v1.2.3 h1:jkl012=",
      "",
    ].join("\n");
    const deps = parseGoSumManifest(content);
    expect(deps.map((d) => d.package_name)).toEqual([
      "github.com/caddyserver/caddy/v2",
      "example.com/other",
    ]);
    expect(deps.map((d) => d.spec)).toEqual(["v2.10.0", "v1.2.3"]);
    expect(deps.map((d) => d.normalized_version)).toEqual(["2.10.0", "1.2.3"]);
    expect(deps.every((d) => d.ecosystem === "golang" && d.source_manifest === "go.sum")).toBe(
      true,
    );
    expect(detectManifestKind({ filename: "go.sum" })).toBe("go.sum");
    expect(detectManifestKind({ content })).toBe("go.sum");
  });

  it("parses poetry.lock [[package]] exact versions", () => {
    const content = [
      "# This file is automatically generated by Poetry.",
      "",
      "[[package]]",
      'name = "FastAPI"',
      'version = "0.117.0"',
      'description = "FastAPI framework"',
      "optional = false",
      'python-versions = ">=3.8"',
      "",
      "[package.dependencies]",
      'pydantic = ">=2.0"',
      "",
      "[[package]]",
      'name = "uvicorn"',
      'version = "0.34.0"',
      'description = "The lightning-fast ASGI server"',
      "optional = false",
      "",
      "[metadata]",
      'lock-version = "2.0"',
      'python-versions = "^3.12"',
      "",
    ].join("\n");
    const deps = parsePoetryLockManifest(content);
    expect(deps.map((d) => d.package_name)).toEqual(["fastapi", "uvicorn"]);
    expect(deps.map((d) => d.spec)).toEqual(["0.117.0", "0.34.0"]);
    expect(deps.map((d) => d.normalized_version)).toEqual(["0.117.0", "0.34.0"]);
    expect(deps.every((d) => d.ecosystem === "pypi" && d.source_manifest === "poetry.lock")).toBe(
      true,
    );
    expect(detectManifestKind({ filename: "poetry.lock" })).toBe("poetry.lock");
    expect(detectManifestKind({ content })).toBe("poetry.lock");
  });

  it("parses Gemfile.lock GEM/PATH/GIT specs and excludes sub-deps and DEPENDENCIES", () => {
    const content = [
      "GEM",
      "  remote: https://rubygems.org/",
      "  specs:",
      "    actioncable (7.1.3)",
      "      actionpack (= 7.1.3)",
      "    activesupport (7.1.3)",
      "    nokogiri (1.16.0-x86_64-linux)",
      "",
      "PATH",
      "  remote: ../local_gems/widget",
      "  specs:",
      "    widget (0.1.0)",
      "      rack (>= 2.0)",
      "",
      "GIT",
      "  remote: https://github.com/example/gem-source.git",
      "  revision: abc123",
      "  specs:",
      "    gem-source (1.2.3)",
      "",
      "PLATFORMS",
      "  ruby",
      "",
      "DEPENDENCIES",
      "  actioncable (~> 7.1)",
      "  widget!",
      "",
      "BUNDLED WITH",
      "   2.5.9",
      "",
    ].join("\n");
    const deps = parseGemfileLockManifest(content);
    expect(deps.map((d) => d.package_name)).toEqual([
      "actioncable",
      "activesupport",
      "nokogiri",
      "widget",
      "gem-source",
    ]);
    expect(deps.map((d) => d.spec)).toEqual([
      "7.1.3",
      "7.1.3",
      "1.16.0-x86_64-linux",
      "0.1.0",
      "1.2.3",
    ]);
    expect(deps.map((d) => d.normalized_version)).toEqual([
      "7.1.3",
      "7.1.3",
      "1.16.0",
      "0.1.0",
      "1.2.3",
    ]);
    expect(deps.map((d) => d.section)).toEqual(["gem", "gem", "gem", "path", "git"]);
    expect(deps.every((d) => d.ecosystem === "ruby" && d.source_manifest === "Gemfile.lock")).toBe(
      true,
    );
    expect(detectManifestKind({ filename: "Gemfile.lock" })).toBe("Gemfile.lock");
    expect(detectManifestKind({ content })).toBe("Gemfile.lock");
  });

  it("parses Yarn Berry yarn.lock YAML entries and skips __metadata/workspace entries", () => {
    const content = [
      '# This file is generated by running "yarn install" inside your project.',
      "",
      "__metadata:",
      "  version: 6",
      "  cacheKey: 8",
      "",
      '"react@npm:^18.2.0":',
      "  version: 18.3.1",
      '  resolution: "react@npm:18.3.1"',
      "  dependencies:",
      "    loose-envify: ^1.1.0",
      "",
      '"@tanstack/react-query@npm:^5.0.0":',
      "  version: 5.62.0",
      "",
      "react-router@npm:^6.28.0:",
      "  version: 6.28.0",
      "",
      '"lodash@npm:^4.17.21, lodash@npm:^4.17.20":',
      "  version: 4.17.21",
      "",
      '"app@workspace:packages/app":',
      "  version: 0.0.0-use.local",
      '  resolution: "app@workspace:packages/app"',
      "",
    ].join("\n");
    const deps = parseYarnBerryLockManifest(content);
    expect(deps.map((d) => d.package_name)).toEqual([
      "react",
      "@tanstack/react-query",
      "react-router",
      "lodash",
    ]);
    expect(deps.map((d) => d.spec)).toEqual(["18.3.1", "5.62.0", "6.28.0", "4.17.21"]);
    expect(deps.map((d) => d.normalized_version)).toEqual([
      "18.3.1",
      "5.62.0",
      "6.28.0",
      "4.17.21",
    ]);
    expect(deps.every((d) => d.ecosystem === "npm" && d.source_manifest === "yarn.lock")).toBe(
      true,
    );
    // The v1 entry point routes Berry content to the Berry parser.
    expect(parseYarnLockManifest(content).map((d) => d.package_name)).toEqual(
      deps.map((d) => d.package_name),
    );
    expect(detectManifestKind({ filename: "yarn.lock" })).toBe("yarn.lock");
    expect(detectManifestKind({ content })).toBe("yarn.lock");
  });

  it("parses pnpm-workspace.yaml catalog versions and ignores packages/onlyBuiltDependencies", () => {
    const content = [
      "packages:",
      "  - 'packages/*'",
      "  - 'apps/*'",
      "  - '!**/test/**'",
      "",
      "onlyBuiltDependencies:",
      "  - esbuild",
      "",
      "catalog:",
      "  react: 19.0.0",
      "  vite: ^6.0.0",
      '  "@tanstack/react-query": ^5.62.0',
      "",
      "catalogs:",
      "  legacy:",
      "    react-router: 6.28.0",
      "",
    ].join("\n");
    const deps = parsePnpmWorkspaceManifest(content);
    expect(deps.map((d) => d.package_name)).toEqual([
      "react",
      "vite",
      "@tanstack/react-query",
      "react-router",
    ]);
    expect(deps.map((d) => d.spec)).toEqual(["19.0.0", "^6.0.0", "^5.62.0", "6.28.0"]);
    expect(deps.map((d) => d.normalized_version)).toEqual(["19.0.0", "6.0.0", "5.62.0", "6.28.0"]);
    expect(deps.map((d) => d.section)).toEqual([
      "catalog",
      "catalog",
      "catalog",
      "catalogs.legacy",
    ]);
    expect(
      deps.every((d) => d.ecosystem === "npm" && d.source_manifest === "pnpm-workspace.yaml"),
    ).toBe(true);
    expect(detectManifestKind({ filename: "pnpm-workspace.yaml" })).toBe("pnpm-workspace.yaml");
    expect(detectManifestKind({ content })).toBe("pnpm-workspace.yaml");
    // No catalog section: graceful empty result, still detected.
    const noCatalog = "packages:\n  - 'apps/*'\n";
    expect(parsePnpmWorkspaceManifest(noCatalog)).toEqual([]);
    expect(detectManifestKind({ content: noCatalog })).toBe("pnpm-workspace.yaml");
  });

  it("preserves aliased packages as distinct dependencies with package-native PURLs (#27)", () => {
    const report = auditProjectManifests(RECORDS, PLAYBOOKS, [
      {
        filename: "package.json",
        content: JSON.stringify({
          dependencies: {
            react: "^19.0.0",
            "react-dom": "^19.0.0",
            "react-router-dom": "^7.0.0",
            "react-router": "^7.0.0",
          },
        }),
      },
    ]);

    expect(report.summary).toMatchObject({
      total_dependencies: 4,
      resolved_count: 4,
      unresolved_count: 0,
    });
    expect(report.resolved_dependencies.map((d) => d.package_name)).toEqual([
      "react",
      "react-dom",
      "react-router",
      "react-router-dom",
    ]);
    expect(
      report.resolved_dependencies
        .filter((d) => d.resource_id === "tech:react")
        .map((d) => d.package_name),
    ).toEqual(["react", "react-dom"]);

    expect(report.cyclonedx_bom.components.length).toBe(report.summary.resolved_count);
    const componentPurls = new Map(report.cyclonedx_bom.components.map((c) => [c.name, c.purl]));
    expect(componentPurls.get("react")).toBe("pkg:npm/react@19.0.0");
    expect(componentPurls.get("react-dom")).toBe("pkg:npm/react-dom@19.0.0");
    expect(componentPurls.get("react-router")).toBe("pkg:npm/react-router@7.0.0");
    expect(componentPurls.get("react-router-dom")).toBe("pkg:npm/react-router-dom@7.0.0");

    const routerDom = report.resolved_dependencies.find(
      (d) => d.package_name === "react-router-dom",
    );
    expect(routerDom?.resource_id).toBe("tech:react-router");
    expect(routerDom?.package_purl).toBe("pkg:npm/react-router-dom@7.0.0");
    // Canonical catalog PURL preserved on `purl` for compat consumers.
    expect(routerDom?.purl).toBe("pkg:npm/react-router");
    // Canonical metadata/version/license checks preserved per package.
    expect(routerDom?.license_spdx).toBe("MIT");
    expect(routerDom?.version_check.latest_stable).toBe("8.5.3");
  });

  it("keys dedup by ecosystem+package name and dedupes unresolved per package (#27)", () => {
    const report = auditProjectManifests(RECORDS, PLAYBOOKS, [
      { dependencies: { redis: "5.4.0" }, ecosystem: "npm" },
      { dependencies: { Redis: "8.0.0" }, ecosystem: "pypi" },
      { dependencies: { ioredis: "5.4.0", "no-such-lib": "1.0.0" }, ecosystem: "npm" },
      { dependencies: { "no-such-lib": "1.0.0" }, ecosystem: "npm" },
      // Unknown-ecosystem structured map merges with the same declared name.
      { dependencies: { redis: "5.4.0" } },
    ]);

    expect(report.summary.resolved_count).toBe(3);
    expect(report.summary.unresolved_count).toBe(1);
    expect(report.unresolved_packages).toEqual([
      expect.objectContaining({ package_name: "no-such-lib" }),
    ]);
    expect(report.cyclonedx_bom.components.length).toBe(report.summary.resolved_count);
    const purls = report.cyclonedx_bom.components.map((c) => c.purl);
    expect(purls).toContain("pkg:npm/redis@5.4.0");
    expect(purls).toContain("pkg:pypi/redis@8.0.0");
    expect(purls).toContain("pkg:npm/ioredis@5.4.0");
    // License preserved per package; alerts remain per canonical resource.
    expect(report.resolved_dependencies.every((d) => d.license_spdx === "AGPL-3.0-only")).toBe(
      true,
    );
    expect(report.license_alerts.filter((l) => l.resource_id === "tech:redis")).toHaveLength(1);
  });

  it("constructs native PURLs for unknown-ecosystem aliases from the catalog PURL type (#27)", () => {
    const report = auditProjectManifests(RECORDS, PLAYBOOKS, [
      { dependencies: { "react-dom": "19.0.0", fastapi: "0.117.0" } },
    ]);

    const componentPurls = new Map(report.cyclonedx_bom.components.map((c) => [c.name, c.purl]));
    // Declared name differs from catalog package identity: build from catalog type.
    expect(componentPurls.get("react-dom")).toBe("pkg:npm/react-dom@19.0.0");
    // Declared name matches catalog identity: use the catalog PURL coordinate.
    expect(componentPurls.get("fastapi")).toBe("pkg:pypi/fastapi@0.117.0");
  });

  it("rejects oversized manifest content gracefully at every entry point", () => {
    const huge = "x".repeat(MAX_MANIFEST_CONTENT_LENGTH + 1);
    expect(parsePyprojectTomlManifest(huge)).toEqual([]);
    expect(parseCargoTomlManifest(huge)).toEqual([]);
    expect(parsePomXmlManifest(huge)).toEqual([]);
    expect(parseRequirementsTxtManifest(huge)).toEqual([]);
    expect(parseGemfileManifest(huge)).toEqual([]);
    const report = auditProjectManifests(RECORDS, PLAYBOOKS, [
      { filename: "package.json", content: huge },
    ]);
    expect(report.manifests_parsed).toEqual([{ kind: "package.json", dependency_count: 0 }]);
    expect(report.summary.total_dependencies).toBe(0);
    // Detection runs on the capped prefix; a single name-only line reads as requirements.txt.
    expect(detectManifestKind({ content: huge })).toBe("requirements.txt");
  });

  it("handles crafted near-match evil inputs fast with graceful results", () => {
    const expectFast = (fn: () => void): void => {
      const started = Date.now();
      fn();
      expect(Date.now() - started).toBeLessThan(1000);
    };
    expectFast(() => {
      expect(parsePipfileManifest(`[${" ".repeat(50_000)}`)).toEqual([]);
      expect(parsePipfileManifest(`[packages]\n-=${" ".repeat(50_000)}`)).toEqual([]);
    });
    expectFast(() => {
      expect(parseYarnLockManifest(`!:\n${"\n".repeat(50_000)}`)).toEqual([]);
      expect(detectManifestKind({ content: `!:\n${"\n".repeat(50_000)}` })).toBe("manual");
    });
    expectFast(() => {
      expect(parsePyprojectTomlManifest("\ndependencies=[a".repeat(20_000))).toEqual([]);
      expect(parsePyprojectTomlManifest("\n".repeat(50_000))).toEqual([]);
      const inner = parsePyprojectTomlManifest(
        `[project]\ndependencies = ["${"-[".repeat(20_000)}"]\n`,
      );
      expect(inner.every((d) => d.package_name === "-")).toBe(true);
    });
    expectFast(() => {
      expect(parsePyprojectTomlManifest("[tool.poetry.dependencies]a".repeat(20_000))).toEqual([]);
      expect(parseCargoTomlManifest("[dependencies]a".repeat(20_000))).toEqual([]);
      expect(parseCargoLockManifest("[[package]]a".repeat(20_000))).toEqual([]);
      expect(parsePoetryLockManifest("[[package]]a".repeat(20_000))).toEqual([]);
    });
    expectFast(() => {
      expect(parseGoModManifest("require(a".repeat(20_000))).toEqual([]);
      expect(parseGoSumManifest(`${"a".repeat(20_000)} v1.0.0 h1:x\n`)).toEqual([]);
    });
    expectFast(() => {
      expect(parseGemfileManifest(`gem "a",${" ".repeat(50_000)}`)).toEqual([]);
      expect(parsePnpmWorkspaceManifest(`catalog:\n  !:${" ".repeat(50_000)}`)).toEqual([]);
      expect(parsePomXmlManifest("<properties>a".repeat(20_000))).toEqual([]);
      expect(parsePomXmlManifest("<build>".repeat(20_000))).toEqual([]);
    });
    expectFast(() => {
      expect(detectManifestKind({ content: `GEM\n${"\n".repeat(50_000)}` })).toBe(
        "requirements.txt",
      );
      expect(detectManifestKind({ content: `-;${" ".repeat(50_000)}` })).toBe("requirements.txt");
      expect(extractVersionFromSpec("9.".repeat(50_000))).toBe("9.9.9");
      expect(extractVersionFromSpec("a".repeat(50_000))).toBeNull();
    });
  });

  it("preserves edge behavior in rewritten parsers", () => {
    const pyDeps = parsePyprojectTomlManifest(
      '[project]\ndependencies = ["requests[security]>=2.31", "django"]\n',
    );
    expect(pyDeps.map((d) => [d.package_name, d.spec])).toEqual([
      ["requests", ">=2.31"],
      ["django", "*"],
    ]);

    const goDeps = parseGoModManifest(
      "module example.com/app\nrequire github.com/foo/bar v1.2.3\nrequire (example.com/baz v0.1.0)\n",
    );
    expect(goDeps.map((d) => [d.package_name, d.spec])).toEqual([
      ["github.com/foo/bar", "v1.2.3"],
      ["example.com/baz", "v0.1.0"],
    ]);

    const cargoDeps = parseCargoTomlManifest(
      '[workspace.dependencies]\nserde = { version = "1.0.0" }\n',
    );
    expect(cargoDeps.map((d) => [d.package_name, d.section])).toEqual([
      ["serde", "workspace.dependencies"],
    ]);

    expect(parseGemfileManifest('gem "x" require: false\n')).toEqual([]);

    const pnpmDeps = parsePnpmWorkspaceManifest("catalog: {'react': 19.0.0}\n");
    expect(pnpmDeps.map((d) => [d.package_name, d.spec])).toEqual([["react", "19.0.0"]]);

    const pomDeps = parsePomXmlManifest(
      "<m:project><m:properties><v>6.0.0</v></m:properties>" +
        "<m:dependency><m:groupId>g</m:groupId><m:artifactId>a</m:artifactId>" +
        `<m:version>\${v}</m:version></m:dependency></m:project>`,
    );
    expect(pomDeps.map((d) => [d.package_name, d.spec])).toEqual([["g:a", "6.0.0"]]);
  });

  it("resolves same-name packages by ecosystem before bare name", () => {
    const npmRec = makeTestRecord({
      id: "tech:foo",
      name: "Foo NPM",
      external_ids: { purl: "pkg:npm/foo" },
    });
    const pypiRec = makeTestRecord({
      id: "lib:foo",
      name: "Foo PyPI",
      external_ids: { purl: "pkg:pypi/foo" },
    });
    const report = auditProjectManifests(
      [npmRec, pypiRec],
      [],
      [
        { dependencies: { foo: "1.0.0" }, ecosystem: "pypi" },
        { kind: "pyproject.toml", content: '[project]\nname = "x"\ndependencies = ["foo"]\n' },
      ],
    );
    const fooDeps = report.resolved_dependencies.filter((d) => d.package_name === "foo");
    expect(fooDeps.length).toBeGreaterThan(0);
    expect(fooDeps.every((d) => d.resource_id === "lib:foo")).toBe(true);
  });
});

describe("StackLock drift (checkLockDrift)", () => {
  const lockText = (pins: unknown[]) =>
    JSON.stringify({ schema_version: "2.0.0", generated_at: "2026-12-12T00:00:00.000Z", pins });
  const depsOf = (dependencies: Record<string, string>) =>
    parsePackageJsonManifest(JSON.stringify({ dependencies }));

  it("reports no finding when the installed version matches the pin", () => {
    const findings = checkLockDrift(
      depsOf({ react: "^19.2.6" }),
      lockText([
        { id: "tech:react", name: "React", pinned_version: "19.2.6", latest_stable: "19.2.6" },
      ]),
    );
    expect(findings).toEqual([]);
  });

  it("flags a version mismatch against the pin (matched by id suffix)", () => {
    const findings = checkLockDrift(
      depsOf({ react: "^18.2.0" }),
      lockText([{ id: "tech:react", name: "React", pinned_version: "19.2.6" }]),
    );
    expect(findings).toHaveLength(1);
    expect(findings[0]?.code).toBe("lock-version-mismatch");
    expect(findings[0]?.severity).toBe("error");
    expect(findings[0]?.package_name).toBe("react");
    expect(findings[0]?.resource_id).toBe("tech:react");
    expect(findings[0]?.detail).toContain("18.2.0");
    expect(findings[0]?.detail).toContain("19.2.6");
  });

  it("flags a dependency with no pin", () => {
    const findings = checkLockDrift(
      depsOf({ react: "19.2.6", "react-router": "6.28.0" }),
      lockText([{ id: "tech:react", pinned_version: "19.2.6" }]),
    );
    expect(findings).toHaveLength(1);
    expect(findings[0]?.code).toBe("lock-pin-missing");
    expect(findings[0]?.package_name).toBe("react-router");
  });

  it("flags a pin with a null version as unpinned instead of inventing a version", () => {
    const findings = checkLockDrift(
      depsOf({ react: "19.2.6" }),
      lockText([{ id: "tech:react", pinned_version: null, latest_stable: null }]),
    );
    expect(findings).toHaveLength(1);
    expect(findings[0]?.code).toBe("lock-unpinned");
    expect(findings[0]?.resource_id).toBe("tech:react");
  });

  it("matches resolved dependencies by record id and range pins like 16.x by prefix", () => {
    const byRecordId = checkLockDrift(
      [{ package_name: "ioredis", normalized_version: "5.4.0", resource_id: "tech:redis" }],
      lockText([{ id: "tech:redis", pinned_version: "8.8.1" }]),
    );
    expect(byRecordId).toHaveLength(1);
    expect(byRecordId[0]?.code).toBe("lock-version-mismatch");
    expect(byRecordId[0]?.resource_id).toBe("tech:redis");

    const rangePin = lockText([{ id: "tech:nextjs", pinned_version: "16.x" }]);
    expect(checkLockDrift(depsOf({ next: "16.4.6" }), rangePin)).toEqual([]);
    const belowRange = checkLockDrift(depsOf({ next: "15.1.0" }), rangePin);
    expect(belowRange[0]?.code).toBe("lock-version-mismatch");
  });

  it("returns a lock-invalid finding for malformed lock JSON instead of throwing", () => {
    const findings = checkLockDrift(depsOf({ react: "19.2.6" }), "{ not json");
    expect(findings).toHaveLength(1);
    expect(findings[0]?.code).toBe("lock-invalid");
    expect(findings[0]?.severity).toBe("error");

    const noPins = checkLockDrift(depsOf({ react: "19.2.6" }), JSON.stringify({}));
    expect(noPins[0]?.code).toBe("lock-invalid");
  });

  it("wires lock drift into auditProjectManifests via the lockJson option", () => {
    const inputs = [
      {
        filename: "package.json",
        content: JSON.stringify({
          dependencies: { react: "^19.2.6", ioredis: "^5.4.0" },
        }),
      },
    ];
    const lockJson = lockText([
      { id: "tech:react", pinned_version: "19.2.6" },
      { id: "tech:redis", pinned_version: "8.8.1" },
    ]);

    const report = auditProjectManifests(RECORDS, PLAYBOOKS, inputs, { lockJson });
    expect(report.summary.lock_drift_count).toBe(1);
    expect(report.lock_findings).toHaveLength(1);
    expect(report.lock_findings[0]?.code).toBe("lock-version-mismatch");
    expect(report.lock_findings[0]?.resource_id).toBe("tech:redis");
    expect(formatAuditMarkdown(report)).toContain("StackLock Drift");

    const unlocked = auditProjectManifests(RECORDS, PLAYBOOKS, inputs);
    expect(unlocked.lock_findings).toEqual([]);
    expect(unlocked.summary.lock_drift_count).toBe(0);
    expect(formatAuditMarkdown(unlocked)).not.toContain("StackLock Drift");

    const invalid = auditProjectManifests(RECORDS, PLAYBOOKS, inputs, { lockJson: "{nope" });
    expect(invalid.lock_findings[0]?.code).toBe("lock-invalid");
    expect(invalid.summary.lock_drift_count).toBe(1);
  });
});
