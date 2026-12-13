---
schema_version: "2.0.0"
id: "tech:rolldown"
record_revision: 1
kind: "runtime_toolchain"
name: "Rolldown"
aliases: []
summary: "Rust-based JavaScript bundler with a Rollup-compatible API, designed as Vite's underlying bundler and usable standalone."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source", "bundler", "javascript", "typescript", "rust", "vite", "performance", "cli-first"]
maintainer: {"name": "Rolldown Contributors", "type": "community", "url": "https://rolldown.rs"}
external_ids:
  github_repo: "rolldown/rolldown"
  npm_package: "rolldown"
links:
  official_site: "https://rolldown.rs"
  documentation: "https://rolldown.rs/guide/getting-started"
  repository: "https://github.com/rolldown/rolldown"
  changelog: "https://github.com/rolldown/rolldown/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source bundler.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Primarily Vite's underlying bundler; also a standalone Rollup/esbuild alternative."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-11", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "1.5.0", "lts": null, "tracked_majors": [{major: "0", status: "unknown", released_at: "2024-04-01"}, {major: "1", status: "current", released_at: "2026-05-07"}]}
fit:
  use_when:
    - statement: "You bundle JS/TS libraries or apps and want Rollup-compatible plugins with Rust-level speed, especially inside Vite-based builds."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You must use webpack-specific loaders/plugins with no Rollup equivalent, or you need a long-established stable tool without churn."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Rollup-compatible speed in Rust versus a younger ecosystem whose edge-case plugin parity is still being completed."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:vite", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Rolldown is designed to serve as the underlying bundler inside Vite, per official Rolldown docs.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:rollup", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Rolldown offers a Rollup-compatible API as a faster Rust-based replacement for Rollup bundling.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:esbuild", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Rolldown targets the esbuild role in Vite with better chunking control, per official docs.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": "npm", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Audit npm dependencies and plugin code; Rolldown executes local build plugins with developer privileges."}
evidence:
  - {"id": "ev-001", "claim": "The rolldown/rolldown repository LICENSE states Rolldown is distributed under the MIT License.", "source_url": "https://github.com/rolldown/rolldown/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Rolldown introduction says it is primarily designed as Vite's underlying bundler, replacing esbuild/Rollup there, and is also usable standalone.", "source_url": "https://rolldown.rs/guide/introduction", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 1.5.0 confirmed via npm registry dist-tag latest for rolldown = 1.5.0 (GitHub v1.5.0 agrees). (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/rolldown/latest", "source_tier": "tier1_official_primary", "version_scope": "1.5.0", "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:rolldown: versions.tracked_majors (source: https://github.com/rolldown/rolldown/releases).'
    source_url: https://github.com/rolldown/rolldown/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "The exact latest stable Rolldown minor release was not recorded; check rolldown.rs/guide or GitHub releases before pinning."
spec:
  role: "bundler"
  target_languages: ["JavaScript", "TypeScript"]
  install_methods: ["npm"]
  supported_specs: ["Rollup-compatible plugin API", "ES modules"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Rolldown

## Overview
Rolldown is a Rust-based bundler for JavaScript and TypeScript built around the Rollup API and plugin ecosystem. Its stated primary mission is to be the single underlying bundler inside Vite, replacing the esbuild-plus-Rollup combination, while remaining a fully capable standalone bundler. Native Rust execution gives build speeds comparable to esbuild with Rollup-style chunking control.

## When to use
- You bundle JS/TS libraries or apps and want Rollup-compatible plugins with Rust-level speed, especially inside Vite-based builds.
- Vite-based applications, JS/TS library bundling, and teams migrating from Rollup for build speed.

## When to avoid
- You must use webpack-specific loaders/plugins with no Rollup equivalent, or you need a long-established stable tool without churn.
- Webpack-centric pipelines whose loaders/plugins have no Rollup-compatible equivalent (see Rspack for that migration path).

## Installation and setup
Install Rolldown as a dev dependency with npm:
```bash
npm install -D rolldown
npx rolldown --version
```

## Configuration and usage
Bundle an entry point with the JS API (top-level await in an `.mjs` script):
```javascript
import { rolldown } from "rolldown";

const bundle = await rolldown({ input: "src/main.js" });
await bundle.write({ dir: "dist" });
```

## Limitations and trade-offs
- Plugin parity with Rollup/esbuild is broad but edge cases still surface; test custom plugins during migration.
- As a younger project, its own minor releases can change APIs faster than Rollup's did.
- Rollup-compatible speed in Rust versus a younger ecosystem whose edge-case plugin parity is still being completed.

## Security and trust
- Build plugins and npm installs run with local privileges; audit new plugins before adding them.
- Pin Rolldown and plugin versions in the lockfile and run `npm audit` in CI.

## Version notes
- Rolldown follows semver on npm; exact latest stable minor was not recorded (see unknowns).
- Read the changelog between minors when migrating Rollup configs, especially around plugin hooks.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The rolldown/rolldown repository LICENSE states Rolldown is distributed under the MIT License. | github.com/rolldown/rolldown/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Rolldown introduction says it is primarily designed as Vite's underlying bundler, replacing esbuild/Rollup there, and is also usable standalone. | rolldown.rs/guide/introduction | 2026-12-11 |

**Unknowns:** The exact latest stable Rolldown minor release was not recorded; check rolldown.rs/guide or GitHub releases before pinning.
