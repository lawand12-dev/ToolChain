---
schema_version: "2.0.0"
id: "tech:openssf-scorecard"
record_revision: 1
kind: "developer_tool"
name: "OpenSSF Scorecard"
aliases: ["scorecard", "ossf-scorecard"]
summary: "OpenSSF Scorecard analyses open-source repositories against security best-practice checks (branch protection, pinned deps, code review, fuzzing, and more) and emits scores for CI and public dashboards."
primary_category: "quality-security"
subcategory: "supply-chain-security"
tags: ["open-source", "security", "evaluation", "code-review", "ci-cd", "cli-first"]
maintainer:
  name: "OpenSSF"
  type: "foundation"
  url: "https://openssf.org"
external_ids:
  github_repo: "ossf/scorecard"
links:
  official_site: "https://securityscorecards.dev"
  documentation: "https://ossf.github.io/scorecard/"
  repository: "https://github.com/ossf/scorecard"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/ossf/scorecard/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source analyser under the OpenSSF."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Checks query GitHub APIs; a GitHub token avoids anonymous rate limits."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.7.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2020-12-08'
    - major: '2'
      status: eol
      released_at: '2021-06-29'
      snapshot_path: "knowledge/versions/tech-openssf-scorecard/2.md"
      migration_url: "https://api.github.com/repos/ossf/scorecard/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2021-10-08'
      snapshot_path: "knowledge/versions/tech-openssf-scorecard/3.md"
      migration_url: "https://api.github.com/repos/ossf/scorecard/releases?per_page=100&page=1"
    - major: '4'
      status: unknown
      released_at: '2022-01-13'
    - major: '5'
      status: current
      released_at: '2024-07-19'
fit:
  use_when:
    - statement: "A maintainer or consumer wants comparable best-practice scores for a public GitHub repository in CI or due-diligence reports."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need vulnerability scanning of your own code (use OSV-Scanner/Trivy) or private-repo analysis beyond GitHub API metadata."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Standardised, comparable check scores from one CLI, at the cost of GitHub-API rate limits and heuristic best-practice checks."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:github-actions
    relation: works_with
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:osv-scanner
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:sigstore
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:trivy
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:cosign
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "mixed"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["outbound_network", "github_token"]
  trust_notes: "Queries repository metadata via the GitHub API; use a least-privilege read-only token in CI."
evidence:
  - id: "ev-001"
    claim: "OpenSSF Scorecard is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/ossf/scorecard/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official documentation explains running Scorecard against repositories and interpreting its checks and scores."
    source_url: "https://ossf.github.io/scorecard/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Official ossf/scorecard GitHub releases page lists \"v5.7.0 Latest\" (released 2026-11-19), confirming latest stable version 5.7.0."
    source_url: https://github.com/ossf/scorecard/releases/tag/v5.7.0
    source_tier: tier1_official_primary
    version_scope: "5.7.0"
    observed_at: '2026-12-13'
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:github-actions for tech:openssf-scorecard: collection supply-chain-signing-and-sbom-gate co-listing (catalog index) (source: https://toolchain.run/collections#supply-chain-signing-and-sbom-gate).'
    source_url: https://toolchain.run/collections#supply-chain-signing-and-sbom-gate
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:osv-scanner for tech:openssf-scorecard: collection supply-chain-signing-and-sbom-gate co-listing (catalog index) (source: https://toolchain.run/collections#supply-chain-signing-and-sbom-gate).'
    source_url: https://toolchain.run/collections#supply-chain-signing-and-sbom-gate
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:sigstore for tech:openssf-scorecard: collection supply-chain-signing-and-sbom-gate co-listing (catalog index) (source: https://toolchain.run/collections#supply-chain-signing-and-sbom-gate).'
    source_url: https://toolchain.run/collections#supply-chain-signing-and-sbom-gate
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:trivy for tech:openssf-scorecard: collection supply-chain-signing-and-sbom-gate co-listing (catalog index) (source: https://toolchain.run/collections#supply-chain-signing-and-sbom-gate).'
    source_url: https://toolchain.run/collections#supply-chain-signing-and-sbom-gate
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:cosign for tech:openssf-scorecard: collection supply-chain-signing-and-sbom-gate co-listing (catalog index) (source: https://toolchain.run/collections#supply-chain-signing-and-sbom-gate).'
    source_url: https://toolchain.run/collections#supply-chain-signing-and-sbom-gate
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: "Official ossf/scorecard GitHub release v5.0.0 published 2024-07-19 confirms tracked major 5 released_at 2024-07-19 (majors 1-4 not asserted)."
    source_url: https://github.com/ossf/scorecard/releases
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/ossf/scorecard/releases?per_page=100&page=1). github releases ossf/scorecard: major 1 last tag v1.2.0 published 2021-03-17; major 5 first tag v…'
    source_url: https://api.github.com/repos/ossf/scorecard/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact latest stable Scorecard version was not pinned in this entry; check GitHub releases before pinning."
  - "Check set and scoring weights evolve between releases; historical scores are not strictly comparable across versions."
spec:
  interface: "cli"
  install_methods: ["homebrew", "docker", "go_install", "github_action"]
  primary_workflows: ["repository_security_scoring", "due_diligence_reporting", "ci_best_practice_checks"]
  config_files: []
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# OpenSSF Scorecard

## Overview
OpenSSF Scorecard automatically checks public GitHub repositories for security best practices — for example branch protection, code review, pinned dependencies, dangerous workflows, fuzzing, and signed releases — and reports per-check scores plus an aggregate. It powers the public securityscorecards.dev dataset.

## When to use
- Due diligence on upstream dependencies before adoption, with a reproducible JSON report.
- Maintainers running Scorecard in CI (GitHub Action) and tracking best-practice regressions.

## When to avoid
- Finding vulnerabilities in your own application code; Scorecard scores practices, it is not a CVE/SAST scanner.
- Private repositories or hosts other than GitHub without checking current support.

## Installation and setup
Install Scorecard via Homebrew, Docker, or Go:

```bash
brew install scorecard
scorecard --version
# Docker alternative: docker pull ghcr.io/ossf/scorecard:stable
```

## Configuration and usage
Analyse a repository (a token prevents anonymous API rate limits):

```
export GITHUB_TOKEN=...
scorecard --repo=github.com/ossf/scorecard --format=json --out=scorecard.json
```

```bash
scorecard --repo=<owner>/<repo> --show-details
```

## Limitations and trade-offs
- Many checks are heuristics over GitHub metadata; a high score is not a security audit.
- Anonymous GitHub API limits make unauthenticated runs flaky at scale; always supply a token.

## Security and trust
- Use a read-only, least-privilege GitHub token scoped for public-repo reads in CI.
- Treat low scores as review prompts, not automatic rejection criteria, and document exceptions.

## Version notes
- Not pinned here; pin a Scorecard version in CI because check definitions change between releases.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | OpenSSF Scorecard is released on GitHub under the Apache-2.0 license. | https://github.com/ossf/scorecard/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official documentation explains running Scorecard against repositories and interpreting its checks and scores. | https://ossf.github.io/scorecard/ | 2026-12-11 |

**Unknowns:** Exact latest stable Scorecard version was not pinned in this entry; check GitHub releases before pinning. Check set and scoring weights evolve between releases; historical scores are not strictly comparable across versions.
