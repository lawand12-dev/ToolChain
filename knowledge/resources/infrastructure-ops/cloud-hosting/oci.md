---
schema_version: "2.0.0"
id: "tech:oci"
record_revision: 2
kind: "cloud_service"
name: "Oracle Cloud Infrastructure"
aliases: ["OCI", "Oracle Cloud"]
summary: "Oracle's enterprise IaaS and PaaS cloud providing compute, storage, networking, Oracle Container Engine for Kubernetes, and managed databases through APIs, CLI, and SDKs."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first", "cli-first"]
maintainer:
  name: "Oracle"
  type: "company"
  url: "https://www.oracle.com/cloud/"
links:
  official_site: "https://www.oracle.com/cloud/"
  documentation: "https://docs.oracle.com/en-us/iaas/"
  repository: null
  changelog: null
  pricing: "https://www.oracle.com/cloud/pricing/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary cloud billed per resource and consumption, with negotiated enterprise pricing common; current rates belong on official Oracle pricing docs."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Usage
      price_usd_month: null
      summary: Usage-based OCI services; page examples include VM instance (AMD, 4 vCPUs, 16 GB RAM, monthly) $54 and Block storage (1 TB, monthly) $43.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted cloud rolls continuously; OCI CLI and SDK releases roll independently and are not pinned in this entry."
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
    - statement: "You run Oracle workloads or want enterprise IaaS/PaaS with OCI tenancies, compartments, and Kubernetes (OKE) managed by API or Terraform."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want a small, simple VM catalogue and console, or your stack is already committed to AWS/GCP/Azure service ecosystems."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep Oracle database and enterprise integrations with Terraform support, traded against OCI-specific IAM/compartment complexity."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The OCI Terraform provider manages compute, networking, compartments, and OKE clusters through OCI APIs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Oracle Container Engine for Kubernetes (OKE) provides managed Kubernetes clusters on OCI compute and networking."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:azure"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both are hyperscale public clouds; OCI and Azure differ in regions, pricing, and managed service catalogs."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["oci_api_key", "tenancy_config", "outbound_network"]
  trust_notes: "OCI API signing keys and tenancy admin policies are root-grade credentials: scope policies by compartment and group, protect private keys, and audit policy changes."
evidence:
  - id: "ev-001"
    claim: "Official Oracle Cloud site describes OCI services and pricing; specific current rates are not pinned in this entry."
    source_url: "https://www.oracle.com/cloud/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official OCI documentation covers compute, networking, compartments and IAM policies, OKE Kubernetes, storage, CLI, and SDKs."
    source_url: "https://docs.oracle.com/en-us/iaas/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "The official Oracle Cloud pricing page describes pricing for OCI services under Oracle commercial terms."
    source_url: "https://www.oracle.com/cloud/pricing/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current prices, region list, Always Free limits, and service availability change over time; check official Oracle docs before budgeting."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "CLI (oci)", "SDKs"]
  auth_methods: ["api_key", "instance_principal", "federation_sso"]
  regions_summary: "Global Oracle regions; exact current list and realm/region availability belong on official OCI docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "VMs and object storage are portable; compartments, IAM policies, VCN wiring, and Oracle PaaS services need re-provisioning elsewhere"
---

# Oracle Cloud Infrastructure

## Overview
Oracle Cloud Infrastructure (OCI) is Oracle's proprietary enterprise cloud: compute (including bare metal and GPU), block/object storage, virtual cloud networks, Oracle Container Engine for Kubernetes (OKE), analytics, and managed Oracle Database/Autonomous Database services. Access is through REST APIs, the OCI CLI, SDKs, Terraform, and the console, organised around tenancies, compartments, and IAM policies.

## When to use
- You run Oracle workloads or want enterprise IaaS/PaaS with OCI tenancies, compartments, and Kubernetes (OKE) managed by API or Terraform.

## When to avoid
- You want a small, simple VM catalogue and console, or your stack is already committed to AWS/GCP/Azure service ecosystems.

## Installation and setup
Install the OCI CLI, generate an API signing key pair, and configure a profile pointing at your tenancy and region:

```bash
mkdir -p ~/.oci && oci setup config
oci iam region-subscription list --cli-wait-to-stop
```

## Configuration and usage
Scope power by compartment and IAM policy rather than tenancy-wide admin, and script discovery through the CLI:

```bash
oci compute instance list -c "$COMPARTMENT_ID" --all
oci os object list -bn "$BUCKET" --prefix backups/
```

## Limitations and trade-offs
- OCI IAM, compartments, and VCN/security-list modelling are powerful but OCI-specific; teams new to Oracle pay a learning cost.
- Managed-service parity with AWS/GCP varies by area; verify the exact service and region before committing an architecture.

## Security and trust
- Protect API private keys like root credentials and prefer instance/resource principals over long-lived user keys in workloads.
- Review IAM policies in Git where possible; an over-broad tenancy policy grants cross-compartment production access.

## Version notes
- The hosted cloud is `unversioned` here and rolls continuously; OCI CLI/SDK releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Oracle Cloud site describes OCI services and pricing; specific current rates are not pinned in this entry. | oracle.com | 2026-12-11 |
| `ev-002` | Official OCI documentation covers compute, networking, compartments and IAM policies, OKE Kubernetes, storage, CLI, and SDKs. | docs.oracle.com | 2026-12-11 |

**Unknowns:** Exact current prices, region list, Always Free limits, and service availability change over time; check official Oracle docs before budgeting.
