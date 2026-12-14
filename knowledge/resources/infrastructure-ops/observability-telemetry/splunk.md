---
schema_version: "2.0.0"
id: "tech:splunk"
record_revision: 2
kind: "cloud_service"
name: "Splunk"
aliases: []
summary: "Proprietary data platform for searching, monitoring and analyzing machine data at scale, sold as Splunk Cloud and Enterprise plus security and observability products with quote-based platform pricing."
primary_category: "infrastructure-ops"
subcategory: "observability-telemetry"
tags: ["managed-saas", "self-hosted", "observability", "analytics", "api-first"]
maintainer:
  name: "Splunk"
  type: "company"
  url: "https://www.splunk.com"
links:
  official_site: "https://www.splunk.com"
  documentation: "https://help.splunk.com/en"
  repository: null
  changelog: null
  pricing: "https://www.splunk.com/en_us/products/pricing.html"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "enterprise"
  summary: "Splunk Platform pricing is quote-based via sales (activity, workload or ingest); Observability Cloud separately lists Free to 15 hosts, Essentials $95/host/month and Premier $150/host/month."
  status: "verified"
  evidence_ids: ["ev-002", "ev-003"]
  tiers:
    - name: Essentials Edition
      price_usd_month: null
      summary: Splunk Enterprise Security edition; activity-based, workload, or ingest pricing; quote required. Human-led, AI-accelerated defense; includes Artificial Intelligence, SIEM, Threat Intelligence, Detection Studio, and Exposure Analytics.
    - name: Premier Edition
      price_usd_month: null
      summary: Splunk Enterprise Security edition; activity-based, workload, or ingest pricing; quote required. Adaptive, autonomous defense; includes Essentials capabilities plus SOAR, UEBA, and Automated Threat Analysis.
    - name: Free Edition
      price_usd_month: 0
      summary: Observability Cloud edition; free, with up to 15 hosts and no time limit.
    - name: Infrastructure Edition
      price_usd_month: null
      summary: AppDynamics edition; starts at $6 per vCPU/month, billed annually. Includes Infrastructure Monitoring.
    - name: Premium Edition
      price_usd_month: null
      summary: AppDynamics edition; starts at $33 per host/month, billed annually. Includes Infrastructure Monitoring, Application Performance Monitoring, Database Monitoring, and Log Observability.
    - name: Enterprise Edition
      price_usd_month: null
      summary: AppDynamics edition; starts at $50 per host/month, billed annually. Includes Premium Edition capabilities plus Transaction Analytics.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted Cloud platform rolls continuously; Enterprise can run in private cloud/on-prem per official pricing page. Service license recorded as unknown."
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
    - statement: "You need to search and monitor large volumes of machine data (logs, metrics, events) with Splunk Cloud, or Enterprise in your own/private-cloud environment."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You want workload, ingest, activity-based or entity pricing matched to how your Splunk deployment is actually used."
      evidence_ids: ["ev-003"]
  avoid_when:
    - statement: "You need transparent self-serve list prices for the Splunk Platform; core platform SKUs are get-a-quote through sales."
      evidence_ids: ["ev-002", "ev-003"]
  tradeoffs:
    - statement: "Mature search/analytics and deployment choice (cloud or on-prem), traded against quote-based enterprise contracts and capacity-model complexity."
      evidence_ids: ["ev-002", "ev-003"]
relationships:
  - target_id: "tech:dynatrace"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Splunk searches and monitors machine data at scale, while Dynatrace provides APM and observability with automated root-cause analysis."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "ingest_credentials", "outbound_network"]
  trust_notes: "Treat ingest/search tokens as production credentials, filter and redact sensitive data before indexing (Ingest/Edge Processors), and review indexed-data retention and access controls per deployment."
evidence:
  - id: "ev-001"
    claim: "Official Splunk site presents the Splunk data platform for searching and monitoring machine data, with Platform, Security and Observability product lines."
    source_url: "https://www.splunk.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official pricing is get-a-quote for Splunk Cloud Platform and Enterprise; Observability Cloud lists Free (15 hosts), Essentials $95/host/month and Premier $150/host/month."
    source_url: "https://www.splunk.com/en_us/products/pricing.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official pricing-models page describes workload, ingest, activity-based and entity pricing, with contact-sales for a personalized estimate."
    source_url: "https://www.splunk.com/en_us/products/pricing/pricing-models.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:splunk: license.spdx (source: https://www.splunk.com/en_us/products/pricing.html).'
    source_url: https://www.splunk.com/en_us/products/pricing.html
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Splunk Platform, Security and ITSI prices are quote-based and were not pinned here; Observability Cloud edition prices are pinned in the summary only."
  - "Official help site returned HTTP 403 to the fetcher on 2026-12-12; documentation URL is taken from the official pricing-page footer."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST API", "search/query language (SPL)"]
  auth_methods: ["api_token", "sso"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Observability Cloud Free Edition: full platform for up to 15 hosts, no time limit (per pricing page)"
  data_portability: "Splunk Enterprise can run on your infrastructure; searches, dashboards, alerts and indexed data need re-creation or export work when leaving Splunk"
---

# Splunk

## Overview
Splunk is a proprietary data platform for indexing and searching machine data (logs, metrics, events and traces) to monitor and analyze systems and security posture. It is sold as vendor-managed Splunk Cloud Platform, self-managed Splunk Enterprise (including air-gapped), plus Security (Enterprise Security, SOAR) and Observability (Observability Cloud, AppDynamics, ITSI, On-Call) products. Platform pricing is deliberately quote-based.

## When to use
- You need to search and monitor large volumes of machine data (logs, metrics, events) with Splunk Cloud, or Enterprise in your own/private-cloud environment.
- You want workload, ingest, activity-based or entity pricing matched to how your Splunk deployment is actually used.

## When to avoid
- You need transparent self-serve list prices for the Splunk Platform; core platform SKUs are get-a-quote through sales.

## Installation and setup
Pick Splunk Cloud (vendor-managed, start a trial/download) or Splunk Enterprise (deploy in private cloud or on-prem), then forward telemetry in and search it:

```bash
# Hosted trial/download: https://www.splunk.com/en_us/download.html
# Then forward data with deployed forwarders/agents and query with SPL in Search & Reporting.
```

## Configuration and usage
Choose a pricing model first: workload (compute/storage for search), ingest (GB/day ingested), activity-based (ingest plus search), or entity (per host for observability/security). Use Ingest/Edge Processors to filter, redact and route data before indexing so budget follows signal, not noise.

## Limitations and trade-offs
- Four pricing models plus Cloud Flex reallocation are powerful but hard to compare like-for-like without a quote.
- SPL searches, dashboards and alert rules are Splunk-specific; leaving means re-creating that content elsewhere.

## Security and trust
- Scope ingest and search credentials per source/app and rotate them on ownership changes.
- Redact sensitive fields before indexing where possible, and audit who can search which indexes — indexed data often contains production secrets by accident.

## Version notes
- The hosted platform is `unversioned` here; Cloud and Enterprise releases roll on vendor cadence and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official site presents Platform, Security and Observability product lines. | splunk.com | 2026-12-12 |
| `ev-002` | Platform get-a-quote; Observability Cloud Free/Essentials $95/Premier $150 per host. | splunk.com/en_us/products/pricing.html | 2026-12-12 |
| `ev-003` | Workload, ingest, activity-based and entity pricing models; contact sales. | splunk.com/en_us/products/pricing/pricing-models.html | 2026-12-12 |

**Unknowns:** Splunk Platform, Security and ITSI prices are quote-based and were not pinned here; Observability Cloud edition prices are pinned in the summary only. Official help site returned HTTP 403 to the fetcher on 2026-12-12; documentation URL is taken from the official pricing-page footer.
