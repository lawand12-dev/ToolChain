---
schema_version: "2.0.0"
id: "tech:azure"
record_revision: 2
kind: "cloud_service"
name: "Microsoft Azure"
aliases: []
summary: "Microsoft Azure global cloud providing IaaS and managed compute, data, identity, and AI services operated through the Azure CLI, SDKs, and REST APIs."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first", "serverless"]
maintainer:
  name: "Microsoft"
  type: "company"
  url: "https://azure.microsoft.com"
external_ids:
  github_repo: "Azure/azure-cli"
links:
  official_site: "https://azure.microsoft.com"
  documentation: "https://learn.microsoft.com/en-us/cli/azure/"
  repository: "https://github.com/Azure/azure-cli"
  changelog: null
  pricing: "https://azure.microsoft.com/en-us/pricing/"
  security_advisories: null
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary cloud billed by usage per service and region; current prices belong on official Azure pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: AI Flex Plan
      price_usd_month: null
      summary: One commitment across eligible Microsoft AI services; choose a 1- or 3-year term and pay monthly or upfront. Fixed monthly price not shown.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted cloud continuously updated; the Azure CLI client is open source but the cloud is proprietary."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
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
    - statement: "You need Azure compute, containers (AKS/Container Apps), managed data services, or Microsoft Entra identity with CLI/SDK automation."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require a fully self-hosted deployment target or want to avoid hyperscaler-specific APIs and identity models."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Deep Microsoft-ecosystem integration and broad managed services, traded against Azure-specific APIs, RBAC complexity, and usage pricing."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Terraform/OpenTofu provision Azure resources through the AzureRM provider."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:aws"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Azure and AWS are both public cloud platforms offering compute, storage, and networking services."
    status: "conditional"
    evidence_ids: ["ev-001"]
  - target_id: "tech:gcp"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Azure and Google Cloud are both public cloud platforms for running applications and data services."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["azure_credentials", "outbound_network"]
  trust_notes: "Prefer managed identity / workload federation and short-lived tokens over service-principal secrets; scope Entra app registrations and Azure RBAC per resource group."
evidence:
  - id: "ev-001"
    claim: "Official Microsoft Azure site describes the Azure cloud platform; specific current pricing is not pinned in this entry."
    source_url: "https://azure.microsoft.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Azure CLI documentation covers installing the Azure CLI and managing Azure resources from the terminal."
    source_url: "https://learn.microsoft.com/en-us/cli/azure/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Azure/azure-cli LICENSE file states the Azure CLI is distributed under the MIT License."
    source_url: "https://raw.githubusercontent.com/Azure/azure-cli/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:azure: pricing.tiers (source: https://azure.microsoft.com/en-us/pricing).'
    source_url: https://azure.microsoft.com/en-us/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current prices, commitments, and regional availability differ per service and change over time; check official Azure pricing before budgeting."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "CLI (Azure CLI)", "SDKs"]
  auth_methods: ["oauth2", "service_principal", "managed_identity", "sso"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Standard protocols (SQL, Kubernetes, containers) ease exit; Entra app registrations, ARM templates, and managed-service glue need migration work"
---

# Microsoft Azure

## Overview
Microsoft Azure is Microsoft's proprietary global cloud providing IaaS and managed services — VMs, AKS and Container Apps, serverless functions, SQL and Cosmos DB data services, storage, networking, and Entra ID identity — across many regions. Resources are operated through the Azure CLI, SDKs, and REST APIs secured by Entra accounts, service principals, and managed identities. Service prices are not pinned here.

## When to use
- You need Azure compute, containers (AKS/Container Apps), managed data services, or Microsoft Entra identity with CLI/SDK automation.

## When to avoid
- You require a fully self-hosted deployment target or want to avoid hyperscaler-specific APIs and identity models.

## Installation and setup
The official installer adds the `az` CLI; `az login` authenticates interactively. In CI use managed identity or workload federation instead of stored secrets.

```bash
curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash
az login
az account show
```

## Configuration and usage
Select the subscription explicitly and inspect `--output table` before mutating production resource groups:

```bash
az account set --subscription <subscription-id>
az group list --output table
az vm list --output table
```

## Limitations and trade-offs
- Azure RBAC and Entra app-registration sprawl are the main governance risk without regular access reviews.
- Per-service, per-region usage pricing requires tags, budgets, and idle-resource cleanup.

## Security and trust
- Use managed identities and federated credentials for automation; rotate or eliminate long-lived client secrets.
- Scope RBAC per resource group, enable diagnostic logs, and review role assignments before production exposure.

## Version notes
- Azure is a continuously updated hosted cloud (`unversioned`); the Azure CLI and each service API version independently.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Microsoft Azure site describes the Azure cloud platform; specific current pricing is not pinned in this entry. | azure.microsoft.com | 2026-12-11 |
| `ev-002` | Official Azure CLI documentation covers installing the Azure CLI and managing Azure resources from the terminal. | learn.microsoft.com | 2026-12-11 |

**Unknowns:** Exact current prices, commitments, and regional availability differ per service and change over time; check official Azure pricing before budgeting.
