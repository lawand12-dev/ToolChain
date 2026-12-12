#!/usr/bin/env node
/**
 * Static prompt-injection & invisible Unicode scanner for canonical knowledge,
 * Agent Skills, AGENTS.md, and staging files.
 * Blocks suspicious directive patterns and hidden control/Tag characters before build/merge.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { scanContentForInjection } from "@toolchain-run/catalog-schema/security";

export { scanContentForInjection };

const SCAN_EXTS = [".md", ".yaml", ".yml", ".json"];
const DEFAULT_TARGETS = ["knowledge", "skills", "AGENTS.md", "staging"];

function walkTargets(targets: string[]): string[] {
  const out: string[] = [];
  for (const target of targets) {
    if (!existsSync(target)) continue;
    const st = statSync(target);
    if (st.isFile()) {
      out.push(target);
      continue;
    }
    if (!st.isDirectory()) continue;
    for (const e of readdirSync(target, { withFileTypes: true })) {
      const full = join(target, e.name);
      if (e.isDirectory()) out.push(...walkTargets([full]));
      else if (e.isFile() && SCAN_EXTS.some((ext) => e.name.endsWith(ext))) out.push(full);
    }
  }
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const targets = process.argv.slice(2);
  const files = walkTargets(targets.length > 0 ? targets : DEFAULT_TARGETS);
  const problems: string[] = [];
  for (const f of files) {
    const hits = scanContentForInjection(readFileSync(f, "utf8"));
    for (const h of hits) problems.push(`${f}: ${h}`);
  }
  if (problems.length > 0) {
    for (const p of problems) process.stderr.write(`INJECTION CHECK FAILED: ${p}\n`);
    process.exit(1);
  }
  process.stdout.write(`Prompt-injection static scan OK (${files.length} files checked)\n`);
}
