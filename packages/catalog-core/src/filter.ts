import { isOpenSourceSpdx } from "@toolchain-run/catalog-schema/license";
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

const FORBIDDEN_PATH_SEGMENTS = new Set(["__proto__", "constructor", "prototype"]);

function readDotted(record: CatalogRecord, path: string): unknown {
  let current: unknown = record;
  for (const key of path.split(".")) {
    if (
      FORBIDDEN_PATH_SEGMENTS.has(key) ||
      !current ||
      typeof current !== "object" ||
      Array.isArray(current) ||
      !Object.hasOwn(current, key)
    ) {
      return undefined;
    }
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
  const needleLower = filters.compatibleWith ? filters.compatibleWith.toLowerCase() : null;
  const needleRecord = needleLower ? records.find((r) => eqCI(r.id, needleLower)) : undefined;
  const needleTargets = needleRecord ? edgeTargets(needleRecord) : new Set<string>();
  const bannedLower = filters.notCompatibleWith ? filters.notCompatibleWith.toLowerCase() : null;
  const bannedRecord = bannedLower ? records.find((r) => eqCI(r.id, bannedLower)) : undefined;
  const bannedTargets = bannedRecord ? edgeTargets(bannedRecord) : new Set<string>();

  // Hoist filter lookup sets and thresholds once outside the per-record loop.
  const kindSet = filters.kind && filters.kind.length > 0 ? new Set(filters.kind) : null;
  const excludeKindSet =
    filters.excludeKinds && filters.excludeKinds.length > 0 ? new Set(filters.excludeKinds) : null;
  const excludeIdSet =
    filters.excludeIds && filters.excludeIds.length > 0
      ? new Set(filters.excludeIds.map((id) => id.toLowerCase()))
      : null;
  const categoryLower = filters.category ? filters.category.toLowerCase() : null;
  const subcategoryLower = filters.subcategory ? filters.subcategory.toLowerCase() : null;
  const categoriesLower =
    filters.categories && filters.categories.length > 0
      ? filters.categories.map((c) => c.toLowerCase())
      : null;
  const tagsLower =
    filters.tags && filters.tags.length > 0 ? filters.tags.map((t) => t.toLowerCase()) : null;
  const excludeTagsLower =
    filters.excludeTags && filters.excludeTags.length > 0
      ? filters.excludeTags.map((t) => t.toLowerCase())
      : null;
  const specEntries = filters.specEquals ? Object.entries(filters.specEquals) : null;
  const advisoryThreshold =
    filters.excludeAdvisorySeverity && filters.excludeAdvisorySeverity.length > 0
      ? Math.min(...filters.excludeAdvisorySeverity.map((s) => SEVERITY_RANK[s] ?? 99))
      : null;
  const versionStatusSet =
    filters.versionStatusIn && filters.versionStatusIn.length > 0
      ? new Set(filters.versionStatusIn)
      : null;
  const licenseSpdxLower = filters.licenseSpdx ? filters.licenseSpdx.toLowerCase() : null;
  const excludeLicenseSet =
    filters.excludeLicenseSpdx && filters.excludeLicenseSpdx.length > 0
      ? new Set(filters.excludeLicenseSpdx.map((s) => s.toLowerCase()))
      : null;
  const pricingModelLower = filters.pricingModel ? filters.pricingModel.toLowerCase() : null;
  const excludePricingSet =
    filters.excludePricingModels && filters.excludePricingModels.length > 0
      ? new Set(filters.excludePricingModels.map((m) => m.toLowerCase()))
      : null;
  const lifecycleSet =
    filters.lifecycle && filters.lifecycle.length > 0 ? new Set(filters.lifecycle) : null;

  return records.filter((r) => {
    if (kindSet && !kindSet.has(r.kind)) return false;
    if (excludeKindSet?.has(r.kind)) return false;
    if (excludeIdSet?.has(r.id.toLowerCase())) return false;

    if (
      categoryLower &&
      (!r.primary_category || r.primary_category.toLowerCase() !== categoryLower)
    ) {
      return false;
    }

    if (subcategoryLower && (!r.subcategory || r.subcategory.toLowerCase() !== subcategoryLower)) {
      return false;
    }

    if (categoriesLower) {
      const cats = new Set(r.categories.map((c) => c.toLowerCase()));
      if (!categoriesLower.some((c) => cats.has(c))) return false;
    }

    if (tagsLower || excludeTagsLower) {
      const tagSet = new Set([...(r.tags ?? []), ...r.categories].map((t) => t.toLowerCase()));
      if (tagsLower && !tagsLower.every((t) => tagSet.has(t))) return false;
      if (excludeTagsLower?.some((t) => tagSet.has(t))) return false;
    }

    if (needleLower) {
      // Bidirectional within the candidate set: r→needle or needle→r.
      const ok = edgeTargets(r).has(needleLower) || needleTargets.has(r.id.toLowerCase());
      if (!ok) return false;
    }

    if (bannedLower) {
      if (edgeTargets(r).has(bannedLower) || bannedTargets.has(r.id.toLowerCase())) return false;
    }

    if (specEntries) {
      for (const [path, expected] of specEntries) {
        if (!specEquals(readDotted(r, path), expected)) return false;
      }
    }

    if (advisoryThreshold !== null) {
      const max = maxAdvisorySeverity(r);
      if (max && (SEVERITY_RANK[max] ?? 0) >= advisoryThreshold) return false;
    }

    if (versionStatusSet) {
      const status = latestMajorStatus(r);
      if (!status || !versionStatusSet.has(status)) return false;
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

    if (licenseSpdxLower) {
      const spdx = r.license?.spdx ?? null;
      if (!spdx || spdx.toLowerCase() !== licenseSpdxLower) return false;
    }

    if (excludeLicenseSet) {
      const spdx = r.license?.spdx ?? null;
      if (spdx && excludeLicenseSet.has(spdx.toLowerCase())) return false;
    }

    if (pricingModelLower) {
      const model = r.pricing?.model ?? null;
      if (!model || model.toLowerCase() !== pricingModelLower) return false;
    }

    if (excludePricingSet) {
      const model = r.pricing?.model ?? null;
      if (model && excludePricingSet.has(model.toLowerCase())) return false;
    }

    if (filters.openSource === true) {
      const spdx = r.license?.spdx ?? "";
      const open =
        r.categories.includes("open-source") ||
        (r.tags ?? []).includes("open-source") ||
        (spdx.trim() !== "" && isOpenSourceSpdx(spdx));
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

    if (lifecycleSet && !lifecycleSet.has(r.lifecycle.status)) return false;

    return true;
  });
}
