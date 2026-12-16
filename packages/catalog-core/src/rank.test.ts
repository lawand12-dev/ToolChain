import { describe, expect, it } from "vitest";
import { makeTestRecord } from "./make-test-record";
import { classifyMatch, rankResources, singularizeToken } from "./rank";
import { synonymsFor } from "./tokenize";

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

  it("weights rare tokens above ubiquitous ones", () => {
    const generic = makeTestRecord({
      id: "a-generic",
      name: "Generic MCP Server",
      summary: "An MCP server for many things.",
      _body: "mcp server documentation versioned navigation",
    });
    const specific = makeTestRecord({
      id: "b-specific",
      name: "Specific MCP Server",
      summary: "An MCP server for semantic code navigation and symbols.",
      _body: "mcp server",
    });
    const ranked = rankResources(
      [generic, specific],
      "mcp server semantic code navigation symbols",
    );
    expect(ranked[0]?.record.id).toBe("b-specific");
  });

  it("scores fit statements and tags", () => {
    const record = makeTestRecord({
      id: "a",
      name: "Alpha",
      tags: ["embeddings"],
      fit: {
        use_when: [{ statement: "You need vector similarity search", evidence_ids: ["ev-001"] }],
        avoid_when: [],
        tradeoffs: [],
      },
    });
    const [scored] = rankResources([record], "embeddings similarity");
    expect(scored?.fit.matchedFields).toEqual(expect.arrayContaining(["tags", "fit"]));
    expect(scored?.relevance).toBeGreaterThan(0);
  });

  it("rescues zero-hit queries with discounted tagged synonyms only", () => {
    const record = makeTestRecord({
      id: "tech:database-thing",
      name: "Relational Database",
      summary: "A database engine",
    });
    const [scored] = rankResources([record], "db");
    expect(scored?.fit.matchedFields.length).toBeGreaterThan(0);
    expect(scored?.fit.matched.join(" ")).toContain("synonym for db");
    // Primary matches stay untouched: no synonym tag on a direct hit.
    const [direct] = rankResources([record], "database");
    expect(direct?.fit.matched.join(" ")).not.toContain("synonym");
    expect(rankResources([record], "zzzz")?.[0]?.fit.matchedFields).toEqual([]);
  });

  it("breaks ties by record id", () => {
    const a = makeTestRecord({ id: "aa", name: "Same" });
    const b = makeTestRecord({ id: "bb", name: "Same" });
    expect(rankResources([b, a], "same").map((x) => x.record.id)).toEqual(["aa", "bb"]);
  });

  it("matches compound and hyphenated bigrams (e.g. type safe -> typesafe / fine-tuning)", () => {
    const typesafe = makeTestRecord({
      id: "tech:rpc-lib",
      name: "RPC Lib",
      summary: "End-to-end typesafe API layer without REST codegen.",
    });
    const unrelated = makeTestRecord({
      id: "tech:other-type",
      name: "OtherType",
      summary: "Generic type converter.",
    });
    const ranked = rankResources([unrelated, typesafe], "type safe api");
    expect(ranked[0]?.record.id).toBe("tech:rpc-lib");
    expect(ranked[0]?.fit.matched).toContain('phrase "type safe"');
  });

  it("scores subcategory and conservative singular stems without stripping technical terms", () => {
    expect(singularizeToken("schemas")).toBe("schema");
    expect(singularizeToken("binaries")).toBe("binary");
    expect(singularizeToken("postgres")).toBeNull();
    expect(singularizeToken("redis")).toBeNull();
    expect(singularizeToken("css")).toBeNull();
    expect(singularizeToken("nextjs")).toBeNull();

    const rec = makeTestRecord({
      id: "tech:runner",
      name: "Runner",
      subcategory: "monorepo-task-runners",
      summary: "Builds small binary artifacts from a schema.",
    });
    const [scored] = rankResources([rec], "monorepo binaries schemas");
    expect(scored?.fit.matchedFields).toEqual(expect.arrayContaining(["subcategory", "summary"]));
  });
});

describe("classifyMatch", () => {
  it("labels exact when the normalized query equals the name", () => {
    const record = makeTestRecord({ id: "a", name: "React Router" });
    expect(classifyMatch(record, "  React   Router ")).toBe("exact");
  });

  it("labels exact on alias equality and all-token name coverage", () => {
    const aliased = makeTestRecord({
      id: "a",
      name: "Nebula Interface",
      aliases: ["NebulaJS"],
    });
    expect(classifyMatch(aliased, "nebulajs")).toBe("exact");

    const named = makeTestRecord({ id: "b", name: "React Router" });
    expect(classifyMatch(named, "router react")).toBe("exact");
  });

  it("labels strong when all tokens appear in tags, categories, or fit", () => {
    const tagged = makeTestRecord({
      id: "a",
      name: "Toolbox",
      tags: ["embeddings"],
      categories: ["data-storage"],
    });
    expect(classifyMatch(tagged, "embeddings")).toBe("strong");
    expect(classifyMatch(tagged, "data storage")).toBe("strong");

    const fitted = makeTestRecord({
      id: "b",
      name: "Similarity Helper",
      summary: "A helper.",
      fit: {
        use_when: [{ statement: "You need vector similarity search", evidence_ids: ["ev-1"] }],
        avoid_when: [],
        tradeoffs: [],
      },
    });
    expect(classifyMatch(fitted, "vector similarity")).toBe("strong");
  });

  it("labels weak for body-only, summary-only, and mixed low-signal matches", () => {
    const bodyOnly = makeTestRecord({
      id: "a",
      name: "Alpha",
      summary: "Plain tool",
      _body: "zephyr internals",
    });
    expect(classifyMatch(bodyOnly, "zephyr")).toBe("weak");

    const summaryOnly = makeTestRecord({
      id: "b",
      name: "Beta",
      summary: "zephyr helper",
    });
    expect(classifyMatch(summaryOnly, "zephyr")).toBe("weak");

    const mixed = makeTestRecord({
      id: "c",
      name: "Gamma",
      summary: "helper",
      tags: ["embeddings"],
      _body: "zephyr internals",
    });
    expect(classifyMatch(mixed, "embeddings zephyr")).toBe("weak");
  });

  it("returns null for empty and stopword-only queries", () => {
    const record = makeTestRecord({ id: "a", name: "Alpha" });
    expect(classifyMatch(record, "")).toBeNull();
    expect(classifyMatch(record, "the and of")).toBeNull();
  });
});

describe("prototype-member tokens", () => {
  it("synonymsFor returns [] for Object.prototype member names", () => {
    expect(synonymsFor("constructor")).toEqual([]);
    expect(synonymsFor("toString")).toEqual([]);
    expect(synonymsFor("__proto__")).toEqual([]);
  });

  it("rankResources does not throw for a zero-hit query named constructor", () => {
    const records = [makeTestRecord({ id: "a", name: "Alpha" })];
    expect(() => rankResources(records, "constructor")).not.toThrow();
  });
});
