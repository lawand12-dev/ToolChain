---
schema_version: "2.0.0"
id: "tech:cribl"
record_revision: 2
kind: "cloud_service"
name: "Cribl"
aliases: []
summary: "Data-engineering platform for observability/machine data (Cribl Stream/Cloud, Edge, and Search) routing, reshaping, reducing, and replaying telemetry to chosen destinations without upfront instrumentation changes."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["managed-saas", "observability", "metrics", "analytics", "api-first", "self-hosted"]
maintainer:
  name: "Cribl, Inc."
  type: "company"
  url: "https://cribl.io"
links:
  official_site: "https://cribl.io"
  documentation: "https://docs.cribl.io/"
  repository: null
  changelog: null
  pricing: "https://cribl.io/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary platform priced by data volume/plan (cloud and self-managed deployments); current prices belong on official Cribl pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free plan; up to 1TB/day, unlimited pipelines and routes, and Community Support.
    - name: Standard
      price_usd_month: null
      summary: Credits utilized at ingest; up to 5TB/day, Git backup, notifications, and 8×5 Support.
    - name: Enterprise
      price_usd_month: null
      summary: Credits utilized at ingest; unlimited TB/day, multiple Workspaces, connected environments, RBAC & Federated Auth, and a dedicated 24×7 Support Team.
platforms: ["linux", "windows", "cloud", "browser"]
software_status:
  state: "active"
  replaced_by: null
  note: "Cloud and self-managed Cribl deployments roll/release per product line (Stream/Edge/Search); exact latest releases are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "Your observability/SIEM/data-lake ingest costs are driven by volume or wrong formats, and you want to route, filter, enrich, redact, and replay data in flight to cheaper destinations."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need a single hosted dashboard/backend for one signal, have small steady telemetry volume, or cannot add a data-plane component between sources and destinations."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Vendor-neutral control over telemetry flows and destinations, traded against operating/governing another critical data pipeline and its volume pricing."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Cribl Stream ingests/forwards OpenTelemetry and other source formats, reshaping payloads before delivery to observability/storage destinations."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:datadog"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Cribl routes/reduces logs and metrics before they reach destinations such as Datadog, lowering ingestion volume while keeping the backend."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:splunk"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Cribl Stream can route and reshape observability data before delivery to Splunk and other destinations."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["source_credentials", "destination_credentials", "outbound_network"]
  trust_notes: "Cribl workers see nearly all telemetry and destination credentials: encrypt/scope credentials per route, redact secrets/PII in pipelines, and audit routing changes like production data-loss prevention."
evidence:
  - id: "ev-001"
    claim: "Official Cribl site describes its data-engineering platform for observability/machine data; specific current pricing/plan limits are not pinned in this entry."
    source_url: "https://cribl.io"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Cribl documentation covers Stream routes/pipelines, Edge collection, sources/destinations (including OpenTelemetry), processing functions, and Cribl Cloud/self-managed deployment."
    source_url: "https://docs.cribl.io/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Cribl pricing page presents Cribl pricing and plan information."
    source_url: "https://cribl.io/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:cribl: pricing.tiers (source: https://cribl.io/pricing/plan/).'
    source_url: https://cribl.io/pricing/plan/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current pricing by volume, deployment-model availability per product, and retention/search limits are not pinned here; check official Cribl pricing/docs."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST management API", "source/destination connectors (OTLP, syslog, HTTP, vendor APIs)"]
  auth_methods: ["api_token", "oauth2", "sso", "basic_auth_per_destination"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Routes/pipelines are configuration to re-create elsewhere; data itself remains in your chosen destinations, which aids exit"
---

# Cribl

## Overview
Cribl is a proprietary data-engineering platform for machine/observability data: Cribl Stream (cloud or self-managed) sits between sources and destinations, routing and processing logs, metrics, traces, and events in flight (filter, enrich, redact, reformat, sample, replay), with Edge for collection and Search for querying data in place. Applications/sources largely keep emitting as today; value comes from controlling what each destination receives and pays for.

## When to use
- Your observability/SIEM/data-lake ingest costs are driven by volume or wrong formats, and you want to route, filter, enrich, redact, and replay data in flight to cheaper destinations.

## When to avoid
- You only need a single hosted dashboard/backend for one signal, have small steady telemetry volume, or cannot add a data-plane component between sources and destinations.

## Installation and setup
Choose Cribl Cloud or a self-managed Stream/Edge deployment per official docs, create source/destination credentials in secret storage, then route a test source and verify delivery/sampling counts at the destination:

```bash
# Self-managed example shape; verify current installers in official docs
curl -L https://cdn.cribl.io/download/latest/cribl-linux-x64.tar.gz -o cribl.tar.gz # example only
echo "verify cribl version and worker status in UI/API before production routing"
```

## Configuration and usage
A pipeline reshapes/redacts in flight and a route selects the destination; keep permanent drops explicit and measured:

```yaml
# Simplified Cribl Stream pipeline shape; verify current function syntax in official docs
pipeline:
  - fn: eval
    expr: "normalized.severity = level" # example field normalisation
  - fn: redact
    rules: ["credit-cards", "passwords"]
route: {destination: "<observability-backend>", sampling_rate: 1.0}
```

## Limitations and trade-offs
- A central data plane is a critical dependency: throughput, worker sizing, and route misconfiguration can drop or duplicate telemetry everywhere at once.
- Savings depend on disciplined pipeline governance; unreviewed routes back to expensive destinations quietly restore the original bill.

## Security and trust
- Workers process sensitive payloads and hold destination credentials: encrypt credentials, scope per destination, redact PII/secrets in pipelines, and audit config changes.
- Validate that redaction/sampling rules actually fired (counts/samples) — a silent pipeline error can leak fields to a new destination.

## Version notes
- Cribl products are `unversioned` in this entry and roll/release per line (Stream/Edge/Search/Cloud); check official docs/releases and pin self-managed versions before upgrading workers.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Cribl site describes its data-engineering platform for observability/machine data; specific current pricing/plan limits are not pinned in this entry. | cribl.io | 2026-12-11 |
| `ev-002` | Official Cribl documentation covers Stream routes/pipelines, Edge collection, sources/destinations (including OpenTelemetry), processing functions, and Cribl Cloud/self-managed deployment. | docs.cribl.io | 2026-12-11 |

**Unknowns:** Exact current pricing by volume, deployment-model availability per product, and retention/search limits are not pinned here; check official Cribl pricing/docs.
