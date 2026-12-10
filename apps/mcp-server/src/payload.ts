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
