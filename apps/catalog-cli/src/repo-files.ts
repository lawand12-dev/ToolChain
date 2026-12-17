import { existsSync, readFileSync, statSync } from "node:fs";
import { basename, join } from "node:path";
import type { RepoContextFileInput } from "@toolchain-run/catalog-core";

const REPO_CONTEXT_FILES = [
  "package.json",
  "pyproject.toml",
  "requirements.txt",
  "Cargo.toml",
  "go.mod",
  "tsconfig.json",
  "wrangler.toml",
  "wrangler.json",
  "wrangler.jsonc",
  "bunfig.toml",
  "deno.json",
  "deno.jsonc",
] as const;

/** Read standard manifest and runtime marker files from a project directory or single file. */
export function readRepoContextFiles(target: string): RepoContextFileInput[] {
  if (!existsSync(target)) return [];
  const st = statSync(target);
  if (st.isFile()) {
    try {
      return [{ filename: basename(target), content: readFileSync(target, "utf8") }];
    } catch {
      return [];
    }
  }
  const files: RepoContextFileInput[] = [];
  for (const name of REPO_CONTEXT_FILES) {
    const full = join(target, name);
    if (!existsSync(full)) continue;
    try {
      files.push({ filename: name, content: readFileSync(full, "utf8") });
    } catch {
      // Ignore unreadable files.
    }
  }
  return files;
}
