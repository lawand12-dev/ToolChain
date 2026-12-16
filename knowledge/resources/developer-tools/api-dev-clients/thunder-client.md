---
schema_version: 2.0.0
id: tech:thunder-client
record_revision: 3
kind: developer_tool
name: Thunder Client
aliases:
  - Thunder Client API client
summary: Lightweight REST and GraphQL API client delivered as a Visual Studio Code extension, with collections, environments, and tests inside the editor.
primary_category: developer-tools
subcategory: api-dev-clients
tags:
  - api-client
  - testing
  - vscode
  - desktop
  - graphql
maintainer:
  name: Thunder Client
  type: company
  url: https://www.thunderclient.com/
links:
  official_site: https://www.thunderclient.com/
  documentation: https://docs.thunderclient.com/
  repository: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Proprietary freemium extension with free and paid tiers; exact current plan boundaries were not pinned here.
  status: unknown
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0 per user/month; 50 requests per collection and 50 Collection Runner runs per user monthly.
    - name: Starter
      price_usd_month: 3
      summary: $3 per user/month, billed annually; 250 Collection Runner runs per user monthly; unlimited requests per collection.
    - name: Business
      price_usd_month: 7
      summary: $7 per user/month, billed annually; 500 Collection Runner runs per user monthly; unlimited requests per collection.
    - name: Enterprise
      price_usd_month: 16
      summary: $16 per user/month, billed annually; unlimited Collection Runner runs and requests per collection.
platforms:
  - linux
  - macos
  - windows
languages:
  - TypeScript
software_status:
  state: active
  note: Popular VS Code-native API client; the extension is distributed through the marketplace rather than as an open-source repository.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: semver
  latest_stable: 3.2.7
  tracked_majors:
    - major: '3'
      status: current
      released_at: null
fit:
  use_when:
    - statement: You live in VS Code and want REST and GraphQL requests, collections, and environments without leaving the editor.
      evidence_ids:
        - ev-002
    - statement: You want a lighter in-editor alternative to a separate API client app for everyday request debugging.
      evidence_ids:
        - ev-002
  avoid_when:
    - statement: Your team standardises on standalone clients or Git-plain-text collections; Thunder Client ties workflows to VS Code.
      evidence_ids:
        - ev-002
    - statement: You require a fully open-source client with pinned licence terms; Thunder Client is proprietary and freemium.
      evidence_ids:
        - ev-002
  tradeoffs:
    - statement: API testing embedded in VS Code with low setup friction, traded against proprietary terms and editor lock-in.
      evidence_ids:
        - ev-001
        - ev-002
relationships:
  - target_id: tech:postman
    relation: alternative_to
    conditions: Both test REST and GraphQL APIs; Thunder Client embeds the client in VS Code, Postman is a standalone desktop and cloud platform.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:vscode
    relation: works_with
    conditions: Thunder Client runs as a VS Code extension inside the editor, using VS Code workspaces to store collections and settings.
    status: verified
    evidence_ids:
      - ev-002
  - target_id: tech:insomnia
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Both are API clients for debugging REST and GraphQL requests; Thunder Client embeds in VS Code while Insomnia is a standalone desktop app.
    status: conditional
    evidence_ids:
      - ev-002
security:
  execution_model: local_code
  permissions_required:
    - filesystem_read
    - filesystem_write
    - local_process
    - outbound_network
  trust_notes: Thunder Client sends requests with the auth and environment values configured in your workspace; keep secrets out of shared settings and verify targets before running write requests.
evidence:
  - id: ev-001
    claim: Thunder Client's official site presents Thunder Client as a lightweight API client for VS Code under proprietary freemium terms.
    source_url: https://www.thunderclient.com/
    source_tier: tier1_official_primary
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-002
    claim: The Visual Studio Marketplace listing documents Thunder Client's REST and GraphQL client features inside VS Code.
    source_url: https://marketplace.visualstudio.com/items?itemName=rangav.vscode-thunder-client
    source_tier: tier2_registry_advisory
    version_scope: current
    observed_at: '2026-12-11'
  - id: ev-003
    claim: 'Latest stable version 3.2.7 confirmed via Official VS Code Marketplace listing for Thunder Client (publisher distribution channel): Versions list top entry version 3.2.7, lastUpdated Mon, 23 Nov 2026, above 3.2.6/3.2.5. (accessed 2026-12-12).'
    source_url: https://marketplace.visualstudio.com/items?itemName=rangav.vscode-thunder-client
    source_tier: tier2_registry_advisory
    version_scope: 3.2.7
    observed_at: '2026-12-12'
  - id: ev-004
    claim: 'Official pricing page states: Pricing page: Free $0/user/month, Starter $3/user/month, Business $7/user/month, Enterprise $16/user/month. (accessed 2026-12-12).'
    source_url: https://www.thunderclient.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: ev-005
    claim: Official Thunder Client Terms of Service page presents the proprietary terms governing the Thunder Client extension.
    source_url: https://www.thunderclient.com/terms
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:thunder-client: pricing.tiers (source: https://www.thunderclient.com/pricing).'
    source_url: https://www.thunderclient.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - Exact latest stable release number was not pinned for this record on 2026-12-11; check thunderclient.com before citing one.
  - No public source repository or single SPDX identifier is recorded here; plan boundaries were not pinned for this record.
spec:
  interface: gui
  install_methods:
    - vscode_extension
  primary_workflows:
    - rest_api_testing
    - graphql_testing
    - in_editor_request_debugging
    - collection_and_environment_management
  config_files: []
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: true
---

# Thunder Client

## Overview
Thunder Client is a lightweight API client that lives inside Visual Studio Code as an extension. It builds and sends REST and GraphQL requests with collections, environments, variables, authentication helpers, and basic tests, storing data in the workspace or extension storage. The appeal is staying in the editor you already use instead of switching to a separate desktop API platform, with a free tier and paid features around sharing and advanced workflows.

## When to use
- You live in VS Code and want REST and GraphQL requests, collections, and environments without leaving the editor.
- You want a lighter in-editor alternative to a separate API client app for everyday request debugging.

## When to avoid
- Your team standardises on standalone clients or Git-plain-text collections; Thunder Client ties workflows to VS Code.
- You require a fully open-source client with pinned licence terms; Thunder Client is proprietary and freemium.

## Installation and setup
Install Thunder Client as a VS Code extension:
```bash
code --install-extension rangav.vscode-thunder-client
code --list-extensions | grep -i thunder
```

## Configuration and usage
Collections and environments are created in the Thunder Client sidebar; point them at staging first and prove auth before touching production:
```bash
curl -s https://api-staging.example.com/health || true
# then mirror the same request inside Thunder Client with a staging environment
```

## Limitations and trade-offs
- Editor lock-in: workflows, collections UX, and any automation assume VS Code rather than a standalone client.
- Proprietary freemium terms: team sharing and advanced features sit behind plan boundaries that can change.
- In-editor scope trails platform clients on governance, mock ecosystems, and cross-tool collaboration.

## Security and trust
- Workspace environments often hold tokens; do not commit real environment data to shared repositories.
- Requests execute from your machine with your credentials; default exploratory writes to non-production targets.

## Version notes
- Exact latest stable release was not pinned for this record; check thunderclient.com and the marketplace listing.
- No SPDX licence is recorded: Thunder Client is a proprietary marketplace extension, not an open-source client.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | Official Thunder Client site and terms | thunderclient.com | 2026-12-11 |
| `ev-002` | VS Code Marketplace listing | marketplace.visualstudio.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11; check thunderclient.com before citing one. No public source repository or single SPDX identifier is recorded here; plan boundaries were not pinned for this record.
