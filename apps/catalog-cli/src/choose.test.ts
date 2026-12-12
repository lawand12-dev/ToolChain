import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { makeTestRecord } from "@toolchain-run/catalog-core";
import { afterEach, describe, expect, it } from "vitest";
import type { CatalogChoice } from "./choices";

const { DatabaseSync } = createRequire(`${process.cwd()}/`)("node:sqlite") as {
  DatabaseSync: new (p: string) => import("node:sqlite").DatabaseSync;
};

const srcDir = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(srcDir, "..", "..", "..");
const cliIndex = join(srcDir, "index.ts");
const tsxBin = join(repoRoot, "node_modules", ".bin", "tsx");

const pgRecord = makeTestRecord({
  id: "tech:postgresql",
  name: "PostgreSQL",
  aliases: ["Postgres"],
  evidence: [
    {
      id: "ev-pg-001",
      claim: "x",
      source_url: "https://www.postgresql.org",
      source_type: "official_documentation",
      scope: {},
      observed_at: "2026-11-30",
      verification: "verified_from_official_source",
      confidence: "high",
    },
  ],
});

const tempDirs: string[] = [];

function makeWorkspace() {
  const dir = mkdtempSync(join(tmpdir(), "toolchain-choose-"));
  tempDirs.push(dir);
  const dbPath = join(dir, "catalog.sqlite");
  const db = new DatabaseSync(dbPath);
  db.exec(
    "CREATE TABLE resources (id TEXT PRIMARY KEY, json TEXT NOT NULL);" +
      "CREATE TABLE redirects (from_id TEXT, from_path TEXT, to_id TEXT NOT NULL, to_path TEXT NOT NULL, type TEXT NOT NULL, moved_at TEXT NOT NULL, reason TEXT NOT NULL);",
  );
  db.prepare("INSERT INTO resources (id, json) VALUES (?, ?)").run(
    pgRecord.id,
    JSON.stringify(pgRecord),
  );
  db.prepare(
    "INSERT INTO redirects (from_id, from_path, to_id, to_path, type, moved_at, reason) VALUES (?, ?, ?, ?, ?, ?, ?)",
  ).run(
    "lib-postgresql",
    null,
    "tech:postgresql",
    "knowledge/resources/postgresql.md",
    "id_alias",
    "2026-12-01",
    "v2 migration",
  );
  db.close();
  const choicesFile = join(dir, ".catalog-choices.json");
  const run = (resource: string) =>
    spawnSync(tsxBin, [cliIndex, "choose", "--resource", resource, "--project", "demo"], {
      cwd: dir,
      encoding: "utf8",
      env: { ...process.env, CATALOG_DB: dbPath },
      timeout: 60_000,
    });
  return { dir, dbPath, choicesFile, run };
}

function readChoices(file: string): CatalogChoice[] {
  return JSON.parse(readFileSync(file, "utf8")) as CatalogChoice[];
}

afterEach(() => {
  for (const dir of tempDirs.splice(0)) rmSync(dir, { recursive: true, force: true });
});

describe("catalog choose", () => {
  it("fails non-zero and writes nothing for an unknown resource", () => {
    const ws = makeWorkspace();
    const res = ws.run("tech:definitely-not-a-resource");
    expect(res.status).toBe(1);
    expect(res.stderr).toContain('cannot resolve resource "tech:definitely-not-a-resource"');
    expect(existsSync(ws.choicesFile)).toBe(false);
  }, 60_000);

  it("saves the canonical ID for an alias input, with cited evidence", () => {
    const ws = makeWorkspace();
    const res = ws.run("Postgres");
    expect(res.status).toBe(0);
    const choices = readChoices(ws.choicesFile);
    expect(choices).toHaveLength(1);
    expect(choices[0]?.resource_id).toBe("tech:postgresql");
    expect(choices[0]?.cited_evidence_ids).toEqual(["ev-pg-001"]);
  }, 60_000);

  it("saves the canonical ID for a redirect input, with cited evidence", () => {
    const ws = makeWorkspace();
    const res = ws.run("lib-postgresql");
    expect(res.status).toBe(0);
    const choices = readChoices(ws.choicesFile);
    expect(choices[0]?.resource_id).toBe("tech:postgresql");
    expect(choices[0]?.cited_evidence_ids).toEqual(["ev-pg-001"]);
  }, 60_000);

  it("saves a valid canonical ID with cited evidence", () => {
    const ws = makeWorkspace();
    const res = ws.run("tech:postgresql");
    expect(res.status).toBe(0);
    expect(res.stdout).toContain("saved choice demo-tech:postgresql");
    const choices = readChoices(ws.choicesFile);
    expect(choices).toHaveLength(1);
    expect(choices[0]?.resource_id).toBe("tech:postgresql");
    expect(choices[0]?.cited_evidence_ids).toEqual(["ev-pg-001"]);
  }, 60_000);
});
