#!/usr/bin/env node
/**
 * Source trustworthiness gate (rules ST-01 through ST-07).
 *
 * Usage:
 *   npm run check:trust                 Report violations across generated/catalog.json (exit 0)
 *   npm run check:trust -- --strict     Fail exit 1 on any ST-01..ST-07 error across catalog
 *   npm run check:trust -- --diff       Gate ONLY changed/untracked knowledge/resources/*.md (exit 1 on error)
 *   npm run check:trust -- --json path  Write full machine-readable report to JSON
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import type { CatalogRecord, EvidenceTrustIssue } from "@toolchain-run/catalog-schema";
import { auditEvidenceTrust, collectRecordDomains } from "@toolchain-run/catalog-schema";
import yaml from "js-yaml";

function loadCatalogRecords(catalogPath = "generated/catalog.json"): CatalogRecord[] {
  if (!existsSync(catalogPath)) return [];
  return JSON.parse(readFileSync(catalogPath, "utf8")) as CatalogRecord[];
}

function parseMarkdownRecord(filePath: string): CatalogRecord | null {
  if (!existsSync(filePath)) return null;
  const content = readFileSync(filePath, "utf8");
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const parsed = yaml.load(match[1] ?? "");
  if (typeof parsed !== "object" || parsed === null) return null;
  return parsed as CatalogRecord;
}

function loadDiffRecords(baseRef?: string | null): CatalogRecord[] {
  const paths = new Set<string>();
  const resolvedBase =
    baseRef?.trim() ||
    (process.env["GITHUB_BASE_REF"] ? `origin/${process.env["GITHUB_BASE_REF"]}` : null);
  const diffRange = resolvedBase ? `${resolvedBase}...HEAD` : "HEAD";
  const changed = execFileSync(
    "git",
    ["diff", "--name-only", "--diff-filter=ACMR", diffRange, "--", "knowledge/resources/"],
    { encoding: "utf8" },
  );
  for (const line of changed.split("\n")) {
    const trimmed = line.trim();
    if (trimmed.endsWith(".md")) paths.add(trimmed);
  }
  const untracked = execFileSync(
    "git",
    ["ls-files", "--others", "--exclude-standard", "--", "knowledge/resources/"],
    { encoding: "utf8" },
  );
  for (const line of untracked.split("\n")) {
    const trimmed = line.trim();
    if (trimmed.endsWith(".md")) paths.add(trimmed);
  }
  const records: CatalogRecord[] = [];
  for (const filePath of [...paths].sort()) {
    const rec = parseMarkdownRecord(filePath);
    if (rec) records.push(rec);
  }
  return records;
}

function parseArgs(argv: string[]): {
  diffMode: boolean;
  strict: boolean;
  baseRef: string | null;
  jsonPath: string | null;
} {
  let diffMode = false;
  let strict = false;
  let baseRef: string | null = null;
  let jsonPath: string | null = null;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i] ?? "";
    if (arg === "--diff") diffMode = true;
    else if (arg === "--strict") strict = true;
    else if (arg === "--base") {
      baseRef = argv[i + 1] ?? null;
      i += 1;
    } else if (arg.startsWith("--base=")) {
      baseRef = arg.slice("--base=".length) || null;
    } else if (arg === "--json") {
      jsonPath = argv[i + 1] ?? null;
      i += 1;
    } else if (arg.startsWith("--json=")) {
      jsonPath = arg.slice("--json=".length) || null;
    }
  }
  return { diffMode, strict: strict || diffMode, baseRef, jsonPath };
}

function main(): void {
  const { diffMode, strict, baseRef, jsonPath } = parseArgs(process.argv.slice(2));
  const fullCatalog = loadCatalogRecords();
  const targetDomainsById = new Map<string, Set<string>>();
  for (const rec of fullCatalog) {
    if (rec.id) targetDomainsById.set(rec.id, collectRecordDomains(rec));
  }

  const records = diffMode ? loadDiffRecords(baseRef) : fullCatalog;
  if (diffMode && records.length === 0) {
    process.stdout.write("source-trust: 0 changed resource files in diff\n");
    return;
  }

  for (const rec of records) {
    if (rec.id) targetDomainsById.set(rec.id, collectRecordDomains(rec));
  }

  const issues: EvidenceTrustIssue[] = [];
  for (const rec of records) {
    issues.push(...auditEvidenceTrust(rec, { targetDomainsById }));
  }

  const errors = issues.filter((i) => i.severity === "error");
  const warnings = issues.filter((i) => i.severity === "warning");
  const byRule = new Map<string, number>();
  for (const issue of issues) {
    byRule.set(issue.rule, (byRule.get(issue.rule) ?? 0) + 1);
  }

  if (jsonPath) {
    writeFileSync(
      jsonPath,
      `${JSON.stringify(
        {
          mode: diffMode ? "diff" : "catalog",
          records_checked: records.length,
          errors: errors.length,
          warnings: warnings.length,
          by_rule: Object.fromEntries([...byRule.entries()].sort()),
          issues,
        },
        null,
        2,
      )}\n`,
    );
  }

  process.stdout.write(
    `source-trust (${diffMode ? "diff" : "catalog"}): records=${records.length} errors=${errors.length} warnings=${warnings.length}\n`,
  );
  for (const [rule, count] of [...byRule.entries()].sort()) {
    process.stdout.write(`  ${rule.padEnd(36)} ${count}\n`);
  }
  for (const issue of errors.slice(0, 15)) {
    process.stdout.write(
      `  ERROR [${issue.rule}] ${issue.resource_id}${issue.evidence_id ? ` (${issue.evidence_id})` : ""}: ${issue.detail}\n`,
    );
  }
  if (errors.length > 15) {
    process.stdout.write(`  ... ${errors.length - 15} more errors\n`);
  }

  if (strict && errors.length > 0) {
    process.exitCode = 1;
  }
}

main();
