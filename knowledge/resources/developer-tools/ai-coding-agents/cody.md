---
schema_version: 2.0.0
id: tech:cody
record_revision: 2
kind: developer_tool
name: Sourcegraph Cody
aliases:
- Cody
- Sourcegraph Cody
summary: Sourcegraph's AI coding assistant for VS Code, JetBrains, Visual Studio, web, and CLI, using Sourcegraph code search/context with Cody, sold via Sourcegraph Enterprise.
primary_category: developer-tools
subcategory: ai-coding-agents
tags:
- coding-agent
- vscode
- self-hosted
maintainer:
  name: Sourcegraph
  type: company
  url: https://sourcegraph.com
external_ids: {}
links:
  official_site: https://sourcegraph.com/cody
  documentation: https://sourcegraph.com/docs/cody
  repository: null
  changelog: https://sourcegraph.com/changelog
  pricing: https://sourcegraph.com/pricing
  security_advisories: null
license:
  spdx: Proprietary
  status: unknown
  evidence_ids:
  - ev-001
pricing:
  model: enterprise
  summary: Cody is documented as supported on Sourcegraph Enterprise; pricing page lists only the Enterprise plan starting at $16K minimum annual contract (annual price, not converted to monthly here).
  status: verified
  evidence_ids:
  - ev-001
  - ev-002
  tiers:
  - name: Enterprise
    price_usd_month: null
    summary: Starting at $16K minimum annual contract per sourcegraph.com/pricing (annual contract price; includes AI-feature credits, scales with team size).
platforms:
- linux
- macos
- windows
- browser
- cloud
languages: []
software_status:
  state: active
  replaced_by: null
  note: Cody now positioned inside Sourcegraph Enterprise (single-tenant cloud or self-hosted instance); no standalone free/consumer Cody tier was listed on fetched pricing/docs pages.
verification:
  status: partially_verified
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
  - statement: Your organisation already runs Sourcegraph Enterprise and wants chat/autocomplete/editing grounded in cross-repo Sourcegraph search context inside VS Code/JetBrains.
    evidence_ids:
    - ev-001
    - ev-003
  - statement: You need admin-controlled context filters deciding which repositories third-party LLMs may see.
    evidence_ids:
    - ev-003
  avoid_when:
  - statement: You want a standalone free/freemium Cody subscription; fetched docs/pricing list Cody under Enterprise only.
    evidence_ids:
    - ev-001
    - ev-002
  - statement: You cannot operate or contract a Sourcegraph Enterprise instance for the extension to connect to.
    evidence_ids:
    - ev-003
  tradeoffs:
  - statement: Strong enterprise codebase context and governance, traded against Enterprise contract pricing and instance administration.
    evidence_ids:
    - ev-002
    - ev-003
relationships:
- target_id: tech:cursor
  relation: alternative_to
  source_version_range: null
  target_version_range: null
  conditions: Both put AI assistance in editors; Cody is an extension/clients layer on a Sourcegraph Enterprise instance, Cursor is a standalone proprietary IDE.
  status: conditional
  evidence_ids:
  - ev-001
- target_id: "tech:vscode"
  relation: "works_with"
  source_version_range: null
  target_version_range: null
  conditions: "Cody provides a VS Code client that connects the editor to Sourcegraph codebase context and assistance."
  status: "conditional"
  evidence_ids:
  - ev-003
- target_id: "tech:windsurf"
  relation: "alternative_to"
  source_version_range: null
  target_version_range: null
  conditions: "Both put AI assistance in editors; Cody layers onto Sourcegraph Enterprise clients, Windsurf is a standalone proprietary AI-first IDE."
  status: "conditional"
  evidence_ids:
  - ev-001
security:
  execution_model: mixed
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
  - workspace_filesystem
  - sourcegraph_access_token
  - outbound_https_sourcegraph_instance
  trust_notes: The extension connects to your Sourcegraph instance with an access token; official docs state prompts/responses are collected to provide the service and Context Filters can exclude repos from LLM context.
evidence:
- id: ev-001
  claim: Official Cody docs state Cody is supported on Sourcegraph Enterprise and available on VS Code, JetBrains, Visual Studio, web app, and CLI, using Sourcegraph Search API context.
  source_url: https://sourcegraph.com/docs/cody
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-12'
- id: ev-002
  claim: Official Sourcegraph pricing page lists only an Enterprise plan starting at $16K minimum annual contract, including AI-feature credits, single-tenant cloud or self-hosted options.
  source_url: https://sourcegraph.com/pricing
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-12'
- id: ev-003
  claim: Official VS Code install docs require a Sourcegraph Enterprise account with Cody enabled, connection via instance URL/access token, and describe chat context filters and autocomplete.
  source_url: https://sourcegraph.com/docs/cody/clients/install-vscode
  source_tier: tier1_official_primary
  version_scope: rolling
  observed_at: '2026-12-12'
- id: ev-004
  claim: 'Staging draft evidence: versions.scheme set to unversioned; no product version numbering found (source: https://www.gradually.ai/changelogs/sourcegraph-cody/). Cody changelog tracked by date: ''Neueste Version: 2026-12-07'', entries dated e.g. ''26. Oktober 2026…'
  source_url: https://www.gradually.ai/changelogs/sourcegraph-cody/
  source_tier: tier1_official_primary
  version_scope: null
  observed_at: '2026-12-14'
unknowns:
- Any current free/consumer Cody tier was not listed on fetched pricing/docs pages (docs state Enterprise support); historical Cody free plans are not recorded here.
- Per-user Cody pricing inside Enterprise contracts was not pinned; only the $16K minimum annual contract starting point is recorded, with monthly price left null.
spec:
  interface: gui
  install_methods:
  - ide_extension
  - cli
  primary_workflows:
  - codebase_chat
  - ai_code_editing
  - tab_autocomplete
  - codebase_context
  config_files: []
  ci_integration: null
  offline_capable: false
  lsp_or_ide_support: true
---

# Sourcegraph Cody

## Overview
Cody is Sourcegraph's AI coding assistant: chat, autocomplete, and edits in VS Code, JetBrains IDEs, Visual Studio, the Sourcegraph web app, and a CLI, grounded in Sourcegraph's search/context across local and remote codebases. Official docs now state Cody is supported on Sourcegraph Enterprise; the Sourcegraph pricing page lists a single Enterprise plan starting at a $16K minimum annual contract. This supersedes older free/Pro Cody positioning, which is not recorded here.

## When to use
- Your organisation runs Sourcegraph Enterprise (cloud single-tenant or self-hosted) and wants codebase-aware assistance inside existing editors.
- You need administrator Context Filters controlling which repositories are exposed as context to third-party LLMs.

## When to avoid
- Standalone individual/freemium Cody subscriptions: no such tier appears on fetched official pricing/docs.
- Teams unwilling to operate/contract a Sourcegraph Enterprise instance with per-instance access tokens.

## Installation and setup
Install the Cody extension for VS Code (or the JetBrains/Visual Studio/CLI clients per official docs), then connect it to your Enterprise instance:

```bash
# VS Code: install "Cody AI" (sourcegraph.cody-ai) from the marketplace, then
# Sign In to Your Enterprise Instance with your instance URL and an access token
# generated from Sourcegraph Account Settings -> Access Tokens.
```

## Configuration and usage
Admins enable Cody and configure models/context policies on the instance; developers use chat (with `@`-mention file/symbol/repo context), autocomplete, Edit, and Smart Apply in the editor. Context Filters (include/exclude repository rules) are administered in instance settings.

## Limitations and trade-offs
- Enterprise-only positioning with a $16K minimum annual contract starting point; AI usage draws on included/pooled credits per the pricing page.
- Requires an Enterprise instance connection and access-token management; model availability varies by deployment (gateway, BYOK, Bedrock/Vertex options documented).
- Rolling client releases tied to instance versions; no pinned semver recorded here.

## Security and trust
- Extensions hold a Sourcegraph access token and send prompts/context to your instance (and, per model configuration, to LLM providers); use scoped tokens and Context Filters for sensitive repos.
- Official docs state Sourcegraph collects prompts/responses to provide the service and does not use Cody data to train models for individuals via Sourcegraph.com; verify your Enterprise terms before enabling on regulated code.

## Version notes
Recorded as `rolling` with no pinned `latest_stable`: Cody clients and the Sourcegraph platform update continuously, and support is documented against instance versions rather than a pinned Cody semver.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Enterprise support; VS Code/JetBrains/Visual Studio/web/CLI clients | sourcegraph.com/docs/cody | 2026-12-12 |
| `ev-002` | Enterprise-only pricing from $16K minimum annual contract | sourcegraph.com/pricing | 2026-12-12 |
| `ev-003` | Enterprise account + token connection; context filters; autocomplete | sourcegraph.com/docs/cody/clients/install-vscode | 2026-12-12 |

**Unknowns:** No free/consumer tier found on fetched pages; per-user Enterprise pricing not pinned (monthly tier price left null).
