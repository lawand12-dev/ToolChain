import { describe, expect, it } from "vitest";
import {
  decodeCursor,
  encodeCursor,
  projectFields,
  resolveOffset,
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

  it("projects top-level fields without mutating the source", () => {
    const out = projectFields({ id: "a", name: "A", extra: true }, ["id", "missing"]);
    expect(out).toEqual({ id: "a" });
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
});
