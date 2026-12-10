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

/** Resolve an explicit offset or cursor into a non-negative integer offset. */
export function resolveOffset(offset?: number, cursor?: string): number {
  if (cursor) {
    const decoded = decodeCursor(cursor);
    if (decoded !== null) return decoded;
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

function writePath(target: Record<string, unknown>, path: string[], value: unknown): void {
  let current = target;
  for (const key of path.slice(0, -1)) {
    const next = current[key];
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

/** Default soft budget: below the 10k-token warning most clients print. */
export const DEFAULT_MAX_TOKENS = 6000;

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

/**
 * Trim array tails until the payload fits the token budget.
 *
 * Trimming whole array items keeps the JSON valid, unlike cutting text.
 * Arrays aligned with a top-level `ids` list are trimmed together so the
 * payload never claims more IDs than values. The result records `truncated`
 * and per-array `dropped` counts, and `over_budget` when even one item per
 * array cannot fit. Metadata arrays are the last resort, not the first.
 */
export function enforceBudget<T extends Record<string, unknown>>(
  out: T,
  maxTokens: number = DEFAULT_MAX_TOKENS,
): { payload: T; truncated: boolean } {
  const estimate = (value: unknown) => estimateTokens(JSON.stringify(value));
  if (estimate(out) <= maxTokens) return { payload: out, truncated: false };

  const current = structuredClone(out);
  const dropped: Record<string, number> = {};
  let guard = 0;

  while (estimate(current) > maxTokens && guard < 500) {
    guard += 1;
    const slots: ArraySlot[] = [];
    findArrays(current, "", slots);
    const trimmable = slots.filter((slot) => slot.array.length > 1);
    if (trimmable.length === 0) break;

    const ids = Array.isArray(current["ids"]) ? (current["ids"] as unknown[]) : null;
    if (ids && ids.length > 1) {
      const aligned = slots.filter(
        (slot) =>
          !slot.path.includes(".") && !slot.path.includes("[") && slot.array.length === ids.length,
      );
      for (const slot of aligned) {
        slot.array.pop();
        dropped[slot.path] = (dropped[slot.path] ?? 0) + 1;
      }
      continue;
    }

    const largest = trimmable.sort(
      (a, b) => JSON.stringify(b.array).length - JSON.stringify(a.array).length,
    )[0] as ArraySlot;
    largest.array.pop();
    dropped[largest.path] = (dropped[largest.path] ?? 0) + 1;
  }

  const overBudget = estimate(current) > maxTokens;
  const truncated = Object.keys(dropped).length > 0;
  if (!truncated && !overBudget) return { payload: out, truncated: false };

  return {
    payload: {
      ...current,
      ...(truncated ? { truncated: true, dropped } : {}),
      ...(overBudget ? { over_budget: true, max_tokens: maxTokens } : {}),
      note: overBudget
        ? "Payload still exceeds max_tokens with one item per array; narrow the request or raise the budget."
        : "Payload exceeded max_tokens; raise it or narrow the request for the dropped items.",
    } as unknown as T,
    truncated,
  };
}
