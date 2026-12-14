---
schema_version: "2.0.0"
id: "tech:obsessiondb"
record_revision: 1
kind: "cloud_service"
name: "ObsessionDB"
aliases: []
summary: "Fully managed ClickHouse hosting on AWS, Google Cloud, and Azure in every public region, priced transparently per compute unit and compressed storage with free ingress/egress."
primary_category: "data-systems"
subcategory: "nosql-databases"
tags: ["managed-saas", "free-tier", "database", "analytics", "nosql", "y-combinator"]
maintainer:
  name: "ObsessionDB"
  type: "company"
  url: "https://obsessiondb.com"
links:
  official_site: "https://obsessiondb.com"
  documentation: "https://obsessiondb.com/docs"
  repository: null
  changelog: null
  pricing: "https://obsessiondb.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Calculator pricing in USD billed monthly: compute $20 per GB memory/node/month ($160 per compute unit = 2 vCPU + 8 GB) plus storage $25/TB/month after compression; ingress/egress free."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Free developer tier"
      price_usd_month: 0
      summary: "$0; kick-the-tires dev instance up to 4 vCPU / 8 GB RAM, no credit card required."
    - name: "Sized managed clusters"
      price_usd_month: null
      summary: "No flat monthly price: compute $160 per compute unit/node/month + storage $25/TB/month compressed, sized by memory tier (8-256 GB/node) and nodes (1-30); above $25,000/month becomes custom quote."
    - name: "BYOC"
      price_usd_month: null
      summary: "Annual fee (unpriced on fetched page) to run in your own AWS/Google Cloud account or on-prem/air-gapped; your cloud bills infra at your rates."
platforms: ["cloud"]
languages: ["SQL"]
software_status:
  state: "active"
  replaced_by: null
  note: "Runs native ClickHouse software (same wire protocol/SQL/client libraries per pricing FAQ); prices indicative and may vary by cloud/region."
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
    - statement: "You run ClickHouse workloads (real-time analytics, observability, BI) and want managed clusters sized by compute units and compressed TB with free ingress/egress."
      evidence_ids: ["ev-001"]
    - statement: "You want native ClickHouse compatibility — same wire protocol, SQL dialect, and client libraries — without migrating queries or tooling."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You need per-query pricing or a flat unlimited plan; ObsessionDB bills capacity (memory/nodes + compressed storage), not queries."
      evidence_ids: ["ev-001"]
    - statement: "Workloads exceed the calculator envelope (>256 GB/node or >$25,000/month) without a custom sizing conversation."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "Transparent capacity pricing (compute $160/CU-node + $25/compressed TB monthly, no per-query charges) traded against a vendor-managed control plane unless you choose BYOC."
      evidence_ids: ["ev-002"]
    - statement: "40-60% lower cost vs ClickHouse Cloud in vendor ClickBench comparisons, traded against vendor-benchmark conditions you must reproduce on your own workload."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:posthog
    relation: works_with
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:supabase
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:unsloth
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:archil
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:assistant-ui
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["cloud_account_or_byoc", "database_client_connections"]
  trust_notes: "Managed clusters run in your chosen cloud/region (or BYOC in your own AWS/GCP account, optionally air-gapped per the FAQ): keep data-classification rules in your own account design, use the included 24h point-in-time time travel carefully, and confirm subprocessors/GDPR terms on official pages."
evidence:
  - id: "ev-001"
    claim: "Official ObsessionDB pricing page describes fully managed ObsessionDB on AWS, Google Cloud, and Azure in every public region, as a drop-in native ClickHouse replacement."
    source_url: "https://obsessiondb.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing calculator rules state compute at $20/GB memory/node/month ($160/compute unit), storage $25/TB/month compressed, free ingress/egress, and a free developer tier up to 4 vCPU/8 GB."
    source_url: "https://obsessiondb.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists ObsessionDB (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/obsessiondb"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:posthog for tech:obsessiondb: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:supabase for tech:obsessiondb: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:unsloth for tech:obsessiondb: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:archil for tech:obsessiondb: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:assistant-ui for tech:obsessiondb: co-members of collection yc-infra-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-infra-startups).'
    source_url: https://toolchain.run/collections#yc-infra-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:obsessiondb: license.spdx (source: https://obsessiondb.com/pricing).'
    source_url: https://obsessiondb.com/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Final per-region prices vary (page states indicative pricing); confirm a sized quote for your cloud/region before committing."
  - "BYOC annual fee amount was not displayed on the fetched pricing page."
  - "Hosted service license identifier recorded as unknown per record policy; ObsessionDB states it is not affiliated with ClickHouse, Inc."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["native ClickHouse wire protocol", "SQL", "ClickHouse client libraries"]
  auth_methods: ["clickhouse_client_auth"]
  regions_summary: "AWS, Google Cloud, and Azure in every public region (per official pricing page)"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Free developer tier: up to 4 vCPU / 8 GB RAM, no credit card required."
  data_portability: "Native ClickHouse with standard protocol/SQL/clients keeps exit a data-move, not a rewrite; BYOC keeps infra in your account under an annual license/ops fee."
---

# ObsessionDB

## Overview
ObsessionDB is fully managed ClickHouse hosting: clusters run on AWS, Google Cloud, or Azure in every public region (or BYOC inside your own AWS/Google account, even air-gapped), using native ClickHouse software with the same wire protocol, SQL, and client libraries. Capacity is sold in compute units (2 vCPU + 8 GB): you pick per-node memory (8-256 GB tiers) and node count, storage is billed per compressed TB, and ingress/egress are always free with no per-query charges or minimum commitment.

## When to use
- You run ClickHouse workloads (real-time analytics, observability, BI) and want managed clusters sized by compute units and compressed TB with free ingress/egress.
- You want native ClickHouse compatibility — same wire protocol, SQL dialect, and client libraries — without migrating queries or tooling.

## When to avoid
- You need per-query pricing or a flat unlimited plan; ObsessionDB bills capacity (memory/nodes + compressed storage), not queries.
- Workloads exceed the calculator envelope (>256 GB/node or >$25,000/month) without a custom sizing conversation.

## Installation and setup
Start with the free developer tier from the console trial (no credit card), or size a cluster in the pricing calculator and talk to ObsessionDB for a trial on a cluster fitted to real data. Existing ClickHouse clients connect unchanged.

## Configuration and usage
Size by workload preset (real-time/observability/BI): e.g. observability at 64 GB/node, 3 nodes, 50 TB compressed in the calculator's typical starting points. Scale nodes/memory/storage anytime; self-service auto-scaling is listed as coming with 2.0, so resizing is manual for now.

## Limitations and trade-offs
- Calculator envelope bounds self-serve sizing: memory tiers to 256 GB/node, 1-30 nodes, and estimates above $25,000/month become custom quotes.
- Prices are indicative and vary by cloud/region; the calculator total is an estimate, not a contracted price.
- BYOC carries an unpriced annual fee on top of your own cloud bill.

## Security and trust
- Choose deployment boundary deliberately: vendor-managed cloud, BYOC in your own AWS/GCP account, or on-prem/air-gapped per the FAQ, with your cloud provider billing infra at your rates.
- Included 24h point-in-time time travel aids recovery but is not a substitute for your own backup/retention policy; confirm subprocessors and GDPR terms officially.

## Version notes
- The hosted service is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site describes the product as summarized in Overview | obsessiondb.com/pricing | 2026-12-12 |
| `ev-002` | Official pricing tiers/rates as summarized in pricing above | obsessiondb.com/pricing | 2026-12-12 |
| `ev-003` | YC listing for ObsessionDB (per triage verification) | ycombinator.com/companies/obsessiondb | 2026-12-12 |

**Unknowns:** Final per-region prices vary (page states indicative pricing); confirm a sized quote for your cloud/region before committing. BYOC annual fee amount was not displayed on the fetched pricing page. Hosted service license identifier recorded as unknown per record policy; ObsessionDB states it is not affiliated with ClickHouse, Inc.
