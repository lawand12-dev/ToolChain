#!/usr/bin/env node
/**
 * Publish the downloadable catalog artifacts as the rolling GitHub Release
 * `catalog-latest` so big files are served from GitHub's free egress instead
 * of metered Vercel bandwidth.
 *
 * Artifacts: catalog.sqlite, catalog.json, catalog-index.json,
 * categories.json, manifest.json, SHA256SUMS (+ .sig when TOOLCHAIN_SIGNING_PRIVATE_KEY is set).
 * Stable URL: https://github.com/lawand12-dev/ToolChain/releases/download/catalog-latest/<file>
 *
 * Re-running replaces the catalog-latest release (assets + tag) wholesale.
 * Flags: --dry-run prints the plan without touching GitHub.
 * Requires: gh CLI authenticated (or GH_TOKEN env in CI).
 */
import { execFileSync } from "node:child_process";
import { createHash, createPrivateKey, sign } from "node:crypto";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const DRY_RUN = process.argv.includes("--dry-run");
const tagIdx = process.argv.indexOf("--tag");
const TAG = tagIdx >= 0 && process.argv[tagIdx + 1] ? process.argv[tagIdx + 1] : "catalog-latest";
const hooksIdx = process.argv.indexOf("--hooks-dir");
const HOOKS_DIR = hooksIdx >= 0 && process.argv[hooksIdx + 1] ? process.argv[hooksIdx + 1] : null;
const OUT = join("site-data", "downloads", "release-latest");
const CUTOFF_DATE = new Date().toISOString().slice(0, 10);

const SOURCES = [
  ["generated/catalog.json", "catalog.json"],
  ["generated/catalog.sqlite", "catalog.sqlite"],
  ["generated/indexes/catalog-index.json", "catalog-index.json"],
  ["site-data/categories.json", "categories.json"],
];
const OPTIONAL_SOURCES = [["generated/firewall.sqlite", "firewall.sqlite"]];

function gh(args) {
  return execFileSync("gh", args, { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] });
}

const missing = SOURCES.filter(([src]) => !existsSync(src)).map(([src]) => src);
if (missing.length > 0) {
  console.error(`Missing build artifacts (run npm run build:catalog first): ${missing.join(", ")}`);
  process.exit(1);
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const copied = [];
for (const [src, dst] of SOURCES) {
  copyFileSync(src, join(OUT, dst));
  copied.push(dst);
}
for (const [src, dst] of OPTIONAL_SOURCES) {
  if (existsSync(src)) {
    copyFileSync(src, join(OUT, dst));
    copied.push(dst);
  }
}
// Ship a gzipped SQLite snapshot (~4x smaller over the wire for `catalog update`).
const gzBytes = gzipSync(readFileSync(join(OUT, "catalog.sqlite")), { level: 9 });
writeFileSync(join(OUT, "catalog.sqlite.gz"), gzBytes);
copied.push("catalog.sqlite.gz");

if (HOOKS_DIR && existsSync(HOOKS_DIR)) {
  for (const name of readdirSync(HOOKS_DIR).sort()) {
    if (!name.startsWith("toolchain-hook")) continue;
    copyFileSync(join(HOOKS_DIR, name), join(OUT, name));
    copied.push(name);
  }
}
const checksums = Object.fromEntries(
  copied.map((file) => [
    file,
    createHash("sha256")
      .update(readFileSync(join(OUT, file)))
      .digest("hex"),
  ]),
);
const records = JSON.parse(readFileSync(SOURCES[0][0], "utf8")).length;
const manifest = {
  version: CUTOFF_DATE,
  records,
  files: copied,
  checksums,
  note: "Rolling catalog snapshot served from GitHub Releases (free egress); site/API stay on Vercel.",
};
writeFileSync(join(OUT, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
copied.push("manifest.json");
const sums = copied
  .filter((f) => f !== "manifest.json")
  .map((file) => `${checksums[file]}  ${file}`)
  .join("\n");
const sumsPath = join(OUT, "SHA256SUMS");
writeFileSync(sumsPath, `${sums}\n`);
// manifest checksum line for verifiers that only read SHA256SUMS
const manifestSum = createHash("sha256")
  .update(readFileSync(join(OUT, "manifest.json")))
  .digest("hex");
writeFileSync(sumsPath, `${sums}\n${manifestSum}  manifest.json\n`);

const signingKeyPem = process.env["TOOLCHAIN_SIGNING_PRIVATE_KEY"];
if (signingKeyPem) {
  const pem =
    signingKeyPem.includes("\\n") && !signingKeyPem.includes("\n")
      ? signingKeyPem.replace(/\\n/g, "\n")
      : signingKeyPem;
  const sig = sign(null, readFileSync(sumsPath), createPrivateKey(pem));
  writeFileSync(join(OUT, "SHA256SUMS.sig"), `${sig.toString("base64")}\n`);
  copied.push("SHA256SUMS.sig");
}
copied.push("SHA256SUMS");

const TITLE = `Catalog snapshot ${CUTOFF_DATE} (${records} records)`;
const NOTES = `Rolling downloadable catalog snapshot: ${records} records, generated ${CUTOFF_DATE}. Assets: ${copied.join(", ")}. Verify with SHA256SUMS.`;

if (DRY_RUN) {
  console.log(`[dry-run] would publish release ${TAG}: "${TITLE}"`);
  console.log(`[dry-run] assets from ${OUT}: ${copied.join(", ")}`);
  process.exit(0);
}

// Replace the rolling release wholesale (delete ignores "not found").
try {
  gh(["release", "delete", TAG, "--yes", "--cleanup-tag"]);
  console.log(`Deleted previous ${TAG} release`);
} catch {
  console.log(`No previous ${TAG} release to delete`);
}
gh([
  "release",
  "create",
  TAG,
  ...copied.map((f) => join(OUT, f)),
  "--title",
  TITLE,
  "--notes",
  NOTES,
]);
console.log(
  `Published ${TAG}: https://github.com/lawand12-dev/ToolChain/releases/download/${TAG}/catalog.sqlite`,
);
