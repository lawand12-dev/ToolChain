---
schema_version: "2.0.0"
id: "tech:yaak"
record_revision: 2
kind: "developer_tool"
name: "Yaak"
aliases: ["yaak api client"]
summary: "Desktop API client for designing and sending REST, GraphQL, and gRPC requests with workspaces, environments, and cookie/header management in a local-first GUI."
primary_category: "developer-tools"
subcategory: "api-dev-clients"
tags: ["api-client", "desktop", "local-first", "cross-platform", "testing"]
maintainer:
  name: "Mountain Loop"
  type: "company"
  url: "https://yaak.app"
external_ids:
  github_repo: "mountain-loop/yaak"
links:
  official_site: "https://yaak.app/"
  documentation: "https://yaak.app/docs/getting-started"
  repository: "https://github.com/mountain-loop/yaak"
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Desktop client with free and paid tiers under Yaak's licence terms; exact current plan boundaries were not verified for this record."
  status: "unknown"
  tiers:
    - name: Individual
      price_usd_month: null
      summary: For one person using Yaak professionally; $79/year or $349 one time for a lifetime license. Single, non-transferable license.
    - name: Business
      price_usd_month: null
      summary: For teams and organizations; $149 per user/year. Transferable licenses, with SSO and user provisioning.
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "Rust"]
software_status:
  state: "active"
  note: "Modern local-first API client (Tauri) positioned as a Postman/Insomnia alternative with Git-friendly storage options."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2026.9.1"
  tracked_majors:
    - major: '2023'
      status: eol
      released_at: '2023-04-03'
    - major: '2024'
      status: unknown
      released_at: '2024-01-09'
    - major: '2025'
      status: unknown
      released_at: '2025-02-19'
    - major: '2026'
      status: current
      released_at: '2026-01-19'
fit:
  use_when:
    - {statement: "You want a fast local-first desktop API client for REST, GraphQL, and gRPC without cloud-workspace defaults.", evidence_ids: ["ev-002"]}
    - {statement: "You are evaluating Postman/Insomnia alternatives and prefer locally stored workspaces and environments.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your organisation standardises on Postman collections, monitors, or Newman CI runs.", evidence_ids: ["ev-002"]}
    - {statement: "You require plain-text Git-versioned collections by default (prefer Bruno) or a fully open-source client licence.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Polished local-first GUI across REST/GraphQL/gRPC, traded against proprietary licence terms and a smaller ecosystem than Postman.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:bruno", relation: "alternative_to", conditions: "Both are local-first API clients; Yaak is a desktop GUI with workspace storage options, Bruno stores plain-text collections for Git and CLI runs.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:postman", relation: "alternative_to", conditions: "Both are GUI API clients; Yaak emphasises local-first desktop use, Postman emphasises its cloud workspace and Newman ecosystem.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:insomnia", relation: "alternative_to", conditions: "Both are API clients with local workspaces; Yaak emphasises a local-first desktop workflow while Insomnia emphasises its request and environment model.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "local_code"
  permissions_required: ["workspace_filesystem", "outbound_network", "api_credentials"]
  trust_notes: "Yaak sends requests with your stored credentials and environment variables; keep secrets in environments, not committed requests, and review imported workspaces before sending."
evidence:
  - {id: "ev-001", claim: "Yaak's official site distributes the client under Yaak licence terms from Mountain Loop; no single SPDX licence covers the product.", source_url: "https://yaak.app/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official Yaak site describes the desktop API client, supported protocols, workspaces, and local-first workflow.", source_url: "https://github.com/mountain-loop/yaak", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official mountain-loop/yaak release v2026.9.1 confirms Yaak version 2026.9.1.", "source_url": "https://github.com/mountain-loop/yaak/releases/tag/v2026.9.1", "source_tier": "tier1_official_primary", "version_scope": "2026.9.1", "observed_at": "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Source is MIT licensed and can be built/run free for personal and commercial use; prebuilt binaries are free for personal use, license required for commercial use, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/mountain-loop/yaak", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official mountain-loop/yaak releases page publishes the 2026.x release history used for tracked majors."
    source_url: "https://github.com/mountain-loop/yaak/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2026.x"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:yaak: pricing.tiers (source: https://yaak.app/blog/postman-free-plan-one-user).'
    source_url: https://yaak.app/blog/postman-free-plan-one-user
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-007"
    claim: "Official mountain-loop/yaak releases page lists versioned Yaak releases."
    source_url: "https://github.com/mountain-loop/yaak/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2026.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check yaak.app downloads before citing one."
  - "Current free versus paid plan boundaries and licence terms were not verified as a pinned record on 2026-12-11."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew", "winget"]
  primary_workflows: ["api_request_testing", "graphql_and_grpc_requests", "workspace_and_environment_management"]
  config_files: ["~/.config/yaak/", "workspaces/"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# Yaak

## Overview
Yaak is a desktop API client for designing and sending REST, GraphQL, and gRPC requests. It organises work into workspaces and environments, handles headers, auth, cookies, and response inspection locally, and positions itself as a local-first alternative to cloud-centric clients like Postman.

## When to use
- You want a fast local-first desktop API client for REST, GraphQL, and gRPC without cloud-workspace defaults.
- You are evaluating Postman/Insomnia alternatives and prefer locally stored workspaces and environments.

## When to avoid
- Your organisation standardises on Postman collections, monitors, or Newman CI runs.
- You require plain-text Git-versioned collections by default (prefer Bruno) or a fully open-source client licence.

## Installation and setup
Install Yaak from yaak.app (Homebrew shown on macOS):
```bash
brew install --cask yaak
```

## Configuration and usage
Create a workspace and environment for local vs production targets, keep secrets in environment variables, then verify the endpoint directly:
```bash
curl -i http://localhost:8080/health
# send the same request from Yaak to compare headers, timing, and response body
```

## Limitations and trade-offs
- Licence and paid-tier boundaries are vendor-controlled, unlike MIT-licensed Bruno or Hoppscotch options.
- Ecosystem (monitors, public networks, CI runners) is far smaller than Postman's.
- Import/export fidelity with Postman collections varies; test migrations on real collections first.

## Security and trust
- Environment variables may hold API tokens; never commit exported workspaces containing secrets to Git.
- Review imported workspaces before sending: pre-request behaviour and URLs can target internal services.

## Version notes
- Exact latest stable release was not pinned for this record; check yaak.app downloads for the current release.
- No SPDX identifier is recorded: Yaak is distributed under Mountain Loop licence terms, not a single open-source licence for the product.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Yaak site and licence model | yaak.app | 2026-12-11 |
| `ev-002` | Official Yaak repository description | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check yaak.app downloads before citing one. Current free versus paid plan boundaries and licence terms were not verified as a pinned record on 2026-12-11.
