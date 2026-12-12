import { describe, expect, it } from "vitest";
import {
  DEFAULT_MAX_TOKENS,
  decodeCursor,
  decodeCursorEnvelope,
  encodeCursor,
  encodeCursorV2,
  enforceBudget,
  projectFields,
  resolveCursor,
  resolveOffset,
  UnknownProjectionFieldError,
  withTokenEstimate,
} from "./payload";

describe("payload contract", () => {
  it("round-trips opaque cursors and resolves offsets", () => {
    expect(decodeCursor(encodeCursor(7))).toBe(7);
    expect(decodeCursor("not-a-cursor")).toBeNull();
    expect(resolveOffset(undefined, encodeCursor(4))).toBe(4);
    expect(resolveOffset(3)).toBe(3);
    expect(resolveOffset(-2)).toBe(0);
    expect(resolveOffset(undefined, "garbage")).toBe(0);
  });

  it("binds v2 cursors to filters and catalog snapshot, accepts legacy", () => {
    const v2 = encodeCursorV2(10, "abc123", "sha256:v1");
    expect(decodeCursorEnvelope(v2)).toEqual({
      offset: 10,
      filterHash: "abc123",
      catalogVersion: "sha256:v1",
    });
    expect(
      resolveCursor(undefined, v2, { filterHash: "abc123", catalogVersion: "sha256:v1" }).stale,
    ).toBe(false);
    expect(resolveCursor(undefined, v2, { filterHash: "other" }).stale).toBe(true);
    expect(resolveCursor(undefined, v2, { catalogVersion: "sha256:v2" }).stale).toBe(true);
    expect(decodeCursorEnvelope(encodeCursor(4))).toEqual({ offset: 4 });
    expect(resolveCursor(undefined, encodeCursor(4), { filterHash: "x" }).stale).toBe(false);
    expect(resolveCursor(undefined, "!!!not-a-cursor", {}).stale).toBe(true);
  });

  it("projects dotted paths, keeps catalog identity, and rejects unknown fields", () => {
    const source = {
      id: "a",
      license: { spdx: "MIT", url: "https://example.com" },
      catalog: { version: "sha256:abc", records: 1 },
      extra: true,
    };
    const out = projectFields(source, ["id", "license.spdx"]);
    expect(out).toEqual({
      id: "a",
      license: { spdx: "MIT" },
      catalog: { version: "sha256:abc", records: 1 },
    });
    expect(source.license.url).toBe("https://example.com");
    expect(() => projectFields(source, ["id", "missing.deep"])).toThrow(
      UnknownProjectionFieldError,
    );
  });

  it("never writes through __proto__/constructor path segments", () => {
    const hostile = { spec: JSON.parse('{"__proto__":{"polluted":"yes"}}') as unknown, id: "a" };
    const out = projectFields(hostile, ["id", "spec.__proto__.polluted"]) as Record<
      string,
      unknown
    >;
    expect(({} as Record<string, unknown>)["polluted"]).toBeUndefined();
    expect(JSON.stringify(out)).not.toContain("polluted");
    expect(() => projectFields(hostile, ["spec.constructor.name"])).toThrow(
      UnknownProjectionFieldError,
    );
  });

  it("projects list items and keeps metadata", () => {
    const out = projectFields({ items: [{ id: "a", name: "A", noise: 1 }], meta: { total: 1 } }, [
      "id",
    ]);
    expect(out).toEqual({ items: [{ id: "a" }], meta: { total: 1 } });
  });

  it("adds a token estimate once", () => {
    const once = withTokenEstimate({ a: 1 });
    expect(once.tokens_est).toBeGreaterThan(0);
    expect(withTokenEstimate(once)).toBe(once);
  });

  it("keeps payloads under the default budget untouched", () => {
    const out = { items: [{ id: "a" }] };
    const result = enforceBudget(out);
    expect(result.truncated).toBe(false);
    expect(result.payload).toEqual(out);
    expect(DEFAULT_MAX_TOKENS).toBeGreaterThan(0);
  });

  it("trims array tails and reports dropped counts", () => {
    const items = Array.from({ length: 200 }, (_, i) => ({ id: `r${i}`, body: "x".repeat(200) }));
    const result = enforceBudget({ items }, 500);
    expect(result.truncated).toBe(true);
    const payload = result.payload as { items: unknown[] } & { dropped: Record<string, number> };
    expect(payload.items.length).toBeLessThan(items.length);
    expect(payload.dropped["items"]).toBe(items.length - payload.items.length);
  });

  it("trims ids and aligned arrays together", () => {
    const ids = Array.from({ length: 50 }, (_, i) => `r${i}`);
    const matrix = ids.map((id) => [id, "x".repeat(100)]);
    const result = enforceBudget({ ids, matrix }, 400);
    const payload = result.payload as { ids: string[]; matrix: string[][] };
    expect(payload.ids.length).toBe(payload.matrix.length);
    expect(payload.ids.length).toBeLessThan(ids.length);
  });

  it("never empties an array, and says so when one item cannot fit", () => {
    const result = enforceBudget({ items: [{ body: "x".repeat(40000) }] }, 500);
    const payload = result.payload as { items: unknown[]; over_budget?: boolean };
    expect(payload.items.length).toBe(1);
    expect(payload.over_budget).toBe(true);
  });
});
