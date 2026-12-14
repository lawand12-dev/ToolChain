---
schema_version: "2.0.0"
id: "tech:commitlint"
record_revision: 1
kind: "library"
name: "commitlint"
aliases: ["commitlint-js"]
summary: "commitlint is a Node.js library and CLI that lints commit messages against Conventional Commits rules, commonly run from a commit-msg hook to enforce type/scope/subject format."
primary_category: "quality-security"
subcategory: "linting-formatting"
tags: ["open-source", "linting", "cli-first", "git", "ci-cd", "javascript", "nodejs", "local-first"]
maintainer:
  name: "commitlint contributors"
  type: "community"
  url: "https://commitlint.js.org"
external_ids:
  github_repo: "commitlintjs/commitlint"
links:
  official_site: "https://commitlint.js.org"
  documentation: "https://commitlint.js.org/reference/rules.html"
  repository: "https://github.com/commitlintjs/commitlint"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/commitlintjs/commitlint/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source Node.js commit message linter."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "@commitlint/cli lints messages (stdin/edit file/--from..--to ranges); @commitlint/config-conventional supplies the standard Conventional Commits ruleset."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "21.3.0"
  lts: null
  tracked_majors:
    - major: '3'
      status: eol
      released_at: '2017-07-10'
    - major: '4'
      status: eol
      released_at: '2017-10-04'
      snapshot_path: "knowledge/versions/tech-commitlint/4.md"
      migration_url: "https://registry.npmjs.org/%40commitlint%2Fcli"
    - major: '5'
      status: eol
      released_at: '2017-11-18'
      snapshot_path: "knowledge/versions/tech-commitlint/5.md"
      migration_url: "https://registry.npmjs.org/%40commitlint%2Fcli"
    - major: '6'
      status: eol
      released_at: '2018-01-09'
      snapshot_path: "knowledge/versions/tech-commitlint/6.md"
      migration_url: "https://registry.npmjs.org/%40commitlint%2Fcli"
    - major: '7'
      status: eol
      released_at: '2018-06-02'
      snapshot_path: "knowledge/versions/tech-commitlint/7.md"
      migration_url: "https://registry.npmjs.org/%40commitlint%2Fcli"
    - major: '8'
      status: eol
      released_at: '2019-05-24'
      snapshot_path: "knowledge/versions/tech-commitlint/8.md"
      migration_url: "https://registry.npmjs.org/%40commitlint%2Fcli"
    - major: '9'
      status: eol
      released_at: '2020-05-21'
      snapshot_path: "knowledge/versions/tech-commitlint/9.md"
      migration_url: "https://registry.npmjs.org/%40commitlint%2Fcli"
    - major: '10'
      status: eol
      released_at: '2020-08-16'
      snapshot_path: "knowledge/versions/tech-commitlint/10.md"
      migration_url: "https://registry.npmjs.org/%40commitlint%2Fcli"
    - major: '11'
      status: eol
      released_at: '2020-09-05'
      snapshot_path: "knowledge/versions/tech-commitlint/11.md"
      migration_url: "https://registry.npmjs.org/%40commitlint%2Fcli"
    - major: '12'
      status: eol
      released_at: '2021-01-18'
      snapshot_path: "knowledge/versions/tech-commitlint/12.md"
      migration_url: "https://registry.npmjs.org/%40commitlint%2Fcli"
    - major: '13'
      status: eol
      released_at: '2021-05-24'
      snapshot_path: "knowledge/versions/tech-commitlint/13.md"
      migration_url: "https://registry.npmjs.org/%40commitlint%2Fcli"
    - major: '14'
      status: eol
      released_at: '2021-10-26'
      snapshot_path: "knowledge/versions/tech-commitlint/14.md"
      migration_url: "https://registry.npmjs.org/%40commitlint%2Fcli"
    - major: '15'
      status: eol
      released_at: '2021-11-17'
      snapshot_path: "knowledge/versions/tech-commitlint/15.md"
      migration_url: "https://registry.npmjs.org/%40commitlint%2Fcli"
    - major: '16'
      status: eol
      released_at: '2021-12-26'
      snapshot_path: "knowledge/versions/tech-commitlint/16.md"
      migration_url: "https://registry.npmjs.org/%40commitlint%2Fcli"
    - major: '17'
      status: eol
      released_at: '2022-05-16'
      snapshot_path: "knowledge/versions/tech-commitlint/17.md"
      migration_url: "https://registry.npmjs.org/%40commitlint%2Fcli"
    - major: '18'
      status: unknown
      released_at: '2023-10-20'
    - major: '19'
      status: unknown
      released_at: '2024-02-27'
    - major: '20'
      status: unknown
      released_at: '2025-09-25'
    - major: '21'
      status: current
      released_at: '2026-05-08'
fit:
  use_when:
    - statement: "A Git repo wants commit-msg hooks and CI checks enforcing Conventional Commits type/scope/subject rules."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Teams not using Conventional Commits, or repos where changelog generation does not depend on structured messages."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Machine-checkable commit history for changelogs/releases, balanced against contributor friction when rules are overly strict."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:eslint"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Pair commitlint (messages) with ESLint (code) in the same pre-commit/CI quality gate."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:git"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "commitlint lints Git commit messages via commit-msg hooks or range checks."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: tech:yargs
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["workspace_read", "git_hook_execution"]
  trust_notes: "commit-msg hooks run local Node code on every commit; only enable pinned hooks from trusted repo tooling."
evidence:
  - id: "ev-001"
    claim: "commitlint is released on GitHub under the MIT license."
    source_url: "https://github.com/commitlintjs/commitlint"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official commitlint documentation describes linting commit messages with configurable rules and the conventional preset."
    source_url: "https://commitlint.js.org/reference/rules.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Latest stable version 21.3.0 confirmed via npm @commitlint/cli latest dist-tag 21.3.0 (commitlintjs/commitlint publishes packages via npm; the GitHub repo has no releases). (accessed 2026-12-12)."
    source_url: https://www.npmjs.com/package/@commitlint/cli
    source_tier: tier1_official_primary
    version_scope: "21.3.0"
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:commitlint: versions.tracked_majors (source: https://registry.npmjs.org/%40commitlint%2Fcli).'
    source_url: https://registry.npmjs.org/%40commitlint%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:yargs for tech:commitlint: npm registry dependencies of @commitlint/cli@21.3.0: ^18.0.0 (source: https://registry.npmjs.org/%40commitlint%2Fcli).'
    source_url: https://registry.npmjs.org/%40commitlint%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://registry.npmjs.org/%40commitlint%2Fcli). npm time: major 3 last published 2017-09-05; major 8 first published 2019-05-24; zero publishes since || npm time: major 4…'
    source_url: https://registry.npmjs.org/%40commitlint%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable commitlint version was not pinned in this entry; check npm/GitHub releases before pinning."
  - "Hook runners (husky, lefthook, simple-git-hooks) are separate tools; verify the pinned integration per repo."
spec:
  package_ecosystem: "npm"
  package_name: "@commitlint/cli"
  install_command: "npm install --save-dev @commitlint/cli @commitlint/config-conventional"
  module_formats: ["esm", "cjs"]
---

# commitlint

## Overview
commitlint checks commit messages against configurable rules implementing Conventional Commits: a type (`feat`, `fix`, ...), optional scope, and subject, plus body/footer rules. It runs as a CLI over stdin, an edit file, or a commit range, typically wired into a `commit-msg` hook and re-checked in CI so history stays machine-readable for changelogs and release automation.

## When to use
- Repos generating changelogs/releases from commit history with Conventional Commits.
- Teams wanting early, local feedback on message format before push/CI.

## When to avoid
- Repos without Conventional Commits or where squashed web-UI merges bypass local hooks.
- Overly strict bespoke rules that provoke `--no-verify` habits instead of compliance.

## Installation and setup
Install the CLI plus the conventional preset as dev dependencies:

```bash
npm install --save-dev @commitlint/cli @commitlint/config-conventional
npx commitlint --edit .git/COMMIT_EDITMSG
```

## Configuration and usage
Extend the conventional preset and tune rules in `commitlint.config.js`:

```javascript
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-case': [2, 'always', 'lower-case'],
    'subject-max-length': [2, 'always', 72],
  },
};
```

Wire `commitlint --edit $1` into your `commit-msg` hook (e.g. husky) and repeat the range check in CI for rebased/web commits.

## Limitations and trade-offs
- Local hooks are bypassable (`--no-verify`, GitHub web edits); the CI range check is the real gate.
- Rule friction is proportional to strictness; keep the default preset unless a rule earns its keep.

## Security and trust
- Hooks execute Node code from repo `node_modules` on every commit; pin versions and review hook changes.
- commitlint reads messages only; it needs no credentials or network access.

## Version notes
- commitlint majors occasionally change preset rules and Node floors; diff findings after upgrading the preset.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | commitlint is released on GitHub under the MIT license. | https://github.com/commitlintjs/commitlint | 2026-12-11 |
| `ev-002` | Official commitlint documentation describes linting commit messages with configurable rules and the conventional preset. | https://commitlint.js.org/reference/rules.html | 2026-12-11 |

**Unknowns:** Exact latest stable commitlint version was not pinned in this entry; check npm/GitHub releases before pinning. Hook runners (husky, lefthook, simple-git-hooks) are separate tools; verify the pinned integration per repo.
