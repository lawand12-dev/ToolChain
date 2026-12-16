/**
 * Dependency firewall: deterministic verdicts for proposed dependencies
 * against catalog facts (license, advisories, lifecycle, tracked majors).
 *
 * "unknown" means the catalog cannot vouch for the proposal; it is NOT safe.
 * A "pass" only means no catalog fact blocked it — review before installing.
 */
import { classifyMcpPrivilegeRing } from "./decision-intel.js";
import { matchesEcosystem } from "./ecosystems.js";
import type { RepoPolicy } from "./policy.js";
import type { CatalogRecord } from "./types.js";
import { extractMajorVersion } from "./version.js";

export type LicensePolicy = "permissive-only" | "no-copyleft" | "any";

export type DependencyProposal = {
  name: string;
  id?: string | null;
  version?: string | null;
  kind?: string | null;
  /** Registry the package would be fetched from, when known. */
  registry?: string | null;
  /** Whether the package runs install/postinstall scripts, when known. */
  install_scripts?: boolean;
  /** Package age in days at publish time, when known. */
  age_days?: number;
  /**
   * ISO 8601 publish date/time from the registry, when known (for example
   * `"2026-12-01"` or `"2026-12-01T09:30:00Z"`). Only the date part is used.
   * Missing or invalid data is unknown, never proof of safety.
   */
  published_at?: string | null;
};

export type EvaluateDependencyProposalsOptions = {
  licensePolicy?: LicensePolicy;
  maxCvssBlock?: number;
  /** Repo policy pack; explicit licensePolicy/maxCvssBlock override it. */
  policy?: RepoPolicy;
  /**
   * Clock used to compute release-cooldown age; defaults to the current time.
   * An invalid value falls back to the current time, never throws.
   */
  now?: string | Date;
};

export type FirewallVerdict = "pass" | "block" | "unknown";

export type DependencyCheck = {
  input: DependencyProposal;
  verdict: FirewallVerdict;
  reason_codes: string[];
  record_id: string | null;
  resolved_name: string | null;
  pinned_version: string | null;
  license_spdx: string | null;
  max_cvss: number | null;
  advisories: { id: string; severity: string; cvss_score: number | null }[] | null;
  advisories_checked_at: string | null;
  eol_majors: string[];
  lifecycle_status: string | null;
  maintenance_risk: "low" | "medium" | "high" | "unknown";
  vetting: Record<string, unknown> | null;
  note: string;
};

export type PreflightReceiptEntry = {
  name: string;
  record_id: string | null;
  reason_codes: string[];
};

export type PreflightReceipt = {
  catalog_version: string | null;
  generated_at: string;
  ok: boolean;
  counts: { pass: number; block: number; unknown: number };
  blocking: PreflightReceiptEntry[];
  warnings: PreflightReceiptEntry[];
  note: string;
};

const PERMISSIVE_SPDX = new Set([
  "MIT",
  "MIT-0",
  "BSD-1-CLAUSE",
  "BSD-2-CLAUSE",
  "BSD-3-CLAUSE",
  "APACHE-2.0",
  "ISC",
  "0BSD",
  "UNLICENSE",
  "CC0-1.0",
]);

const BLOCK_LIFECYCLE = new Set(["deprecated", "unavailable", "disputed", "deleted"]);
const BLOCK_SOFTWARE_STATUS = new Set(["deprecated", "archived", "discontinued"]);
const HIGH_RISK_STATUS = new Set([
  "archived",
  "discontinued",
  "deprecated",
  "unavailable",
  "deleted",
]);

const DAY_MS = 24 * 60 * 60 * 1000;

function parseTime(value: string | Date | null | undefined): number | null {
  if (!value) return null;
  if (value instanceof Date) {
    const time = value.getTime();
    return Number.isNaN(time) ? null : time;
  }
  if (typeof value !== "string") return null;
  const time = Date.parse(`${value.slice(0, 10)}T00:00:00Z`);
  return Number.isNaN(time) ? null : time;
}

/**
 * Parse a registry publish date (ISO 8601 date or date-time) to UTC midnight.
 * Returns null for missing, non-string, malformed, or impossible dates
 * (for example `2026-02-31`); never throws.
 */
function publishedAtTime(value: string | null | undefined): number | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (trimmed.length < 10) return null;
  const datePart = trimmed.slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(datePart)) return null;
  const time = Date.parse(`${datePart}T00:00:00Z`);
  if (Number.isNaN(time)) return null;
  return new Date(time).toISOString().slice(0, 10) === datePart ? time : null;
}

/** Actionable detail for a fresh-release policy block. */
function freshReleaseDetail(proposal: DependencyProposal, policy?: RepoPolicy): string {
  const cooldown = policy?.release_cooldown_days ?? 0;
  return `release published ${proposal.published_at} is younger than the ${cooldown}-day release cooldown; wait for the cooldown or verify the release before installing`;
}

function deprecatedStatusLabel(record: CatalogRecord): string | null {
  const lifecycle = record.lifecycle?.status;
  if (lifecycle && BLOCK_LIFECYCLE.has(lifecycle)) return lifecycle;
  const software = record.software_status?.state;
  if (software && BLOCK_SOFTWARE_STATUS.has(software)) return software;
  return null;
}

/**
 * Maintenance risk from lifecycle + verification facts only.
 * High: record is deprecated/archived/discontinued/unavailable/deleted.
 * Medium: verification is stale (older than its review interval, default
 * 90 days) or not "verified". Unknown: no verification object at all.
 */
export function maintenanceRiskFor(
  record: CatalogRecord,
  nowDate?: string | Date,
): "low" | "medium" | "high" | "unknown" {
  const lifecycle = record.lifecycle?.status ?? "";
  const software = record.software_status?.state ?? "";
  if (HIGH_RISK_STATUS.has(lifecycle) || HIGH_RISK_STATUS.has(software)) return "high";

  const verification = record.verification;
  if (!verification) return "unknown";

  const interval = verification.review_interval_days ?? 90;
  const lastTime = parseTime(verification.last_verified_at);
  const nowTime = parseTime(nowDate ?? new Date());
  if (lastTime !== null && nowTime !== null) {
    const ageDays = (nowTime - lastTime) / DAY_MS;
    if (ageDays > interval) return "medium";
  }
  if (verification.status !== "verified") return "medium";
  return "low";
}

function normKey(value: string | undefined | null): string {
  return (value ?? "").trim().toLowerCase();
}

function idSuffix(id: string): string {
  const idx = id.indexOf(":");
  return idx >= 0 ? id.slice(idx + 1) : id;
}

/** Case-insensitive match keys for a record (name, aliases, id suffix, external ids). */
function matchKeys(record: CatalogRecord): Set<string> {
  const keys = new Set<string>();
  const add = (value: string | undefined | null) => {
    const key = normKey(value);
    if (key) keys.add(key);
  };
  add(record.name);
  for (const alias of record.aliases ?? []) add(alias);
  add(record.id);
  add(idSuffix(record.id));
  add(record.external_ids?.github_repo);
  const context7 = record.external_ids?.context7_id;
  if (context7) {
    add(context7);
    add(context7.trim().replace(/^\//, ""));
  }
  add(record.external_ids?.npm_package);
  add(record.external_ids?.pypi_package);
  add(record.external_ids?.crates_crate);
  return keys;
}

type Resolution =
  | { kind: "resolved"; record: CatalogRecord }
  | { kind: "ambiguous" }
  | { kind: "not-found" };

type ProposalIndex = {
  /** Exact id lookup; first record with a given id wins (records.find semantics). */
  byId: Map<string, CatalogRecord>;
  /**
   * Match key -> distinct records (keyed by record id, first record with that
   * id wins) carrying the record's position, so merging the key/stripped
   * lookups preserves the original scan order.
   */
  byMatchKey: Map<string, Map<string, { record: CatalogRecord; position: number }>>;
};

/** Build proposal lookups once per evaluateDependencyProposals call. */
function buildProposalIndex(records: CatalogRecord[]): ProposalIndex {
  const byId = new Map<string, CatalogRecord>();
  const byMatchKey: ProposalIndex["byMatchKey"] = new Map();
  records.forEach((record, position) => {
    if (!byId.has(record.id)) byId.set(record.id, record);
    for (const key of matchKeys(record)) {
      let distinct = byMatchKey.get(key);
      if (!distinct) {
        distinct = new Map();
        byMatchKey.set(key, distinct);
      }
      if (!distinct.has(record.id)) distinct.set(record.id, { record, position });
    }
  });
  return { byId, byMatchKey };
}

function resolveProposal(index: ProposalIndex, proposal: DependencyProposal): Resolution {
  if (proposal.id) {
    const byId = index.byId.get(proposal.id);
    if (byId) return { kind: "resolved", record: byId };
  }
  const key = normKey(proposal.name);
  if (!key) return { kind: "not-found" };
  const stripped = key.replace(/^\//, "");
  const distinct = new Map<string, { record: CatalogRecord; position: number }>();
  for (const lookupKey of key === stripped ? [key] : [key, stripped]) {
    const hits = index.byMatchKey.get(lookupKey);
    if (!hits) continue;
    for (const [id, hit] of hits) {
      const existing = distinct.get(id);
      if (!existing || hit.position < existing.position) distinct.set(id, hit);
    }
  }
  if (distinct.size === 0) return { kind: "not-found" };
  if (distinct.size > 1) return { kind: "ambiguous" };
  const only = [...distinct.values()][0];
  return only ? { kind: "resolved", record: only.record } : { kind: "not-found" };
}

function spdxTokens(spdx: string): string[] {
  return spdx
    .toUpperCase()
    .split(/[^A-Z0-9.-]+/)
    .filter((t) => t !== "" && t !== "OR" && t !== "AND" && t !== "WITH");
}

function isPermissiveSpdx(spdx: string): boolean {
  const tokens = spdxTokens(spdx);
  return tokens.length > 0 && tokens.every((t) => PERMISSIVE_SPDX.has(t));
}

function isCopyleftSpdx(spdx: string): boolean {
  const up = spdx.toUpperCase();
  return up.includes("AGPL") || up.includes("GPL") || up.includes("SSPL");
}

function summarizeAdvisories(
  record: CatalogRecord,
): Pick<DependencyCheck, "advisories" | "max_cvss" | "advisories_checked_at"> {
  const checkedAt = record.security?.advisories_checked_at ?? null;
  const raw = record.security?.advisories;
  const advisories = Array.isArray(raw) ? raw : [];
  if (advisories.length === 0) {
    if (checkedAt) return { advisories: [], max_cvss: 0, advisories_checked_at: checkedAt };
    return { advisories: null, max_cvss: null, advisories_checked_at: null };
  }
  const scores = advisories
    .map((a) => a.cvss_score)
    .filter((s): s is number => typeof s === "number");
  const sorted = [...advisories]
    .sort((a, b) => {
      const av = a.cvss_score ?? -Infinity;
      const bv = b.cvss_score ?? -Infinity;
      if (bv !== av) return bv - av;
      return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
    })
    .slice(0, 5)
    .map((a) => ({
      id: a.id,
      severity: a.severity ?? "unknown",
      cvss_score: a.cvss_score ?? null,
    }));
  return {
    advisories: sorted,
    max_cvss: scores.length > 0 ? Math.max(...scores) : null,
    advisories_checked_at: checkedAt,
  };
}

/** Vetting facts for mcp_server/agent_skill/ai_model records; shared with vet-mcp.ts. */
export function buildVetting(record: CatalogRecord): Record<string, unknown> | null {
  if (record.kind !== "mcp_server" && record.kind !== "agent_skill" && record.kind !== "ai_model") {
    return null;
  }
  const vetting: Record<string, unknown> = {};
  const put = (key: string, value: unknown) => {
    if (value !== undefined) vetting[key] = value;
  };
  put("execution_model", record.security?.execution_model);
  put("permissions_required", record.security?.permissions_required);
  put("read_only", record.spec?.["read_only"]);
  put("transports", record.spec?.["transports"]);
  put("auth_methods", record.spec?.["auth_methods"]);
  put("blast_radius", record.spec?.["blast_radius"]);
  if (record.kind === "mcp_server") {
    put("privilege_ring", classifyMcpPrivilegeRing(record));
  }
  put("has_executable_scripts", record.spec?.["has_executable_scripts"]);
  put("context_window_tokens", record.spec?.["context_window_tokens"]);
  put("tool_calling", record.spec?.["tool_calling"]);
  put("weights_availability", record.spec?.["weights_availability"]);
  put("verification_status", record.verification?.status);
  put("last_verified_at", record.verification?.last_verified_at);
  return vetting;
}

/**
 * Proposal-only repo-policy codes (registry allowlist, install scripts,
 * package age). These apply even when no catalog record resolves; the
 * category check needs a record and lives in `checkResolved`.
 */
function proposalPolicyCodes(
  proposal: DependencyProposal,
  policy: RepoPolicy | undefined,
  nowTime: number,
): { blockCodes: string[]; unknownCodes: string[] } {
  const blockCodes: string[] = [];
  const unknownCodes: string[] = [];
  if (!policy) return { blockCodes, unknownCodes };

  const allowedRegistries = policy.allowed_registries ?? [];
  if (allowedRegistries.length > 0) {
    const registry = proposal.registry?.trim() ? proposal.registry.trim().toLowerCase() : null;
    if (registry) {
      const allowed = new Set(allowedRegistries.map((r) => r.trim().toLowerCase()));
      if (!allowed.has(registry)) blockCodes.push("policy-registry");
    } else {
      unknownCodes.push("policy-registry-unknown");
    }
  }

  if (proposal.install_scripts && policy.install_scripts === "block") {
    blockCodes.push("policy-install-scripts");
  } else if (proposal.install_scripts && policy.install_scripts === "warn") {
    unknownCodes.push("policy-install-scripts");
  }

  if (policy.min_package_age_days !== undefined) {
    if (typeof proposal.age_days === "number" && Number.isFinite(proposal.age_days)) {
      if (proposal.age_days < policy.min_package_age_days) {
        unknownCodes.push("policy-package-age");
      }
    } else {
      // Missing age under a min-age policy is unknown, not safe.
      unknownCodes.push("policy-package-age");
    }
  }

  const cooldown = policy.release_cooldown_days ?? 0;
  if (Number.isFinite(cooldown) && cooldown > 0) {
    const publishedTime = publishedAtTime(proposal.published_at);
    if (publishedTime === null) {
      // Missing or invalid publish date is unknown, not safe.
      unknownCodes.push("fresh-release-unknown");
    } else if ((nowTime - publishedTime) / DAY_MS < cooldown) {
      blockCodes.push("fresh-release");
    }
  }

  const blockedNames = new Set((policy.blocklist ?? []).map((b) => b.trim().toLowerCase()));
  if (
    blockedNames.size > 0 &&
    (blockedNames.has(normKey(proposal.name)) ||
      (proposal.id ? blockedNames.has(normKey(proposal.id)) : false))
  ) {
    blockCodes.push("policy-blocklist");
  }

  return { blockCodes, unknownCodes };
}

function unresolvedCheck(
  proposal: DependencyProposal,
  reason: "not-in-catalog" | "ambiguous-name",
  policy: RepoPolicy | undefined,
  nowTime: number,
): DependencyCheck {
  const { blockCodes, unknownCodes } = proposalPolicyCodes(proposal, policy, nowTime);
  if (blockCodes.length > 0) {
    const freshDetail = blockCodes.includes("fresh-release")
      ? ` ${freshReleaseDetail(proposal, policy)}.`
      : "";
    return {
      input: proposal,
      verdict: "block",
      reason_codes: blockCodes,
      record_id: null,
      resolved_name: null,
      pinned_version: null,
      license_spdx: null,
      max_cvss: null,
      advisories: null,
      advisories_checked_at: null,
      eol_majors: [],
      lifecycle_status: null,
      maintenance_risk: "unknown",
      vetting: null,
      note: `${proposal.name} blocked by repo policy (${blockCodes.join(", ")}).${freshDetail}`,
    };
  }
  const note =
    reason === "ambiguous-name"
      ? `${proposal.name} matches multiple catalog records; specify an exact id to resolve.`
      : `${proposal.name} is not in catalog; unknown does not mean safe.`;
  const freshGap = unknownCodes.includes("fresh-release-unknown")
    ? " Release date is missing or invalid; the release cooldown cannot be verified (unknown is not proof of safety)."
    : "";
  return {
    input: proposal,
    verdict: "unknown",
    reason_codes: [reason, ...unknownCodes],
    record_id: null,
    resolved_name: null,
    pinned_version: null,
    license_spdx: null,
    max_cvss: null,
    advisories: null,
    advisories_checked_at: null,
    eol_majors: [],
    lifecycle_status: null,
    maintenance_risk: "unknown",
    vetting: null,
    note: `${note}${freshGap}`,
  };
}

function checkResolved(
  record: CatalogRecord,
  proposal: DependencyProposal,
  licensePolicy: LicensePolicy,
  maxCvssBlock: number,
  policy: RepoPolicy | undefined,
  nowTime: number,
): DependencyCheck {
  const versionRaw = proposal.version?.trim() ? proposal.version.trim() : null;
  const versionMajor = versionRaw ? extractMajorVersion(versionRaw) : null;
  const tracked = record.versions?.tracked_majors ?? [];
  const eolMajors = tracked.filter((m) => m.status === "eol").map((m) => m.major);
  const {
    advisories,
    max_cvss: maxCvss,
    advisories_checked_at: advisoriesCheckedAt,
  } = summarizeAdvisories(record);
  const spdxRaw = record.license?.spdx ?? null;
  const spdx = spdxRaw?.trim() ? spdxRaw.trim() : null;
  const deprecatedLabel = deprecatedStatusLabel(record);

  const blockCodes: string[] = [];
  if (
    versionRaw &&
    versionMajor &&
    tracked.some((m) => m.major === versionMajor && m.status === "eol")
  ) {
    blockCodes.push("eol-version");
  }
  if (maxCvss !== null && maxCvss >= maxCvssBlock) {
    blockCodes.push("known-vulnerable");
  }
  if (deprecatedLabel) {
    blockCodes.push("deprecated-record");
  }
  if (spdx && licensePolicy === "no-copyleft" && isCopyleftSpdx(spdx)) {
    blockCodes.push("license-policy");
  } else if (spdx && licensePolicy === "permissive-only" && !isPermissiveSpdx(spdx)) {
    blockCodes.push("license-policy");
  }

  const forbiddenCategories = new Set(
    (policy?.forbidden_categories ?? []).map((c) => c.trim().toLowerCase()),
  );
  if (forbiddenCategories.size > 0) {
    const recordCategories = [record.primary_category, record.subcategory]
      .filter((c): c is string => Boolean(c?.trim()))
      .map((c) => c.trim().toLowerCase());
    if (recordCategories.some((c) => forbiddenCategories.has(c))) {
      blockCodes.push("policy-category");
    }
  }
  const proposalCodes = proposalPolicyCodes(proposal, policy, nowTime);
  blockCodes.push(...proposalCodes.blockCodes);

  if (policy) {
    const blockedSet = new Set((policy.blocklist ?? []).map((b) => b.trim().toLowerCase()));
    if (
      !blockCodes.includes("policy-blocklist") &&
      (blockedSet.has(record.id.toLowerCase()) || blockedSet.has(record.name.toLowerCase()))
    ) {
      blockCodes.push("policy-blocklist");
    }
    if (policy.ecosystem && !matchesEcosystem(record, policy.ecosystem)) {
      blockCodes.push("policy-ecosystem");
    }
    if (policy.runtime_target) {
      const target = policy.runtime_target.toLowerCase();
      const edgeRuntimes = new Set(["cloudflare-workers", "vercel-edge", "wasm", "browser"]);
      const declaredTargets = (record.runtime_targets ?? []).map((t) => t.toLowerCase());
      if (
        (declaredTargets.length > 0 && !declaredTargets.includes(target)) ||
        (edgeRuntimes.has(target) && record.security?.requires_native_build === true)
      ) {
        blockCodes.push("policy-runtime-target");
      }
    }
    if (policy.block_ai_training_default === true) {
      const training =
        record.operations?.ai_training_opt_out ?? record.security?.ai_training_opt_out;
      if (training === "trains_by_default") {
        blockCodes.push("policy-ai-training");
      }
    }
    if (policy.require_official_mcp === true && record.agent_access?.mcp_official === false) {
      blockCodes.push("policy-official-mcp");
    }
    const rejectedByDecision = (policy.decisions ?? []).some((d) =>
      (d.rejected_ids ?? []).some((rid) => rid.toLowerCase() === record.id.toLowerCase()),
    );
    if (rejectedByDecision) {
      blockCodes.push("policy-decision-conflict");
    }
  }

  const unknownCodes: string[] = [...proposalCodes.unknownCodes];
  if (licensePolicy !== "any" && !spdx) {
    unknownCodes.push("license-unknown");
  }
  if (
    versionRaw &&
    versionMajor &&
    tracked.length > 0 &&
    !tracked.some((m) => m.major === versionMajor)
  ) {
    unknownCodes.push("version-untracked-major");
  }
  const latestStable = record.versions?.latest_stable ?? null;
  if (versionRaw && tracked.length === 0 && latestStable) {
    const latestMajor = extractMajorVersion(latestStable);
    if (versionRaw !== latestStable.trim() && versionMajor !== latestMajor) {
      unknownCodes.push("version-unverified");
    }
  } else if (versionRaw && tracked.length === 0 && !latestStable) {
    // No version facts at all to check a proposed version against.
    unknownCodes.push("version-unverified");
  }
  const proposalKind = proposal.kind?.trim() ? proposal.kind.trim() : null;
  if (proposalKind && proposalKind !== record.kind) {
    unknownCodes.push("kind-mismatch");
  }

  const verdict: FirewallVerdict =
    blockCodes.length > 0 ? "block" : unknownCodes.length > 0 ? "unknown" : "pass";
  const reason_codes = verdict === "block" ? blockCodes : unknownCodes;

  const pinnedVersion =
    record.versions?.recommended_version || record.versions?.latest_stable || null;
  const lifecycleStatus = record.lifecycle?.status ?? record.software_status?.state ?? null;

  let note: string;
  if (verdict === "pass") {
    note = pinnedVersion
      ? `${record.name} is in verified catalog with pinned version ${pinnedVersion}; still review before installing.`
      : `${record.name} is in verified catalog; pinned version unknown; still review before installing.`;
  } else if (verdict === "block") {
    const top = blockCodes[0];
    let detail: string;
    if (top === "eol-version") {
      detail = `version ${versionRaw} is on end-of-life major ${versionMajor}`;
    } else if (top === "known-vulnerable") {
      detail = `max CVSS ${maxCvss} reaches block threshold ${maxCvssBlock}`;
    } else if (top === "deprecated-record") {
      detail = `record status is ${deprecatedLabel}`;
    } else if (top === "policy-category") {
      detail = `category ${record.primary_category ?? record.subcategory} is forbidden by repo policy`;
    } else if (top === "policy-registry") {
      detail = `registry ${proposal.registry} is not allowed by repo policy`;
    } else if (top === "policy-install-scripts") {
      detail = "package has install scripts, blocked by repo policy";
    } else if (top === "fresh-release") {
      detail = freshReleaseDetail(proposal, policy);
    } else if (top === "policy-blocklist") {
      detail = `${record.id} is explicitly blocked in .toolchain.json blocklist`;
    } else if (top === "policy-ecosystem") {
      detail = `${record.id} does not serve repo policy ecosystem "${policy?.ecosystem}"`;
    } else if (top === "policy-runtime-target") {
      detail = `${record.id} is incompatible with repo policy runtime_target "${policy?.runtime_target}"`;
    } else if (top === "policy-ai-training") {
      detail = `${record.id} trains AI models on workspace data by default`;
    } else if (top === "policy-official-mcp") {
      detail = `${record.id} does not ship an official MCP server (required by policy)`;
    } else if (top === "policy-decision-conflict") {
      detail = `${record.id} was previously rejected in .toolchain.json decisions[]`;
    } else {
      detail = `license ${spdx} violates ${licensePolicy} policy`;
    }
    note = `${record.name} blocked: ${detail}.`;
  } else {
    const top = unknownCodes[0];
    let detail: string;
    if (top === "license-unknown") {
      detail = `license is unknown under ${licensePolicy} policy; verify before installing`;
    } else if (top === "version-untracked-major") {
      detail = `version ${versionRaw} major ${versionMajor} is not tracked for ${record.name}`;
    } else if (top === "version-unverified") {
      detail = `version ${versionRaw} differs from catalog latest stable ${latestStable}`;
    } else if (top === "policy-registry-unknown") {
      detail =
        "registry is unknown but repo policy lists allowed registries; verify before installing";
    } else if (top === "policy-install-scripts") {
      detail =
        "package has install scripts; repo policy warns on install scripts, review before installing";
    } else if (top === "policy-package-age") {
      detail = `package age ${proposal.age_days} days is below repo policy minimum ${policy?.min_package_age_days} days`;
    } else if (top === "fresh-release-unknown") {
      detail = `release date is missing or invalid; cannot verify the ${policy?.release_cooldown_days ?? 0}-day release cooldown; unknown is not proof of safety`;
    } else {
      detail = `proposed kind ${proposalKind} differs from catalog kind ${record.kind}`;
    }
    note = `${record.name} unresolved: ${detail}.`;
  }

  return {
    input: proposal,
    verdict,
    reason_codes,
    record_id: record.id,
    resolved_name: record.name,
    pinned_version: pinnedVersion,
    license_spdx: spdx,
    max_cvss: maxCvss,
    advisories,
    advisories_checked_at: advisoriesCheckedAt,
    eol_majors: eolMajors,
    lifecycle_status: lifecycleStatus,
    maintenance_risk: maintenanceRiskFor(record, new Date(nowTime)),
    vetting: buildVetting(record),
    note,
  };
}

/**
 * Evaluate dependency proposals against catalog records.
 * Resolution: exact id first, then case-insensitive name/alias/id-suffix/
 * github_repo/context7/npm/PyPI matching. Precedence for license/CVSS:
 * explicit opts > repo policy > defaults ("no-copyleft", 9.0).
 */
export function evaluateDependencyProposals(
  records: CatalogRecord[],
  proposals: DependencyProposal[],
  opts?: EvaluateDependencyProposalsOptions,
): DependencyCheck[] {
  const licensePolicy: LicensePolicy =
    opts?.licensePolicy ?? opts?.policy?.license_policy ?? "no-copyleft";
  const maxCvssBlock = opts?.maxCvssBlock ?? opts?.policy?.max_cvss_block ?? 9.0;
  const nowTime = parseTime(opts?.now) ?? Date.now();
  const index = buildProposalIndex(records);
  return proposals.map((proposal) => {
    const resolution = resolveProposal(index, proposal);
    if (resolution.kind === "not-found")
      return unresolvedCheck(proposal, "not-in-catalog", opts?.policy, nowTime);
    if (resolution.kind === "ambiguous")
      return unresolvedCheck(proposal, "ambiguous-name", opts?.policy, nowTime);
    return checkResolved(
      resolution.record,
      proposal,
      licensePolicy,
      maxCvssBlock,
      opts?.policy,
      nowTime,
    );
  });
}

/**
 * Compact preflight receipt for a set of checks. `ok` is true when nothing
 * blocked; unknowns stay warnings — unknown never means safe.
 */
export function buildPreflightReceipt(
  checks: DependencyCheck[],
  opts?: { catalogVersion?: string | null; generatedAt?: string },
): PreflightReceipt {
  const counts: PreflightReceipt["counts"] = { pass: 0, block: 0, unknown: 0 };
  const blocking: PreflightReceiptEntry[] = [];
  const warnings: PreflightReceiptEntry[] = [];
  for (const check of checks) {
    counts[check.verdict] += 1;
    const entry: PreflightReceiptEntry = {
      name: check.input.name,
      record_id: check.record_id,
      reason_codes: [...check.reason_codes],
    };
    if (check.verdict === "block") blocking.push(entry);
    else if (check.verdict === "unknown") warnings.push(entry);
  }
  return {
    catalog_version: opts?.catalogVersion ?? null,
    generated_at: opts?.generatedAt ?? new Date().toISOString(),
    ok: blocking.length === 0,
    counts,
    blocking,
    warnings,
    note: "Unknown means unverified in the catalog, not safe; this receipt is evidence from catalog facts, not a security audit.",
  };
}
