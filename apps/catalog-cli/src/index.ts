#!/usr/bin/env node
/** `catalog` CLI v3.0.0. Reads the generated SQLite snapshot; never executes cataloged code. */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import type { LicensePolicy } from "@toolchain-run/catalog-core";
import {
  checkVersionStatus,
  compareResources,
  detectRepoContext,
  evaluateRepoFit,
  formatHumanComparisonBrief,
  pinFor,
  traverseCompatibilityGraph,
} from "@toolchain-run/catalog-core";
import type { RedirectsRegistry } from "@toolchain-run/catalog-schema";
import type { CatalogDb } from "@toolchain-run/catalog-store-sqlite";
import {
  allRecords,
  getCompatibilityEdges,
  openCatalog,
  resolveRecordsByKeys,
  resolveRedirectId,
  searchCatalog,
  getResource as storeGet,
  listTaxonomy as storeListTaxonomy,
} from "@toolchain-run/catalog-store-sqlite";
import { Command } from "commander";
import pkg from "../package.json";
import type { CatalogChoice } from "./choices";
import { alertsFor, loadChoices, removeChoice, resolveChoiceResource, saveChoice } from "./choices";
import { collectRepeatable, parseSpecEquals } from "./commands";
import { buildCompletion, type CompletionShell } from "./completion";
import { registerFounderCommands } from "./founder-commands";
import { type AgentTarget, agentInstall, type InitProfile } from "./init";
import { mergeJsonConfig } from "./json-merge";
import { readRepoContextFiles } from "./repo-files";
import { fetchLatestVersion, PACKAGE_NAME } from "./update-check";
import { DEFAULT_RELEASE_BASE, updateSqliteArtifact } from "./update-db";

function cacheDir(): string {
  const base = process.env["XDG_DATA_HOME"] ?? join(homedir(), ".local", "share");
  return join(base, "toolchain");
}

function cacheDbPath(): string {
  return join(cacheDir(), "catalog.sqlite");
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

/** Pretty JSON for humans unless the caller passes the global --compact flag. */
const FORMAT = { compact: false };

function json(value: unknown): string {
  return JSON.stringify(value, null, FORMAT.compact ? 0 : 2);
}

function out(text: string): void {
  process.stdout.write(`${text}\n`);
}

const CLI_VERSION: string = pkg.version;

const program = new Command();

program.option("--json", "emit machine-readable JSON output");
program.option("--compact", "emit single-line JSON instead of pretty JSON");
program.option("--pretty", "force pretty-printed JSON even when stdout is piped");
program.hook("preAction", () => {
  const opts = program.opts();
  if (opts["pretty"]) FORMAT.compact = false;
  else if (opts["compact"]) FORMAT.compact = true;
  else FORMAT.compact = !process.stdout.isTTY;
});

program
  .name("catalog")
  .description(`ToolChain v${CLI_VERSION}: offline engineering stack intelligence CLI`)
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
  .description("Print or write the MCP server config and skill for an agent")
  .option(
    "--agent <agent>",
    "Agent target: claude | cursor | codex | opencode | vscode | windsurf | gemini | copilot | zed | antigravity | cline | roo | goose | kiro | generic",
    "generic",
  )
  .option("--profile <profile>", "Remote MCP tool profile: core | full", "core")
  .option("--dir <dir>", "Target project directory", ".")
  .option("--write", "Write the files; without it the payload is printed only")
  .action(async (opts: { agent: string; profile: string; dir: string; write?: boolean }) => {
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
    const profiles: InitProfile[] = ["core", "full"];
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
    const { files, notes } = agentInstall(agent, { profile });
    if (!opts.write) {
      out(json({ agent, profile, wrote: false, files, notes }));
      return;
    }
    const written: string[] = [];
    const merged: string[] = [];
    const skipped: string[] = [];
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
    out(json({ agent, profile, wrote: true, written, merged, skipped, notes }));
  });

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
  .option("--force", "Rewrite even when the snapshot is already current")
  .action(async (opts: { url: string; force?: boolean }) => {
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

registerFounderCommands(program, { openDb: db, json, out });

program.parseAsync(process.argv).catch((e) => {
  process.stderr.write(`${e instanceof Error ? e.message : String(e)}\n`);
  process.exit(1);
});
