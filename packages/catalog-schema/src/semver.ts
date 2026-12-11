/**
 * Deterministic SemVer / major-minor version range parser and evaluator.
 *
 * Returns a strict tri-state (`satisfied` | `violated` | `unknown`) so
 * non-SemVer ecosystems (calver, `rolling`, `evergreen`, model checkpoints)
 * never produce false incompatibility errors.
 */

export type SemverTuple = [number, number, number];
export type RangeEvaluation = "satisfied" | "violated" | "unknown";

const VERSION_CLEAN_RE =
  /^(?:v|ver|release-|rel-)?(\d+)(?:\.(\d+|x|\*))?(?:\.(\d+|x|\*))?(?:[-+].*)?$/i;

/** Parse a concrete version string into a [major, minor, patch] tuple, or null if non-SemVer. */
export function parseSemverVersion(raw?: string | null): SemverTuple | null {
  if (!raw?.trim()) return null;
  const trimmed = raw.trim();
  if (/^(?:20\d{2})[-.]\d{1,2}(?:[-.]\d{1,2})?$/.test(trimmed)) {
    // CalVer (e.g. 2026.10.2) is not SemVer; do not coerce into SemVer major checks.
    return null;
  }
  const m = trimmed.match(VERSION_CLEAN_RE);
  if (!m?.[1]) return null;
  if (m[2] === "x" || m[2] === "*" || m[3] === "x" || m[3] === "*") return null;
  return [Number(m[1]), Number(m[2] ?? 0), Number(m[3] ?? 0)];
}

export function compareSemver(a: SemverTuple, b: SemverTuple): -1 | 0 | 1 {
  for (let i = 0; i < 3; i += 1) {
    if (a[i]! < b[i]!) return -1;
    if (a[i]! > b[i]!) return 1;
  }
  return 0;
}

function evalSingleComparator(ver: SemverTuple, rawToken: string): RangeEvaluation {
  const token = rawToken.trim();
  if (!token || token === "*" || token.toLowerCase() === "x" || token.toLowerCase() === "latest") {
    return "satisfied";
  }

  // Wildcard major/minor forms: 18.x, 18.*, 18.2.x, 18.2.*
  const wild = token.match(/^v?(\d+)(?:\.(\d+|x|\*))?(?:\.(x|\*))?$/i);
  if (wild && (token.includes("x") || token.includes("X") || token.includes("*"))) {
    const maj = Number(wild[1]);
    if (ver[0] !== maj) return "violated";
    if (wild[2] && wild[2] !== "x" && wild[2] !== "X" && wild[2] !== "*") {
      return ver[1] === Number(wild[2]) ? "satisfied" : "violated";
    }
    return "satisfied";
  }

  let op = "=";
  let rest = token;
  for (const candidate of [">=", "<=", ">", "<", "=", "^", "~"] as const) {
    if (token.startsWith(candidate)) {
      op = candidate;
      rest = token.slice(candidate.length);
      break;
    }
  }
  const rawVer = rest.trim();
  if (!rawVer) return "unknown";

  // Partial version like ">=18" or "^18.2" or "~1.4"
  const partial = rawVer.match(/^v?(\d+)(?:\.(\d+))?(?:\.(\d+))?(?:[-+].*)?$/i);
  if (!partial?.[1]) return "unknown";
  const maj = Number(partial[1]);
  const hasMin = partial[2] !== undefined;
  const hasPat = partial[3] !== undefined;
  const min = Number(partial[2] ?? 0);
  const pat = Number(partial[3] ?? 0);
  const target: SemverTuple = [maj, min, pat];
  const cmp = compareSemver(ver, target);

  switch (op) {
    case ">=":
      return cmp >= 0 ? "satisfied" : "violated";
    case "<=":
      if (!hasMin) return ver[0] <= maj ? "satisfied" : "violated";
      if (!hasPat) {
        return ver[0] < maj || (ver[0] === maj && ver[1] <= min) ? "satisfied" : "violated";
      }
      return cmp <= 0 ? "satisfied" : "violated";
    case ">":
      if (!hasMin) return ver[0] > maj ? "satisfied" : "violated";
      if (!hasPat) {
        return ver[0] > maj || (ver[0] === maj && ver[1] > min) ? "satisfied" : "violated";
      }
      return cmp > 0 ? "satisfied" : "violated";
    case "<":
      return cmp < 0 ? "satisfied" : "violated";
    case "=":
      if (!hasMin) return ver[0] === maj ? "satisfied" : "violated";
      if (!hasPat) return ver[0] === maj && ver[1] === min ? "satisfied" : "violated";
      return cmp === 0 ? "satisfied" : "violated";
    case "^": {
      if (cmp < 0) return "violated";
      if (maj > 0) return ver[0] === maj ? "satisfied" : "violated";
      if (min > 0) return ver[0] === 0 && ver[1] === min ? "satisfied" : "violated";
      return ver[0] === 0 && ver[1] === 0 && ver[2] === pat ? "satisfied" : "violated";
    }
    case "~": {
      if (cmp < 0) return "violated";
      if (!hasMin) return ver[0] === maj ? "satisfied" : "violated";
      return ver[0] === maj && ver[1] === min ? "satisfied" : "violated";
    }
    default:
      return "unknown";
  }
}

function evalAndClause(ver: SemverTuple, clause: string): RangeEvaluation {
  const trimmed = clause.trim();
  if (!trimmed) return "unknown";

  // Hyphen range: "14.0.0 - 15.9.9" or "14 - 16"
  const hyphen = trimmed.match(/^([^\s]+)\s+-\s+([^\s]+)$/);
  if (hyphen?.[1] && hyphen[2]) {
    const low = evalSingleComparator(ver, `>=${hyphen[1]}`);
    const high = evalSingleComparator(ver, `<=${hyphen[2]}`);
    if (low === "unknown" || high === "unknown") return "unknown";
    return low === "satisfied" && high === "satisfied" ? "satisfied" : "violated";
  }

  // Split space- or comma-separated comparators, normalizing ">= 18" -> ">=18"
  const normalized = trimmed.replace(/(>=|<=|>|<|=|\^|~)\s+/g, "$1").replace(/,/g, " ");
  const parts = normalized.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "unknown";

  for (const part of parts) {
    const res = evalSingleComparator(ver, part);
    if (res !== "satisfied") return res;
  }
  return "satisfied";
}

/**
 * Evaluate whether `version` satisfies a SemVer range expression (`>=18 <20 || >=22`, `^5.0.0`, `14 - 15`, `6.x`).
 * Returns `"unknown"` when either input is non-SemVer (e.g., CalVer, `evergreen`, prose constraints).
 */
export function satisfiesVersionRange(
  version: string | null | undefined,
  range: string | null | undefined,
): RangeEvaluation {
  if (!range?.trim()) return "unknown";
  const parsed = parseSemverVersion(version);
  if (!parsed) return "unknown";

  const clauses = range
    .split("||")
    .map((c) => c.trim())
    .filter(Boolean);
  if (clauses.length === 0) return "unknown";

  let sawUnknown = false;
  for (const clause of clauses) {
    const res = evalAndClause(parsed, clause);
    if (res === "satisfied") return "satisfied";
    if (res === "unknown") sawUnknown = true;
  }
  return sawUnknown ? "unknown" : "violated";
}

/** Validate that a version range expression uses parseable SemVer comparator syntax. */
export function isValidSemverRange(range: string | null | undefined): boolean {
  if (!range?.trim()) return false;
  const probe: SemverTuple = [1, 0, 0];
  const clauses = range
    .split("||")
    .map((c) => c.trim())
    .filter(Boolean);
  if (clauses.length === 0) return false;
  return clauses.every((clause) => evalAndClause(probe, clause) !== "unknown");
}
