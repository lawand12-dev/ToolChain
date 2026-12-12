import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

const srcDir = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(srcDir, "..", "..", "..");
const cliIndex = join(srcDir, "index.ts");
const tsxBin = join(repoRoot, "node_modules", ".bin", "tsx");

let dir: string;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "toolchain-verify-completion-"));
});
afterEach(() => {
  rmSync(dir, { recursive: true, force: true });
});

function run(args: string[]) {
  return spawnSync(tsxBin, [cliIndex, ...args], { encoding: "utf8", cwd: repoRoot });
}

describe("catalog verify-completion", () => {
  it("exits 2 (unknown) when only claims are supplied, never a false pass", () => {
    const claims = join(dir, "claims.txt");
    writeFileSync(claims, "all tests pass\n# a comment\n");
    const res = run(["verify-completion", "--claims", claims, "--format", "json"]);
    expect(res.status).toBe(2);
    const out = JSON.parse(res.stdout) as { status: string; unverified_claims: string[] };
    expect(out.status).toBe("unknown");
    expect(out.unverified_claims).toEqual(["all tests pass"]);
  });

  it("exits 1 (fail) when a supplied check fails", () => {
    const claims = join(dir, "claims.txt");
    const checks = join(dir, "checks.json");
    writeFileSync(claims, "tests pass\n");
    writeFileSync(checks, JSON.stringify([{ id: "tests", status: "fail" }]));
    const res = run([
      "verify-completion",
      "--claims",
      claims,
      "--checks",
      checks,
      "--format",
      "json",
    ]);
    expect(res.status).toBe(1);
    const out = JSON.parse(res.stdout) as { status: string };
    expect(out.status).toBe("fail");
  });

  it("rejects malformed audit JSON with exit 1 and no stdout verdict", () => {
    const claims = join(dir, "claims.txt");
    const audit = join(dir, "audit.json");
    writeFileSync(claims, "tests pass\n");
    writeFileSync(audit, "{not json");
    const res = run(["verify-completion", "--claims", claims, "--audit", audit]);
    expect(res.status).toBe(1);
    expect(res.stderr).toContain("Cannot read audit JSON");
    expect(res.stdout).not.toContain("verify-completion:");
  });

  it("requires an existing claims file", () => {
    const res = run(["verify-completion"]);
    expect(res.status).toBe(1);
    expect(res.stderr).toContain("--claims");
  });
});
