---
schema_version: "2.0.0"
id: "tech:lightdash"
record_revision: 2
kind: "cloud_service"
name: "Lightdash"
aliases: []
summary: "Open-source (MIT outside ee/) dbt-native business-intelligence tool turning warehouse dbt models into governed metrics and dashboards, self-hostable or hosted as Cloud Pro from $3,000/month."
primary_category: "data-systems"
subcategory: "business-intelligence"
tags: ["managed-saas", "self-hosted", "open-source", "business-intelligence", "free-tier", "sql"]
maintainer:
  name: "Lightdash"
  type: "company"
  url: "https://www.lightdash.com"
external_ids:
  github_repo: "lightdash/lightdash"
links:
  official_site: "https://www.lightdash.com"
  documentation: "https://docs.lightdash.com/introduction"
  repository: "https://github.com/lightdash/lightdash"
  changelog: "https://github.com/lightdash/lightdash/releases"
  pricing: "https://www.lightdash.com/pricing"
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Open Source self-hosted is free with unlimited seats; Cloud Pro starts at $3,000/month flat with no per-seat pricing; embed/load add-ons are usage-based."
  status: "verified"
  evidence_ids: ["ev-002"]
  tiers:
    - name: "Open Source"
      price_usd_month: 0
      summary: "Self-hosted on your infrastructure with unlimited seats; community Slack support only."
    - name: "Cloud Pro"
      price_usd_month: 3000
      summary: "From $3,000/month hosted by Lightdash, unlimited users, no per-seat pricing (official pricing page accessed 2026-12-12)."
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "MIT-licensed core outside the ee/ directory, which carries its own license; Cloud Pro/Enterprise are separate commercial tiers."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.553.9"
  lts: null
  tracked_majors:
    - major: '3'
      status: current
      released_at: "2026-11-25"
fit:
  use_when:
    - statement: "Your warehouse models already live in dbt and you want those governed metrics exposed as a BI exploration/dashboard UI."
      evidence_ids: ["ev-002", "ev-003"]
  avoid_when:
    - statement: "You do not use dbt or want ad-hoc GUI questions over raw operational databases without a modelling layer."
      evidence_ids: ["ev-002", "ev-003"]
  tradeoffs:
    - statement: "dbt-native governance with unlimited-seat self-hosting, traded against dbt modelling discipline and separately licensed ee/ features."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:metabase"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "dbt-native governed-metrics BI (Lightdash) versus GUI-question BI (Metabase) for warehouse analytics."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-003"]
  - target_id: "tech:dbt"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Lightdash connects dbt projects, keeps them in sync, and uses metrics defined in dbt."
    status: "verified"
    evidence_ids: ["ev-006"]
  - target_id: "tech:postgresql"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Lightdash supports Postgres as a connectable warehouse."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["warehouse_credentials", "outbound_network"]
  trust_notes: "Lightdash queries your warehouse with configured credentials: scope them per project/environment, review user-level access controls, and check ee/ licensing before enabling those features."
evidence:
  - id: "ev-001"
    claim: "The lightdash/lightdash LICENSE states content outside the ee/ directory is MIT-licensed; ee/ content uses the license in its own LICENSE file."
    source_url: "https://github.com/lightdash/lightdash/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official Lightdash pricing lists Open Source self-hosted (unlimited seats) and Cloud Pro from $3,000/month with no per-seat pricing."
    source_url: "https://www.lightdash.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official Lightdash documentation covers the dbt-native BI product: data explorer, report builder, and warehouse integration."
    source_url: "https://docs.lightdash.com/introduction"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "GitHub releases page latest release was 3.553.9 when accessed on 2026-12-12."
    source_url: "https://github.com/lightdash/lightdash/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.553.9"
    observed_at: "2026-12-12"
  - id: "ev-005"
    claim: "Official lightdash/lightdash releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/lightdash/lightdash/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Lightdash dbt documentation says to connect a dbt project to Lightdash, keep it in sync, and use metrics defined in dbt."
    source_url: "https://docs.lightdash.com/integrations/dbt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Lightdash connect-your-project documentation states Lightdash supports Postgres as a warehouse alongside BigQuery, Snowflake, and others."
    source_url: "https://docs.lightdash.com/integrations/connect-project"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "The ee/ directory license terms and Enterprise custom pricing were not pinned here."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST"]
  auth_methods: ["api_token"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Open Source self-hosted: unlimited seats, community support"
  data_portability: "dbt project remains yours; dashboards/spaces and Lightdash-specific config need re-creation elsewhere"
---

# Lightdash

## Overview
Lightdash is a dbt-native business-intelligence tool: metrics and dimensions defined in your dbt project become an exploration and dashboard UI over the warehouse. The core is MIT-licensed (the `ee/` directory is separately licensed) and self-hostable with unlimited seats; Cloud Pro is hosted at a flat monthly price with no per-seat fees.

## When to use
- Your warehouse models already live in dbt and you want those governed metrics exposed as a BI exploration/dashboard UI.

## When to avoid
- You do not use dbt or want ad-hoc GUI questions over raw operational databases without a modelling layer.

## Installation and setup
Use Lightdash Cloud or self-host from the repository per official deployment docs, connect a warehouse, and point Lightdash at your dbt project:

```bash
# Self-hosted: follow the official deployment guide at docs.lightdash.com, then connect dbt + warehouse.
```

## Configuration and usage
You define metrics/dimensions in dbt YAML, then analysts explore and chart them in Lightdash without writing raw SQL. Dashboards/spaces and user permissions are managed in the Lightdash app.

## Limitations and trade-offs
- Value depends on dbt modelling discipline; undocumented models expose undocumented metrics.
- Features under `ee/` carry a different license than the MIT core, so check that file before enabling them.

## Security and trust
- Scope warehouse credentials per project/environment and review chart/space sharing settings.
- Treat dbt metric changes like code changes: they change reported numbers for executives.

## Version notes
- Self-hosted releases are pinned here at `3.553.9` from the GitHub releases page (accessed 2026-12-12); hosted Cloud Pro rolls separately.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | LICENSE: MIT outside ee/; ee/ uses its own LICENSE file. | github.com | 2026-12-12 |
| `ev-002` | Official pricing lists Open Source self-hosted and Cloud Pro from $3,000/month flat. | lightdash.com | 2026-12-12 |
| `ev-003` | Official docs cover the dbt-native explorer/report-builder BI product. | docs.lightdash.com | 2026-12-12 |
| `ev-004` | GitHub releases latest was 3.553.9 when accessed. | github.com | 2026-12-12 |

**Unknowns:** The ee/ directory license terms and Enterprise custom pricing were not pinned here.
