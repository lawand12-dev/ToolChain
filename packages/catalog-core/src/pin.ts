/**
 * Deterministic version pinning and never-use screening over catalog facts.
 *
 * `pinFor` resolves one record and emits a manifest snippet for its catalog
 * pin, gated by the dependency firewall and (optionally) a compatibility
 * check against another record. `neverUseFor` lists records in a pool whose
 * catalog facts block adoption (deprecated status, EOL majors, critical
 * advisories). Unknown always means the catalog cannot vouch — never safe.
 */
import { satisfiesVersionRange } from "@toolchain-run/catalog-schema/semver";
import { recordEdges } from "./edges.js";
import {
  type DependencyCheck,
  evaluateDependencyProposals,
  type LicensePolicy,
} from "./firewall.js";
import { containsQueryTerm, tokenizeQuery } from "./tokenize.js";
import type { CatalogRecord } from "./types.js";
import { extractMajorVersion } from "./version.js";

export type PinRangeStyle = "exact" | "catalog";

export type PinForOptions = {
  id?: string;
  name?: string;
  licensePolicy?: LicensePolicy;
  compatibleWith?: string;
  maxCvssBlock?: number;
  desiredVersion?: string;
  rangeStyle?: PinRangeStyle;
};

export type PinResult = {
  id: string | null;
  name: string | null;
  pinned_version: string | null;
  /**
   * Catalog pin to move to when `desiredVersion` is bad/untracked (EOL,
   * untracked-major, or unverified). Null when already at the pin, when no
   * desired version was given, or when the pin itself is unknown.
   */
  upgrade_from: string | null;
  status: "pass" | "block" | "unknown";
  reason_codes: string[];
  manifest_snippet: string | null;
  snippet_format: string | null;
  license_spdx: string | null;
  firewall: DependencyCheck | null;
  evidence_ids: string[];
  unknowns: string[];
  note: string;
};

export type NeverUseForOptions = {
  stackIds?: string[];
  category?: string;
  subcategory?: string;
  query?: string;
  limit?: number;
};

export type NeverUseItem = {
  id: string;
  name: string;
  kind: string;
  reason_codes: string[];
  latest_stable: string | null;
  license_spdx: string | null;
  evidence_ids: string[];
};

export type NeverUseResult = {
  items: NeverUseItem[];
  total: number;
};

const POSITIVE_COMPAT_RELATIONS = new Set([
  "works_with",
  "integrates_with",
  "requires",
  "alternative_to",
]);

// Mirrors the firewall BLOCK sets in firewall.ts.
const BLOCK_LIFECYCLE = new Set(["deprecated", "unavailable", "disputed", "deleted"]);
const BLOCK_SOFTWARE_STATUS = new Set(["deprecated", "archived", "discontinued"]);

/** True when a version field carries explanatory prose instead of a machine pin. */
export function isProseVersionString(value: string): boolean {
  return /[\s;()]/.test(value.trim());
}

/** Prefer a machine-parseable pin over prose recommendations (e.g. "8.x (new apps); 7.x"). */
export function resolveMachinePin(record: CatalogRecord): string | null {
  const rec = record.versions?.recommended_version?.trim() || null;
  const latest = record.versions?.latest_stable?.trim() || null;
  if (rec && !isProseVersionString(rec)) return rec;
  if (latest && !isProseVersionString(latest)) return latest;
  return rec || latest;
}

function pinnedVersionOf(record: CatalogRecord): string | null {
  return resolveMachinePin(record);
}

function specString(record: CatalogRecord, key: string): string | null {
  const value = record.spec?.[key];
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function installCommandOf(record: CatalogRecord): string | null {
  const direct = specString(record, "install_command");
  if (direct) return direct;
  const methods = record.spec?.["install_methods"];
  if (Array.isArray(methods) && typeof methods[0] === "string" && methods[0].trim()) {
    return methods[0].trim();
  }
  return null;
}

function nextMajorVersion(pin: string): string | null {
  const major = extractMajorVersion(pin) ?? pin.match(/\d+/)?.[0] ?? null;
  if (!major) return null;
  const first = major.split(".")[0];
  const n = Number.parseInt(first ?? "", 10);
  return Number.isNaN(n) ? null : String(n + 1);
}

type Snippet = { snippet: string; format: string };

function buildSnippet(
  record: CatalogRecord,
  pin: string,
  rangeStyle: PinRangeStyle,
): Snippet | null {
  const ext = record.external_ids;
  const specEco = specString(record, "package_ecosystem")?.toLowerCase() ?? null;
  const specName = specString(record, "package_name");
  const specCrate =
    specString(record, "crates_crate") ?? specString(record, "crate_name") ?? specName;

  const npmName =
    ext?.npm_package ??
    (specEco === "npm" ? specName : null) ??
    (specEco === "npm" ? record.name : null);
  if (ext?.npm_package || (specEco === "npm" && specName)) {
    const value = rangeStyle === "catalog" ? `^${pin}` : pin;
    return {
      snippet: JSON.stringify({ [npmName as string]: value }, null, 2),
      format: "package.json",
    };
  }

  const pypiName = ext?.pypi_package ?? (specEco === "pypi" ? specName : null);
  if (pypiName) {
    if (rangeStyle === "catalog") {
      const next = nextMajorVersion(pin);
      if (next) return { snippet: `${pypiName}>=${pin},<${next}`, format: "requirements.txt" };
    }
    return { snippet: `${pypiName}==${pin}`, format: "requirements.txt" };
  }

  const crateName =
    ext?.crates_crate ??
    (specEco && /crate|cargo/.test(specEco) ? specCrate : null) ??
    (specEco && /crate|cargo/.test(specEco) ? specName : null);
  if (crateName) {
    return { snippet: `${crateName} = "=${pin}"`, format: "Cargo.toml" };
  }

  const install = installCommandOf(record);
  if (install) return { snippet: install, format: "install_command" };
  return null;
}

/**
 * Pair compatibility verdict mirroring the MCP `check_compatibility` logic:
 * an applicable `incompatible_with` edge or a violated positive range blocks,
 * an applicable positive edge passes, anything else (no edge, non-verdict
 * relation, version range that does not apply) is unknown (`null`).
 */
function compatVerdictFor(
  records: CatalogRecord[],
  record: CatalogRecord,
  otherId: string,
  recordVersion: string | null,
): boolean | null {
  const other = records.find((r) => r.id === otherId);
  if (!other) return null;
  const otherVersion = pinnedVersionOf(other);
  const directed = [
    ...recordEdges(record)
      .filter((e) => e.target_id === other.id)
      .map((e) => ({ edge: e, sourceVersion: recordVersion, targetVersion: otherVersion })),
    ...recordEdges(other)
      .filter((e) => e.target_id === record.id)
      .map((e) => ({ edge: e, sourceVersion: otherVersion, targetVersion: recordVersion })),
  ];
  const evaluated = directed.map(({ edge, sourceVersion, targetVersion }) => {
    const sourceRange = edge.source_version_range ?? edge.version_constraint ?? null;
    const targetRange = edge.target_version_range ?? null;
    const violated =
      (sourceRange ? satisfiesVersionRange(sourceVersion, sourceRange) : "satisfied") ===
        "violated" ||
      (targetRange ? satisfiesVersionRange(targetVersion, targetRange) : "satisfied") ===
        "violated";
    return { relation: edge.relation, violated };
  });
  const applicable = evaluated.filter((e) => !e.violated);
  if (applicable.some((e) => e.relation === "incompatible_with")) return false;
  if (applicable.some((e) => POSITIVE_COMPAT_RELATIONS.has(e.relation))) return true;
  if (evaluated.some((e) => e.violated && POSITIVE_COMPAT_RELATIONS.has(e.relation))) {
    return false;
  }
  return null;
}

function dedup(values: string[]): string[] {
  return [...new Set(values)];
}

/**
 * Resolve one catalog record and emit its deterministic pin snippet.
 * Resolution reuses the firewall resolver (exact id, then case-insensitive
 * name/alias/id-suffix/npm/PyPI matching). When `desiredVersion` is given it
 * is the version the firewall verdicts; the emitted pin stays the catalog
 * recommended/latest version.
 */
export function pinFor(records: CatalogRecord[], opts: PinForOptions = {}): PinResult {
  const proposalName = opts.name?.trim() ? opts.name.trim() : (opts.id?.trim() ?? "");
  const [firewall] =
    evaluateDependencyProposals(
      records,
      [
        {
          name: proposalName,
          id: opts.id?.trim() ? opts.id.trim() : null,
          version: opts.desiredVersion?.trim() ? opts.desiredVersion.trim() : null,
        },
      ],
      { licensePolicy: opts.licensePolicy, maxCvssBlock: opts.maxCvssBlock },
    ) ?? [];
  const check: DependencyCheck | null = firewall ?? null;

  const record = check?.record_id ? (records.find((r) => r.id === check.record_id) ?? null) : null;
  if (!record) {
    return {
      id: null,
      name: proposalName ? proposalName : null,
      pinned_version: null,
      upgrade_from: null,
      status: "unknown",
      reason_codes: check ? [...check.reason_codes] : ["not-in-catalog"],
      manifest_snippet: null,
      snippet_format: null,
      license_spdx: null,
      firewall: check,
      evidence_ids: [],
      unknowns: [],
      note: check?.note ?? `${proposalName} is not in catalog; unknown does not mean safe.`,
    };
  }

  const pinned = pinnedVersionOf(record);
  const rangeStyle: PinRangeStyle = opts.rangeStyle ?? "exact";
  const built = pinned ? buildSnippet(record, pinned, rangeStyle) : null;

  const compatVersion = opts.desiredVersion?.trim() ? opts.desiredVersion.trim() : pinned;
  const compat = opts.compatibleWith?.trim()
    ? compatVerdictFor(records, record, opts.compatibleWith.trim(), compatVersion)
    : null;
  const firewallBlock = check?.verdict === "block";
  const compatBlock = compat === false;
  const compatUnknown = Boolean(opts.compatibleWith?.trim()) && compat === null;

  const status: PinResult["status"] =
    firewallBlock || compatBlock
      ? "block"
      : !pinned || compatUnknown || check?.verdict === "unknown"
        ? "unknown"
        : "pass";

  const reasonCodes = dedup([
    ...(check?.reason_codes ?? []),
    ...(pinned ? [] : ["version-unknown"]),
    ...(pinned && !built ? ["ecosystem-unknown"] : []),
    ...(compatBlock ? ["incompatible"] : []),
    ...(compatUnknown ? ["compat-unknown"] : []),
  ]);

  const desired = opts.desiredVersion?.trim() ? opts.desiredVersion.trim() : null;
  const desiredProblem =
    desired !== null &&
    reasonCodes.some((code) =>
      ["eol-version", "version-untracked-major", "version-unverified"].includes(code),
    );
  const upgrade_from = pinned && desiredProblem && desired !== pinned ? pinned : null;

  let note: string;
  if (!pinned) {
    const links = [
      record.links?.official_site ? `official site: ${record.links.official_site}` : null,
      record.links?.documentation ? `documentation: ${record.links.documentation}` : null,
    ].filter(Boolean);
    note = `${record.name} pinned version unknown in catalog; verify at official links before adopting${links.length > 0 ? ` (${links.join("; ")})` : ""}.`;
  } else if (built?.format === "install_command") {
    note = `${record.name}@${pinned} pin from catalog; snippet is the recorded install command — review before running.`;
  } else if (status === "block") {
    note =
      compatBlock && !firewallBlock
        ? `${record.name}@${pinned} blocked: incompatible with ${opts.compatibleWith}.`
        : (check?.note ?? `${record.name}@${pinned} blocked by firewall.`);
  } else if (status === "unknown" && compatUnknown) {
    note = `${record.name}@${pinned} pin from catalog; compatibility with ${opts.compatibleWith} is unknown (no applicable catalog edge).`;
  } else {
    note = `${record.name}@${pinned} pin from catalog; still review before installing.`;
  }

  return {
    id: record.id,
    name: record.name,
    pinned_version: pinned,
    upgrade_from,
    status,
    reason_codes: reasonCodes,
    manifest_snippet: built?.snippet ?? null,
    snippet_format: built?.format ?? null,
    license_spdx: record.license?.spdx ?? check?.license_spdx ?? null,
    firewall: check,
    evidence_ids: (record.evidence ?? []).map((e) => e.id),
    unknowns: dedup([...(record.unknowns ?? []), ...(record.profile?.unknowns ?? [])]),
    note,
  };
}

function categoriesOf(record: CatalogRecord): Set<string> {
  // Mirror filter.ts: `category` matches primary_category; the legacy
  // `categories` list is only a fallback for records without one.
  if (record.primary_category) return new Set([record.primary_category.toLowerCase()]);
  return new Set((record.categories ?? []).map((c) => c.toLowerCase()));
}

function neverUseReasonCodes(record: CatalogRecord): string[] {
  const reasons: string[] = [];
  const lifecycle = record.lifecycle?.status;
  const software = record.software_status?.state;
  if (
    (lifecycle && BLOCK_LIFECYCLE.has(lifecycle)) ||
    (software && BLOCK_SOFTWARE_STATUS.has(software))
  ) {
    reasons.push("deprecated-record");
  }

  const tracked = record.versions?.tracked_majors ?? [];
  const pinned = pinnedVersionOf(record);
  const latestMajor = extractMajorVersion(record.versions?.latest_stable);
  const pinnedMajor = extractMajorVersion(pinned);
  const isEolMajor = (major: string | null) =>
    major !== null && tracked.some((m) => m.major === major && m.status === "eol");
  if (
    (tracked.length > 0 && tracked.every((m) => m.status === "eol")) ||
    isEolMajor(latestMajor) ||
    isEolMajor(pinnedMajor)
  ) {
    reasons.push("eol-version");
  }

  const scores = (record.security?.advisories ?? [])
    .map((a) => a.cvss_score)
    .filter((s): s is number => typeof s === "number");
  if (scores.length > 0 && Math.max(...scores) >= 9) {
    reasons.push("known-vulnerable");
  }
  return reasons;
}

const GENERIC_NEVER_USE_TERMS = new Set([
  "framework",
  "frameworks",
  "library",
  "libraries",
  "tool",
  "tools",
  "platform",
  "platforms",
  "service",
  "services",
  "package",
  "packages",
  "sdk",
  "api",
  "app",
  "system",
  "software",
  "web",
  "open",
  "source",
  "modern",
  "best",
]);

function queryIdentityHaystack(record: CatalogRecord): string {
  return [
    record.id,
    record.name,
    record.primary_category ?? "",
    record.subcategory ?? "",
    ...(record.categories ?? []),
    ...(record.tags ?? []),
    ...(record.aliases ?? []),
  ]
    .join(" ")
    .toLowerCase();
}

function queryHaystack(record: CatalogRecord): string {
  return [queryIdentityHaystack(record), record.kind, record.summary].join(" ").toLowerCase();
}

/**
 * Records a caller should not adopt, restricted to a candidate pool derived
 * from `stackIds` (same category/subcategory), explicit category/subcategory
 * filters, and/or a token query. Only records with a blocking catalog fact
 * (deprecated-ish status, EOL major posture, CVSS >= 9 advisory) are returned.
 * Query matches require specific (non-generic) tokens when present and rank
 * by token relevance before alphabetical tie-breaking; `total` counts matches
 * before the limit cap.
 */
export function neverUseFor(
  records: CatalogRecord[],
  opts: NeverUseForOptions = {},
): NeverUseResult {
  let pool = records;

  if (opts.stackIds?.length) {
    const byId = new Map(records.map((r) => [r.id, r]));
    const stackCats = new Set<string>();
    const stackSubs = new Set<string>();
    for (const raw of opts.stackIds) {
      const rec = byId.get(raw) ?? records.find((r) => r.id.toLowerCase() === raw.toLowerCase());
      if (!rec) continue;
      for (const c of categoriesOf(rec)) stackCats.add(c);
      if (rec.subcategory) stackSubs.add(rec.subcategory.toLowerCase());
    }
    if (stackCats.size > 0 || stackSubs.size > 0) {
      pool = pool.filter(
        (r) =>
          [...categoriesOf(r)].some((c) => stackCats.has(c)) ||
          (r.subcategory ? stackSubs.has(r.subcategory.toLowerCase()) : false),
      );
    }
  }
  if (opts.category?.trim()) {
    const wanted = opts.category.trim().toLowerCase();
    pool = pool.filter((r) => categoriesOf(r).has(wanted));
  }
  if (opts.subcategory?.trim()) {
    const wanted = opts.subcategory.trim().toLowerCase();
    pool = pool.filter((r) => r.subcategory?.toLowerCase() === wanted);
  }

  const queryTokens = opts.query?.trim() ? tokenizeQuery(opts.query) : [];
  const specificTokens = queryTokens.filter((t) => !GENERIC_NEVER_USE_TERMS.has(t));
  const scoreById = new Map<string, number>();

  if (queryTokens.length > 0) {
    const scored: { record: CatalogRecord; score: number }[] = [];
    for (const record of pool) {
      const hay = queryHaystack(record);
      const idHay = queryIdentityHaystack(record);
      const specificHits = specificTokens.filter((t) => containsQueryTerm(hay, t)).length;
      if (specificTokens.length > 0 && specificHits === 0) continue;
      const totalHits = queryTokens.filter((t) => containsQueryTerm(hay, t)).length;
      if (specificTokens.length === 0 && totalHits < queryTokens.length) continue;
      const identityHits = (specificTokens.length > 0 ? specificTokens : queryTokens).filter((t) =>
        containsQueryTerm(idHay, t),
      ).length;
      const fullBonus = totalHits === queryTokens.length ? 200 : 0;
      const score = fullBonus + specificHits * 100 + totalHits * 20 + identityHits * 30;
      scored.push({ record, score });
      scoreById.set(record.id, score);
    }
    pool = scored.map((entry) => entry.record);
  }

  const items: NeverUseItem[] = [];
  for (const record of pool) {
    const reasonCodes = neverUseReasonCodes(record);
    if (reasonCodes.length === 0) continue;
    items.push({
      id: record.id,
      name: record.name,
      kind: record.kind,
      reason_codes: reasonCodes,
      latest_stable: record.versions?.latest_stable ?? null,
      license_spdx: record.license?.spdx ?? null,
      evidence_ids: (record.evidence ?? []).map((e) => e.id),
    });
  }
  items.sort((a, b) => {
    if (queryTokens.length > 0) {
      const diff = (scoreById.get(b.id) ?? 0) - (scoreById.get(a.id) ?? 0);
      if (diff !== 0) return diff;
    }
    return a.name.localeCompare(b.name) || a.id.localeCompare(b.id);
  });

  const limit = Math.max(0, Math.min(50, Math.trunc(opts.limit ?? 10)));
  return { items: items.slice(0, limit), total: items.length };
}
