---
schema_version: "2.0.0"
id: "tech:snyk-cli"
record_revision: 1
kind: "developer_tool"
name: "Snyk CLI"
aliases: ["snyk"]
summary: "Commercial developer security CLI (open-source client) scanning code, dependencies, containers, and IaC across Snyk's vulnerability intelligence."
primary_category: "quality-security"
subcategory: "supply-chain-security"
tags: ["security", "vulnerability-scanning", "sast", "containers", "iac", "cli-first"]
maintainer:
  name: "Snyk"
  type: "company"
  url: "https://snyk.io"
external_ids:
  purl: "pkg:npm/snyk"
  github_repo: "snyk/cli"
  npm_package: "snyk"
  context7_id: "/snyk/cli"
links:
  official_site: "https://snyk.io"
  documentation: "https://docs.snyk.io/"
  repository: "https://github.com/snyk/cli"
  changelog: "https://github.com/snyk/cli/releases"
  security_advisories: "https://github.com/snyk/cli/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Apache-2.0 open-source CLI client; scans run against Snyk's SaaS vulnerability intelligence under a Snyk account/plan (free tier available)."
  status: "verified"
  evidence_ids: ["ev-001", "ev-005"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0/month billed monthly for individual developers and small teams.
    - name: Team
      price_usd_month: 25
      summary: Starting at $25/month billed monthly for teams of up to 10 developers.
    - name: Enterprise
      price_usd_month: null
      summary: Credit-based platform for enterprise; buy credits and access any capability.
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained CLI on the 1.x line; v1.1309.1 verified on 2026-12-11 (GitHub release matches npm snyk latest)."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.1309.1"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want one CLI gating SCA dependencies, SAST code issues, container images, and IaC misconfigurations in CI."
      evidence_ids: ["ev-002"]
    - statement: "You need commercially backed vulnerability intelligence with fix advice for npm/PyPI/Go/Java ecosystems."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require fully offline/self-hosted scanning with no SaaS data sharing (prefer OSV-Scanner/Trivy)."
      evidence_ids: ["ev-002"]
    - statement: "You need artifact signing/provenance rather than vulnerability detection (use cosign)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Broad commercial coverage and fix guidance traded against SaaS dependency, account/seat costs, and sending manifest metadata to Snyk."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:osv-scanner"
    relation: "alternative_to"
    source_version_range: ">=1.1309"
    target_version_range: ">=2.0"
    conditions: "OSV-Scanner is free/open-data and offline-capable; Snyk CLI adds commercial SAST/IaC/container coverage via SaaS."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cosign"
    relation: "alternative_to"
    source_version_range: ">=1.1309"
    target_version_range: ">=3.1"
    conditions: "cosign proves provenance/integrity; Snyk finds known vulnerabilities and misconfigurations."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: ">=1.1309"
    target_version_range: null
    conditions: "Snyk publishes GitHub Actions and integrates SARIF results into code scanning."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: tech:sentry
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["snyk_api_token", "outbound_network", "workspace_read"]
  trust_notes: "CLI sends dependency manifests/metadata to Snyk SaaS for matching; review Snyk data-handling terms for sensitive repos and keep SNYK_TOKEN scoped and rotated."
evidence:
  - id: "ev-001"
    claim: "Snyk CLI v1.1309.1 is released on GitHub under the Apache-2.0 License (LICENSE file) and matches npm snyk latest."
    source_url: "https://github.com/snyk/cli/releases/tag/v1.1309.1"
    source_tier: "tier1_official_primary"
    version_scope: "1.1309.1"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Snyk documentation covers Open Source (SCA), Code (SAST), Container, and IaC scans from the CLI in CI."
    source_url: "https://docs.snyk.io/"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Snyk CLI lists versioned releases and changes."
    source_url: "https://github.com/snyk/cli/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Snyk CLI describes the product, its features, and intended use."
    source_url: "https://snyk.io"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-005"
    claim: "Official Snyk plans page lists Free at $0/month billed monthly, Team starting at $25/month billed monthly, and an enterprise credit-based platform priced by quote."
    source_url: https://snyk.io/plans/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: 2026-12-11
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:sentry for tech:snyk-cli: npm registry dependencies of snyk@1.1309.1: @sentry/node ^7.120.4 (source: https://registry.npmjs.org/snyk).'
    source_url: https://registry.npmjs.org/snyk
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Current plan limits (tests/month, repos) and per-product entitlements should be checked against your Snyk plan before gating CI."
spec:
  interface: "cli"
  install_methods: ["npm", "homebrew", "binary_release", "docker"]
  primary_workflows: ["dependency_vulnerability_scanning", "sast_code_scanning", "container_scanning", "iac_scanning"]
  config_files: [".snyk"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: true
---

# Snyk CLI

## Overview
The Snyk CLI (`snyk`) is the open-source Apache-2.0 client for Snyk's commercial security platform. Locally it enumerates dependencies, code, container images, and IaC files, then matches them against Snyk's vulnerability intelligence in the cloud. Scans cover open-source dependencies (SCA), SAST code issues, containers, and infrastructure-as-code misconfigurations, with SARIF/JUnit output for CI.

## When to use
- One CI gate across dependencies, code, containers, and IaC with commercial fix guidance.
- Teams already standardised on Snyk's dashboard, ticketing, and policy workflows.
- Developer-first scans locally (`snyk test`) mirroring CI behaviour.

## When to avoid
- Air-gapped/offline scanning requirements (choose OSV-Scanner/Trivy).
- Artifact signing and provenance, where cosign/Sigstore is the right tool.

## Installation and setup

```bash
npm install -g snyk@1.1309.1
snyk --version
snyk auth   # interactive login; in CI set SNYK_TOKEN instead
```

## Configuration and usage

```bash
# Dependency vulnerabilities from the lockfile/manifests
snyk test

# Scan a container image you built
snyk container test my-app:latest

# Infrastructure-as-Code misconfigurations
snyk iac test --path=infra/

# Emit SARIF for GitHub code scanning
snyk test --sarif-file-output=snyk.sarif
```

Policy/ignore rules live in `.snyk`; monitor mode (`snyk monitor`) registers projects with the Snyk org for continuous tracking.

## Limitations and trade-offs
- Requires a Snyk account and outbound API access; usage is plan-metered.
- Manifest/metadata leaves your network for matching, even though source is not uploaded for SCA scans.
- Findings still need triage: severity alone does not equal exploitability in your runtime.

## Security and trust
- Keep `SNYK_TOKEN` scoped per-CI-environment and rotate it like any cloud credential.
- Review `.snyk` ignore rules in PRs; expiring ignores prevent permanent blind spots.
- Confirm data-processing terms before scanning restricted/confidential repositories.

## Version notes
- `v1.1309.1` is the latest verified stable release as of 2026-12-11 (GitHub release and npm `snyk` latest agree).
- This record substitutes for Socket CLI: Socket's GitHub release line (`v1.1.146`) diverges from its npm `latest` (`1.23.0`) with an aggregate NOASSERTION licence, so Snyk was the cleanly verifiable candidate.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v1.1309.1`, Apache-2.0 licence | GitHub releases / LICENSE | 2026-12-11 |
| `ev-002` | SCA/SAST/container/IaC scanning | docs.snyk.io | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |
| `ev-005` | Snyk Free, Team and Enterprise plan prices | Snyk plans and pricing | 2026-12-11 |

**Unknowns:** Per-plan scan entitlements should be checked against the current plan.
