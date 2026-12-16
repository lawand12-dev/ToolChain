#!/usr/bin/env node
/**
 * Build shared packages in dependency order with `tsc`.
 * Packages are source-first; building produces dist/ for tooling that needs it.
 */
import { execFileSync } from "node:child_process";

const ORDER = [
  "packages/catalog-schema",
  "packages/catalog-core",
  "packages/catalog-store-sqlite",
  "packages/source-adapters",
  "packages/catalog-ui",
  "packages/sdk",
];

for (const dir of ORDER) {
  // skip packages without a build script output requirement; tsc emits dist
  execFileSync("npx", ["tsc", "-p", `${dir}/tsconfig.json`], {
    stdio: "inherit",
    cwd: process.cwd(),
  });
}
console.log(`built ${ORDER.length} packages`);
