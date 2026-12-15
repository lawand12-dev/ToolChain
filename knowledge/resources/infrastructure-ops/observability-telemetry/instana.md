---
schema_version: "2.0.0"
id: "tech:instana"
record_revision: 2
kind: "cloud_service"
name: "Instana"
aliases: []
summary: "IBM Instana hosted APM/observability platform ingesting metrics, traces, logs, and events from agents on hosts, containers, and Kubernetes for end-to-end application performance monitoring."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["managed-saas", "observability", "metrics", "api-first"]
maintainer:
  name: "IBM Instana"
  type: "company"
  url: "https://www.instana.com"
links:
  official_site: "https://www.instana.com"
  documentation: "https://docs.instana.io/"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Proprietary SaaS subscriptions by hosts/tracing volume and plan; current prices belong on official Instana pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: PayPerUse
      price_usd_month: null
      summary: Usage-based pricing; shown starting rate is $0.04 per MVS hour per month, not a fixed monthly price. Pay only for what you consume; infrastructure-only monitoring or full observability; no time commitment; no add-ons.
    - name: SaaS
      price_usd_month: null
      summary: Shown starting rate is $23.10 per MVS per month, not a fixed monthly price. Flexible Essentials or Standard bundling; unlimited users and no limits on hosts or scale; flexible billing options.
    - name: Self-Hosted
      price_usd_month: null
      summary: Shown starting rate is $385.20 per MVS per year, not a fixed monthly price. Annual subscription with monthly updates, self-managed deployment and control over data and upgrade cadence; logs in context included.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted service rolls continuously; Instana agents/sensors release independently and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors:
    - major: "0"
      status: "current"
      released_at: null
fit:
  use_when:
    - statement: "You want managed APM with automatic host/container/Kubernetes instrumentation and strong tracing correlations without operating Prometheus/Tempo/Loki stacks."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need fully self-hosted observability you store on your infrastructure, strict data-residency/air-gap constraints, or only bare Prometheus metrics."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Zero-ops automatic APM/tracing across stacks, traded against per-host/volume SaaS pricing and telemetry leaving your clusters to IBM's cloud."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:datadog"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Hosted APM/observability alternative to Datadog for teams comparing automatic instrumentation, pricing units, and tracing depth."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:opentelemetry"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Instana ingests OpenTelemetry traces/metrics alongside its proprietary agents/sensors for unified application views."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Instana agents and sensors instrument Kubernetes workloads for tracing, metrics, and logs."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["agent_installation", "instana_agent_key", "outbound_network"]
  trust_notes: "Instana agents run on hosts/clusters shipping telemetry with an agent key: scope keys per account/environment, review sensor capabilities/permissions, and confirm data-residency/retention before installing fleet-wide."
evidence:
  - id: "ev-001"
    claim: "Official Instana site describes hosted application performance monitoring across infrastructure, containers, and Kubernetes; specific current pricing is not pinned here."
    source_url: "https://www.instana.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Instana documentation covers agents/sensors for hosts, Docker, and Kubernetes, tracing/metrics/logs ingestion, and OpenTelemetry integration."
    source_url: "https://docs.instana.io/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official IBM Instana pricing page describes plans for the Instana application performance monitoring platform."
    source_url: "https://www.ibm.com/products/instana/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current Instana pricing units, retention limits, and supported sensor/component matrix are not pinned here; check official Instana docs/pricing before fleet-wide rollout."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "agents/sensors", "web console"]
  auth_methods: ["api_token", "oauth2", "sso", "mfa"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Wrapped/standard telemetry (OTel) is portable; Instana correlation, dashboards, and alert wiring need re-creation elsewhere"
---

# Instana

## Overview
IBM Instana is a proprietary hosted APM/observability platform: lightweight agents/sensors on hosts, containers, and Kubernetes automatically instrument applications, streaming metrics, distributed traces, logs, and events into correlated end-to-end views. It targets teams who want Datadog-class automatic instrumentation and tracing without operating Prometheus/Tempo/Loki themselves — at SaaS per-host/volume pricing.

## When to use
- You want managed APM with automatic host/container/Kubernetes instrumentation and strong tracing correlations without operating Prometheus/Tempo/Loki stacks.

## When to avoid
- You need fully self-hosted observability you store on your infrastructure, strict data-residency/air-gap constraints, or only bare Prometheus metrics.

## Installation and setup
Create an Instana account, generate an agent key (store only in secret storage), and install host/container/Kubernetes agents per official docs:

```bash
# Agent installers/DaemonSets per official Instana docs for your platform; verify commands there
export INSTANA_AGENT_KEY="…" # from secret storage, never committed
```

## Configuration and usage
Tag Kubernetes namespaces/environments at the agent/sensor level so application views segment by your topology, not vendor defaults alone:

```
# Example sensor/agent config shape only; verify keys in official Instana docs
# instana.agent.key=<from-secret-storage>
# tags: {env: production, team: platform}
```

## Limitations and trade-offs
- Telemetry leaves your estate to a SaaS: data-residency, retention, and egress of trace payloads need compliance review before fleet rollout.
- Per-host/trace pricing punishes high-cardinality or chatty services; automatic instrumentation coverage varies by framework/version.

## Security and trust
- Agent keys and sensor privileges are fleet-wide: scope per environment, rotate keys, and review DaemonSet RBAC/securityContext like production code.
- Scrub sensitive data at instrumentation where possible; traces can contain payloads, headers, and SQL your compliance team cares about.

## Version notes
- The hosted service is `unversioned` here and rolls continuously; agent/sensor releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Instana site describes hosted application performance monitoring across infrastructure, containers, and Kubernetes; specific current pricing is not pinned here. | www.instana.com | 2026-12-11 |
| `ev-002` | Official Instana documentation covers agents/sensors for hosts, Docker, and Kubernetes, tracing/metrics/logs ingestion, and OpenTelemetry integration. | docs.instana.io | 2026-12-11 |

**Unknowns:** Exact current Instana pricing units, retention limits, and supported sensor/component matrix are not pinned here; check official Instana docs/pricing before fleet-wide rollout.
