import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { checkVercelConfig } from "./check-vercel-config.mjs";
import {
  API_ROUTES,
  BINARY_ROUTES,
  buildRouteChecks,
  HTML_ROUTES,
  readBase,
  STATIC_ROUTES,
} from "./verify-web-routes.mjs";

function loadProdConfig() {
  return JSON.parse(readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
}

function validConfig() {
  return structuredClone(loadProdConfig());
}

describe("checkVercelConfig", () => {
  it("passes the production vercel.json", () => {
    expect(checkVercelConfig(loadProdConfig())).toEqual([]);
  });

  it("fails when outputDirectory is wrong", () => {
    const config = validConfig();
    config.outputDirectory = "dist";
    const failures = checkVercelConfig(config);
    expect(failures).toHaveLength(1);
    expect(failures[0]).toContain('outputDirectory must be "apps/catalog-web/dist" (found dist)');
  });

  it("fails when the api/mcp.mjs function is missing", () => {
    const config = validConfig();
    delete config.functions["api/mcp.mjs"];
    const failures = checkVercelConfig(config);
    expect(failures).toHaveLength(1);
    expect(failures[0]).toContain('functions must include "api/mcp.mjs"');
  });

  it("fails when the catch-all rewrite is missing", () => {
    const config = validConfig();
    config.rewrites = config.rewrites.filter((rewrite) => rewrite.source !== "/(.*)");
    const failures = checkVercelConfig(config);
    expect(failures).toHaveLength(1);
    expect(failures[0]).toContain('"/(.*)"');
    expect(failures[0]).toContain("SPA deep links");
  });

  it("fails when the api rewrite is missing", () => {
    const config = validConfig();
    config.rewrites = config.rewrites.filter((rewrite) => rewrite.source !== "/api/mcp");
    const failures = checkVercelConfig(config);
    expect(failures).toHaveLength(1);
    expect(failures[0]).toContain('rewrites must keep { "source": "/api/mcp"');
  });

  it("fails when a rewrite uses a negative lookahead", () => {
    const config = validConfig();
    config.rewrites = [...config.rewrites, { source: "/((?!api/).*)", destination: "/index.html" }];
    const failures = checkVercelConfig(config);
    expect(failures).toHaveLength(1);
    expect(failures[0]).toContain("rewrites must not use negative lookahead (found 1)");
  });

  it("reports every failure for an empty config", () => {
    const failures = checkVercelConfig({});
    expect(failures).toHaveLength(4);
    expect(failures.join("\n")).toContain("outputDirectory must be");
    expect(failures.join("\n")).toContain('functions must include "api/mcp.mjs"');
    expect(failures.join("\n")).toContain('"/api/mcp"');
    expect(failures.join("\n")).toContain('"/(.*)"');
  });
});

describe("readBase", () => {
  it("reads --base=<url> and strips trailing slashes", () => {
    expect(readBase(["--base=https://example.test/"], {})).toBe("https://example.test");
    expect(readBase(["--base=https://example.test///"], {})).toBe("https://example.test");
  });

  it("reads --base <url> and strips trailing slashes", () => {
    expect(readBase(["--base", "https://example.test/"], {})).toBe("https://example.test");
  });

  it("prefers the inline --base= form over the spaced form", () => {
    expect(readBase(["--base", "https://spaced.test", "--base=https://inline.test/"], {})).toBe(
      "https://inline.test",
    );
  });

  it("falls back to WEB_BASE_URL from env and strips trailing slashes", () => {
    expect(readBase([], { WEB_BASE_URL: "https://env.test//" })).toBe("https://env.test");
  });

  it("prefers CLI --base over WEB_BASE_URL", () => {
    expect(readBase(["--base=https://cli.test"], { WEB_BASE_URL: "https://env.test" })).toBe(
      "https://cli.test",
    );
  });

  it("falls back to the production default", () => {
    expect(readBase([], {})).toBe("https://toolchain.run");
    expect(readBase([], { WEB_BASE_URL: undefined })).toBe("https://toolchain.run");
  });
});

describe("route lists", () => {
  it("HTML_ROUTES contains every current page route", () => {
    expect(HTML_ROUTES).toEqual([
      "/",
      "/browse",
      "/prepare",
      "/compare",
      "/collections",
      "/playbooks",
      "/choices",
      "/docs",
      "/resources/tech:react",
    ]);
  });

  it("STATIC_ROUTES contains every current static export, including the server card", () => {
    expect(STATIC_ROUTES).toEqual([
      "/catalog.json",
      "/server.json",
      "/llms.txt",
      "/llms-full.txt",
      "/opensearch.xml",
      "/sitemap.xml",
      "/.well-known/mcp/server-card.json",
      "/badges/tech--react.svg",
    ]);
    expect(STATIC_ROUTES).toContain("/.well-known/mcp/server-card.json");
  });

  it("BINARY_ROUTES contains the sqlite download", () => {
    expect(BINARY_ROUTES).toEqual(["/downloads/latest/catalog.sqlite"]);
  });

  it("API_ROUTES contains only /api/mcp", () => {
    expect(API_ROUTES).toEqual(["/api/mcp"]);
  });
});

describe("buildRouteChecks", () => {
  it("builds GET checks for HTML routes expecting text/html", () => {
    const checks = buildRouteChecks({ skipApi: false });
    for (const path of HTML_ROUTES) {
      expect(checks).toContainEqual({ path, method: "GET", expect: "text/html" });
    }
  });

  it("builds GET checks with no content-type expectation for static routes", () => {
    const checks = buildRouteChecks({ skipApi: false });
    for (const path of STATIC_ROUTES) {
      expect(checks).toContainEqual({ path, method: "GET", expect: undefined });
    }
  });

  it("checks the sqlite download with HEAD", () => {
    const checks = buildRouteChecks({ skipApi: false });
    expect(checks).toContainEqual({
      path: "/downloads/latest/catalog.sqlite",
      method: "HEAD",
      expect: undefined,
    });
  });

  it("includes the API check expecting JSON by default", () => {
    const checks = buildRouteChecks({});
    expect(checks).toContainEqual({
      path: "/api/mcp",
      method: "GET",
      expect: "application/json",
    });
    expect(checks).toHaveLength(
      HTML_ROUTES.length + STATIC_ROUTES.length + BINARY_ROUTES.length + API_ROUTES.length,
    );
  });

  it("includes the API check when called with no arguments", () => {
    expect(buildRouteChecks()).toContainEqual({
      path: "/api/mcp",
      method: "GET",
      expect: "application/json",
    });
  });

  it("omits every API route when skipApi is true", () => {
    const checks = buildRouteChecks({ skipApi: true });
    expect(checks.filter((check) => check.path.startsWith("/api/"))).toEqual([]);
    expect(checks).toHaveLength(HTML_ROUTES.length + STATIC_ROUTES.length + BINARY_ROUTES.length);
    expect(checks).toContainEqual({
      path: "/downloads/latest/catalog.sqlite",
      method: "HEAD",
      expect: undefined,
    });
  });
});
