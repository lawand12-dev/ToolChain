import type { CatalogRecord, SearchFilters } from "./types.js";

function eqCI(a: string, b: string): boolean {
  return a.toLowerCase() === b.toLowerCase();
}

function includesCI(arr: string[] | undefined, needle: string): boolean {
  if (!arr) return false;
  return arr.some((x) => eqCI(x, needle));
}

/** Apply HARD filters before ranking. */
export function filterResources(records: CatalogRecord[], filters: SearchFilters): CatalogRecord[] {
  return records.filter((r) => {
    if (filters.kind && filters.kind.length > 0 && !filters.kind.includes(r.kind)) return false;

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

    if (filters.compatibleWith) {
      const needle = filters.compatibleWith.toLowerCase();
      const edges = [...(r.relationships ?? []), ...(r.profile?.compatibility ?? [])];
      const matchesEdge = edges.some((e) => e.target_id.toLowerCase() === needle);
      if (!matchesEdge) return false;
    }

    if (filters.language) {
      const langs = r.profile?.languages ?? [];
      if (!includesCI(langs, filters.language)) return false;
    }

    if (filters.platform) {
      const plats = r.profile?.platforms ?? [];
      if (!includesCI(plats, filters.platform)) return false;
    }

    if (filters.licenseSpdx) {
      const spdx = r.license?.spdx ?? null;
      if (!spdx || !eqCI(spdx, filters.licenseSpdx)) return false;
    }

    if (filters.pricingModel) {
      const model = r.pricing?.model ?? null;
      if (!model || !eqCI(model, filters.pricingModel)) return false;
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
