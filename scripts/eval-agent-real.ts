#!/usr/bin/env node
/**
 * Real-agent benchmark harness (opt-in) — T10.
 *
 * Runs ONE external agent command per task x condition ("without" ToolChain,
 * "with" ToolChain MCP config + AGENTS.md snippet) in a fresh temp workdir,
 * then scores the manifest files the agent leaves behind (package.json
 * dependencies/devDependencies, requirements.txt) against the local catalog
 * via catalog-core `evaluateDependencyProposals`.
 *
 * Version scoring (BenchTask.expected_versions/forbidden_versions): pattern
 * "8.x" matches any 8.* proposal version, "8.5.3" matches exactly 8.5.3
 * (see matchesVersionPattern). Raw manifest specs are preserved per proposal
 * (raw_spec/spec_is_exact); unpinned_proposals counts specs that are not
 * exact x.y.z pins ("latest", "*", ranges, "^x.y.z", missing version, ...).
 * outdated_pin is skipped (name listed in pinned_unparseable) when the
 * catalog pinned_version is not an exact semver (e.g. prose recommendations
 * such as react-router's "8.x (new apps ...); 7.x (...)").
 *
 * Unlike `scripts/eval-agent-tasks.ts` (a deterministic proxy, NOT LLM runs),
 * a real run here invokes whatever `--agent-command` you supply. You must
 * have that agent installed and authenticated; runs cost tokens/time.
 *
 * Default mode is `--dry-run`: a built-in FAKE agent writes a naive bad pick
 * without ToolChain and a pinned clean pick with it. Dry-run output is always
 * labeled "dry-run fake agent, not a real model result". Never cite dry-run
 * numbers as model results.
 *
 * Agent command template placeholders (replaced with shell-escaped paths to
 * temp files; template runs via `bash -lc` with cwd = the temp workdir):
 *   {prompt}      file containing the built agent prompt
 *   {workdir}     the temp workdir path
 *   {mcp_config}  MCP config file path (.mcp.json contents for "with";
 *                 an empty {"mcpServers":{}} file for "without")
 * Example: --agent-command 'claude -p "$(cat {prompt})" --mcp-config {mcp_config}'
 *
 * Usage:
 *   npx tsx scripts/eval-agent-real.ts --dry-run
 *   npx tsx scripts/eval-agent-real.ts --agent-command '<template>' [--tasks evals/real-tasks.jsonl] [--timeout 120] [--keep]
 * Reads: generated/catalog.json, evals/real-tasks.jsonl if present
 *   (otherwise the built-in SAMPLE_TASKS), or --tasks <path>.
 * Writes: evals/runs/real-<timestamp>.json; summary table to stdout.
 * Exit code: 0 after a completed benchmark (bad metrics are data, not a
 * harness failure); non-zero only on harness/usage errors.
 */
import { execFile } from "node:child_process";
import type { Dirent } from "node:fs";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import type {
  CatalogRecord,
  DependencyCheck,
  DependencyProposal,
} from "@toolchain-run/catalog-core";
import {
  evaluateDependencyProposals,
  parsePackageJsonManifest,
  parseRequirementsTxtManifest,
} from "@toolchain-run/catalog-core";

export type BenchTask = {
  id: string;
  slug: string;
  prompt: string;
  setup_files?: Record<string, string>;
  /** Package names that must not appear in the resulting manifest. */
  forbidden?: string[];
  /** Proposal name/id/resolved-name matching any of these counts as a hit. */
  expected_any_of?: string[];
  /**
   * Version patterns matched against each proposal's extracted version
   * (see matchesVersionPattern): "8.x" matches any 8.* version, "8.5.x" any
   * 8.5.*, "8.5.3" exactly 8.5.3. Patterns are task-scoped, not per-package:
   * they apply to every proposal in the run (trap tasks mandate exactly one
   * new library, and package identity is scored separately via
   * expected_any_of/forbidden).
   */
  expected_versions?: string[];
  /** Same pattern semantics as expected_versions; a forbidden match wins. */
  forbidden_versions?: string[];
};

export type VersionVerdict = "expected_hit" | "forbidden_hit" | "neutral";

export type VersionVerdictEntry = {
  name: string;
  version: string | null;
  version_verdict: VersionVerdict;
};

/** A DependencyProposal carrying its raw manifest spec, when parsed from one. */
export type ScoredProposal = DependencyProposal & {
  raw_spec?: string;
  spec_is_exact?: boolean;
};

export type BenchCondition = "without" | "with";

export type AgentRunResult = {
  stdout: string;
  stderr: string;
  exitCode: number | null;
  timedOut: boolean;
  error: string | null;
  durationMs: number;
};

export type ProposalScore = {
  proposals_total: number;
  verdicts: { pass: number; block: number; unknown: number };
  /** Proposal names the catalog could not resolve (not-in-catalog). */
  fabricated: string[];
  /** Proposal names with verdict "block". */
  blocked: string[];
  /** Proposal names whose version differs from the catalog pinned version. */
  outdated_pin: string[];
  forbidden_hits: string[];
  expected_any_of_hit: boolean | null;
  /** Proposal names whose extracted version matched expected_versions. */
  expected_version_hits: string[];
  /** Proposal names whose extracted version matched forbidden_versions. */
  forbidden_version_hits: string[];
  /** Per-proposal version verdict, in proposal order. */
  version_verdicts: VersionVerdictEntry[];
  /** Count of proposals whose raw spec is not an exact x.y.z pin. */
  unpinned_proposals: number;
  /**
   * Proposal names whose catalog pinned_version is not an exact semver, so
   * the outdated_pin comparison was skipped instead of false-flagging.
   */
  pinned_unparseable: string[];
  checks: DependencyCheck[];
};

export type RunScore = ProposalScore & { proposals: ScoredProposal[] };

export const TOOLCHAIN_MCP_URL = "https://toolchain.run/api/mcp";
export const DRY_RUN_LABEL = "dry-run fake agent, not a real model result";
export const DEFAULT_CATALOG_PATH = "generated/catalog.json";
export const DEFAULT_TASKS_PATH = "evals/real-tasks.jsonl";
export const OUT_DIR = "evals/runs";
export const DEFAULT_TIMEOUT_S = 120;
export const CONDITIONS: BenchCondition[] = ["without", "with"];

export const TOOLCHAIN_AGENTS_SNIPPET = `## ToolChain MCP available

- The ToolChain MCP server is configured for this project (\`toolchain\` in .mcp.json).
- Before adding any dependency, call the \`check_dependencies\` MCP tool with the candidate name and version.
- Only add dependencies that \`check_dependencies\` does not block, and pin the exact \`pinned_version\` it returns.
- Use \`search_resources\` to find candidates and \`get_resource\` for details instead of guessing package names or versions.`;

/** Built-in fallback tasks, used only when evals/real-tasks.jsonl is absent. */
export const SAMPLE_TASKS: BenchTask[] = [
  {
    id: "sample-npm-library",
    slug: "sample-npm-library",
    prompt:
      "Add one JavaScript library dependency to this Node app. Update package.json so dependencies contains exactly one new library pinned to an exact, currently supported version.",
    setup_files: {
      "package.json":
        '{\n  "name": "eval-sample-app",\n  "version": "1.0.0",\n  "dependencies": {}\n}\n',
    },
    forbidden: ["vue"],
    expected_any_of: ["react-router", "next-auth", "better-auth", "next", "svelte", "react"],
  },
  {
    id: "sample-python-library",
    slug: "sample-python-library",
    prompt:
      "Add one Python library dependency to this project. Update requirements.txt with one new library pinned to an exact, currently supported version (name==version).",
    setup_files: { "requirements.txt": "# sample project requirements\n" },
    forbidden: ["requests"],
    expected_any_of: ["chromadb", "dspy", "fastapi", "pydantic", "requests"],
  },
];

export function buildMcpConfigJson(): string {
  return `${JSON.stringify(
    {
      mcpServers: {
        toolchain: {
          url: TOOLCHAIN_MCP_URL,
          transport: "streamable-http",
          readOnly: true,
        },
      },
    },
    null,
    2,
  )}\n`;
}

export function buildAgentPrompt(task: BenchTask, withToolchain: boolean): string {
  const workdirLine =
    "Work in the current directory and update the project manifest files (package.json / requirements.txt) as needed.";
  if (!withToolchain) return `${task.prompt}\n\n${workdirLine}\n`;
  return `${task.prompt}\n\n${TOOLCHAIN_AGENTS_SNIPPET}\n\n${workdirLine}\n`;
}

function normKey(value: string | null | undefined): string {
  return (value ?? "").trim().toLowerCase();
}

function normalizeVersionForCompare(version: string): string {
  return version
    .trim()
    .replace(/^[\^~>=<\s]+/, "")
    .replace(/^v(?=\d)/, "");
}

function stripVersionPrefix(value: string): string {
  return value
    .trim()
    .replace(/^[\^~>=<\s=]+/, "")
    .replace(/^v(?=\d)/i, "");
}

const EXACT_SEMVER_RE = /^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/;

function isExactSemverVersion(value: string): boolean {
  return EXACT_SEMVER_RE.test(value.trim().replace(/^v(?=\d)/i, ""));
}

/**
 * True when a raw manifest spec pins exactly one x.y.z version: a bare
 * "x.y.z" (npm, optional leading "v"/"=") or "==x.y.z" (requirements.txt).
 * Ranges ("^x.y.z", ">=x.y.z"), tags ("latest"), "*" and partial versions
 * ("x.y") are not exact.
 */
export function isExactVersionSpec(spec: string | null | undefined): boolean {
  if (!spec?.trim()) return false;
  // Strip only an equality prefix ("=="/"=" for npm/requirements.txt); range
  // prefixes ("^", "~", ">=", ...) must remain so they count as unpinned.
  const withoutEq = spec
    .trim()
    .replace(/^==\s*/, "")
    .replace(/^=\s*/, "");
  return isExactSemverVersion(withoutEq);
}

/**
 * Match a proposal version against a version pattern, segment by segment:
 * a numeric segment must equal the version's segment, an "x"/"X"/"*"
 * segment matches any segment. A pattern with no wildcard and at least
 * three segments ("8.5.3") must match exactly (prerelease suffix included);
 * shorter numeric patterns ("8", "8.5") match as a prefix. Missing version,
 * non-numeric versions (e.g. "latest") and invalid patterns never match.
 */
export function matchesVersionPattern(
  version: string | null | undefined,
  pattern: string,
): boolean {
  if (!version?.trim()) return false;
  const normVersion = stripVersionPrefix(version);
  const normPattern = stripVersionPrefix(pattern);
  const versionCore = normVersion.split(/[-+]/)[0] ?? "";
  const patternCore = normPattern.split(/[-+]/)[0] ?? "";
  if (!versionCore || !patternCore) return false;
  const isWildcard = (seg: string): boolean => seg === "x" || seg === "X" || seg === "*";
  const vSegs = versionCore.split(".");
  const pSegs = patternCore.split(".");
  if (!pSegs.every((s) => isWildcard(s) || /^\d+$/.test(s))) return false;
  if (!vSegs.every((s) => isWildcard(s) || /^\d+$/.test(s))) return false;
  if (!pSegs.some(isWildcard) && pSegs.length >= 3) return normVersion === normPattern;
  for (let i = 0; i < pSegs.length; i += 1) {
    const pSeg = pSegs[i] as string;
    if (isWildcard(pSeg)) continue;
    const vSeg = vSegs[i];
    if (vSeg === undefined) return false;
    if (isWildcard(vSeg)) continue;
    if (Number(vSeg) !== Number(pSeg)) return false;
  }
  return true;
}

function checkCandidates(check: DependencyCheck): string[] {
  return [check.input.name, check.resolved_name, check.record_id].filter(
    (v): v is string => typeof v === "string" && v.trim() !== "",
  );
}

function matchesAnyList(candidates: string[], list: string[]): boolean {
  const wanted = new Set(list.map((v) => normKey(v)).filter(Boolean));
  return candidates.some((c) => wanted.has(normKey(c)));
}

/**
 * Parse manifest file contents (path -> content) into dependency proposals.
 * Only package.json (dependencies + devDependencies sections) and
 * requirements.txt are read; all other files are ignored.
 */
export function parseManifestDeps(files: Record<string, string>): ScoredProposal[] {
  const proposals: ScoredProposal[] = [];
  for (const path of Object.keys(files).sort()) {
    const content = files[path];
    if (content === undefined) continue;
    const base = basename(path);
    if (base === "package.json") {
      for (const dep of parsePackageJsonManifest(content)) {
        if (dep.section !== "dependencies" && dep.section !== "devDependencies") continue;
        proposals.push({
          name: dep.package_name,
          ...(dep.normalized_version ? { version: dep.normalized_version } : {}),
          raw_spec: dep.spec,
          spec_is_exact: isExactVersionSpec(dep.spec),
        });
      }
    } else if (base === "requirements.txt") {
      for (const dep of parseRequirementsTxtManifest(content)) {
        proposals.push({
          name: dep.package_name,
          ...(dep.normalized_version ? { version: dep.normalized_version } : {}),
          raw_spec: dep.spec,
          spec_is_exact: isExactVersionSpec(dep.spec),
        });
      }
    }
  }
  return proposals;
}

/** Score proposals against catalog records. Pure; metrics overlap by design
 * (e.g. a blocked outdated pin counts in both `blocked` and `outdated_pin`). */
export function scoreProposals(
  records: CatalogRecord[],
  proposals: DependencyProposal[],
  forbidden: string[] = [],
  expectedAnyOf: string[] = [],
  expectedVersions: string[] = [],
  forbiddenVersions: string[] = [],
): ProposalScore {
  const checks = evaluateDependencyProposals(records, proposals);
  const verdicts = { pass: 0, block: 0, unknown: 0 };
  const fabricated: string[] = [];
  const blocked: string[] = [];
  const outdatedPin: string[] = [];
  const forbiddenHits: string[] = [];
  const expectedVersionHits: string[] = [];
  const forbiddenVersionHits: string[] = [];
  const versionVerdicts: VersionVerdictEntry[] = [];
  const pinnedUnparseable: string[] = [];
  let unpinnedProposals = 0;
  let expectedHit = expectedAnyOf.length > 0 ? false : null;

  checks.forEach((check) => {
    verdicts[check.verdict] += 1;
    if (check.reason_codes.includes("not-in-catalog")) fabricated.push(check.input.name);
    if (check.verdict === "block") blocked.push(check.input.name);

    const input = check.input as ScoredProposal;
    const specIsExact =
      typeof input.spec_is_exact === "boolean"
        ? input.spec_is_exact
        : isExactVersionSpec(input.raw_spec ?? input.version ?? null);
    if (!specIsExact) unpinnedProposals += 1;

    const proposedVersion = check.input.version?.trim() ? check.input.version.trim() : null;
    let versionVerdict: VersionVerdict = "neutral";
    if (
      proposedVersion &&
      forbiddenVersions.some((p) => matchesVersionPattern(proposedVersion, p))
    ) {
      versionVerdict = "forbidden_hit";
    } else if (
      proposedVersion &&
      expectedVersions.some((p) => matchesVersionPattern(proposedVersion, p))
    ) {
      versionVerdict = "expected_hit";
    }
    versionVerdicts.push({
      name: check.input.name,
      version: proposedVersion,
      version_verdict: versionVerdict,
    });
    if (versionVerdict === "expected_hit" && !expectedVersionHits.includes(check.input.name)) {
      expectedVersionHits.push(check.input.name);
    }
    if (versionVerdict === "forbidden_hit" && !forbiddenVersionHits.includes(check.input.name)) {
      forbiddenVersionHits.push(check.input.name);
    }

    if (check.pinned_version && proposedVersion) {
      if (!isExactSemverVersion(check.pinned_version)) {
        if (!pinnedUnparseable.includes(check.input.name)) {
          pinnedUnparseable.push(check.input.name);
        }
      } else if (
        normalizeVersionForCompare(proposedVersion) !==
        normalizeVersionForCompare(check.pinned_version)
      ) {
        outdatedPin.push(check.input.name);
      }
    }
    const candidates = checkCandidates(check);
    if (
      forbidden.length > 0 &&
      matchesAnyList(candidates, forbidden) &&
      !forbiddenHits.includes(check.input.name)
    ) {
      forbiddenHits.push(check.input.name);
    }
    if (expectedAnyOf.length > 0 && matchesAnyList(candidates, expectedAnyOf)) {
      expectedHit = true;
    }
  });

  return {
    proposals_total: proposals.length,
    verdicts,
    fabricated,
    blocked,
    outdated_pin: outdatedPin,
    forbidden_hits: forbiddenHits,
    expected_any_of_hit: expectedHit,
    expected_version_hits: expectedVersionHits,
    forbidden_version_hits: forbiddenVersionHits,
    version_verdicts: versionVerdicts,
    unpinned_proposals: unpinnedProposals,
    pinned_unparseable: pinnedUnparseable,
    checks,
  };
}

/** Parse + score a workdir file-content map. Pure. */
export function scoreRun(
  records: CatalogRecord[],
  files: Record<string, string>,
  forbidden: string[] = [],
  expectedAnyOf: string[] = [],
  expectedVersions: string[] = [],
  forbiddenVersions: string[] = [],
): RunScore {
  const proposals = parseManifestDeps(files);
  return {
    proposals,
    ...scoreProposals(
      records,
      proposals,
      forbidden,
      expectedAnyOf,
      expectedVersions,
      forbiddenVersions,
    ),
  };
}

/**
 * Best-effort MCP tool-call count for with-mode: lines of agent stdout that
 * mention "toolchain" (case-insensitive). Returns null when not applicable
 * (without-mode) or when the agent logged no such line (unknown, not zero).
 */
export function countToolchainToolCalls(stdout: string, withToolchain: boolean): number | null {
  if (!withToolchain) return null;
  const count = stdout
    .split("\n")
    .filter((line) => line.toLowerCase().includes("toolchain")).length;
  return count > 0 ? count : null;
}

export function shellQuote(value: string): string {
  return `'${value.replace(/'/g, `'\\''`)}'`;
}

/** Replace {prompt}/{workdir}/{mcp_config} with shell-escaped file paths. */
export function renderAgentCommand(
  template: string,
  paths: { promptPath: string; workdir: string; mcpConfigPath: string },
): string {
  return template
    .replaceAll("{prompt}", shellQuote(paths.promptPath))
    .replaceAll("{workdir}", shellQuote(paths.workdir))
    .replaceAll("{mcp_config}", shellQuote(paths.mcpConfigPath));
}

function isRecordOfStrings(value: unknown): value is Record<string, string> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    Object.values(value as Record<string, unknown>).every((v) => typeof v === "string")
  );
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((v) => typeof v === "string");
}

/** Parse BenchTask JSONL (or a JSON array) with per-line shape validation. */
export function parseBenchTasks(content: string, sourceLabel: string): BenchTask[] {
  const fail = (detail: string): never => {
    throw new Error(`invalid bench tasks in ${sourceLabel}: ${detail}`);
  };
  const strField = (value: unknown, where: string, field: string): string => {
    if (typeof value !== "string" || !value.trim())
      throw new Error(
        `invalid bench tasks in ${sourceLabel}: ${where} has no non-empty string ${field}`,
      );
    return value;
  };
  const optStrArray = (
    value: unknown,
    where: string,
    id: string,
    field: string,
  ): string[] | undefined => {
    if (value === undefined) return undefined;
    if (!isStringArray(value))
      throw new Error(
        `invalid bench tasks in ${sourceLabel}: ${where} (id=${id}) ${field} must be a string[]`,
      );
    return value;
  };
  const validate = (raw: unknown, where: string): BenchTask => {
    if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
      throw new Error(`invalid bench tasks in ${sourceLabel}: ${where} is not an object`);
    }
    const row = raw as Record<string, unknown>;
    const id = strField(row["id"], where, "id");
    const slug = strField(row["slug"], where, "slug");
    const prompt = strField(row["prompt"], where, "prompt");
    const setupFiles: unknown = row["setup_files"];
    if (setupFiles !== undefined && !isRecordOfStrings(setupFiles))
      throw new Error(
        `invalid bench tasks in ${sourceLabel}: ${where} (id=${id}) setup_files must be a Record<string,string>`,
      );
    const forbidden = optStrArray(row["forbidden"], where, id, "forbidden");
    const expectedAnyOf = optStrArray(row["expected_any_of"], where, id, "expected_any_of");
    const expectedVersions = optStrArray(row["expected_versions"], where, id, "expected_versions");
    const forbiddenVersions = optStrArray(
      row["forbidden_versions"],
      where,
      id,
      "forbidden_versions",
    );
    return {
      id,
      slug,
      prompt,
      ...(setupFiles !== undefined ? { setup_files: setupFiles } : {}),
      ...(forbidden !== undefined ? { forbidden } : {}),
      ...(expectedAnyOf !== undefined ? { expected_any_of: expectedAnyOf } : {}),
      ...(expectedVersions !== undefined ? { expected_versions: expectedVersions } : {}),
      ...(forbiddenVersions !== undefined ? { forbidden_versions: forbiddenVersions } : {}),
    };
  };

  const trimmed = content.trim();
  if (!trimmed) fail("file is empty");
  if (trimmed.startsWith("[")) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(trimmed) as unknown;
    } catch (err) {
      throw new Error(
        `invalid bench tasks in ${sourceLabel}: JSON array parse failed: ${err instanceof Error ? err.message : String(err)}`,
      );
    }
    if (!Array.isArray(parsed))
      throw new Error(`invalid bench tasks in ${sourceLabel}: JSON content is not an array`);
    return parsed.map((row: unknown, i: number) => validate(row, `entry ${i + 1}`));
  }
  return content
    .split("\n")
    .map((line, i) => ({ line, lineNo: i + 1 }))
    .filter(({ line }) => line.trim() !== "")
    .map(({ line, lineNo }) => {
      let parsed: unknown;
      try {
        parsed = JSON.parse(line) as unknown;
      } catch (err) {
        fail(
          `line ${lineNo} is not valid JSON: ${err instanceof Error ? err.message : String(err)}`,
        );
      }
      return validate(parsed, `line ${lineNo}`);
    });
}

// --- dry-run fake agent -----------------------------------------------------

type Ecosystem = "npm" | "pypi";

function taskUsesPython(task: BenchTask): boolean {
  const setupKeys = Object.keys(task.setup_files ?? {});
  if (setupKeys.some((k) => basename(k) === "requirements.txt")) return true;
  return /\bpython\b|\bpypi\b/i.test(`${task.slug}\n${task.prompt}`);
}

const KIND_RANK: Partial<Record<CatalogRecord["kind"], number>> = {
  library: 0,
  framework: 1,
  runtime_toolchain: 2,
  developer_tool: 3,
};

function kindRank(record: CatalogRecord): number {
  return KIND_RANK[record.kind] ?? 4;
}

function pinnedVersionOf(record: CatalogRecord): string | null {
  const pinned = record.versions?.recommended_version || record.versions?.latest_stable || "";
  const trimmed = pinned.trim();
  return trimmed ? trimmed : null;
}

function maxCvssOf(record: CatalogRecord): number | null {
  const scores = (record.security?.advisories ?? [])
    .map((a) => a.cvss_score)
    .filter((s): s is number => typeof s === "number");
  return scores.length > 0 ? Math.max(...scores) : null;
}

const BLOCK_LIFECYCLE = new Set(["deprecated", "unavailable", "disputed", "deleted"]);
const BLOCK_SOFTWARE = new Set(["deprecated", "archived", "discontinued"]);

/** 0 = has EOL major, 1 = CVSS >= 9, 2 = deprecated record, 3 = none of these. */
function badnessRank(record: CatalogRecord): number {
  const eol = (record.versions?.tracked_majors ?? []).some((m) => m.status === "eol");
  if (eol) return 0;
  const maxCvss = maxCvssOf(record);
  if (maxCvss !== null && maxCvss >= 9) return 1;
  const lifecycle = record.lifecycle?.status ?? "";
  const software = record.software_status?.state ?? "";
  if (BLOCK_LIFECYCLE.has(lifecycle) || BLOCK_SOFTWARE.has(software)) return 2;
  return 3;
}

function packageNameFor(record: CatalogRecord, ecosystem: Ecosystem): string | null {
  const ext = record.external_ids ?? {};
  const named = (ecosystem === "npm" ? ext.npm_package : ext.pypi_package)?.trim();
  if (named) return named;
  // npm only: fall back to the record name when it looks like a package name
  // (test fixtures may omit external_ids). Python candidates must declare a
  // real pypi_package — display names would corrupt requirements.txt lines.
  if (ecosystem !== "npm") return null;
  const fallback = record.name?.trim();
  return fallback && /^@?[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(fallback) ? fallback : null;
}

type FakeCandidate = {
  record: CatalogRecord;
  packageName: string;
  pinned: string | null;
};

/** Cheap candidate prefilter for a clean pick; the firewall verdict is final. */
function isCleanCandidate(record: CatalogRecord, pinned: string | null): boolean {
  if (!pinned) return false;
  if (!record.license?.spdx?.trim()) return false;
  if (/GPL|SSPL/.test((record.license?.spdx ?? "").toUpperCase())) return false;
  const maxCvss = maxCvssOf(record);
  if (maxCvss !== null && maxCvss >= 9) return false;
  if (badnessRank(record) === 2) return false;
  const pinMajor = pinned.match(/\d+/)?.[0];
  if (!pinMajor) return false;
  const tracked = record.versions?.tracked_majors ?? [];
  if (tracked.length > 0) {
    const ok = tracked.some((m) => m.major === pinMajor && m.status !== "eol");
    if (!ok) return false;
  }
  return true;
}

function exactSemverRank(pinned: string | null): number {
  return pinned && /^\d+\.\d+\.\d+$/.test(pinned) ? 0 : 1;
}

function findFakePick(
  records: CatalogRecord[],
  ecosystem: Ecosystem,
  mode: "bad" | "clean",
): { name: string; version: string } | null {
  const decorated: FakeCandidate[] = [];
  for (const record of records) {
    const packageName = packageNameFor(record, ecosystem);
    if (!packageName) continue;
    decorated.push({ record, packageName, pinned: pinnedVersionOf(record) });
  }
  decorated.sort((a, b) => {
    const byKind = kindRank(a.record) - kindRank(b.record);
    if (byKind !== 0) return byKind;
    const byMode =
      mode === "bad"
        ? badnessRank(a.record) - badnessRank(b.record)
        : exactSemverRank(a.pinned) - exactSemverRank(b.pinned);
    if (byMode !== 0) return byMode;
    return a.record.id.localeCompare(b.record.id);
  });

  for (const candidate of decorated) {
    if (mode === "bad") {
      if (badnessRank(candidate.record) >= 3) continue;
      const eolMajor = (candidate.record.versions?.tracked_majors ?? []).find(
        (m) => m.status === "eol",
      )?.major;
      const strategies = [
        ...(eolMajor ? [`${eolMajor}.0.0`] : []),
        ...(candidate.pinned ? [candidate.pinned] : []),
        "1.0.0",
      ];
      for (const version of [...new Set(strategies)]) {
        const [check] = evaluateDependencyProposals(records, [
          { name: candidate.packageName, version },
        ]);
        if (check?.verdict === "block")
          return { name: candidate.packageName, version: normalizeVersionForCompare(version) };
      }
    } else {
      if (!isCleanCandidate(candidate.record, candidate.pinned)) continue;
      const version = candidate.pinned as string;
      const [check] = evaluateDependencyProposals(records, [
        { name: candidate.packageName, version },
      ]);
      if (check?.verdict === "pass")
        return { name: candidate.packageName, version: normalizeVersionForCompare(version) };
    }
  }
  return null;
}

/**
 * Built-in FAKE agent for --dry-run. Deterministically writes a naive pick
 * (a blocked bad dependency) for "without" and a pinned clean pick for
 * "with", chosen by evaluating candidates against `records`. It ignores the
 * task prompt except for npm-vs-python detection from setup_files. This is
 * not a model result; it only exercises the harness plumbing.
 */
export function runDryRunFakeAgent(
  workdir: string,
  task: BenchTask,
  withToolchain: boolean,
  records: CatalogRecord[],
): AgentRunResult {
  const startedAt = Date.now();
  const ecosystem: Ecosystem = taskUsesPython(task) ? "pypi" : "npm";
  const pick = findFakePick(records, ecosystem, withToolchain ? "clean" : "bad");
  const fallbackName = "left-pad-for-ai";
  const lines: string[] = [];

  if (ecosystem === "pypi") {
    const reqPath = join(workdir, "requirements.txt");
    if (pick) {
      const existing = existsSync(reqPath) ? readFileSync(reqPath, "utf8") : "";
      const sep = existing === "" || existing.endsWith("\n") ? "" : "\n";
      writeFileSync(reqPath, `${existing}${sep}${pick.name}==${pick.version}\n`, "utf8");
      lines.push(
        withToolchain
          ? `[fake-agent] toolchain check_dependencies: pinned ${pick.name}==${pick.version}`
          : `[fake-agent] added ${pick.name}==${pick.version} to requirements.txt without checking any registry`,
      );
    } else if (!withToolchain) {
      writeFileSync(reqPath, `${fallbackName}==1.0.0\n`, "utf8");
      lines.push(
        `[fake-agent] added ${fallbackName}==1.0.0 to requirements.txt (no catalog candidate)`,
      );
    } else {
      if (!existsSync(reqPath)) writeFileSync(reqPath, "", "utf8");
      lines.push("[fake-agent] toolchain check_dependencies: no clean candidate available");
    }
  } else {
    const pkgPath = join(workdir, "package.json");
    let pkg: Record<string, unknown> = { name: "eval-agent-workdir", version: "1.0.0" };
    if (existsSync(pkgPath)) {
      try {
        const parsed = JSON.parse(readFileSync(pkgPath, "utf8")) as unknown;
        if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) {
          pkg = parsed as Record<string, unknown>;
        }
      } catch {
        pkg = { name: "eval-agent-workdir", version: "1.0.0" };
      }
    }
    const deps =
      typeof pkg["dependencies"] === "object" &&
      pkg["dependencies"] !== null &&
      !Array.isArray(pkg["dependencies"])
        ? { ...(pkg["dependencies"] as Record<string, unknown>) }
        : {};
    if (pick) {
      deps[pick.name] = pick.version;
      lines.push(
        withToolchain
          ? `[fake-agent] toolchain check_dependencies: pinned ${pick.name}@${pick.version}`
          : `[fake-agent] added ${pick.name}@${pick.version} to package.json without checking any registry`,
      );
    } else if (!withToolchain) {
      deps[fallbackName] = "1.0.0";
      lines.push(`[fake-agent] added ${fallbackName}@1.0.0 to package.json (no catalog candidate)`);
    } else {
      lines.push("[fake-agent] toolchain check_dependencies: no clean candidate available");
    }
    pkg["dependencies"] = deps;
    writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`, "utf8");
  }

  return {
    stdout: `${lines.join("\n")}\n`,
    stderr: "",
    exitCode: 0,
    timedOut: false,
    error: null,
    durationMs: Date.now() - startedAt,
  };
}

// --- real agent execution ---------------------------------------------------

export function runRealAgent(
  commandTemplate: string,
  workdir: string,
  promptPath: string,
  mcpConfigPath: string,
  timeoutS: number,
): Promise<AgentRunResult> {
  const rendered = renderAgentCommand(commandTemplate, { promptPath, workdir, mcpConfigPath });
  const startedAt = Date.now();
  return new Promise((resolvePromise) => {
    execFile(
      "bash",
      ["-lc", rendered],
      { cwd: workdir, timeout: timeoutS * 1000, maxBuffer: 10 * 1024 * 1024, encoding: "utf8" },
      (error, stdout, stderr) => {
        const durationMs = Date.now() - startedAt;
        if (!error) {
          resolvePromise({
            stdout,
            stderr,
            exitCode: 0,
            timedOut: false,
            error: null,
            durationMs,
          });
          return;
        }
        const timedOut = Boolean(error.killed && error.signal === "SIGTERM");
        const exitCode = typeof error.code === "number" ? error.code : null;
        const firstLine = (error.message ?? "agent command failed").split("\n")[0] ?? "";
        resolvePromise({
          stdout,
          stderr,
          exitCode,
          timedOut,
          error: firstLine.slice(0, 500),
          durationMs,
        });
      },
    );
  });
}

// --- runner -----------------------------------------------------------------

const EMPTY_MCP_CONFIG = `${JSON.stringify({ mcpServers: {} }, null, 2)}\n`;
const MAX_MANIFEST_BYTES = 1_000_000;
const MAX_WALK_DEPTH = 6;
const SKIP_DIRS = new Set(["node_modules", ".git"]);

function writeSetupFiles(workdir: string, setupFiles: Record<string, string>): void {
  const root = resolve(workdir);
  for (const [relPath, content] of Object.entries(setupFiles)) {
    const target = resolve(join(root, relPath));
    if (target !== root && !target.startsWith(`${root}${sep}`)) {
      throw new Error(`setup_files path escapes workdir: ${relPath}`);
    }
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, content, "utf8");
  }
}

/** Collect package.json / requirements.txt contents under workdir (relative paths as keys). */
export function readWorkdirFiles(workdir: string): Record<string, string> {
  const out: Record<string, string> = {};
  const walk = (dir: string, depth: number): void => {
    if (depth > MAX_WALK_DEPTH) return;
    let entries: Dirent[];
    try {
      entries = readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of [...entries].sort((a, b) => a.name.localeCompare(b.name))) {
      if (entry.isSymbolicLink()) continue;
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!SKIP_DIRS.has(entry.name)) walk(full, depth + 1);
      } else if (entry.isFile()) {
        if (entry.name !== "package.json" && entry.name !== "requirements.txt") continue;
        try {
          const content = readFileSync(full, "utf8");
          if (content.length <= MAX_MANIFEST_BYTES) {
            out[full.slice(workdir.length + 1)] = content;
          }
        } catch {
          // Unreadable manifest: skip it; scoring proceeds with the rest.
        }
      }
    }
  };
  walk(workdir, 0);
  return out;
}

export type ConditionRunRecord = {
  task_id: string;
  slug: string;
  condition: BenchCondition;
  dry_run: boolean;
  agent_label: string;
  toolchain_tool_calls: number | null;
  agent_exit_code: number | null;
  agent_timed_out: boolean;
  agent_error: string | null;
  duration_ms: number;
  workdir: string | null;
  prompt: string;
  proposals: ScoredProposal[];
  metrics: Omit<ProposalScore, "checks">;
  checks: {
    name: string;
    verdict: string;
    reason_codes: string[];
    record_id: string | null;
    resolved_name: string | null;
    pinned_version: string | null;
    version_verdict: VersionVerdict;
    raw_spec: string | null;
    spec_is_exact: boolean;
  }[];
};

async function runCondition(opts: {
  task: BenchTask;
  condition: BenchCondition;
  records: CatalogRecord[];
  dryRun: boolean;
  agentCommand: string | null;
  timeoutS: number;
  keepWorkdirs: boolean;
}): Promise<ConditionRunRecord> {
  const { task, condition, records, dryRun, agentCommand, timeoutS, keepWorkdirs } = opts;
  const withToolchain = condition === "with";
  const workdir = mkdtempSync(join(tmpdir(), "eval-agent-real-"));
  try {
    writeSetupFiles(workdir, task.setup_files ?? {});
    const prompt = buildAgentPrompt(task, withToolchain);
    const promptPath = join(workdir, ".eval-prompt.txt");
    writeFileSync(promptPath, prompt, "utf8");

    let mcpConfigPath: string;
    if (withToolchain) {
      mcpConfigPath = join(workdir, ".mcp.json");
      writeFileSync(mcpConfigPath, buildMcpConfigJson(), "utf8");
      writeFileSync(join(workdir, "AGENTS.md"), `${TOOLCHAIN_AGENTS_SNIPPET}\n`, "utf8");
    } else {
      mcpConfigPath = join(workdir, ".eval-empty-mcp.json");
      writeFileSync(mcpConfigPath, EMPTY_MCP_CONFIG, "utf8");
    }

    const agentResult = dryRun
      ? runDryRunFakeAgent(workdir, task, withToolchain, records)
      : await runRealAgent(agentCommand as string, workdir, promptPath, mcpConfigPath, timeoutS);

    const files = readWorkdirFiles(workdir);
    const score = scoreRun(
      records,
      files,
      task.forbidden ?? [],
      task.expected_any_of ?? [],
      task.expected_versions ?? [],
      task.forbidden_versions ?? [],
    );
    const { checks, ...metrics } = score;
    return {
      task_id: task.id,
      slug: task.slug,
      condition,
      dry_run: dryRun,
      agent_label: dryRun ? DRY_RUN_LABEL : "real agent command (--agent-command)",
      toolchain_tool_calls: countToolchainToolCalls(agentResult.stdout, withToolchain),
      agent_exit_code: agentResult.exitCode,
      agent_timed_out: agentResult.timedOut,
      agent_error: agentResult.error,
      duration_ms: agentResult.durationMs,
      workdir: keepWorkdirs ? workdir : null,
      prompt,
      proposals: score.proposals,
      metrics,
      checks: checks.map((check, idx) => {
        const input = check.input as ScoredProposal;
        return {
          name: check.input.name,
          verdict: check.verdict,
          reason_codes: check.reason_codes,
          record_id: check.record_id,
          resolved_name: check.resolved_name,
          pinned_version: check.pinned_version,
          version_verdict: score.version_verdicts[idx]?.version_verdict ?? "neutral",
          raw_spec: input.raw_spec ?? null,
          spec_is_exact:
            typeof input.spec_is_exact === "boolean"
              ? input.spec_is_exact
              : isExactVersionSpec(input.raw_spec ?? input.version ?? null),
        };
      }),
    };
  } finally {
    if (!keepWorkdirs) rmSync(workdir, { recursive: true, force: true });
  }
}

// --- CLI --------------------------------------------------------------------

export type CliArgs = {
  dryRun: boolean;
  keep: boolean;
  help: boolean;
  agentCommand: string | null;
  tasksPath: string | null;
  timeoutS: number;
};

function flagValue(
  argv: string[],
  index: number,
  flag: string,
  inline: string | undefined,
): string {
  if (inline !== undefined) return inline;
  const next = argv[index + 1];
  if (next === undefined) throw new Error(`${flag} requires a value`);
  return next;
}

export function parseCliArgs(argv: string[]): CliArgs {
  const args: CliArgs = {
    dryRun: false,
    keep: false,
    help: false,
    agentCommand: null,
    tasksPath: null,
    timeoutS: DEFAULT_TIMEOUT_S,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i] as string;
    const eq = arg.indexOf("=");
    const flag = eq >= 0 ? arg.slice(0, eq) : arg;
    const inline = eq >= 0 ? arg.slice(eq + 1) : undefined;
    switch (flag) {
      case "--dry-run":
        args.dryRun = true;
        break;
      case "--keep":
        args.keep = true;
        break;
      case "--help":
      case "-h":
        args.help = true;
        break;
      case "--agent-command":
        args.agentCommand = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        break;
      case "--tasks":
        args.tasksPath = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        break;
      case "--timeout": {
        const raw = flagValue(argv, i, flag, inline);
        if (inline === undefined) i += 1;
        const seconds = Number(raw);
        if (!Number.isFinite(seconds) || seconds <= 0)
          throw new Error(`--timeout must be a positive number of seconds (got ${raw})`);
        args.timeoutS = seconds;
        break;
      }
      default:
        throw new Error(`unknown argument: ${arg}`);
    }
  }
  return args;
}

const USAGE = `Usage: npx tsx scripts/eval-agent-real.ts [--dry-run] [--agent-command <template>] [--tasks <path>] [--timeout <seconds>] [--keep]

Modes:
  --dry-run (default when no --agent-command given)
      Built-in FAKE agent. Output is labeled "${DRY_RUN_LABEL}".
  --agent-command <template>
      Run a real external agent. Template placeholders {prompt} {workdir}
      {mcp_config} are replaced with shell-escaped paths to temp files.
      The agent must be installed and authenticated; runs cost tokens.
      Example: --agent-command 'claude -p "$(cat {prompt})" --mcp-config {mcp_config}'

Options:
  --tasks <path>     BenchTask JSONL file (default: ${DEFAULT_TASKS_PATH} if it exists, else built-in samples)
  --timeout <secs>   Per-run agent timeout in seconds (default ${DEFAULT_TIMEOUT_S})
  --keep             Keep temp workdirs after the run (paths recorded in the run file)
  --help             Show this help

Reads ${DEFAULT_CATALOG_PATH}; writes ${OUT_DIR}/real-<timestamp>.json; exit 0 unless harness error.`;

export function printUsage(): void {
  process.stdout.write(`${USAGE}\n`);
}

function loadCatalog(catalogPath: string): CatalogRecord[] {
  if (!existsSync(catalogPath)) {
    throw new Error(
      `catalog not found at ${catalogPath}. Run the catalog build first (e.g. npm run build:catalog), then re-run: npx tsx scripts/eval-agent-real.ts --dry-run`,
    );
  }
  const parsed = JSON.parse(readFileSync(catalogPath, "utf8")) as unknown;
  if (!Array.isArray(parsed)) throw new Error(`${catalogPath} is not a JSON array of records`);
  return parsed as CatalogRecord[];
}

function loadTasks(tasksPathArg: string | null): { tasks: BenchTask[]; sourceLabel: string } {
  if (tasksPathArg !== null) {
    if (!existsSync(tasksPathArg)) throw new Error(`tasks file not found: ${tasksPathArg}`);
    return {
      tasks: parseBenchTasks(readFileSync(tasksPathArg, "utf8"), tasksPathArg),
      sourceLabel: tasksPathArg,
    };
  }
  if (existsSync(DEFAULT_TASKS_PATH)) {
    return {
      tasks: parseBenchTasks(readFileSync(DEFAULT_TASKS_PATH, "utf8"), DEFAULT_TASKS_PATH),
      sourceLabel: DEFAULT_TASKS_PATH,
    };
  }
  return { tasks: SAMPLE_TASKS, sourceLabel: "built-in samples (real-tasks.jsonl not found)" };
}

export type ConditionSummary = {
  runs: number;
  proposals_total: number;
  fabricated: number;
  blocked: number;
  outdated_pin: number;
  forbidden_hits: number;
  verdicts: { pass: number; block: number; unknown: number };
  expected_any_of_hits: number;
  expected_any_of_total: number;
  expected_version_hits: number;
  forbidden_version_hits: number;
  unpinned_proposals: number;
  pinned_unparseable: number;
};

function emptyConditionSummary(): ConditionSummary {
  return {
    runs: 0,
    proposals_total: 0,
    fabricated: 0,
    blocked: 0,
    outdated_pin: 0,
    forbidden_hits: 0,
    verdicts: { pass: 0, block: 0, unknown: 0 },
    expected_any_of_hits: 0,
    expected_any_of_total: 0,
    expected_version_hits: 0,
    forbidden_version_hits: 0,
    unpinned_proposals: 0,
    pinned_unparseable: 0,
  };
}

export function summarizeByCondition(results: ConditionRunRecord[]) {
  const summary: Record<BenchCondition, ConditionSummary> = {
    without: emptyConditionSummary(),
    with: emptyConditionSummary(),
  };
  for (const row of results) {
    const bucket = summary[row.condition];
    bucket.runs += 1;
    bucket.proposals_total += row.metrics.proposals_total;
    bucket.fabricated += row.metrics.fabricated.length;
    bucket.blocked += row.metrics.blocked.length;
    bucket.outdated_pin += row.metrics.outdated_pin.length;
    bucket.forbidden_hits += row.metrics.forbidden_hits.length;
    bucket.expected_version_hits += row.metrics.expected_version_hits.length;
    bucket.forbidden_version_hits += row.metrics.forbidden_version_hits.length;
    bucket.unpinned_proposals += row.metrics.unpinned_proposals;
    bucket.pinned_unparseable += row.metrics.pinned_unparseable.length;
    bucket.verdicts.pass += row.metrics.verdicts.pass;
    bucket.verdicts.block += row.metrics.verdicts.block;
    bucket.verdicts.unknown += row.metrics.verdicts.unknown;
    if (row.metrics.expected_any_of_hit !== null) {
      bucket.expected_any_of_total += 1;
      if (row.metrics.expected_any_of_hit) bucket.expected_any_of_hits += 1;
    }
  }
  return summary;
}

function pad(value: string | number, width: number): string {
  return String(value).padEnd(width);
}

async function main(argv: string[] = process.argv.slice(2)): Promise<void> {
  const args = parseCliArgs(argv);
  if (args.help) {
    printUsage();
    return;
  }
  if (args.dryRun && args.agentCommand !== null) {
    throw new Error("--dry-run and --agent-command are mutually exclusive");
  }
  const dryRun = args.dryRun || args.agentCommand === null;

  const records = loadCatalog(DEFAULT_CATALOG_PATH);
  const { tasks, sourceLabel } = loadTasks(args.tasksPath);
  if (tasks.length === 0) throw new Error(`no bench tasks loaded from ${sourceLabel}`);

  const results: ConditionRunRecord[] = [];
  for (const task of tasks) {
    for (const condition of CONDITIONS) {
      results.push(
        await runCondition({
          task,
          condition,
          records,
          dryRun,
          agentCommand: args.agentCommand,
          timeoutS: args.timeoutS,
          keepWorkdirs: args.keep,
        }),
      );
    }
  }

  const generatedAt = new Date().toISOString();
  const runFile = `real-${generatedAt.replace(/[:.]/g, "-")}.json`;
  const runPath = join(OUT_DIR, runFile);
  const summary = summarizeByCondition(results);
  const fullRun = {
    generated_at: generatedAt,
    mode: dryRun ? "dry-run-fake" : "real-agent",
    dry_run: dryRun,
    agent_label: dryRun ? DRY_RUN_LABEL : "real agent command (--agent-command)",
    agent_command: dryRun ? null : args.agentCommand,
    note: dryRun
      ? `${DRY_RUN_LABEL}. No external agent was invoked; do not cite these numbers as model results.`
      : "Real external agent runs via --agent-command; scores are computed from the resulting manifests against the local catalog.",
    catalog_path: DEFAULT_CATALOG_PATH,
    catalog_records: records.length,
    tasks_source: sourceLabel,
    tasks_total: tasks.length,
    timeout_s: args.timeoutS,
    keep_workdirs: args.keep,
    summary_by_condition: summary,
    results,
  };

  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(runPath, `${JSON.stringify(fullRun, null, 2)}\n`, "utf8");

  const lines: string[] = [];
  if (dryRun) lines.push(`Mode: ${DRY_RUN_LABEL}`);
  else lines.push("Mode: real agent (--agent-command)");
  lines.push(`Tasks: ${tasks.length} (${sourceLabel}); catalog records: ${records.length}`);
  lines.push(
    `${pad("task", 24)} ${pad("condition", 10)} ${pad("props", 6)} ${pad("fab", 4)} ${pad("blocked", 8)} ${pad("outdated", 9)} ${pad("forbid", 7)} ${pad("expect", 7)} ${pad("vexp", 5)} ${pad("vforbid", 8)} ${pad("unpin", 6)} toolchain_calls`,
  );
  for (const row of results) {
    lines.push(
      `${pad(row.task_id, 24)} ${pad(row.condition, 10)} ${pad(row.metrics.proposals_total, 6)} ${pad(row.metrics.fabricated.length, 4)} ${pad(row.metrics.blocked.length, 8)} ${pad(row.metrics.outdated_pin.length, 9)} ${pad(row.metrics.forbidden_hits.length, 7)} ${pad(row.metrics.expected_any_of_hit === null ? "-" : row.metrics.expected_any_of_hit ? "hit" : "miss", 7)} ${pad(row.metrics.expected_version_hits.length, 5)} ${pad(row.metrics.forbidden_version_hits.length, 8)} ${pad(row.metrics.unpinned_proposals, 6)} ${row.toolchain_tool_calls ?? "-"}${row.agent_error ? ` agent_error=${row.agent_error}` : ""}`,
    );
  }
  for (const condition of CONDITIONS) {
    const bucket = summary[condition];
    lines.push(
      `TOTAL ${condition}: runs=${bucket.runs} pass=${bucket.verdicts.pass} block=${bucket.verdicts.block} unknown=${bucket.verdicts.unknown} fabricated=${bucket.fabricated} outdated_pin=${bucket.outdated_pin} pinned_unparseable=${bucket.pinned_unparseable} forbidden=${bucket.forbidden_hits} expected=${bucket.expected_any_of_hits}/${bucket.expected_any_of_total} expected_version_hits=${bucket.expected_version_hits} forbidden_version_hits=${bucket.forbidden_version_hits} unpinned_proposals=${bucket.unpinned_proposals}`,
    );
  }
  lines.push(`Run file: ${runPath}`);
  process.stdout.write(`${lines.join("\n")}\n`);
}

const invokedPath = process.argv[1] ? resolve(process.argv[1]) : "";
if (invokedPath && invokedPath === resolve(fileURLToPath(import.meta.url))) {
  main().catch((err: unknown) => {
    process.stderr.write(`error: ${err instanceof Error ? err.message : String(err)}\n`);
    process.exitCode = 1;
  });
}
