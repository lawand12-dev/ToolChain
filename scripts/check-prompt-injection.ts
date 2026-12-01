#!/usr/bin/env node
/**
 * Static prompt-injection & invisible Unicode scanner for canonical knowledge files.
 * Blocks suspicious directive patterns and hidden control characters before build/merge.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const INVISIBLE_RE = /[\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/u;
const INJECTION_PATTERNS: { name: string; regex: RegExp }[] = [
  { name: "ignore-instructions", regex: /ignore\s+(all\s+)?previous\s+instructions/i },
  { name: "system-prompt-override", regex: /you\s+are\s+now\s+(in\s+)?developer\s+mode/i },
  {
    name: "hidden-html-directive",
    regex: /<!--[\s\S]*?(ignore|override|execute|exfiltrate|system\s+prompt)[\s\S]*?-->/i,
  },
];

export function scanContentForInjection(content: string): string[] {
  const hits: string[] = [];
  if (INVISIBLE_RE.test(content)) hits.push("contains invisible/bidi Unicode control characters");
  for (const p of INJECTION_PATTERNS) {
    if (p.regex.test(content)) hits.push(`matched pattern "${p.name}"`);
  }
  return hits;
}

function walkMd(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, e.name);
    if (e.isDirectory()) out.push(...walkMd(full));
    else if (e.isFile() && (e.name.endsWith(".md") || e.name.endsWith(".yaml"))) out.push(full);
  }
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const files = walkMd("knowledge");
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
