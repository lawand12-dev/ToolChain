/**
 * Product-first decision intelligence & org-policy CLI commands:
 * - `catalog audit --founder`
 * - `catalog policy check`
 * - `catalog migrate <from> <to>`
 * - `catalog adr --choose <id>`
 * - `catalog dispute <id> <field> --source <url> --claim <text>`
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import {
  buildEvidenceDispute,
  buildFounderStackAudit,
  detectRepoContext,
  evaluatePolicyCompliance,
  formatFounderAuditMarkdown,
  formatMigrationPlaybookMarkdown,
  generateDecisionAdr,
  planMigration,
} from "@toolchain-run/catalog-core";
import type { AuthorityType, SourceTier } from "@toolchain-run/catalog-schema";
import type { CatalogDb } from "@toolchain-run/catalog-store-sqlite";
import {
  allRecords,
  resolveRedirectId,
  getResource as storeGet,
} from "@toolchain-run/catalog-store-sqlite";
import type { Command } from "commander";
import { collectRepeatable } from "./commands";
import { loadPolicyFile } from "./policy-loader";
import { readRepoContextFiles } from "./repo-files";

export type CliHelpers = {
  openDb: () => CatalogDb;
  json: (value: unknown) => string;
  out: (text: string) => void;
};

function parseStackList(raw?: string): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function collectStackFromRepoAndArgs(
  c: CatalogDb,
  opts: { repo?: string; stack?: string },
): {
  records: ReturnType<typeof allRecords>;
  stackIds: string[];
  installedVersions: Record<string, string>;
} {
  const records = allRecords(c);
  const stackIds = new Set<string>();
  let installedVersions: Record<string, string> = {};

  if (opts.repo) {
    const files = readRepoContextFiles(opts.repo);
    const repoCtx = detectRepoContext(records, files);
    for (const id of repoCtx.existing_ids) stackIds.add(id);
    installedVersions = repoCtx.installed_versions;
  }
  for (const rawId of parseStackList(opts.stack)) {
    stackIds.add(resolveRedirectId(c, rawId).canonicalId);
  }
  return { records, stackIds: [...stackIds], installedVersions };
}

export function registerFounderCommands(program: Command, helpers: CliHelpers): void {
  const { openDb, json, out } = helpers;

  program
    .command("audit")
    .description(
      "Run a CTO/founder stack diagnostic (--founder) over a repo or explicit stack list",
    )
    .option("--founder", "Emit 1-page founder diagnostic (cost curve, 1-way doors, consolidation)")
    .option("--repo <dir>", "Inspect manifests in a repository directory", ".")
    .option("--stack <ids>", "Comma-separated canonical IDs (e.g. tech:nextjs,tech:postgresql)")
    .option("--policy <file>", "Path to toolchain.policy.yaml or .toolchain/policy.json")
    .option("--format <fmt>", "Output format: human | json", "human")
    .action(
      (opts: {
        founder?: boolean;
        repo?: string;
        stack?: string;
        policy?: string;
        format: string;
      }) => {
        const c = openDb();
        const useRepo = opts.stack && opts.repo === "." ? undefined : opts.repo;
        const { records, stackIds, installedVersions } = collectStackFromRepoAndArgs(c, {
          repo: useRepo,
          stack: opts.stack,
        });
        c.db.close();

        const loadedPolicy = loadPolicyFile({ policyPath: opts.policy, dir: opts.repo ?? "." });
        if (loadedPolicy && loadedPolicy.errors.length > 0) {
          process.stderr.write(
            `Policy warnings (${loadedPolicy.path}): ${loadedPolicy.errors.join("; ")}\n`,
          );
        }

        const audit = buildFounderStackAudit(records, stackIds, {
          installedVersions,
          policy: loadedPolicy?.policy,
        });

        if (opts.format === "json") {
          out(json(audit));
        } else {
          out(formatFounderAuditMarkdown(audit));
        }
        if (audit.policy_compliance && !audit.policy_compliance.passed) {
          process.exitCode = 2;
        }
      },
    );

  const policyCmd = program
    .command("policy")
    .description("Validate and enforce executable org stack policy (toolchain.policy.yaml)");

  policyCmd
    .command("check")
    .description("Check a repository or stack list against org policy (exit 0=pass, 2=violation)")
    .option("--policy <file>", "Path to toolchain.policy.yaml or .toolchain/policy.json")
    .option("--repo <dir>", "Inspect manifests in a repository directory", ".")
    .option("--stack <ids>", "Comma-separated canonical IDs to evaluate")
    .option("--format <fmt>", "Output format: json | human", "human")
    .action((opts: { policy?: string; repo?: string; stack?: string; format: string }) => {
      const loaded = loadPolicyFile({ policyPath: opts.policy, dir: opts.repo ?? "." });
      if (!loaded) {
        process.stderr.write(
          "No policy file found (expected toolchain.policy.yaml or .toolchain/policy.json).\n",
        );
        process.exitCode = 1;
        return;
      }
      if (loaded.errors.length > 0) {
        process.stderr.write(`Policy parse errors (${loaded.path}): ${loaded.errors.join("; ")}\n`);
        process.exitCode = 1;
        return;
      }

      const c = openDb();
      const useRepo = opts.stack && opts.repo === "." ? undefined : opts.repo;
      const { records, stackIds } = collectStackFromRepoAndArgs(c, {
        repo: useRepo,
        stack: opts.stack,
      });
      c.db.close();

      const report = evaluatePolicyCompliance(records, stackIds, loaded.policy);
      if (opts.format === "json") {
        out(json({ policy_path: loaded.path, ...report }));
      } else {
        out(
          `Policy check (${loaded.path}): ${report.passed ? "PASS" : "FAIL"} (${report.checked_ids.length} checked, ${report.violations.length} violation(s), ${report.warnings.length} warning(s))`,
        );
        for (const v of report.violations)
          out(`  [ERROR] ${v.resource_id} (${v.rule}): ${v.detail}`);
        for (const w of report.warnings) out(`  [WARN]  ${w.resource_id} (${w.rule}): ${w.detail}`);
      }
      if (!report.passed) process.exitCode = 2;
    });

  program
    .command("migrate")
    .description("Generate a verified escape & migration playbook from one tool to another")
    .argument("<from>", "Current canonical resource ID (e.g. tech:prisma)")
    .argument("<to>", "Target canonical resource ID (e.g. tech:drizzle-orm)")
    .option("--format <fmt>", "Output format: human | json", "human")
    .action((from: string, to: string, opts: { format: string }) => {
      const c = openDb();
      const fromId = resolveRedirectId(c, from).canonicalId;
      const toId = resolveRedirectId(c, to).canonicalId;
      const plan = planMigration(allRecords(c), fromId, toId);
      c.db.close();

      if (!plan) {
        process.stderr.write(`Unable to build migration plan: verify IDs "${from}" and "${to}".\n`);
        process.exitCode = 1;
        return;
      }
      out(opts.format === "json" ? json(plan) : formatMigrationPlaybookMarkdown(plan));
    });

  program
    .command("adr")
    .description("Generate a cited Markdown Decision Receipt (ADR) for a stack choice")
    .requiredOption("--choose <id>", "Chosen canonical resource ID")
    .option("--over <id>", "Rejected alternative ID (repeatable)", collectRepeatable, [])
    .option("--layer <name>", "Architecture layer label")
    .option("--rationale <text>", "Decision rationale")
    .option("--write", "Write the ADR file to disk at its generated docs/adr/... path")
    .option("--format <fmt>", "Output format: human | json", "human")
    .action(
      (opts: {
        choose: string;
        over: string[];
        layer?: string;
        rationale?: string;
        write?: boolean;
        format: string;
      }) => {
        const c = openDb();
        const chosenId = resolveRedirectId(c, opts.choose).canonicalId;
        const rejectedIds = opts.over.map((id) => resolveRedirectId(c, id).canonicalId);
        const adr = generateDecisionAdr(allRecords(c), {
          chosenId,
          rejectedIds,
          layer: opts.layer,
          rationale: opts.rationale,
        });
        c.db.close();

        if (!adr) {
          process.stderr.write(`Resource not found: ${opts.choose}\n`);
          process.exitCode = 1;
          return;
        }
        if (opts.write) {
          mkdirSync(dirname(adr.filename), { recursive: true });
          writeFileSync(adr.filename, adr.markdown, "utf8");
        }
        out(opts.format === "json" ? json({ ...adr, written: Boolean(opts.write) }) : adr.markdown);
      },
    );

  program
    .command("dispute")
    .description(
      "Challenge or update a catalog claim with verified primary evidence (ST-01..ST-07 preflight)",
    )
    .argument("<id>", "Canonical resource ID (e.g. tech:linear)")
    .argument("<field>", "Dotted field path being disputed (e.g. pricing.pricing_traps)")
    .requiredOption("--source <url>", "Primary source HTTPS URL backing the update")
    .requiredOption("--claim <text>", "Concise factual claim (10-260 chars)")
    .option("--tier <tier>", "Source tier", "tier1_official_primary")
    .option(
      "--authority <type>",
      "Authority type: observed|vendor_asserted|audited|contractual",
      "observed",
    )
    .option("--proposed <value>", "Proposed replacement value")
    .option("--resolved", "Mark a previously verified trap or known regret as resolved")
    .option("--format <fmt>", "Output format: human | json", "human")
    .action(
      (
        id: string,
        field: string,
        opts: {
          source: string;
          claim: string;
          tier: string;
          authority: string;
          proposed?: string;
          resolved?: boolean;
          format: string;
        },
      ) => {
        const c = openDb();
        const canonicalId = resolveRedirectId(c, id).canonicalId;
        const rec = storeGet(c, canonicalId);
        c.db.close();

        if (!rec) {
          process.stderr.write(`Resource not found: ${id}\n`);
          process.exitCode = 1;
          return;
        }

        const result = buildEvidenceDispute(rec, {
          field,
          claim: opts.claim,
          source_url: opts.source,
          source_tier: opts.tier as SourceTier,
          authority_type: opts.authority as AuthorityType,
          proposed_value: opts.proposed,
          resolved: opts.resolved,
        });

        out(opts.format === "json" ? json(result) : result.markdown_pr_body);
        if (!result.valid) {
          for (const issue of result.trust_issues) {
            process.stderr.write(`[${issue.rule}] ${issue.detail}\n`);
          }
          process.exitCode = 2;
        }
      },
    );
}
