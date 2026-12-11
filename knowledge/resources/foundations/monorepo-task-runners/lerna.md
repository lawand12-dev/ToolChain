---
schema_version: 2.0.0
id: tech:lerna
record_revision: 1
kind: runtime_toolchain
name: Lerna
aliases:
- lerna-monorepo
summary: Monorepo tool for versioning and publishing independent/versioned packages, running scripts across package graphs, and automating changelogs and releases.
primary_category: foundations
subcategory: monorepo-task-runners
tags:
- open-source
- monorepo
- package-manager
- cli-first
- javascript
maintainer:
  name: Lerna Contributors
  type: community
  url: https://lerna.js.org
external_ids:
  github_repo: lerna/lerna
  npm_package: lerna
  purl: pkg:npm/lerna@10.1.3
  context7_id: /lerna/lerna
links:
  official_site: https://lerna.js.org
  documentation: https://lerna.js.org/docs/getting-started
  repository: https://github.com/lerna/lerna
  changelog: https://github.com/lerna/lerna/releases
  security_advisories: https://github.com/lerna/lerna/security/advisories
license:
  spdx: MIT
  status: verified
  evidence_ids:
  - ev-001
pricing:
  model: open_source_free
  summary: MIT-licensed open-source monorepo tool (built on Nx primitives).
  status: verified
  evidence_ids:
  - ev-001
platforms:
- linux
- macos
- windows
languages:
- TypeScript
- JavaScript
software_status:
  state: active
  replaced_by: null
  note: v10.1.3 verified on GitHub (lerna/lerna) on 2026-12-11 under MIT.
verification:
  status: verified
  last_verified_at: '2026-12-11'
  review_interval_days: 90
versions:
  scheme: semver
  latest_stable: 10.1.3
  lts: null
  tracked_majors:
  - major: '10'
    status: current
    released_at: null
    eol_at: null
    snapshot_path: null
    migration_url: null
fit:
  use_when:
  - statement: You publish a family of npm packages from one repo and need independent or fixed versioning, changelogs, and publish automation driven by conventional commits.
    evidence_ids:
    - ev-002
  - statement: Your monorepo already uses npm/yarn/pnpm workspaces and you want release tooling without adopting Nx's full project-graph model yourself (Lerna brings Nx caching underneath).
    evidence_ids:
    - ev-002
  avoid_when:
  - statement: Your monorepo is primarily application tasks and remote caching at scale; Nx or Turborepo as the primary runner fits better than Lerna's publish-centric model.
    evidence_ids:
    - ev-002
  - statement: You have a single publishable package; workspace/release automation is overhead a plain npm + changesets flow avoids.
    evidence_ids:
    - ev-002
  tradeoffs:
  - statement: The most mature npm-publishing automation for monorepos, at the cost of inheriting Nx's graph engine and release semantics you must learn alongside it.
    evidence_ids:
    - ev-002
relationships:
- target_id: tech:nx
  relation: works_with
  source_version_range: '>=10.0'
  target_version_range: null
  conditions: Lerna 6+ delegates task graph/caching to Nx under the hood while keeping its versioning/publishing UX.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:turborepo
  relation: alternative_to
  source_version_range: '>=10.0'
  target_version_range: null
  conditions: Turborepo is a Rust task runner/cache with its own graph engine; Lerna centers on npm-package versioning and independent publishing.
  status: verified
  evidence_ids:
  - ev-002
- target_id: tech:pnpm
  relation: works_with
  source_version_range: '>=10.0'
  target_version_range: null
  conditions: Lerna works with npm, yarn, and pnpm workspaces as the package-manager layer below its release tooling.
  status: verified
  evidence_ids:
  - ev-002
security:
  execution_model: local_code
  osv_ecosystem: npm
  openssf_scorecard: null
  permissions_required:
  - workspace_read_write
  - npm_registry_access
  trust_notes: 'lerna publish pushes to npm with your credentials: use npm provenance/OIDC trusted publishing in CI, review conventional-commit-driven version bumps, and pin lerna exactly in devDependencies.'
evidence:
- id: ev-001
  claim: Lerna v10.1.3 is published on GitHub (lerna/lerna) under MIT.
  source_url: https://github.com/lerna/lerna/releases
  source_tier: tier1_official_primary
  version_scope: 10.1.3
  observed_at: '2026-12-11'
- id: ev-002
  claim: Official Lerna getting-started documentation covers initializing a monorepo and adding packages.
  source_url: https://lerna.js.org/docs/getting-started
  source_tier: tier1_official_primary
  version_scope: 10.x
  observed_at: '2026-12-11'
- id: ev-003
  claim: Official Lerna documentation describes independent versioning, changelogs, and publishing workflows.
  source_url: https://lerna.js.org/docs/introduction
  source_tier: tier1_official_primary
  version_scope: 10.x
  observed_at: '2026-12-11'
- id: ev-004
  claim: Official Lerna API/features documentation covers run, filter, and exec across the package graph.
  source_url: https://lerna.js.org/docs/features
  source_tier: tier1_official_primary
  version_scope: 10.x
  observed_at: '2026-12-11'
unknowns:
- Exact Nx version bundled with a given Lerna release is recorded in its release notes; pin the pair together when upgrading.
spec:
  role: task_runner
  target_languages:
  - JavaScript
  - TypeScript
  install_methods:
  - npm
  - npx
  - yarn
  - pnpm
  lockfile_formats:
  - package-lock.json
  - yarn.lock
  - pnpm-lock.yaml
  supported_specs:
  - npm workspaces
  - Yarn workspaces
  - pnpm workspaces
  native_targets:
  - node
---

# Lerna

## Overview
Lerna is the long-lived monorepo release tool for JavaScript: it manages multi-package repositories over npm/yarn/pnpm workspaces, bumps versions (independent or fixed) from conventional commits, generates changelogs, and publishes packages in dependency order. Since Lerna 6 the task-running graph and caching are delegated to Nx, so `lerna run build` gets Nx's task graph while `lerna version`/`lerna publish` keep Lerna's release UX. For teams whose central monorepo pain is publishing many npm packages, it remains the default.

## When to use
- You publish a family of npm packages from one repo and need independent or fixed versioning, changelogs, and publish automation driven by conventional commits.
- Your monorepo already uses npm/yarn/pnpm workspaces and you want release tooling without adopting Nx's full project-graph model yourself (Lerna brings Nx caching underneath).
- You run a script (build/test/lint) across many packages selectively with `--scope`/`--since` filters.

## When to avoid
- Your monorepo is primarily application tasks and remote caching at scale; Nx or Turborepo as the primary runner fits better than Lerna's publish-centric model.
- You have a single publishable package; workspace/release automation is overhead a plain npm + changesets flow avoids.

## Installation and setup
Install the pinned Lerna as a dev dependency (it manages the repo it lives in):

```bash
npm install -D lerna@10.1.3
npx lerna --version
```

## Configuration and usage
Repository configuration lives in `lerna.json` at the root:

```json
{
  "$schema": "node_modules/lerna/schemas/lerna-schema.json",
  "version": "independent",
  "npmClient": "npm",
  "useNx": true,
  "command": { "version": { "message": "chore(release): publish", "createRelease": "github" } }
}
```

Version, changelog, and publish from conventional commits; run package scripts with Nx-backed caching:

```bash
npx lerna version --conventional-commits --yes
npx lerna run build --concurrency 4
```

## Limitations and trade-offs
- Release flow opinions (conventional commits, changelog format) are strong: teams with different versioning policies fight the defaults.
- Task execution now depends on Nx concepts/config (nx.json) even when your goal is only publishing.
- Independent-mode version skew across packages requires disciplined changeset/commit hygiene to keep releases sane.

## Security and trust
- Publish with npm trusted publishing/OIDC from CI instead of long-lived tokens, and protect the publish workflow with required reviewers.
- Pin lerna and its Nx undercarriage exactly; a compromised release tool in a publish pipeline is a direct npm supply-chain path.

## Version notes
`v10.1.3` (2026-11-19) is the latest verified stable release as of 2026-12-11.
Lerna majors track their bundled Nx major; check release notes for the Nx pairing when upgrading across majors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Lerna v10.1.3 is published on GitHub (lerna/lerna) under MIT. | github.com | 2026-12-11 |
| `ev-002` | Official Lerna getting-started documentation covers initializing a monorepo and adding packages. | lerna.js.org | 2026-12-11 |
| `ev-003` | Official Lerna documentation describes independent versioning, changelogs, and publishing workflows. | lerna.js.org | 2026-12-11 |
| `ev-004` | Official Lerna API/features documentation covers run, filter, and exec across the package graph. | lerna.js.org | 2026-12-11 |

**Unknowns:** Exact Nx version bundled with a given Lerna release is recorded in its release notes; pin the pair together when upgrading.
