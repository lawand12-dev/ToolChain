#!/usr/bin/env node
/**
 * Freshness stagger draft (staging only).
 *
 * Reads `generated/catalog.json` read-only, buckets verification expiries
 * (`last_verified_at + review_interval_days`) by week over the next 365
 * days, quantifies the synchronized-expiry cliff (max records expiring in
 * any 7-day window), and writes a deterministic hash-based proposal for
 * `review_interval_days` per record to
 * `staging/freshness-stagger/<as-of>.json` for human review.
 * Never mutates catalog records or knowledge files.
 *
 * Proposed tiers (all within the enforced 30..365-day bounds):
 * - urgent   30..60d:  popular (score >= 2 across collection memberships
 *   and eval `expected_ids`) or high-risk (security advisories present via
 *   `security.advisories` / `links.security_advisories` / `links.advisories`,
 *   or a present lifecycle status other than `active`).
 * - stable  270..365d: engineering_resource / language kind, `resource:`
 *   id prefix, or a docs/documentation category token.
 * - standard  90..180d: everything else.
 * The proposed value is `min + (stableHash(id) mod span)` (FNV-1a 32-bit,
 * no `Math.random`), so re-runs are byte-stable.
 *
 * Usage: npx tsx scripts/draft-freshness-stagger.ts [--as-of YYYY-MM-DD]
 *        [--catalog PATH] [--collections PATH] [--evals-dir DIR]
 *        [--out PATH] [--window-days N]
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { CatalogRecord } from "@toolchain-run/catalog-schema/types";

export const DEFAULT_CATALOG_PATH = "generated/catalog.json";
export const DEFAULT_COLLECTIONS_PATH = "generated/indexes/collections.json";
export const DEFAULT_EVALS_DIR = "evals";
export const WINDOW_DAYS = 365;
/** Hard cap for `--window-days`; larger windows allocate unbounded weekly buckets. */
export const MAX_WINDOW_DAYS = 3650;
export const POPULARITY_THRESHOLD = 2;
export const MIN_INTERVAL_DAYS = 30;
export const MAX_INTERVAL_DAYS = 365;

export type Tier = "urgent" | "standard" | "stable";

export const TIER_RANGES: Record<Tier, readonly [number, number]> = {
  urgent: [30, 60],
  standard: [90, 180],
  stable: [270, 365],
};

export type HashFn = (value: string) => number;

/** Minimal structural record shape; full `CatalogRecord` satisfies it. */
export type FreshnessRecordInput = {
  id: string;
  kind?: string | null;
  subcategory?: string | null;
  primary_category?: string | null;
  lifecycle?: { status?: string | null; checked_at?: string | null } | null;
  verification?: {
    last_verified_at?: string | null;
    review_interval_days?: number | null;
  } | null;
  security?: { advisories?: readonly unknown[] | null } | null;
  links?: {
    security_advisories?: string | null;
    advisories?: string | null;
  } | null;
};

const DAY_MS = 24 * 60 * 60 * 1000;

const compareStrings = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * FNV-1a 32-bit hash of `value` as an unsigned integer.
 * Stable across runs and platforms (no `Math.random`, no seed).
 */
export function stableHash(value: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash >>> 0;
}

/** Alias for {@link stableHash}. */
export const hashString = stableHash;

/**
 * Parse a full `YYYY-MM-DD` string as UTC-midnight epoch ms. The whole
 * (trimmed) string must match (anchored, calendar-exact as in catalog-core
 * `isRealCalendarDate`): trailing garbage such as `2026-01-01garbage` or a
 * time suffix is rejected, as are calendrically invalid dates such as
 * `2026-02-30` (no silent rollover into March). Returns `null` for missing,
 * malformed, or invalid dates.
 */
export function parseDateOnly(value: string | null | undefined): number | null {
  if (!value) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  const ms = Date.UTC(year, month - 1, day);
  const date = new Date(ms);
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }
  return ms;
}

/** Format epoch ms as `YYYY-MM-DD` (UTC). */
export function formatDateOnly(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

/** Add whole days to a `YYYY-MM-DD` date. Throws on an invalid date. */
export function addDays(date: string, days: number): string {
  const ms = parseDateOnly(date);
  if (ms === null) throw new Error(`invalid date: ${date}`);
  return formatDateOnly(ms + Math.round(days) * DAY_MS);
}

/** Whole days from `from` to `to` (both `YYYY-MM-DD`); `null` if either is invalid. */
export function daysBetween(from: string, to: string): number | null {
  const fromMs = parseDateOnly(from);
  const toMs = parseDateOnly(to);
  if (fromMs === null || toMs === null) return null;
  return Math.round((toMs - fromMs) / DAY_MS);
}

function validIntervalDays(value: unknown): number | null {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) return null;
  return Math.round(value);
}

/**
 * Verification date with the same fallback as catalog-core `recordFreshness`,
 * except that a blank (`""`/whitespace-only) `last_verified_at` counts as
 * missing and falls back to `lifecycle.checked_at` (`??` alone would keep
 * `""` and block the fallback).
 */
export function lastVerifiedAt(record: FreshnessRecordInput): string | null {
  const candidates = [record.verification?.last_verified_at, record.lifecycle?.checked_at];
  for (const raw of candidates) {
    if (typeof raw === "string" && raw.trim()) return raw.trim().slice(0, 10);
  }
  return null;
}

/** Current review interval in days, or `null` when missing/invalid. */
export function currentIntervalDays(record: FreshnessRecordInput): number | null {
  return validIntervalDays(record.verification?.review_interval_days);
}

/** Expiry date (`lastVerified + intervalDays`) as `YYYY-MM-DD`, or `null`. */
export function expiryDateFor(
  lastVerified: string | null | undefined,
  intervalDays: number | null | undefined,
): string | null {
  const verifiedMs = parseDateOnly(lastVerified);
  const interval = validIntervalDays(intervalDays);
  if (verifiedMs === null || interval === null) return null;
  return formatDateOnly(verifiedMs + interval * DAY_MS);
}

function urgentReasons(record: FreshnessRecordInput, popularityScore: number): string[] {
  const reasons: string[] = [];
  if (popularityScore >= POPULARITY_THRESHOLD) {
    reasons.push(`popularity:${popularityScore}>=${POPULARITY_THRESHOLD}`);
  }
  if ((record.security?.advisories?.length ?? 0) > 0) {
    reasons.push("security.advisories:present");
  }
  if (record.links?.security_advisories?.trim()) {
    reasons.push("links.security_advisories:present");
  }
  if (record.links?.advisories?.trim()) {
    reasons.push("links.advisories:present");
  }
  const status = record.lifecycle?.status;
  if (status && status !== "active") {
    reasons.push(`lifecycle:${status}`);
  }
  return reasons;
}

function stableReasons(record: FreshnessRecordInput): string[] {
  const reasons: string[] = [];
  if (record.kind === "engineering_resource") reasons.push("stable:kind:engineering_resource");
  if (record.kind === "language") reasons.push("stable:kind:language");
  if (record.id.startsWith("resource:")) reasons.push("stable:id_prefix:resource:");
  const tokens = `${record.subcategory ?? ""} ${record.primary_category ?? ""}`
    .toLowerCase()
    .split(/[^a-z]+/u)
    .filter(Boolean);
  if (tokens.includes("doc") || tokens.includes("docs") || tokens.includes("documentation")) {
    reasons.push("stable:category:docs");
  }
  return reasons;
}

/** Classify a record into a review tier. Urgent wins over stable. */
export function classifyTier(
  record: FreshnessRecordInput,
  popularityScore = 0,
): { tier: Tier; reasons: string[] } {
  const urgent = urgentReasons(record, popularityScore);
  if (urgent.length > 0) return { tier: "urgent", reasons: urgent };
  const stable = stableReasons(record);
  if (stable.length > 0) return { tier: "stable", reasons: stable };
  return { tier: "standard", reasons: ["standard:default"] };
}

/** True when any security-advisory signal is present on the record. */
export function hasSecurityAdvisories(record: FreshnessRecordInput): boolean {
  return (
    (record.security?.advisories?.length ?? 0) > 0 ||
    Boolean(record.links?.security_advisories?.trim()) ||
    Boolean(record.links?.advisories?.trim())
  );
}

/**
 * Proposed `review_interval_days` for a record: deterministic hash of the id
 * mapped into the record's tier range. `hashFn` is injectable for tests and
 * defaults to {@link stableHash}; negative or fractional hashes are normalized.
 */
export function proposeInterval(
  record: FreshnessRecordInput,
  popularityScore = 0,
  hashFn: HashFn = stableHash,
): number {
  const { tier } = classifyTier(record, popularityScore);
  const [min, max] = TIER_RANGES[tier];
  const span = max - min + 1;
  const raw = hashFn(record.id);
  const hash = Number.isFinite(raw) ? Math.floor(raw) : 0;
  const offset = ((hash % span) + span) % span;
  return min + offset;
}

export type ExpiryBucket = {
  index: number;
  weekStart: string;
  weekEnd: string;
  count: number;
  recordIds: string[];
};

export type ExpiryBucketsResult = {
  asOf: string;
  windowDays: number;
  windowStart: string;
  /** Exclusive end: `asOf + windowDays`. In-window offsets are `0..windowDays-1`. */
  windowEndExclusive: string;
  totalRecords: number;
  bucketed: number;
  overdue: number;
  beyondWindow: number;
  skipped: {
    total: number;
    missingDate: number;
    invalidDate: number;
    missingInterval: number;
    invalidInterval: number;
  };
  buckets: ExpiryBucket[];
  maxWeekCount: number;
  maxWeekBucket: ExpiryBucket | null;
  maxRolling7DayCount: number;
  maxRolling7DayWindow: { start: string; end: string; count: number } | null;
};

export type ExpiryBucketsOptions = {
  windowDays?: number;
  /**
   * Proposed intervals by record id; overrides the record's current interval
   * for the expiry computation only. The cohort is defined by the *current*
   * interval: records missing/invalid there are skipped even when an
   * override supplies an interval, so before/after bucket populations are
   * the same record set (honest cliff comparison).
   */
  intervals?: ReadonlyMap<string, number> | Readonly<Record<string, number>>;
};

function intervalOverride(
  intervals: ExpiryBucketsOptions["intervals"],
  id: string,
): number | undefined {
  if (!intervals) return undefined;
  return intervals instanceof Map
    ? intervals.get(id)
    : Object.hasOwn(intervals, id)
      ? (intervals as Readonly<Record<string, number>>)[id]
      : undefined;
}

/**
 * Bucket record expiries into 7-day windows anchored at `asOf` over the next
 * `windowDays` days (default 365). Also reports the cliff: the largest
 * aligned week count and the largest rolling any-7-consecutive-days count.
 * Records already expired before `asOf` count as `overdue`; records with a
 * missing/invalid date or interval count under `skipped` (date checked first).
 * Cohort eligibility uses the record's *current* interval: an `intervals`
 * override changes the expiry day but never adds a record that was skipped
 * for a missing/invalid current interval, so before/after populations match.
 */
export function expiryBuckets(
  records: readonly FreshnessRecordInput[],
  asOf: string,
  options: ExpiryBucketsOptions = {},
): ExpiryBucketsResult {
  const asOfMs = parseDateOnly(asOf);
  if (asOfMs === null) throw new Error(`invalid --as-of date: ${asOf}`);
  const requestedWindowDays = options.windowDays ?? WINDOW_DAYS;
  if (!Number.isFinite(requestedWindowDays) || requestedWindowDays > MAX_WINDOW_DAYS) {
    throw new Error(`--window-days must be <= ${MAX_WINDOW_DAYS} (got ${requestedWindowDays})`);
  }
  const windowDays = Math.max(1, Math.floor(requestedWindowDays));
  const bucketCount = Math.ceil(windowDays / 7);
  const buckets: ExpiryBucket[] = Array.from({ length: bucketCount }, (_, index) => {
    const startMs = asOfMs + index * 7 * DAY_MS;
    const endOffset = Math.min((index + 1) * 7, windowDays) - 1;
    return {
      index,
      weekStart: formatDateOnly(startMs),
      weekEnd: formatDateOnly(asOfMs + endOffset * DAY_MS),
      count: 0,
      recordIds: [],
    };
  });

  const skipped = {
    total: 0,
    missingDate: 0,
    invalidDate: 0,
    missingInterval: 0,
    invalidInterval: 0,
  };
  let overdue = 0;
  let beyondWindow = 0;
  const inWindowOffsets: number[] = [];

  for (const record of records) {
    const lastVerified = lastVerifiedAt(record);
    if (lastVerified === null) {
      skipped.missingDate += 1;
      skipped.total += 1;
      continue;
    }
    const verifiedMs = parseDateOnly(lastVerified);
    if (verifiedMs === null) {
      skipped.invalidDate += 1;
      skipped.total += 1;
      continue;
    }
    // Cohort is defined by the current interval (checked before any
    // override): a record missing/invalid there is skipped in both the
    // before and after populations, even if an override supplies a value.
    const currentIntervalRaw = record.verification?.review_interval_days;
    if (currentIntervalRaw === undefined || currentIntervalRaw === null) {
      skipped.missingInterval += 1;
      skipped.total += 1;
      continue;
    }
    const currentInterval = validIntervalDays(currentIntervalRaw);
    if (currentInterval === null) {
      skipped.invalidInterval += 1;
      skipped.total += 1;
      continue;
    }
    const override = intervalOverride(options.intervals, record.id);
    const interval = validIntervalDays(override ?? currentInterval);
    if (interval === null) {
      skipped.invalidInterval += 1;
      skipped.total += 1;
      continue;
    }
    const expiryMs = verifiedMs + interval * DAY_MS;
    const offset = Math.round((expiryMs - asOfMs) / DAY_MS);
    if (offset < 0) {
      overdue += 1;
      continue;
    }
    if (offset >= windowDays) {
      beyondWindow += 1;
      continue;
    }
    const bucket = buckets[Math.floor(offset / 7)] as ExpiryBucket;
    bucket.count += 1;
    bucket.recordIds.push(record.id);
    inWindowOffsets.push(offset);
  }

  for (const bucket of buckets) bucket.recordIds.sort(compareStrings);

  let maxWeekBucket: ExpiryBucket | null = null;
  for (const bucket of buckets) {
    if (maxWeekBucket === null || bucket.count > maxWeekBucket.count) maxWeekBucket = bucket;
  }

  inWindowOffsets.sort((a, b) => a - b);
  let maxRolling7DayCount = 0;
  let maxRolling7DayWindow: ExpiryBucketsResult["maxRolling7DayWindow"] = null;
  let right = 0;
  for (let left = 0; left < inWindowOffsets.length; left += 1) {
    if (right < left) right = left;
    while (
      right < inWindowOffsets.length &&
      (inWindowOffsets[right] as number) - (inWindowOffsets[left] as number) < 7
    ) {
      right += 1;
    }
    const count = right - left;
    if (count > maxRolling7DayCount) {
      const startOffset = inWindowOffsets[left] as number;
      maxRolling7DayCount = count;
      maxRolling7DayWindow = {
        start: formatDateOnly(asOfMs + startOffset * DAY_MS),
        end: formatDateOnly(asOfMs + (startOffset + 6) * DAY_MS),
        count,
      };
    }
  }

  const bucketed = inWindowOffsets.length;
  return {
    asOf,
    windowDays,
    windowStart: asOf,
    windowEndExclusive: formatDateOnly(asOfMs + windowDays * DAY_MS),
    totalRecords: records.length,
    bucketed,
    overdue,
    beyondWindow,
    skipped,
    buckets,
    maxWeekCount: maxWeekBucket?.count ?? 0,
    maxWeekBucket,
    maxRolling7DayCount,
    maxRolling7DayWindow,
  };
}

export type PopularityBreakdown = {
  score: number;
  collections: number;
  evals: number;
};

/**
 * Count popularity from collection memberships and eval rows.
 * Each collection contributes at most 1 per member id (deduped within the
 * collection) and each eval row at most 1 per `expected_ids` id (deduped
 * within the row) — the same per-source dedupe as report-perfect's
 * `buildPopularity`. The same id in different collections/rows counts once
 * per collection/row.
 */
export function computePopularityBreakdown(
  collections: unknown,
  evalRows: Iterable<unknown>,
): Map<string, PopularityBreakdown> {
  const popularity = new Map<string, PopularityBreakdown>();
  const entryFor = (id: string): PopularityBreakdown => {
    let entry = popularity.get(id);
    if (!entry) {
      entry = { score: 0, collections: 0, evals: 0 };
      popularity.set(id, entry);
    }
    return entry;
  };

  if (Array.isArray(collections)) {
    for (const collection of collections) {
      if (!isRecord(collection) || !Array.isArray(collection["members"])) continue;
      const memberIds = new Set<string>();
      for (const member of collection["members"]) {
        const id =
          typeof member === "string"
            ? member
            : isRecord(member) && typeof member["id"] === "string"
              ? member["id"]
              : null;
        if (id) memberIds.add(id);
      }
      for (const id of memberIds) {
        const entry = entryFor(id);
        entry.collections += 1;
        entry.score += 1;
      }
    }
  }

  for (const row of evalRows) {
    if (!isRecord(row) || !Array.isArray(row["expected_ids"])) continue;
    const rowIds = new Set<string>();
    for (const id of row["expected_ids"]) {
      if (typeof id === "string" && id) rowIds.add(id);
    }
    for (const id of rowIds) {
      const entry = entryFor(id);
      entry.evals += 1;
      entry.score += 1;
    }
  }
  return popularity;
}

/** Plain popularity scores (per-collection deduped memberships + per-row deduped eval ids). */
export function computePopularity(
  collections: unknown,
  evalRows: Iterable<unknown>,
): Map<string, number> {
  const breakdown = computePopularityBreakdown(collections, evalRows);
  return new Map([...breakdown.entries()].map(([id, entry]) => [id, entry.score]));
}

export type StaggerDraftEntry = {
  id: string;
  kind: string | null;
  tier: Tier;
  reasons: string[];
  popularity_score: number;
  popularity_collections: number;
  popularity_evals: number;
  lifecycle_status: string | null;
  has_security_advisories: boolean;
  last_verified_at: string | null;
  current_review_interval_days: number | null;
  proposed_review_interval_days: number;
  current_expiry: string | null;
  proposed_expiry: string | null;
};

export type BucketSummary = {
  buckets: { index: number; week_start: string; week_end: string; count: number }[];
  max_week_count: number;
  max_week_start: string | null;
  max_rolling_7day_count: number;
  max_rolling_7day_window: { start: string; end: string; count: number } | null;
  bucketed: number;
  overdue: number;
  beyond_window: number;
  skipped: ExpiryBucketsResult["skipped"];
};

/** Compact before/after bucket summary for the draft file. */
export function summarizeBuckets(result: ExpiryBucketsResult): BucketSummary {
  return {
    buckets: result.buckets.map((bucket) => ({
      index: bucket.index,
      week_start: bucket.weekStart,
      week_end: bucket.weekEnd,
      count: bucket.count,
    })),
    max_week_count: result.maxWeekCount,
    max_week_start: result.maxWeekBucket?.weekStart ?? null,
    max_rolling_7day_count: result.maxRolling7DayCount,
    max_rolling_7day_window: result.maxRolling7DayWindow,
    bucketed: result.bucketed,
    overdue: result.overdue,
    beyond_window: result.beyondWindow,
    skipped: result.skipped,
  };
}

export type StaggerDraft = {
  as_of: string;
  generated_by: string;
  source: {
    catalog: string;
    collections: string;
    evals_dir: string;
    eval_files: string[];
  };
  window_days: number;
  window_end_exclusive: string;
  popularity_threshold: number;
  tier_ranges: Record<Tier, [number, number]>;
  summary: {
    total_records: number;
    tier_counts: Record<Tier, number>;
    before: BucketSummary;
    after: BucketSummary;
    cliff: {
      max_week_before: number;
      max_week_after: number;
      max_week_reduction: number;
      max_rolling_7day_before: number;
      max_rolling_7day_after: number;
      max_rolling_7day_reduction: number;
    };
  };
  records: StaggerDraftEntry[];
};

export type StaggerDraftOptions = {
  hashFn?: HashFn;
  windowDays?: number;
  source?: StaggerDraft["source"];
};

/**
 * Build the full stagger draft from records and popularity data.
 * Pure: input records are never mutated or reordered in place.
 * The before/after bucket summaries share one cohort (records with a valid
 * date and a valid *current* interval): records missing a current interval
 * still receive a proposal in `records`, but are excluded from both bucket
 * populations so the cliff comparison is like-for-like.
 */
export function buildStaggerDraft(
  records: readonly FreshnessRecordInput[],
  popularity:
    | ReadonlyMap<string, PopularityBreakdown | number>
    | Readonly<Record<string, PopularityBreakdown | number>>,
  asOf: string,
  options: StaggerDraftOptions = {},
): StaggerDraft {
  if (parseDateOnly(asOf) === null) throw new Error(`invalid --as-of date: ${asOf}`);
  const hashFn = options.hashFn ?? stableHash;
  const windowDays = options.windowDays ?? WINDOW_DAYS;
  const popularityFor = (id: string): PopularityBreakdown => {
    const raw =
      popularity instanceof Map
        ? popularity.get(id)
        : Object.hasOwn(popularity, id)
          ? (popularity as Readonly<Record<string, PopularityBreakdown | number>>)[id]
          : undefined;
    if (typeof raw === "number") {
      return { score: raw, collections: 0, evals: 0 };
    }
    return raw ?? { score: 0, collections: 0, evals: 0 };
  };

  const sorted = [...records].sort((a, b) => compareStrings(a.id, b.id));
  const tierCounts: Record<Tier, number> = { urgent: 0, standard: 0, stable: 0 };
  const proposedById = new Map<string, number>();
  const entries: StaggerDraftEntry[] = sorted.map((record) => {
    const pop = popularityFor(record.id);
    const { tier, reasons } = classifyTier(record, pop.score);
    tierCounts[tier] += 1;
    const proposed = proposeInterval(record, pop.score, hashFn);
    proposedById.set(record.id, proposed);
    const current = currentIntervalDays(record);
    const lastVerified = lastVerifiedAt(record);
    return {
      id: record.id,
      kind: record.kind ?? null,
      tier,
      reasons,
      popularity_score: pop.score,
      popularity_collections: pop.collections,
      popularity_evals: pop.evals,
      lifecycle_status: record.lifecycle?.status ?? null,
      has_security_advisories: hasSecurityAdvisories(record),
      last_verified_at: lastVerified,
      current_review_interval_days: current,
      proposed_review_interval_days: proposed,
      current_expiry: expiryDateFor(lastVerified, current),
      proposed_expiry: expiryDateFor(lastVerified, proposed),
    };
  });

  const before = expiryBuckets(records, asOf, { windowDays });
  const after = expiryBuckets(records, asOf, { windowDays, intervals: proposedById });
  const beforeSummary = summarizeBuckets(before);
  const afterSummary = summarizeBuckets(after);

  return {
    as_of: asOf,
    generated_by: "scripts/draft-freshness-stagger.ts",
    source: options.source ?? {
      catalog: DEFAULT_CATALOG_PATH,
      collections: DEFAULT_COLLECTIONS_PATH,
      evals_dir: DEFAULT_EVALS_DIR,
      eval_files: [],
    },
    window_days: windowDays,
    window_end_exclusive: addDays(asOf, windowDays),
    popularity_threshold: POPULARITY_THRESHOLD,
    tier_ranges: {
      urgent: [...TIER_RANGES.urgent] as [number, number],
      standard: [...TIER_RANGES.standard] as [number, number],
      stable: [...TIER_RANGES.stable] as [number, number],
    },
    summary: {
      total_records: records.length,
      tier_counts: tierCounts,
      before: beforeSummary,
      after: afterSummary,
      cliff: {
        max_week_before: before.maxWeekCount,
        max_week_after: after.maxWeekCount,
        max_week_reduction: before.maxWeekCount - after.maxWeekCount,
        max_rolling_7day_before: before.maxRolling7DayCount,
        max_rolling_7day_after: after.maxRolling7DayCount,
        max_rolling_7day_reduction: before.maxRolling7DayCount - after.maxRolling7DayCount,
      },
    },
    records: entries,
  };
}

/** Default staging output path for a given as-of date. */
export function defaultOutPath(asOf: string): string {
  return join("staging", "freshness-stagger", `${asOf}.json`);
}

export type CliArgs = {
  asOf: string;
  catalogPath: string;
  collectionsPath: string;
  evalsDir: string;
  outPath: string;
  windowDays: number;
  help: boolean;
};

function flagValue(
  argv: string[],
  index: number,
  flag: string,
  inline: string | undefined,
): string {
  if (inline !== undefined) return inline;
  const next = argv[index + 1];
  if (next === undefined) throw new Error(`${flag} requires a value`);
  return next;
}

function requireValidDate(value: string, flag: string): string {
  if (parseDateOnly(value) === null) {
    throw new Error(`${flag} must be a valid YYYY-MM-DD date (got ${value})`);
  }
  return value.slice(0, 10);
}

export function parseCliArgs(argv: string[]): CliArgs {
  const args: CliArgs = {
    asOf: new Date().toISOString().slice(0, 10),
    catalogPath: DEFAULT_CATALOG_PATH,
    collectionsPath: DEFAULT_COLLECTIONS_PATH,
    evalsDir: DEFAULT_EVALS_DIR,
    outPath: "",
    windowDays: WINDOW_DAYS,
    help: false,
  };
  let positionalSeen = false;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i] as string;
    if (!arg.startsWith("-")) {
      if (positionalSeen) throw new Error(`unexpected argument: ${arg}`);
      positionalSeen = true;
      args.asOf = requireValidDate(arg, "positional date");
      continue;
    }
    const eq = arg.indexOf("=");
    const flag = eq >= 0 ? arg.slice(0, eq) : arg;
    const inline = eq >= 0 ? arg.slice(eq + 1) : undefined;
    switch (flag) {
      case "--as-of": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        args.asOf = requireValidDate(raw, "--as-of");
        break;
      }
      case "--catalog": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        if (!raw.trim()) throw new Error("--catalog requires a non-empty path");
        args.catalogPath = raw;
        break;
      }
      case "--collections": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        if (!raw.trim()) throw new Error("--collections requires a non-empty path");
        args.collectionsPath = raw;
        break;
      }
      case "--evals-dir": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        if (!raw.trim()) throw new Error("--evals-dir requires a non-empty directory");
        args.evalsDir = raw;
        break;
      }
      case "--out": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        if (!raw.trim()) throw new Error("--out requires a non-empty path");
        args.outPath = raw;
        break;
      }
      case "--window-days": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        const value = Number(raw);
        if (!Number.isInteger(value) || value < 1) {
          throw new Error(`--window-days must be a positive integer (got ${raw})`);
        }
        if (value > MAX_WINDOW_DAYS) {
          throw new Error(`--window-days must be <= ${MAX_WINDOW_DAYS} (got ${raw})`);
        }
        args.windowDays = value;
        break;
      }
      case "--help":
      case "-h":
        args.help = true;
        break;
      default:
        throw new Error(`unknown argument: ${arg}`);
    }
  }
  if (!args.outPath) args.outPath = defaultOutPath(args.asOf);
  return args;
}

const USAGE = `Usage: npx tsx scripts/draft-freshness-stagger.ts [--as-of YYYY-MM-DD] [--out PATH]

Buckets verification expiries from ${DEFAULT_CATALOG_PATH} by week over the
next 365 days from --as-of (default today UTC, or a positional YYYY-MM-DD),
quantifies the max records expiring in any 7-day window, and writes a
deterministic hash-based review_interval_days proposal (urgent popular /
high-risk 30-60d, standard 90-180d, stable docs/resources 270-365d) to
staging/freshness-stagger/<as-of>.json. Never mutates catalog records.

Options:
  --as-of <date>      Window start date (default today)
  --catalog <path>    Catalog JSON (default ${DEFAULT_CATALOG_PATH})
  --collections <p>   Collections index (default ${DEFAULT_COLLECTIONS_PATH})
  --evals-dir <dir>   Directory of eval *.jsonl files (default ${DEFAULT_EVALS_DIR})
  --out <path>        Output file (default staging/freshness-stagger/<as-of>.json)
  --window-days <N>   Forward window in days (default ${WINDOW_DAYS})
  --help              Show this help`;

export function printUsage(): void {
  process.stdout.write(`${USAGE}\n`);
}

function readEvalRows(evalsDir: string): { rows: unknown[]; files: string[] } {
  if (!existsSync(evalsDir)) {
    throw new Error(`missing evals directory ${evalsDir}`);
  }
  const files = readdirSync(evalsDir)
    .filter((name) => name.endsWith(".jsonl"))
    .sort(compareStrings);
  const rows: unknown[] = [];
  for (const file of files) {
    const path = join(evalsDir, file);
    const lines = readFileSync(path, "utf8").split("\n");
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i] as string;
      if (!line.trim()) continue;
      try {
        rows.push(JSON.parse(line) as unknown);
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        throw new Error(`${path}:${i + 1}: invalid JSONL (${message})`);
      }
    }
  }
  return { rows, files };
}

function main(argv: string[] = process.argv.slice(2)): void {
  const args = parseCliArgs(argv);
  if (args.help) {
    printUsage();
    return;
  }
  if (!existsSync(args.catalogPath)) {
    throw new Error(`Missing ${args.catalogPath}. Run npm run build:catalog first.`);
  }
  if (!existsSync(args.collectionsPath)) {
    throw new Error(`Missing ${args.collectionsPath}. Run npm run build:catalog first.`);
  }
  const records = JSON.parse(readFileSync(args.catalogPath, "utf8")) as CatalogRecord[];
  const collections: unknown = JSON.parse(readFileSync(args.collectionsPath, "utf8"));
  const { rows: evalRows, files: evalFiles } = readEvalRows(args.evalsDir);
  const popularity = computePopularityBreakdown(collections, evalRows);

  const draft = buildStaggerDraft(records, popularity, args.asOf, {
    windowDays: args.windowDays,
    source: {
      catalog: args.catalogPath,
      collections: args.collectionsPath,
      evals_dir: args.evalsDir,
      eval_files: evalFiles.map((file) => join(args.evalsDir, file)),
    },
  });

  mkdirSync(dirname(args.outPath), { recursive: true });
  writeFileSync(args.outPath, `${JSON.stringify(draft, null, 2)}\n`, "utf8");

  const cliff = draft.summary.cliff;
  const lines = [
    `as_of        ${args.asOf}`,
    `records      ${draft.summary.total_records}`,
    `tiers        urgent=${draft.summary.tier_counts.urgent} standard=${draft.summary.tier_counts.standard} stable=${draft.summary.tier_counts.stable}`,
    `cliff week   before=${cliff.max_week_before} after=${cliff.max_week_after} reduction=${cliff.max_week_reduction}`,
    `cliff rolling7 before=${cliff.max_rolling_7day_before} after=${cliff.max_rolling_7day_after} reduction=${cliff.max_rolling_7day_reduction}`,
    `before       bucketed=${draft.summary.before.bucketed} overdue=${draft.summary.before.overdue} beyond=${draft.summary.before.beyond_window} skipped=${draft.summary.before.skipped.total}`,
    `after        bucketed=${draft.summary.after.bucketed} overdue=${draft.summary.after.overdue} beyond=${draft.summary.after.beyond_window} skipped=${draft.summary.after.skipped.total}`,
    `file         ${args.outPath}`,
  ];
  process.stdout.write(`${lines.join("\n")}\n`);
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : "";
if (invokedPath && invokedPath === resolve(fileURLToPath(import.meta.url))) {
  try {
    main();
  } catch (err: unknown) {
    process.stderr.write(`error: ${err instanceof Error ? err.message : String(err)}\n`);
    process.exitCode = 1;
  }
}
