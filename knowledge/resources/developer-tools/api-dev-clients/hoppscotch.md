---
schema_version: "2.0.0"
id: "tech:hoppscotch"
record_revision: 2
kind: "developer_tool"
name: "Hoppscotch"
aliases: ["Hoppscotch API client"]
summary: "MIT-licensed open-source API development client for REST, GraphQL, and realtime protocols in the browser or self-hosted, with environments, collections, and team sync."
primary_category: "developer-tools"
subcategory: "api-dev-clients"
tags: ["open-source", "api-first", "api-client", "self-hosted", "typescript", "free-tier"]
maintainer:
  name: "Hoppscotch Contributors"
  type: "community"
  url: "https://hoppscotch.io"
external_ids:
  github_repo: "hoppscotch/hoppscotch"
  npm_package: "@hoppscotch/cli"
  context7_id: "/hoppscotch/hoppscotch"
links:
  official_site: "https://hoppscotch.io"
  documentation: "https://docs.hoppscotch.io"
  repository: "https://github.com/hoppscotch/hoppscotch"
  changelog: "https://github.com/hoppscotch/hoppscotch/releases"
  pricing: "https://hoppscotch.io/pricing"
  security_advisories: "https://github.com/hoppscotch/hoppscotch/security/advisories"
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "MIT-licensed core is free to use and self-host; Hoppscotch Cloud adds free and paid tiers for hosted sync, teams, and enterprise features."
  status: "verified"
  evidence_ids: ["ev-001", "ev-005"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0 forever for individuals and small teams, billed annually plan period.
    - name: Business
      price_usd_month: 6
      summary: $6 per user/month billed annually for teams and organizations.
    - name: Enterprise
      price_usd_month: 11
      summary: $11 per user/month billed annually with advanced security and support.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
languages: ["TypeScript", "GraphQL", "HTTP/JSON"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained with calendar-versioned releases; 2026.11.1 verified on 2026-12-11 via GitHub releases and Docker Hub tag."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "calver"
  latest_stable: "2026.11.1"
  lts: null
  tracked_majors:
    - major: "2026.11"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want a lightweight browser-first API client for REST/GraphQL/realtime debugging without installing a native app per developer."
      evidence_ids: ["ev-002"]
    - statement: "You want to self-host an API client inside your VPC so internal endpoints and collections never touch a vendor cloud."
      evidence_ids: ["ev-001", "ev-002"]
  avoid_when:
    - statement: "You insist API collections live as plain-text files in Git with CLI-run CI assertions as the primary workflow (Bruno fits better)."
      evidence_ids: ["ev-002"]
    - statement: "Your policy forbids browser-based tools for credential-bearing API testing."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Zero-install browser access and realtime protocol breadth trade off against cloud-sync convenience versus Git-native collection storage."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:bruno"
    relation: "alternative_to"
    source_version_range: ">=2026.11"
    target_version_range: ">=4.0"
    conditions: "Both are API dev clients; Hoppscotch is browser/self-hosted with cloud sync, Bruno stores .bru collections in Git."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:fastapi"
    relation: "works_with"
    source_version_range: ">=2026.11"
    target_version_range: null
    conditions: "Imports OpenAPI specs and exercises FastAPI REST endpoints interactively during development."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Hoppscotch can be self-hosted with Docker for teams that need a private API-client deployment."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: tech:axios
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:chalk
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:commander
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:papaparse
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:qs
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:tough-cookie
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:zod
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: 5.9
  permissions_required: ["outbound_network", "workspace_read_write"]
  trust_notes: "Environment variables may hold bearer tokens; keep secrets out of shared collections, prefer self-hosting for internal APIs, and rotate tokens emailed through shared workspaces."
evidence:
  - id: "ev-001"
    claim: "Hoppscotch 2026.11.1 is published on GitHub under MIT (Docker Hub tag hoppscotch/hoppscotch:2026.11.1 exists)."
    source_url: "https://github.com/hoppscotch/hoppscotch/releases/tag/2026.11.1"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.1"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Hoppscotch documentation covers REST/GraphQL/realtime clients, environments, collections, self-hosting, and team workspaces."
    source_url: "https://docs.hoppscotch.io"
    source_tier: "tier1_official_primary"
    version_scope: "2026.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Hoppscotch lists versioned releases and changes."
    source_url: "https://github.com/hoppscotch/hoppscotch/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.1"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Hoppscotch describes the product, its features, and intended use."
    source_url: "https://hoppscotch.io"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.1"
    observed_at: "2026-12-11"
  - id: "ev-005"
    claim: "Official Hoppscotch pricing page lists Free at $0 forever, Business at $6 per user/month billed annually, and Enterprise at $11 per user/month billed annually."
    source_url: https://hoppscotch.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: 2026-12-11
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:axios for tech:hoppscotch: npm registry dependencies of @hoppscotch/cli@0.31.4: axios 1.19.0 (source: https://registry.npmjs.org/%40hoppscotch%2Fcli).'
    source_url: https://registry.npmjs.org/%40hoppscotch%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:chalk for tech:hoppscotch: npm registry dependencies of @hoppscotch/cli@0.31.4: chalk 5.6.2 (source: https://registry.npmjs.org/%40hoppscotch%2Fcli).'
    source_url: https://registry.npmjs.org/%40hoppscotch%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:commander for tech:hoppscotch: npm registry dependencies of @hoppscotch/cli@0.31.4: commander 14.0.3 (source: https://registry.npmjs.org/%40hoppscotch%2Fcli).'
    source_url: https://registry.npmjs.org/%40hoppscotch%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:papaparse for tech:hoppscotch: npm registry dependencies of @hoppscotch/cli@0.31.4: papaparse 5.6.0 (source: https://registry.npmjs.org/%40hoppscotch%2Fcli).'
    source_url: https://registry.npmjs.org/%40hoppscotch%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:qs for tech:hoppscotch: npm registry dependencies of @hoppscotch/cli@0.31.4: qs 6.15.3 (source: https://registry.npmjs.org/%40hoppscotch%2Fcli).'
    source_url: https://registry.npmjs.org/%40hoppscotch%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:hoppscotch: npm registry dependencies of @hoppscotch/cli@0.31.4: semver 7.8.5 (source: https://registry.npmjs.org/%40hoppscotch%2Fcli).'
    source_url: https://registry.npmjs.org/%40hoppscotch%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:tough-cookie for tech:hoppscotch: npm registry dependencies of @hoppscotch/cli@0.31.4: tough-cookie 6.0.2 (source: https://registry.npmjs.org/%40hoppscotch%2Fcli).'
    source_url: https://registry.npmjs.org/%40hoppscotch%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:zod for tech:hoppscotch: npm registry dependencies of @hoppscotch/cli@0.31.4: zod 3.25.32 (source: https://registry.npmjs.org/%40hoppscotch%2Fcli).'
    source_url: https://registry.npmjs.org/%40hoppscotch%2Fcli
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact Hoppscotch Cloud free/paid tier limits and enterprise SSO terms change over time; verify on hoppscotch.io/pricing before procurement."
spec:
  interface: "browser"
  install_methods: ["docker", "web_app", "pwa"]
  primary_workflows: ["api_request_testing", "graphql_exploration", "environment_management", "team_collections"]
  config_files: ["hoppscotch collections export (JSON)"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# Hoppscotch

## Overview
Hoppscotch is an MIT-licensed, browser-first API development client supporting REST, GraphQL, WebSocket, SSE, MQTT, and Socket.IO testing. It runs as a hosted web app, an installable PWA/desktop-friendly build, or a self-hosted Docker deployment, with environments for variables/secrets, versioned collections, request history, and optional team workspaces with cloud sync. Its lightweight web UI makes it a fast default for ad-hoc endpoint debugging across a distributed team.

## When to use
- Quick REST/GraphQL exploration during development without a heavyweight native client.
- Teams wanting shared collections/realtime protocol testing in the browser.
- Self-hosting inside a VPC to test internal services without sending traffic through a vendor cloud.

## When to avoid
- Git-first workflows where collections must diff/review in pull requests and run headlessly in CI — Bruno is purpose-built for that.
- Regulated environments that prohibit browser storage for API credentials.

## Installation and setup
Use the hosted app at hoppscotch.io, or self-host the pinned release with Docker:

```bash
docker pull hoppscotch/hoppscotch:2026.11.1
docker run -d --name hoppscotch -p 3000:3000 hoppscotch/hoppscotch:2026.11.1
```

For production self-hosting, follow the official Helm/Docker Compose guides in the repository and put the instance behind your SSO/TLS.

## Configuration and usage
Organize work into Collections (folders of requests), Environments (variables such as `<<baseURL>>` and secrets), and pre-request/test scripts:

```json
{
  "name": "Catalog API — Local",
  "variables": [
    { "key": "baseURL", "value": "http://127.0.0.1:8000" },
    { "key": "adminToken", "value": "", "secret": true }
  ]
}
```

Send a request such as `GET <<baseURL>>/health` with header `Authorization: Bearer <<adminToken>>`, then add a test script asserting `pw.expect(pw.response.status).toBe(200)`-style expectations depending on the script surface in your deployed version. Export collections as JSON to share or archive them outside a workspace.

## Limitations and trade-offs
- Collections are app-managed (cloud sync or exports), not plain-text Git files by default.
- Self-hosting the full stack (app + backend services) is more setup than the hosted tier.
- Browser sandboxing means some native-client tricks (local mTLS with client certs from disk, OS keychain integration) need the self-hosted/desktop routes.

## Security and trust
- Mark tokens as secret variables and never commit exported collections containing credentials.
- Self-host for internal/staging APIs; treat cloud workspaces as third-party data processors.
- Rotate shared workspace tokens when team membership changes.

## Version notes
- `2026.11.1` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, MIT; Docker Hub `hoppscotch/hoppscotch:2026.11.1`).
- Hoppscotch uses calendar versioning; pin Docker tags and re-check migration notes between yearly lines.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `2026.11.1` and `MIT` license | GitHub release + license | 2026-12-11 |
| `ev-002` | Browser/self-hosted client, protocols, collections, environments | docs.hoppscotch.io | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |
| `ev-005` | Hoppscotch Free, Business and Enterprise plan prices | Hoppscotch pricing | 2026-12-11 |

**Unknowns:** Cloud tier limits/SSO terms should be verified on hoppscotch.io/pricing.
