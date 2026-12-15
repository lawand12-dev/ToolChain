---
schema_version: "2.0.0"
id: "tech:lage"
record_revision: 2
kind: "runtime_toolchain"
name: "Lage"
aliases: []
summary: "Microsoft's monorepo task runner running npm/pnpm workspace scripts in dependency order with local caching and affected-package filtering."
primary_category: "foundations"
subcategory: "monorepo-task-runners"
tags: ["open-source", "monorepo", "caching", "cli-first", "typescript", "javascript"]
maintainer: {"name": "Microsoft", "type": "company", "url": "https://github.com/microsoft/lage"}
external_ids: {"github_repo": "microsoft/lage"}
links:
  official_site: null
  documentation: "https://github.com/microsoft/lage/blob/HEAD/README.md"
  repository: "https://github.com/microsoft/lage"
  changelog: "https://github.com/microsoft/lage/releases"
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT licensed open-source software (Lage).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Originated in Microsoft's Office monorepo tooling; config targets pipeline tasks over existing package scripts (v2 JSON config)."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "2.17.1", "lts": null, "tracked_majors": [{"major": "2", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "Your JS monorepo runs ordered build/test pipelines across workspaces and benefits from affected-only caching runs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need remote caching, daemon/watch modes, or generator ecosystems; Turborepo/Nx provide those layers."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Simple pipeline model and affected filtering versus a smaller ecosystem and less cache/remote tooling than Turbo/Nx."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:turborepo", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Turborepo offers content-hashed caching plus remote cache; Lage offers pipeline runs and affected filtering with simpler config.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:lerna", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Lerna focuses on versioning/publishing monorepo packages; Lage focuses on running task pipelines across them.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:nx", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Both orchestrate monorepo tasks with caching; Nx adds generators and plugins while Lage focuses on workspace task pipelines.", "status": "conditional", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": "npm", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Lage executes package scripts in dependency order; review pipeline commands and cache outputs like other build definitions."}
evidence:
  - {"id": "ev-001", "claim": "The microsoft/lage repository LICENSE states Lage is distributed under the MIT License.", "source_url": "https://github.com/microsoft/lage/blob/main/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "The Lage README describes running task pipelines across npm/pnpm workspaces with caching and affected-only execution.", "source_url": "https://github.com/microsoft/lage#readme", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 2.17.1 confirmed via npm registry lage latest = 2.17.1 (microsoft/lage packaging channel). (accessed 2026-12-12).", "source_url": "https://www.npmjs.com/package/lage", "source_tier": "tier1_official_primary", "version_scope": "2.17.1", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable Lage minor was not recorded; check microsoft/lage releases before pinning the devDependency."
spec:
  role: "task_runner"
  target_languages: ["JavaScript", "TypeScript"]
  install_methods: ["npm", "pnpm"]
  lockfile_formats: ["package-lock.json", "pnpm-lock.yaml"]
  supported_specs: ["Lage pipeline configuration (lage.config / package.json)", "npm/pnpm workspaces"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Lage

## Overview
Lage is Microsoft's monorepo task runner for JavaScript/TypeScript workspaces: it reads workspace package scripts, builds a dependency pipeline (build → test → lint), executes tasks in topological order with concurrency, caches unchanged results, and can scope runs to packages affected by a git diff. It originated in large internal monorepos and presents a simpler pipeline model than Nx, without a remote cache. Existing npm scripts remain the tasks being orchestrated.

## When to use
- Your JS monorepo runs ordered build/test pipelines across workspaces and benefits from affected-only caching runs.
- Enterprise JS monorepos needing ordered pipelines and `--affected`-style scoped CI runs on npm/pnpm workspaces.

## When to avoid
- You need remote caching, daemon/watch modes, or generator ecosystems; Turborepo/Nx provide those layers.
- Repos needing remote build caches, watch/daemon optimization, or plugin/generator ecosystems (Turbo/Nx).

## Installation and setup
Add Lage as a dev dependency in the workspace root:
```bash
npm install -D lage
npx lage --version
```

## Configuration and usage
Run a pipeline across workspace packages (tasks are your package scripts):
```bash
npx lage build test
npx lage test --affected
```

## Limitations and trade-offs
- Local-only caching means CI fleets re-run more work than remote-cache runners (Turborepo) would.
- Ecosystem, docs, and integrations are smaller than Turbo/Nx; advanced caching semantics are less documented.
- Simple pipeline model and affected filtering versus a smaller ecosystem and less cache/remote tooling than Turbo/Nx.

## Security and trust
- Treat pipeline definitions and cached outputs as build artifacts; keep env secrets out of outputs shared in CI caches.
- Pin Lage and package-manager versions together; workspace detection differs subtly between npm/pnpm majors.

## Version notes
- Lage follows semver (v2 config era); exact latest stable minor was not recorded (see unknowns).
- When upgrading majors, re-check pipeline config format and affected-detection (git base) behaviour in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The microsoft/lage repository LICENSE states Lage is distributed under the MIT License. | Lage distributed under MIT License | 2026-12-11 |
| `ev-002` | The Lage README describes running task pipelines across npm/pnpm workspaces with caching and affected-only execution. | microsoft/lage README (pipeline runner) | 2026-12-11 |

**Unknowns:** The exact latest stable Lage minor was not recorded; check microsoft/lage releases before pinning the devDependency.
