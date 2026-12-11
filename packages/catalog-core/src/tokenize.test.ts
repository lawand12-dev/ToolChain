import { describe, expect, it } from "vitest";
import { containsQueryTerm, tokenizeQuery } from "./tokenize";

describe("tokenizeQuery", () => {
  it("returns no tokens for empty or punctuation-only queries", () => {
    expect(tokenizeQuery("")).toEqual([]);
    expect(tokenizeQuery("   ")).toEqual([]);
    expect(tokenizeQuery("!!!")).toEqual([]);
  });

  it("preserves technology tokens with symbols and dots", () => {
    expect(tokenizeQuery("C++")).toEqual(["c++"]);
    expect(tokenizeQuery("C#")).toEqual(["c#"]);
    expect(tokenizeQuery(".NET")).toEqual([".net"]);
    expect(tokenizeQuery("Node.js")).toEqual(["node.js"]);
    expect(tokenizeQuery("react-router")).toEqual(["react-router"]);
  });

  it("keeps a one-letter language only when it is the whole query", () => {
    expect(tokenizeQuery("R")).toEqual(["r"]);
    expect(tokenizeQuery("C")).toEqual(["c"]);
    expect(tokenizeQuery("R language")).toEqual(["language"]);
  });

  it("deduplicates repeated tokens", () => {
    expect(tokenizeQuery("react react REACT")).toEqual(["react"]);
  });

  it("removes common English stopwords from multi-word queries", () => {
    expect(tokenizeQuery("web scraping and context retrieval API for RAG")).toEqual([
      "web",
      "scraping",
      "context",
      "retrieval",
      "api",
      "rag",
    ]);
  });

  it("returns no tokens for a query made only of stopwords", () => {
    expect(tokenizeQuery("the and for")).toEqual([]);
  });

  it("handles long trailing dot/dash runs (ReDoS near-match) linearly", () => {
    const run = "-.".repeat(5_000);
    expect(tokenizeQuery(`react${run}`)).toEqual(["react"]);
    // "a" is a stopword; single-char "r" survives only as the whole query.
    expect(tokenizeQuery(`a${"-".repeat(10_000)}`)).toEqual([]);
    expect(tokenizeQuery(`r${"-".repeat(10_000)}`)).toEqual(["r"]);
    expect(tokenizeQuery(`node.js${".".repeat(10_000)}`)).toEqual(["node.js"]);
    expect(tokenizeQuery("-".repeat(10_000))).toEqual([]);
    expect(tokenizeQuery(`${"-".repeat(10_000)}react`)).toEqual(["react"]);
  });
});

describe("containsQueryTerm", () => {
  it("matches one-letter tokens only as standalone words", () => {
    expect(containsQueryTerm("internet", "r")).toBe(false);
    expect(containsQueryTerm("language: r runtime", "r")).toBe(true);
  });

  it("matches multi-character technology tokens as substrings", () => {
    expect(containsQueryTerm("c++ interop layer", "c++")).toBe(true);
    expect(containsQueryTerm("node.js runtime", "node.js")).toBe(true);
  });
});
