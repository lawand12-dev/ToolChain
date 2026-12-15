---
schema_version: "2.0.0"
id: "tech:mockoon"
record_revision: 2
kind: "developer_tool"
name: "Mockoon"
aliases: ["mockoon mock api"]
summary: "Local API mocking tool with desktop, CLI, and server modes that serves configurable mock REST endpoints from environment JSON files."
primary_category: "developer-tools"
subcategory: "api-dev-clients"
tags: ["open-source", "api-client", "testing", "local-first", "desktop", "cross-platform"]
maintainer:
  name: "Mockoon contributors"
  type: "community"
  url: "https://github.com/mockoon"
external_ids:
  github_repo: "mockoon/mockoon"
links:
  official_site: "https://mockoon.com/"
  documentation: "https://github.com/mockoon/mockoon/blob/main/README.md"
  repository: "https://github.com/mockoon/mockoon"
  changelog: "https://github.com/mockoon/mockoon/releases"
license:
  spdx: "MPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Open-source core is free; Mockoon Pro adds commercial features on top of the free tool."
  status: "verified"
  tiers:
    - name: Team plan
      price_usd_month: null
      summary: €10/license/month, billed annually at €120/license/year; annual billing, minimum 5 licenses. Each license is assignable to one user seat or one mock instance.
    - name: Enterprise plan
      price_usd_month: null
      summary: Custom/contact-sales pricing; includes Team plan features, with optional managed cloud deployment and custom bandwidth, hosting, regions, and SLA.
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "JavaScript"]
software_status:
  state: "active"
  note: "Runs mock REST servers from portable environment files in a desktop app, library, CLI, and deployable images."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "9.11.0"
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2018-08-07'
    - major: '1'
      status: eol
      released_at: '2018-08-24'
      snapshot_path: "knowledge/versions/tech-mockoon/1.md"
      migration_url: "https://api.github.com/repos/mockoon/mockoon/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2023-04-28'
      snapshot_path: "knowledge/versions/tech-mockoon/3.md"
      migration_url: "https://api.github.com/repos/mockoon/mockoon/releases?per_page=100&page=1"
    - major: '4'
      status: eol
      released_at: '2023-07-24'
      snapshot_path: "knowledge/versions/tech-mockoon/4.md"
      migration_url: "https://api.github.com/repos/mockoon/mockoon/releases?per_page=100&page=1"
    - major: '5'
      status: unknown
      released_at: '2023-10-02'
    - major: '6'
      status: unknown
      released_at: '2023-11-29'
    - major: '7'
      status: unknown
      released_at: '2024-03-04'
    - major: '8'
      status: unknown
      released_at: '2024-04-02'
    - major: '9'
      status: current
      released_at: '2024-10-25'
fit:
  use_when:
    - {statement: "You need a shareable mock API server for a frontend team before the backend exists, without writing handler code.", evidence_ids: ["ev-002"]}
    - {statement: "You prototype endpoints in a GUI and export the same environment JSON to CLI and CI.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You test in-process with code-level handlers and want MSW-style interception inside app tests.", evidence_ids: ["ev-002"]}
    - {statement: "You need to exercise the real backend's persistence and webhooks end-to-end.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Code-free configurable mock servers from portable JSON environments, traded against mock drift from the real API.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:bruno", relation: "alternative_to", conditions: "Both work developer-side with HTTP APIs; Mockoon serves mock responses, Bruno sends real requests from collections.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:msw", relation: "alternative_to", conditions: "Both mock APIs for development; Mockoon runs a standalone configurable server, MSW intercepts requests in app code and tests.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Run Mockoon CLI via the official mockoon/cli Docker image for headless, CI, or cloud deployments."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "network_service"
  permissions_required: ["network_listen", "filesystem_read", "filesystem_write"]
  trust_notes: "Mockoon response templating and callbacks execute when serving; only load environment files from trusted sources and bind locally by default."
evidence:
  - {id: "ev-001", claim: "The official mockoon/mockoon repository publishes Mockoon under the Mozilla Public License 2.0 terms.", source_url: "https://github.com/mockoon/mockoon", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Mockoon README describes the desktop app, CLI, environments, and running mock REST APIs locally.", source_url: "https://github.com/mockoon/mockoon/blob/main/README.md", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official mockoon/mockoon release v9.11.0 confirms latest stable version 9.11.0.", source_url: "https://github.com/mockoon/mockoon/releases/tag/v9.11.0", source_tier: "tier1_official_primary", version_scope: "9.11.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mockoon/mockoon releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/mockoon/mockoon/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:mockoon: pricing.tiers (source: https://mockoon.com/pricing/).'
    source_url: https://mockoon.com/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-006"
    claim: "Official mockoon/mockoon releases page lists versioned releases with publication dates."
    source_url: "https://github.com/mockoon/mockoon/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Mockoon README states the Mockoon CLI is available as an official Docker image (mockoon/cli) and recommends the Docker image for cloud functions and serverless environments."
    source_url: "https://raw.githubusercontent.com/mockoon/mockoon/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one."
  - "Free versus Pro feature boundaries change over time; verify current terms before standardising on Pro features."
spec:
  interface: "gui"
  install_methods: ["homebrew", "winget", "binary_release", "npm", "docker"]
  primary_workflows: ["api_mocking", "local_mock_server", "contract_prototyping"]
  config_files: ["mockoon-environment.json"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Mockoon

## Overview
Mockoon is a local API mocking tool that serves configurable mock REST endpoints defined in portable environment JSON files. It offers a desktop GUI for designing routes, responses, and templating, plus CLI and server modes so the same mocks can run in CI, containers, and team demos without any code.

## When to use
- You need a shareable mock API server for a frontend team before the backend exists, without writing handler code.
- You prototype endpoints in a GUI and export the same environment JSON to CLI and CI.

## When to avoid
- You test in-process with code-level handlers and want MSW-style interception inside app tests.
- You need to exercise the real backend's persistence and webhooks end-to-end.

## Installation and setup
Install the desktop app or the CLI:
```bash
brew install --cask mockoon
npm install -g @mockoon/cli
```

## Configuration and usage
Once environments are exported as JSON, run them headlessly and call them like a real API:
```bash
mockoon-cli start --data ./mockoon-environment.json --port 3001
curl http://localhost:3001/users
```

## Limitations and trade-offs
- Mocks drift from the real API; keep contract tests against a real backend in the pipeline.
- Advanced behaviours (templating, callbacks, proxies) need JSON-environment care to stay reviewable.
- Pro features are commercial; confirm which capabilities your team may rely on.

## Security and trust
- Bind mock servers to localhost unless a deliberate shared demo needs otherwise; mocks can echo templated secrets.
- Treat imported environment JSON as code: response helpers and callbacks can execute logic when serving.

## Version notes
- Exact latest stable release was not pinned for this record; releases are published on GitHub (MPL-2.0 core).
- Environment file formats evolve; round-trip files through your pinned Mockoon version in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Mockoon repository and MPL-2.0 licence | github.com | 2026-12-11 |
| `ev-002` | Official Mockoon README | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check GitHub releases before citing one. Free versus Pro feature boundaries change over time; verify current terms before standardising on Pro features.
