#!/usr/bin/env node
/**
 * Record revision gate.
 *
 * `catalog.version` relies on `record_revision` to notice content edits. This
 * check compares changed resource files against the base ref and fails when a
 * file changed without its revision increasing.
 *
 * Usage: npm run check:revisions
 * Base ref: REVISION_BASE, else origin/<GITHUB_BASE_REF>, else HEAD^.
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

function git(args: string[]): string {
  return execFileSync("git", args, { encoding: "utf8" });
}

function revisionAt(ref: string, path: string): number | null {
  let text: string;
  try {
    text = git(["show", `${ref}:${path}`]);
  } catch {
    return null; // new file
  }
  const frontmatter = text.split(/^---$/m)[1] ?? "";
  const match = /^record_revision:\s*(\d+)\s*$/m.exec(frontmatter);
  return match ? Number(match[1]) : null;
}

function currentRevision(path: string): number | null {
  const text = readFileSync(path, "utf8");
  const frontmatter = text.split(/^---$/m)[1] ?? "";
  const match = /^record_revision:\s*(\d+)\s*$/m.exec(frontmatter);
  return match ? Number(match[1]) : null;
}

const env = process.env;
const explicit = env["REVISION_BASE"];
const githubBase = env["GITHUB_BASE_REF"];
let base = explicit || (githubBase ? `origin/${githubBase}` : "HEAD^");
try {
  git(["rev-parse", "--verify", base]);
} catch {
  base = "HEAD^";
}

let changed: string[] = [];
try {
  changed = git(["diff", "--name-only", `${base}...HEAD`, "--", "knowledge/resources"])
    .split("\n")
    .filter((line) => line.endsWith(".md"));
} catch {
  process.stdout.write(`No base (${base}) available; skipping revision check.\n`);
  process.exit(0);
}

const failures: string[] = [];
for (const path of changed) {
  const before = revisionAt(base, path);
  const after = currentRevision(path);
  if (before === null) continue; // added file
  if (after === null) {
    failures.push(`${path}: record_revision missing`);
  } else if (after <= before) {
    failures.push(`${path}: record_revision ${before} -> ${after} (must increase)`);
  }
}

process.stdout.write(`base ${base}, changed resources ${changed.length}\n`);
for (const failure of failures) process.stdout.write(`ERROR ${failure}\n`);
if (failures.length > 0) process.exitCode = 1;
