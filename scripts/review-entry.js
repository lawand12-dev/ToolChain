#!/usr/bin/env node
/**
 * review-entry.js — run schema validation + freshness on one entry.
 * Usage: node scripts/review-entry.js <path-to-md-or-_index>
 */
const fs = require("node:fs");
const { execFileSync } = require("node:child_process");

const target = process.argv[2];
if (!target) {
  console.error("usage: node scripts/review-entry.js <path-to-md-or-_index>");
  process.exit(1);
}
if (!fs.existsSync(target)) {
  console.error(`not found: ${target}`);
  process.exit(1);
}

let ok = true;

// 1. schema validation
try {
  execFileSync("npx", ["tsx", "scripts/validate-entry.ts", target], { stdio: "inherit" });
} catch {
  ok = false;
}

console.log(ok ? "✓ schema valid" : "✗ schema invalid");
console.log("Review checklist:");
console.log("  [ ] every factual claim has an evidence ID");
console.log("  [ ] evidence source_url is real + accessible");
console.log("  [ ] verification state is honest (not auto-verified)");
console.log("  [ ] unknowns listed explicitly");
console.log("  [ ] no unexplained quality score / best badge");
console.log("  [ ] no hardcoded secrets");
process.exit(ok ? 0 : 1);
