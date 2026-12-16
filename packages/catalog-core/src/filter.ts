import { matchesEcosystem } from "./ecosystems.js";
import type { CatalogRecord, SearchFilters } from "./types.js";

function eqCI(a: string, b: string): boolean {
  return a.toLowerCase() === b.toLowerCase();
}

function includesCI(arr: string[] | undefined, needle: string): boolean {
  if (!arr) return false;
  return arr.some((x) => eqCI(x, needle));
}

function edgeTargets(r: CatalogRecord): Set<string> {
  const edges = [...(r.relationships ?? []), ...(r.profile?.compatibility ?? [])];
  return new Set(edges.map((e) => e.target_id.toLowerCase()));
}

function readDotted(record: CatalogRecord, path: string): unknown {
  let current: unknown = record;
  for (const key of path.split(".")) {
    if (!current || typeof current !== "object" || Array.isArray(current)) return undefined;
    current = (current as Record<string, unknown>)[key];
  }
  return current;
}

function specEquals(actual: unknown, expected: unknown): boolean {
  if (Array.isArray(actual) && !Array.isArray(expected)) return actual.includes(expected);
  if (Array.isArray(actual) && Array.isArray(expected)) {
    return actual.length === expected.length && actual.every((v, i) => v === expected[i]);
  }
  return actual === expected;
}

const SEVERITY_RANK: Record<string, number> = { low: 1, medium: 2, high: 3, critical: 4 };

/** Highest known advisory severity for a record, or null when no data exists. */
export function maxAdvisorySeverity(
  r: CatalogRecord,
): "critical" | "high" | "medium" | "low" | null {
  let best: "critical" | "high" | "medium" | "low" | null = null;
  for (const adv of r.security?.advisories ?? []) {
    const raw = adv.severity ?? null;
    if (!raw) continue;
    const lowered = String(raw).trim().toLowerCase();
    const sev = (lowered === "moderate" ? "medium" : lowered) as
      | "critical"
      | "high"
      | "medium"
      | "low";
    if (!(sev in SEVERITY_RANK)) continue;
    if (best === null || (SEVERITY_RANK[sev] ?? 0) > (SEVERITY_RANK[best] ?? 0)) best = sev;
  }
  return best;
}

function latestMajorStatus(
  r: CatalogRecord,
): "current" | "supported" | "maintenance" | "eol" | "unknown" | null {
  const tracked = r.versions?.tracked_majors ?? [];
  const latest = r.versions?.latest_stable;
  if (!latest || tracked.length === 0) return null;
  const major = latest.trim().replace(/^v/i, "").split(".")[0];
  return tracked.find((m) => m.major === (major ?? ""))?.status ?? null;
}

/** Apply HARD filters before ranking. */
export function filterResources(records: CatalogRecord[], filters: SearchFilters): CatalogRecord[] {
  const needleRecord = filters.compatibleWith
    ? records.find((r) => eqCI(r.id, filters.compatibleWith ?? ""))
    : undefined;
  const needleTargets = needleRecord ? edgeTargets(needleRecord) : new Set<string>();
  const bannedRecord = filters.notCompatibleWith
    ? records.find((r) => eqCI(r.id, filters.notCompatibleWith ?? ""))
    : undefined;
  const bannedTargets = bannedRecord ? edgeTargets(bannedRecord) : new Set<string>();

  return records.filter((r) => {
    if (filters.kind && filters.kind.length > 0 && !filters.kind.includes(r.kind)) return false;
    if (filters.excludeKinds?.includes(r.kind)) return false;
    if (filters.excludeIds?.some((id) => eqCI(id, r.id))) return false;

    if (filters.category && (!r.primary_category || !eqCI(r.primary_category, filters.category))) {
      return false;
    }

    if (filters.subcategory && (!r.subcategory || !eqCI(r.subcategory, filters.subcategory))) {
      return false;
    }

    if (filters.categories && filters.categories.length > 0) {
      const cats = new Set(r.categories.map((c) => c.toLowerCase()));
      const ok = filters.categories.some((c) => cats.has(c.toLowerCase()));
      if (!ok) return false;
    }

    if (filters.tags && filters.tags.length > 0) {
      const tagSet = new Set([...(r.tags ?? []), ...r.categories].map((t) => t.toLowerCase()));
      const ok = filters.tags.every((t) => tagSet.has(t.toLowerCase()));
      if (!ok) return false;
    }

    if (filters.excludeTags && filters.excludeTags.length > 0) {
      const tagSet = new Set([...(r.tags ?? []), ...r.categories].map((t) => t.toLowerCase()));
      if (filters.excludeTags.some((t) => tagSet.has(t.toLowerCase()))) return false;
    }

    if (filters.compatibleWith) {
      const needle = filters.compatibleWith.toLowerCase();
      // Bidirectional within the candidate set: r→needle or needle→r.
      const ok = edgeTargets(r).has(needle) || needleTargets.has(r.id.toLowerCase());
      if (!ok) return false;
    }

    if (filters.notCompatibleWith) {
      const banned = filters.notCompatibleWith.toLowerCase();
      if (edgeTargets(r).has(banned) || bannedTargets.has(r.id.toLowerCase())) return false;
    }

    if (filters.specEquals) {
      for (const [path, expected] of Object.entries(filters.specEquals)) {
        if (!specEquals(readDotted(r, path), expected)) return false;
      }
    }

    if (filters.excludeAdvisorySeverity && filters.excludeAdvisorySeverity.length > 0) {
      const max = maxAdvisorySeverity(r);
      const threshold = Math.min(
        ...filters.excludeAdvisorySeverity.map((s) => SEVERITY_RANK[s] ?? 99),
      );
      if (max && (SEVERITY_RANK[max] ?? 0) >= threshold) return false;
    }

    if (filters.versionStatusIn && filters.versionStatusIn.length > 0) {
      const status = latestMajorStatus(r);
      if (!status || !filters.versionStatusIn.includes(status)) return false;
    }

    if (filters.language) {
      const langs = r.profile?.languages ?? [];
      if (!includesCI(langs, filters.language)) return false;
    }

    if (filters.platform) {
      const plats = r.profile?.platforms ?? [];
      if (!includesCI(plats, filters.platform)) return false;
    }

    if (filters.ecosystem) {
      if (!matchesEcosystem(r, filters.ecosystem)) return false;
    }

    if (filters.runtimeTarget) {
      const targets = r.runtime_targets ?? [];
      if (targets.length === 0 || !includesCI(targets, filters.runtimeTarget)) return false;
    }

    if (filters.hasOfficialMcp === true) {
      if (r.agent_access?.mcp_official !== true) return false;
    }

    if (filters.supportsWrite === true) {
      const caps = r.agent_access?.agent_capabilities ?? [];
      if (!caps.includes("write")) return false;
    }

    if (filters.licenseSpdx) {
      const spdx = r.license?.spdx ?? null;
      if (!spdx || !eqCI(spdx, filters.licenseSpdx)) return false;
    }

    if (filters.excludeLicenseSpdx?.length) {
      const spdx = r.license?.spdx ?? null;
      if (spdx && filters.excludeLicenseSpdx.some((s) => eqCI(s, spdx))) return false;
    }

    if (filters.pricingModel) {
      const model = r.pricing?.model ?? null;
      if (!model || !eqCI(model, filters.pricingModel)) return false;
    }

    if (filters.excludePricingModels?.length) {
      const model = r.pricing?.model ?? null;
      if (model && filters.excludePricingModels.some((m) => eqCI(m, model))) return false;
    }

    if (filters.openSource === true) {
      const spdx = (r.license?.spdx ?? "").toLowerCase();
      const open =
        r.categories.includes("open-source") ||
        (r.tags ?? []).includes("open-source") ||
        (spdx !== "" && !spdx.includes("proprietary"));
      if (!open || r.license?.status !== "verified") return false;
    }

    if (filters.selfHostable === true) {
      const selfHosted =
        r.lock_in?.self_hostable === true ||
        r.categories.includes("self-hostable") ||
        r.categories.includes("self-hosted") ||
        (r.tags ?? []).includes("self-hosted") ||
        r.spec?.["self_hostable"] === true;
      if (!selfHosted) return false;
    }

    if (filters.lifecycle && filters.lifecycle.length > 0) {
      if (!filters.lifecycle.includes(r.lifecycle.status)) return false;
    }

    return true;
  });
}
