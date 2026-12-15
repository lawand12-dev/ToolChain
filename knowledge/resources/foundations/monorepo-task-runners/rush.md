---
schema_version: "2.0.0"
id: "tech:rush"
record_revision: 2
kind: "runtime_toolchain"
name: "Rush"
aliases: []
summary: "Scalable monorepo manager for JavaScript and TypeScript building, versioning, and publishing many packages with Rush commands and change files."
primary_category: "foundations"
subcategory: "monorepo-task-runners"
tags: ["open-source", "monorepo", "typescript", "javascript", "cli-first", "package-manager"]
maintainer: {"name": "Microsoft Rush Stack Team", "type": "company", "url": "https://www.microsoft.com"}
external_ids: {"github_repo": "microsoft/rushstack"}
links:
  official_site: "https://rushjs.io"
  documentation: "https://rushjs.io/pages/commands/"
  repository: "https://github.com/microsoft/rushstack"
  changelog: null
  pricing: null
  security_advisories: null
license: {"spdx": "MIT", "status": "verified", "evidence_ids": ["ev-001"]}
pricing: {"model": "open_source_free", "summary": "MIT-licensed open-source tool (rushstack).", "status": "verified", "evidence_ids": ["ev-001"]}
platforms: ["linux", "macos", "windows", "cross-platform"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Manages pnpm under the hood with common/config/rush; `rush change` drives versioning/publishing."
verification: {"status": "partially_verified", "last_verified_at": "2026-12-15", "review_interval_days": 180}
versions: {"scheme": "semver", "latest_stable": "5.182.1", "lts": null, "tracked_majors": [{"major": "5", "status": "current", "released_at": null}]}
fit:
  use_when:
    - statement: "You operate a large JS/TS monorepo with many publishable packages and want enforced workflows for install, build, change files, and releases."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You have a small workspace where pnpm/Turborepo/Nx suffice without Rush's opinionated repo layout and release machinery."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Enterprise-scale monorepo governance versus heavier setup and Rush-specific layout/conventions to learn."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:pnpm", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Rush uses pnpm as its underlying installer, managing pnpm-lock.yaml and the common workspace store.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:turborepo", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Turborepo caches and schedules workspace tasks; Rush additionally governs layout, versioning, and publishing.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:nx", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Nx offers a pluggable monorepo task/cache system; Rush offers a stricter, opinionated repo and release workflow.", "status": "verified", "evidence_ids": ["ev-002"]}
  - {"target_id": "tech:typescript", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Rush projects are typically TypeScript packages built and versioned through Rush commands.", "status": "verified", "evidence_ids": ["ev-002"]}
security: {"execution_model": "local_code", "osv_ecosystem": "npm", "openssf_scorecard": null, "permissions_required": ["filesystem_read_write", "network_outbound"], "trust_notes": "Rush installs lifecycle scripts via pnpm and runs project commands; review rush.json command lines and audit new dependencies."}
evidence:
  - {"id": "ev-001", "claim": "The microsoft/rushstack repository LICENSE states Rush Stack is distributed under the MIT License.", "source_url": "https://github.com/microsoft/rushstack/blob/master/LICENSE", "source_tier": "tier1_official_primary", "version_scope": "all", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Official Rush documentation describes Rush as a scalable monorepo manager for building, publishing, and versioning JavaScript/TypeScript projects.", "source_url": "https://rushjs.io/pages/commands/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 5.182.1 confirmed via npm registry dist-tag latest for @microsoft/rush = 5.182.1 (microsoft/rushstack monorepo publishes Rush via npm). (accessed 2026-12-12).", "source_url": "https://registry.npmjs.org/%40microsoft%2Frush/latest", "source_tier": "tier1_official_primary", "version_scope": "5.182.1", "observed_at": "2026-12-12"}
unknowns:
  - "The exact latest stable Rush release minor was not recorded; check rushjs.io releases before pinning a global Rush version."
spec:
  role: "task_runner"
  target_languages: ["JavaScript", "TypeScript"]
  install_methods: ["npm"]
  lockfile_formats: ["common/config/rush/pnpm-lock.yaml"]
  supported_specs: ["rush.json schema", "Rush change files"]
  native_targets: ["linux-x64", "darwin-arm64", "windows-x64"]
---

# Rush

## Overview
Rush is Microsoft's scalable monorepo manager for JavaScript and TypeScript. It imposes a standard repository layout (`rush.json`, `common/config/rush/`), uses pnpm for fast isolated installs, and provides commands such as `rush update`, `rush build`, and `rush test`. Versioning uses change files (`rush change`) that can automatically bump and publish many packages, targeting very large enterprise monorepos.

## When to use
- You operate a large JS/TS monorepo with many publishable packages and want enforced workflows for install, build, change files, and releases.
- Enterprise JS monorepos with dozens-to-hundreds of publishable packages and strict release processes.

## When to avoid
- You have a small workspace where pnpm/Turborepo/Nx suffice without Rush's opinionated repo layout and release machinery.
- Small teams/repos where a light task runner over pnpm workspaces is enough.

## Installation and setup
Install Rush globally with npm:
```bash
npm install -g @microsoft/rush
rush --version
```

## Configuration and usage
Install dependencies and build all projects (layout defined in `rush.json`):
```bash
rush update
rush build
rush change
```

## Limitations and trade-offs
- Opinionated layout and command set are a migration cost for repos already using pnpm workspaces/Turborepo.
- Rush governs JS/TS only; polyglot monorepos still need other tooling for non-JS targets.
- Enterprise-scale monorepo governance versus heavier setup and Rush-specific layout/conventions to learn.

## Security and trust
- `rush update` runs dependency lifecycle scripts via pnpm; audit new dependencies and pin versions in the Rush lockfile.
- Review custom commands in `rush.json` (`command-line.json`): they execute shell commands across the repo.

## Version notes
- Rush follows semver on 5.x releases; the exact latest stable minor was not recorded (see unknowns).
- Pin Rush via `rushVersion` in `rush.json` and the `common/config/rush` installer so every clone uses one Rush version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The microsoft/rushstack repository LICENSE states Rush Stack is distributed under the MIT License. | github.com/microsoft/rushstack/blob/master/LICENSE | 2026-12-11 |
| `ev-002` | Official Rush documentation describes Rush as a scalable monorepo manager for building, publishing, and versioning JavaScript/TypeScript projects. | rushjs.io/pages/commands/ | 2026-12-11 |

**Unknowns:** The exact latest stable Rush release minor was not recorded; check rushjs.io releases before pinning a global Rush version.
