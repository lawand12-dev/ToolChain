---
schema_version: "2.0.0"
id: "tech:postman"
record_revision: 1
kind: "developer_tool"
name: "Postman"
aliases: ["postman api client"]
summary: "Proprietary API platform with desktop and web clients for building, sending, and documenting HTTP/GraphQL requests, plus collections and Newman CLI runs."
primary_category: "developer-tools"
subcategory: "api-dev-clients"
tags: ["api-client", "testing", "desktop"]
maintainer:
  name: "Postman, Inc."
  type: "company"
  url: "https://www.postman.com"
links:
  official_site: "https://www.postman.com"
  documentation: "https://learning.postman.com/docs/introduction/overview/"
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Proprietary product with free and paid tiers; exact current plan terms were not verified for this record."
  status: "unknown"
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0 per month; for individuals building and testing APIs. Includes 100 AI credits per month.
    - name: Solo
      price_usd_month: 12
      summary: $12 per month billed monthly, or $9 per month billed annually; single-user plan for individuals. Includes 400 AI credits per month.
    - name: Team
      price_usd_month: 23
      summary: $23 per user/month billed monthly, or $19 per user/month billed annually; for teams building and shipping APIs together. Includes 400 AI credits per user/month.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; contact sales. For organizations building, managing, and distributing APIs at scale; includes 800 AI credits per user/month pooled.
platforms: ["linux", "macos", "windows", "browser"]
languages: ["JavaScript"]
software_status:
  state: "active"
  note: "Established API client; collections historically cloud-synced, which is the trade-off Git-native clients react against."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 12.41.0
  tracked_majors: []
fit:
  use_when:
    - {statement: "Your organisation already standardises on Postman collections, flows, and shareable workspaces for API development.", evidence_ids: ["ev-002"]}
    - {statement: "You need the polished GUI request builder, monitors, or public API network features in one proprietary platform.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You require offline, Git-versioned plain-text collections (prefer Bruno) or full source-available tooling.", evidence_ids: ["ev-002"]}
    - {statement: "You must guarantee secrets never leave your machine for a vendor cloud.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Broadest GUI/collection ecosystem and collaboration, traded against proprietary terms and cloud-centric storage defaults.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:bruno", relation: "alternative_to", conditions: "Both are API clients; Bruno stores collections as plain-text Git files offline, Postman defaults to its workspace/cloud model.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:insomnia", relation: "alternative_to", conditions: "Both are GUI API clients with collection/workspace models; Postman has the larger ecosystem and cloud platform.", status: "verified", evidence_ids: ["ev-002"]}
security:
  execution_model: "mixed"
  permissions_required: ["workspace_filesystem", "outbound_network", "api_credentials"]
  trust_notes: "Postman scripts run JavaScript locally and collections may sync to Postman's cloud; audit sharing settings and keep secrets in environment variables."
evidence:
  - {id: "ev-001", claim: "Postman's official pages describe its API platform and clients under proprietary terms; no single SPDX licence covers the product.", source_url: "https://www.postman.com", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Postman learning documentation covers requests, collections, environments, scripts, and Newman CLI runs.", source_url: "https://learning.postman.com/docs/introduction/overview/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Free plan $0; Solo, Team and Enterprise are per user/month billed annually (amounts not in scraped highlights), per official pricing page. (accessed 2026-12-12).", "source_url": "https://www.postman.com/pricing/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:postman: license.spdx (source: https://www.postman.com/pricing).'
    source_url: https://www.postman.com/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:postman: pricing.tiers (source: https://www.postman.com/pricing/).'
    source_url: https://www.postman.com/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:postman: versions.latest_stable (source: https://www.postman.com/release-notes/postman-app/).'
    source_url: https://www.postman.com/release-notes/postman-app/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11."
  - "Current free versus paid plan boundaries were not verified for this record; check postman.com/pricing before standardising."
spec:
  interface: "gui"
  install_methods: ["installer", "homebrew", "apt", "winget"]
  primary_workflows: ["api_request_testing", "collection_management", "api_documentation", "ci_collection_runs_newman"]
  config_files: ["collections/*.postman_collection.json", "environments/*.postman_environment.json"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Postman

## Overview

Postman is the long-established proprietary API client/platform: a desktop and web GUI for composing requests (HTTP, GraphQL, gRPC, WebSocket), organising them into collections and environments, writing JavaScript test scripts, and publishing documentation. The companion Newman CLI runs collections headlessly in CI. Data defaults to Postman workspaces/cloud sync unless exported to local JSON.

## When to use

- Your organisation already standardises on Postman collections, flows, and shareable workspaces for API development.
- You need the polished GUI request builder, monitors, or public API network features in one proprietary platform.

## When to avoid

- You require offline, Git-versioned plain-text collections (prefer Bruno) or full source-available tooling.
- You must guarantee secrets never leave your machine for a vendor cloud.

## Installation and setup

Install the desktop app (Homebrew shown), or use the web client:

```bash
brew install --cask postman
# headless collection runs in CI:
npm install -g newman
```

## Configuration and usage

Run a collection headlessly with Newman (the CLI companion):

```bash
newman run ./collection.postman_collection.json \
  --environment ./local.postman_environment.json \
  --reporters cli,junit --reporter-junit-export ./report.xml
```

Keep secrets in Postman environments/vault variables, not in request bodies committed as collection JSON exports.

## Limitations and trade-offs

- Cloud-workspace defaults complicate Git review; exported JSON collections diff poorly.
- Advanced collaboration, monitors, and SSO sit behind paid tiers whose boundaries shift.
- Electron desktop footprint is larger than terminal clients (curl/httpie) for simple requests.

## Security and trust

- JavaScript pre-request/test scripts execute locally; review imported collections before running them.
- Audit workspace sharing: collections synced to Postman cloud leave your machine under vendor terms.

## Version notes

- Exact latest stable release was not pinned for this record; check postman.com downloads.
- No SPDX licence is recorded: Postman is proprietary, unlike MIT-licensed Bruno.

## Sources and unknowns

| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Postman site and product terms | www.postman.com | 2026-12-11 |
| `ev-002` | Official Postman documentation | learning.postman.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11. Current free versus paid plan boundaries were not verified for this record; check postman.com/pricing before standardising.
