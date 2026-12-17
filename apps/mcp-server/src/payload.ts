/**
 * Wire-format contract for agent-facing payloads.
 *
 * Every tool result is compact JSON with a small token estimate, optional
 * field projection, and opaque cursor pagination. Cursors are base64url of the
 * integer offset, so they are stable across transports and cheap to echo back.
 */
import { estimateTokens } from "./format";

/** Encode a result offset as an opaque cursor the caller can pass back. */
export function encodeCursor(offset: number): string {
  return Buffer.from(String(offset), "utf8").toString("base64url");
}

/** Decode an opaque cursor; returns null for anything malformed. */
export function decodeCursor(cursor: string): number | null {
  try {
    const raw = Buffer.from(cursor, "base64url").toString("utf8");
    if (!/^\d+$/.test(raw)) return null;
    return Number(raw);
  } catch {
    return null;
  }
}

export type CursorEnvelope = {
  offset: number;
  filterHash?: string;
  catalogVersion?: string;
};

/** Version-2 cursor: binds offset to the filter set and catalog snapshot. */
export function encodeCursorV2(offset: number, filterHash: string, catalogVersion: string): string {
  return Buffer.from(
    JSON.stringify({ v: 2, o: offset, f: filterHash, c: catalogVersion }),
    "utf8",
  ).toString("base64url");
}

/** Decode a v2 envelope; legacy plain-integer cursors decode without binding. */
export function decodeCursorEnvelope(cursor: string): CursorEnvelope | null {
  const legacy = decodeCursor(cursor);
  if (legacy !== null) return { offset: legacy };
  try {
    const parsed = JSON.parse(Buffer.from(cursor, "base64url").toString("utf8")) as {
      v?: number;
      o?: number;
      f?: string;
      c?: string;
    };
    if (
      parsed.v !== 2 ||
      typeof parsed.o !== "number" ||
      !Number.isInteger(parsed.o) ||
      parsed.o < 0
    ) {
      return null;
    }
    return { offset: parsed.o, filterHash: parsed.f, catalogVersion: parsed.c };
  } catch {
    return null;
  }
}

export type ResolvedCursor = { offset: number; stale: boolean; reason?: string };

/** Resolve offset/cursor, flagging v2 cursors reused across filters or snapshots. */
export function resolveCursor(
  offset: number | undefined,
  cursor: string | undefined,
  expected?: { filterHash?: string; catalogVersion?: string },
): ResolvedCursor {
  if (!cursor) return { offset: Math.max(0, Math.trunc(offset ?? 0)), stale: false };
  const envelope = decodeCursorEnvelope(cursor);
  if (!envelope)
    return {
      offset: Math.max(0, Math.trunc(offset ?? 0)),
      stale: true,
      reason: "malformed cursor",
    };
  if (envelope.filterHash && expected?.filterHash && envelope.filterHash !== expected.filterHash) {
    return {
      offset: envelope.offset,
      stale: true,
      reason: "cursor was issued for different filters",
    };
  }
  if (
    envelope.catalogVersion &&
    expected?.catalogVersion &&
    envelope.catalogVersion !== expected.catalogVersion
  ) {
    return {
      offset: envelope.offset,
      stale: true,
      reason: "cursor was issued against a different catalog snapshot",
    };
  }
  return { offset: envelope.offset, stale: false };
}

/** Resolve an explicit offset or cursor (v1 or v2) into a non-negative integer offset. */
export function resolveOffset(offset?: number, cursor?: string): number {
  if (cursor) {
    const decoded = decodeCursorEnvelope(cursor);
    if (decoded !== null) return decoded.offset;
  }
  return Math.max(0, Math.trunc(offset ?? 0));
}

/** A requested projection field does not exist on the payload. */
export class UnknownProjectionFieldError extends Error {
  readonly fields: string[];
  readonly available: string[];

  constructor(fields: string[], available: string[]) {
    super(`unknown field${fields.length === 1 ? "" : "s"}: ${fields.join(", ")}`);
    this.name = "UnknownProjectionFieldError";
    this.fields = fields;
    this.available = available;
  }
}

function readPath(value: unknown, path: string[]): { found: boolean; value: unknown } {
  let current = value;
  for (const key of path) {
    if (!current || typeof current !== "object" || !Object.hasOwn(current, key)) {
      return { found: false, value: undefined };
    }
    current = (current as Record<string, unknown>)[key];
  }
  return { found: true, value: current };
}

const FORBIDDEN_PATH_SEGMENTS = new Set(["__proto__", "constructor", "prototype"]);

function writePath(target: Record<string, unknown>, path: string[], value: unknown): void {
  // Prototype-pollution guard: never traverse or assign through dunder
  // segments, even if a future catalog payload ever carried them.
  if (path.some((segment) => FORBIDDEN_PATH_SEGMENTS.has(segment))) return;
  let current = target;
  for (const key of path.slice(0, -1)) {
    const next = Object.hasOwn(current, key) ? current[key] : undefined;
    if (!next || typeof next !== "object" || Array.isArray(next)) {
      current[key] = {};
    }
    current = current[key] as Record<string, unknown>;
  }
  current[path[path.length - 1] as string] = value;
}

function projectObject(
  value: Record<string, unknown>,
  fields: string[][],
): { projected: Record<string, unknown>; missing: string[][] } {
  const projected: Record<string, unknown> = {};
  const missing: string[][] = [];
  for (const path of fields) {
    const result = readPath(value, path);
    if (!result.found) {
      missing.push(path);
      continue;
    }
    writePath(projected, path, result.value);
  }
  // Snapshot identity is not a caller-selectable field: dropping it would make
  // cached payloads unattributable.
  if (Object.hasOwn(value, "catalog")) projected["catalog"] = value["catalog"];
  return { projected, missing };
}

function topLevelKeys(value: unknown): string[] {
  if (Array.isArray(value)) {
    const keys = new Set<string>();
    for (const item of value) {
      if (item && typeof item === "object") for (const key of Object.keys(item)) keys.add(key);
    }
    return [...keys];
  }
  if (!value || typeof value !== "object") return [];
  const record = value as Record<string, unknown>;
  if (Array.isArray(record["items"])) return topLevelKeys(record["items"]);
  return Object.keys(record);
}

/**
 * Project fields, including dotted paths (`license.spdx`). On list payloads
 * (`{ items: [...] }`) the same projection applies to every item, so callers
 * can request a token-light card. Throws when no projected value matches.
 */
export function projectFields<T>(value: T, fields?: string[]): T {
  if (!fields?.length) return value;
  const paths = fields.map((field) => field.split(".").filter(Boolean));
  const available = topLevelKeys(value);

  if (Array.isArray(value)) {
    const missing: string[][] = [];
    const projected = value.map((item) => {
      if (!item || typeof item !== "object") return item;
      const result = projectObject(item as Record<string, unknown>, paths);
      for (const path of result.missing) missing.push(path);
      return result.projected;
    });
    const neverFound = paths.filter((path) =>
      missing.some((miss) => miss.join(".") === path.join(".")),
    );
    const foundSomewhere = neverFound.filter(
      (path) => !value.some((item) => item && readPath(item, path).found),
    );
    if (foundSomewhere.length) {
      throw new UnknownProjectionFieldError(
        foundSomewhere.map((path) => path.join(".")),
        available,
      );
    }
    return projected as T;
  }

  if (!value || typeof value !== "object") return value;
  const record = value as Record<string, unknown>;
  if (Array.isArray(record["items"])) {
    const items = record["items"] as unknown[];
    const projectedItems = projectFields(items, fields);
    return { ...record, items: projectedItems } as T;
  }
  const result = projectObject(record, paths);
  if (result.missing.length) {
    throw new UnknownProjectionFieldError(
      result.missing.map((path) => path.join(".")),
      available,
    );
  }
  return result.projected as T;
}

/**
 * Attach a token estimate to a payload that has no `tokens_est` yet.
 * Measured on the payload without the field, which is within a token or two.
 */
export function withTokenEstimate<T extends Record<string, unknown>>(
  out: T,
): T & { tokens_est: number } {
  if (typeof out["tokens_est"] === "number") return out as T & { tokens_est: number };
  return { ...out, tokens_est: estimateTokens(JSON.stringify(out)) };
}

/** Default soft budget: keeps a single tool result well under client warnings. */
export const DEFAULT_MAX_TOKENS = 3000;

type ArraySlot = { path: string; array: unknown[] };

function findArrays(value: unknown, path: string, out: ArraySlot[]): void {
  if (Array.isArray(value)) {
    out.push({ path, array: value });
    value.forEach((item, index) => {
      findArrays(item, `${path}[${index}]`, out);
    });
    return;
  }
  if (!value || typeof value !== "object") return;
  for (const [key, child] of Object.entries(value)) {
    findArrays(child, path ? `${path}.${key}` : key, out);
  }
}

/** Last `.`-segment of an array path, minus any `[i]` index suffix. */
function arrayKeyOf(path: string): string {
  const seg = path.split(".").pop() ?? "";
  return seg.replace(/\[\d+\]$/, "");
}

function singularToken(token: string): string {
  return token.length > 2 && token.endsWith("s") && !token.endsWith("ss")
    ? token.slice(0, -1)
    : token;
}

/**
 * Name affinity between a count field and an array key: `pitfall_count`
 * matches `pitfalls`, `summary.lock_drift_count` matches `lock_findings`,
 * `resolved_count` matches `resolved_dependencies`. Token-based (after
 * singularizing), so coincidental length equality alone never suffices.
 */
function countMatchesArray(field: string, arrayKey: string): boolean {
  const base = field.replace(/_(count|total)$/, "");
  const baseTokens = base.split("_").map(singularToken);
  const arrTokens = arrayKey.split("_").map(singularToken);
  if (baseTokens.join("_") === arrTokens.join("_")) return true;
  return baseTokens.some((token) => token.length > 2 && arrTokens.includes(token));
}

/**
 * Trim array tails until the payload fits the token budget.
 *
 * Trimming whole array items keeps the JSON valid, unlike cutting text.
 * Arrays aligned with a top-level `ids` list are trimmed together so the
 * payload never claims more IDs than values. The result records `truncated`,
 * per-array `dropped` counts, and a `truncation` summary (`dropped` total
 * plus a recovery hint; `next_offset` when the payload carries an offset and
 * a top-level array lost its tail), and `over_budget` when even one item per
 * array cannot fit. Metadata arrays are the last resort, not the first.
 * Top-level `count`/`total` fields that equalled a dropped array's original
 * length are rewritten to the surviving length, preserving the pre-trim
 * value as `total_count` when the caller did not already supply one.
 */
export function enforceBudget<T extends Record<string, unknown>>(
  out: T,
  maxTokens: number = DEFAULT_MAX_TOKENS,
): { payload: T; truncated: boolean } {
  const estimate = (value: unknown) => estimateTokens(JSON.stringify(value));
  if (estimate(out) <= maxTokens) return { payload: out, truncated: false };

  const originalArrayLengths = new Map<string, number>();
  for (const [key, value] of Object.entries(out)) {
    if (Array.isArray(value)) originalArrayLengths.set(key, value.length);
  }
  const outMeta =
    out["meta"] && typeof out["meta"] === "object" && !Array.isArray(out["meta"])
      ? (out["meta"] as Record<string, unknown>)
      : undefined;
  const outMetaReturned =
    typeof outMeta?.["returned"] === "number" ? outMeta["returned"] : undefined;
  const outMetaOffset = typeof outMeta?.["offset"] === "number" ? outMeta["offset"] : undefined;

  const current = structuredClone(out);
  const dropped: Record<string, number> = {};
  const maxBytes = maxTokens * 4;
  const itemBytes = (item: unknown) => JSON.stringify(item).length + 1;

  // Trim in chunks: each pass measures item sizes once, drops enough tail
  // items to cover the byte excess, then re-measures. The previous
  // one-item-at-a-time loop re-stringified the whole payload per item.
  for (let pass = 0; pass < 8; pass++) {
    const excess = Buffer.byteLength(JSON.stringify(current), "utf8") - maxBytes;
    if (excess <= 0) break;
    const slots: ArraySlot[] = [];
    findArrays(current, "", slots);
    const trimmable = slots.filter((slot) => slot.array.length > 1);
    if (trimmable.length === 0) break;

    const dropFrom = (slot: ArraySlot, count: number) => {
      const n = Math.min(count, slot.array.length - 1);
      if (n <= 0) return;
      slot.array.length -= n;
      dropped[slot.path] = (dropped[slot.path] ?? 0) + n;
    };

    const ids = Array.isArray(current["ids"]) ? (current["ids"] as unknown[]) : null;
    const aligned =
      ids && ids.length > 1
        ? trimmable.filter(
            (slot) =>
              !slot.path.includes(".") &&
              !slot.path.includes("[") &&
              slot.array.length === ids.length,
          )
        : [];
    if (aligned.length > 0) {
      const perStep = Math.max(
        1,
        aligned.reduce(
          (sum: number, slot) =>
            sum + slot.array.reduce((s: number, item) => s + itemBytes(item), 0),
          0,
        ) / (aligned[0]?.array.length ?? 1),
      );
      const count = Math.max(1, Math.ceil(excess / perStep));
      for (const slot of aligned) dropFrom(slot, count);
      continue;
    }

    const sized = trimmable
      .map((slot) => ({
        slot,
        avg: slot.array.reduce((s: number, item) => s + itemBytes(item), 0) / slot.array.length,
      }))
      .sort((a, b) => b.avg - a.avg);
    const largest = sized[0];
    if (!largest) break;
    dropFrom(largest.slot, Math.max(1, Math.ceil(excess / Math.max(1, largest.avg))));
  }

  const truncated = Object.keys(dropped).length > 0;

  // Honest counts: a top-level count/total that originally equalled a
  // dropped array's length must report the surviving length, with the
  // pre-trim value preserved as total_count (unless the caller already
  // supplied the full total there, e.g. a paged payload).
  const record = current as Record<string, unknown>;
  const survivingLength = (key: string) =>
    Array.isArray(record[key]) ? (record[key] as unknown[]).length : undefined;
  const arrayForCount = (value: unknown): string | undefined => {
    if (typeof value !== "number") return undefined;
    const candidates = [...originalArrayLengths.entries()]
      .filter(([key, length]) => length === value && (dropped[key] ?? 0) > 0)
      .map(([key]) => key);
    return (
      ["items", "playbooks", "results", "selected", "resources", "records", "collections"].find(
        (key) => candidates.includes(key),
      ) ?? candidates[0]
    );
  };
  let countArray: string | undefined;
  if (truncated) {
    countArray = arrayForCount(out["count"]);
    if (countArray) {
      record["count"] = survivingLength(countArray);
      if (typeof record["total_count"] !== "number") record["total_count"] = out["count"];
    }
    const totalArray = arrayForCount(out["total"]);
    if (totalArray) {
      record["total"] = survivingLength(totalArray);
      if (typeof record["total_count"] !== "number") record["total_count"] = out["total"];
    }
    // Search pages carry meta.returned beside a grand-total meta.total (and
    // meta.offset); only returned follows the surviving page.
    const meta = record["meta"];
    if (
      meta &&
      typeof meta === "object" &&
      !Array.isArray(meta) &&
      typeof outMetaReturned === "number" &&
      originalArrayLengths.get("items") === outMetaReturned &&
      (dropped["items"] ?? 0) > 0
    ) {
      (meta as Record<string, unknown>)["returned"] = survivingLength("items");
    }

    // Nested counts: any numeric field whose name affinity-matches a
    // dropped array and whose value equalled that array's original length
    // (e.g. `pitfall_count` beside `pitfalls`, `summary.resolved_count`
    // beside top-level `resolved_dependencies`) is rewritten to the
    // surviving length, preserving the original as `<field>_total`.
    // Grand-total fields (`total*`, `*_total` preservation slots, bare
    // `count`/`total`) never follow a dropped array. Ambiguous candidates
    // (several affinity-matching dropped arrays with different surviving
    // lengths) leave the field untouched.
    const originalSlots: ArraySlot[] = [];
    findArrays(out, "", originalSlots);
    const survivingList: ArraySlot[] = [];
    findArrays(current, "", survivingList);
    const survivingSlots = new Map(survivingList.map((slot) => [slot.path, slot.array]));
    const droppedArrays = originalSlots
      .filter((slot) => (dropped[slot.path] ?? 0) > 0)
      .map((slot) => ({
        path: slot.path,
        key: arrayKeyOf(slot.path),
        original: slot.array.length,
        surviving: survivingSlots.get(slot.path)?.length,
      }))
      .filter((entry) => entry.surviving !== undefined && entry.surviving !== entry.original);
    if (droppedArrays.length > 0) {
      const reconcileCounts = (orig: unknown, curr: unknown, path: string): void => {
        if (Array.isArray(orig) && Array.isArray(curr)) {
          orig.forEach((item, index) => {
            reconcileCounts(item, curr[index], `${path}[${index}]`);
          });
          return;
        }
        if (
          !orig ||
          typeof orig !== "object" ||
          Array.isArray(orig) ||
          !curr ||
          typeof curr !== "object" ||
          Array.isArray(curr)
        ) {
          return;
        }
        const origRecord = orig as Record<string, unknown>;
        const currRecord = curr as Record<string, unknown>;
        for (const [key, origValue] of Object.entries(origRecord)) {
          const fieldPath = path ? `${path}.${key}` : key;
          const currValue = currRecord[key];
          if (
            typeof origValue === "number" &&
            typeof currValue === "number" &&
            key !== "count" &&
            key !== "total" &&
            key !== "total_count" &&
            !key.endsWith("_total") &&
            !key.startsWith("total_")
          ) {
            const parentOf = (p: string): string => {
              const dot = p.lastIndexOf(".");
              return dot < 0 ? "" : p.slice(0, dot);
            };
            const matching = droppedArrays.filter(
              (entry) => entry.original === origValue && countMatchesArray(key, entry.key),
            );
            const sameParent = matching.filter((entry) => parentOf(entry.path) === path);
            const candidates = sameParent.length > 0 ? sameParent : matching;
            const survivingValues = new Set(candidates.map((entry) => entry.surviving));
            if (survivingValues.size === 1) {
              const surviving = [...survivingValues][0] as number;
              if (surviving !== origValue) {
                currRecord[key] = surviving;
                if (typeof currRecord[`${key}_total`] !== "number") {
                  currRecord[`${key}_total`] = origValue;
                }
              }
            }
          }
          reconcileCounts(origValue, currRecord[key], fieldPath);
        }
      };
      reconcileCounts(out, current, "");
    }
  }

  const overBudget = estimate(current) > maxTokens;
  if (!truncated && !overBudget) return { payload: out, truncated: false };

  // Recoverable truncation: when the payload itself carries an offset (a
  // paged list) and a top-level array lost its tail, the first dropped item
  // sits at offset + surviving length.
  const offsetBase = typeof out["offset"] === "number" ? out["offset"] : outMetaOffset;
  const recoverArray =
    countArray ??
    arrayForCount(out["total"]) ??
    Object.keys(dropped).find((key) => originalArrayLengths.has(key));
  const nextOffset =
    truncated && typeof offsetBase === "number" && recoverArray
      ? offsetBase + (survivingLength(recoverArray) ?? 0)
      : undefined;
  const totalDropped = Object.values(dropped).reduce((sum, n) => sum + n, 0);
  const hint =
    nextOffset !== undefined
      ? `Dropped items are recoverable: call again with offset=${nextOffset} (same filters) or raise max_tokens.`
      : overBudget && !truncated
        ? "Payload still exceeds max_tokens with one item per array; narrow the request or raise the budget."
        : "Payload exceeded max_tokens; raise it or narrow the request for the dropped items.";
  const truncation = {
    dropped: totalDropped,
    hint,
    ...(nextOffset !== undefined ? { next_offset: nextOffset } : {}),
  };

  return {
    payload: {
      ...current,
      ...(truncated ? { truncated: true, dropped } : {}),
      ...(truncated || overBudget ? { truncation } : {}),
      ...(nextOffset !== undefined ? { next_offset: nextOffset } : {}),
      ...(overBudget ? { over_budget: true, max_tokens: maxTokens } : {}),
      note: overBudget
        ? "Payload still exceeds max_tokens with one item per array; narrow the request or raise the budget."
        : "Payload exceeded max_tokens; raise it or narrow the request for the dropped items.",
    } as unknown as T,
    truncated,
  };
}
