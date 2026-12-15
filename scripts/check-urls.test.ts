import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchWithRetry, runPool } from "./check-urls.js";

const fakeResponse = (status: number) =>
  ({
    status,
    body: { cancel: async () => undefined },
  }) as Response;

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("fetchWithRetry", () => {
  it("returns 200 without retrying", async () => {
    const fetchMock = vi.fn(async () => fakeResponse(200));
    vi.stubGlobal("fetch", fetchMock);
    await expect(fetchWithRetry("https://example.com/ok")).resolves.toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("retries once on 429 then succeeds", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(fakeResponse(429))
      .mockResolvedValueOnce(fakeResponse(200));
    vi.stubGlobal("fetch", fetchMock);
    await expect(fetchWithRetry("https://example.com/limited")).resolves.toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("does not retry on 404", async () => {
    const fetchMock = vi.fn(async () => fakeResponse(404));
    vi.stubGlobal("fetch", fetchMock);
    await expect(fetchWithRetry("https://example.com/missing")).resolves.toBe(404);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});

describe("runPool", () => {
  it("checks every URL and reports per-URL codes", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => fakeResponse(url.includes("bad") ? 404 : 200)),
    );
    const results = await runPool(["https://example.com/good", "https://example.com/bad-page"]);
    expect(results.sort((a, b) => a.url.localeCompare(b.url))).toEqual([
      { url: "https://example.com/bad-page", code: 404 },
      { url: "https://example.com/good", code: 200 },
    ]);
  });
});
