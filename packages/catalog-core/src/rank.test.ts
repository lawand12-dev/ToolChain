import { describe, expect, it } from "vitest";
import { makeTestRecord } from "./make-test-record";
import { rankResources } from "./rank";

describe("rankResources", () => {
  it("returns neutral relevance for an empty query", () => {
    const [scored] = rankResources([makeTestRecord({ id: "a" })], "");
    expect(scored?.relevance).toBe(0);
    expect(scored?.fit).toEqual({ matched: [], matchedFields: [] });
  });

  it("explains every match and de-duplicates repeated fields", () => {
    const record = makeTestRecord({
      id: "tool-searchterm",
      name: "SearchTerm",
      aliases: ["searchterm-alias"],
      categories: ["searchterm-category"],
      summary: "A summary that mentions searchterm for ranking.",
      _body: "The body also mentions searchterm.",
    });

    const [scored] = rankResources([record], "searchterm");
    expect(scored?.fit.matched).toEqual(
      expect.arrayContaining([
        'name matches "searchterm"',
        'alias matches "searchterm"',
        'category "searchterm"',
      ]),
    );
    expect(new Set(scored?.fit.matchedFields).size).toBe(scored?.fit.matchedFields.length);
  });

  it("ignores tokens shorter than two characters", () => {
    const record = makeTestRecord({ id: "a", name: "Alpha" });
    const [scored] = rankResources([record], "a b c");
    expect(scored?.relevance).toBe(0);
  });

  it("boosts active records and penalises deprecated ones", () => {
    const active = makeTestRecord({
      id: "a",
      name: "Same",
      lifecycle: { status: "active", checked_at: "2026-11-30" },
    });
    const deprecated = makeTestRecord({
      id: "b",
      name: "Same",
      lifecycle: { status: "deprecated", checked_at: "2026-11-30" },
    });

    const [first, second] = rankResources([deprecated, active], "same");
    expect(first?.record.id).toBe("a");
    expect(second?.record.id).toBe("b");
    expect((first?.relevance ?? 0) - (second?.relevance ?? 0)).toBeGreaterThan(1);
  });

  it("penalises unavailable records", () => {
    const unavailable = makeTestRecord({
      id: "b",
      name: "Same",
      lifecycle: { status: "unavailable", checked_at: "2026-11-30" },
    });
    const [scored] = rankResources([unavailable], "same");
    expect(scored?.relevance).toBeLessThan(8);
  });

  it("breaks ties by record id", () => {
    const a = makeTestRecord({ id: "aa", name: "Same" });
    const b = makeTestRecord({ id: "bb", name: "Same" });
    expect(rankResources([b, a], "same").map((x) => x.record.id)).toEqual(["aa", "bb"]);
  });
});
