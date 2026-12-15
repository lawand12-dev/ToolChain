---
schema_version: "2.0.0"
id: "tech:scaleway"
record_revision: 2
kind: "cloud_service"
name: "Scaleway"
aliases: []
summary: "European cloud from Scaleway providing virtual and bare-metal servers, Kubernetes, serverless containers and functions, object storage, and networking through a REST API and CLI."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first", "cli-first"]
maintainer:
  name: "Scaleway"
  type: "company"
  url: "https://www.scaleway.com"
external_ids:
  github_repo: "scaleway/scaleway-cli"
links:
  official_site: "https://www.scaleway.com/"
  documentation: "https://www.scaleway.com/en/docs/"
  repository: "https://github.com/scaleway/scaleway-cli"
  changelog: "https://github.com/scaleway/scaleway-cli/releases"
  pricing: "https://www.scaleway.com/en/pricing/"
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary cloud billed per instance, storage, and requests; the scaleway-cli client is open source but current service prices are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: Billed per hour by instance type (EUR, quoted unconverted); e.g. DEV1-S €0.00898/hour (~€6.55/month), BASIC3-X2C-4G €0.03945/hour (~€28.79/month); Dedibox VPS starting at €4.99/month.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted cloud rolls continuously; scaleway-cli is an open-source client, but the cloud service license is recorded as unknown."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 2.68.0
  lts: null
  tracked_majors:
  - major: "2"
    status: "current"
    released_at: null
fit:
  use_when:
    - statement: "You want European VMs, managed Kubernetes, or serverless containers/functions managed by API or CLI with simpler pricing than a hyperscaler."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a hyperscaler-scale catalogue of managed machine-learning, analytics, or industry services in many global regions."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "European data residency and a broad-for-its-size catalogue (IaaS to serverless), traded against thinner global coverage and ecosystem depth than AWS/GCP/Azure."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Scaleway Terraform provider manages instances, Kubernetes clusters, object storage, and networking through the Scaleway API."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Scaleway managed Kubernetes (Kapsule) runs clusters on its instances, managed via API/CLI/Terraform."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:digitalocean"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are cloud hosting platforms with compute instances and managed services; Scaleway is EU-focused while DigitalOcean serves a global customer base."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_network"]
  trust_notes: "Scaleway API secret keys can create and delete infrastructure: create one key per automation/project, enable IP restrictions where available, and keep keys out of Git."
evidence:
  - id: "ev-001"
    claim: "Official Scaleway site describes its cloud products and pricing; specific current prices are not pinned in this entry."
    source_url: "https://www.scaleway.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Scaleway documentation covers instances, managed Kubernetes, serverless products, object storage, networking, and the CLI."
    source_url: "https://www.scaleway.com/en/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official scaleway/scaleway-cli LICENSE file states the Apache-2.0 license terms."
    source_url: "https://raw.githubusercontent.com/scaleway/scaleway-cli/HEAD/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official scaleway/scaleway-cli release v2.68.0 confirms Scaleway CLI version 2.68.0."
    source_url: "https://github.com/scaleway/scaleway-cli/releases/tag/v2.68.0"
    source_tier: "tier1_official_primary"
    version_scope: "2.68.0"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:scaleway: pricing.tiers (source: https://www.scaleway.com/en/pricing/virtual-instances/).'
    source_url: https://www.scaleway.com/en/pricing/virtual-instances/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current prices, instance plans, and zone list change over time; check official Scaleway pricing and docs before budgeting."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "CLI (scaleway-cli)"]
  auth_methods: ["api_token"]
  regions_summary: "Zones mainly in France, the Netherlands, and Poland; exact current list belongs on official Scaleway docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Standard Linux VMs, containers, and objects are portable; managed databases, functions, and networking wiring need re-provisioning"
---

# Scaleway

## Overview
Scaleway is a proprietary European cloud spanning IaaS (virtual and bare-metal servers), managed Kubernetes,
serverless containers and functions, databases, object storage, and networking. Everything is manageable through a
REST API, the `scw` CLI, Terraform, and a console, with a catalogue that goes beyond plain VMs while staying smaller
and more Europe-centred than the hyperscalers.

## When to use
- You want European VMs, managed Kubernetes, or serverless containers/functions managed by API or CLI with simpler pricing than a hyperscaler.

## When to avoid
- You need a hyperscaler-scale catalogue of managed machine-learning, analytics, or industry services in many global regions.

## Installation and setup
Create an API secret key (and default project) in the console, keep the key only in your secret manager, then
configure the CLI:

```bash
export SCW_SECRET_KEY=...
scw init
scw instance server list
```

## Configuration and usage
Create an instance with an explicit image, type, and zone; prefer Terraform for repeatable fleets:

```bash
scw instance server create image=ubuntu_jammy type=DEV1-S name=web-1 zone=fr-par-2
scw k8s cluster list
```

## Limitations and trade-offs
- European concentration is a feature for residency and a constraint for global latency: check zone availability per product before designing multi-region services.
- Managed-service depth and third-party ecosystem trail the hyperscalers; some services have fewer regions, quotas, or integrations.

## Security and trust
- Use one API key per automation with the narrowest project scope, and rotate keys; default keys can delete whole projects.
- Attach security groups/firewalls at creation and audit public IPs; snapshots and volumes holding data need the same care as servers.

## Version notes
- The hosted cloud is `unversioned` here and rolls continuously; scaleway-cli releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Scaleway site describes its cloud products and pricing; specific current prices are not pinned in this entry. | scaleway.com | 2026-12-11 |
| `ev-002` | Official Scaleway documentation covers instances, managed Kubernetes, serverless products, object storage, networking, and the CLI. | scaleway.com | 2026-12-11 |

**Unknowns:** Exact current prices, instance plans, and zone list change over time; check official Scaleway pricing and docs before budgeting.
