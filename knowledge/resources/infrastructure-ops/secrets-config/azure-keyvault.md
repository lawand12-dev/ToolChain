---
schema_version: "2.0.0"
id: "tech:azure-keyvault"
record_revision: 2
kind: "cloud_service"
name: "Azure Key Vault"
aliases: []
summary: "Microsoft Azure managed service storing secrets, cryptographic keys, and certificates in hardened vaults with HSM-backed key protection, Azure RBAC/access-policy access, managed-identity integration, and audit logging."
primary_category: "infrastructure-ops"
subcategory: "secrets-config"
tags: ["managed-saas", "secrets", "security", "api-first", "cli-first"]
maintainer:
  name: "Microsoft"
  type: "company"
  url: "https://azure.microsoft.com/"
links:
  official_site: "https://azure.microsoft.com/en-us/products/key-vault"
  documentation: "https://learn.microsoft.com/en-us/azure/key-vault/"
  repository: null
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary Azure service billed per vault/key/secret operation and tier; current prices belong on official Azure pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Standard
      price_usd_month: null
      summary: Usage-based pricing; operations and key-rotation rates are charged per transaction or scheduled rotation. Standard HSM-protected keys are unavailable (N/A).
    - name: Premium
      price_usd_month: null
      summary: Usage-based pricing; operations and key rotation are charged per transaction or scheduled rotation. HSM-protected keys cost $1 per RSA 2,048-bit key per month or tiered per-key monthly rates for advanced key types; managed HSM pools are $3.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted Azure service rolls continuously; Azure CLI/SDK clients release independently and are not pinned here."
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
    - statement: "Your Azure workloads need managed secrets/keys/certificates with HSM-backed protection, Azure AD/RBAC or managed-identity access, rotation, and diagnostic audit logs."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You are multi-cloud/on-premises-first and need a portable self-hosted vault (Vault/OpenBao), or only need encryption keys without secret storage."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Turnkey, compliance-grade Azure-native secret/key custody with identity integration, traded against Azure lock-in and per-operation pricing at high volume."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:azure"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Key Vault is an Azure resource accessed with Azure identities (RBAC/managed identities) from Azure workloads via REST/CLI/SDKs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:hashicorp-vault"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Managed Azure vault alternative to self-hosted HashiCorp Vault for Azure-only teams preferring Microsoft-operated HSM custody over running a vault cluster."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:aws-kms"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Azure Key Vault and AWS KMS both provide managed cloud key and secret protection in their respective clouds."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["azure_ad_identity", "vault_access_policies", "outbound_network"]
  trust_notes: "Vault access policies/RBAC are credential-root for stored secrets: per-app managed identities, least-privilege roles, diagnostic-log auditing, and rotation/versioning discipline."
evidence:
  - id: "ev-001"
    claim: "Official Microsoft Azure Key Vault documentation covers vaults for secrets, keys, and certificates, access policies/Azure RBAC, managed identities, and logging/monitoring."
    source_url: "https://learn.microsoft.com/en-us/azure/key-vault/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Microsoft Azure product page describes Key Vault cloud HSM-backed key/secret/certificate storage; exact current pricing/tiers are not pinned here."
    source_url: "https://azure.microsoft.com/en-us/products/key-vault"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Microsoft presents Azure Key Vault as a cloud service for storing secrets, keys, and certificates."
    source_url: "https://azure.microsoft.com/en-us/products/key-vault"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:azure-keyvault: pricing.tiers (source: https://azure.microsoft.com/en-us/pricing/details/key-vault/).'
    source_url: https://azure.microsoft.com/en-us/pricing/details/key-vault/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current vault tiers (standard/premium HSM), operation pricing, region availability, and feature limits are not pinned here; check official Microsoft Learn/pricing docs before budgeting."
spec:
  service_model: "paas"
  self_hostable: false
  api_styles: ["REST", "CLI", "web console", "SDKs"]
  auth_methods: ["azure_ad_rbac", "managed_identity", "access_policy"]
  regions_summary: "Available in Azure regions; exact current list belongs on official Microsoft Learn/pricing docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Secrets/certificates can be exported per permissions and keys used via APIs, but HSM-protected key material is non-exportable; vault wiring/managed identities need re-provisioning elsewhere"
---

# Azure Key Vault

## Overview
Azure Key Vault is Microsoft's managed custody service in Azure: vaults store secrets, keys (standard or Premium HSM-backed), and certificates behind Azure AD authentication — RBAC or vault access policies — with managed-identity access from App Service/AKS/VMs, key/secret versioning and rotation, and diagnostic logs shipped to Log Analytics.

## When to use
- Your Azure workloads need managed secrets/keys/certificates with HSM-backed protection, Azure AD/RBAC or managed-identity access, rotation, and diagnostic audit logs.

## When to avoid
- You are multi-cloud/on-premises-first and need a portable self-hosted vault (Vault/OpenBao), or only need encryption keys without secret storage.

## Installation and setup
Create a vault and grant your workload identity (managed identity/RBAC) least-privilege data-plane access, storing any admin credentials only in secret storage:

```bash
# Example Azure CLI shape only; verify commands/roles in official Microsoft Learn docs
az keyvault create --name <vault> --resource-group <rg> --location <region>
az keyvault secret set --vault-name <vault> --name db-password --file ./secret.txt # never commit the file; verify flags per docs
```

## Configuration and usage
Prefer Azure RBAC mode with per-app managed identities and enable diagnostic logging from day one:

```
# Azure RBAC roles (example names; verify current role definitions in Microsoft Learn)
# Key Vault Secrets Officer / Key Vault Crypto Officer / Key Vault Certificate Officer
# Assign these only to the specific app identities that need each data-plane permission
```

## Limitations and trade-offs
- Azure-locked by design: identities, networking (private endpoints/firewall), and SDK/admin plane do not port to other clouds or on-premises.
- HSM-backed keys are intentionally non-exportable; exit means re-issuing keys/certs and re-encrypting data under a new custodian.

## Security and trust
- Data-plane roles are secret-root: one managed identity per app/env, no shared vault-admin humans in pipelines, and alerting on diagnostic logs.
- Enable purge protection/soft-delete where appropriate, rotate secrets/keys on schedule, and firewall vault network access by default.

## Version notes
- The hosted service is `unversioned` here and rolls continuously; Azure CLI/SDK releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Microsoft Azure Key Vault documentation covers vaults for secrets, keys, and certificates, access policies/Azure RBAC, managed identities, and logging/monitoring. | learn.microsoft.com | 2026-12-11 |
| `ev-002` | Official Microsoft Azure product page describes Key Vault cloud HSM-backed key/secret/certificate storage; exact current pricing/tiers are not pinned here. | azure.microsoft.com | 2026-12-11 |

**Unknowns:** Exact current vault tiers (standard/premium HSM), operation pricing, region availability, and feature limits are not pinned here; check official Microsoft Learn/pricing docs before budgeting.
