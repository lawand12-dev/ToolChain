#!/usr/bin/env node
/** `catalog` CLI v2.0.0. Reads the generated SQLite snapshot; never executes cataloged code. */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { basename, dirname, isAbsolute, join } from "node:path";
import type {
  ChangeEventKind,
  LicensePolicy,
  ManifestInput,
  ModelTaskClass,
  RepoPolicy,
} from "@toolchain-run/catalog-core";
import {
  analyzeChangeImpact,
  analyzeStackHealth,
  auditMcpConfigs,
  auditProjectManifests,
  auditSkills,
  buildAdoptionPack,
  buildOnboardingStarterKit,
  buildPreflightReceipt,
  buildSarifLog,
  checkVersionStatus,
  compareResources,
  computeProvenanceScore,
  detectRepoContext,
  detectStackConflicts,
  estimateStackCost,
  evaluateDependencyProposals,
  evaluateRepoFit,
  findConsolidationOpportunities,
  findDependencyPath,
  fitModelsForTask,
  formatAdoptionPackHuman,
  formatAuditMarkdown,
  formatBlueprintMarkdown,
  formatHumanComparisonBrief,
  formatStackMarkdown,
  generateDecisionAdr,
  getStackRecipe,
  isPerfectTier,
  listStackRecipes,
  PERFECT_TIERS,
  parseDeltasNdjson,
  parseRepoPolicy,
  pinFor,
  planMigration,
  preflightTask,
  prepareProjectBlueprint,
  proposeUpgradePatch,
  resolveEntity,
  traverseCompatibilityGraph,
  verifyCompletion,
  verifySignedDeltas,
} from "@toolchain-run/catalog-core";
import type { RedirectsRegistry } from "@toolchain-run/catalog-schema";
import type { CatalogDb } from "@toolchain-run/catalog-store-sqlite";
import {
  allRecords,
  getCompatibilityEdges,
  openCatalog,
  recordCount,
  resolveRecordsByKeys,
  resolveRedirectId,
  searchCatalog,
  getResource as storeGet,
  getCollection as storeGetCollection,
  getPlaybook as storeGetPlaybook,
  listCollections as storeListCollections,
  listPlaybooks as storeListPlaybooks,
  listTaxonomy as storeListTaxonomy,
} from "@toolchain-run/catalog-store-sqlite";
import { Command } from "commander";
import pkg from "../package.json";
import { discoverMcpConfigFiles, formatAuditHuman } from "./audit-summary";
import type { CatalogChoice } from "./choices";
import { alertsFor, loadChoices, removeChoice, resolveChoiceResource, saveChoice } from "./choices";
import {
  collectRepeatable,
  parseSpecEquals,
  summarizeCollection,
  summarizePlaybook,
} from "./commands";
import { buildCompletion, type CompletionShell } from "./completion";
import { type AgentTarget, agentInstall, type InitProfile } from "./init";
import { mergeJsonConfig } from "./json-merge";
import {
  buildPerfectPayload,
  formatPerfectHuman,
  loadEvalEntries,
  parsePerfectLimit,
} from "./perfect";
import { readRepoContextFiles } from "./repo-files";
import { fetchLatestVersion, PACKAGE_NAME } from "./update-check";
import { DEFAULT_RELEASE_BASE, installHookBinary, updateSqliteArtifact } from "./update-db";
import { allOk, verifyDirectory, verifySignature } from "./verify";

function cacheDir(): string {
  const base = process.env["XDG_DATA_HOME"] ?? join(homedir(), ".local", "share");
  return join(base, "toolchain");
}

function cacheDbPath(): string {
  return join(cacheDir(), "catalog.sqlite");
}

function cacheFirewallDbPath(): string {
  return join(cacheDir(), "firewall.sqlite");
}

function resolveDbPath(): string {
  if (process.env["CATALOG_DB"]) return process.env["CATALOG_DB"];
  if (existsSync(cacheDbPath())) return cacheDbPath();
  if (existsSync("generated/catalog.sqlite")) return "generated/catalog.sqlite";
  if (typeof __dirname === "string") return join(__dirname, "catalog.sqlite");
  return "generated/catalog.sqlite";
}

const DB = resolveDbPath();

function db(): CatalogDb {
  if (!existsSync(DB)) {
    process.stderr.write(`No catalog at ${DB}. Run \`npm run build:catalog\` first.\n`);
    process.exit(1);
  }
  return openCatalog(DB);
}

/** Records for exactly `ids` (missing ids skipped), in input order. */
function recordsForIds(c: CatalogDb, ids: string[]) {
  const records = [];
  for (const id of ids) {
    const record = storeGet(c, id);
    if (record) records.push(record);
  }
  return records;
}

function parseExtractedJson<T>(value: unknown): T | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trimStart();
  return trimmed.startsWith("{") || trimmed.startsWith("[")
    ? (JSON.parse(value) as T)
    : (value as unknown as T);
}

/**
 * Minimal records carrying only the fields `resolveEntity` (index/candidates)
 * and the `resolve` command output read. Ordered by id like `allRecords`, so
 * candidate/partial ordering is identical without parsing every full blob.
 */
function lightResolveRecords(c: CatalogDb): Parameters<typeof resolveEntity>[0] {
  const rows = c.db
    .prepare(
      "SELECT json_extract(json, '$.id') AS id, json_extract(json, '$.name') AS name, " +
        "json_extract(json, '$.kind') AS kind, json_extract(json, '$.primary_category') AS primary_category, " +
        "json_extract(json, '$.links.official_site') AS official_site, " +
        "json_extract(json, '$.links.repository') AS repository, " +
        "json_extract(json, '$.links.documentation') AS documentation, " +
        "json_extract(json, '$.aliases') AS aliases, json_extract(json, '$.external_ids') AS external_ids, " +
        "json_extract(json, '$.maintainer') AS maintainer, json_extract(json, '$._icon_url') AS icon_url " +
        "FROM resources ORDER BY id",
    )
    .all() as {
    id: string;
    name: string;
    kind: string;
    primary_category: string | null;
    official_site: string | null;
    repository: string | null;
    documentation: string | null;
    aliases: string | null;
    external_ids: string | null;
    maintainer: string | null;
    icon_url: string | null;
  }[];
  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    kind: row.kind,
    primary_category: row.primary_category ?? undefined,
    aliases: parseExtractedJson<string[]>(row.aliases),
    external_ids: parseExtractedJson<Record<string, string>>(row.external_ids),
    links: {
      official_site: row.official_site ?? undefined,
      repository: row.repository ?? undefined,
      documentation: row.documentation ?? undefined,
    },
    maintainer: parseExtractedJson<Record<string, unknown>>(row.maintainer),
    _icon_url: row.icon_url ?? undefined,
  })) as unknown as Parameters<typeof resolveEntity>[0];
}

/** Pretty JSON for humans unless the caller passes the global --compact flag. */
const FORMAT = { compact: false };

function json(value: unknown): string {
  return JSON.stringify(value, null, FORMAT.compact ? 0 : 2);
}

function out(text: string): void {
  process.stdout.write(`${text}\n`);
}

/**
 * Load a `.toolchain.json` or `.toolchain/policy.json` repo policy file.
 * Returns null after writing to stderr when the explicit file is missing or invalid;
 * the caller aborts with exit code 1, mirroring `--lock` handling.
 */
function loadRepoPolicyFile(path: string): RepoPolicy | null {
  if (!existsSync(path)) {
    process.stderr.write(`Policy file not found: ${path}\n`);
    return null;
  }
  const { policy, errors } = parseRepoPolicy(readFileSync(path, "utf8"));
  if (errors.length > 0) {
    for (const error of errors) process.stderr.write(`Policy error (${path}): ${error}\n`);
    return null;
  }
  return policy;
}

/** Auto-detect root `.toolchain.json` or `.toolchain/policy.json` when no --policy flag was given. */
function autoDiscoverRepoPolicy(explicitPath?: string): RepoPolicy | null | undefined {
  if (explicitPath) return loadRepoPolicyFile(explicitPath);
  for (const candidate of [".toolchain.json", ".toolchain/policy.json"]) {
    if (existsSync(candidate)) return loadRepoPolicyFile(candidate);
  }
  return undefined;
}

const CLI_VERSION: string = pkg.version;

const program = new Command();

program.option("--json", "emit machine-readable JSON output");
program.option("--compact", "emit single-line JSON instead of pretty JSON");
program.option("--pretty", "force pretty-printed JSON even when stdout is piped");
program.hook("preAction", () => {
  const opts = program.opts();
  // Auto-compact JSON when piped to a non-TTY agent/script unless --pretty is set.
  if (opts["pretty"]) FORMAT.compact = false;
  else if (opts["compact"]) FORMAT.compact = true;
  else FORMAT.compact = !process.stdout.isTTY;
});
function wantJson(localFormat?: string): boolean {
  return Boolean(program.opts()["json"]) || localFormat === "json";
}
program
  .name("catalog")
  .description(
    `ToolChain v${CLI_VERSION}: evidence-first engineering knowledge & project preparation CLI`,
  )
  .version(CLI_VERSION);

program
  .command("search")
  .description("Search verified catalog resources with hard pre-filters")
  .argument("[query...]")
  .option(
    "-k, --kind <kind>",
    "Filter by canonical resource kind(s) (repeatable)",
    collectRepeatable,
    [],
  )
  .option("--category <slug>", "Filter by primary category slug")
  .option("--subcategory <slug>", "Filter by subcategory slug")
  .option(
    "-c, --categories <categories>",
    "Filter by categories (repeatable)",
    collectRepeatable,
    [],
  )
  .option("-t, --tag <tags>", "Filter by controlled tag(s) (repeatable)", collectRepeatable, [])
  .option("--license <spdx>", "Filter by SPDX license identifier")
  .option("--compatible-with <id>", "Filter to resources with a compatibility edge to ID")
  .option("--language <lang>", "Filter by supported language")
  .option("--platform <platform>", "Filter by supported platform")
  .option("--pricing <model>", "Filter by pricing model")
  .option("--open-source", "Only verified open-source licenses")
  .option("--self-hostable", "Only self-hostable resources")
  .option("--lifecycle <status>", "Filter by lifecycle status (repeatable)", collectRepeatable, [])
  .option("--exclude-kind <kind>", "Exclude resource kind(s) (repeatable)", collectRepeatable, [])
  .option("--exclude-tag <tag>", "Exclude tag(s) (repeatable)", collectRepeatable, [])
  .option(
    "--exclude-license <spdx>",
    "Exclude SPDX license identifier(s) (repeatable)",
    collectRepeatable,
    [],
  )
  .option(
    "--exclude-pricing-model <model>",
    "Exclude pricing model(s) (repeatable)",
    collectRepeatable,
    [],
  )
  .option("--exclude-id <id>", "Exclude resource ID(s) (repeatable)", collectRepeatable, [])
  .option(
    "--version-status <status>",
    "Filter by tracked-major status: current | supported | maintenance | eol | unknown (repeatable)",
    collectRepeatable,
    [],
  )
  .option(
    "--spec-equals <key=value>",
    "Dotted-path equality filter, e.g. spec.read_only=true (repeatable)",
    collectRepeatable,
    [],
  )
  .option(
    "--exclude-advisory-severity <level...>",
    "Exclude resources whose highest advisory severity reaches level: critical | high | medium | low (repeatable)",
    collectRepeatable,
    [],
  )
  .option("-n, --limit <n>", "Max results (1-20)", "8")
  .option("--format <fmt>", "Output format: json | human", "json")
  .action(
    (
      query: string[],
      opts: {
        kind?: string[];
        category?: string;
        subcategory?: string;
        categories?: string[];
        tag?: string[];
        license?: string;
        compatibleWith?: string;
        language?: string;
        platform?: string;
        pricing?: string;
        openSource?: boolean;
        selfHostable?: boolean;
        lifecycle?: string[];
        excludeKind: string[];
        excludeTag: string[];
        excludeLicense: string[];
        excludePricingModel: string[];
        excludeId: string[];
        versionStatus: string[];
        specEquals: string[];
        excludeAdvisorySeverity: string[];
        limit: string;
        format: string;
      },
    ) => {
      let specEquals: Record<string, unknown> | undefined;
      try {
        specEquals = opts.specEquals?.length ? parseSpecEquals(opts.specEquals) : undefined;
      } catch (e) {
        process.stderr.write(`${e instanceof Error ? e.message : String(e)}\n`);
        process.exitCode = 1;
        return;
      }
      const rawLimit = Number(opts.limit ?? "8");
      if (!Number.isInteger(rawLimit) || rawLimit < 1) {
        process.stderr.write(`Invalid --limit: ${opts.limit} (expected a positive integer)\n`);
        process.exitCode = 1;
        return;
      }
      const c = db();
      const results = searchCatalog(c, {
        query: query.join(" "),
        kind: opts.kind as never,
        category: opts.category,
        subcategory: opts.subcategory,
        categories: opts.categories,
        tags: opts.tag,
        licenseSpdx: opts.license,
        compatibleWith: opts.compatibleWith,
        language: opts.language,
        platform: opts.platform,
        pricingModel: opts.pricing,
        openSource: opts.openSource,
        selfHostable: opts.selfHostable,
        lifecycle: opts.lifecycle as never,
        excludeKinds: opts.excludeKind as never,
        excludeTags: opts.excludeTag,
        excludeLicenseSpdx: opts.excludeLicense,
        excludePricingModels: opts.excludePricingModel,
        excludeIds: opts.excludeId,
        versionStatusIn: opts.versionStatus as never,
        specEquals,
        excludeAdvisorySeverity: opts.excludeAdvisorySeverity as never,
        limit: Math.min(20, rawLimit),
      });
      if (opts.format === "human") {
        if (results.length === 0) {
          out("No matching resources found.");
        } else {
          for (const r of results) {
            const ver = r.record.versions?.latest_stable ?? "unknown";
            const lic = r.record.license?.spdx ?? "unknown";
            out(`${r.record.name} (${r.record.id})  [v${ver} | ${lic} | ${r.record.kind}]`);
            out(`  ${r.record.summary}`);
            if (r.fit.matched.length > 0) out(`  Matched: ${r.fit.matched.join("; ")}`);
          }
        }
      } else {
        for (const r of results) {
          out(
            JSON.stringify({
              id: r.record.id,
              kind: r.record.kind,
              name: r.record.name,
              latest_stable: r.record.versions?.latest_stable ?? null,
              license_spdx: r.record.license?.spdx ?? null,
              match_reasons: r.fit.matched,
              matched_fields: r.fit.matchedFields,
            }),
          );
        }
      }
      c.db.close();
    },
  );

program
  .command("get")
  .description("Inspect a canonical resource by ID (resolves redirects automatically)")
  .argument("<id>")
  .option("--summary", "Output concise Layer 2 decision summary instead of full record")
  .option("--installed <ver>", "Compare an installed version against tracked majors and EOL status")
  .action((id: string, opts: { summary?: boolean; installed?: string }) => {
    const c = db();
    const { canonicalId, redirectedFrom } = resolveRedirectId(c, id);
    const r = storeGet(c, canonicalId);
    if (!r) {
      out(`not found: ${id}`);
      c.db.close();
      process.exitCode = 1;
      return;
    }
    const versionCheck = opts.installed ? checkVersionStatus(r, opts.installed) : null;
    if (opts.summary) {
      out(
        JSON.stringify(
          {
            id: r.id,
            resolved_from: redirectedFrom,
            name: r.name,
            kind: r.kind,
            primary_category: r.primary_category ?? null,
            subcategory: r.subcategory ?? null,
            summary: r.summary,
            latest_stable: r.versions?.latest_stable ?? null,
            recommended_version: r.versions?.recommended_version ?? null,
            license: r.license ?? null,
            pricing: r.pricing ?? null,
            links: r.links,
            unknowns: r.unknowns ?? [],
            version_check: versionCheck,
          },
          null,
          2,
        ),
      );
    } else {
      out(
        JSON.stringify(
          versionCheck
            ? { resolved_from: redirectedFrom, version_check: versionCheck, resource: r }
            : r,
          null,
          2,
        ),
      );
    }
    c.db.close();
  });

program
  .command("version")
  .description("Check latest, recommended, LTS, and migration status for a resource")
  .argument("<id>")
  .option("-i, --installed <ver>", "Project-installed version to evaluate (e.g. 6.28.0)")
  .option("--format <fmt>", "Output format: json | human", "human")
  .action((id: string, opts: { installed?: string; format: string }) => {
    const c = db();
    const { canonicalId } = resolveRedirectId(c, id);
    const r = storeGet(c, canonicalId);
    c.db.close();
    if (!r) {
      out(`not found: ${id}`);
      process.exitCode = 1;
      return;
    }
    const report = checkVersionStatus(r, opts.installed);
    if (opts.format === "json") {
      out(json(report));
      return;
    }
    out(`${report.name} (${report.resource_id})`);
    out(`  Latest stable:       ${report.latest_stable ?? "unknown"}`);
    if (report.recommended_version) out(`  Recommended:         ${report.recommended_version}`);
    if (report.lts) out(`  LTS:                 ${report.lts}`);
    if (report.minimum_supported) out(`  Minimum supported:   ${report.minimum_supported}`);
    if (report.installed_version) {
      out(`  Installed:           ${report.installed_version} (${report.installed_status})`);
    }
    out(`  Advisory:            ${report.advisory}`);
    if (report.migration_url) out(`  Migration guide:     ${report.migration_url}`);
    if (report.docs_url) out(`  Official docs:       ${report.docs_url}`);
    out(`  Verified:            ${report.last_verified_at}`);
  });

program
  .command("compare")
  .description("Compare 2 to 5 resources side by side without declaring a winner")
  .argument("<ids...>")
  .option("--format <fmt>", "Output format: json or human", "json")
  .option("--repo <dir>", "Evaluate candidate fit against an existing repository directory")
  .action((ids: string[], opts: { format?: string; repo?: string }) => {
    if (ids.length < 2 || ids.length > 5) {
      process.stderr.write(`compare expects 2 to 5 ids, got ${ids.length}\n`);
      process.exitCode = 1;
      return;
    }
    const c = db();
    const resolved = ids.map((raw) => resolveRedirectId(c, raw).canonicalId);
    const knownRecords = recordsForIds(c, resolved);
    const knownIds = new Set(knownRecords.map((r) => r.id));
    const missing = resolved.filter((id) => !knownIds.has(id));
    let repoContext: ReturnType<typeof detectRepoContext> | undefined;
    let repoFit: ReturnType<typeof evaluateRepoFit> | undefined;
    if (opts.repo) {
      const files = readRepoContextFiles(opts.repo);
      const records = allRecords(c);
      repoContext = detectRepoContext(records, files);
      repoFit = evaluateRepoFit(records, [...knownIds], repoContext);
    }
    c.db.close();
    if (knownRecords.length < 2) {
      process.stderr.write(
        `compare needs at least 2 known ids; missing: ${missing.join(", ") || "none"}\n`,
      );
      process.exitCode = 1;
      return;
    }
    if (opts.format === "human") {
      let text = formatHumanComparisonBrief(knownRecords, [...knownIds]);
      if (repoContext && repoFit) {
        const fitLines = [
          "",
          `Repo fit (${repoContext.languages.join(", ") || "unknown"} | runtimes: ${repoContext.runtime_targets.join(", ") || "unknown"}):`,
          ...repoFit.map(
            (f) =>
              `  [${f.verdict.toUpperCase()}] ${f.name} (${f.id}) — runtime: ${f.runtime_status}${f.reasons.length > 0 ? ` | ${f.reasons.join(" ")}` : ""}`,
          ),
        ];
        text = `${text}\n${fitLines.join("\n")}`;
      }
      out(text);
      return;
    }
    out(
      json({
        ...compareResources(knownRecords, [...knownIds]),
        ...(missing.length > 0 ? { missing_ids: missing } : {}),
        ...(repoContext ? { repo_context: repoContext } : {}),
        ...(repoFit ? { repo_fit: repoFit } : {}),
      }),
    );
  });

program
  .command("adopt")
  .description(
    "Build a verified adoption pack (exact pin, repo fit, AI traps, Context7 handoff, ADR)",
  )
  .argument("<id>", "Canonical resource ID or alias to adopt")
  .option("--repo <dir>", "Check fit against an existing repository directory")
  .option(
    "--rejected <id>",
    "Rejected alternative resource ID for the ADR (repeatable)",
    collectRepeatable,
    [],
  )
  .option("--rationale <text>", "Decision rationale to include in the ADR")
  .option("--write-adr <path>", "Write the generated ADR Markdown to a file path")
  .option("--format <fmt>", "Output format: human | json", "human")
  .action(
    (
      id: string,
      opts: {
        repo?: string;
        rejected?: string[];
        rationale?: string;
        writeAdr?: string;
        format: string;
      },
    ) => {
      const c = db();
      const { canonicalId } = resolveRedirectId(c, id);
      const records = allRecords(c);
      const repoContext = opts.repo
        ? detectRepoContext(records, readRepoContextFiles(opts.repo))
        : undefined;
      const rejectedIds = (opts.rejected ?? []).map((r) => resolveRedirectId(c, r).canonicalId);
      c.db.close();
      const pack = buildAdoptionPack(records, canonicalId, {
        ...(repoContext ? { repoContext } : {}),
        ...(rejectedIds.length > 0 ? { rejectedIds } : {}),
        ...(opts.rationale ? { rationale: opts.rationale } : {}),
      });
      if (!pack) {
        process.stderr.write(`Resource not found: ${id}\n`);
        process.exitCode = 1;
        return;
      }
      if (opts.writeAdr && pack.adr) {
        mkdirSync(dirname(opts.writeAdr), { recursive: true });
        writeFileSync(opts.writeAdr, pack.adr.markdown, "utf8");
      }
      out(opts.format === "json" ? json(pack) : formatAdoptionPackHuman(pack));
    },
  );

program
  .command("compat")
  .description("Inspect verified outgoing and incoming compatibility edges for a resource")
  .argument("<id>")
  .option("--target <id>", "Filter edges to a specific target resource ID")
  .option("--relation <rel>", "Filter by relation type (works_with, alternative_to, requires, ...)")
  .option("--depth <n>", "Multi-hop BFS traversal depth (1-4)", "1")
  .action((id: string, opts: { target?: string; relation?: string[]; depth: string }) => {
    const c = db();
    const { canonicalId, redirectedFrom } = resolveRedirectId(c, id);
    const r = storeGet(c, canonicalId);
    if (!r) {
      out(`not found: ${id}`);
      c.db.close();
      process.exitCode = 1;
      return;
    }
    const rawDepth = Number(opts.depth ?? "1");
    if (!Number.isInteger(rawDepth) || rawDepth < 1) {
      process.stderr.write(`Invalid --depth: ${opts.depth} (expected a positive integer)\n`);
      process.exitCode = 1;
      c.db.close();
      return;
    }
    const maxDepth = Math.min(4, rawDepth);
    if (maxDepth > 1 && !opts.target) {
      const traversal = traverseCompatibilityGraph(allRecords(c), canonicalId, {
        maxDepth,
        relations: opts.relation as never,
      });
      out(json({ id: canonicalId, resolved_from: redirectedFrom, traversal }));
      c.db.close();
      return;
    }
    const edges = getCompatibilityEdges(c, canonicalId, {
      targetId: opts.target ? resolveRedirectId(c, opts.target).canonicalId : undefined,
      relation: opts.relation,
    });
    out(json({ id: canonicalId, resolved_from: redirectedFrom, edges }));
    c.db.close();
  });

program
  .command("path")
  .description("Find the shortest verified compatibility/dependency path between two resources")
  .argument("<from>")
  .argument("<to>")
  .option("--max-depth <n>", "Max hop depth (1-6)", "4")
  .action((from: string, to: string, opts: { maxDepth: string }) => {
    const rawMaxDepth = Number(opts.maxDepth ?? "4");
    if (!Number.isInteger(rawMaxDepth) || rawMaxDepth < 1) {
      process.stderr.write(`Invalid --max-depth: ${opts.maxDepth} (expected a positive integer)\n`);
      process.exitCode = 1;
      return;
    }
    const c = db();
    const fromId = resolveRedirectId(c, from).canonicalId;
    const toId = resolveRedirectId(c, to).canonicalId;
    const path = findDependencyPath(allRecords(c), fromId, toId, Math.min(6, rawMaxDepth));
    c.db.close();
    out(
      JSON.stringify(
        { from_id: fromId, to_id: toId, found: path !== null, hops: path ?? [] },
        null,
        2,
      ),
    );
  });

program
  .command("audit")
  .description(
    "Audit a project directory or manifest (package.json, pyproject.toml, Cargo.toml, go.mod)",
  )
  .argument("[target]", "Directory or manifest file to audit", ".")
  .option("--format <fmt>", "Output format: human | md | json | cyclonedx | sarif", "human")
  .option("--lock <path>", "Path to toolchain.lock.json; report StackLock drift findings")
  .option(
    "--policy <path>",
    "Path to .toolchain/policy.json repo policy (JSON); license alerts follow policy.license_policy",
  )
  .action((target: string, opts: { format: string; lock?: string; policy?: string }) => {
    if (!existsSync(target)) {
      process.stderr.write(`Target not found: ${target}\n`);
      process.exitCode = 1;
      return;
    }
    const inputs: ManifestInput[] = [];
    const st = statSync(target);
    if (st.isFile()) {
      inputs.push({ filename: basename(target), content: readFileSync(target, "utf8") });
    } else {
      for (const name of [
        "package.json",
        "pnpm-lock.yaml",
        "bun.lock",
        "deno.lock",
        "pyproject.toml",
        "uv.lock",
        "Cargo.toml",
        "go.mod",
        "composer.json",
        "build.gradle",
        "build.gradle.kts",
      ]) {
        const full = join(target, name);
        if (existsSync(full)) {
          inputs.push({ filename: name, content: readFileSync(full, "utf8") });
        }
      }
    }
    if (inputs.length === 0) {
      process.stderr.write(
        `No supported manifests (package.json, pyproject.toml, Cargo.toml, go.mod) found in ${target}\n`,
      );
      process.exitCode = 1;
      return;
    }
    let lockJson: string | undefined;
    if (opts.lock) {
      if (!existsSync(opts.lock)) {
        process.stderr.write(`Lock file not found: ${opts.lock}\n`);
        process.exitCode = 1;
        return;
      }
      lockJson = readFileSync(opts.lock, "utf8");
    }
    const loadedPolicy = autoDiscoverRepoPolicy(opts.policy);
    if (loadedPolicy === null) {
      process.exitCode = 1;
      return;
    }
    const repoPolicy: RepoPolicy | undefined = loadedPolicy;
    const c = db();
    const records = allRecords(c);
    const report = auditProjectManifests(records, storeListPlaybooks(c), inputs, {
      ...(lockJson !== undefined ? { lockJson } : {}),
      ...(repoPolicy !== undefined ? { policy: repoPolicy } : {}),
    });
    const mcpConfigs = st.isDirectory() ? discoverMcpConfigFiles(target) : [];
    const mcpAudit =
      mcpConfigs.length > 0
        ? auditMcpConfigs(mcpConfigs, {
            cwd: target,
            vetServer: (name) => {
              const lowered = name.toLowerCase();
              const rec = records.find(
                (record) =>
                  record.kind === "mcp_server" &&
                  (record.name.toLowerCase() === lowered ||
                    record.id.toLowerCase().endsWith(`:${lowered}`) ||
                    (record.aliases ?? []).some((alias) => alias.toLowerCase() === lowered)),
              );
              return rec ? { known: true, record_id: rec.id } : { known: false };
            },
          })
        : null;
    const installedIds = [...new Set(report.resolved_dependencies.map((d) => d.resource_id))];
    const consolidations = findConsolidationOpportunities(records, installedIds, installedIds);
    c.db.close();
    if (opts.format === "cyclonedx") {
      out(json(report.cyclonedx_bom));
    } else if (opts.format === "sarif") {
      out(
        json(
          buildSarifLog({
            toolVersion: CLI_VERSION,
            audit: report,
            ...(mcpAudit ? { mcpAudit } : {}),
          }),
        ),
      );
    } else if (wantJson(opts.format)) {
      out(json(report));
    } else if (opts.format === "md") {
      out(formatAuditMarkdown(report));
    } else {
      out(formatAuditHuman(report, mcpAudit, consolidations));
    }
  });

program
  .command("verify-completion")
  .description(
    "Verify an agent's done-claims against lock/policy/audit/checks evidence (exit 0 pass, 1 fail, 2 unknown)",
  )
  .option("--claims <path>", "Claims file: one completion claim per line (# comments allowed)")
  .option("--lock <path>", "Path to toolchain.lock.json (raw StackLock JSON)")
  .option("--policy <path>", "Path to .toolchain/policy.json repo policy (JSON)")
  .option("--audit <path>", "Path to an audit report JSON (catalog audit --format json output)")
  .option("--checks <path>", "Path to checks JSON: [{id, status: pass|fail|skip|unknown}]")
  .option("--format <fmt>", "Output format: human | json", "human")
  .action(
    (opts: {
      claims?: string;
      lock?: string;
      policy?: string;
      audit?: string;
      checks?: string;
      format: string;
    }) => {
      const fail = (msg: string) => {
        process.stderr.write(`${msg}\n`);
        process.exitCode = 1;
      };
      const readJson = (label: string, path: string): unknown => {
        try {
          return JSON.parse(readFileSync(path, "utf8")) as unknown;
        } catch {
          fail(`Cannot read ${label} JSON: ${path}`);
          return undefined;
        }
      };

      if (!opts.claims || !existsSync(opts.claims)) {
        fail("--claims <path> is required and must exist (one claim per line)");
        return;
      }
      const claims = readFileSync(opts.claims, "utf8")
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter((l) => l && !l.startsWith("#"));
      if (claims.length === 0) {
        fail(`No claims found in ${opts.claims}`);
        return;
      }

      let lock: string | undefined;
      if (opts.lock) {
        if (!existsSync(opts.lock)) return fail(`Lock file not found: ${opts.lock}`);
        lock = readFileSync(opts.lock, "utf8");
      }
      let policy: RepoPolicy | undefined;
      if (opts.policy) {
        const loaded = loadRepoPolicyFile(opts.policy);
        if (loaded === null) return fail(`Invalid policy file: ${opts.policy}`);
        policy = loaded;
      }
      let audit: unknown;
      if (opts.audit) {
        if (!existsSync(opts.audit)) return fail(`Audit report not found: ${opts.audit}`);
        audit = readJson("audit", opts.audit);
        if (process.exitCode === 1) return;
      }
      let checks: unknown;
      if (opts.checks) {
        if (!existsSync(opts.checks)) return fail(`Checks file not found: ${opts.checks}`);
        checks = readJson("checks", opts.checks);
        if (process.exitCode === 1) return;
      }

      const result = verifyCompletion({
        claims,
        ...(lock !== undefined ? { lock } : {}),
        ...(policy !== undefined
          ? {
              policy: {
                license_policy: policy.license_policy,
                allowed_registries: policy.allowed_registries,
              },
            }
          : {}),
        ...(audit !== undefined ? { audit: audit as never } : {}),
        ...(checks !== undefined ? { checks: checks as never } : {}),
      });

      if (opts.format === "json") {
        out(json(result));
      } else {
        const lines = [
          `verify-completion: ${result.status} (${result.score.passed} pass, ${result.score.failed} fail, ${result.score.unknown} unknown)`,
          ...result.items.map((i) => `  [${i.status}] ${i.id}: ${i.detail}`),
          ...result.unverified_claims.map((c) => `  unverified claim: ${c}`),
        ];
        out(lines.join("\n"));
      }
      process.exitCode = result.status === "pass" ? 0 : result.status === "fail" ? 1 : 2;
    },
  );

program
  .command("check")
  .description("Firewall-check proposed dependencies (name[@version]) against the verified catalog")
  .argument("<proposals...>", "Package names, ids, or name@version proposals")
  .option(
    "--policy <policy>",
    "License policy: permissive-only | no-copyleft | any (explicit wins over --policy-file)",
  )
  .option(
    "--policy-file <path>",
    "Path to .toolchain/policy.json repo policy (JSON); --policy here is the license enum, so the file flag is --policy-file",
  )
  .option("--format <fmt>", "Output format: human | json", "human")
  .action((proposals: string[], opts: { policy?: string; policyFile?: string; format: string }) => {
    const policies: LicensePolicy[] = ["permissive-only", "no-copyleft", "any"];
    if (opts.policy && !policies.includes(opts.policy as LicensePolicy)) {
      process.stderr.write(`Invalid --policy: ${opts.policy}\n`);
      process.exitCode = 1;
      return;
    }
    const loadedPolicy = autoDiscoverRepoPolicy(opts.policyFile);
    if (loadedPolicy === null) {
      process.exitCode = 1;
      return;
    }
    const repoPolicy: RepoPolicy | undefined = loadedPolicy;
    const parsed = proposals.map((raw) => {
      const at = raw.lastIndexOf("@");
      return at > 0
        ? { name: raw.slice(0, at), version: raw.slice(at + 1) }
        : { name: raw, version: undefined as string | undefined };
    });
    const c = db();
    const lookupKeys = parsed.flatMap((p) => {
      const k = p.name.trim().toLowerCase();
      return k.startsWith("/") ? [k, k.slice(1)] : [k];
    });
    const pool = resolveRecordsByKeys(c, lookupKeys) ?? allRecords(c);
    const checks = evaluateDependencyProposals(pool, parsed, {
      ...(opts.policy ? { licensePolicy: opts.policy as LicensePolicy } : {}),
      ...(repoPolicy !== undefined ? { policy: repoPolicy } : {}),
    });
    const receipt = buildPreflightReceipt(checks);
    c.db.close();
    if (receipt.blocking.length > 0) process.exitCode = 1;
    if (wantJson(opts.format)) {
      out(json({ checks, receipt }));
      return;
    }
    for (const check of checks) {
      const pin = check.pinned_version ? ` -> ${check.pinned_version}` : "";
      const codes = check.reason_codes.length > 0 ? ` (${check.reason_codes.join(", ")})` : "";
      out(
        `${check.verdict.toUpperCase().padEnd(7)} ${check.input.name}${pin}${codes} — ${check.note}`,
      );
    }
    out(
      `receipt: ok=${receipt.ok} pass=${receipt.counts.pass} block=${receipt.counts.block} unknown=${receipt.counts.unknown} (unknown is not safe)`,
    );
  });

program
  .command("models")
  .description("Deterministic model-to-task fit from verified catalog specs")
  .option(
    "--task-class <cls>",
    "routine | deep-reasoning | long-context | multimodal | coding",
    "coding",
  )
  .option("--open-only", "Only open-weights models")
  .option("--tool-calling", "Require tool calling")
  .option("--format <fmt>", "Output format: human | json", "human")
  .action(
    (opts: { taskClass: string; openOnly?: boolean; toolCalling?: boolean; format: string }) => {
      const classes: ModelTaskClass[] = [
        "routine",
        "deep-reasoning",
        "long-context",
        "multimodal",
        "coding",
      ];
      if (!classes.includes(opts.taskClass as ModelTaskClass)) {
        process.stderr.write(`Invalid --task-class: ${opts.taskClass}\n`);
        process.exitCode = 1;
        return;
      }
      const c = db();
      const result = fitModelsForTask(allRecords(c), {
        taskClass: opts.taskClass as ModelTaskClass,
        openWeightsOnly: opts.openOnly === true,
        needsToolCalling: opts.toolCalling === true,
      });
      c.db.close();
      if (opts.format === "json") {
        out(json(result));
        return;
      }
      for (const cand of result.candidates) {
        out(
          `${cand.name} (${cand.id}) score=${cand.score} ctx=${cand.context_window_tokens ?? "unknown"} tools=${cand.tool_calling ?? "unknown"} — ${cand.fit_reasons.join("; ") || "no spec fit signals"}`,
        );
      }
      if (result.candidates.length === 0) out("No ai_model records match the stated spec gates.");
      out(result.note);
    },
  );

program
  .command("perfect")
  .description(
    "Tier catalog records by decision readiness and rank backfill targets by popularity (collections, playbooks, evals)",
  )
  .option("-n, --limit <n>", "Max targets (1-500)", "20")
  .option("--format <fmt>", "Output format: human | json", "human")
  .option("--tier <tier>", "Only targets in tier: thin | core | strict | elite")
  .action((opts: { limit: string; format: string; tier?: string }) => {
    if (opts.format !== "human" && opts.format !== "json") {
      process.stderr.write(`Invalid --format: ${opts.format}\n`);
      process.exitCode = 1;
      return;
    }
    if (opts.tier !== undefined && !isPerfectTier(opts.tier)) {
      process.stderr.write(
        `Invalid --tier: ${opts.tier} (expected one of: ${PERFECT_TIERS.join(", ")})\n`,
      );
      process.exitCode = 1;
      return;
    }
    let limit: number;
    try {
      limit = parsePerfectLimit(opts.limit);
    } catch (e) {
      process.stderr.write(`${e instanceof Error ? e.message : String(e)}\n`);
      process.exitCode = 1;
      return;
    }
    const c = db();
    const records = allRecords(c);
    const collections = storeListCollections(c);
    const playbooks = storeListPlaybooks(c);
    c.db.close();
    const payload = buildPerfectPayload({
      records,
      collections,
      playbooks,
      evalEntries: loadEvalEntries(),
      limit,
      ...(opts.tier !== undefined ? { tier: opts.tier } : {}),
    });
    if (opts.format === "json") {
      out(json(payload));
      return;
    }
    out(formatPerfectHuman(payload));
  });

program
  .command("taxonomy")
  .description("List top-level engineering categories, subcategories, and live resource counts")
  .option("--category <slug>", "Inspect one category slug")
  .option("--format <fmt>", "Output format: json | human", "human")
  .action((opts: { category?: string; format: string }) => {
    const c = db();
    const tax = storeListTaxonomy(c);
    const countRows = c.db
      .prepare(
        "SELECT json_extract(json, '$.primary_category') AS pc, " +
          "json_extract(json, '$.subcategory') AS sub FROM resources",
      )
      .all() as { pc: string | null; sub: string | null }[];
    c.db.close();
    const totalResources = countRows.length;
    const catCounts = new Map<string, number>();
    const subCounts = new Map<string, number>();
    for (const row of countRows) {
      if (typeof row.pc !== "string") continue;
      catCounts.set(row.pc, (catCounts.get(row.pc) ?? 0) + 1);
      if (typeof row.sub === "string") {
        const key = `${row.pc}|${row.sub}`;
        subCounts.set(key, (subCounts.get(key) ?? 0) + 1);
      }
    }
    const filtered = opts.category
      ? tax.filter((t) => t.slug.toLowerCase() === opts.category?.toLowerCase())
      : tax;
    const summary = filtered.map((cat) => ({
      slug: cat.slug,
      label: cat.label,
      count: catCounts.get(cat.slug) ?? 0,
      subcategories: cat.subcategories.map((s) => ({
        slug: s.slug,
        label: s.label,
        count: subCounts.get(`${cat.slug}|${s.slug}`) ?? 0,
      })),
    }));
    if (opts.format === "json") {
      out(json({ total_resources: totalResources, categories: summary }));
      return;
    }
    out(`ToolChain Taxonomy (${totalResources} verified resources)`);
    for (const cat of summary) {
      out(`\n${cat.label} (${cat.slug}) - ${cat.count} resources`);
      for (const sub of cat.subcategories.filter((s) => s.count > 0)) {
        out(`  - ${sub.label} (${sub.slug}): ${sub.count}`);
      }
    }
  });

program
  .command("collections")
  .alias("stacks")
  .description("List curated reference stacks or inspect one collection by slug")
  .argument("[slug]")
  .action((slug?: string) => {
    const c = db();
    if (!slug) {
      out(json(storeListCollections(c).map(summarizeCollection)));
      c.db.close();
      return;
    }
    const col = storeGetCollection(c, slug);
    if (col) {
      out(json(col));
    } else {
      process.stderr.write(`collection not found: ${slug}\n`);
      process.exitCode = 1;
    }
    c.db.close();
  });

program
  .command("playbooks")
  .alias("problems")
  .description("List engineering problem playbooks or inspect one playbook by slug")
  .argument("[slug]")
  .action((slug?: string) => {
    const c = db();
    if (!slug) {
      out(json(storeListPlaybooks(c).map(summarizePlaybook)));
      c.db.close();
      return;
    }
    const pb = storeGetPlaybook(c, slug);
    if (!pb) {
      out(`playbook not found: ${slug}`);
      c.db.close();
      process.exitCode = 1;
      return;
    }
    out(json(pb));
    c.db.close();
  });

program
  .command("prepare")
  .alias("blueprint")
  .description("Generate a deterministic, zero-LLM engineering preparation blueprint")
  .argument("<description...>")
  .option(
    "-l, --lang <language>",
    "Preferred programming languages (repeatable, e.g. --lang TypeScript --lang Python)",
    collectRepeatable,
    [],
  )
  .option("-d, --deploy <target>", "Deployment target (self-hosted, cloud, edge, kubernetes)")
  .option(
    "-r, --req <requirement>",
    "Explicit project requirements (repeatable)",
    collectRepeatable,
    [],
  )
  .option(
    "--constraint <constraint>",
    "Hard constraints (repeatable: open-source-only, permissive-license, self-hosted)",
    collectRepeatable,
    [],
  )
  .option(
    "--existing <id>",
    "Existing stack resource IDs or names (repeatable)",
    collectRepeatable,
    [],
  )
  .option("--repo <dir>", "Auto-detect languages, runtime, and existing deps from a repository")
  .option("--no-skills", "Exclude Agent Skills recommendations")
  .option("--no-mcp", "Exclude MCP server recommendations")
  .option("--format <fmt>", "Output format: md | json", "md")
  .option("--emit-starter <dir>", "Write AGENTS.md, .mcp.json, ADR, and toolchain.lock.json")
  .action(
    (
      description: string[],
      opts: {
        lang?: string[];
        deploy?: string;
        req?: string[];
        constraint?: string[];
        existing?: string[];
        repo?: string;
        skills: boolean;
        mcp: boolean;
        format: string;
        emitStarter?: string;
      },
    ) => {
      const c = db();
      const records = allRecords(c);
      const collections = storeListCollections(c);
      c.db.close();
      const repoCtx = opts.repo
        ? detectRepoContext(records, readRepoContextFiles(opts.repo))
        : undefined;
      const mergedLangs = [...new Set([...(opts.lang ?? []), ...(repoCtx?.languages ?? [])])];
      const mergedExisting = [
        ...new Set([...(opts.existing ?? []), ...(repoCtx?.existing_ids ?? [])]),
      ];
      const inferredDeploy =
        opts.deploy ??
        (repoCtx?.runtime_targets.some((t) => t === "cloudflare-workers" || t === "vercel-edge")
          ? "edge"
          : undefined);
      const bp = prepareProjectBlueprint(records, collections, {
        description: description.join(" "),
        languages: mergedLangs,
        deployment: inferredDeploy,
        requirements: opts.req,
        constraints: opts.constraint,
        existing_stack: mergedExisting,
        include_skills: opts.skills,
        include_mcp: opts.mcp,
      });
      if (opts.emitStarter) {
        const kit = buildOnboardingStarterKit(bp);
        const targets = [
          ["AGENTS.md", kit.agents_md],
          [".mcp.json", kit.mcp_json],
          ["docs/adr/001-initial-stack.md", kit.adr_md],
          ["toolchain.lock.json", kit.toolchain_lock_json],
        ] as const;
        const written: string[] = [];
        const skipped: string[] = [];
        for (const [rel, content] of targets) {
          const target = join(opts.emitStarter, rel);
          if (existsSync(target)) {
            skipped.push(rel);
            continue;
          }
          mkdirSync(dirname(target), { recursive: true });
          writeFileSync(target, content, "utf8");
          written.push(rel);
        }
        out(
          `Wrote starter kit to ${opts.emitStarter}: ${written.join(", ") || "(nothing new)"}${
            skipped.length > 0 ? `; skipped existing: ${skipped.join(", ")}` : ""
          }`,
        );
        return;
      }
      out(opts.format === "json" ? json(bp) : formatBlueprintMarkdown(bp));
    },
  );

program
  .command("section")
  .description("Fetch one named H2 documentation section from a resource")
  .argument("<id>")
  .argument("<name>")
  .action((id: string, name: string) => {
    const c = db();
    const { canonicalId } = resolveRedirectId(c, id);
    const r = storeGet(c, canonicalId);
    const s = (r?._sections ?? []).find((x) => x.name.toLowerCase() === name.toLowerCase());
    if (!s) {
      process.stderr.write(`no section "${name}" for ${canonicalId}\n`);
      process.exitCode = 1;
    } else {
      out(s.body);
    }
    c.db.close();
  });

program
  .command("sections")
  .description("List available H2 documentation sections for a resource")
  .argument("<id>")
  .action((id: string) => {
    const c = db();
    const { canonicalId } = resolveRedirectId(c, id);
    const r = storeGet(c, canonicalId);
    if (!r) {
      process.stderr.write(`not found: ${id}\n`);
      process.exitCode = 1;
      c.db.close();
      return;
    }
    for (const s of r._sections ?? []) out(s.name);
    c.db.close();
  });

program
  .command("build")
  .description("Build catalog JSON + SQLite + indexes")
  .action(() => {
    if (!existsSync("scripts/build-catalog.ts")) {
      process.stderr.write(
        "`build` requires a ToolChain repo checkout (scripts/ not found in cwd)\n",
      );
      process.exitCode = 1;
      return;
    }
    execFileSync("npx", ["tsx", "scripts/build-catalog.ts"], { stdio: "inherit" });
    execFileSync("npx", ["tsx", "scripts/build-sqlite.mjs"], { stdio: "inherit" });
  });

program
  .command("validate")
  .description("Validate entries + taxonomy + reference integrity + prompt-injection checks")
  .action(() => {
    if (!existsSync("scripts/build-catalog.ts")) {
      process.stderr.write(
        "`validate` requires a ToolChain repo checkout (scripts/ not found in cwd)\n",
      );
      process.exitCode = 1;
      return;
    }
    execFileSync("npx", ["tsx", "scripts/build-catalog.ts"], { stdio: "inherit" });
    execFileSync("npx", ["tsx", "scripts/validate-references.ts"], { stdio: "inherit" });
  });

program
  .command("start")
  .alias("browse")
  .description("(see apps/catalog-web) serve the local browser UI")
  .action(() => {
    out(
      "Run `npm run dev --workspace=@toolchain-run/catalog-web` or `npm run serve --workspace=@toolchain-run/catalog-web`.",
    );
  });

program
  .command("update")
  .description("Download the latest verified SQLite catalog snapshot (defaults to GitHub Releases)")
  .option(
    "--url <base>",
    "Release or mirror base URL (e.g. GitHub Releases or Cloudflare R2)",
    DEFAULT_RELEASE_BASE,
  )
  .option("--firewall", "Also download and verify firewall.sqlite for toolchain-hook")
  .option("--force", "Rewrite even when the snapshot is already current")
  .action(async (opts: { url: string; firewall?: boolean; force?: boolean }) => {
    const target = process.env["CATALOG_DB"] ?? cacheDbPath();
    const res = await updateSqliteArtifact({
      baseUrl: opts.url,
      filename: "catalog.sqlite",
      targetPath: target,
      force: opts.force,
    });
    if (!res.updated) {
      out(`Catalog already current (${res.version}): ${res.target}`);
    } else {
      out(
        `Updated ${res.target} (${res.bytes} bytes, ${res.compressed ? "gzip" : "raw"}, sha256 ${res.sha256.slice(0, 16)}...)`,
      );
    }
    if (opts.firewall) {
      const fwTarget = process.env["TOOLCHAIN_FIREWALL_DB"] ?? cacheFirewallDbPath();
      const fwRes = await updateSqliteArtifact({
        baseUrl: opts.url,
        filename: "firewall.sqlite",
        targetPath: fwTarget,
        force: opts.force,
      });
      if (!fwRes.updated) {
        out(`Firewall DB already current (${fwRes.version}): ${fwRes.target}`);
      } else {
        out(
          `Updated ${fwRes.target} (${fwRes.bytes} bytes, sha256 ${fwRes.sha256.slice(0, 16)}...)`,
        );
      }
    }
  });

program
  .command("verify")
  .description("Verify catalog files against SHA256SUMS or manifest.json checksums (offline)")
  .argument(
    "[dir]",
    "Directory holding SHA256SUMS or manifest.json (default: catalog DB directory)",
  )
  .option("--format <fmt>", "Output format: json | human", "human")
  .option("--sig <path>", "Path to SHA256SUMS.sig (Ed25519 signature of SHA256SUMS)")
  .option("--pubkey <pem-or-path>", "Ed25519 public key as PEM string or path to a PEM file")
  .action((dirArg: string | undefined, opts: { format: string; sig?: string; pubkey?: string }) => {
    const dir = dirArg ?? dirname(DB);
    const { source, files } = verifyDirectory(dir);
    const checksumOk = allOk(files);
    let signatureOk: boolean | undefined;
    if (opts.sig && opts.pubkey) {
      const sigPath = isAbsolute(opts.sig) || existsSync(opts.sig) ? opts.sig : join(dir, opts.sig);
      const pubkey =
        !opts.pubkey.includes("BEGIN") && !isAbsolute(opts.pubkey) && !existsSync(opts.pubkey)
          ? join(dir, opts.pubkey)
          : opts.pubkey;
      signatureOk = verifySignature(join(dir, "SHA256SUMS"), sigPath, pubkey);
    } else if (opts.sig || opts.pubkey) {
      signatureOk = false;
    }
    const ok = checksumOk && signatureOk !== false;
    if (opts.format === "json") {
      out(
        JSON.stringify(
          {
            ok,
            dir,
            source,
            files,
            ...(signatureOk !== undefined ? { signature_ok: signatureOk } : {}),
          },
          null,
          2,
        ),
      );
    } else {
      for (const f of files) {
        out(`${f.ok ? "ok  " : "FAIL"} ${f.file} sha256:${(f.actual ?? "missing").slice(0, 16)}`);
      }
      if (signatureOk !== undefined) out(`signature_ok: ${signatureOk}`);
      out(
        `${
          !checksumOk
            ? "CHECKSUM MISMATCH"
            : signatureOk === false
              ? "SIGNATURE MISMATCH"
              : "all checksums verified"
        } (${files.length} files, source: ${source})`,
      );
    }
    if (!ok) process.exitCode = 1;
  });

program
  .command("preflight")
  .description(
    "One-call agent preflight: audit manifest, pin stack, flag traps/conflicts, hand off docs",
  )
  .argument("<task...>", "Task or project description")
  .option("--ecosystem <slug>", "Target ecosystem (e.g. rust, python, javascript-typescript, go)")
  .option("--runtime <target>", "Target runtime (e.g. cloudflare-workers, vercel-edge, node)")
  .option("--manifest <path>", "Path to package.json / pyproject.toml / Cargo.toml / go.mod")
  .option(
    "--license-policy <policy>",
    "License policy: any | no-copyleft | permissive-only",
    "no-copyleft",
  )
  .option("--policy <path>", "Path to .toolchain.json policy file")
  .action(
    (
      taskWords: string[],
      opts: {
        ecosystem?: string;
        runtime?: string;
        manifest?: string;
        licensePolicy: string;
        policy?: string;
      },
    ) => {
      const repoPolicy = autoDiscoverRepoPolicy(opts.policy);
      if (repoPolicy === null) {
        process.exitCode = 1;
        return;
      }
      const manifests: ManifestInput[] | undefined = opts.manifest
        ? [{ filename: basename(opts.manifest), content: readFileSync(opts.manifest, "utf8") }]
        : undefined;
      const c = db();
      const res = preflightTask(allRecords(c), storeListCollections(c), storeListPlaybooks(c), {
        task: taskWords.join(" "),
        ecosystem: opts.ecosystem,
        runtime_target: opts.runtime,
        license_policy: opts.licensePolicy as LicensePolicy,
        manifests,
        policy: repoPolicy,
      });
      out(json(res));
      c.db.close();
    },
  );

program
  .command("pin")
  .description(
    "Return the verified catalog pin and manifest snippet (exit 0=pass, 2=block, 3=unknown)",
  )
  .argument("<id-or-name>", "Canonical resource ID (tech:nextjs) or package/tool name")
  .option(
    "--license-policy <policy>",
    "License policy: any | no-copyleft | permissive-only",
    "no-copyleft",
  )
  .option("--desired <version>", "Desired version to validate against tracked majors")
  .option("--range-style <style>", "Range style: exact | catalog", "exact")
  .option("--max-cvss <n>", "Block when max CVSS >= n", "9.0")
  .action(
    (
      target: string,
      opts: { licensePolicy: string; desired?: string; rangeStyle: string; maxCvss: string },
    ) => {
      const c = db();
      const maxCvss = Number(opts.maxCvss);
      const isCanonical = target.includes(":");
      const res = isCanonical
        ? (() => {
            const { canonicalId } = resolveRedirectId(c, target);
            const rec = storeGet(c, canonicalId);
            return pinFor(rec ? [rec] : [], {
              id: canonicalId,
              licensePolicy: opts.licensePolicy as LicensePolicy,
              desiredVersion: opts.desired,
              rangeStyle: opts.rangeStyle === "catalog" ? "catalog" : "exact",
              maxCvssBlock: Number.isFinite(maxCvss) ? maxCvss : 9.0,
            });
          })()
        : (() => {
            const k = target.trim().toLowerCase();
            const keys = k.startsWith("/") ? [k, k.slice(1)] : [k];
            const pool = resolveRecordsByKeys(c, keys) ?? allRecords(c);
            return pinFor(pool, {
              name: target,
              licensePolicy: opts.licensePolicy as LicensePolicy,
              desiredVersion: opts.desired,
              rangeStyle: opts.rangeStyle === "catalog" ? "catalog" : "exact",
              maxCvssBlock: Number.isFinite(maxCvss) ? maxCvss : 9.0,
            });
          })();
      out(json(res));
      if (res.status === "block") process.exitCode = 2;
      else if (res.status === "unknown") process.exitCode = 3;
      c.db.close();
    },
  );

program
  .command("init")
  .description(
    "Print or write the MCP server config, skill, and optional firewall hooks for an agent",
  )
  .option(
    "--agent <agent>",
    "Agent target: claude | cursor | codex | opencode | vscode | windsurf | gemini | copilot | zed | antigravity | cline | roo | goose | kiro | generic",
    "generic",
  )
  .option(
    "--profile <profile>",
    "Remote MCP tool profile: core | firewall | architect | full",
    "core",
  )
  .option(
    "--hooks",
    "Also emit agent firewall hook config (e.g. .claude/settings.json, .cursor/hooks.json)",
  )
  .option(
    "--install-hook",
    "Download & verify prebuilt toolchain-hook binary + firewall.sqlite from GitHub Releases",
  )
  .option("--release-url <base>", "Release/mirror URL for --install-hook", DEFAULT_RELEASE_BASE)
  .option("--dir <dir>", "Target project directory", ".")
  .option("--write", "Write the files; without it the payload is printed only")
  .action(
    async (opts: {
      agent: string;
      profile: string;
      hooks?: boolean;
      installHook?: boolean;
      releaseUrl: string;
      dir: string;
      write?: boolean;
    }) => {
      const agents: AgentTarget[] = [
        "claude",
        "cursor",
        "codex",
        "opencode",
        "vscode",
        "windsurf",
        "gemini",
        "copilot",
        "zed",
        "antigravity",
        "cline",
        "roo",
        "goose",
        "kiro",
        "generic",
      ];
      const profiles: InitProfile[] = ["core", "firewall", "architect", "full"];
      const agent = opts.agent as AgentTarget;
      const profile = opts.profile as InitProfile;
      if (!agents.includes(agent)) {
        process.stderr.write(`unknown agent: ${opts.agent}. Use one of: ${agents.join(", ")}\n`);
        process.exitCode = 1;
        return;
      }
      if (!profiles.includes(profile)) {
        process.stderr.write(
          `unknown profile: ${opts.profile}. Use one of: ${profiles.join(", ")}\n`,
        );
        process.exitCode = 1;
        return;
      }
      const useHooks = Boolean(opts.hooks || opts.installHook);
      const { files, notes } = agentInstall(agent, { profile, hooks: useHooks });
      if (!opts.write && !opts.installHook) {
        out(json({ agent, profile, hooks: useHooks, wrote: false, files, notes }));
        return;
      }
      const written: string[] = [];
      const merged: string[] = [];
      const skipped: string[] = [];
      if (opts.write) {
        for (const file of files) {
          const target = join(opts.dir, file.path);
          if (existsSync(target)) {
            if (file.path.endsWith(".json")) {
              const mergedText = mergeJsonConfig(readFileSync(target, "utf8"), file.content);
              if (mergedText !== null) {
                writeFileSync(target, mergedText, "utf8");
                merged.push(file.path);
                continue;
              }
            }
            skipped.push(file.path);
            continue;
          }
          mkdirSync(dirname(target), { recursive: true });
          writeFileSync(target, file.content, "utf8");
          written.push(file.path);
        }
      }
      let hookInstall: Awaited<ReturnType<typeof installHookBinary>> | undefined;
      if (opts.installHook) {
        const binDir = join(homedir(), ".local", "bin");
        const fwTarget = process.env["TOOLCHAIN_FIREWALL_DB"] ?? cacheFirewallDbPath();
        hookInstall = await installHookBinary({
          baseUrl: opts.releaseUrl,
          binDir,
          firewallTarget: fwTarget,
        });
      }
      out(
        json({
          agent,
          profile,
          hooks: useHooks,
          wrote: Boolean(opts.write),
          written,
          merged,
          skipped,
          ...(hookInstall ? { hook_install: hookInstall } : {}),
          notes,
        }),
      );
    },
  );

program
  .command("choices")
  .description("List saved local project choices + evidence change alerts")
  .action(() => {
    const choices = loadChoices();
    const c = db();
    const recs = allRecords(c);
    const currentEvidence = new Map(recs.map((r) => [r.id, (r.evidence ?? []).map((e) => e.id)]));
    const lifecycle = new Map(recs.map((r) => [r.id, r.lifecycle.status]));
    out(json({ choices, alerts: alertsFor(choices, currentEvidence, lifecycle) }));
    c.db.close();
  });

program
  .command("choose")
  .description("Record a local engineering architecture choice")
  .requiredOption("--resource <id>")
  .requiredOption("--project <name>")
  .option("--rationale <text>", "", "")
  .option("--constraint <c>", "", collectRepeatable, [])
  .option("--alternative <a>", "", collectRepeatable, [])
  .option("--id <id>")
  .action(
    (opts: {
      resource: string;
      project: string;
      rationale: string;
      constraint: string[];
      alternative: string[];
      id?: string;
    }) => {
      const c = db();
      const records = allRecords(c);
      let redirectRows: RedirectsRegistry["redirects"] = [];
      try {
        redirectRows = c.db
          .prepare(
            "SELECT from_id, from_path, to_id, to_path, type, moved_at, reason FROM redirects",
          )
          .all() as RedirectsRegistry["redirects"];
      } catch {
        redirectRows = [];
      }
      c.db.close();
      const resolved = resolveChoiceResource(
        records,
        { schema_version: "1.0.0", redirects: redirectRows },
        opts.resource,
      );
      if (resolved.status !== "resolved") {
        const detail =
          resolved.status === "ambiguous"
            ? `${resolved.reason} Candidates: ${resolved.candidates.join(", ")}`
            : resolved.reason;
        process.stderr.write(`cannot resolve resource "${opts.resource}": ${detail}\n`);
        process.exitCode = 1;
        return;
      }
      const canonicalId = resolved.canonical_id;
      const rec = resolved.record;
      const choice: CatalogChoice = {
        id: opts.id ?? `${opts.project}-${canonicalId}`,
        resource_id: canonicalId,
        project: opts.project,
        rationale: opts.rationale,
        constraints: opts.constraint,
        alternatives: opts.alternative,
        saved_at: new Date().toISOString(),
        cited_evidence_ids: (rec.evidence ?? []).map((e) => e.id),
      };
      saveChoice(choice);
      out(`saved choice ${choice.id}`);
    },
  );

program
  .command("unsave")
  .description("Remove a saved local project choice")
  .argument("<id>")
  .action((id: string) => {
    removeChoice(id);
    out(`removed ${id}`);
  });

program
  .command("resolve")
  .description("Resolve a name, alias, domain, PURL, or legacy ID to its canonical resource")
  .argument("<query...>")
  .action((query: string[]) => {
    const c = db();
    const records = lightResolveRecords(c);
    let redirectRows: {
      from_id?: string;
      from_path?: string;
      to_id: string;
      to_path: string;
      type: "path_move" | "id_alias" | "merge";
      moved_at: string;
      reason: string;
    }[] = [];
    try {
      redirectRows = c.db
        .prepare("SELECT from_id, from_path, to_id, to_path, type, moved_at, reason FROM redirects")
        .all() as typeof redirectRows;
    } catch {
      redirectRows = [];
    }
    c.db.close();
    const res = resolveEntity(
      records,
      { schema_version: "1.0.0", redirects: redirectRows },
      query.join(" "),
    );
    const payload =
      res.status === "resolved"
        ? {
            status: res.status,
            query: res.query,
            canonical_id: res.canonical_id,
            match_kind: res.match_kind,
            redirected_from: res.redirected_from,
            confidence: res.confidence,
            name: res.record.name,
            kind: res.record.kind,
            official_site: res.record.links.official_site ?? null,
            repository: res.record.links.repository ?? null,
            documentation: res.record.links.documentation ?? null,
            maintainer: res.record.maintainer ?? null,
            icon_url: res.record._icon_url ?? null,
          }
        : res;
    out(json(payload));
  });

program
  .command("impact")
  .description(
    "Analyze downstream resources, edges, stacks, playbooks, and choices affected by a change",
  )
  .argument("<id>")
  .option(
    "--event <kind>",
    "Change event: version_upgrade | security_advisory | deprecation | ownership_change | license_change | mcp_permission_change",
    "version_upgrade",
  )
  .option("--from <ver>", "Previous version")
  .option("--to <ver>", "New or target version")
  .option("--advisory <id>", "Advisory ID (e.g. GHSA-... or CVE-...)")
  .option(
    "--summary <text>",
    "Short description of the change",
    "Simulated engineering change event",
  )
  .option("--brief", "Counts and top risky items only; omits the edge list")
  .action(
    (
      id: string,
      opts: {
        event: string;
        from?: string;
        to?: string;
        advisory?: string;
        summary: string;
        brief?: boolean;
      },
    ) => {
      const c = db();
      const { canonicalId } = resolveRedirectId(c, id);
      const records = allRecords(c);
      const collections = storeListCollections(c);
      const playbooks = storeListPlaybooks(c);
      c.db.close();
      const choices = loadChoices().map((ch) => ({
        id: ch.id,
        resource_id: ch.resource_id,
        project: ch.project,
      }));
      const report = analyzeChangeImpact(records, collections, playbooks, choices, {
        resource_id: canonicalId,
        event_kind: opts.event as ChangeEventKind,
        from_version: opts.from ?? null,
        to_version: opts.to ?? null,
        advisory_id: opts.advisory ?? null,
        summary: opts.summary,
      });
      if (!opts.brief) {
        out(json(report));
        return;
      }
      const risks = { high: 0, medium: 0, low: 0 };
      for (const item of report.affected_resources) risks[item.invalidation_risk] += 1;
      const order = { high: 0, medium: 1, low: 2 } as const;
      out(
        json({
          event: report.event,
          summary: {
            affected: report.affected_resources.length,
            ...risks,
            collections: report.affected_collections.length,
            playbooks: report.affected_playbooks.length,
            choices: report.affected_choices.length,
          },
          top_affected: [...report.affected_resources]
            .sort(
              (a, b) =>
                order[a.invalidation_risk] - order[b.invalidation_risk] ||
                a.hop_depth - b.hop_depth,
            )
            .slice(0, 10)
            .map((item) => ({
              id: item.id,
              hop_depth: item.hop_depth,
              invalidation_risk: item.invalidation_risk,
              reason: item.reason,
            })),
          recommended_actions: report.recommended_actions,
          omitted: ["affected_edges"],
        }),
      );
    },
  );

program
  .command("conflicts")
  .description(
    "Detect incompatibilities, missing dependencies, overlap, and lifecycle risks in a stack",
  )
  .argument("<ids...>")
  .action((ids: string[]) => {
    const c = db();
    const resolved = ids.map((raw) => resolveRedirectId(c, raw).canonicalId);
    const conflicts = detectStackConflicts(recordsForIds(c, resolved), resolved);
    c.db.close();
    out(json({ stack_ids: resolved, conflict_count: conflicts.length, conflicts }));
  });

program
  .command("cost")
  .description(
    "Estimate monthly stack TCO across Solo, Seed, and Growth stages and flag pricing traps",
  )
  .argument("<ids...>")
  .action((ids: string[]) => {
    const c = db();
    const resolved = ids.map((raw) => resolveRedirectId(c, raw).canonicalId);
    const est = estimateStackCost(recordsForIds(c, resolved), resolved);
    c.db.close();
    out(json(est));
  });

program
  .command("migrate")
  .description(
    "Generate a deterministic cross-tool migration plan using lock-in and official importers",
  )
  .argument("<fromId>")
  .argument("<toId>")
  .action((fromId: string, toId: string) => {
    const c = db();
    const a = resolveRedirectId(c, fromId).canonicalId;
    const b = resolveRedirectId(c, toId).canonicalId;
    const plan = planMigration(recordsForIds(c, [a, b]), a, b);
    c.db.close();
    if (!plan) {
      process.stderr.write(`Could not resolve migration pair: ${fromId} -> ${toId}\n`);
      process.exitCode = 1;
      return;
    }
    out(json(plan));
  });

program
  .command("adr")
  .description(
    "Generate a ready-to-commit Markdown ADR and matching .toolchain.json decision entry",
  )
  .argument("<chosenId>")
  .option("--over <ids>", "Comma-separated rejected candidate IDs")
  .option("--layer <name>", "Architecture layer name")
  .option("--rationale <text>", "Decision rationale")
  .option("--format <fmt>", "Output format: markdown | json", "markdown")
  .action(
    (
      chosenId: string,
      opts: { over?: string; layer?: string; rationale?: string; format: string },
    ) => {
      const c = db();
      const chosen = resolveRedirectId(c, chosenId).canonicalId;
      const rejected = (opts.over ?? "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .map((raw) => resolveRedirectId(c, raw).canonicalId);
      const adr = generateDecisionAdr(recordsForIds(c, [chosen, ...rejected]), {
        chosenId: chosen,
        rejectedIds: rejected,
        layer: opts.layer,
        rationale: opts.rationale,
      });
      c.db.close();
      if (!adr) {
        process.stderr.write(`Resource not found: ${chosenId}\n`);
        process.exitCode = 1;
        return;
      }
      out(opts.format === "json" ? json(adr) : adr.markdown);
    },
  );

program
  .command("recipe")
  .description("List stage-aware end-to-end stack recipes or inspect one hydrated recipe")
  .argument("[slug]")
  .action((slug?: string) => {
    if (!slug) {
      out(json({ recipes: listStackRecipes() }));
      return;
    }
    const c = db();
    const recipe = getStackRecipe(allRecords(c), slug);
    c.db.close();
    if (!recipe) {
      process.stderr.write(`Recipe not found: ${slug}\n`);
      process.exitCode = 1;
      return;
    }
    out(json(recipe));
  });

program
  .command("health")
  .description(
    "Audit stack health: EOL majors, CVEs, license/transfer risk, vendor concentration, and policy conflicts",
  )
  .argument("<ids...>")
  .option("--policy <path>", "Path to .toolchain.json repo policy")
  .action((ids: string[], opts: { policy?: string }) => {
    const loadedPolicy = autoDiscoverRepoPolicy(opts.policy);
    if (loadedPolicy === null) {
      process.exitCode = 1;
      return;
    }
    const c = db();
    const resolved = ids.map((raw) => resolveRedirectId(c, raw).canonicalId);
    const report = analyzeStackHealth(recordsForIds(c, resolved), resolved, {
      policy: loadedPolicy,
    });
    c.db.close();
    out(json(report));
    if (!report.healthy) process.exitCode = 1;
  });

program
  .command("export")
  .description("Export a verified stack as a shareable STACK.md table or JSON summary")
  .argument("<ids...>")
  .option("--format <fmt>", "Output format: markdown | json", "markdown")
  .option("--title <text>", "Markdown heading title")
  .action((ids: string[], opts: { format: string; title?: string }) => {
    const c = db();
    const resolved = ids.map((raw) => resolveRedirectId(c, raw).canonicalId);
    const recs = recordsForIds(c, resolved);
    c.db.close();
    if (opts.format === "json") {
      out(
        json({
          stack_ids: resolved,
          count: recs.length,
          records: recs.map((r) => ({
            id: r.id,
            name: r.name,
            version: r.versions?.latest_stable ?? null,
            license: r.license?.spdx ?? null,
            official_mcp: r.agent_access?.mcp_official ?? null,
          })),
        }),
      );
      return;
    }
    out(formatStackMarkdown(recs, resolved, { title: opts.title }));
  });

program
  .command("completion")
  .description("Print a shell completion script (bash | zsh | fish) generated from the live CLI")
  .argument("<shell>", "Shell: bash | zsh | fish")
  .action((shell: string) => {
    const shells: CompletionShell[] = ["bash", "zsh", "fish"];
    if (!(shells as string[]).includes(shell)) {
      process.stderr.write(`unknown shell: ${shell}. Use one of: ${shells.join(", ")}\n`);
      process.exitCode = 1;
      return;
    }
    out(buildCompletion(program, shell as CompletionShell));
  });

program
  .command("update-check")
  .description("Check whether a newer @toolchain-run/catalog-cli is published on npm")
  .option("--format <fmt>", "Output format: human | json", "human")
  .action(async (opts: { format: string }) => {
    if (opts.format !== "human" && opts.format !== "json") {
      process.stderr.write(`Invalid --format: ${opts.format} (expected human | json)\n`);
      process.exitCode = 1;
      return;
    }
    const result = await fetchLatestVersion(PACKAGE_NAME, undefined, {
      currentVersion: CLI_VERSION,
    });
    if (opts.format === "json") {
      out(json({ ...result, package: PACKAGE_NAME, current: CLI_VERSION }));
      if (result.error) process.exitCode = 1;
      return;
    }
    if (result.error) {
      process.stderr.write(`update check failed: ${result.error}\n`);
      process.exitCode = 1;
      return;
    }
    out(result.message);
  });

program
  .command("vet-skill")
  .description(
    "Static zero-execution security scan of SKILL.md and agent rule files (exit 0=pass/warn, 2=block)",
  )
  .argument("[target]", "Skill file or directory containing skills/rules", ".")
  .option("--format <fmt>", "Output format: json | human | sarif", "json")
  .action((target: string, opts: { format: string }) => {
    if (!existsSync(target)) {
      process.stderr.write(`Target not found: ${target}\n`);
      process.exitCode = 1;
      return;
    }
    const files: { path: string; content: string }[] = [];
    const st = statSync(target);
    if (st.isFile()) {
      files.push({ path: target, content: readFileSync(target, "utf8") });
    } else {
      const scanDirs = [
        target,
        join(target, "skills"),
        join(target, ".claude", "skills"),
        join(target, ".agents", "skills"),
        join(target, ".cursor", "rules"),
        join(target, ".clinerules"),
      ];
      const visited = new Set<string>();
      const walk = (dir: string, depth: number) => {
        if (depth > 3 || !existsSync(dir)) return;
        for (const entry of readdirSync(dir, { withFileTypes: true })) {
          if (entry.name === "node_modules" || entry.name === ".git") continue;
          const full = join(dir, entry.name);
          if (entry.isDirectory()) {
            walk(full, depth + 1);
          } else if (
            !visited.has(full) &&
            (entry.name === "SKILL.md" ||
              entry.name.endsWith(".mdc") ||
              full.includes(".cursor/rules") ||
              full.includes(".clinerules"))
          ) {
            visited.add(full);
            files.push({ path: full, content: readFileSync(full, "utf8") });
          }
        }
      };
      for (const dir of scanDirs) walk(dir, 0);
    }
    const result = auditSkills(files);
    if (result.verdict === "block") process.exitCode = 2;
    if (opts.format === "sarif") {
      out(json(buildSarifLog({ toolVersion: CLI_VERSION, skillAudit: result })));
      return;
    }
    if (wantJson(opts.format)) {
      out(json(result));
      return;
    }
    out(result.note);
    for (const f of result.findings) {
      out(`  [${f.severity.toUpperCase()}] ${f.path}:${f.line} (${f.code}) ${f.detail}`);
    }
  });

program
  .command("doctor")
  .description("Check local ToolChain environment: Node, SQLite DB, firewall hook, and MCP configs")
  .option("--format <fmt>", "Output format: json | human", "human")
  .action((opts: { format: string }) => {
    const dbPath = resolveDbPath();
    const dbExists = existsSync(dbPath);
    let records = 0;
    let dbMb = 0;
    if (dbExists) {
      dbMb = Number((statSync(dbPath).size / (1024 * 1024)).toFixed(2));
      try {
        const c = openCatalog(dbPath);
        records = recordCount(c);
        c.db.close();
      } catch {
        records = 0;
      }
    }
    const fwPath = process.env["TOOLCHAIN_FIREWALL_DB"] ?? cacheFirewallDbPath();
    const fwLocal = existsSync("generated/firewall.sqlite")
      ? "generated/firewall.sqlite"
      : existsSync(fwPath)
        ? fwPath
        : null;
    let hookFound = false;
    try {
      execFileSync("which", ["toolchain-hook"], { stdio: "ignore" });
      hookFound = true;
    } catch {
      hookFound = existsSync("apps/toolchain-hook/target/release/toolchain-hook");
    }
    const mcpConfigs = discoverMcpConfigFiles(".").map((c) => c.path);
    const report = {
      ok: dbExists && records > 0,
      cli_version: CLI_VERSION,
      node_version: process.version,
      catalog_db: { path: dbPath, exists: dbExists, size_mb: dbMb, records },
      firewall_db: { path: fwLocal, exists: Boolean(fwLocal) },
      toolchain_hook: { available: hookFound },
      repo_policy: existsSync(".toolchain.json") || existsSync(".toolchain/policy.json"),
      lockfile: existsSync("toolchain.lock.json"),
      mcp_configs: mcpConfigs,
    };
    if (!report.ok) process.exitCode = 1;
    if (wantJson(opts.format)) {
      out(json(report));
      return;
    }
    out(`ToolChain Doctor v${CLI_VERSION} (Node ${process.version})`);
    out(
      `  catalog DB:    ${dbExists ? `OK (${records} records, ${dbMb} MB) @ ${dbPath}` : `MISSING (${dbPath})`}`,
    );
    out(
      `  firewall DB:   ${fwLocal ? `OK @ ${fwLocal}` : "not installed (run toolchain update --firewall)"}`,
    );
    out(`  rust hook:     ${hookFound ? "OK" : "not found (run toolchain init --install-hook)"}`);
    out(`  repo policy:   ${report.repo_policy ? "active" : "none"}`);
    out(`  lockfile:      ${report.lockfile ? "toolchain.lock.json" : "none"}`);
    out(`  MCP configs:   ${mcpConfigs.length > 0 ? mcpConfigs.join(", ") : "none"}`);
  });

program
  .command("fix")
  .description("Generate or apply safe auto-fix diffs for EOL/CVE packages or .mcp.json secrets")
  .argument("[file]", "Manifest or MCP config file", "package.json")
  .option("--apply", "Write patched file back to disk (default: dry-run diff only)", false)
  .option("--target <pkg...>", "Restrict upgrades to specific package name(s)")
  .option("--format <fmt>", "Output format: diff | json", "diff")
  .action((file: string, opts: { apply?: boolean; target?: string[]; format: string }) => {
    if (!existsSync(file)) {
      process.stderr.write(`error: file not found: ${file}\n`);
      process.exit(1);
    }
    const raw = readFileSync(file, "utf8");
    const catalog = openCatalog(resolveDbPath());
    const records = allRecords(catalog);
    catalog.db.close();
    const proposal = proposeUpgradePatch(records, {
      filename: file,
      content: raw,
      targets: opts.target,
    });
    if (opts.apply && proposal.changed) {
      writeFileSync(file, proposal.updated_content, "utf8");
    }
    if (wantJson(opts.format)) {
      out(json({ applied: Boolean(opts.apply && proposal.changed), ...proposal }));
      return;
    }
    if (!proposal.changed) {
      out(proposal.note);
      return;
    }
    out(proposal.unified_diff);
    if (opts.apply) out(`Applied ${proposal.changes.length} fix(es) to ${file}.`);
  });

program
  .command("provenance")
  .description("Show supply-chain provenance score, trust tier, and attestation signals for a tool")
  .argument("<id>", "Catalog ID or package name")
  .option("--format <fmt>", "Output format: human | json", "human")
  .action((query: string, opts: { format: string }) => {
    const catalog = openCatalog(resolveDbPath());
    const direct = storeGet(catalog, query);
    const matches = direct ? [direct] : (resolveRecordsByKeys(catalog, [query]) ?? []);
    catalog.db.close();
    const rec = matches[0];
    if (!rec) {
      process.stderr.write(`error: record not found: ${query}\n`);
      process.exit(4);
    }
    const report = computeProvenanceScore(rec);
    const payload = { id: rec.id, name: rec.name, ...report };
    if (wantJson(opts.format)) {
      out(json(payload));
      return;
    }
    out(`${rec.name} (${rec.id}) — provenance ${report.score}/100 [${report.trust_tier}]`);
    out(`  signals: ${report.signals.join(", ") || "none"}`);
    if (report.risks.length > 0) out(`  risks:   ${report.risks.join(", ")}`);
  });

program
  .command("sync-deltas")
  .description(
    "Verify and install a zero-day advisory deltas.ndjson overlay into ~/.toolchain/deltas.ndjson",
  )
  .option("--file <path>", "Local deltas.ndjson path", "generated/deltas.ndjson")
  .option("--sig <path>", "Optional Ed25519 base64 signature file")
  .option("--pubkey <path>", "Optional Ed25519 public key PEM file")
  .option(
    "--dest <path>",
    "Destination overlay path",
    join(homedir(), ".toolchain", "deltas.ndjson"),
  )
  .option("--format <fmt>", "Output format: human | json", "human")
  .action((opts: { file: string; sig?: string; pubkey?: string; dest: string; format: string }) => {
    if (!existsSync(opts.file)) {
      process.stderr.write(`error: delta file not found: ${opts.file}\n`);
      process.exit(1);
    }
    const raw = readFileSync(opts.file, "utf8");
    let verified = false;
    let entries = parseDeltasNdjson(raw);
    if (opts.sig && opts.pubkey) {
      const res = verifySignedDeltas(
        raw,
        readFileSync(opts.sig, "utf8"),
        readFileSync(opts.pubkey, "utf8"),
      );
      if (!res.ok) {
        process.stderr.write("error: Ed25519 signature verification failed for deltas.ndjson\n");
        process.exit(2);
      }
      verified = true;
      entries = res.entries;
    }
    mkdirSync(dirname(opts.dest), { recursive: true });
    writeFileSync(opts.dest, raw, "utf8");
    const summary = {
      ok: true,
      source: opts.file,
      dest: opts.dest,
      entries: entries.length,
      signature_verified: verified,
    };
    if (wantJson(opts.format)) {
      out(json(summary));
      return;
    }
    out(
      `Synced ${entries.length} advisory delta(s) -> ${opts.dest}${verified ? " (Ed25519 verified)" : ""}`,
    );
  });

program.parseAsync(process.argv).catch((e) => {
  process.stderr.write(`${e instanceof Error ? e.message : String(e)}\n`);
  process.exit(1);
});
