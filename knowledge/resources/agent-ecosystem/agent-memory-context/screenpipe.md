---
schema_version: "2.0.0"
id: "tech:screenpipe"
record_revision: 1
kind: "developer_tool"
name: "screenpipe"
aliases: []
summary: "Local-first app that records screen, audio, and app activity on your computer and exposes that searchable history to AI agents via a local API and MCP server."
primary_category: "agent-ecosystem"
subcategory: "agent-memory-context"
tags: ["local-first", "source-available", "mcp", "memory", "desktop", "y-combinator"]
maintainer:
  name: "screenpipe"
  type: "company"
  url: "https://screenpipe.com"
external_ids:
  github_repo: "screenpipe/screenpipe"
links:
  official_site: "https://screenpipe.com"
  documentation: "https://docs.screenpi.pe"
  repository: "https://github.com/screenpipe/screenpipe"
  changelog: "https://screenpipe.com/changelog"
  pricing: "https://screenpipe.com/onboarding"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-004"]
pricing:
  model: "freemium"
  summary: "Download-free local capture; paid Personal/Business plans add full-history search, MCP connection, unlimited scheduled workflows, and team sync/sharing."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0; capture screen/audio/meetings on one device (macOS, Windows, Linux), search recent activity, share selected context with your AI."
    - name: "Personal"
      price_usd_month: 21
      summary: "$21/month ($250/yr billed annually); search full work history on this computer, connect Claude/Codex via MCP, unlimited scheduled workflows."
    - name: "Business"
      price_usd_month: 42
      summary: "$42/seat/month ($500/seat/yr billed annually); team recording sharing, hosted API/MCP over team recordings, cross-device sync."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom; shared workspace, workflow discovery/documentation, organization deployment per enterprise page."
platforms: ["macos", "windows", "linux"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Local app; repository LICENSE.md is the Screenpipe Commercial License (source-available), not an OSI license — recorded as unknown SPDX per record policy."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "Your agent should answer from what you actually saw and heard on this computer (meetings, documents, app work), not only from what you paste into chat."
      evidence_ids: ["ev-001"]
    - statement: "You want searchable computer history behind a local API/MCP server without sending raw history to a vendor cloud by default."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Your organization forbids screen/audio recording on endpoints, or policy requires centralized capture retention you cannot meet with local-first storage."
      evidence_ids: ["ev-001"]
    - statement: "You only need team-shared memory/chat history, with no local screen+audio capture (see hosted memory workspaces instead)."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Rich local screen/audio/app context for agents, traded against endpoint privacy obligations, local storage/CPU cost, and a commercial source-available license for commercial use."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:ardent
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:boxes-dev
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:cactus-compute
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:dedalus-labs
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["screen_capture", "audio_capture", "local_database", "local_api_mcp", "os_accessibility_permissions"]
  trust_notes: "Capture is local by default with a local database/API/MCP and on-device exclusion/redaction controls per the homepage; exclude sensitive apps/windows/URLs and sensitive hours before enabling, and treat the captured history as a high-value local secret store."
evidence:
  - id: "ev-001"
    claim: "Official screenpipe homepage describes local screen/audio/app capture with a local database, REST API, and MCP server so agents can search your work history; raw history stays local by default."
    source_url: "https://screenpipe.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing (onboarding page) lists Free $0, Personal $21/month ($250/yr), Business $42/seat/month ($500/seat/yr), and Enterprise custom."
    source_url: "https://screenpipe.com/onboarding"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists screenpipe (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/screenpipe"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Repository LICENSE.md (fetched 2026-12-12) is the Screenpipe Commercial License: source-available, personal non-commercial use permitted, commercial use requires a license."
    source_url: "https://raw.githubusercontent.com/screenpipe/screenpipe/main/LICENSE.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:ardent for tech:screenpipe: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:boxes-dev for tech:screenpipe: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:cactus-compute for tech:screenpipe: collection yc-agent-runtime-startups co-listing (catalog index) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:dedalus-labs for tech:screenpipe: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:screenpipe: license.spdx (source: https://raw.githubusercontent.com/screenpipe/screenpipe/HEAD/LICENSE.md).'
    source_url: https://raw.githubusercontent.com/screenpipe/screenpipe/HEAD/LICENSE.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Whether the homepage SOC 2 Type 2 / HIPAA / GDPR / CCPA trust links map to audited reports was not inspected for this record."
  - "Exact CPU/battery/storage footprint and per-OS permission requirements were not pinned here; see docs before fleet rollout."
  - "Custom commercial license has no SPDX identifier used here; recorded as null/unknown per record policy despite LICENSE.md being fetched."
spec:
  interface: "daemon"
  install_methods: ["direct_download"]
  primary_workflows: ["screen_and_audio_capture", "local_history_search", "mcp_context_for_agents", "workflow_reconstruction"]
  config_files: []
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# screenpipe

## Overview
screenpipe records screen activity, audio, meetings, and app history locally on macOS, Windows, and Linux, then lets agents search that history through a local API and MCP server. The homepage stresses owning the data: a local database, REST API, MCP server, and inspectable source, with exclusion and on-device redaction controls for sensitive apps, windows, and URLs. Team/Business tiers add shared recordings, cross-device sync, and an enterprise workspace.

## When to use
- Your agent should answer from what you actually saw and heard on this computer (meetings, documents, app work), not only from what you paste into chat.
- You want searchable computer history behind a local API/MCP server without sending raw history to a vendor cloud by default.

## When to avoid
- Your organization forbids screen/audio recording on endpoints, or policy requires centralized capture retention you cannot meet with local-first storage.
- You only need team-shared memory/chat history, with no local screen+audio capture (see hosted memory workspaces instead).

## Installation and setup
Download the app free for macOS, Windows, or Linux from the official site; paid plans are selected during onboarding. The homepage links docs at docs.screenpi.pe and the GitHub repository for source builds.

## Configuration and usage
Connect your AI (Claude, Codex, or your own agent) via the local API/MCP server, then ask across your history — e.g. map a workflow from the documents and apps you actually used. Configure excluded apps/windows/URLs and redacted fields on-device before sharing context.

## Limitations and trade-offs
- Commercial use requires a license under the Screenpipe Commercial License (source-available; personal non-commercial use permitted) — not an OSI open-source license.
- Continuous screen+audio capture carries inherent CPU, battery, and storage costs the homepage FAQ flags as questions to check before installing.
- Hosted API/MCP over recordings and team sharing are Business/Enterprise features, not in Free/Personal.

## Security and trust
- Raw history stays local by default; exclude sensitive apps, windows, URLs, and hours, and redact sensitive fields on the device before any context leaves.
- Treat the local history store and MCP endpoint as credential-equivalent: agents granted search access can reconstruct your work activity.

## Version notes
- The local app is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site describes the product as summarized in Overview | screenpipe.com | 2026-12-12 |
| `ev-002` | Official pricing tiers/rates as summarized in pricing above | screenpipe.com/onboarding | 2026-12-12 |
| `ev-003` | YC listing for screenpipe (per triage verification) | ycombinator.com/companies/screenpipe | 2026-12-12 |
| `ev-004` | Fetched LICENSE text (see claim in frontmatter) | github.com/screenpipe/screenpipe | 2026-12-12 |

**Unknowns:** Whether the homepage SOC 2 Type 2 / HIPAA / GDPR / CCPA trust links map to audited reports was not inspected for this record. Exact CPU/battery/storage footprint and per-OS permission requirements were not pinned here; see docs before fleet rollout. Custom commercial license has no SPDX identifier used here; recorded as null/unknown per record policy despite LICENSE.md being fetched.
