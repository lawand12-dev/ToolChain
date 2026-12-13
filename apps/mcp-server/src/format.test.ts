import { describe, expect, it } from "vitest";
import { estimateTokens, renderErrorPayload, renderPayload } from "./format";

describe("MCP payload rendering", () => {
  it("renders compact JSON without indentation", () => {
    const out = { found: true, items: [{ id: "tech:a", name: "A" }] };
    const result = renderPayload(out);
    expect(result.content[0]?.text).toBe(JSON.stringify(out));
    expect(result.content[0]?.text).not.toContain("\n");
    expect(result.structuredContent).toBe(out);
    expect(result._meta?.["toolchain/cache"]).toEqual({ ttlMs: 300_000, cacheScope: "public" });
  });

  it("marks error payloads and keeps the same body", () => {
    const out = { found: false, error: "not found: tech:x" };
    const result = renderErrorPayload(out);
    expect(result.isError).toBe(true);
    expect(result.structuredContent).toBe(out);
  });

  it("estimates tokens from UTF-8 byte length", () => {
    expect(estimateTokens("abcd")).toBe(1);
    expect(estimateTokens("abcde")).toBe(2);
    expect(estimateTokens("é")).toBe(1);
  });
});
