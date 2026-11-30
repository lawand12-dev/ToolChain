import type { CatalogRecord, SearchFilters } from "./types";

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

    if (filters.categories && filters.categories.length > 0) {
      const cats = new Set(r.categories.map((c) => c.toLowerCase()));
      const ok = filters.categories.some((c) => cats.has(c.toLowerCase()));
      if (!ok) return false;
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

    if (filters.openSource === true) {
      const spdx = (r.license?.spdx ?? "").toLowerCase();
      const open =
        r.categories.includes("open-source") || (spdx !== "" && !spdx.includes("proprietary"));
      if (!open || r.license?.status !== "verified") return false;
    }

    if (filters.selfHostable === true) {
      if (!r.categories.includes("self-hostable")) return false;
    }

    if (filters.lifecycle && filters.lifecycle.length > 0) {
      if (!filters.lifecycle.includes(r.lifecycle.status)) return false;
    }

    return true;
  });
}
