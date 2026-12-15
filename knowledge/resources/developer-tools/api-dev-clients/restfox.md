---
schema_version: "2.0.0"
id: "tech:restfox"
record_revision: 2
kind: "developer_tool"
name: "RestFox"
aliases: ["RestFox API client"]
summary: "Offline-first API client for REST, GraphQL, and other HTTP workflows that keeps requests, environments, and collections locally without an account."
primary_category: "developer-tools"
subcategory: "api-dev-clients"
tags: ["api-client", "local-first", "desktop", "cross-platform", "testing"]
maintainer:
  name: "RestFox contributors"
  type: "community"
  url: "https://restfox.dev/"
external_ids:
  github_repo: "restfox/restfox"
links:
  official_site: "https://restfox.dev/"
  documentation: "https://restfox.dev/docs"
  repository: "https://github.com/restfox/restfox"
license:
  spdx: MIT
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Offline-first client; exact licence/pricing terms were not pinned as one SPDX record here."
  status: "unknown"
platforms: ["linux", "macos", "windows", "browser"]
languages: ["JavaScript", "TypeScript"]
software_status:
  state: "active"
  note: "Lightweight offline API dev client positioned against cloud-first tools; collections stay on your machine or in exported files."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.42.0"
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You test APIs offline or in locked-down networks and want a capable client with no account or cloud sync.", evidence_ids: ["ev-002"]}
    - {statement: "You prefer local files/environments over vendor cloud workspaces for request collections.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "Your team standardises on Postman workspaces, cloud sharing, and mock servers; RestFox intentionally keeps data local.", evidence_ids: ["ev-002"]}
    - {statement: "You need the deepest enterprise API governance (spec-first design, contracts, observability) of platform tools.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Capable offline API testing with local data ownership, traded against fewer cloud collaboration/governance features than platform clients.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:bruno", relation: "alternative_to", conditions: "Both are local-first API clients keeping collections in files; Bruno centres Git-friendly .bru files, RestFox centres an offline desktop/web UX.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:hoppscotch", relation: "alternative_to", conditions: "Both test REST/GraphQL APIs; RestFox is offline-first local data, Hoppscotch offers browser/self-hosted team sync options.", status: "verified", evidence_ids: ["ev-002"]}
  - target_id: "tech:postman"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "RestFox and Postman both test HTTP APIs; RestFox is offline-first with local data while Postman offers a cloud collaboration platform."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-006"]
security:
  execution_model: "local_code"
  permissions_required: ["filesystem_read", "filesystem_write", "local_process"]
  trust_notes: "RestFox sends requests with whatever auth/env values you configure; keep secrets in environments out of shared collection exports, and verify targets before running write requests."
evidence:
  - {id: "ev-001", claim: "RestFox's official site presents RestFox as an offline-first API client for testing HTTP-based APIs without requiring an account.", source_url: "https://restfox.dev/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "RestFox repository documents RestFox's official product/documentation surface.", source_url: "https://github.com/restfox/restfox", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Latest stable version 0.42.0 confirmed via Official GitHub flawiddsouza/Restfox release v0.42.0, first on the releases page (record's restfox/restfox repo URL is stale/not found). (accessed 2026-12-12).", "source_url": "https://github.com/flawiddsouza/Restfox/releases/tag/v0.42.0", "source_tier": "tier1_official_primary", "version_scope": "0.42.0", "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Official pricing page states: Official Restfox repo (flawiddsouza/Restfox; record repo URL 404s) is listed under the MIT license, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/flawiddsouza/restfox", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official flawiddsouza/Restfox LICENSE file at HEAD is the MIT License text for RestFox."
    source_url: "https://raw.githubusercontent.com/flawiddsouza/Restfox/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Postman site presents Postman as an API platform for designing, testing, and documenting APIs."
    source_url: "https://www.postman.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11; check restfox.dev before citing one."
  - "No single SPDX identifier is recorded here; check the RestFox repository licence before redistributing builds."
spec:
  interface: "gui"
  install_methods: ["installer", "binary_release"]
  primary_workflows: ["rest_api_testing", "graphql_testing", "offline_request_collections", "environment_variable_requests"]
  config_files: ["exported RestFox workspace/collection files"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# RestFox

## Overview
RestFox is an offline-first API client for designing and sending HTTP, REST, and GraphQL requests. Environments, variables, auth helpers, and collections live locally (with import/export for sharing), so the workflows of cloud API platforms work without an account, a sync service, or network access to the vendor. It targets engineers who want Postman-class ergonomics while keeping request data — including credentials — under their own control.

## When to use
- You test APIs offline or in locked-down networks and want a capable client with no account or cloud sync.
- You prefer local files/environments over vendor cloud workspaces for request collections.

## When to avoid
- Your team standardises on Postman workspaces, cloud sharing, and mock servers; RestFox intentionally keeps data local.
- You need the deepest enterprise API governance (spec-first design, contracts, observability) of platform tools.

## Installation and setup
Install RestFox with the package manager for your platform:
```bash
# Download the build for your OS from restfox.dev (or use the web build), then:
restfox --version 2>/dev/null || echo "launch RestFox from your applications menu"
```

## Configuration and usage
Collections and environments are portable data you export/backup yourself; treat exported files containing secrets accordingly:
```bash
# Example: point RestFox at a staging API first, prove auth, then promote environments
curl -s https://api-staging.example.com/health || true
```

## Limitations and trade-offs
- Local-first means no built-in team cloud: sharing is export/import or your own Git discipline.
- Enterprise governance, mock-server ecosystems, and spec tooling trail platform incumbents like Postman/Insomnia.
- Offline focus means vendor-synced histories and cross-device convenience are deliberately absent.

## Security and trust
- Environment values often hold tokens; never commit real env exports to shared repos.
- Requests execute with your credentials against real APIs; default exploratory writes to staging.

## Version notes
- Exact latest stable release was not pinned for this record; check restfox.dev downloads for the current release.
- No single SPDX identifier is pinned here; check the RestFox repository licence terms.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Official RestFox site | restfox.dev | 2026-12-11 |
| `ev-002` | RestFox repository | github.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check restfox.dev before citing one. No single SPDX identifier is recorded here; check the RestFox repository licence before redistributing builds.
