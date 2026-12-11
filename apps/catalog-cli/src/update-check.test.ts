import { describe, expect, it, vi } from "vitest";
import {
  checkForUpdate,
  compareSemverLite,
  fetchLatestVersion,
  PACKAGE_NAME,
  parseSemverLite,
  REMOTE_MCP_URL,
} from "./update-check";

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

describe("parseSemverLite / compareSemverLite", () => {
  it("parses plain, v-prefixed, short, and prerelease versions", () => {
    expect(parseSemverLite("1.2.3")).toEqual({ core: [1, 2, 3], prerelease: [], raw: "1.2.3" });
    expect(parseSemverLite("v1.2")).toEqual({ core: [1, 2], prerelease: [], raw: "1.2" });
    expect(parseSemverLite("1.0.0-alpha.1")?.prerelease).toEqual(["alpha", "1"]);
    expect(parseSemverLite("1.0.0+build.5")?.core).toEqual([1, 0, 0]);
  });

  it("returns null for unparsable strings", () => {
    for (const bad of ["", "latest", "1.x.3", "1.0.0-", "a.b.c", "-1.0.0"]) {
      expect(parseSemverLite(bad)).toBeNull();
    }
  });

  it.each([
    ["1.2.3", "1.2.3", 0],
    ["v1.2.3", "1.2.3", 0],
    ["1.2", "1.2.0", 0],
    ["1.0.0+build", "1.0.0", 0],
    ["2.0.0", "1.9.9", 1],
    ["1.3.0", "1.2.9", 1],
    ["1.2.4", "1.2.3", 1],
    ["1.9.9", "2.0.0", -1],
    ["1.2.3", "1.2.4", -1],
    ["1.0.0-alpha", "1.0.0", -1],
    ["1.0.0", "1.0.0-alpha", 1],
    ["1.0.0-alpha.1", "1.0.0-alpha.2", -1],
    ["1.0.0-alpha.2", "1.0.0-alpha.10", -1],
    ["1.0.0-alpha", "1.0.0-alpha.1", -1],
    ["1.0.0-1", "1.0.0-alpha", -1],
    ["1.0.0-beta", "1.0.0-alpha", 1],
    ["2.1.0", "2.1.0-beta.1", 1],
  ] as const)("compareSemverLite(%s, %s) === %s", (a, b, expected) => {
    expect(compareSemverLite(a, b)).toBe(expected);
  });

  it("returns null when either side is unparsable", () => {
    expect(compareSemverLite("latest", "1.0.0")).toBeNull();
    expect(compareSemverLite("1.0.0", "")).toBeNull();
  });
});

describe("checkForUpdate", () => {
  it("flags a newer latest version and recommends the remote MCP", () => {
    const result = checkForUpdate({ currentVersion: "2.1.0", latestVersion: "2.2.0" });
    expect(result.updateAvailable).toBe(true);
    expect(result.current).toBe("2.1.0");
    expect(result.latest).toBe("2.2.0");
    expect(result.latestVersion).toBe("2.2.0");
    expect(result.message).toContain(REMOTE_MCP_URL);
    expect(result.message).toContain(PACKAGE_NAME);
    expect(result.error).toBeUndefined();
  });

  it("reports up to date for equal and older latest versions", () => {
    for (const latestVersion of ["2.1.0", "v2.1.0", "2.0.9"]) {
      const result = checkForUpdate({ currentVersion: "2.1.0", latestVersion });
      expect(result.updateAvailable).toBe(false);
      expect(result.message).toContain("up to date");
      expect(result.message).toContain(REMOTE_MCP_URL);
    }
  });

  it("treats a prerelease current as older than the release", () => {
    const result = checkForUpdate({ currentVersion: "2.1.0-beta.1", latestVersion: "2.1.0" });
    expect(result.updateAvailable).toBe(true);
  });

  it("never flags an update when the latest version is missing or unparsable", () => {
    for (const latestVersion of [null, undefined, "", "not-a-version"]) {
      const result = checkForUpdate({ currentVersion: "2.1.0", latestVersion });
      expect(result.updateAvailable).toBe(false);
      expect(result.message).toContain(REMOTE_MCP_URL);
    }
    const badCurrent = checkForUpdate({ currentVersion: "dev", latestVersion: "2.1.0" });
    expect(badCurrent.updateAvailable).toBe(false);
  });
});

describe("fetchLatestVersion", () => {
  it("fetches the encoded package URL and returns the latest version", async () => {
    const fetchFn = vi.fn(async () => jsonResponse({ version: "2.2.0" }));
    const result = await fetchLatestVersion(PACKAGE_NAME, fetchFn);
    expect(fetchFn).toHaveBeenCalledTimes(1);
    const [url, init] = fetchFn.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe(`https://registry.npmjs.org/${encodeURIComponent(PACKAGE_NAME)}/latest`);
    expect(init.signal).toBeInstanceOf(AbortSignal);
    expect(result.latest).toBe("2.2.0");
    expect(result.latestVersion).toBe("2.2.0");
    expect(result.error).toBeUndefined();
    expect(result.message).toContain(REMOTE_MCP_URL);
  });

  it("falls back to dist-tags.latest when version is absent", async () => {
    const fetchFn = vi.fn(async () => jsonResponse({ "dist-tags": { latest: "3.0.0" } }));
    const result = await fetchLatestVersion("some-pkg", fetchFn);
    expect(result.latestVersion).toBe("3.0.0");
  });

  it("computes updateAvailable when currentVersion is provided", async () => {
    const fetchFn = vi.fn(async () => jsonResponse({ version: "2.2.0" }));
    const result = await fetchLatestVersion(PACKAGE_NAME, fetchFn, {
      currentVersion: "2.1.0",
    });
    expect(result.updateAvailable).toBe(true);
    expect(result.current).toBe("2.1.0");
    expect(result.latest).toBe("2.2.0");
  });

  it("returns an error shape (never throws) on network failure", async () => {
    const fetchFn = vi.fn(async () => {
      throw new Error("ECONNREFUSED");
    });
    const result = await fetchLatestVersion(PACKAGE_NAME, fetchFn, {
      currentVersion: "2.1.0",
    });
    expect(result.updateAvailable).toBe(false);
    expect(result.latest).toBeNull();
    expect(result.latestVersion).toBeNull();
    expect(result.error).toContain("ECONNREFUSED");
    expect(result.message).toContain(REMOTE_MCP_URL);
  });

  it("returns an error shape on HTTP errors and malformed bodies", async () => {
    const httpFetch = vi.fn(async () => jsonResponse({}, 503));
    const httpResult = await fetchLatestVersion(PACKAGE_NAME, httpFetch);
    expect(httpResult.updateAvailable).toBe(false);
    expect(httpResult.error).toContain("503");

    const badFetch = vi.fn(async () => jsonResponse({ name: "x" }));
    const badResult = await fetchLatestVersion(PACKAGE_NAME, badFetch);
    expect(badResult.updateAvailable).toBe(false);
    expect(badResult.error).toContain("missing version");
  });

  it("surfaces AbortSignal timeouts as error results", async () => {
    const fetchFn = vi.fn(
      (_url: string | URL | Request, init?: RequestInit) =>
        new Promise<Response>((_resolve, reject) => {
          init?.signal?.addEventListener("abort", () => reject(init.signal?.reason));
        }),
    );
    const result = await fetchLatestVersion(PACKAGE_NAME, fetchFn, { timeoutMs: 10 });
    expect(result.updateAvailable).toBe(false);
    expect(result.latest).toBeNull();
    expect(result.error).toBeTruthy();
    expect(result.error?.toLowerCase()).toContain("tim");
  });
});
