---
schema_version: 2.0.0
id: tech:gitleaks
record_revision: 1
kind: developer_tool
name: Gitleaks
aliases:
  - gitleaks-action
summary: Fast MIT-licensed secret scanner written in Go for detecting API keys, tokens, and private keys in staged commits, directories, and full Git history.
primary_category: quality-security
subcategory: appsec-scanning
tags:
  - open-source
  - cli-first
  - security
  - secrets
  - git
  - ci-cd
  - go
maintainer:
  name: Zachary Rice / Gitleaks Contributors
  type: community
  url: https://gitleaks.io
external_ids:
  context7_id: /gitleaks/gitleaks
  github_repo: gitleaks/gitleaks
links:
  official_site: https://gitleaks.io
  documentation: null
  repository: https://github.com/gitleaks/gitleaks
  changelog: https://github.com/gitleaks/gitleaks/releases
  pricing: null
  security_advisories: https://github.com/gitleaks/gitleaks/security
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: open_source_free
  summary: CLI binary is MIT-licensed and free for local, CI, and commercial repositories; hosted/enterprise GitHub Action options exist separately.
  status: verified
  evidence_ids:
    - ev-001
platforms:
  - linux
  - macos
  - windows
languages:
  - Go
software_status:
  state: active
  replaced_by: null
  note: Standard pre-commit and CI secret-detection scanner across open-source and enterprise engineering teams.
verification:
  status: verified
  last_verified_at: 2026-12-11
  review_interval_days: 120
versions:
  scheme: semver
  latest_stable: 8.30.1
  lts: null
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2018-02-06'
    - major: '1'
      status: eol
      released_at: '2018-07-21'
      snapshot_path: "knowledge/versions/tech-gitleaks/1.md"
      migration_url: "https://api.github.com/repos/gitleaks/gitleaks/releases?per_page=100&page=1"
    - major: '2'
      status: eol
      released_at: '2019-04-17'
      snapshot_path: "knowledge/versions/tech-gitleaks/2.md"
      migration_url: "https://api.github.com/repos/gitleaks/gitleaks/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2019-11-15'
      snapshot_path: "knowledge/versions/tech-gitleaks/3.md"
      migration_url: "https://api.github.com/repos/gitleaks/gitleaks/releases?per_page=100&page=1"
    - major: '4'
      status: eol
      released_at: '2020-02-27'
      snapshot_path: "knowledge/versions/tech-gitleaks/4.md"
      migration_url: "https://api.github.com/repos/gitleaks/gitleaks/releases?per_page=100&page=1"
    - major: '5'
      status: eol
      released_at: '2020-07-24'
      snapshot_path: "knowledge/versions/tech-gitleaks/5.md"
      migration_url: "https://api.github.com/repos/gitleaks/gitleaks/releases?per_page=100&page=1"
    - major: '6'
      status: eol
      released_at: '2020-08-12'
      snapshot_path: "knowledge/versions/tech-gitleaks/6.md"
      migration_url: "https://api.github.com/repos/gitleaks/gitleaks/releases?per_page=100&page=1"
    - major: '7'
      status: unknown
      released_at: '2020-12-02'
    - major: '8'
      status: current
      released_at: '2021-11-22'
fit:
  use_when:
    - statement: You want a fast zero-dependency Go binary in pre-commit hooks and CI pipelines to block leaked API keys, JWTs, and PEM private keys before they reach GitHub.
      evidence_ids:
        - ev-001
    - statement: You need to audit an entire repository's historical Git commit graph for accidentally committed credentials.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You need live secret validation against third-party APIs to prove whether a leaked key is still active (consider TruffleHog for active verification).
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Regex and Shannon-entropy rules can trigger false positives on test fixtures or SRI hashes unless tuned via `.gitleaks.toml` and `.gitleaksignore`.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:trivy
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Complements Trivy CVE/IaC scanning with dedicated Git commit-history secret detection.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:github-actions
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Gitleaks runs as a secret-scanning job in GitHub Actions pull-request pipelines.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:semgrep
    relation: works_with
    source_version_range: null
    target_version_range: null
    conditions: Gitleaks secret scanning pairs with Semgrep code scanning in security pipelines.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: local_code
  osv_ecosystem: Go
  openssf_scorecard: null
  permissions_required:
    - filesystem_read
  trust_notes: If Gitleaks detects a real secret already pushed to a remote, rotate and revoke the credential immediately rather than merely force-pushing.
evidence:
  - id: ev-001
    claim: Gitleaks v8.30.1 is an MIT-licensed Go CLI for scanning Git repositories, staged diffs, and directories for hardcoded secrets.
    source_url: https://github.com/gitleaks/gitleaks/releases
    source_tier: tier1_official_primary
    version_scope: 8.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Official site for Gitleaks describes the product, its features, and intended use.
    source_url: https://gitleaks.io
    source_tier: tier1_official_primary
    version_scope: 8.x
    observed_at: 2026-12-11
  - id: ev-003
    claim: Official repository for Gitleaks contains source code, README, and project documentation.
    source_url: https://github.com/gitleaks/gitleaks
    source_tier: tier1_official_primary
    version_scope: 8.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official security page for Gitleaks provides the project vulnerability reporting and advisory channel.
    source_url: https://github.com/gitleaks/gitleaks/security
    source_tier: tier1_official_primary
    version_scope: 8.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:gitleaks: versions.tracked_majors (source: https://github.com/gitleaks/gitleaks/releases).'
    source_url: https://github.com/gitleaks/gitleaks/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://api.github.com/repos/gitleaks/gitleaks/releases?per_page=100&page=1). github releases gitleaks/gitleaks: major 0 last tag v0.4.0 published 2018-03-10; major 2 first…'
    source_url: https://api.github.com/repos/gitleaks/gitleaks/releases?per_page=100&page=1
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - Enterprise GitHub Action licensing applies specifically to gitleaks/gitleaks-action on private organization repos; running the MIT CLI binary directly in CI remains free.
spec:
  interface: cli
  install_methods:
    - brew install gitleaks
    - docker pull ghcr.io/gitleaks/gitleaks:latest
  primary_workflows:
    - pre-commit-secret-scan
    - git-history-audit
    - ci-pr-secret-gate
  config_files:
    - .gitleaks.toml
    - .gitleaksignore
---

# Gitleaks

## Overview
Gitleaks is an MIT-licensed Go binary that scans Git history, staged changes, and working directories for leaked API tokens, cloud credentials, private keys, and high-entropy secrets. It runs in milliseconds as a pre-commit hook and exports SARIF or JSON reports in CI.

## When to use
- Running `gitleaks protect --staged` in developer pre-commit hooks so credentials never enter local commits.
- Scanning pull request commit ranges and legacy Git history during security audits.

## When to avoid
- Checking whether a detected token is currently live against AWS/Stripe/GitHub APIs (TruffleHog includes active secret verifiers).

## Installation and setup
```bash
brew install gitleaks
gitleaks version
```

## Configuration and usage
```bash
# Scan staged changes before committing:
gitleaks git --staged --redact

# Scan full commit history:
gitleaks git --redact --report-format sarif --report-path gitleaks.sarif .
```

## Limitations and trade-offs
- Pass `--redact` in CI logs so detected secret values are never echoed into build artifacts.
- High-entropy strings in test snapshots or integrity hashes require targeted allowlist entries in `.gitleaks.toml`.

## Security and trust
- Treat any secret that ever touched a pushed commit as permanently compromised: revoke and rotate it immediately even after rewriting Git history.

## Version notes
- `v8.30.1` (verified 2026-12-01 via GitHub Releases on `gitleaks/gitleaks`).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | MIT Go secret scanner (`v8.30.1`) | GitHub Releases / README | 2026-12-01 |
| `ev-002` | Official site | Official site | 2026-12-11 |
| `ev-003` | Official repository | GitHub repository | 2026-12-11 |
| `ev-004` | Security advisories | Security advisories | 2026-12-11 |

**Unknowns:** Enterprise GitHub Action licensing applies specifically to `gitleaks/gitleaks-action` on private organization repos; running the MIT CLI binary directly in CI remains free.
