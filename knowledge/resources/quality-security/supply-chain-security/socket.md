---
schema_version: "2.0.0"
id: "tech:socket"
record_revision: 2
kind: "developer_tool"
name: "Socket CLI"
aliases: ["@socketsecurity/cli"]
summary: "Socket CLI is the Socket.dev command-line client for scanning project dependencies for vulnerabilities, malware indicators, and supply-chain risks locally and in CI."
primary_category: "quality-security"
subcategory: "supply-chain-security"
tags: ["security", "vulnerability-scanning", "cli-first", "ci-cd", "javascript"]
maintainer:
  name: "Socket"
  type: "company"
  url: "https://socket.dev"
external_ids:
  github_repo: "SocketDev/socket-cli"
links:
  official_site: "https://socket.dev"
  documentation: https://socket.dev/npm/package/socket
  repository: "https://github.com/SocketDev/socket-cli"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/SocketDev/socket-cli/security/advisories"
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Socket hosted/API tiers are separate from the CLI source; pricing was not pinned in this entry."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0 per dev seat/month; 1 dev seat, 1,000 scans/month, 500 API requests, and attack coverage of 2.
    - name: Team
      price_usd_month: 25
      summary: $25 per dev seat/month; from 5 dev seats, 5,000 scans/month, 2,500 API requests, and unlimited attack coverage.
    - name: Business
      price_usd_month: 50
      summary: $50 per dev seat/month; from 20 dev seats, unlimited scans/month, 10,000 API requests, and unlimited attack coverage.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; custom dev seats, unlimited scans/month and API requests, and unlimited attack coverage.
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Some scans require a Socket API key/network service; command surface varies by CLI major."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.1.146"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2026-07-24"
fit:
  use_when:
    - statement: "A team wants dependency supply-chain scanning (malware signals, typosquats, install-script risks) in local workflows and CI gates."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Fully offline/air-gapped dependency auditing, or teams cannot send dependency metadata to a hosted service."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast, developer-friendly supply-chain signals beyond CVE lists, balanced against hosted-service/API-key dependency."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:snyk-cli"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Socket CLI supply-chain scanning with Snyk CLI dependency testing."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:osv-scanner"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Socket's risk signals with OSV-Scanner's open vulnerability database scanning."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Socket CLI scans project dependencies in CI pipelines, including GitHub Actions workflows."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "api_key"]
  trust_notes: "Some scans require a Socket API key and send dependency metadata to Socket services; review what leaves your machine, especially for private repos."
evidence:
  - id: "ev-001"
    claim: "Socket CLI source is published on GitHub; its exact licence terms were not pinned in this entry."
    source_url: "https://github.com/SocketDev/socket-cli"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "The Socket CLI repository presents the CLI for scanning dependencies and audit packages from a terminal or CI."
    source_url: "https://github.com/SocketDev/socket-cli"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official SocketDev/socket-cli release v1.1.146 confirms latest stable version 1.1.146."
    source_url: "https://github.com/SocketDev/socket-cli/releases/tag/v1.1.146"
    source_tier: "tier1_official_primary"
    version_scope: "1.1.146"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official SocketDev/socket-cli LICENSE file contains MIT License terms for Socket CLI."
    source_url: "https://raw.githubusercontent.com/SocketDev/socket-cli/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official SocketDev/socket-cli repository presents the CLI for scanning dependencies and audit packages from a terminal or CI."
    source_url: "https://github.com/SocketDev/socket-cli"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official SocketDev/socket-cli releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/SocketDev/socket-cli/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: context draft applied to tech:socket: pricing.tiers (source: https://socket.dev/pricing).'
    source_url: https://socket.dev/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable Socket CLI version was not pinned in this entry; check the repository/releases before pinning."
  - "Exact licence terms for the CLI were not pinned here; confirm them in the repository if that matters for redistribution."
  - "Current npm package/bin naming and subcommands vary by CLI major; verify with --help for your pinned version."
spec:
  interface: "cli"
  install_methods: ["npm_global", "npx"]
  primary_workflows: ["dependency_scan", "supply_chain_risk_scan", "ci_gate"]
  config_files: []
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Socket CLI

## Overview
Socket CLI is Socket.dev's command-line client for supply-chain security. It scans a project's dependencies (starting with JavaScript/npm ecosystems) for known vulnerabilities and malware/risk indicators, can gate CI installs, and reports risky packages with fix guidance.

## When to use
- CI gates that fail builds introducing malware-flagged or high-risk transitive dependencies.
- Local developer workflows auditing a lockfile before committing a dependency change.

## When to avoid
- Air-gapped environments that cannot reach Socket's hosted service or cannot share dependency metadata.
- Replacing lockfile review: treat CLI verdicts as signals to inspect, not proof a package is safe.

## Installation and setup
Install the Socket CLI globally from npm:

```bash
npm install -g @socketsecurity/cli
socket --help
```

## Configuration and usage
Authenticate where required, then scan the current project:

```
socket login
socket scan
```

In CI, follow the pinned version's `--help`/docs for scan/CI subcommands and API-key handling.

## Limitations and trade-offs
- Hosted scanning means dependency metadata leaves your environment; confirm data-handling terms for private code.
- Coverage is ecosystem-dependent; non-JS stacks may need complementary scanners such as OSV-Scanner/Trivy.

## Security and trust
- Protect your Socket API key like any CI secret; scope it to the repositories/jobs that need it.
- Review flagged packages manually - risk signals and false positives both occur in supply-chain tooling.

## Version notes
- Socket CLI majors change command surfaces and package names; verify `--help` output for the version you pin.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Socket CLI source is published on GitHub; its exact licence terms were not pinned in this entry. | https://github.com/SocketDev/socket-cli | 2026-12-11 |
| `ev-002` | The Socket CLI repository presents the CLI for scanning dependencies and audit packages from a terminal or CI. | https://github.com/SocketDev/socket-cli | 2026-12-11 |

**Unknowns:** Exact latest stable Socket CLI version was not pinned in this entry; check the repository/releases before pinning. Exact licence terms for the CLI were not pinned here; confirm them in the repository if that matters for redistribution. Current npm package/bin naming and subcommands vary by CLI major; verify with --help for your pinned version.
