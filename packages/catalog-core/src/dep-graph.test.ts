import { describe, expect, it } from "vitest";
import { findRemediationPath, parseLockfileGraph } from "./dep-graph.js";

describe("dep-graph transitive blast-radius analyzer", () => {
  it("finds shortest root-to-leaf path and override snippet in package-lock.json", () => {
    const lock = JSON.stringify({
      lockfileVersion: 3,
      packages: {
        "": { dependencies: { express: "^4.18.0" } },
        "node_modules/express": { version: "4.18.2", dependencies: { "body-parser": "1.20.1" } },
        "node_modules/body-parser": { version: "1.20.1", dependencies: { qs: "6.11.0" } },
        "node_modules/qs": { version: "6.11.0" },
      },
    });
    const graph = parseLockfileGraph("package-lock.json", lock);
    expect(graph).not.toBeNull();
    const res = findRemediationPath(graph!, "qs", "6.13.0");
    expect(res).toEqual({
      package: "qs",
      installed_version: "6.11.0",
      is_direct: false,
      top_level_owner: "express",
      shortest_path: ["express", "body-parser", "qs"],
      strategy: "upgrade_owner_or_override",
      override_snippet: { overrides: { qs: ">=6.13.0" } },
    });
  });

  it("traces transitive paths in pnpm-lock.yaml and uv.lock", () => {
    const pnpm = [
      "lockfileVersion: '9.0'",
      "importers:",
      "  .:",
      "    dependencies:",
      "      next:",
      "        specifier: ^15.0.0",
      "        version: 15.0.0",
      "snapshots:",
      "  next@15.0.0:",
      "    dependencies:",
      "      undici: 6.19.0",
      "  undici@6.19.0:",
      "    dependencies:",
      "      busboy: 1.6.0",
    ].join("\n");
    const pnpmGraph = parseLockfileGraph("pnpm-lock.yaml", pnpm);
    const pRes = findRemediationPath(pnpmGraph!, "busboy");
    expect(pRes?.shortest_path).toEqual(["next", "undici", "busboy"]);
    expect(pRes?.top_level_owner).toBe("next");

    const uv = [
      "[[package]]",
      'name = "fastapi"',
      'version = "0.115.0"',
      'dependencies = [{ name = "starlette" }]',
      "",
      "[[package]]",
      'name = "starlette"',
      'version = "0.40.0"',
      'dependencies = [{ name = "anyio" }]',
      "",
      "[[package]]",
      'name = "anyio"',
      'version = "4.6.0"',
    ].join("\n");
    const uvGraph = parseLockfileGraph("uv.lock", uv);
    const uRes = findRemediationPath(uvGraph!, "anyio");
    expect(uRes?.shortest_path).toEqual(["fastapi", "starlette", "anyio"]);
  });
});
