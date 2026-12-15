---
schema_version: "2.0.0"
id: "tech:wireit"
record_revision: 2
kind: "runtime_toolchain"
name: "Wireit"
aliases: []
summary: "Google's task runner for npm scripts adding dependency graphs and incremental caching on top of package.json scripts in JavaScript monorepos."
primary_category: "foundations"
subcategory: "monorepo-task-runners"
tags: ["open-source", "monorepo", "caching", "cli-first", "typescript", "javascript"]
maintainer: {"name": "Google", "type": "company", "url": "https://github.com/google/wireit"}
external_ids: {"github_repo": "google/wireit"}
links:
  official_site: null
  documentation: "https://github.com/google/wireit/blob/HEAD/README.md"
  repository: "https://github.com/google/wireit"
  changelog: "https://github.com/google/wireit/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "Apache-2.0", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "Apache-2.0 licensed open-source CLI.", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Configures via package.json `wireit` keys wrapping existing npm scripts; no lockfile replacement."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "0.15.0", "lts": null, "tracked_majors": [{"major": "0", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "Your npm-workspace monorepo needs incremental caching and parallel task graphs without leaving package.json."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need remote caching, polyglot builds, or hermetic sandboxed actions; Turborepo/Nx/Bazel cover those."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Minimal package.json-native adoption versus no remote cache and fingerprint-scope limits of Turbo/Nx."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:turborepo", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Turborepo offers similar task caching plus remote cache; Wireit keeps config inside package.json scripts.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:nx", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Nx adds generators/plugins and richer tooling; Wireit focuses only on npm-script graphs and caching.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:lerna", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both support monorepos; Lerna focuses on versioning and publishing packages while Wireit focuses on caching npm-script task graphs.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": "npm", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Wireit runs your npm scripts; review script commands and cache directories like any build definition in CI."}
evidence:
  - {"id": "ev-001", "claim": "The google/wireit repository LICENSE states Wireit is distributed under the Apache License 2.0.", "source_url": "https://github.com/google/wireit/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Wireit README describes upgrading npm scripts with dependency graphs, parallelism, and incremental fingerprint-based caching.", "source_url": "https://github.com/google/wireit#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 0.15.0 confirmed via Official Wireit GitHub tags page: newest product tag is v0.15.0, above v0.14.13 (the repo publishes tags, no GitHub Release objects). (accessed 2026-12-12).", "source_url": "https://github.com/google/wireit/tags", "source_tier": "tier1_official_primary", "version_scope": "0.15.0", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable Wireit minor was not recorded; check google/wireit releases before pinning the devDependency."
spec:
  role: "task_runner"
  target_languages: ["JavaScript", "TypeScript"]
  install_methods: ["npm"]
  lockfile_formats: ["package-lock.json"]
  supported_specs: ["package.json wireit configuration", "npm workspace scripts"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Wireit

## Overview
Wireit, from Google, upgrades plain npm scripts into a dependency-aware task runner: each script gains `dependencies` (upstream scripts), `files`/`output` globs for fingerprinting, and `command`, and Wireit runs the graph in parallel while skipping unchanged work via local cache/state. Configuration lives entirely in `package.json`, so teams keep their existing scripts and package manager. It deliberately omits remote caching and polyglot/hermetic execution.

## When to use
- Your npm-workspace monorepo needs incremental caching and parallel task graphs without leaving package.json.
- npm-workspace monorepos wanting incremental builds/tests with zero config migration from scripts.

## When to avoid
- You need remote caching, polyglot builds, or hermetic sandboxed actions; Turborepo/Nx/Bazel cover those.
- Large polyglot repos, remote-cache CI fleets, or teams needing Nx-style generators and plugin ecosystems.

## Installation and setup
Add Wireit as a root dev dependency and wrap scripts:
```bash
npm install -D wireit
npx wireit --version
```

## Configuration and usage
Declare a cached build task in `package.json`:
```json
{
  "scripts": { "build": "wireit" },
  "wireit": {
    "build": {
      "command": "tsc -b",
      "dependencies": ["../shared:build"],
      "files": ["src/**/*.ts"],
      "output": ["dist/**"]
    }
  }
}
```

## Limitations and trade-offs
- Cache correctness depends on complete `files`/`output` declarations; under-declaring inputs yields stale skips.
- No remote cache or hermetic sandbox — CI fleets may outgrow it toward Turborepo/Nx.
- Minimal package.json-native adoption versus no remote cache and fingerprint-scope limits of Turbo/Nx.

## Security and trust
- Cache state lives in .wireit directories; keep secrets out of declared outputs and review script commands as build code.
- Pin Wireit version in lockfiles; task-graph semantics change subtly between minors.

## Version notes
- Wireit follows semver minors from its Google stewardship; exact latest stable minor was not recorded (see unknowns).
- Declare `clean` behaviour and outputs explicitly when upgrading; fingerprint rules have tightened across versions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The google/wireit repository LICENSE states Wireit is distributed under the Apache License 2.0. | Wireit distributed under Apache License 2.0 | 2026-12-11 |
| `ev-002` | The Wireit README describes upgrading npm scripts with dependency graphs, parallelism, and incremental fingerprint-based caching. | google/wireit README (npm-script graphs) | 2026-12-11 |

**Unknowns:** The exact latest stable Wireit minor was not recorded; check google/wireit releases before pinning the devDependency.
