/**
 * Load org/repo policy from `toolchain.policy.yaml`, `toolchain.policy.yml`,
 * `.toolchain/policy.yaml`, or `.toolchain/policy.json`.
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import {
  parseRepoPolicy,
  parseRepoPolicyObject,
  type RepoPolicy,
  type RepoPolicyParseResult,
} from "@toolchain-run/catalog-core";
import { load as loadYaml } from "js-yaml";

export const DEFAULT_POLICY_FILENAMES = [
  "toolchain.policy.yaml",
  "toolchain.policy.yml",
  ".toolchain/policy.yaml",
  ".toolchain/policy.yml",
  ".toolchain/policy.json",
] as const;

export type LoadedPolicy = {
  path: string;
  policy: RepoPolicy;
  errors: string[];
};

/** Parse raw YAML or JSON policy file content into a validated RepoPolicy. */
export function parsePolicyText(filename: string, text: string): RepoPolicyParseResult {
  if (filename.toLowerCase().endsWith(".json")) {
    return parseRepoPolicy(text);
  }
  try {
    const raw = loadYaml(text);
    return parseRepoPolicyObject(raw);
  } catch (err) {
    return {
      policy: {},
      errors: [`invalid YAML: ${err instanceof Error ? err.message : String(err)}`],
    };
  }
}

/** Discover and load an org policy file from `policyPath` or `dir`. */
export function loadPolicyFile(opts: { policyPath?: string; dir?: string }): LoadedPolicy | null {
  if (opts.policyPath) {
    if (!existsSync(opts.policyPath)) {
      return {
        path: opts.policyPath,
        policy: {},
        errors: [`policy file not found: ${opts.policyPath}`],
      };
    }
    const text = readFileSync(opts.policyPath, "utf8");
    const parsed = parsePolicyText(opts.policyPath, text);
    return { path: opts.policyPath, ...parsed };
  }

  const baseDir = opts.dir ?? ".";
  for (const rel of DEFAULT_POLICY_FILENAMES) {
    const candidate = join(baseDir, rel);
    if (existsSync(candidate)) {
      const text = readFileSync(candidate, "utf8");
      const parsed = parsePolicyText(candidate, text);
      return { path: candidate, ...parsed };
    }
  }
  return null;
}
