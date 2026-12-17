/**
 * Typosquatting & AI slopsquatting detector using bounded Damerau-Levenshtein
 * distance plus separator/confusable normalization (`react_router` vs `react-router`,
 * `1odash` vs `lodash`).
 */
import type { CatalogRecord } from "./types.js";

export type TyposquatMatch = {
  record_id: string;
  canonical_name: string;
  matched_package: string;
  distance: number;
  reason: string;
};

function normalizeConfusables(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[_.-]+/g, "")
    .replace(/0/g, "o")
    .replace(/1/g, "l");
}

/** Bounded optimal string alignment (Damerau-Levenshtein) returning `maxDist + 1` on early exit. */
export function damerauDistance(a: string, b: string, maxDist = 2): number {
  if (a === b) return 0;
  const la = a.length;
  const lb = b.length;
  if (Math.abs(la - lb) > maxDist) return maxDist + 1;
  if (la === 0) return lb;
  if (lb === 0) return la;

  const dp: number[][] = Array.from({ length: la + 1 }, () => new Array<number>(lb + 1).fill(0));
  for (let i = 0; i <= la; i += 1) dp[i]![0] = i;
  for (let j = 0; j <= lb; j += 1) dp[0]![j] = j;

  for (let i = 1; i <= la; i += 1) {
    let rowMin = maxDist + 1;
    for (let j = 1; j <= lb; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let val = Math.min(dp[i - 1]![j]! + 1, dp[i]![j - 1]! + 1, dp[i - 1]![j - 1]! + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        val = Math.min(val, dp[i - 2]![j - 2]! + 1);
      }
      dp[i]![j] = val;
      if (val < rowMin) rowMin = val;
    }
    if (rowMin > maxDist) return maxDist + 1;
  }
  return dp[la]![lb]!;
}

type PackageEntry = {
  pkg: string;
  skeleton: string;
  recordId: string;
  name: string;
};

const packageIndexCache = new WeakMap<CatalogRecord[], PackageEntry[]>();

function packageEntries(records: CatalogRecord[]): PackageEntry[] {
  const cached = packageIndexCache.get(records);
  if (cached) return cached;
  const seen = new Set<string>();
  const entries: PackageEntry[] = [];
  for (const r of records) {
    const candidates = [
      r.external_ids?.npm_package,
      r.external_ids?.pypi_package,
      r.external_ids?.crates_crate,
      r.id.includes(":") ? r.id.split(":")[1] : r.id,
    ];
    for (const raw of candidates) {
      const pkg = raw?.trim().toLowerCase();
      if (!pkg || pkg.length < 3 || seen.has(pkg)) continue;
      seen.add(pkg);
      entries.push({
        pkg,
        skeleton: normalizeConfusables(pkg),
        recordId: r.id,
        name: r.name,
      });
    }
  }
  packageIndexCache.set(records, entries);
  return entries;
}

/** Find canonical catalog packages suspiciously close to an unknown proposed name. */
export function findTyposquatCandidates(
  records: CatalogRecord[],
  unknownName: string,
  maxResults = 3,
): TyposquatMatch[] {
  const needle = unknownName.trim().toLowerCase();
  if (needle.length < 3) return [];
  const needleSkeleton = normalizeConfusables(needle);
  const maxDist = needle.length <= 5 ? 1 : 2;
  const matches: TyposquatMatch[] = [];
  const seenIds = new Set<string>();

  for (const entry of packageEntries(records)) {
    if (entry.pkg === needle) continue;
    if (seenIds.has(entry.recordId)) continue;
    if (entry.skeleton === needleSkeleton) {
      seenIds.add(entry.recordId);
      matches.push({
        record_id: entry.recordId,
        canonical_name: entry.name,
        matched_package: entry.pkg,
        distance: 1,
        reason: `confusable spelling of "${entry.pkg}"`,
      });
      continue;
    }
    const dist = damerauDistance(needle, entry.pkg, maxDist);
    if (dist <= maxDist) {
      seenIds.add(entry.recordId);
      matches.push({
        record_id: entry.recordId,
        canonical_name: entry.name,
        matched_package: entry.pkg,
        distance: dist,
        reason: `edit distance ${dist} from "${entry.pkg}"`,
      });
    }
  }

  return matches
    .sort((a, b) => a.distance - b.distance || a.matched_package.localeCompare(b.matched_package))
    .slice(0, maxResults);
}
