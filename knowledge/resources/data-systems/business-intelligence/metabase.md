---
schema_version: "2.0.0"
id: "tech:metabase"
record_revision: 2
kind: "cloud_service"
name: "Metabase"
aliases: []
summary: "Open-source (AGPL outside enterprise/) business-intelligence platform for dashboards and ad-hoc questions over operational databases, with hosted Starter/Pro cloud plans and self-hosting."
primary_category: "data-systems"
subcategory: "business-intelligence"
tags: ["managed-saas", "self-hosted", "open-source", "business-intelligence", "free-tier", "sql"]
maintainer:
  name: "Metabase"
  type: "company"
  url: "https://www.metabase.com"
external_ids:
  github_repo: "metabase/metabase"
links:
  official_site: "https://www.metabase.com"
  documentation: "https://www.metabase.com/docs/latest/"
  repository: "https://github.com/metabase/metabase"
  changelog: "https://github.com/metabase/metabase/releases"
  pricing: "https://www.metabase.com/pricing"
  security_advisories: null
license:
  spdx: "AGPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Open Source self-hosted is free with unlimited users; cloud Starter $90/month billed annually, Pro $517.50/month billed annually, plus per-user rates beyond included seats."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Open Source"
      price_usd_month: 0
      summary: "Self-hosted AGPL edition with free unlimited users; you operate the instance and its application database."
    - name: "Starter"
      price_usd_month: 90
      summary: "$90/month billed annually ($100 monthly, $1,080/year); first 5 users included, then $6/user/month."
    - name: "Pro"
      price_usd_month: 517.5
      summary: "$517.50/month billed annually ($575 monthly); first 10 users included, then $12/user/month; SSO and row/column permissions."
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "AGPL source outside enterprise/ and Metabase Commercial License inside it; hosted Starter/Pro are separate commercial plans."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "major_minor"
  latest_stable: "0.65.9"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2024-10-23"
    - major: '1'
      status: unknown
      released_at: "2024-10-23"
fit:
  use_when:
    - statement: "Non-SQL users need dashboards and ad-hoc questions over your databases without a code-first metrics layer."
      evidence_ids: ["ev-003"]
  avoid_when:
    - statement: "You need governed, code-defined metrics from a dbt/semantic-layer project rather than GUI-built questions."
      evidence_ids: ["ev-003"]
  tradeoffs:
    - statement: "Fast self-serve BI over operational data, traded against AGPL terms, GUI-modelled (not code-governed) metrics, and per-user cloud pricing."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:lightdash"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "GUI-question BI (Metabase) versus dbt-native governed-metrics BI (Lightdash) for warehouse analytics."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-003"]
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Metabase connects to PostgreSQL as a supported database per official docs."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:mysql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Metabase connects to MySQL as a supported database per official docs."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["database_credentials", "outbound_network"]
  trust_notes: "Metabase holds read access to connected databases: use least-privilege read-only credentials, enable SSO/2FA on paid plans, and review collections/permissions."
evidence:
  - id: "ev-001"
    claim: "metabase/metabase LICENSE.txt states code outside enterprise/ is AGPL (GitHub identifies AGPL-3.0) and enterprise/ uses the Metabase Commercial License."
    source_url: "https://github.com/metabase/metabase/blob/master/LICENSE.txt"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official Metabase pricing lists Starter $90/month billed annually and Pro $517.50/month billed annually, plus per-user rates beyond included seats."
    source_url: "https://www.metabase.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Metabase documentation (versioned docs) covers questions, dashboards, and data apps over connected data sources."
    source_url: "https://www.metabase.com/docs/latest/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "GitHub releases page latest release was v0.65.9 when accessed on 2026-12-12."
    source_url: "https://github.com/metabase/metabase/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.65.9"
    observed_at: "2026-12-12"
  - id: "ev-005"
    claim: "Official metabase/metabase releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/metabase/metabase/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Metabase documentation lists PostgreSQL among the supported databases Metabase can connect to."
    source_url: "https://www.metabase.com/docs/latest/databases/connecting"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Metabase documentation lists MySQL among the supported databases Metabase can connect to."
    source_url: "https://www.metabase.com/docs/latest/databases/connecting"
    source_tier: "tier1_official_primary"
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Docs already reference v66 while the GitHub latest release seen was v0.65.9; confirm the current release before pinning a self-hosted version."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST"]
  auth_methods: ["api_token", "sso"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Open Source self-hosted: free unlimited users"
  data_portability: "Questions/dashboards are exportable; collections, models, and permissions need re-creation elsewhere"
---

# Metabase

## Overview
Metabase is a business-intelligence platform that lets non-SQL users ask questions and build dashboards over operational databases and warehouses. The Open Source edition is AGPL-licensed outside the `enterprise/` directory (which carries the Metabase Commercial License) and can be self-hosted; Starter/Pro are hosted cloud plans billed per instance with included seats.

## When to use
- Non-SQL users need dashboards and ad-hoc questions over your databases without a code-first metrics layer.

## When to avoid
- You need governed, code-defined metrics from a dbt/semantic-layer project rather than GUI-built questions.

## Installation and setup
Run the official Docker image (or use Metabase Cloud), point it at an application database, then connect your data sources in the admin UI:

```bash
docker run -d -p 3000:3000 --name metabase metabase/metabase
```

## Configuration and usage
Admins connect databases with least-privilege credentials; users build questions with the graphical query builder or SQL, save them to collections, and assemble dashboards. Manage permissions per collection/database, especially on SSO-enabled plans.

## Limitations and trade-offs
- GUI-built questions are fast to create but are not code-governed metrics; consistency depends on curation discipline.
- Cloud pricing combines a base fee with per-user charges beyond included seats (5 on Starter, 10 on Pro).

## Security and trust
- Use read-only, least-privilege database credentials for connected sources.
- Enable SSO/2FA where your plan supports it and review collection permissions; dashboards can expose sensitive operational data.

## Version notes
- Self-hosted releases are pinned here at `0.65.9` from the GitHub releases page (accessed 2026-12-12); official docs already reference v66, so confirm the current release before pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LICENSE.txt: AGPL outside enterprise/, Metabase Commercial License inside enterprise/. | github.com | 2026-12-12 |
| `ev-002` | Official pricing lists Starter $90/month and Pro $517.50/month billed annually. | metabase.com | 2026-12-12 |
| `ev-003` | Official versioned docs cover questions, dashboards, and data apps. | metabase.com | 2026-12-12 |
| `ev-004` | GitHub releases latest was v0.65.9 when accessed. | github.com | 2026-12-12 |

**Unknowns:** Docs already reference v66 while the GitHub latest release seen was v0.65.9; confirm the current release before pinning a self-hosted version.
