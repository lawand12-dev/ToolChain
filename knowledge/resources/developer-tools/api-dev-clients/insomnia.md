---
schema_version: "2.0.0"
id: "tech:insomnia"
record_revision: 1
kind: "developer_tool"
name: "Insomnia"
aliases: ["Insomnia REST client", "Kong Insomnia"]
summary: "Apache-2.0 open-source API development client by Kong for designing, debugging, and testing REST, GraphQL, gRPC, and WebSocket APIs with Git-syncable projects."
primary_category: "developer-tools"
subcategory: "api-dev-clients"
tags: ["open-source", "api-first", "desktop", "graphql", "rpc", "typescript"]
maintainer:
  name: "Kong, Inc."
  type: "company"
  url: "https://konghq.com"
external_ids:
  github_repo: "kong/insomnia"
  context7_id: "/kong/insomnia"
links:
  official_site: "https://insomnia.rest"
  documentation: "https://docs.insomnia.rest"
  repository: "https://github.com/kong/insomnia"
  changelog: "https://github.com/kong/insomnia/releases"
  pricing: "https://insomnia.rest/pricing"
  security_advisories: "https://github.com/kong/insomnia/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Apache-2.0 open-source desktop client is free; Kong's hosted sync, team, and enterprise features are sold as paid tiers."
  status: "verified"
  evidence_ids: ["ev-001", "ev-005"]
  tiers:
    - name: "Essentials"
      price_usd_month: 0
      summary: "Free per user per month with Git Sync projects for up to 3 users."
    - name: "Pro"
      price_usd_month: 12
      summary: "$12 per user per month with unlimited users and role-based access control."
    - name: "Enterprise"
      price_usd_month: 45
      summary: "$45 per user per month for many teams, self-serve up to 50 users."
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "GraphQL", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained by Kong; core@13.5.0 verified on 2026-12-11 via GitHub releases (monorepo product builds)."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "13.5.0"
  lts: null
  tracked_majors:
    - major: "13"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want a polished cross-platform GUI client covering REST, GraphQL, gRPC, and WebSocket debugging in one tool."
      evidence_ids: ["ev-002"]
    - statement: "Your team wants OpenAPI-driven design-first workflows, mock servers, and Git-synced projects alongside ad-hoc requests."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require a fully offline, no-account GUI with every feature in the free build (some sync/collaboration features are paid)."
      evidence_ids: ["ev-002"]
    - statement: "Your primary workflow is collections-as-code in Git with headless CLI assertions in CI."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Broad protocol support and design tooling trade off against an Electron footprint and a free/paid feature boundary that shifts between releases."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:bruno"
    relation: "alternative_to"
    source_version_range: ">=13.0"
    target_version_range: ">=4.0"
    conditions: "Both test APIs locally; Insomnia centers GUI projects/sync, Bruno centers plain-text .bru files in Git with a headless CLI."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:fastapi"
    relation: "works_with"
    source_version_range: ">=13.0"
    target_version_range: null
    conditions: "Imports FastAPI OpenAPI schemas into Insomnia projects for endpoint testing and mock generation."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:vscode"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Insomnia provides VS Code integration for editing and sending API requests from the editor."
    status: "verified"
    evidence_ids: ["ev-004"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "workspace_read_write"]
  trust_notes: "Environment/sub-environment variables can hold tokens; use Git sync only on repos with secret-scanning, and keep production credentials in rarely-synced local environments."
evidence:
  - id: "ev-001"
    claim: "Insomnia core@13.5.0 is published on GitHub under Apache-2.0."
    source_url: "https://github.com/kong/insomnia/releases/tag/core@13.5.0"
    source_tier: "tier1_official_primary"
    version_scope: "13.5.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Insomnia documentation covers REST/GraphQL/gRPC/WebSocket clients, environments, Git sync, mock servers, and OpenAPI import."
    source_url: "https://docs.insomnia.rest"
    source_tier: "tier1_official_primary"
    version_scope: "13.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Insomnia lists versioned releases and changes."
    source_url: "https://github.com/kong/insomnia/releases"
    source_tier: "tier1_official_primary"
    version_scope: "13.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Insomnia describes the product, its features, and intended use."
    source_url: "https://insomnia.rest"
    source_tier: "tier1_official_primary"
    version_scope: "13.x"
    observed_at: "2026-12-11"
  - id: "ev-005"
    claim: "Official Insomnia pricing page lists Essentials free, Pro at $12 per user per month, and Enterprise at $45 per user per month."
    source_url: "https://insomnia.rest/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
unknowns:
  - "Exact free-vs-paid feature boundary (cloud sync seats, SSO, enterprise controls) for 13.x should be checked on insomnia.rest/pricing."
spec:
  interface: "gui"
  install_methods: ["homebrew", "winget", "scoop", "apt", "flatpak", "binary_release"]
  primary_workflows: ["api_request_testing", "api_design", "mock_server", "environment_management"]
  config_files: ["insomnia workspace/project storage"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Insomnia

## Overview
Insomnia is Kong's Apache-2.0 API development client for REST, GraphQL, gRPC, and WebSocket APIs. The desktop app organizes work into projects/workspaces with environments (including sub-environments for secrets), collections of requests, design documents generated from OpenAPI specs, and mock servers. Projects can sync to Git repositories or Kong's cloud; the open-source core covers local debugging, while hosted collaboration and enterprise identity features are paid.

## When to use
- GUI-first API debugging across REST, GraphQL, gRPC, and realtime protocols in one app.
- Design-first development: maintain OpenAPI specs in Insomnia, generate requests/mocks from them.
- Teams that want Git-synced projects with environment separation for local/staging secrets.

## When to avoid
- Headless CI assertion runs as the main workflow (use Bruno CLI or HTTP test code instead).
- Environments where an Electron GUI and optional Kong account are unacceptable.

## Installation and setup
Install the desktop app for the pinned `core@13.5.0` release line — via your package manager or the GitHub release page:

```bash
# macOS (Homebrew)
brew install --cask insomnia

# Windows (winget)
winget install Kong.Insomnia
```

Verify the installed build reports 13.5.0 in About; for managed rollouts pin the exact release asset from `https://github.com/kong/insomnia/releases/tag/core@13.5.0` instead of tracking latest.

## Configuration and usage
Create a project per API, an environment per stage, and drive requests with template tags:

```text
GET {{ _.base_url }}/health
Authorization: Bearer {{ _.api_token }}

test("health ok", () => {
  expect(res.status).toBe(200);
});
```

Use sub-environments for secrets (`api_token` never committed to Git sync), import the backend's OpenAPI document to scaffold requests, and enable a mock server route set when the backend is not ready. Git sync stores the project as YAML in your repository so request changes review like code.

## Limitations and trade-offs
- Electron memory footprint is larger than terminal clients.
- Cloud sync, team roles, and SSO sit behind paid tiers; the free build is fully usable locally but collaboration features vary by release.
- Scripting/assertion depth differs from Bruno's CLI-first model; CI execution needs extra glue.

## Security and trust
- Keep tokens in sub-environments excluded from Git sync; enable secret scanning on synced repos.
- Treat imported OpenAPI specs from untrusted services as data only — Insomnia does not execute spec content, but generated requests can still hit arbitrary URLs.
- Track advisories at `https://github.com/kong/insomnia/security/advisories`.

## Version notes
- `core@13.5.0` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, Apache-2.0).
- The monorepo ships product builds under `core@` tags; pin that exact tag for managed installs.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `core@13.5.0` and `Apache-2.0` license | GitHub release + license | 2026-12-11 |
| `ev-002` | Multi-protocol client, environments, Git sync, mocks | docs.insomnia.rest | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Free-vs-paid feature boundary for 13.x should be verified on insomnia.rest/pricing.
