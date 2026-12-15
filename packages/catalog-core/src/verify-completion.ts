/**
 * Completion-claim verification.
 *
 * An agent saying "done" is not evidence. This module checks the evidence a
 * caller already has (parsed lock, policy, audit report, caller-run checks)
 * against the completion claims being made. It performs no I/O, executes
 * nothing, never throws, and never turns missing data into a pass.
 */

/** Stable check ids, in the order they appear in every result. */
export const VERIFY_COMPLETION_CHECK_IDS = [
  "lock-present",
  "lock-valid",
  "no-unresolved",
  "no-blocked-or-policy-violations",
  "no-critical-advisories",
  "no-license-alerts",
  "checks-passed",
  "claims-covered",
] as const;

export type VerifyCompletionCheckId = (typeof VERIFY_COMPLETION_CHECK_IDS)[number];

export type VerifyCompletionLockPin = {
  id: string;
  version?: string | null;
  pinned_version?: string | null;
};

export type VerifyCompletionLock = {
  pins?: readonly VerifyCompletionLockPin[] | null;
};

export type VerifyCompletionLockInput = VerifyCompletionLock | string;

export type VerifyCompletionPolicyInput = {
  license_policy?: string;
  allowed_registries?: readonly string[];
  blocked_packages?: readonly string[];
};

export type VerifyCompletionAdvisory = {
  id?: string;
  severity?: string | null;
};

export type VerifyCompletionAdvisoryFinding = {
  resource_id?: string;
  resource_name?: string;
  package_name?: string;
  max_severity?: string | null;
  advisories?: readonly VerifyCompletionAdvisory[];
};

export type VerifyCompletionUnresolvedPackage = {
  package_name?: string;
  spec?: string;
  ecosystem?: string;
};

export type VerifyCompletionLicenseAlert = {
  resource_id?: string;
  resource_name?: string;
  license_spdx?: string;
  severity?: string;
  detail?: string;
};

export type VerifyCompletionLockFinding = {
  code?: string;
  severity?: string;
  package_name?: string;
  resource_id?: string | null;
  detail?: string;
};

export type VerifyCompletionAuditSummary = {
  unresolved_count?: number;
  advisory_count?: number;
  license_alert_count?: number;
  lock_drift_count?: number;
};

/**
 * Subset of a ProjectAuditReport. Arrays are optional so callers can pass the
 * parts they actually have; a missing array is unknown, never an implicit pass.
 */
export type VerifyCompletionAuditInput = {
  summary?: VerifyCompletionAuditSummary;
  unresolved_packages?: readonly VerifyCompletionUnresolvedPackage[];
  advisory_findings?: readonly VerifyCompletionAdvisoryFinding[];
  license_alerts?: readonly VerifyCompletionLicenseAlert[];
  lock_findings?: readonly VerifyCompletionLockFinding[];
};

export type VerifyCompletionCheckStatus = "pass" | "fail" | "skip" | "unknown";

export type VerifyCompletionCheckInput = {
  id: string;
  status: VerifyCompletionCheckStatus;
  detail?: string;
  evidence?: string;
};

export type VerifyCompletionInput = {
  /** Free-text completion claims, e.g. "tests pass". */
  claims: readonly string[];
  lock?: VerifyCompletionLockInput | null;
  policy?: VerifyCompletionPolicyInput | null;
  audit?: VerifyCompletionAuditInput | null;
  checks?: readonly VerifyCompletionCheckInput[] | null;
};

export type VerifyCompletionItemStatus = "pass" | "fail" | "unknown";

export type VerifyCompletionItem = {
  id: VerifyCompletionCheckId;
  status: VerifyCompletionItemStatus;
  detail: string;
  evidence?: string;
};

export type VerifyCompletionStatus = VerifyCompletionItemStatus;

export type VerifyCompletionScore = {
  passed: number;
  failed: number;
  unknown: number;
  total: number;
};

export type VerifyCompletionResult = {
  status: VerifyCompletionStatus;
  score: VerifyCompletionScore;
  items: VerifyCompletionItem[];
  unverified_claims: string[];
};

type ParsedLockPin = { id: string; version: string | null };

type LockParse =
  | { state: "absent" }
  | { state: "invalid"; detail: string; pins: ParsedLockPin[] }
  | { state: "valid"; pins: ParsedLockPin[] };

type PolicyParse = {
  present: boolean;
  blocked: string[] | null;
  allowedRegistries: string[] | null;
  error: string | null;
};

type NormalizedCallerCheck = {
  id: string;
  status: VerifyCompletionCheckStatus;
  detail: string | null;
  evidence: string | null;
};

const CHECK_STATUSES = new Set<VerifyCompletionCheckStatus>(["pass", "fail", "skip", "unknown"]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asTrimmedString(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function asFiniteNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function toStringList(value: unknown): string[] | null {
  if (!Array.isArray(value)) return null;
  const out: string[] = [];
  for (const entry of value) {
    if (typeof entry !== "string" || !entry.trim()) return null;
    out.push(entry.trim());
  }
  return out;
}

/** Structural StackLock validation. Malformed input returns an error, never throws. */
function parseLockPins(raw: unknown): { pins: ParsedLockPin[]; errors: string[] } {
  if (!isRecord(raw)) return { pins: [], errors: ["lock must be a JSON object"] };
  const rawPins = raw["pins"];
  if (!Array.isArray(rawPins)) {
    return { pins: [], errors: ["lock must have a pins array"] };
  }
  const pins: ParsedLockPin[] = [];
  const errors: string[] = [];
  rawPins.forEach((entry, index) => {
    if (!isRecord(entry)) {
      errors.push(`pin ${index} is not an object`);
      return;
    }
    const id = asTrimmedString(entry["id"]);
    if (!id) {
      errors.push(`pin ${index} has no id`);
      return;
    }
    const rawVersion = entry["version"] ?? entry["pinned_version"];
    let version: string | null = null;
    if (typeof rawVersion === "string") {
      version = rawVersion.trim() || null;
    } else if (rawVersion !== undefined && rawVersion !== null) {
      errors.push(`pin ${id} has a non-string version`);
      return;
    }
    pins.push({ id, version });
  });
  return { pins, errors };
}

function parseLockInput(lock: unknown): LockParse {
  if (lock === undefined || lock === null) return { state: "absent" };
  let parsed: unknown = lock;
  if (typeof lock === "string") {
    const text = lock.trim();
    if (!text) return { state: "absent" };
    try {
      parsed = JSON.parse(text);
    } catch {
      return { state: "invalid", detail: "Lock JSON is not valid JSON.", pins: [] };
    }
  }
  const { pins, errors } = parseLockPins(parsed);
  if (errors.length > 0) {
    return {
      state: "invalid",
      detail: `Lock is invalid: ${errors[0] ?? "unknown shape"}.`,
      pins,
    };
  }
  return { state: "valid", pins };
}

function parsePolicy(policy: unknown): PolicyParse {
  if (policy === undefined || policy === null) {
    return { present: false, blocked: null, allowedRegistries: null, error: null };
  }
  if (!isRecord(policy)) {
    return {
      present: true,
      blocked: null,
      allowedRegistries: null,
      error: "Policy must be an object.",
    };
  }
  const errors: string[] = [];
  let blocked: string[] | null = null;
  if (policy["blocked_packages"] !== undefined) {
    const list = toStringList(policy["blocked_packages"]);
    if (list === null) errors.push("blocked_packages must be an array of non-empty strings");
    else blocked = list;
  }
  let allowedRegistries: string[] | null = null;
  if (policy["allowed_registries"] !== undefined) {
    const list = toStringList(policy["allowed_registries"]);
    if (list === null) errors.push("allowed_registries must be an array of non-empty strings");
    else allowedRegistries = list;
  }
  const licensePolicy = policy["license_policy"];
  if (licensePolicy !== undefined && typeof licensePolicy !== "string") {
    errors.push("license_policy must be a string");
  }
  return {
    present: true,
    blocked,
    allowedRegistries,
    error: errors.length > 0 ? errors.join("; ") : null,
  };
}

function normalizeName(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-");
}

function nameKeys(value: string): string[] {
  const normalized = normalizeName(value);
  const afterColon = normalized.slice(normalized.lastIndexOf(":") + 1);
  const afterSlash = normalized.slice(normalized.lastIndexOf("/") + 1);
  return [normalized, afterColon, afterSlash];
}

function makeItem(
  id: VerifyCompletionCheckId,
  status: VerifyCompletionItemStatus,
  detail: string,
  evidence?: string,
): VerifyCompletionItem {
  return evidence ? { id, status, detail, evidence } : { id, status, detail };
}

function labelFor(value: unknown, fallback: string): string {
  if (!isRecord(value)) return fallback;
  return (
    asTrimmedString(value["package_name"]) ??
    asTrimmedString(value["resource_id"]) ??
    asTrimmedString(value["resource_name"]) ??
    asTrimmedString(value["license_spdx"]) ??
    fallback
  );
}

function summarizeLabels(labels: string[]): string {
  const shown = labels.slice(0, 3);
  const extra = labels.length - shown.length;
  return extra > 0 ? `${shown.join(", ")} (+${extra} more)` : shown.join(", ");
}

function advisorySeverity(finding: unknown): { critical: boolean; known: boolean } {
  if (!isRecord(finding)) return { critical: false, known: false };
  const severities: string[] = [];
  const maxSeverity = asTrimmedString(finding["max_severity"]);
  if (maxSeverity) severities.push(maxSeverity);
  const advisories = finding["advisories"];
  if (Array.isArray(advisories)) {
    for (const advisory of advisories) {
      if (!isRecord(advisory)) continue;
      const severity = asTrimmedString(advisory["severity"]);
      if (severity) severities.push(severity);
    }
  }
  const critical = severities.some((severity) => {
    const lower = severity.toLowerCase();
    return lower === "critical" || lower === "crit";
  });
  return { critical, known: severities.length > 0 };
}

function summaryCount(
  audit: Record<string, unknown> | null,
  key: keyof VerifyCompletionAuditSummary,
): number | null {
  if (!audit) return null;
  const summary = audit["summary"];
  if (!isRecord(summary)) return null;
  return asFiniteNumber(summary[key]);
}

function buildLockChecks(
  lock: LockParse,
  audit: Record<string, unknown> | null,
): { present: VerifyCompletionItem; valid: VerifyCompletionItem } {
  let present: VerifyCompletionItem;
  if (lock.state === "absent") {
    present = makeItem(
      "lock-present",
      "unknown",
      "No StackLock supplied; lock completion claims are unverified.",
      "lock",
    );
  } else if (lock.state === "invalid") {
    present = makeItem(
      "lock-present",
      "pass",
      "Lock input supplied, but its shape is invalid.",
      "lock",
    );
  } else {
    present = makeItem(
      "lock-present",
      "pass",
      `StackLock supplied with ${lock.pins.length} pin(s).`,
      "lock.pins",
    );
  }

  const rawFindings = audit ? audit["lock_findings"] : undefined;
  const lockFindings = Array.isArray(rawFindings) ? rawFindings : null;
  const findingsUnreadable = audit !== null && rawFindings !== undefined && lockFindings === null;
  const driftCount = summaryCount(audit, "lock_drift_count");

  let valid: VerifyCompletionItem;
  if (lock.state === "invalid") {
    valid = makeItem("lock-valid", "fail", lock.detail, "lock");
  } else if (lockFindings !== null && lockFindings.length > 0) {
    const codes = lockFindings.map((finding) => {
      if (!isRecord(finding)) return "lock-finding";
      return asTrimmedString(finding["code"]) ?? "lock-finding";
    });
    const uniqueCodes = [...new Set(codes)].sort();
    valid = makeItem(
      "lock-valid",
      "fail",
      `Audit reports ${lockFindings.length} lock finding(s): ${uniqueCodes.join(", ")}.`,
      "audit.lock_findings",
    );
  } else if (driftCount !== null && driftCount > 0) {
    valid = makeItem(
      "lock-valid",
      "fail",
      `Audit summary reports ${driftCount} lock drift finding(s).`,
      "audit.summary.lock_drift_count",
    );
  } else if (findingsUnreadable) {
    valid = makeItem(
      "lock-valid",
      "unknown",
      "audit.lock_findings is not an array; lock drift cannot be verified.",
      "audit.lock_findings",
    );
  } else if (lock.state === "valid") {
    if (lockFindings !== null) {
      valid = makeItem(
        "lock-valid",
        "pass",
        "Lock is structurally valid; audit reports no lock drift.",
        "lock.pins, audit.lock_findings",
      );
    } else if (driftCount === 0) {
      valid = makeItem(
        "lock-valid",
        "pass",
        "Lock is structurally valid; audit summary reports no lock drift.",
        "lock.pins, audit.summary.lock_drift_count",
      );
    } else {
      valid = makeItem("lock-valid", "pass", "Lock is structurally valid.", "lock.pins");
    }
  } else if (lockFindings !== null) {
    valid = makeItem(
      "lock-valid",
      "unknown",
      "No lock supplied; an empty lock_findings list does not prove a lock exists.",
      "audit.lock_findings",
    );
  } else if (driftCount === 0) {
    valid = makeItem(
      "lock-valid",
      "unknown",
      "No lock supplied; a zero lock drift count does not prove a lock exists.",
      "audit.summary.lock_drift_count",
    );
  } else {
    valid = makeItem("lock-valid", "unknown", "No lock supplied; validity is unverified.", "lock");
  }
  return { present, valid };
}

function buildUnresolvedCheck(audit: Record<string, unknown> | null): VerifyCompletionItem {
  if (!audit) {
    return makeItem(
      "no-unresolved",
      "unknown",
      "No audit report supplied; unresolved packages are unverified.",
      "audit",
    );
  }
  const raw = audit["unresolved_packages"];
  if (Array.isArray(raw)) {
    if (raw.length === 0) {
      return makeItem(
        "no-unresolved",
        "pass",
        "Audit reports 0 unresolved packages.",
        "audit.unresolved_packages",
      );
    }
    const labels = raw.map((entry) => labelFor(entry, "unresolved package"));
    return makeItem(
      "no-unresolved",
      "fail",
      `${raw.length} unresolved package(s): ${summarizeLabels(labels)}.`,
      "audit.unresolved_packages",
    );
  }
  if (raw !== undefined) {
    return makeItem(
      "no-unresolved",
      "unknown",
      "audit.unresolved_packages is not an array.",
      "audit.unresolved_packages",
    );
  }
  const count = summaryCount(audit, "unresolved_count");
  if (count === 0) {
    return makeItem(
      "no-unresolved",
      "pass",
      "Audit summary reports 0 unresolved packages.",
      "audit.summary.unresolved_count",
    );
  }
  if (count !== null && count > 0) {
    return makeItem(
      "no-unresolved",
      "fail",
      `Audit summary reports ${count} unresolved package(s).`,
      "audit.summary.unresolved_count",
    );
  }
  return makeItem(
    "no-unresolved",
    "unknown",
    "Audit has no unresolved_packages evidence.",
    "audit",
  );
}

function buildPolicyCheck(policy: PolicyParse, lock: LockParse): VerifyCompletionItem {
  if (!policy.present) {
    return makeItem(
      "no-blocked-or-policy-violations",
      "unknown",
      "No policy supplied; blocked-package and policy claims are unverified.",
      "policy",
    );
  }

  if (policy.blocked !== null) {
    const pinKeys = new Set<string>();
    if (lock.state !== "absent") {
      for (const pin of lock.pins) {
        for (const key of nameKeys(pin.id)) pinKeys.add(key);
      }
    }
    const matches: string[] = [];
    for (const blocked of policy.blocked) {
      if (nameKeys(blocked).some((key) => pinKeys.has(key))) matches.push(blocked);
    }
    if (matches.length > 0) {
      return makeItem(
        "no-blocked-or-policy-violations",
        "fail",
        `Blocked package(s) found in lock: ${summarizeLabels(matches)}.`,
        "policy.blocked_packages, lock.pins",
      );
    }
    if (policy.blocked.length > 0 && lock.state !== "valid") {
      return makeItem(
        "no-blocked-or-policy-violations",
        "unknown",
        `Policy declares ${policy.blocked.length} blocked package(s), but no valid lock evidence was supplied to check them.`,
        "policy.blocked_packages, lock.pins",
      );
    }
  }

  if (policy.error) {
    return makeItem(
      "no-blocked-or-policy-violations",
      "unknown",
      `Policy is malformed: ${policy.error}.`,
      "policy",
    );
  }
  if (policy.blocked === null) {
    return makeItem(
      "no-blocked-or-policy-violations",
      "unknown",
      "Policy does not declare blocked_packages; nothing to verify.",
      "policy.blocked_packages",
    );
  }
  if (policy.allowedRegistries !== null) {
    return makeItem(
      "no-blocked-or-policy-violations",
      "unknown",
      "Allowed registries cannot be verified without dependency registry evidence.",
      "policy.allowed_registries",
    );
  }
  return makeItem(
    "no-blocked-or-policy-violations",
    "pass",
    `Policy declares ${policy.blocked.length} blocked package(s); none match the lock.`,
    "policy.blocked_packages, lock.pins",
  );
}

function buildAdvisoryCheck(audit: Record<string, unknown> | null): VerifyCompletionItem {
  if (!audit) {
    return makeItem(
      "no-critical-advisories",
      "unknown",
      "No audit report supplied; advisory severity is unverified.",
      "audit",
    );
  }
  const raw = audit["advisory_findings"];
  if (Array.isArray(raw)) {
    if (raw.length === 0) {
      return makeItem(
        "no-critical-advisories",
        "pass",
        "Audit reports 0 advisory findings.",
        "audit.advisory_findings",
      );
    }
    const criticalLabels: string[] = [];
    let unknownSeverity = 0;
    for (const finding of raw) {
      const severity = advisorySeverity(finding);
      if (severity.critical) criticalLabels.push(labelFor(finding, "advisory"));
      else if (!severity.known) unknownSeverity += 1;
    }
    if (criticalLabels.length > 0) {
      return makeItem(
        "no-critical-advisories",
        "fail",
        `${criticalLabels.length} critical advisory finding(s): ${summarizeLabels(criticalLabels)}.`,
        "audit.advisory_findings",
      );
    }
    if (unknownSeverity > 0) {
      return makeItem(
        "no-critical-advisories",
        "unknown",
        `${unknownSeverity} advisory finding(s) lack severity data; critical severity cannot be ruled out.`,
        "audit.advisory_findings",
      );
    }
    return makeItem(
      "no-critical-advisories",
      "pass",
      `Audit reports ${raw.length} advisory finding(s), none critical.`,
      "audit.advisory_findings",
    );
  }
  if (raw !== undefined) {
    return makeItem(
      "no-critical-advisories",
      "unknown",
      "audit.advisory_findings is not an array.",
      "audit.advisory_findings",
    );
  }
  const count = summaryCount(audit, "advisory_count");
  if (count === 0) {
    return makeItem(
      "no-critical-advisories",
      "pass",
      "Audit summary reports 0 advisory findings.",
      "audit.summary.advisory_count",
    );
  }
  if (count !== null && count > 0) {
    return makeItem(
      "no-critical-advisories",
      "unknown",
      `Audit summary reports ${count} advisory finding(s) without severity data.`,
      "audit.summary.advisory_count",
    );
  }
  return makeItem(
    "no-critical-advisories",
    "unknown",
    "Audit has no advisory_findings evidence.",
    "audit",
  );
}

function buildLicenseCheck(audit: Record<string, unknown> | null): VerifyCompletionItem {
  if (!audit) {
    return makeItem(
      "no-license-alerts",
      "unknown",
      "No audit report supplied; license alerts are unverified.",
      "audit",
    );
  }
  const raw = audit["license_alerts"];
  if (Array.isArray(raw)) {
    if (raw.length === 0) {
      return makeItem(
        "no-license-alerts",
        "pass",
        "Audit reports 0 license alerts.",
        "audit.license_alerts",
      );
    }
    const labels = raw.map((alert) => labelFor(alert, "license alert"));
    return makeItem(
      "no-license-alerts",
      "fail",
      `${raw.length} license alert(s): ${summarizeLabels(labels)}.`,
      "audit.license_alerts",
    );
  }
  if (raw !== undefined) {
    return makeItem(
      "no-license-alerts",
      "unknown",
      "audit.license_alerts is not an array.",
      "audit.license_alerts",
    );
  }
  const count = summaryCount(audit, "license_alert_count");
  if (count === 0) {
    return makeItem(
      "no-license-alerts",
      "pass",
      "Audit summary reports 0 license alerts.",
      "audit.summary.license_alert_count",
    );
  }
  if (count !== null && count > 0) {
    return makeItem(
      "no-license-alerts",
      "fail",
      `Audit summary reports ${count} license alert(s).`,
      "audit.summary.license_alert_count",
    );
  }
  return makeItem("no-license-alerts", "unknown", "Audit has no license_alerts evidence.", "audit");
}

function normalizeCallerChecks(rawChecks: unknown): {
  checks: NormalizedCallerCheck[];
  malformed: number;
  supplied: boolean;
} {
  if (rawChecks === undefined || rawChecks === null) {
    return { checks: [], malformed: 0, supplied: false };
  }
  if (!Array.isArray(rawChecks)) {
    return { checks: [], malformed: 1, supplied: true };
  }
  const checks: NormalizedCallerCheck[] = [];
  let malformed = 0;
  for (const raw of rawChecks) {
    if (!isRecord(raw)) {
      malformed += 1;
      continue;
    }
    const id = asTrimmedString(raw["id"]);
    if (!id) {
      malformed += 1;
      continue;
    }
    const rawStatus = asTrimmedString(raw["status"]);
    const status: VerifyCompletionCheckStatus =
      rawStatus !== null && CHECK_STATUSES.has(rawStatus as VerifyCompletionCheckStatus)
        ? (rawStatus as VerifyCompletionCheckStatus)
        : "unknown";
    checks.push({
      id,
      status,
      detail: asTrimmedString(raw["detail"]),
      evidence: asTrimmedString(raw["evidence"]),
    });
  }
  return { checks, malformed, supplied: true };
}

function buildChecksPassedCheck(
  checks: NormalizedCallerCheck[],
  malformed: number,
  supplied: boolean,
): VerifyCompletionItem {
  if (!supplied) {
    return makeItem(
      "checks-passed",
      "unknown",
      "No caller-run checks supplied; test/build claims are unverified.",
      "checks",
    );
  }
  if (checks.length === 0 && malformed === 0) {
    return makeItem(
      "checks-passed",
      "unknown",
      "Caller supplied an empty checks array; test/build claims are unverified.",
      "checks",
    );
  }
  const failedIds = checks.filter((check) => check.status === "fail").map((check) => check.id);
  if (failedIds.length > 0) {
    return makeItem(
      "checks-passed",
      "fail",
      `${failedIds.length} caller check(s) failed: ${summarizeLabels([...new Set(failedIds)].sort())}.`,
      "checks",
    );
  }
  const unresolvedIds = checks
    .filter((check) => check.status === "skip" || check.status === "unknown")
    .map((check) => check.id);
  if (unresolvedIds.length > 0) {
    return makeItem(
      "checks-passed",
      "unknown",
      `${unresolvedIds.length} caller check(s) were skipped or unknown: ${summarizeLabels([...new Set(unresolvedIds)].sort())}.`,
      "checks",
    );
  }
  if (malformed > 0) {
    return makeItem(
      "checks-passed",
      "unknown",
      `${malformed} caller check(s) were malformed and cannot be counted as passing.`,
      "checks",
    );
  }
  return makeItem(
    "checks-passed",
    "pass",
    `All ${checks.length} caller check(s) passed.`,
    "checks",
  );
}

const STOPWORDS = new Set([
  "a",
  "an",
  "the",
  "is",
  "are",
  "was",
  "were",
  "be",
  "been",
  "being",
  "to",
  "of",
  "in",
  "on",
  "for",
  "and",
  "or",
  "not",
  "no",
  "with",
  "without",
  "all",
  "any",
  "every",
  "each",
  "this",
  "that",
  "these",
  "those",
  "it",
  "its",
  "as",
  "at",
  "by",
  "from",
  "into",
  "over",
  "under",
  "done",
  "complete",
  "completed",
  "completes",
  "finish",
  "finished",
  "ready",
  "should",
  "must",
  "will",
  "would",
  "can",
  "could",
  "has",
  "have",
  "had",
  "do",
  "does",
  "did",
  "i",
  "we",
  "you",
  "they",
  "he",
  "she",
  "my",
  "our",
  "your",
  "their",
  "currently",
  "now",
  "also",
  "just",
  "only",
  "still",
  "successfully",
  "successful",
  "verified",
  "verify",
  "works",
  "working",
  "pass",
  "passed",
  "passing",
  "ok",
  "okay",
  "good",
  "green",
  "everything",
]);

const TOKEN_SYNONYMS: Record<string, string> = {
  test: "check",
  tests: "check",
  testing: "check",
  tested: "check",
  spec: "check",
  specs: "check",
  suite: "check",
  suites: "check",
  build: "check",
  builds: "check",
  built: "check",
  compile: "check",
  compiles: "check",
  compiled: "check",
  typecheck: "check",
  tsc: "check",
  lint: "check",
  lints: "check",
  checked: "check",
  validate: "check",
  validation: "check",
  advisory: "advisory",
  advisories: "advisory",
  vulnerability: "advisory",
  vulnerabilities: "advisory",
  vuln: "advisory",
  vulns: "advisory",
  cve: "advisory",
  cves: "advisory",
  licence: "license",
  licences: "license",
  licensing: "license",
  lockfile: "lock",
  lockfiles: "lock",
  stacklock: "lock",
  policies: "policy",
  blocked: "block",
  blocklist: "block",
};

function stemToken(token: string): string {
  if (token.endsWith("ies") && token.length > 4) return `${token.slice(0, -3)}y`;
  if (token.endsWith("ss") || token.length <= 3) return token;
  if (token.endsWith("s")) return token.slice(0, -1);
  return token;
}

function tokenize(text: string): Set<string> {
  const tokens = new Set<string>();
  for (const raw of text.toLowerCase().split(/[^a-z0-9]+/)) {
    if (!raw || STOPWORDS.has(raw)) continue;
    const mapped = Object.hasOwn(TOKEN_SYNONYMS, raw) ? (TOKEN_SYNONYMS[raw] ?? raw) : raw;
    if (STOPWORDS.has(mapped)) continue;
    const stemmed = stemToken(mapped);
    if (stemmed.length < 2 || STOPWORDS.has(stemmed)) continue;
    tokens.add(stemmed);
  }
  return tokens;
}

/**
 * Claim matching heuristic: lowercase, split on non-alphanumerics, drop
 * stopwords, apply a small synonym map (test/build/lint -> check,
 * vulnerability -> advisory, ...), and strip a trailing plural "s".
 * A claim is covered when its keyword set intersects a passing check's
 * keyword set; no stemming beyond plurals and no fuzzy scoring.
 */
function buildClaimsCoveredCheck(
  claims: readonly string[],
  passingSources: string[],
): { item: VerifyCompletionItem; unverified: string[] } {
  if (claims.length === 0) {
    return {
      item: makeItem("claims-covered", "pass", "No completion claims were made.", "claims"),
      unverified: [],
    };
  }
  const evidenceTokens = new Set<string>();
  for (const source of passingSources) {
    for (const token of tokenize(source)) evidenceTokens.add(token);
  }
  const unverified: string[] = [];
  const seenUnverified = new Set<string>();
  for (const claim of claims) {
    const claimTokens = tokenize(claim);
    let covered = false;
    for (const token of claimTokens) {
      if (evidenceTokens.has(token)) {
        covered = true;
        break;
      }
    }
    if (!covered && !seenUnverified.has(claim)) {
      seenUnverified.add(claim);
      unverified.push(claim);
    }
  }
  if (unverified.length > 0) {
    return {
      item: makeItem(
        "claims-covered",
        "unknown",
        `${unverified.length} of ${claims.length} completion claim(s) lack passing evidence.`,
        "claims, passing checks",
      ),
      unverified,
    };
  }
  return {
    item: makeItem(
      "claims-covered",
      "pass",
      `All ${claims.length} completion claim(s) match passing evidence.`,
      "claims, passing checks",
    ),
    unverified: [],
  };
}

/**
 * Verify an agent's completion claims against evidence the caller already has.
 * Pure, deterministic, and never throws. Missing evidence yields `unknown`,
 * never `pass`.
 */
export function verifyCompletion(input: VerifyCompletionInput): VerifyCompletionResult {
  const source: Record<string, unknown> = isRecord(input) ? input : {};
  const claims = Array.isArray(source["claims"])
    ? source["claims"].filter((claim): claim is string => typeof claim === "string")
    : [];
  const audit = isRecord(source["audit"]) ? source["audit"] : null;
  const lock = parseLockInput(source["lock"]);
  const policy = parsePolicy(source["policy"]);
  const callerChecks = normalizeCallerChecks(source["checks"]);

  const lockChecks = buildLockChecks(lock, audit);
  const byId = new Map<VerifyCompletionCheckId, VerifyCompletionItem>();
  byId.set("lock-present", lockChecks.present);
  byId.set("lock-valid", lockChecks.valid);
  byId.set("no-unresolved", buildUnresolvedCheck(audit));
  byId.set("no-blocked-or-policy-violations", buildPolicyCheck(policy, lock));
  byId.set("no-critical-advisories", buildAdvisoryCheck(audit));
  byId.set("no-license-alerts", buildLicenseCheck(audit));
  byId.set(
    "checks-passed",
    buildChecksPassedCheck(callerChecks.checks, callerChecks.malformed, callerChecks.supplied),
  );

  const passingSources: string[] = [];
  for (const id of VERIFY_COMPLETION_CHECK_IDS) {
    if (id === "claims-covered") continue;
    const item = byId.get(id);
    if (item?.status !== "pass") continue;
    passingSources.push(`${item.id} ${item.detail} ${item.evidence ?? ""}`);
  }
  for (const check of callerChecks.checks) {
    if (check.status !== "pass") continue;
    passingSources.push(`${check.id} ${check.detail ?? ""} ${check.evidence ?? ""}`);
  }

  const claimsCovered = buildClaimsCoveredCheck(claims, passingSources);
  byId.set("claims-covered", claimsCovered.item);

  const items: VerifyCompletionItem[] = [];
  for (const id of VERIFY_COMPLETION_CHECK_IDS) {
    const item = byId.get(id);
    if (item) items.push(item);
  }

  const score: VerifyCompletionScore = {
    passed: 0,
    failed: 0,
    unknown: 0,
    total: items.length,
  };
  for (const item of items) {
    if (item.status === "pass") score.passed += 1;
    else if (item.status === "fail") score.failed += 1;
    else score.unknown += 1;
  }

  const status: VerifyCompletionStatus =
    score.failed > 0 ? "fail" : score.unknown > 0 ? "unknown" : "pass";

  return {
    status,
    score,
    items,
    unverified_claims: claimsCovered.unverified,
  };
}
