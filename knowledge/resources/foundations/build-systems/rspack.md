---
schema_version: "2.0.0"
id: "tech:rspack"
record_revision: 2
kind: "runtime_toolchain"
name: "Rspack"
aliases: []
summary: "High-performance Rust bundler for the web offering strong compatibility with the webpack ecosystem and a modernized webpack API."
primary_category: "foundations"
subcategory: "build-systems"
tags: ["open-source", "bundler", "javascript", "typescript", "rust", "performance", "cli-first"]
maintainer: {"name": "Rspack Core Team", "type": "community", "url": "https://rspack.rs"}
external_ids:
  github_repo: "web-infra-dev/rspack"
  npm_package: "@rspack/core"
links:
  official_site: "https://rspack.rs"
  documentation: "https://github.com/web-infra-dev/rspack/blob/HEAD/README.md"
  repository: "https://github.com/web-infra-dev/rspack"
  changelog: "https://github.com/web-infra-dev/rspack/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source bundler.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Drop-in-oriented migration path for webpack projects; written in Rust."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "2.3.7", "lts": null, "tracked_majors": [{major: "0", status: "unknown", released_at: "2023-03-10"}, {major: "1", status: "unknown", released_at: "2024-08-28"}, {major: "2", status: "current", released_at: "2026-04-22"}]}
fit:
  use_when:
    - statement: "You have a webpack-based web build that is too slow and want Rust-speed bundling while keeping webpack loaders, plugins, and config semantics."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You are starting greenfield in Vite/Rolldown-land, or your webpack plugins depend on internals Rspack does not yet replicate."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Webpack compatibility at Rust speed versus incomplete parity for obscure webpack internals and a younger ecosystem."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:webpack", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Official Rspack material positions it as a fast Rust-based bundler with a modernized, webpack-compatible API.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:rollup", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both bundle JavaScript for the web; Rspack is a fast Rust-based bundler with webpack compatibility.", "status": "conditional", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:esbuild", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both are fast bundlers for JavaScript; Rspack is Rust-based with a webpack-compatible API.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": "npm", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Audit npm dependencies and webpack loaders/plugins; Rspack executes build-time code with developer privileges."}
evidence:
  - {"id": "ev-001", "claim": "The web-infra-dev/rspack repository LICENSE states Rspack is distributed under the MIT License.", "source_url": "https://github.com/web-infra-dev/rspack/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The official Rspack site describes Rspack as a fast Rust-based bundler for the web with a modernized webpack API and strong webpack compatibility.", "source_url": "https://rspack.rs/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.3.7 confirmed via npm registry dist-tag latest for @rspack/core = 2.3.7 (GitHub v2.3.7 agrees). (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/%40rspack%2Fcore/latest", "source_tier": "tier1_official_primary", "version_scope": "2.3.7", "observed_at": "2026-12-12"}
  - id: "ev-004"
    claim: "Official web-infra-dev/rspack releases page publishes the Rspack release history used for tracked majors."
    source_url: "https://github.com/web-infra-dev/rspack/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The exact latest stable Rspack minor release was not recorded; check rspack.rs or GitHub releases before pinning."
spec:
  role: "bundler"
  target_languages: ["JavaScript", "TypeScript"]
  install_methods: ["npm"]
  supported_specs: ["webpack-compatible API", "ES modules"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Rspack

## Overview
Rspack is a high-performance JavaScript bundler written in Rust that aims for strong compatibility with the webpack ecosystem, including its loaders, plugins, and configuration model. It targets teams whose webpack builds have become the bottleneck and who cannot afford a framework migration. Incremental and parallel compilation are core selling points.

## When to use
- You have a webpack-based web build that is too slow and want Rust-speed bundling while keeping webpack loaders, plugins, and config semantics.
- Legacy webpack applications needing a faster build without rewriting tooling or plugins.

## When to avoid
- You are starting greenfield in Vite/Rolldown-land, or your webpack plugins depend on internals Rspack does not yet replicate.
- New Vite-based projects, where Rolldown/Vite already covers the build with a smaller compatibility burden.

## Installation and setup
Install Rspack's CLI and core packages:
```bash
npm install -D @rspack/cli @rspack/core
npx rspack --version
```

## Configuration and usage
A minimal `rspack.config.js`:
```javascript
export default {
  mode: "production",
  entry: { main: "./src/index.js" }
};
```

## Limitations and trade-offs
- Some webpack plugin internals and loader edge cases are not perfectly replicated; verify critical plugins.
- Strong webpack coupling means less freedom than native Rust bundlers like Rolldown for new architectures.
- Webpack compatibility at Rust speed versus incomplete parity for obscure webpack internals and a younger ecosystem.

## Security and trust
- Loaders and plugins execute arbitrary local code at build time; vet them like any npm dependency.
- Pin versions in the lockfile and run `npm audit`; keep `@rspack/*` packages patched.

## Version notes
- Rspack follows semver on npm; exact latest stable minor was not recorded (see unknowns).
- Use Rspack's webpack-migration guides when upgrading config between majors; plugin APIs evolve.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The web-infra-dev/rspack repository LICENSE states Rspack is distributed under the MIT License. | github.com/web-infra-dev/rspack/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | The official Rspack site describes Rspack as a fast Rust-based bundler for the web with a modernized webpack API and strong webpack compatibility. | rspack.rs/ | 2026-12-11 |

**Unknowns:** The exact latest stable Rspack minor release was not recorded; check rspack.rs or GitHub releases before pinning.
