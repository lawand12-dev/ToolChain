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

  it("reconciles top-level total with surviving playbooks and stamps truncation", () => {
    const playbooks = Array.from({ length: 50 }, (_, i) => ({
      slug: `pb-${i}`,
      summary: "x".repeat(200),
    }));
    const result = enforceBudget({ total: 50, playbooks }, 500);
    const payload = result.payload as {
      total: number;
      total_count?: number;
      playbooks: unknown[];
      truncated?: boolean;
      dropped?: Record<string, number>;
      truncation?: { dropped: number; hint: string; next_offset?: number };
    };
    expect(payload.truncated).toBe(true);
    expect(payload.playbooks.length).toBeLessThan(50);
    expect(payload.total).toBe(payload.playbooks.length);
    expect(payload.total_count).toBe(50);
    expect(payload.dropped?.["playbooks"]).toBe(50 - payload.playbooks.length);
    expect(payload.truncation?.dropped).toBe(50 - payload.playbooks.length);
    expect(payload.truncation?.hint).toContain("max_tokens");
  });

  it("reconciles count for get_resources shape and derives next_offset from offset", () => {
    const items = Array.from({ length: 10 }, (_, i) => ({ id: `r${i}`, body: "x".repeat(300) }));
    const result = enforceBudget({ count: 10, offset: 0, items }, 500);
    const payload = result.payload as {
      count: number;
      total_count?: number;
      items: unknown[];
      truncation?: { dropped: number; hint: string; next_offset?: number };
    };
    expect(payload.items.length).toBeLessThan(10);
    expect(payload.count).toBe(payload.items.length);
    expect(payload.total_count).toBe(10);
    expect(payload.truncation?.dropped).toBe(10 - payload.items.length);
    expect(payload.truncation?.next_offset).toBe(payload.items.length);
    expect(payload.truncation?.hint).toContain("offset=");
  });

  it("keeps an existing total_count when a paged payload is budget-trimmed", () => {
    const playbooks = Array.from({ length: 10 }, (_, i) => ({
      slug: `pb-${i}`,
      summary: "x".repeat(300),
    }));
    const result = enforceBudget(
      { total: 31, count: 10, total_count: 31, offset: 20, playbooks },
      500,
    );
    const payload = result.payload as {
      total: number;
      count: number;
      total_count?: number;
      playbooks: unknown[];
      next_offset?: number;
      truncation?: { dropped: number; next_offset?: number };
    };
    expect(payload.playbooks.length).toBeLessThan(10);
    expect(payload.count).toBe(payload.playbooks.length);
    expect(payload.total).toBe(31);
    expect(payload.total_count).toBe(31);
    expect(payload.truncation?.next_offset).toBe(20 + payload.playbooks.length);
  });

  it("reports nested evidence drops in dropped and truncation", () => {
    const evidence = Array.from({ length: 20 }, (_, i) => ({
      id: `ev-${i}`,
      body: "x".repeat(200),
    }));
    const result = enforceBudget({ resource: { evidence } }, 500);
    const payload = result.payload as {
      resource: { evidence: unknown[] };
      dropped?: Record<string, number>;
      truncation?: { dropped: number; hint: string; next_offset?: number };
    };
    expect(payload.resource.evidence.length).toBeLessThan(20);
    expect(payload.dropped?.["resource.evidence"]).toBe(20 - payload.resource.evidence.length);
    expect(payload.truncation?.dropped).toBe(20 - payload.resource.evidence.length);
    expect(payload.truncation?.next_offset).toBeUndefined();
  });

  it("reconciles sibling counts (pitfall_count/checklist_count) with their arrays", () => {
    const pitfalls = Array.from({ length: 8 }, (_, i) => ({
      title: `p${i}`,
      detail: "x".repeat(300),
    }));
    const verification_checklist = Array.from({ length: 5 }, (_, i) => ({
      step: `s${i}`,
      detail: "y".repeat(300),
    }));
    const result = enforceBudget(
      {
        pitfall_count: pitfalls.length,
        checklist_count: verification_checklist.length,
        pitfalls,
        verification_checklist,
      },
      500,
    );
    const payload = result.payload as {
      pitfall_count: number;
      pitfall_count_total?: number;
      checklist_count: number;
      checklist_count_total?: number;
      pitfalls: unknown[];
      verification_checklist: unknown[];
    };
    expect(payload.pitfalls.length).toBeLessThan(pitfalls.length);
    expect(payload.pitfall_count).toBe(payload.pitfalls.length);
    expect(payload.pitfall_count_total).toBe(pitfalls.length);
    expect(payload.verification_checklist.length).toBeLessThan(verification_checklist.length);
    expect(payload.checklist_count).toBe(payload.verification_checklist.length);
    expect(payload.checklist_count_total).toBe(verification_checklist.length);
  });

  it("reconciles summary counts by name affinity, leaving unmatched counts alone", () => {
    const resolved_dependencies = Array.from({ length: 12 }, (_, i) => ({
      name: `d${i}`,
      detail: "x".repeat(300),
    }));
    const eol_or_outdated = Array.from({ length: 4 }, (_, i) => ({
      name: `e${i}`,
      detail: "y".repeat(2000),
    }));
    const result = enforceBudget(
      {
        resolved_dependencies,
        eol_or_outdated,
        summary: {
          total_dependencies: 16,
          resolved_count: 12,
          eol_count: 4,
          maintenance_count: 3,
        },
      },
      500,
    );
    const payload = result.payload as {
      resolved_dependencies: unknown[];
      eol_or_outdated: unknown[];
      summary: {
        total_dependencies: number;
        resolved_count: number;
        resolved_count_total?: number;
        eol_count: number;
        eol_count_total?: number;
        maintenance_count: number;
        maintenance_count_total?: number;
      };
    };
    expect(payload.summary.resolved_count).toBe(payload.resolved_dependencies.length);
    expect(payload.summary.resolved_count_total).toBe(12);
    expect(payload.summary.eol_count).toBe(payload.eol_or_outdated.length);
    expect(payload.summary.eol_count_total).toBe(4);
    expect(payload.summary.total_dependencies).toBe(16);
    expect(payload.summary.maintenance_count).toBe(3);
    expect(payload.summary.maintenance_count_total).toBeUndefined();
  });

  it("leaves a count untouched when affinity-matching dropped arrays disagree", () => {
    const items = Array.from({ length: 6 }, (_, i) => ({ id: `a${i}`, detail: "x".repeat(400) }));
    const sub_items = Array.from({ length: 6 }, (_, i) => ({
      id: `b${i}`,
      detail: "y".repeat(50),
    }));
    const result = enforceBudget({ item_count: 6, items, sub_items }, 500);
    const payload = result.payload as {
      item_count: number;
      item_count_total?: number;
      items: unknown[];
      sub_items: unknown[];
    };
    expect(payload.items.length).toBeLessThan(6);
    // `items` (large) and `sub_items` (small) both affinity-match `item_count`
    // at the same original length but survive at different lengths: ambiguous.
    if (payload.sub_items.length < 6) {
      expect(payload.item_count).toBe(6);
      expect(payload.item_count_total).toBeUndefined();
    }
  });

  it("reconciles search meta.returned while meta.total stays the grand total", () => {
    const items = Array.from({ length: 20 }, (_, i) => ({ id: `r${i}`, body: "x".repeat(200) }));
    const result = enforceBudget(
      { items, meta: { total: 1000, returned: 20, offset: 40, has_more: true } },
      500,
    );
    const payload = result.payload as {
      items: unknown[];
      meta: { total: number; returned: number; offset: number };
      truncation?: { dropped: number; next_offset?: number };
    };
    expect(payload.items.length).toBeLessThan(20);
    expect(payload.meta.returned).toBe(payload.items.length);
    expect(payload.meta.total).toBe(1000);
    expect(payload.truncation?.next_offset).toBe(40 + payload.items.length);
  });

  it("stamps truncation metadata on over-budget payloads with nothing droppable", () => {
    const result = enforceBudget({ items: [{ body: "x".repeat(40000) }] }, 500);
    const payload = result.payload as {
      over_budget?: boolean;
      truncation?: { dropped: number; hint: string };
    };
    expect(payload.over_budget).toBe(true);
    expect(payload.truncation?.dropped).toBe(0);
    expect(payload.truncation?.hint).toBeTruthy();
  });
});
