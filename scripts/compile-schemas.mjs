#!/usr/bin/env node
/**
 * Compile the catalog resource schema with Ajv (programmatic replacement
 * for the removed ajv-cli devDependency). Exits 1 on any schema error.
 */
import { readFileSync } from "node:fs";
import Ajv2020 from "ajv/dist/2020.js";

const files = process.argv.slice(2);
const targets =
  files.length > 0
    ? files
    : [
        "packages/catalog-schema/resource.schema.json",
        "knowledge/schemas/resource.base.schema.json",
      ];

const ajv = new Ajv2020({ strict: true });
let failed = false;
for (const file of targets) {
  const schema = JSON.parse(readFileSync(file, "utf8"));
  try {
    ajv.compile(schema);
    process.stdout.write(`schema OK ${file}\n`);
  } catch (error) {
    failed = true;
    process.stderr.write(
      `schema INVALID ${file}: ${error instanceof Error ? error.message : String(error)}\n`,
    );
  }
}
process.exit(failed ? 1 : 0);
