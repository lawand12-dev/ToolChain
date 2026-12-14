---
schema_version: "2.0.0"
id: "tech:changesets"
record_revision: 1
kind: "library"
name: "Changesets"
aliases: []
summary: "Node.js changelog and version-management toolkit for monorepos that turns changeset markdown files into version bumps, changelogs, and publish PRs."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags: ["open-source", "javascript", "nodejs", "git", "ci-cd", "monorepo"]
maintainer:
  name: "Changesets contributors"
  type: "community"
  url: "https://github.com/changesets/changesets"
external_ids:
  github_repo: "changesets/changesets"
links:
  official_site: null
  documentation: "https://github.com/changesets/changesets/tree/main/packages/cli"
  repository: "https://github.com/changesets/changesets"
  changelog: "https://github.com/changesets/changesets/releases"
  pricing: null
  security_advisories: "https://github.com/changesets/changesets/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source CLI/library published on npm; no licence fees."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Changesets targets npm workspaces (and compatible JS monorepos); versioning logic is driven by committed .changeset/*.md files."
verification:
  status: "verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.2.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: '2026-02-18'
    - major: '1'
      status: eol
      released_at: '2019-05-06'
      snapshot_path: "knowledge/versions/tech-changesets/1.md"
      migration_url: "https://registry.npmjs.org/%40changesets%2Fcli"
    - major: '2'
      status: unknown
      released_at: '2019-09-13'
    - major: '3'
      status: current
      released_at: '2026-08-11'
fit:
  use_when:
    - statement: "You maintain a JS/TS monorepo of published packages and want changesets in PRs to drive semver bumps, changelogs, and automated publish PRs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You release a single application image/branch (no package versioning), or your stack is not an npm-workspace monorepo."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Human-reviewed version intent captured in PRs, traded against adding a changeset step to every PR and release-workflow maintenance."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Changesets GitHub Action opens version/publish pull requests from merged changesets."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: tech:cac
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:import-meta-resolve
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["git_repository_access", "npm_registry_credentials"]
  trust_notes: "Release automation holds npm publish rights: use provenance/OIDC where supported, protect the main branch, and review auto-generated version PRs before merging."
evidence:
  - id: "ev-001"
    claim: "The changesets/changesets repository publishes Changesets under the MIT license on GitHub."
    source_url: "https://github.com/changesets/changesets"
    source_tier: "tier1_official_primary"
    version_scope: "all"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Changesets documentation in the repository covers adding changesets, versioning packages, changelogs, and the GitHub Action workflow."
    source_url: "https://github.com/changesets/changesets/tree/main/packages/cli"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 3.2.0 confirmed via npm @changesets/cli latest dist-tag 3.2.0; changesets/changesets GitHub latest release tag @changesets/cli@3.2.0 agrees. (accessed 2026-12-12)."
    source_url: https://www.npmjs.com/package/@changesets/cli
    source_tier: tier1_official_primary
    version_scope: "3.2.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:changesets: versions.tracked_majors (source: https://registry.npmjs.org/%40changesets%2Fcli).'
    source_url: https://registry.npmjs.org/%40changesets%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:cac for tech:changesets: npm registry dependencies of @changesets/cli@3.2.0: ^7.0.0 (source: https://registry.npmjs.org/%40changesets%2Fcli).'
    source_url: https://registry.npmjs.org/%40changesets%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:import-meta-resolve for tech:changesets: npm registry dependencies of @changesets/cli@3.2.0: ^4.2.0 (source: https://registry.npmjs.org/%40changesets%2Fcli).'
    source_url: https://registry.npmjs.org/%40changesets%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:changesets: npm registry dependencies of @changesets/cli@3.2.0: ^7.8.1 (source: https://registry.npmjs.org/%40changesets%2Fcli).'
    source_url: https://registry.npmjs.org/%40changesets%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40changesets%2Fcli). npm time: major 1 last published 2019-09-10; major 3 first published 2025-04-21; zero publishes since'
    source_url: https://registry.npmjs.org/%40changesets%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Latest stable @changesets/cli release number is not pinned in this entry; check the npm registry or GitHub releases before pinning."
spec:
  package_ecosystem: "npm"
  package_name: "@changesets/cli"
  install_command: "npm install --save-dev @changesets/cli"
  module_formats: ["esm", "commonjs"]
  typescript_types: "bundled"
---

# Changesets

## Overview
Changesets is a JavaScript/TypeScript toolkit for versioning and publishing monorepo packages. Contributors add a small markdown changeset in a pull request declaring the semver bump per package; automation consumes the merged changesets to bump versions, write changelogs, and open a release pull request. It is recorded here as a `library` because its installable unit is the `@changesets/cli` npm package.

## When to use
- You maintain a JS/TS monorepo of published packages and want changesets in PRs to drive semver bumps, changelogs, and automated publish PRs.

## When to avoid
- You release a single application image/branch (no package versioning), or your stack is not an npm-workspace monorepo.

## Installation and setup
`npx changeset` interactively creates a `.changeset/<name>.md` file; commit it with your PR so reviewers see the intended version impact.

```bash
npm install --save-dev @changesets/cli
npx changeset init
npx changeset
```

## Configuration and usage
A changeset file names packages and bump types, followed by a human-readable summary that becomes the changelog entry:

```markdown
---
"my-package": minor
---

Add described feature and document the breaking API change.
```

Then maintainers run:

```bash
npx changeset version
npx changeset publish
```

## Limitations and trade-offs
- Only suitable for npm-workspace-style JS/TS monorepos that publish packages; single-app deploys gain little.
- Release discipline depends on contributors remembering changesets; enforce with a PR status check.

## Security and trust
- Publishing credentials in CI are high-value: prefer npm trusted publishing/provenance and protect release branches.
- Review auto-generated version PRs (lockfile and changelog diffs) before merging to main.

## Version notes
- Changesets publishes semver releases of `@changesets/cli`; the exact latest stable number is not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The changesets/changesets repository publishes Changesets under the MIT license on GitHub. | github.com | 2026-12-11 |
| `ev-002` | Official Changesets documentation in the repository covers adding changesets, versioning packages, changelogs, and the GitHub Action workflow. | github.com | 2026-12-11 |

**Unknowns:** Latest stable @changesets/cli release number is not pinned in this entry; check the npm registry or GitHub releases before pinning.
