#!/usr/bin/env node
/**
 * Generate SLSA v1.0 in-toto provenance attestation (`generated/provenance.intoto.jsonl`)
 * and optional Ed25519 `.sig` files for compiled ToolChain release artifacts.
 */
import { createHash, sign } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { basename, resolve } from "node:path";

const TARGETS = [
  resolve("generated/catalog.sqlite"),
  resolve("generated/firewall.sqlite"),
  resolve("generated/deltas.ndjson"),
];

const subjects = [];
const privKey = process.env.TOOLCHAIN_SIGNING_KEY;

for (const file of TARGETS) {
  if (!existsSync(file)) continue;
  const buf = readFileSync(file);
  const sha256 = createHash("sha256").update(buf).digest("hex");
  subjects.push({ name: basename(file), digest: { sha256 } });
  if (privKey?.includes("PRIVATE KEY")) {
    const sig = sign(null, buf, privKey).toString("base64");
    writeFileSync(`${file}.sig`, `${sig}\n`, "utf8");
  }
}

const statement = {
  _type: "https://in-toto.io/Statement/v1",
  subject: subjects,
  predicateType: "https://slsa.dev/provenance/v1",
  predicate: {
    buildDefinition: {
      buildType: "https://toolchain.run/build-types/release-artifacts/v1",
      externalParameters: {
        commit: process.env.GITHUB_SHA ?? "local",
        ref: process.env.GITHUB_REF ?? "local",
      },
    },
    runDetails: {
      builder: {
        id:
          process.env.GITHUB_WORKFLOW_REF ??
          "https://github.com/toolchain-run/toolchain/local-builder",
      },
      metadata: {
        invocationId: process.env.GITHUB_RUN_ID ?? `local-${Date.now()}`,
        finishedOn: new Date().toISOString(),
      },
    },
  },
};

const outPath = resolve("generated/provenance.intoto.jsonl");
writeFileSync(outPath, `${JSON.stringify(statement)}\n`, "utf8");
process.stdout.write(`Wrote SLSA provenance for ${subjects.length} artifact(s) to ${outPath}\n`);
