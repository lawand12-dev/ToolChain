#!/usr/bin/env node
/**
 * secret-scan.js — scan tracked text files for hardcoded secrets. Fails CI on match.
 * No external service. Conservative patterns.
 */
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");

const files = execFileSync("git", ["ls-files"], { encoding: "utf8" })
  .split("\n")
  .filter(Boolean)
  .filter(
    (f) =>
      /\.(js|ts|tsx|jsx|json|md|mdx|yml|yaml|sh|env|example|txt|sql)$/i.test(f) ||
      f.includes(".env"),
  )
  .filter(
    (f) =>
      !f.includes("node_modules/") &&
      !f.includes("package-lock.json") &&
      !f.startsWith("generated/"),
  );

const patterns = [
  { name: "private key", re: /-----BEGIN (?:RSA |EC |OPENSSH |PGP )?PRIVATE KEY-----/ },
  { name: "AWS access key", re: /AKIA[0-9A-Z]{16}/ },
  { name: "GitHub token", re: /gh[pousr]_[A-Za-z0-9]{20,}/ },
  { name: "OpenAI key", re: /sk-[A-Za-z0-9]{20,}/ },
  {
    name: "generic secret assignment",
    re: /(?:api[_-]?key|secret|password|token|access[_-]?key)\s*[:=]\s*['"][A-Za-z0-9+/_\-=]{12,}['"]/i,
  },
];

// allowlist: obvious placeholders + docs describing secrets + schema field names
const allow =
  /(example|placeholder|your[_-]?|xxx|redacted|<.*>|REPLACE_ME|not-?a-?secret|process\.env|os\.environ|ENV\.|\$\{|env var|no hardcoded|use env|secret manager|api[_-]?key.*name|environment variable)/i;

let found = 0;
for (const f of files) {
  let content;
  try {
    content = fs.readFileSync(f, "utf8");
  } catch {
    continue;
  }
  const lines = content.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? "";
    if (allow.test(line)) continue;
    for (const p of patterns) {
      if (p.re.test(line)) {
        console.error(`Possible ${p.name} in ${f}:${i + 1}`);
        found++;
      }
    }
  }
}

if (found > 0) {
  console.error(`\n✗ ${found} potential secret(s) found.`);
  process.exit(1);
}
console.log(`✓ no hardcoded secrets found in ${files.length} tracked files`);
