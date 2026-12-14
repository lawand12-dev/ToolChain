---
schema_version: "2.0.0"
id: "tech:keeper"
record_revision: 1
kind: "cloud_service"
name: "Keeper Secrets Manager"
aliases: []
summary: "Hosted secrets-management service from Keeper Security storing encrypted vault secrets and delivering them to applications, CI, and infrastructure via SDKs, CLI, and integrations instead of static credential files."
primary_category: "infrastructure-ops"
subcategory: "secrets-config"
tags: ["managed-saas", "secrets", "security", "ci-cd", "api-first"]
maintainer:
  name: "Keeper Security, Inc."
  type: "company"
  url: "https://www.keepersecurity.com"
links:
  official_site: "https://www.keepersecurity.com/keeper-secrets-manager/"
  documentation: "https://docs.keeper.io/en/secrets-manager/"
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
  summary: "Proprietary SaaS subscriptions by users/plan; current prices belong on official Keeper Security pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted service rolls continuously; Keeper SDKs/CLI/integrations release independently and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "Your organisation already uses Keeper vaults and wants applications/CI to fetch secrets at runtime (SDK/CLI/one-time shares) from encrypted records instead of duplicated `.env`/CI secret copies."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a self-hosted secrets server you operate (Vault/OpenBao/Passbolt), dynamic cloud-credential brokering as the core model, or secrets with no SaaS vault dependency."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Vault-native runtime secret delivery with Keeper's zero-knowledge model, traded against SaaS subscription and per-application token/vault access design."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:hashicorp-vault"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Hosted vault-delivery alternative to HashiCorp Vault for teams preferring Keeper vaults/tokens over operating a self-hosted secrets/PKI server."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "GitHub Actions jobs use Keeper Secrets Manager integrations/SDKs with scoped tokens to inject vault secrets at runtime instead of storing raw secrets in GitHub."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["access_token", "vault_access", "outbound_network"]
  trust_notes: "Access tokens can read every secret in their granted vaults/records: scope one token per app/pipeline, pass tokens via CI secret stores/short-lived mechanisms, rotate them, and audit record access."
evidence:
  - id: "ev-001"
    claim: "Official Keeper Security site describes Keeper Secrets Manager for application/CI secret delivery; specific current pricing is not pinned in this entry."
    source_url: "https://www.keepersecurity.com/keeper-secrets-manager/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Keeper documentation covers Secrets Manager records/vaults, access tokens, SDKs/CLI, one-time shares, and application/CI integrations."
    source_url: "https://docs.keeper.io/en/secrets-manager/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:keeper: license.spdx (source: https://www.keepersecurity.com/keeper-secrets-manager/).'
    source_url: https://www.keepersecurity.com/keeper-secrets-manager/
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current Secrets Manager plan/pricing, token lifetimes, and regional/residency options are not pinned here; check official Keeper docs/pricing before standardising pipelines on it."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST/SDKs", "CLI", "CI integrations"]
  auth_methods: ["access_token", "oauth2", "sso", "mfa"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Vault records are exportable, but access tokens, record types, and pipeline wiring need re-creation in another secrets system"
---

# Keeper Secrets Manager

## Overview
Keeper Secrets Manager is Keeper Security's hosted developer-secrets layer: secrets live as encrypted records in Keeper vaults and applications/CI fetch them at runtime via scoped access tokens, SDKs, CLI, or integrations, rather than copying static credentials into `.env` files and CI stores. It extends Keeper's consumer/enterprise password vault into machine-secret delivery.

## When to use
- Your organisation already uses Keeper vaults and wants applications/CI to fetch secrets at runtime (SDK/CLI/one-time shares) from encrypted records instead of duplicated `.env`/CI secret copies.

## When to avoid
- You need a self-hosted secrets server you operate (Vault/OpenBao/Passbolt), dynamic cloud-credential brokering as the core model, or secrets with no SaaS vault dependency.

## Installation and setup
Create title-scoped vaults/records and a least-privilege access token (store only in CI/OS secret storage), install an SDK/CLI per official docs, and verify retrieval without printing secrets:

```bash
pip install keeper-secrets-manager-cli # example shape; verify current package/installer in official docs
export KSM_TOKEN="…" # from secret storage, never committed
keeper-secrets-manager list >/dev/null && echo ksm-access-ok # verify subcommands in official docs
```

## Configuration and usage
Fetch fields by record/field UID in application code (or inject in CI steps) so apps see normal in-memory config, never committed files:

```python
# Example shape only; verify current SDK API/signatures in official docs
# config = get_secret("record-uid", "database-url")  # resolve env/credentials at startup
```

## Limitations and trade-offs
- Delivery is pull-at-runtime, not dynamic credential brokering: long-lived database/API secrets still need a rotation owner somewhere.
- Every app/pipeline needs token/vault design; an over-broad token quietly becomes a master key across records and environments.

## Security and trust
- One token per app/pipeline/environment, least-privilege record access, tokens only from CI secret stores — never committed KSM tokens.
- Audit vault/record/token grants; Keeper vault admins effectively control every downstream secret consumer and rotation workflow.

## Version notes
- The hosted service is `unversioned` here and rolls continuously; Keeper SDK/CLI releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Keeper Security site describes Keeper Secrets Manager for application/CI secret delivery; specific current pricing is not pinned in this entry. | keepersecurity.com | 2026-12-11 |
| `ev-002` | Official Keeper documentation covers Secrets Manager records/vaults, access tokens, SDKs/CLI, one-time shares, and application/CI integrations. | docs.keeper.io | 2026-12-11 |

**Unknowns:** Exact current Secrets Manager plan/pricing, token lifetimes, and regional/residency options are not pinned here; check official Keeper docs/pricing before standardising pipelines on it.
