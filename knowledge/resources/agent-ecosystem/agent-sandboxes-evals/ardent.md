---
schema_version: "2.0.0"
id: "tech:ardent"
record_revision: 2
kind: "cloud_service"
name: "Ardent"
aliases: ["TryArdent"]
summary: "Hosted Postgres branching service that clones production databases in seconds so coding agents can test migrations, backfills, and data fixes on isolated copies."
primary_category: "agent-ecosystem"
subcategory: "agent-sandboxes-evals"
tags: ["managed-saas", "free-tier", "api-first", "database", "y-combinator"]
maintainer:
  name: "Ardent"
  type: "company"
  url: "https://www.tryardent.com"
links:
  official_site: "https://www.tryardent.com"
  documentation: https://docs.tryardent.com/
  repository: null
  changelog: null
  pricing: "https://www.tryardent.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Base plan plus compute/storage usage; never pay for idle resources. Compute is billed per CU-hour and storage per GB-month after included usage."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Starter"
      price_usd_month: 0
      summary: "$0 plus compute & storage, $30 one-time credit, up to 3 projects, branches in <6s, community support."
    - name: "Scale"
      price_usd_month: 250
      summary: "$250/month plus compute & storage, $100/month in credits, unlimited projects, branches in <6s, Slack support."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing; unlimited compute/storage, custom BYOC, custom SLAs, deploy behind VPC, team access controls, dedicated support."
platforms: ["cloud", "linux", "macos", "windows"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted service rolls continuously; no pinned service version is recorded here."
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
    - statement: "Coding agents must validate database code against a 1:1 copy of production Postgres without test seed drift."
      evidence_ids: ["ev-001"]
    - statement: "You need many parallel, isolated Postgres clones (migrations, backfills, data cleaning) with fast creation and scale-to-zero compute."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You only need small seed fixtures or unit-test databases rather than production-faithful clones."
      evidence_ids: ["ev-001"]
    - statement: "The database is not Postgres, or must never leave your own infrastructure (BYOC is Enterprise-only per pricing)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Seconds-fast, storage-efficient clones and zero production blast radius, traded against per-CU-hour compute and per-GB-month storage billing."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:supabase"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Ardent clones Postgres databases for parallel agent testing and lists Supabase among the supported Postgres sources."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["database_connection_credentials", "api_token", "outbound_https"]
  trust_notes: "Clones contain production data: scope connection credentials, prefer Enterprise VPC/BYOC deployment for sensitive data, and delete branches when agent work finishes."
evidence:
  - id: "ev-001"
    claim: "Official Ardent site describes instant isolated clones of any Postgres database for parallel agent testing, with Supabase, AWS RDS, and PlanetScale support."
    source_url: "https://www.tryardent.com"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing lists Starter at $0 plus usage, Scale at $250/month plus usage, and Enterprise custom; compute $0.40/CU-hr and storage $0.70/GB-mo."
    source_url: "https://www.tryardent.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official YC page lists Ardent in the Spring 2026 batch (per triage verification, 2026-12-12)."
    source_url: "https://www.ycombinator.com/companies/ardent"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:ardent: links.documentation (source: https://docs.tryardent.com/).'
    source_url: https://docs.tryardent.com/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:ardent: license.spdx (source: https://www.tryardent.com/pricing).'
    source_url: https://www.tryardent.com/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "API/SDK surface, exact auth methods, regions, and docs portal were not pinned here; check official docs before integrating."
  - "Hosted service license recorded as unknown per record policy; proprietary terms were not evaluated."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API"]
  auth_methods: ["api_key"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Starter at $0 plus usage, $30 one-time credit, up to 3 projects."
  data_portability: "Branches are provider-managed clones of your Postgres (Supabase/RDS/PlanetScale sources); export data via your source database before leaving."
---

# Ardent

## Overview
Ardent is a hosted database-branching service for coding agents: it creates isolated clones of any Postgres database in under six seconds, with compute and storage isolated from production so agent testing has zero blast radius. Clones store only changes (no full duplicate per branch), scale compute to zero when idle, and support Supabase, AWS RDS, and PlanetScale sources. Teams use clones for migration testing, backfills, and data cleaning against a production-faithful copy instead of inaccurate seed files.

## When to use
- Coding agents must validate database code against a 1:1 copy of production Postgres without test seed drift.
- You need many parallel, isolated Postgres clones (migrations, backfills, data cleaning) with fast creation and scale-to-zero compute.

## When to avoid
- You only need small seed fixtures or unit-test databases rather than production-faithful clones.
- The database is not Postgres, or must never leave your own infrastructure (BYOC is Enterprise-only per pricing).

## Installation and setup
Sign up on the official site and connect a Postgres source (Supabase, AWS RDS, or PlanetScale); no local install is required for the hosted service:

```bash
# Hosted service: create an account at https://www.tryardent.com, then connect your Postgres source.
```

## Configuration and usage
Create a branch/clone from production, point the agent's database work at the clone connection string, and discard the branch when done. The pricing page meters compute at $0.40 per CU-hour (1 CU = 1 vCPU + 4 GB RAM) and storage at $0.70 per GB-month after included usage.

## Limitations and trade-offs
- Production-faithful clones necessarily contain production data; credential scoping and branch hygiene are part of operating cost.
- Usage billing rewards deleting idle branches; BYOC/VPC deployment is an Enterprise custom item.

## Security and trust
- Clones contain production data: scope connection credentials, prefer Enterprise VPC/BYOC deployment for sensitive data, and delete branches when agent work finishes.
- Each clone is isolated at compute and storage level per the homepage, but treat clone connection strings as production-grade secrets.

## Version notes
- The hosted service is `unversioned` here; no pinned stable version is recorded.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Instant isolated Postgres clones for parallel agent testing | tryardent.com | 2026-12-12 |
| `ev-002` | Starter $0, Scale $250/month, Enterprise custom; $0.40/CU-hr, $0.70/GB-mo | tryardent.com/pricing | 2026-12-12 |
| `ev-003` | YC Spring 2026 listing | ycombinator.com/companies/ardent | 2026-12-12 |

**Unknowns:** API/SDK surface, exact auth methods, regions, and docs portal were not pinned here; check official docs before integrating. Hosted service license recorded as unknown per record policy.
