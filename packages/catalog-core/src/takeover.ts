/**
 * Dependency identity diff for supply-chain takeover detection.
 *
 * Legitimate packages get compromised (maintainer account takeover, new
 * publisher, moved repository, swapped artifact) far more often than
 * brand-new packages appear. A StackLock pin records the identity that was
 * verified; a registry observation records the identity now. This module
 * compares the two deterministically from supplied data only.
 *
 * No network, no registry calls, no clock. A field that is missing on either
 * side is reported as `unknown`: unknown is not proof of safety. A changed
 * field is a review signal, not proof of compromise.
 */

export type DependencyIdentity = {
  /** Package name as published in the registry. */
  name?: string | null;
  /** Alias for `name` used by some registry payloads. */
  package_name?: string | null;
  /** Package URL (purl), for example `pkg:npm/left-pad@1.3.0`. */
  purl?: string | null;
  /** Maintainer logins/names; an array or a comma/semicolon-separated string. */
  maintainers?: string | readonly string[] | null;
  /** Publisher/owner account reported by the registry. */
  publisher?: string | null;
  /** Source repository URL. */
  repository?: string | null;
  /** Alias for `repository` used by some registry payloads. */
  repository_url?: string | null;
  /** SPDX license expression. */
  license?: string | null;
  /** Alias for `license`. */
  spdx?: string | null;
  /** Alias for `license` (StackLock pin field name). */
  license_spdx?: string | null;
  /** Registry dist integrity/hash, for example `sha512-...`. */
  integrity?: string | null;
  /** Alias for `integrity`. */
  hash?: string | null;
  /** Registry name/host, for example `npm` or `pypi`. */
  registry?: string | null;
};

/** Structurally compatible with a StackLock (`toolchain.lock.json`) pin. */
export type StackLockPinIdentity = {
  id?: string | null;
  name?: string | null;
  kind?: string | null;
  pinned_version?: string | null;
  license_spdx?: string | null;
  purl?: string | null;
  maintainers?: string | readonly string[] | null;
  publisher?: string | null;
  repository?: string | null;
  integrity?: string | null;
  registry?: string | null;
};

export type TakeoverField =
  | "name"
  | "purl"
  | "maintainers"
  | "publisher"
  | "repository"
  | "license"
  | "integrity"
  | "registry";

export type TakeoverFindingCode =
  | "name-changed"
  | "purl-changed"
  | "maintainer-changed"
  | "publisher-changed"
  | "repository-changed"
  | "license-changed"
  | "integrity-changed"
  | "registry-changed"
  | "unknown";

export type TakeoverSeverity = "high" | "medium" | "low" | "unknown";

export type TakeoverFinding = {
  code: TakeoverFindingCode;
  field: TakeoverField;
  severity: TakeoverSeverity;
  /** Normalized value from the pinned/before identity, when present. */
  before: string | null;
  /** Normalized value from the observed/after identity, when present. */
  after: string | null;
  detail: string;
};

export type DependencyIdentityDiff = {
  findings: TakeoverFinding[];
  /** True only for real field changes; `unknown` findings do not count. */
  changed: boolean;
  /** Fields that could not be compared because one or both sides lacked data. */
  unknown_fields: TakeoverField[];
  note: string;
};

type Normalized = { key: string; display: string };

type FieldSpec = {
  field: TakeoverField;
  code: TakeoverFindingCode;
  severity: TakeoverSeverity;
  label: string;
  read: (identity: DependencyIdentity) => unknown;
  normalize: (value: unknown) => Normalized | null;
};

function normalizedText(value: unknown, key: (text: string) => string): Normalized | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  return { key: key(trimmed), display: trimmed };
}

function normalizeName(value: unknown): Normalized | null {
  return normalizedText(value, (text) => text.replace(/\s+/g, " ").toLowerCase());
}

function normalizePurl(value: unknown): Normalized | null {
  return normalizedText(value, (text) => text.replace(/\/+$/, "").toLowerCase());
}

function normalizeMaintainers(value: unknown): Normalized | null {
  let rawEntries: unknown[];
  if (typeof value === "string") rawEntries = value.split(/[,;]/);
  else if (Array.isArray(value)) rawEntries = value;
  else return null;

  const names: string[] = [];
  for (const entry of rawEntries) {
    if (typeof entry !== "string") return null;
    const trimmed = entry.trim().toLowerCase();
    if (trimmed) names.push(trimmed);
  }
  const unique = [...new Set(names)].sort();
  if (unique.length === 0) return null;
  return { key: unique.join("\u0000"), display: unique.join(", ") };
}

function normalizePublisher(value: unknown): Normalized | null {
  return normalizedText(value, (text) => text.toLowerCase());
}

function normalizeRepository(value: unknown): Normalized | null {
  if (typeof value !== "string") return null;
  const display = value.trim();
  if (!display) return null;
  const key = display
    .toLowerCase()
    .replace(/^git\+/, "")
    .replace(/^git:\/\//, "https://")
    .replace(/^ssh:\/\/git@/, "https://")
    .replace(/^git@([^:]+):/, "https://$1/")
    .replace(/\/+$/, "")
    .replace(/\.git$/, "")
    .replace(/\/+$/, "");
  return key ? { key, display } : null;
}

function normalizeLicense(value: unknown): Normalized | null {
  return normalizedText(value, (text) => text.replace(/\s+/g, " ").toUpperCase());
}

function normalizeIntegrity(value: unknown): Normalized | null {
  // Base64 payloads are case-sensitive; compare the trimmed value exactly.
  return normalizedText(value, (text) => text);
}

function normalizeRegistry(value: unknown): Normalized | null {
  return normalizedText(value, (text) => text.replace(/\/+$/, "").toLowerCase());
}

function firstNonBlank(...values: unknown[]): string | undefined {
  for (const value of values) {
    if (typeof value === "string" && value.trim()) return value;
  }
  return undefined;
}

const FIELD_SPECS: readonly FieldSpec[] = [
  {
    field: "name",
    code: "name-changed",
    severity: "high",
    label: "package name",
    read: (identity) => firstNonBlank(identity.name, identity.package_name),
    normalize: normalizeName,
  },
  {
    field: "purl",
    code: "purl-changed",
    severity: "high",
    label: "package purl",
    read: (identity) => identity.purl,
    normalize: normalizePurl,
  },
  {
    field: "maintainers",
    code: "maintainer-changed",
    severity: "high",
    label: "maintainers",
    read: (identity) => identity.maintainers,
    normalize: normalizeMaintainers,
  },
  {
    field: "publisher",
    code: "publisher-changed",
    severity: "high",
    label: "publisher",
    read: (identity) => identity.publisher,
    normalize: normalizePublisher,
  },
  {
    field: "repository",
    code: "repository-changed",
    severity: "medium",
    label: "repository",
    read: (identity) => firstNonBlank(identity.repository, identity.repository_url),
    normalize: normalizeRepository,
  },
  {
    field: "license",
    code: "license-changed",
    severity: "medium",
    label: "license",
    read: (identity) => firstNonBlank(identity.license, identity.spdx, identity.license_spdx),
    normalize: normalizeLicense,
  },
  {
    field: "integrity",
    code: "integrity-changed",
    severity: "high",
    label: "dist integrity",
    read: (identity) => identity.integrity ?? identity.hash,
    normalize: normalizeIntegrity,
  },
  {
    field: "registry",
    code: "registry-changed",
    severity: "high",
    label: "registry",
    read: (identity) => identity.registry,
    normalize: normalizeRegistry,
  },
];

const RISK_HINTS: Record<TakeoverField, string> = {
  name: "verify the package identity before installing",
  purl: "verify the package identity before installing",
  maintainers: "verify the publish was authorized by the recorded maintainers",
  publisher: "verify the publisher account before installing",
  repository: "verify the source repository before upgrading",
  license: "verify the license change is intentional",
  integrity: "the published artifact differs; do not install until verified",
  registry: "verify the package source registry before installing",
};

function toIdentity(value: unknown): DependencyIdentity {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as DependencyIdentity)
    : {};
}

/**
 * Compare a pinned/before dependency identity with an observed/after one.
 * Fields are compared only when both sides supply a usable value; a missing or
 * malformed value yields an `unknown` finding, never a silent pass. Pure and
 * deterministic: output order follows the fixed field list and does not depend
 * on input object key order.
 */
export function diffDependencyIdentity(
  before: DependencyIdentity | null | undefined,
  after: DependencyIdentity | null | undefined,
): DependencyIdentityDiff {
  const beforeIdentity = toIdentity(before);
  const afterIdentity = toIdentity(after);
  const findings: TakeoverFinding[] = [];
  const unknownFields: TakeoverField[] = [];

  for (const spec of FIELD_SPECS) {
    const beforeValue = spec.normalize(spec.read(beforeIdentity));
    const afterValue = spec.normalize(spec.read(afterIdentity));
    if (beforeValue === null || afterValue === null) {
      const missing =
        beforeValue === null && afterValue === null
          ? "both sides are"
          : beforeValue === null
            ? "the pinned/before side is"
            : "the observed/after side is";
      findings.push({
        code: "unknown",
        field: spec.field,
        severity: "unknown",
        before: beforeValue?.display ?? null,
        after: afterValue?.display ?? null,
        detail: `cannot compare ${spec.label}: ${missing} missing; unknown is not proof of safety`,
      });
      unknownFields.push(spec.field);
      continue;
    }
    if (beforeValue.key === afterValue.key) continue;
    findings.push({
      code: spec.code,
      field: spec.field,
      severity: spec.severity,
      before: beforeValue.display,
      after: afterValue.display,
      detail: `${spec.label} changed from "${beforeValue.display}" to "${afterValue.display}"; ${RISK_HINTS[spec.field]}.`,
    });
  }

  const changedCodes = findings.filter((f) => f.code !== "unknown").map((f) => f.code);
  const changed = changedCodes.length > 0;
  let note: string;
  if (changed) {
    note = `Dependency identity changed (${[...new Set(changedCodes)].join(", ")}); review the pinned-vs-observed difference before installing.${unknownFields.length > 0 ? " Unknown fields remain unknown, not safe." : ""}`;
  } else if (unknownFields.length > 0) {
    note = `No dependency identity change detected, but ${unknownFields.length} field${unknownFields.length === 1 ? " is" : "s are"} unknown; unknown is not proof of safety.`;
  } else {
    note =
      "No dependency identity change detected across compared fields; this is evidence from supplied data only, not a security audit.";
  }

  return { findings, changed, unknown_fields: unknownFields, note };
}

/** True when the diff (or a findings list) contains at least one real identity change. */
export function hasTakeoverSignals(diff: DependencyIdentityDiff): boolean;
export function hasTakeoverSignals(findings: readonly TakeoverFinding[]): boolean;
export function hasTakeoverSignals(
  input: DependencyIdentityDiff | readonly TakeoverFinding[] | null | undefined,
): boolean {
  if (!input) return false;
  const findings: readonly TakeoverFinding[] = Array.isArray(input)
    ? (input as readonly TakeoverFinding[])
    : (input as DependencyIdentityDiff).findings;
  if (!Array.isArray(findings)) return false;
  return findings.some((finding) => finding.code !== "unknown");
}

/**
 * Compare a StackLock pin with an observed/resolved dependency. The pin's
 * `license_spdx` maps to the identity `license` field; `null`/absent values on
 * either side surface as `unknown`. Audit integration (`checkLockDrift` in
 * audit.ts) is intentionally not wired here: this helper takes plain data.
 */
export function diffStackLockPin(
  pin: StackLockPinIdentity | null | undefined,
  observed: DependencyIdentity | null | undefined,
): DependencyIdentityDiff {
  const pinIdentity: DependencyIdentity = {
    name: pin?.name,
    purl: pin?.purl,
    maintainers: pin?.maintainers,
    publisher: pin?.publisher,
    repository: pin?.repository,
    license: pin?.license_spdx,
    integrity: pin?.integrity,
    registry: pin?.registry,
  };
  return diffDependencyIdentity(pinIdentity, observed);
}
