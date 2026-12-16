#!/usr/bin/env node
/**
 * Record revision gate.
 *
 * `catalog.version` relies on `record_revision` to notice content edits. This
 * check fails when a resource file changed without its revision increasing.
 * It verifies committed changes (base...HEAD) and working-tree changes
 * (staged, unstaged, and untracked files) separately, and fails closed:
 * an unresolvable base or a git error is a failure, not a skip.
 *
 * Usage: npm run check:revisions
 * Base ref: REVISION_BASE, else origin/<GITHUB_BASE_REF>, else HEAD^.
 * CI needs a full-history checkout (fetch-depth: 0) for the base to resolve.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

function git(args: string[]): string {
  return execFileSync("git", args, { encoding: "utf8" });
}

function gitMayFail(args: string[]): string | null {
  try {
    return git(args);
  } catch {
    return null;
  }
}

export type RevisionState =
  | { kind: "absent" }
  | { kind: "unparsable" }
  | { kind: "ok"; value: number };

/** Extract `record_revision` from frontmatter; tolerates BOM, CRLF, quotes, trailing comments. */
export function parseRevision(text: string): RevisionState {
  const normalized = text.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const frontmatter = normalized.split(/^---$/m)[1] ?? "";
  const match = /^record_revision:\s*"?(\d+)"?\s*(?:#.*)?$/m.exec(frontmatter);
  return match ? { kind: "ok", value: Number(match[1]) } : { kind: "unparsable" };
}

function revisionAt(ref: string, path: string): RevisionState {
  const text = gitMayFail(["show", `${ref}:${path}`]);
  if (text === null) return { kind: "absent" };
  return parseRevision(text);
}

function currentRevision(path: string): RevisionState {
  if (!existsSync(path)) return { kind: "absent" };
  return parseRevision(readFileSync(path, "utf8"));
}

export type NameStatusEntry = { status: string; path: string; oldPath?: string };

/** True for resource markdown files; excludes generated category README.md indexes. */
export function isResourceRecordPath(filePath: string): boolean {
  if (!filePath.endsWith(".md")) return false;
  const base = filePath.split("/").pop() ?? "";
  return base.toLowerCase() !== "readme.md";
}

/** Parse `git diff --name-status -z` output (NUL-separated status/path tokens). */
export function parseNameStatus(zOutput: string): NameStatusEntry[] {
  const tokens = zOutput.split("\0").filter((t) => t.length > 0);
  const entries: NameStatusEntry[] = [];
  let i = 0;
  while (i < tokens.length) {
    const status = tokens[i++] ?? "";
    if ((status.startsWith("R") || status.startsWith("C")) && i + 1 < tokens.length) {
      entries.push({ status, oldPath: tokens[i], path: tokens[i + 1] ?? "" });
      i += 2;
    } else {
      entries.push({ status, path: tokens[i] ?? "" });
      i += 1;
    }
  }
  return entries;
}

function fail(message: string): never {
  process.stderr.write(`ERROR ${message}\n`);
  process.exit(1);
}

/** Assert `after` increased over `before`; absent `before` means a new file (must at least parse). */
function checkIncrease(
  failures: string[],
  label: string,
  path: string,
  before: RevisionState,
  after: RevisionState,
): void {
  if (after.kind === "unparsable") {
    failures.push(`${path}: record_revision missing or unparsable (${label})`);
    return;
  }
  if (before.kind === "unparsable") {
    failures.push(`${path}: record_revision unparsable at base (${label})`);
    return;
  }
  if (before.kind === "ok" && after.kind === "ok" && after.value <= before.value) {
    failures.push(
      `${path}: record_revision ${before.value} -> ${after.value} (must increase, ${label})`,
    );
  }
}

function main(): void {
  const env = process.env;
  const explicit = env["REVISION_BASE"];
  const githubBase = env["GITHUB_BASE_REF"];
  const base = explicit || (githubBase ? `origin/${githubBase}` : "HEAD^");
  if (gitMayFail(["rev-parse", "--verify", `${base}^{commit}`]) === null) {
    fail(
      `cannot resolve revision base "${base}" (fetch full history, e.g. fetch-depth: 0, or set REVISION_BASE)`,
    );
  }

  const committedRaw = gitMayFail([
    "diff",
    "--name-status",
    "-z",
    `${base}...HEAD`,
    "--",
    "knowledge/resources",
  ]);
  if (committedRaw === null) fail(`git diff ${base}...HEAD failed`);
  const committed = parseNameStatus(committedRaw ?? "").filter((e) => isResourceRecordPath(e.path));

  const failures: string[] = [];
  for (const entry of committed) {
    if (entry.status.startsWith("D")) continue;
    const before = revisionAt(base, entry.oldPath ?? entry.path);
    const after = revisionAt("HEAD", entry.path);
    checkIncrease(failures, "committed", entry.path, before, after);
  }

  const worktreeRaw = gitMayFail([
    "diff",
    "--name-status",
    "-z",
    "HEAD",
    "--",
    "knowledge/resources",
  ]);
  if (worktreeRaw === null) fail("git diff HEAD failed");
  const worktree = parseNameStatus(worktreeRaw ?? "").filter((e) => isResourceRecordPath(e.path));
  for (const entry of worktree) {
    if (entry.status.startsWith("D")) continue;
    const before = revisionAt("HEAD", entry.oldPath ?? entry.path);
    const after = currentRevision(entry.path);
    if (after.kind === "absent") continue;
    checkIncrease(failures, "working tree", entry.path, before, after);
  }

  const untrackedRaw = gitMayFail([
    "ls-files",
    "--others",
    "--exclude-standard",
    "-z",
    "--",
    "knowledge/resources",
  ]);
  if (untrackedRaw === null) fail("git ls-files failed");
  const untracked = (untrackedRaw ?? "")
    .split("\0")
    .filter((p) => p.length > 0 && isResourceRecordPath(p));
  for (const path of untracked) {
    checkIncrease(failures, "untracked", path, { kind: "absent" }, currentRevision(path));
  }

  process.stdout.write(`base ${base}, changed resources ${committed.length}\n`);
  for (const failure of failures) process.stdout.write(`ERROR ${failure}\n`);
  if (failures.length > 0) process.exitCode = 1;
}

const isDirectRun =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isDirectRun) main();
