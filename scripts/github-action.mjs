#!/usr/bin/env node
/**
 * Runner for the official ToolChain GitHub Action (`action.yml`).
 *
 * Audits repository manifests/lockfiles, MCP configs, and AI skill/rule files
 * offline using the compiled CLI bundle, writes a combined SARIF 2.1.0 report
 * + PR-ready Markdown summary, and sets GitHub Actions outputs.
 */
import { spawnSync } from "node:child_process";
import { appendFileSync, existsSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const cliBin = resolve(here, "../apps/catalog-cli/dist/index.cjs");

export function runGitHubAction(opts = {}) {
  const dir = resolve(opts.directory ?? process.env.INPUT_DIRECTORY ?? ".");
  const licensePolicy = opts.licensePolicy ?? process.env.INPUT_LICENSE_POLICY ?? "no-copyleft";
  const vetSkills = (opts.vetSkills ?? process.env.INPUT_VET_SKILLS ?? "true") !== "false";
  const sarifOut = resolve(
    opts.sarifFile ?? process.env.INPUT_SARIF_FILE ?? "toolchain-results.sarif",
  );
  const summaryOut = resolve(opts.summaryFile ?? "toolchain-summary.md");
  const failOnBlock = (opts.failOnBlock ?? process.env.INPUT_FAIL_ON_BLOCK ?? "true") !== "false";

  if (!existsSync(cliBin)) {
    throw new Error(
      `ToolChain CLI bundle not found at ${cliBin}; build @toolchain-run/catalog-cli first.`,
    );
  }

  // 1. Manifest + lockfile audit (SARIF 2.1.0)
  const auditRun = spawnSync(
    process.execPath,
    [cliBin, "audit", dir, "--license-policy", licensePolicy, "--format", "sarif"],
    { encoding: "utf8", maxBuffer: 16 * 1024 * 1024 },
  );

  let sarif = {
    $schema: "https://json.schemastore.org/sarif-2.1.0.json",
    version: "2.1.0",
    runs: [],
  };
  try {
    if (auditRun.stdout?.trim()) {
      sarif = JSON.parse(auditRun.stdout);
    }
  } catch {
    // keep empty valid SARIF scaffold
  }

  // 2. Skill / agent rules audit
  let skillReport = null;
  if (vetSkills) {
    const skillRun = spawnSync(process.execPath, [cliBin, "vet-skill", dir, "--json"], {
      encoding: "utf8",
      maxBuffer: 8 * 1024 * 1024,
    });
    try {
      if (skillRun.stdout?.trim()) {
        skillReport = JSON.parse(skillRun.stdout);
      }
    } catch {
      skillReport = null;
    }
    if (skillReport?.findings?.length) {
      sarif.runs.push({
        tool: {
          driver: {
            name: "toolchain-vet-skill",
            informationUri: "https://toolchain.run",
          },
        },
        results: skillReport.findings.map((f) => ({
          ruleId: `toolchain/skill/${f.code}`,
          level: f.severity === "critical" || f.severity === "high" ? "error" : "warning",
          message: { text: f.detail },
          locations: [
            {
              physicalLocation: {
                artifactLocation: { uri: f.path },
                region: { startLine: f.line ?? 1 },
              },
            },
          ],
        })),
      });
    }
  }

  writeFileSync(sarifOut, `${JSON.stringify(sarif, null, 2)}\n`, "utf8");

  const allResults = sarif.runs.flatMap((r) => r.results ?? []);
  const errors = allResults.filter((r) => r.level === "error");
  const warnings = allResults.filter((r) => r.level === "warning");
  const verdict = errors.length > 0 ? "block" : warnings.length > 0 ? "warn" : "pass";

  const md = [
    `## ToolChain Supply-Chain & AI Firewall — \`${verdict.toUpperCase()}\``,
    "",
    `- **Blocking findings (errors):** ${errors.length}`,
    `- **Warnings:** ${warnings.length}`,
    `- **Skills/rules scanned:** ${skillReport?.file_count ?? 0}`,
    `- **SARIF report:** \`${sarifOut}\``,
    "",
  ];
  if (errors.length > 0) {
    md.push("### Blocking Findings", "");
    for (const e of errors.slice(0, 15)) {
      const uri = e.locations?.[0]?.physicalLocation?.artifactLocation?.uri ?? "";
      md.push(`- **\`${e.ruleId}\`** (${uri}): ${e.message?.text ?? ""}`);
    }
    md.push("");
  }
  writeFileSync(summaryOut, md.join("\n"), "utf8");

  if (process.env.GITHUB_OUTPUT) {
    appendFileSync(
      process.env.GITHUB_OUTPUT,
      `sarif_file=${sarifOut}\nverdict=${verdict}\nsummary_file=${summaryOut}\n`,
    );
  }
  if (process.env.GITHUB_STEP_SUMMARY) {
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${md.join("\n")}\n`);
  }

  return {
    verdict,
    errors: errors.length,
    warnings: warnings.length,
    sarifOut,
    summaryOut,
    failOnBlock,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const res = runGitHubAction();
  process.stdout.write(
    `ToolChain Action verdict=${res.verdict} errors=${res.errors} warnings=${res.warnings}\n`,
  );
  if (res.failOnBlock && res.verdict === "block") {
    process.exit(2);
  }
}
