---
schema_version: "2.0.0"
id: "tech:codeql"
record_revision: 2
kind: "developer_tool"
name: "CodeQL"
aliases: ["github-codeql", "codeql-cli"]
summary: "GitHub's semantic code analysis engine that queries codebases as databases to find vulnerabilities and patterns, used by code scanning in GitHub and runnable locally via the CodeQL CLI."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["security", "sast", "code-review", "ci-cd", "cli-first", "typed"]
maintainer:
  name: "GitHub"
  type: "company"
  url: "https://codeql.github.com"
external_ids:
  github_repo: "github/codeql-cli-binaries"
links:
  official_site: "https://codeql.github.com"
  documentation: "https://codeql.github.com/docs/codeql-cli/getting-started-the-command-line-interface/"
  repository: "https://github.com/github/codeql-cli-binaries"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/github/codeql-cli-binaries/security/advisories"
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Code scanning is free for public repositories on GitHub; private-repo and local CLI use follows GitHub licensing terms."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Per-committer license
      price_usd_month: 10
      summary: $10 per active committer per month on enabled repositories; covers access to Code Quality and its listed capabilities.
    - name: AI-powered work
      price_usd_month: null
      summary: Usage-based billing when AI-powered capabilities run on code-quality-enabled repositories, including Copilot code review, AI-assisted detection, and Copilot Autofix.
    - name: Deterministic analysis
      price_usd_month: null
      summary: Uses GitHub Actions minutes for CodeQL-powered maintainability and reliability scans; no AI usage charges.
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript", "Python", "Java", "C#", "Go", "Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Queries and extractors are versioned with the CLI bundle; GitHub-hosted scanning is the primary workflow."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.27.6"
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: "2019-11-13"
fit:
  use_when:
    - statement: "A GitHub-hosted codebase wants vulnerability queries (injection, XSS, path traversal) run as code scanning on pull requests."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a fully open-source, self-hosted SAST engine with permissive licensing, or only lightweight pattern linting."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep semantic queries across languages, balanced against proprietary CLI licensing and heavier database-build steps than pattern scanners."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:semgrep"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare CodeQL's query-based dataflow analysis with Semgrep's pattern-based SAST rules."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The CodeQL Action runs CodeQL analysis in GitHub Actions workflows and uploads results to GitHub code scanning."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:sonarqube"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "CodeQL (GitHub-hosted query-based SAST) and SonarQube (self-managed quality gates and SAST) both verify code in CI; choose by hosting model and rule ecosystem."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-008"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["workspace_read", "network_access"]
  trust_notes: "CodeQL databases contain extracted source data; treat database files and SARIF output as sensitive code-derived artifacts."
evidence:
  - id: "ev-001"
    claim: "Official CodeQL CLI binaries repository publishes the CodeQL CLI bundles used to build and analyse databases."
    source_url: "https://github.com/github/codeql-cli-binaries"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official documentation explains creating a CodeQL database and analysing it with the CodeQL CLI."
    source_url: "https://codeql.github.com/docs/codeql-cli/getting-started-the-command-line-interface/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official github/codeql-cli-binaries release v2.27.6 confirms latest stable version 2.27.6."
    source_url: "https://github.com/github/codeql-cli-binaries/releases/tag/v2.27.6"
    source_tier: "tier1_official_primary"
    version_scope: "2.27.6"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official github/codeql-cli-binaries releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/github/codeql-cli-binaries/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official github/codeql-cli-binaries LICENSE.md states the CodeQL CLI bundle license terms."
    source_url: "https://raw.githubusercontent.com/github/codeql-cli-binaries/HEAD/LICENSE.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:codeql: pricing.tiers (source: https://blog.github.com/changelog/2026-06-16-github-code-quality-generally-available-july-20-2026/).'
    source_url: https://blog.github.com/changelog/2026-06-16-github-code-quality-generally-available-july-20-2026/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-007"
    claim: "Official CodeQL Action README describes running CodeQL analysis in GitHub Actions workflows and uploading results to GitHub code scanning."
    source_url: "https://github.com/github/codeql-action/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official SonarQube site presents SonarQube Server for self-managed code verification and governance in CI/CD workflows."
    source_url: "https://www.sonarsource.com/products/sonarqube/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact license terms for the CodeQL CLI bundle and permitted private/commercial use were not pinned in this entry; check GitHub licensing before local private-repo use."
  - "Exact latest stable CodeQL CLI bundle version was not pinned in this entry; bundles are released frequently and tied to query pack versions."
spec:
  interface: "cli"
  install_methods: ["binary_release", "github_code_scanning"]
  primary_workflows: ["sast", "vulnerability_queries", "sarif_reporting", "custom_queries"]
  config_files: ["codeql-config.yml", ".github/workflows/codeql.yml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# CodeQL

## Overview
CodeQL turns a codebase into a queryable database: extractors build a relational representation of the code, and QL queries (bundled packs or custom) find vulnerability patterns such as injection flows. It powers GitHub code scanning and can run locally through the CodeQL CLI bundle.

## When to use
- GitHub repositories enabling code scanning for security queries on pull requests and scheduled scans.
- Security teams writing custom QL queries for organisation-specific vulnerability patterns.

## When to avoid
- Projects requiring a permissively licensed, fully self-hosted SAST engine without GitHub terms.
- Ad-hoc pattern linting where Semgrep's lightweight rules are sufficient.

## Installation and setup
Download the CodeQL CLI bundle for your platform from the official releases, then verify it runs:

```bash
# Download the CodeQL CLI bundle from:
# https://github.com/github/codeql-cli-binaries/releases
codeql --version
```

## Configuration and usage
Build a database for a language and analyse it into SARIF:

```bash
codeql database create db --language=javascript-typescript --source-root=.
codeql database analyze db --format=sarif-latest --output=results.sarif
```

```bash
codeql database analyze db --format=sarif-latest --output=results.sarif
```

## Limitations and trade-offs
- Database creation invokes the build/tracer and can be slow on large polyglot repos.
- CLI bundle licensing restricts some private/commercial local use; confirm terms for your use case.

## Security and trust
- CodeQL databases embed extracted source-code facts; protect them like source code and delete them after analysis.
- Uploading SARIF to GitHub exposes findings (not source) under your repository's existing permissions model.

## Version notes
- Not pinned here; CLI bundle and query packs release frequently and should be upgraded together.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official CodeQL CLI binaries repository publishes the CodeQL CLI bundles used to build and analyse databases. | https://github.com/github/codeql-cli-binaries | 2026-12-11 |
| `ev-002` | Official documentation explains creating a CodeQL database and analysing it with the CodeQL CLI. | https://codeql.github.com/docs/codeql-cli/getting-started-the-command-line-interface/ | 2026-12-11 |

**Unknowns:** Exact license terms for the CodeQL CLI bundle and permitted private/commercial use were not pinned in this entry; check GitHub licensing before local private-repo use. Exact latest stable CodeQL CLI bundle version was not pinned in this entry; bundles are released frequently and tied to query pack versions.
