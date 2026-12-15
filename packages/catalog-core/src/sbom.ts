/**
 * Pure, deterministic dependency SBOM builders for CRA-grade evidence.
 *
 * CycloneDX 1.6 output carries metadata, resolved and unresolved components,
 * a root-to-direct dependency graph, and advisory-derived vulnerabilities.
 * SPDX 2.3 output carries document/package identifiers, NOASSERTION for
 * unverified facts, purl external references, and DESCRIBES/DEPENDS_ON
 * relationships. No clock, filesystem, or network access happens here; the
 * caller injects the timestamp.
 *
 * These builders are intentionally structural: they accept the audit's
 * resolved/unresolved dependency shapes without importing `audit.ts`, so the
 * module graph stays acyclic.
 */

export type SbomDirectness = "direct" | "transitive" | "unknown";

export type SbomToolInput = {
  name?: string | null;
  version?: string | null;
  vendor?: string | null;
};

export type SbomRootComponentInput = {
  type?: "application" | "library" | "framework";
  name: string;
  version?: string | null;
  purl?: string | null;
};

export type SbomAdvisoryInput = {
  id: string;
  severity?: string | null;
  source?: string | null;
  url?: string | null;
  fixed_in?: string | null;
};

export type SbomResolvedDependencyInput = {
  package_name: string;
  ecosystem?: string | null;
  normalized_version?: string | null;
  package_purl?: string | null;
  purl?: string | null;
  resource_id?: string | null;
  resource_name?: string | null;
  kind?: string | null;
  license_spdx?: string | null;
  directness?: string | null;
  advisories?: readonly SbomAdvisoryInput[] | null;
};

export type SbomUnresolvedDependencyInput = {
  package_name: string;
  spec?: string | null;
  ecosystem?: string | null;
  directness?: string | null;
  reason?: string | null;
};

export type BuildSbomInput = {
  /** RFC 3339 timestamp injected by the caller; never read from the clock here. */
  timestamp: string;
  tool?: SbomToolInput | null;
  rootComponent?: SbomRootComponentInput | null;
  resolved: readonly SbomResolvedDependencyInput[];
  unresolved?: readonly SbomUnresolvedDependencyInput[] | null;
};

export type BuildSpdxInput = BuildSbomInput & {
  name?: string | null;
  documentNamespace?: string | null;
};

export const SBOM_TOOL_NAME = "@toolchain-run/catalog-core";
export const SBOM_TOOL_VERSION = "2.1.0";

/** Sentinel used only when the caller supplies no usable timestamp. */
const DEFAULT_TIMESTAMP = "1970-01-01T00:00:00Z";

const PURL_TYPES: Record<string, string> = {
  npm: "npm",
  pypi: "pypi",
  cargo: "cargo",
  golang: "golang",
  ruby: "gem",
  maven: "maven",
};

const LOCKFILE_REASONS = new Set([
  "package-lock.json",
  "yarn.lock",
  "Cargo.lock",
  "go.sum",
  "poetry.lock",
  "Pipfile.lock",
  "Gemfile.lock",
]);

export type CycloneDxProperty = { name: string; value: string };

export type CycloneDxComponent = {
  type: "library" | "framework" | "application";
  "bom-ref": string;
  name: string;
  version: string;
  purl?: string;
  licenses?: { license: { id: string } }[];
  properties: CycloneDxProperty[];
};

export type CycloneDxTool = {
  type: "application";
  name: string;
  version?: string;
  vendor?: string;
};

export type CycloneDxMetadata = {
  timestamp: string;
  tools: { components: CycloneDxTool[] };
  component?: {
    type: "application" | "library" | "framework";
    "bom-ref": string;
    name: string;
    version?: string;
    purl?: string;
  };
};

export type CycloneDxDependency = { ref: string; dependsOn: string[] };

export type CycloneDxSeverity =
  | "critical"
  | "high"
  | "medium"
  | "low"
  | "info"
  | "none"
  | "unknown";

export type CycloneDxVulnerability = {
  id: string;
  source: { name: string; url?: string };
  ratings: { severity: CycloneDxSeverity }[];
  affects: { ref: string }[];
  recommendation?: string;
};

export type CycloneDxBom = {
  bomFormat: "CycloneDX";
  specVersion: "1.6";
  version: 1;
  metadata: CycloneDxMetadata;
  components: CycloneDxComponent[];
  dependencies?: CycloneDxDependency[];
  vulnerabilities?: CycloneDxVulnerability[];
};

export type SpdxExternalRef = {
  referenceCategory: "PACKAGE-MANAGER";
  referenceType: "purl";
  referenceLocator: string;
};

export type SpdxPackage = {
  SPDXID: string;
  name: string;
  versionInfo: string;
  downloadLocation: "NOASSERTION";
  filesAnalyzed: false;
  licenseDeclared: string;
  licenseConcluded: string;
  externalRefs?: SpdxExternalRef[];
  comment?: string;
};

export type SpdxRelationship = {
  spdxElementId: string;
  relationshipType: "DESCRIBES" | "DEPENDS_ON";
  relatedSpdxElement: string;
};

export type SpdxDocument = {
  spdxVersion: "SPDX-2.3";
  dataLicense: "CC0-1.0";
  SPDXID: "SPDXRef-DOCUMENT";
  name: string;
  documentNamespace: string;
  creationInfo: { created: string; creators: string[] };
  packages: SpdxPackage[];
  relationships: SpdxRelationship[];
};

type NormalizedAdvisory = {
  id: string;
  severity: CycloneDxSeverity;
  source: string;
  url: string | null;
  recommendation: string | null;
};

type CanonicalComponent = {
  resolved: boolean;
  name: string;
  ecosystem: string;
  version: string | null;
  purl: string | null;
  ref: string;
  type: "library" | "framework" | "application";
  license: string | null;
  directness: SbomDirectness;
  resourceId: string | null;
  spec: string | null;
  reason: string | null;
  advisories: NormalizedAdvisory[];
};

const DIRECTNESS_RANK: Record<SbomDirectness, number> = {
  unknown: 0,
  transitive: 1,
  direct: 2,
};

function text(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function asList<T>(value: readonly T[] | null | undefined): readonly T[] {
  return Array.isArray(value) ? value : [];
}

function compareText(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

function normalizeDirectness(value: unknown): SbomDirectness {
  return value === "direct" || value === "transitive" ? value : "unknown";
}

function mergeDirectness(a: SbomDirectness, b: SbomDirectness): SbomDirectness {
  return DIRECTNESS_RANK[a] >= DIRECTNESS_RANK[b] ? a : b;
}

function normalizeSeverity(value: unknown): CycloneDxSeverity {
  if (typeof value !== "string") return "unknown";
  switch (value.trim().toLowerCase()) {
    case "critical":
      return "critical";
    case "high":
      return "high";
    case "medium":
    case "moderate":
      return "medium";
    case "low":
      return "low";
    case "info":
    case "informational":
      return "info";
    case "none":
      return "none";
    default:
      return "unknown";
  }
}

function componentType(kind: unknown): "library" | "framework" | "application" {
  return kind === "framework" ? "framework" : kind === "library" ? "library" : "application";
}

/**
 * Build a package-native PURL from declared facts only. Unknown ecosystems
 * yield null rather than an invented PURL type.
 */
export function buildSbomPurl(
  ecosystem: string | null | undefined,
  name: string,
  version?: string | null,
): string | null {
  const eco = text(ecosystem);
  const rawName = text(name);
  const type = eco ? PURL_TYPES[eco.toLowerCase()] : undefined;
  if (!type || !rawName) return null;
  const packageName = type === "pypi" ? rawName.toLowerCase() : rawName;
  const coordinate = type === "maven" ? packageName.replace(":", "/") : packageName;
  const versionText = text(version ?? null);
  return `pkg:${type}/${coordinate}${versionText ? `@${versionText}` : ""}`;
}

function slugify(value: string): string {
  // Hand-rolled instead of quantified regex replaces: CodeQL flags
  // polynomial-redos patterns on uncontrolled input here.
  let out = "";
  let pendingDash = false;
  for (const ch of value) {
    if (/[A-Za-z0-9.]/.test(ch)) {
      if (pendingDash && out.length > 0) out += "-";
      pendingDash = false;
      out += ch;
    } else {
      pendingDash = true;
    }
  }
  while (out.startsWith(".")) out = out.slice(1);
  while (out.endsWith(".")) out = out.slice(0, -1);
  return out || "package";
}

function fnv1aHex(value: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, "0");
}

function normalizeTimestamp(value: string): string {
  // Second precision, matching SPDX: two audits in the same second must
  // produce byte-identical SBOMs (transport parity), so fractional seconds
  // from the audit clock are dropped instead of leaking into metadata.
  return spdxTimestamp(value);
}

function spdxTimestamp(value: string): string {
  const trimmed = text(value);
  if (!trimmed) return DEFAULT_TIMESTAMP;
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(trimmed)) return trimmed;
  const milliseconds = /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2})(?:\.\d+)?Z$/.exec(trimmed);
  if (milliseconds?.[1]) return `${milliseconds[1]}Z`;
  const parsed = new Date(trimmed);
  if (!Number.isNaN(parsed.getTime())) return `${parsed.toISOString().slice(0, 19)}Z`;
  return DEFAULT_TIMESTAMP;
}

function normalizeAdvisories(
  packageName: string,
  advisories: readonly SbomAdvisoryInput[] | null | undefined,
): NormalizedAdvisory[] {
  const out: NormalizedAdvisory[] = [];
  for (const raw of asList(advisories)) {
    if (!raw || typeof raw !== "object") continue;
    const id = text(raw.id);
    if (!id) continue;
    const fixedIn = text(raw.fixed_in);
    out.push({
      id,
      severity: normalizeSeverity(raw.severity),
      source: text(raw.source) ?? "ToolChain catalog",
      url: text(raw.url),
      recommendation: fixedIn ? `Upgrade ${packageName} to ${fixedIn} or later.` : null,
    });
  }
  return out;
}

function toCanonicalResolved(dep: SbomResolvedDependencyInput): CanonicalComponent | null {
  if (!dep || typeof dep !== "object") return null;
  const name = text(dep.package_name);
  if (!name) return null;
  const ecosystem = text(dep.ecosystem) ?? "unknown";
  const version = text(dep.normalized_version ?? null);
  const purl =
    text(dep.package_purl ?? null) ??
    text(dep.purl ?? null) ??
    buildSbomPurl(ecosystem, name, version);
  return {
    resolved: true,
    name,
    ecosystem,
    version,
    purl,
    ref: "",
    type: componentType(dep.kind),
    license: text(dep.license_spdx ?? null),
    directness: normalizeDirectness(dep.directness),
    resourceId: text(dep.resource_id ?? null),
    spec: null,
    reason: null,
    advisories: normalizeAdvisories(name, dep.advisories),
  };
}

function toCanonicalUnresolved(dep: SbomUnresolvedDependencyInput): CanonicalComponent | null {
  if (!dep || typeof dep !== "object") return null;
  const name = text(dep.package_name);
  if (!name) return null;
  const ecosystem = text(dep.ecosystem) ?? "unknown";
  return {
    resolved: false,
    name,
    ecosystem,
    version: null,
    purl: buildSbomPurl(ecosystem, name),
    ref: "",
    type: "library",
    license: null,
    directness: normalizeDirectness(dep.directness),
    resourceId: null,
    spec: text(dep.spec ?? null),
    reason: text(dep.reason ?? null) ?? "not-in-catalog",
    advisories: [],
  };
}

function canonicalKey(component: CanonicalComponent): string {
  return [
    component.resolved ? "resolved" : "unresolved",
    component.ecosystem.toLowerCase(),
    component.name.toLowerCase(),
    component.version ?? "",
  ].join("\u0000");
}

function mergeCanonical(
  byKey: Map<string, CanonicalComponent>,
  component: CanonicalComponent,
): void {
  const key = canonicalKey(component);
  const existing = byKey.get(key);
  if (!existing) {
    byKey.set(key, component);
    return;
  }
  byKey.set(key, {
    ...existing,
    license: existing.license ?? component.license,
    version: existing.version ?? component.version,
    purl: existing.purl ?? component.purl,
    directness: mergeDirectness(existing.directness, component.directness),
    resourceId: existing.resourceId ?? component.resourceId,
    advisories: [...existing.advisories, ...component.advisories],
  });
}

function compareCanonical(a: CanonicalComponent, b: CanonicalComponent): number {
  return (
    compareText(a.ecosystem.toLowerCase(), b.ecosystem.toLowerCase()) ||
    compareText(a.name.toLowerCase(), b.name.toLowerCase()) ||
    compareText(a.version ?? "", b.version ?? "") ||
    Number(a.resolved) - Number(b.resolved) ||
    compareText(a.purl ?? "", b.purl ?? "")
  );
}

function collectComponents(input: BuildSbomInput): CanonicalComponent[] {
  const byKey = new Map<string, CanonicalComponent>();
  for (const dep of asList(input.resolved)) {
    const component = toCanonicalResolved(dep);
    if (component) mergeCanonical(byKey, component);
  }
  for (const dep of asList(input.unresolved)) {
    const component = toCanonicalUnresolved(dep);
    if (component) mergeCanonical(byKey, component);
  }
  const components = [...byKey.values()].sort(compareCanonical);
  const usedRefs = new Set<string>();
  for (const component of components) {
    const baseRef = component.resolved
      ? (component.purl ??
        `urn:toolchain:package:${component.ecosystem}:${component.name}@${component.version ?? "unknown"}`)
      : `urn:toolchain:unresolved:${component.ecosystem}:${component.name}`;
    let ref = baseRef;
    let suffix = 2;
    while (usedRefs.has(ref)) {
      ref = `${baseRef}#${suffix}`;
      suffix += 1;
    }
    usedRefs.add(ref);
    component.ref = ref;
  }
  return components;
}

type NormalizedRoot = {
  type: "application" | "library" | "framework";
  name: string;
  version: string | null;
  purl: string | null;
  ref: string;
};

function normalizeRoot(root: SbomRootComponentInput | null | undefined): NormalizedRoot | null {
  if (!root || typeof root !== "object") return null;
  const name = text(root.name);
  if (!name) return null;
  const purl = text(root.purl ?? null);
  return {
    type: root.type === "library" || root.type === "framework" ? root.type : "application",
    name,
    version: text(root.version ?? null),
    purl,
    ref: purl ?? `urn:toolchain:root:${slugify(name)}`,
  };
}

function normalizeTool(tool: SbomToolInput | null | undefined): CycloneDxTool {
  return {
    type: "application",
    name: text(tool?.name) ?? SBOM_TOOL_NAME,
    version: text(tool?.version) ?? SBOM_TOOL_VERSION,
    ...(text(tool?.vendor) ? { vendor: text(tool?.vendor) as string } : {}),
  };
}

function componentProperties(component: CanonicalComponent): CycloneDxProperty[] {
  const properties: CycloneDxProperty[] = [
    { name: "toolchain:resolved", value: component.resolved ? "true" : "false" },
  ];
  if (!component.resolved) {
    properties.push({ name: "toolchain:reason", value: component.reason ?? "not-in-catalog" });
  }
  properties.push(
    { name: "toolchain:ecosystem", value: component.ecosystem },
    { name: "toolchain:directness", value: component.directness },
  );
  if (component.resolved && component.resourceId) {
    properties.push({ name: "toolchain:resource-id", value: component.resourceId });
  }
  if (!component.resolved && component.spec) {
    properties.push({ name: "toolchain:declared-spec", value: component.spec });
  }
  return properties;
}

function buildVulnerabilities(components: readonly CanonicalComponent[]): CycloneDxVulnerability[] {
  type Group = {
    id: string;
    source: string;
    severity: CycloneDxSeverity;
    url: string | null;
    recommendation: string | null;
    affects: Set<string>;
  };
  const groups = new Map<string, Group>();
  for (const component of components) {
    for (const advisory of component.advisories) {
      const key = [advisory.id, advisory.source, advisory.severity].join("\u0000");
      const existing = groups.get(key);
      if (existing) {
        existing.affects.add(component.ref);
        existing.url = existing.url ?? advisory.url;
        if (
          existing.recommendation !== null &&
          advisory.recommendation !== null &&
          existing.recommendation !== advisory.recommendation
        ) {
          // Per-package upgrade text conflicts across components; drop it
          // rather than attributing one package's fix to another.
          existing.recommendation = null;
        }
        continue;
      }
      groups.set(key, {
        id: advisory.id,
        source: advisory.source,
        severity: advisory.severity,
        url: advisory.url,
        recommendation: advisory.recommendation,
        affects: new Set([component.ref]),
      });
    }
  }
  return [...groups.values()]
    .sort(
      (a, b) =>
        compareText(a.id, b.id) ||
        compareText(a.source, b.source) ||
        compareText(a.severity, b.severity) ||
        compareText(a.recommendation ?? "", b.recommendation ?? ""),
    )
    .map((group) => ({
      id: group.id,
      source: {
        name: group.source,
        ...(group.url ? { url: group.url } : {}),
      },
      ratings: [{ severity: group.severity }],
      affects: [...group.affects].sort(compareText).map((ref) => ({ ref })),
      ...(group.recommendation ? { recommendation: group.recommendation } : {}),
    }));
}

/** Build a CycloneDX 1.6 BOM from audit-resolved and unresolved dependencies. */
export function buildCycloneDxBom(input: BuildSbomInput): CycloneDxBom {
  const components = collectComponents(input);
  const root = normalizeRoot(input.rootComponent);
  const tool = normalizeTool(input.tool);

  const bomComponents: CycloneDxComponent[] = components.map((component) => ({
    type: component.type,
    "bom-ref": component.ref,
    name: component.name,
    version: component.version ?? "unknown",
    ...(component.purl ? { purl: component.purl } : {}),
    ...(component.license ? { licenses: [{ license: { id: component.license } }] } : {}),
    properties: componentProperties(component),
  }));

  // Only root -> direct edges are asserted: the audit retains directness but
  // not parent links, so transitive parentage is never invented.
  const directRefs = components
    .filter((component) => component.directness === "direct")
    .map((component) => component.ref)
    .sort(compareText);
  const dependencies =
    root && directRefs.length > 0 ? [{ ref: root.ref, dependsOn: directRefs }] : undefined;

  const vulnerabilities = buildVulnerabilities(components);

  return {
    bomFormat: "CycloneDX",
    specVersion: "1.6",
    version: 1,
    metadata: {
      timestamp: normalizeTimestamp(input.timestamp),
      tools: { components: [tool] },
      ...(root
        ? {
            component: {
              type: root.type,
              "bom-ref": root.ref,
              name: root.name,
              ...(root.version ? { version: root.version } : {}),
              ...(root.purl ? { purl: root.purl } : {}),
            },
          }
        : {}),
    },
    components: bomComponents,
    ...(dependencies ? { dependencies } : {}),
    ...(vulnerabilities.length > 0 ? { vulnerabilities } : {}),
  };
}

function spdxPackageId(component: CanonicalComponent, used: Set<string>, root = false): string {
  if (root) return "SPDXRef-Root";
  const base = `SPDXRef-Package-${slugify(
    `${component.ecosystem}-${component.name}-${component.version ?? "unknown"}`,
  )}`;
  let id = base;
  let suffix = 2;
  while (used.has(id)) {
    id = `${base}-${suffix}`;
    suffix += 1;
  }
  used.add(id);
  return id;
}

function definitionComment(component: CanonicalComponent): string | undefined {
  if (component.resolved) return undefined;
  const spec = component.spec ? ` Declared spec: ${component.spec}.` : "";
  return `Unresolved dependency (${component.ecosystem}).${spec} Package was not matched to a ToolChain catalog record.`;
}

function toSpdxPackage(component: CanonicalComponent, spdxId: string): SpdxPackage {
  const comment = definitionComment(component);
  return {
    SPDXID: spdxId,
    name: component.name,
    versionInfo: component.version ?? "NOASSERTION",
    downloadLocation: "NOASSERTION",
    filesAnalyzed: false,
    licenseDeclared: component.license ?? "NOASSERTION",
    licenseConcluded: component.license ?? "NOASSERTION",
    ...(component.purl
      ? {
          externalRefs: [
            {
              referenceCategory: "PACKAGE-MANAGER" as const,
              referenceType: "purl" as const,
              referenceLocator: component.purl,
            },
          ],
        }
      : {}),
    ...(comment ? { comment } : {}),
  };
}

function namespaceFor(
  name: string,
  timestamp: string,
  components: readonly CanonicalComponent[],
): string {
  const identity = components
    .map(
      (component) =>
        `${component.resolved ? "resolved" : "unresolved"}:${component.ecosystem}:${component.name}:${component.version ?? ""}`,
    )
    .join("|");
  const hash = fnv1aHex(`${name}|${timestamp}|${identity}`);
  return `https://toolchain.run/spdx/${slugify(name)}-${hash}`;
}

/** Build an SPDX 2.3 JSON document from audit-resolved and unresolved dependencies. */
export function buildSpdxDocument(input: BuildSpdxInput): SpdxDocument {
  const components = collectComponents(input);
  const root = normalizeRoot(input.rootComponent);
  const tool = normalizeTool(input.tool);
  const name = text(input.name) ?? root?.name ?? "toolchain-audited-project";
  const timestamp = spdxTimestamp(input.timestamp);
  const usedIds = new Set<string>(["SPDXRef-DOCUMENT", "SPDXRef-Root"]);
  const packages: SpdxPackage[] = [];
  const packageIds = new Map<string, string>();

  if (root) {
    const rootPurl = root.purl;
    packages.push({
      SPDXID: "SPDXRef-Root",
      name: root.name,
      versionInfo: root.version ?? "NOASSERTION",
      downloadLocation: "NOASSERTION",
      filesAnalyzed: false,
      licenseDeclared: "NOASSERTION",
      licenseConcluded: "NOASSERTION",
      ...(rootPurl
        ? {
            externalRefs: [
              {
                referenceCategory: "PACKAGE-MANAGER" as const,
                referenceType: "purl" as const,
                referenceLocator: rootPurl,
              },
            ],
          }
        : {}),
    });
  }

  for (const component of components) {
    const spdxId = spdxPackageId(component, usedIds);
    packageIds.set(component.ref, spdxId);
    packages.push(toSpdxPackage(component, spdxId));
  }

  const relationships: SpdxRelationship[] = [];
  if (root) {
    relationships.push({
      spdxElementId: "SPDXRef-DOCUMENT",
      relationshipType: "DESCRIBES",
      relatedSpdxElement: "SPDXRef-Root",
    });
    for (const component of components) {
      if (component.directness !== "direct") continue;
      const id = packageIds.get(component.ref);
      if (!id) continue;
      relationships.push({
        spdxElementId: "SPDXRef-Root",
        relationshipType: "DEPENDS_ON",
        relatedSpdxElement: id,
      });
    }
  } else {
    for (const component of components) {
      const id = packageIds.get(component.ref);
      if (!id) continue;
      relationships.push({
        spdxElementId: "SPDXRef-DOCUMENT",
        relationshipType: "DESCRIBES",
        relatedSpdxElement: id,
      });
    }
  }
  relationships.sort(
    (a, b) =>
      compareText(a.spdxElementId, b.spdxElementId) ||
      compareText(a.relationshipType, b.relationshipType) ||
      compareText(a.relatedSpdxElement, b.relatedSpdxElement),
  );

  const namespace = text(input.documentNamespace) ?? namespaceFor(name, timestamp, components);
  const creator = `Tool: ${tool.name}${tool.version ? `-${tool.version}` : ""}`;

  return {
    spdxVersion: "SPDX-2.3",
    dataLicense: "CC0-1.0",
    SPDXID: "SPDXRef-DOCUMENT",
    name,
    documentNamespace: namespace,
    creationInfo: {
      created: timestamp,
      creators: [creator],
    },
    packages,
    relationships,
  };
}

/**
 * True when a manifest kind is a lockfile rather than a direct declaration.
 * Exposed so the audit can classify directness without duplicating the list.
 */
export function isLockfileManifestKind(kind: string | null | undefined): boolean {
  return typeof kind === "string" && LOCKFILE_REASONS.has(kind);
}
