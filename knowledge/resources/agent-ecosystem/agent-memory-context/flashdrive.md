---
schema_version: "2.0.0"
id: "tech:flashdrive"
record_revision: 1
kind: "cloud_service"
name: "FlashDrive"
aliases: []
summary: "Shared real-time drive built for agents: files and projects accessible to you and your AI agents across tools, with pooled storage and no per-agent charges."
primary_category: "agent-ecosystem"
subcategory: "agent-memory-context"
tags: ["managed-saas", "free-tier", "memory", "y-combinator"]
maintainer:
  name: "FlashDrive"
  type: "company"
  url: "https://flashdrive.com"
links:
  official_site: "https://flashdrive.com"
  documentation: null
  repository: null
  changelog: null
  pricing: "https://flashdrive.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Storage-tiered plans with pooled org storage and no charge per agent; early-access launch takes 50% off the first paid month on Personal/Team base subscriptions."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0 forever, no card; limited compute quota, 10 GB storage, one person and their agents."
    - name: "Personal"
      price_usd_month: 20
      summary: "$20/month after first paid month ($10 launch price); 500 GB storage, free compute, 3 simultaneous filesystem mounts."
    - name: "Team"
      price_usd_month: 50
      summary: "$50 per paid seat/month after first paid month ($25 launch price); 1 TB pooled storage per paid seat, shared org/workspaces, unlimited mounts."
platforms: ["browser", "cloud", "linux", "macos", "windows"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted drive rolls continuously; pricing page advertises an early-access 50%-off-first-month launch (excludes extra storage/credits)."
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
    - statement: "Multiple agents and people should work against one shared, real-time file space instead of copying files between tools and machines."
      evidence_ids: ["ev-001"]
    - statement: "You want pooled storage that grows per paid seat (Team: 1 TB/seat) with no per-agent fees."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "Files must never leave your own infrastructure or be reachable by autonomous agents, and you cannot accept vendor-hosted storage."
      evidence_ids: ["ev-001"]
    - statement: "You only need conventional object storage/S3 APIs with no agent-sharing or multi-mount model."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Agent-native shared drive with pooled storage and filesystem mounts, traded against vendor-hosted file custody and early-access pricing that rises to regular rates after month one."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:ardent
    relation: works_with
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:boxes-dev
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:cactus-compute
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:dedalus-labs
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["hosted_file_storage", "outbound_https"]
  trust_notes: "Your files become agent-accessible by design: scope which agents/workspaces can mount which folders, review sharing before inviting people, and confirm retention/deletion behavior on the official terms/trust pages before storing sensitive work."
evidence:
  - id: "ev-001"
    claim: "Official FlashDrive pricing page describes the shared real-time drive built for agents — your files and agents under one plan, no charge per agent, no automatic overage during early access."
    source_url: "https://flashdrive.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Free $0 (10 GB), Personal $20/month after a $10 first month (500 GB), and Team $50 per paid seat/month after $25 first month (1 TB/seat pooled)."
    source_url: "https://flashdrive.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists FlashDrive (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/flashdrive"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:ardent for tech:flashdrive: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:boxes-dev for tech:flashdrive: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:cactus-compute for tech:flashdrive: collection yc-agent-runtime-startups co-listing (catalog index) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:dedalus-labs for tech:flashdrive: co-members of collection yc-agent-runtime-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-agent-runtime-startups).'
    source_url: https://toolchain.run/collections#yc-agent-runtime-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: registry draft applied to tech:flashdrive: license.spdx (source: https://flashdrive.com/pricing).'
    source_url: https://flashdrive.com/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact agent-facing APIs/protocols (mounts, MCP, sync clients per OS) were not pinned here; check official docs before building agent workflows on it."
  - "Hosted service license identifier recorded as unknown per record policy."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["web app", "filesystem mounts", "hosted workspace"]
  auth_methods: ["web_account_login"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Free forever: 10 GB storage, limited compute quota, no card (per pricing page)."
  data_portability: "Files are yours but the drive/mount/-sharing layer is vendor-hosted; export originals before leaving, as pooled quota and workspace state are FlashDrive-managed."
---

# FlashDrive

## Overview
FlashDrive is a shared real-time drive built for agents: one person's files, projects, and compute are reachable by their agents (and, on Team, by the whole organization) without per-agent charges. Plans differ by storage (10 GB free, 500 GB Personal, 1 TB pooled per paid seat on Team), simultaneous filesystem mounts (3 on Personal, uncapped on Team), and compute quotas. The pricing page advertises an early-access launch with 50% off the first paid month.

## When to use
- Multiple agents and people should work against one shared, real-time file space instead of copying files between tools and machines.
- You want pooled storage that grows per paid seat (Team: 1 TB/seat) with no per-agent fees.

## When to avoid
- Files must never leave your own infrastructure or be reachable by autonomous agents, and you cannot accept vendor-hosted storage.
- You only need conventional object storage/S3 APIs with no agent-sharing or multi-mount model.

## Installation and setup
Start free at app.flashdrive.space (no card), then upgrade to Personal or Team; the pricing page notes additional storage and prepaid credits are sold separately from the launch discount.

## Configuration and usage
Choose a plan by storage/mount needs: Personal for one person and their agents, Team for shared workspaces where people join after paid seats are added. No charge per agent on any plan, and no automatic overage charges during early access per the pricing page.

## Limitations and trade-offs
- Launch pricing is temporary: Personal rises $10→$20/month and Team $25→$50/seat after the first paid month.
- Free compute is quota-limited (fair-use policy) and extra storage/credits cost beyond base subscriptions.
- Agent protocol surface (mounts vs API/MCP) was not pinned from the fetched pricing page; verify in docs before depending on it.

## Security and trust
- Agent-mounted folders are reachable by design: keep sensitive trees out of agent-mounted workspaces and review the trust center/terms linked from the official site.
- Team sharing pools storage per paid seat; confirm workspace-level permissions before inviting contractors or clients.

## Version notes
- The hosted service is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site describes the product as summarized in Overview | flashdrive.com/pricing | 2026-12-12 |
| `ev-002` | Official pricing tiers/rates as summarized in pricing above | flashdrive.com/pricing | 2026-12-12 |
| `ev-003` | YC listing for FlashDrive (per triage verification) | ycombinator.com/companies/flashdrive | 2026-12-12 |

**Unknowns:** Exact agent-facing APIs/protocols (mounts, MCP, sync clients per OS) were not pinned here; check official docs before building agent workflows on it. Hosted service license identifier recorded as unknown per record policy.
