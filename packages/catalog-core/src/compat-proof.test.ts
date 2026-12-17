import { describe, expect, it } from "vitest";
import { parseNpmResolveProof, parseUvResolveProof } from "./compat-proof.js";

describe("executable compatibility matrix proof parsers", () => {
  it("parses clean npm resolution and ERESOLVE peer conflicts", () => {
    const ok = parseNpmResolveProof({
      pair: ["tech:nextjs", "tech:react"],
      specs: ["next@15.3.0", "react@19.1.0"],
      exitCode: 0,
      stdout: "added 22 packages",
      stderr: "",
      now: "2026-12-17T00:00:00.000Z",
    });
    expect(ok.status).toBe("verified");
    expect(ok.peer_conflicts).toEqual([]);

    const conflict = parseNpmResolveProof({
      pair: ["tech:react", "tech:legacy-ui"],
      specs: ["react@19.1.0", "legacy-ui@1.0.0"],
      exitCode: 1,
      stdout: "",
      stderr: [
        "npm error code ERESOLVE",
        "npm error ERESOLVE unable to resolve dependency tree",
        'npm error Could not resolve dependency: peer react@"^17.0.0" from legacy-ui@1.0.0',
      ].join("\n"),
    });
    expect(conflict.status).toBe("conflict");
    expect(conflict.peer_conflicts.length).toBeGreaterThanOrEqual(2);
  });

  it("parses uv resolver conflicts", () => {
    const res = parseUvResolveProof({
      pair: ["tech:fastapi", "tech:pydantic"],
      specs: ["fastapi==0.115.0", "pydantic==1.10.0"],
      exitCode: 1,
      stderr:
        "x No solution found when resolving dependencies:\n  fastapi==0.115.0 depends on pydantic>=2.0",
    });
    expect(res.status).toBe("conflict");
    expect(res.peer_conflicts[0]).toContain("No solution found");
  });
});
