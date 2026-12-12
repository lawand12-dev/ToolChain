import { describe, expect, it } from "vitest";
import {
  type BuildSbomInput,
  buildCycloneDxBom,
  buildSbomPurl,
  buildSpdxDocument,
  type SbomResolvedDependencyInput,
} from "./sbom.js";

const TIMESTAMP = "2026-12-12T09:30:00Z";

function baseInput(): BuildSbomInput {
  return {
    timestamp: TIMESTAMP,
    tool: { name: "@toolchain-run/catalog-core", version: "2.1.0", vendor: "ToolChain" },
    rootComponent: { type: "application", name: "demo-app", version: "1.2.3" },
    resolved: [
      {
        package_name: "react",
        ecosystem: "npm",
        normalized_version: "19.0.0",
        package_purl: "pkg:npm/react@19.0.0",
        resource_id: "tech:react",
        kind: "library",
        license_spdx: "MIT",
        directness: "direct",
        advisories: [
          {
            id: "CVE-2026-0001",
            severity: "high",
            source: "OSV",
            url: "https://osv.dev/CVE-2026-0001",
            fixed_in: "19.0.1",
          },
        ],
      },
      {
        package_name: "loose-envify",
        ecosystem: "npm",
        normalized_version: "1.4.0",
        directness: "transitive",
      },
    ],
    unresolved: [
      {
        package_name: "internal-lib",
        spec: "^1.0.0",
        ecosystem: "npm",
        directness: "direct",
      },
      {
        package_name: "mystery-package",
        spec: "workspace:*",
        ecosystem: "unknown",
        directness: "unknown",
      },
    ],
  };
}

describe("CycloneDX SBOM builder", () => {
  it("emits metadata with an injected timestamp, tool, and optional root application", () => {
    const bom = buildCycloneDxBom(baseInput());

    expect(bom.bomFormat).toBe("CycloneDX");
    expect(bom.specVersion).toBe("1.6");
    expect(bom.version).toBe(1);
    expect(bom.metadata.timestamp).toBe(TIMESTAMP);
    expect(bom.metadata.tools.components).toEqual([
      {
        type: "application",
        name: "@toolchain-run/catalog-core",
        version: "2.1.0",
        vendor: "ToolChain",
      },
    ]);
    expect(bom.metadata.component).toMatchObject({
      type: "application",
      name: "demo-app",
      version: "1.2.3",
      "bom-ref": "urn:toolchain:root:demo-app",
    });
    expect(bom.components).toHaveLength(4);
  });

  it("marks resolved components with version, purl, license, and toolchain properties", () => {
    const bom = buildCycloneDxBom(baseInput());
    const react = bom.components.find((component) => component.name === "react");

    expect(react).toMatchObject({
      type: "library",
      version: "19.0.0",
      purl: "pkg:npm/react@19.0.0",
      licenses: [{ license: { id: "MIT" } }],
    });
    expect(react?.properties).toEqual(
      expect.arrayContaining([
        { name: "toolchain:resolved", value: "true" },
        { name: "toolchain:ecosystem", value: "npm" },
        { name: "toolchain:directness", value: "direct" },
        { name: "toolchain:resource-id", value: "tech:react" },
      ]),
    );
    expect(react?.properties.some((property) => property.name === "toolchain:reason")).toBe(false);
  });

  it("lists unresolved dependencies with unknown versions and evidence properties", () => {
    const bom = buildCycloneDxBom(baseInput());
    const unresolved = bom.components.find((component) => component.name === "internal-lib");

    expect(unresolved).toMatchObject({
      version: "unknown",
      purl: "pkg:npm/internal-lib",
    });
    expect(unresolved?.licenses).toBeUndefined();
    expect(unresolved?.properties).toEqual(
      expect.arrayContaining([
        { name: "toolchain:resolved", value: "false" },
        { name: "toolchain:reason", value: "not-in-catalog" },
        { name: "toolchain:directness", value: "direct" },
        { name: "toolchain:declared-spec", value: "^1.0.0" },
      ]),
    );
    const mystery = bom.components.find((component) => component.name === "mystery-package");
    expect(mystery?.version).toBe("unknown");
    expect(mystery?.purl).toBeUndefined();
    expect(mystery?.properties).toContainEqual({
      name: "toolchain:directness",
      value: "unknown",
    });
  });

  it("never invents versions from declared specs or latest-stable facts", () => {
    const input: BuildSbomInput = {
      timestamp: TIMESTAMP,
      resolved: [
        {
          package_name: "no-version-resolved",
          ecosystem: "npm",
          normalized_version: null,
          purl: "pkg:npm/no-version-resolved",
          directness: "direct",
        },
      ],
      unresolved: [
        { package_name: "exact-declared", spec: "9.9.9", ecosystem: "npm" },
        { package_name: "ranged", spec: ">=4.0.0", ecosystem: "npm" },
      ],
    };
    const bom = buildCycloneDxBom(input);
    expect(bom.components.map((component) => component.version)).toEqual([
      "unknown",
      "unknown",
      "unknown",
    ]);
    expect(bom.components.every((component) => component.version === "unknown")).toBe(true);
  });

  it("builds root-to-direct dependency edges without inventing transitive parents", () => {
    const bom = buildCycloneDxBom(baseInput());
    expect(bom.dependencies).toEqual([
      {
        ref: "urn:toolchain:root:demo-app",
        dependsOn: ["pkg:npm/react@19.0.0", "urn:toolchain:unresolved:npm:internal-lib"],
      },
    ]);
    const rootEdges = bom.dependencies?.[0]?.dependsOn ?? [];
    expect(rootEdges).not.toContain("pkg:npm/loose-envify@1.4.0");

    const noRoot = buildCycloneDxBom({ ...baseInput(), rootComponent: null });
    expect(noRoot.metadata.component).toBeUndefined();
    expect(noRoot.dependencies).toBeUndefined();
  });

  it("maps advisory findings to vulnerabilities with severity, source, affects, and recommendation", () => {
    const bom = buildCycloneDxBom(baseInput());
    expect(bom.vulnerabilities).toEqual([
      {
        id: "CVE-2026-0001",
        source: { name: "OSV", url: "https://osv.dev/CVE-2026-0001" },
        ratings: [{ severity: "high" }],
        affects: [{ ref: "pkg:npm/react@19.0.0" }],
        recommendation: "Upgrade react to 19.0.1 or later.",
      },
    ]);
  });

  it("groups identical advisories across packages and normalizes severities", () => {
    const input: BuildSbomInput = {
      timestamp: TIMESTAMP,
      rootComponent: { name: "demo" },
      resolved: [
        {
          package_name: "a",
          ecosystem: "npm",
          normalized_version: "1.0.0",
          directness: "direct",
          advisories: [{ id: "GHSA-1234", severity: "MODERATE", source: "OSV" }],
        },
        {
          package_name: "b",
          ecosystem: "npm",
          normalized_version: "2.0.0",
          directness: "transitive",
          advisories: [{ id: "GHSA-1234", severity: "moderate", source: "OSV" }],
        },
      ],
    };
    const bom = buildCycloneDxBom(input);
    expect(bom.vulnerabilities).toHaveLength(1);
    expect(bom.vulnerabilities?.[0]?.ratings).toEqual([{ severity: "medium" }]);
    expect(bom.vulnerabilities?.[0]?.affects).toEqual([
      { ref: "pkg:npm/a@1.0.0" },
      { ref: "pkg:npm/b@2.0.0" },
    ]);
  });

  it("is deterministic regardless of input order and repeated calls", () => {
    const input = baseInput();
    const reversed: BuildSbomInput = {
      ...input,
      resolved: [...input.resolved].reverse(),
      unresolved: [...(input.unresolved ?? [])].reverse(),
    };
    expect(buildCycloneDxBom(input)).toEqual(buildCycloneDxBom(input));
    expect(buildCycloneDxBom(reversed)).toEqual(buildCycloneDxBom(input));
  });

  it("tolerates malformed optional entries without throwing", () => {
    const malformed = {
      timestamp: "",
      resolved: [
        null,
        { package_name: "" },
        {
          package_name: "valid",
          ecosystem: "npm",
          normalized_version: "1.0.0",
          advisories: [null, { id: "" }, { id: "CVE-1", severity: "not-a-severity" }],
        },
      ],
      unresolved: null,
    } as unknown as BuildSbomInput;

    const bom = buildCycloneDxBom(malformed);
    expect(bom.components).toHaveLength(1);
    expect(bom.components[0]?.version).toBe("1.0.0");
    expect(bom.vulnerabilities?.[0]?.ratings).toEqual([{ severity: "unknown" }]);
    expect(bom.metadata.timestamp).toBe("1970-01-01T00:00:00Z");
  });
});

describe("SPDX document builder", () => {
  it("emits a valid SPDX 2.3 document shape with deterministic namespace", () => {
    const doc = buildSpdxDocument(baseInput());
    const again = buildSpdxDocument(baseInput());

    expect(doc.spdxVersion).toBe("SPDX-2.3");
    expect(doc.dataLicense).toBe("CC0-1.0");
    expect(doc.SPDXID).toBe("SPDXRef-DOCUMENT");
    expect(doc.name).toBe("demo-app");
    expect(doc.documentNamespace).toMatch(/^https:\/\/toolchain\.run\/spdx\/demo-app-[0-9a-f]{8}$/);
    expect(again.documentNamespace).toBe(doc.documentNamespace);
    expect(doc.creationInfo.created).toBe("2026-12-12T09:30:00Z");
    expect(doc.creationInfo.creators).toEqual(["Tool: @toolchain-run/catalog-core-2.1.0"]);
  });

  it("lists every resolved and unresolved package with SPDX identifiers and facts", () => {
    const doc = buildSpdxDocument(baseInput());
    expect(doc.packages).toHaveLength(5);

    const root = doc.packages.find((pkg) => pkg.SPDXID === "SPDXRef-Root");
    expect(root).toMatchObject({
      name: "demo-app",
      versionInfo: "1.2.3",
      downloadLocation: "NOASSERTION",
      licenseDeclared: "NOASSERTION",
      licenseConcluded: "NOASSERTION",
    });

    const react = doc.packages.find((pkg) => pkg.name === "react");
    expect(react).toMatchObject({
      versionInfo: "19.0.0",
      downloadLocation: "NOASSERTION",
      licenseDeclared: "MIT",
      licenseConcluded: "MIT",
      externalRefs: [
        {
          referenceCategory: "PACKAGE-MANAGER",
          referenceType: "purl",
          referenceLocator: "pkg:npm/react@19.0.0",
        },
      ],
    });

    const unresolved = doc.packages.find((pkg) => pkg.name === "internal-lib");
    expect(unresolved).toMatchObject({
      versionInfo: "NOASSERTION",
      licenseDeclared: "NOASSERTION",
      licenseConcluded: "NOASSERTION",
      downloadLocation: "NOASSERTION",
    });
    expect(unresolved?.comment).toContain("Unresolved dependency");
  });

  it("emits DESCRIBES and DEPENDS_ON relationships for direct dependencies", () => {
    const doc = buildSpdxDocument(baseInput());
    const reactId = doc.packages.find((pkg) => pkg.name === "react")?.SPDXID;
    const unresolvedId = doc.packages.find((pkg) => pkg.name === "internal-lib")?.SPDXID;

    expect(doc.relationships).toContainEqual({
      spdxElementId: "SPDXRef-DOCUMENT",
      relationshipType: "DESCRIBES",
      relatedSpdxElement: "SPDXRef-Root",
    });
    expect(doc.relationships).toContainEqual({
      spdxElementId: "SPDXRef-Root",
      relationshipType: "DEPENDS_ON",
      relatedSpdxElement: reactId,
    });
    expect(doc.relationships).toContainEqual({
      spdxElementId: "SPDXRef-Root",
      relationshipType: "DEPENDS_ON",
      relatedSpdxElement: unresolvedId,
    });
    expect(
      doc.relationships.some(
        (rel) =>
          rel.relatedSpdxElement === reactId &&
          rel.relationshipType === "DESCRIBES" &&
          rel.spdxElementId === "SPDXRef-Root",
      ),
    ).toBe(false);
  });

  it("describes packages directly when no root application is supplied", () => {
    const doc = buildSpdxDocument({ ...baseInput(), rootComponent: null });
    const describes = doc.relationships.filter((rel) => rel.relationshipType === "DESCRIBES");
    expect(describes).toHaveLength(4);
    expect(describes.every((rel) => rel.spdxElementId === "SPDXRef-DOCUMENT")).toBe(true);
    expect(doc.relationships.some((rel) => rel.relationshipType === "DEPENDS_ON")).toBe(false);
    expect(doc.name).toBe("toolchain-audited-project");
  });

  it("uses NOASSERTION instead of invented versions and honors a supplied namespace", () => {
    const doc = buildSpdxDocument({
      timestamp: TIMESTAMP,
      documentNamespace: "https://example.com/spdx/custom",
      resolved: [
        {
          package_name: "no-version",
          ecosystem: "npm",
          normalized_version: null,
          license_spdx: null,
        },
      ],
      unresolved: [{ package_name: "unresolved", spec: "4.2.0", ecosystem: "npm" }],
    });
    expect(doc.documentNamespace).toBe("https://example.com/spdx/custom");
    for (const pkg of doc.packages) {
      expect(pkg.versionInfo).toBe("NOASSERTION");
      expect(pkg.licenseDeclared).toBe("NOASSERTION");
      expect(pkg.licenseConcluded).toBe("NOASSERTION");
    }
  });

  it("returns identical documents for identical input", () => {
    expect(buildSpdxDocument(baseInput())).toEqual(buildSpdxDocument(baseInput()));
  });
});

describe("SBOM helpers", () => {
  it("builds package-native PURLs only for known ecosystems", () => {
    expect(buildSbomPurl("npm", "@scope/pkg", "1.2.3")).toBe("pkg:npm/@scope/pkg@1.2.3");
    expect(buildSbomPurl("pypi", "FastAPI", "0.117.0")).toBe("pkg:pypi/fastapi@0.117.0");
    expect(buildSbomPurl("maven", "org.example:core", "6.0.0")).toBe(
      "pkg:maven/org.example/core@6.0.0",
    );
    expect(buildSbomPurl("ruby", "rails")).toBe("pkg:gem/rails");
    expect(buildSbomPurl("unknown", "thing", "1.0.0")).toBeNull();
    expect(buildSbomPurl("npm", "")).toBeNull();
  });

  it("omits purls when a resolved dependency has no verifiable identity", () => {
    const input: SbomResolvedDependencyInput = {
      package_name: "mystery",
      ecosystem: "unknown",
      normalized_version: "1.0.0",
    };
    const bom = buildCycloneDxBom({ timestamp: TIMESTAMP, resolved: [input], unresolved: [] });
    expect(bom.components[0]?.purl).toBeUndefined();
  });
});
