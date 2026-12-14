---
schema_version: "2.0.0"
id: "tech:github-actions"
record_revision: 2
kind: "cloud_service"
name: "GitHub Actions"
aliases:
  - "GHA"
summary: "Event-driven CI/CD and repository automation platform integrated into GitHub supporting matrix builds, OIDC cloud auth, reusable workflows, and self-hosted runners."
primary_category: "infrastructure-ops"
subcategory: "ci-cd"
tags:
  - "managed-saas"
  - "free-tier"
  - "ci-cd"
  - "security"
maintainer:
  name: "GitHub"
  type: "company"
  url: "https://github.com"
external_ids:
  context7_id: "/actions/runner"
  github_repo: "actions/runner"
links:
  official_site: "https://github.com/features/actions"
  documentation: "https://docs.github.com/en/actions"
  repository: "https://github.com/actions/runner"
  pricing: "https://docs.github.com/en/billing/managing-billing-for-products/about-billing-for-github-actions"
  security_advisories: "https://docs.github.com/en/actions/security-for-github-actions"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids:
    - "ev-001"
pricing:
  model: "freemium"
  summary: "Standard hosted runners are free for public open-source repositories; private repos include monthly free minutes with per-minute overage."
  status: "verified"
  evidence_ids:
    - "ev-002"
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free; unlimited public/private repositories, 2,000 CI/CD minutes/month, and 500MB of Packages storage.
    - name: Team
      price_usd_month: 4
      summary: $4 per user/month; 3,000 CI/CD minutes/month and 2GB of Packages storage.
    - name: Enterprise
      price_usd_month: 21
      summary: $21 per user/month; 50,000 CI/CD minutes/month and 50GB of Packages storage.
platforms:
  - "linux"
  - "macos"
  - "windows"
  - "cloud"
languages:
  - "YAML"
  - "Bash"
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted service continuously updated; open-source runner agent maintained in actions/runner."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "rolling"
  latest_stable: "rolling"
  recommended_version: "pin third-party actions to full commit SHA"
  minimum_supported: null
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: "2019-10-05"
fit:
  use_when:
    - statement: "Your source code lives on GitHub and you want pull-request quality gates (lint, typecheck, tests, OSV security scans, releases) with zero separate CI server."
      evidence_ids:
        - "ev-001"
        - "ev-002"
  avoid_when:
    - statement: "Your repositories are hosted outside GitHub or require complex air-gapped on-premise build pipelines without GitHub connectivity."
      evidence_ids:
        - "ev-001"
  tradeoffs:
    - statement: "Tight native GitHub PR integration and free public-repo runners trade off against YAML debugging friction and third-party action supply-chain risk."
      evidence_ids:
        - "ev-001"
relationships:
  - target_id: "tech:osv-scanner"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Runs OSV-Scanner on pull requests and schedules to block known dependency vulnerabilities."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Builds and publishes OCI images to GHCR or external registries with OIDC signing."
    status: "verified"
    evidence_ids:
      - "ev-001"
  - target_id: "tech:gh-cli"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The gh CLI manages GitHub Actions workflows and runs through the GitHub API."
    status: "verified"
    evidence_ids:
      - "ev-001"
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: 6.5
  permissions_required:
    - "explicit_workflow_permissions"
    - "oidc_id_token_optional"
  trust_notes: "Pin third-party actions to full 40-char commit SHAs, declare minimal permissions: { contents: read }, and never use pull_request_target with untrusted fork checkouts."
evidence:
  - id: "ev-001"
    claim: "GitHub Actions official documentation and actions/runner (MIT) specify YAML workflows, OIDC auth, and security hardening guidance."
    source_url: "https://docs.github.com/en/actions"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-01"
  - id: "ev-002"
    claim: "GitHub Actions billing documentation specifies free standard runner usage for public repositories and metered minutes for private repositories."
    source_url: "https://docs.github.com/en/billing/managing-billing-for-products/about-billing-for-github-actions"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-01"
  - id: "ev-003"
    claim: "Official GitHub Actions documentation explains workflows, events, jobs, steps, and runners."
    source_url: "https://docs.github.com/en/actions/using-workflows/about-workflows"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official GitHub Actions security documentation covers hardening workflows, permissions, and OIDC security practices."
    source_url: "https://docs.github.com/en/actions/security-for-github-actions"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:github-actions: versions.tracked_majors (source: https://github.com/actions/runner/releases).'
    source_url: https://github.com/actions/runner/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:github-actions: pricing.tiers (source: https://github.com/pricing).'
    source_url: https://github.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact per-minute pricing for larger GPU/ARM hosted runners changes periodically; verify on GitHub billing docs."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles:
    - "YAML workflows"
    - "REST"
    - "Webhooks"
  auth_methods:
    - "GITHUB_TOKEN"
    - "OIDC"
    - "Secrets"
  regions_summary: "GitHub-managed global runner pools or user-managed self-hosted runners"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Free standard runners for public repos; monthly included minutes on private repos"
  data_portability: "Workflow YAML is GitHub-specific; isolate build logic in package scripts so CI stays portable"
---

# GitHub Actions

## Overview
GitHub Actions is GitHub's native CI/CD and workflow automation service. Workflows live in `.github/workflows/*.yml`, trigger on GitHub events (pushes, pull requests, schedules, releases), and execute on GitHub-hosted or self-hosted runners.

## When to use
- Running automated lint, typecheck, test, security scanning, and release pipelines directly on GitHub pull requests.
- Open-source repositories taking advantage of free standard Linux/macOS/Windows runners and keyless OIDC provenance signing.

## When to avoid
- Codebases hosted on self-managed GitLab/Bitbucket/Forgejo instances.
- Workloads requiring heavy interactive local pipeline replay without external tools.

## Installation and setup
Create `.github/workflows/ci.yml` in your repository with explicit least-privilege `permissions`.

## Configuration and usage
```yaml
name: CI
on: [push, pull_request]
permissions:
  contents: read
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: "22", cache: "npm" }
      - run: npm ci && npm test
```

## Limitations and trade-offs
- **Supply-chain exposure:** Unpinned tags (`@v1`) in third-party actions can be retargeted if an upstream maintainer account is compromised.
- **Vendor coupling:** Keep build and validation steps inside `package.json` / shell scripts rather than complex inline YAML logic.

## Security and trust
- Always declare top-level `permissions: { contents: read }`.
- Pin third-party actions to full commit SHAs and prefer OIDC federation over long-lived cloud API keys.
- Avoid `pull_request_target` when checking out untrusted fork code.

## Version notes
- Hosted service operates on a rolling release model; open-source runner agent lives at `https://github.com/actions/runner`.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Actions workflows, runner MIT license, security hardening | docs.github.com/en/actions | 2026-12-01 |
| `ev-002` | Public-repo free runners and private-repo billing | GitHub Actions Billing Docs | 2026-12-01 |
| `ev-003` | Workflows, events, jobs, and runners | Actions about workflows | 2026-12-11 |
| `ev-004` | Workflow hardening and OIDC | Actions security docs | 2026-12-11 |

**Unknowns:** Per-minute surcharges for larger ARM/GPU runners vary; verify in GitHub billing documentation.
