---
schema_version: "2.0.0"
id: "tech:codecov"
record_revision: 2
kind: "cloud_service"
name: "Codecov"
aliases: ["codecov-io"]
summary: "Codecov is a hosted code-coverage service that uploads test coverage reports from CI, merges them across jobs, and comments on pull requests with coverage diffs and flags."
primary_category: "quality-security"
subcategory: "static-analysis-typing"
tags: ["managed-saas", "free-tier", "testing", "ci-cd", "code-review", "api-first"]
maintainer:
  name: "Codecov"
  type: "company"
  url: "https://about.codecov.io"
external_ids:
  github_repo: "codecov/codecov-cli"
links:
  official_site: "https://about.codecov.io"
  documentation: "https://docs.codecov.com/docs"
  repository: "https://github.com/codecov/codecov-cli"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/codecov/codecov-cli/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Hosted service with free tiers for qualifying open-source/small use; exact current limits were not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free. For open-source projects or single-user teams with small private repos; 1 user and up to 250 private-repo uploads per month, with unlimited public-repo uploads.
    - name: Team
      price_usd_month: 5
      summary: $5 per user/month. Limited to 10 users; up to 2,500 private-repo uploads per month and unlimited public-repo uploads.
    - name: Pro
      price_usd_month: 12
      summary: $12 per user/month. For any-sized team; unlimited users and uploads.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; custom user limit and unlimited private- and public-repo uploads.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python", "JavaScript", "Go", "Java"]
software_status:
  state: "active"
  replaced_by: null
  note: "CI uploads via the Codecov CLI/uploader; PR comments show coverage diffs, flags/components split reports."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "11.3.2"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2023-02-28"
    - major: '9'
      status: unknown
      released_at: "2024-11-13"
    - major: '10'
      status: unknown
      released_at: "2025-01-16"
    - major: '11'
      status: current
      released_at: "2026-04-21"
fit:
  use_when:
    - statement: "A team wants PR-level coverage diffs, per-flag/component coverage, and historical trends without operating a coverage server."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Environments where coverage reports/source-derived data cannot leave the network and no self-hosted option is licensed."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Polished PR reporting and CI integrations, balanced against sending coverage data to a hosted service and tier limits."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:sonarqube"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Codecov hosted coverage reporting with SonarQube self-hosted quality gates."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:semgrep"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Codecov reports coverage while Semgrep scans code patterns; compare when scoping quality tooling."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The official Codecov GitHub Action uploads coverage reports from GitHub Actions workflows."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "ci_token", "repo_access"]
  trust_notes: "Coverage reports are uploaded to Codecov from CI; review data-handling terms, protect upload tokens, and self-host only under an appropriate plan if required."
evidence:
  - id: "ev-001"
    claim: "Codecov's hosted coverage service is a commercial offering by Codecov; its CLI source is published on GitHub without an SPDX licence pinned here."
    source_url: "https://github.com/codecov/codecov-cli"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Codecov documentation describes uploading coverage from CI and reporting diffs/flags in pull requests."
    source_url: "https://docs.codecov.com/docs"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official codecov/codecov-cli release v11.3.2 confirms latest stable version 11.3.2."
    source_url: "https://github.com/codecov/codecov-cli/releases/tag/v11.3.2"
    source_tier: "tier1_official_primary"
    version_scope: "11.3.2"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official codecov/codecov-cli releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/codecov/codecov-cli/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:codecov: pricing.tiers (source: https://about.codecov.io/pricing/).'
    source_url: https://about.codecov.io/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official Codecov GitHub Action README describes uploading coverage reports to Codecov from GitHub Actions workflows."
    source_url: "https://github.com/codecov/codecov-action/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Codecov CLI version was not pinned in this entry; check GitHub releases before pinning."
  - "Current free-tier limits and self-hosted availability were not pinned here; confirm on codecov.io pricing/docs."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["rest"]
  auth_methods: ["token", "oauth"]
---

# Codecov

## Overview
Codecov is a SaaS code-coverage platform. CI jobs run tests locally, generate coverage reports (lcov, cobertura, etc.), and upload them with the Codecov CLI/uploader; Codecov merges reports across jobs/flags, stores history, and posts per-pull-request coverage diffs with configurable checks.

## When to use
- Multi-job CI needing merged coverage, per-component flags, and PR diff comments.
- Open-source projects using free tiers for public coverage badges/reports.

## When to avoid
- Regulated/private codebases that cannot send coverage data to a hosted service.
- Teams needing only a local coverage percentage with no PR reporting.

## Installation and setup
Install the Codecov CLI/uploader in CI (versions change; pin in your pipeline):

```bash
curl -Os https://uploader.codecov.io/latest/linux/codecov
chmod +x codecov
./codecov --version
```

## Configuration and usage
Upload a report from CI and store token via secret:

```
./codecov -f coverage/lcov.info -F backend -Z
# codecov.yml: coverage.status.project.default.threshold, flags/components, parsers
```

Use `codecov.yml` to set patch/project thresholds and carryforward flags for partial CI runs.

## Limitations and trade-offs
- Coverage uploaded is only as good as testers' report generation; merge/carryforward gaps skew percentages.
- Hosted free-tier limits and private-repo terms change; budget accordingly.

## Security and trust
- Upload tokens are CI secrets; scope them per repo and never commit them.
- Confirm what coverage metadata (filenames, line hits) leaves your network for private repos.

## Version notes
- CLI/uploader and service features evolve frequently; pin the uploader in CI and re-check `codecov.yml` schema on change.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Codecov's hosted coverage service is a commercial offering by Codecov; its CLI source is published on GitHub without an SPDX licence pinned here. | https://github.com/codecov/codecov-cli | 2026-12-11 |
| `ev-002` | Official Codecov documentation describes uploading coverage from CI and reporting diffs/flags in pull requests. | https://docs.codecov.com/docs | 2026-12-11 |

**Unknowns:** Exact latest stable Codecov CLI version was not pinned in this entry; check GitHub releases before pinning. Current free-tier limits and self-hosted availability were not pinned here; confirm on codecov.io pricing/docs.
