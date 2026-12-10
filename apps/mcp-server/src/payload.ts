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

function projectObject(value: Record<string, unknown>, fields: string[]): Record<string, unknown> {
  const projected: Record<string, unknown> = {};
  for (const field of fields) {
    if (Object.hasOwn(value, field)) projected[field] = value[field];
  }
  return projected;
}

/**
 * Project top-level fields. On list payloads (`{ items: [...] }`) the same
 * projection applies to every item, so callers can request a token-light card.
 */
export function projectFields<T>(value: T, fields?: string[]): T {
  if (!fields?.length) return value;
  if (Array.isArray(value)) {
    return value.map((item) =>
      item && typeof item === "object"
        ? projectObject(item as Record<string, unknown>, fields)
        : item,
    ) as T;
  }
  if (!value || typeof value !== "object") return value;
  const record = value as Record<string, unknown>;
  if (Array.isArray(record["items"])) {
    return {
      ...record,
      items: record["items"].map((item) =>
        item && typeof item === "object"
          ? projectObject(item as Record<string, unknown>, fields)
          : item,
      ),
    } as T;
  }
  return projectObject(record, fields) as T;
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

/**
 * Trim array tails until the payload fits the token budget.
 *
 * Trimming whole array items keeps the JSON valid, unlike cutting text. The
 * result records `truncated` and per-array `dropped` counts so the caller knows
 * it can ask for the rest with a narrower filter or cursor.
 */
export function enforceBudget<T extends Record<string, unknown>>(
  out: T,
  maxTokens: number = DEFAULT_MAX_TOKENS,
): { payload: T; truncated: boolean } {
  const estimate = (value: unknown) => estimateTokens(JSON.stringify(value));
  if (estimate(out) <= maxTokens) return { payload: out, truncated: false };

  const dropped: Record<string, number> = {};
  let current: Record<string, unknown> = { ...out };
  const arrayKeys = Object.keys(current).filter((key) => Array.isArray(current[key]));

  for (const key of arrayKeys) {
    const original = current[key] as unknown[];
    if (original.length === 0) continue;
    const trimmed = [...original];
    // Keep at least one item: an empty array tells the caller nothing.
    while (trimmed.length > 1 && estimate({ ...current, [key]: trimmed }) > maxTokens) {
      trimmed.pop();
    }
    if (trimmed.length < original.length) {
      dropped[key] = original.length - trimmed.length;
      current = { ...current, [key]: trimmed };
    }
    if (estimate(current) <= maxTokens) break;
  }

  if (Object.keys(dropped).length === 0) {
    return { payload: out, truncated: false };
  }

  return {
    payload: {
      ...current,
      truncated: true,
      dropped,
      note: "Payload exceeded max_tokens; raise it or narrow the request for the dropped items.",
    } as unknown as T,
    truncated: true,
  };
}
