#!/usr/bin/env node
/**
 * build-downloads.js — versioned public downloads.
 * Copies generated catalog + sqlite + site-data into site-data/downloads/<version>/.
 */
const fs = require("node:fs");
const path = require("node:path");
const { gzipSync } = require("node:zlib");

const version = process.argv[2] || new Date().toISOString().slice(0, 10);
const OUT = path.join("site-data", "downloads", version);

const sources = [
  { from: "generated/catalog.json", to: "catalog.json" },
  { from: "generated/catalog.sqlite", to: "catalog.sqlite" },
  { from: "generated/firewall.sqlite", to: "firewall.sqlite" },
  { from: "site-data/categories.json", to: "categories.json" },
];

fs.mkdirSync(OUT, { recursive: true });

const copied = [];
for (const s of sources) {
  if (fs.existsSync(s.from)) {
    fs.copyFileSync(s.from, path.join(OUT, s.to));
    copied.push(s.to);
  }
}
if (copied.includes("catalog.sqlite")) {
  const gz = gzipSync(fs.readFileSync(path.join(OUT, "catalog.sqlite")), { level: 9 });
  fs.writeFileSync(path.join(OUT, "catalog.sqlite.gz"), gz);
  copied.push("catalog.sqlite.gz");
}

const { createHash, createPrivateKey, sign } = require("node:crypto");
const checksums = Object.fromEntries(
  copied.map((file) => [
    file,
    createHash("sha256")
      .update(fs.readFileSync(path.join(OUT, file)))
      .digest("hex"),
  ]),
);
const manifest = { version, files: copied, checksums, total_note: "See catalog.json for records." };
fs.writeFileSync(path.join(OUT, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
const sumsPath = path.join(OUT, "SHA256SUMS");
fs.writeFileSync(sumsPath, `${copied.map((file) => `${checksums[file]}  ${file}`).join("\n")}\n`);

const signingKeyPem = process.env["TOOLCHAIN_SIGNING_PRIVATE_KEY"];
if (signingKeyPem) {
  const pem =
    signingKeyPem.includes("\\n") && !signingKeyPem.includes("\n")
      ? signingKeyPem.replace(/\\n/g, "\n")
      : signingKeyPem;
  const sig = sign(null, fs.readFileSync(sumsPath), createPrivateKey(pem));
  fs.writeFileSync(path.join(OUT, "SHA256SUMS.sig"), `${sig.toString("base64")}\n`);
  console.log(`Signed ${sumsPath} -> SHA256SUMS.sig (Ed25519)`);
}

console.log(`Wrote ${OUT}: ${copied.join(", ")} + manifest.json + SHA256SUMS`);
