---
schema_version: "2.0.0"
id: "tech:linode"
record_revision: 2
kind: "cloud_service"
name: "Linode (Akamai Cloud)"
aliases: ["Akamai Cloud", "Linode"]
summary: "IaaS cloud from Akamai providing Linux VMs (Linodes), Kubernetes, object storage, and networking through a REST API, the linode-cli CLI, and console."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first", "cli-first"]
maintainer:
  name: "Akamai Technologies"
  type: "company"
  url: "https://www.akamai.com"
links:
  official_site: "https://www.linode.com/"
  documentation: "https://www.linode.com/docs/"
  repository: null
  changelog: null
  pricing: "https://www.linode.com/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary cloud billed per VM plan, storage, and add-ons; current prices belong on official Linode pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: Hourly/monthly per-instance pricing (1 GB VM example $0.0075/hr, billed monthly); managed databases billed monthly by plan size and node count.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted cloud rolls continuously under Akamai Cloud branding; client releases roll independently and are not pinned."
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
    - statement: "You want simple, predictable Linux VMs and networking managed by API, CLI, or Terraform without a hyperscaler service catalogue."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a broad catalogue of managed databases, serverless, or AI services under one cloud account and vendor contract."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Simple VM-first IaaS and pricing, traded against a narrower managed-service catalogue than AWS, GCP, or Azure."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Linode Terraform provider manages Linodes, volumes, firewalls, and Kubernetes clusters through the Linode API."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Linodes are plain Linux VMs, commonly provisioned as Docker hosts or self-managed PaaS nodes."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Linode Kubernetes Engine (LKE) provides managed Kubernetes clusters on Linode VMs."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "outbound_network"]
  trust_notes: "Linode API tokens can create and delete infrastructure: scope tokens per team, keep them out of Git, and protect firewall/SSH-key settings in review."
evidence:
  - id: "ev-001"
    claim: "Official Linode site describes Akamai Cloud VMs and pricing; specific current prices are not pinned in this entry."
    source_url: "https://www.linode.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Linode documentation covers the API, linode-cli, Linode VMs, Kubernetes, object storage, networking, and firewalls."
    source_url: "https://www.linode.com/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "The official Linode site presents Linode cloud services from Akamai, including VMs and managed Kubernetes."
    source_url: "https://www.linode.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current prices, VM plans, and location list change over time; check official Linode pricing and docs before budgeting."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "CLI (linode-cli)"]
  auth_methods: ["api_token", "oauth2"]
  regions_summary: "Global locations across the Americas, Europe, and Asia-Pacific; exact current list belongs on official Linode docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Standard Linux VMs and images are portable; firewalls, private networking, and managed-service wiring need re-provisioning"
---

# Linode (Akamai Cloud)

## Overview
Linode, now branded Akamai Cloud, is a proprietary IaaS offering: Linux VMs with managed networking, firewalls, block/object storage, databases, and a Kubernetes engine (LKE). Everything is manageable through the REST API, `linode-cli`, Terraform, and the web console, with a simpler VM-first price model than the hyperscalers.

## When to use
- You want simple, predictable Linux VMs and networking managed by API, CLI, or Terraform without a hyperscaler service catalogue.

## When to avoid
- You need a broad catalogue of managed databases, serverless, or AI services under one cloud account and vendor contract.

## Installation and setup
Create an API token in the Linode Cloud Manager, store it only in your secret manager, then configure the CLI context:

```bash
linode-cli configure
linode-cli linodes list
```

## Configuration and usage
Keep compute behind a cloud firewall with key-only SSH, and manage fleets in Terraform where possible:

```bash
linode-cli linodes create --type g6-standard-2 --image linode/debian12 --label web-1
linode-cli firewalls list
```

## Limitations and trade-offs
- No hyperscaler-scale managed catalogue: you operate more of the database, Kubernetes, and security stack yourself.
- Region and plan availability varies; committed capacity needs checking against the live catalogue.

## Security and trust
- Treat API tokens as infrastructure-root credentials: scope them narrowly, rotate them, and never commit them to Git.
- Apply firewalls by default and audit exposed ports; a fresh VM is internet-scanned within minutes.

## Version notes
- The hosted cloud is `unversioned` here and rolls continuously; linode-cli releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Linode site describes Akamai Cloud VMs and pricing; specific current prices are not pinned in this entry. | linode.com | 2026-12-11 |
| `ev-002` | Official Linode documentation covers the API, linode-cli, Linode VMs, Kubernetes, object storage, networking, and firewalls. | linode.com | 2026-12-11 |

**Unknowns:** Exact current prices, VM plans, and location list change over time; check official Linode pricing and docs before budgeting.
