---
schema_version: "2.0.0"
id: "tech:1password"
record_revision: 3
kind: "cloud_service"
name: "1Password (Secrets Automation)"
aliases: []
summary: "Hosted secrets automation from 1Password integrating vaults into development and CI/CD workflows, injecting secrets into processes, pipelines, and applications via CLI, SDKs, and the Connect API."
primary_category: "infrastructure-ops"
subcategory: "secrets-config"
tags: ["managed-saas", "secrets", "security", "ci-cd", "api-first"]
maintainer:
  name: "1Password"
  type: "company"
  url: "https://1password.com"
links:
  official_site: "https://1password.com"
  documentation: "https://developer.1password.com/docs/"
  repository: "https://github.com/1Password/connect"
  changelog: null
  pricing: "https://1password.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "paid"
  summary: "Proprietary SaaS subscriptions by plan/vault/team usage; current prices belong on official 1Password pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Unified Access Platform
      price_usd_month: null
      summary: Pricing is tailored to your organization’s needs and the capabilities you require; contact sales for a quote.
    - name: Enterprise Password Manager
      price_usd_month: null
      summary: Request a quote; fixed monthly price and billing basis are not shown.
    - name: SaaS Manager
      price_usd_month: null
      summary: Request a quote; fixed monthly price and billing basis are not shown.
    - name: Privileged Access
      price_usd_month: null
      summary: Request a quote; fixed monthly price and billing basis are not shown.
    - name: Device Trust
      price_usd_month: null
      summary: Request a quote; fixed monthly price and billing basis are not shown.
platforms: ["linux", "macos", "windows", "browser", "ios", "android", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted service rolls continuously; CLI/SDK/Connect components release independently and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-16"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{major: "0", status: "current", released_at: null}]
fit:
  use_when:
    - statement: "Your team already keeps secrets in 1Password vaults and wants CI/CD and dev workflows to inject them at runtime (op run/inject, service accounts) instead of duplicating secrets into CI stores."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a self-hosted secrets server you operate (Vault/OpenBao), dynamic cloud credentials as the core model, or secrets with no SaaS vault dependency."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Vault-native injection across CLI/CI/apps with familiar 1Password UX, traded against SaaS subscription and vault/service-account access design."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:github-actions"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "GitHub Actions workflows use 1Password service-account tokens / op CLI to inject vault secrets at job runtime without storing raw secrets in GitHub."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:hashicorp-vault"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Hosted vault-automation alternative to HashiCorp Vault for teams preferring 1Password vaults/service accounts over operating a self-hosted secrets/PKI server."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:bitwarden"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both manage credentials for teams; 1Password Secrets Automation injects vault secrets into dev and CI workflows while Bitwarden centres on vaults and sharing for users."
    status: "conditional"
    evidence_ids: ["ev-005"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["service_account_token", "vault_access", "outbound_network"]
  trust_notes: "Service-account tokens can read every secret in their vaults: scope one service account per pipeline/app, pass tokens via CI secret stores, rotate them, and audit vault/item access like production credentials."
evidence:
  - id: "ev-001"
    claim: "Official 1Password site describes Secrets Automation integrating vault secrets into developer/CI workflows; specific current pricing is not pinned here."
    source_url: "https://1password.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official 1Password developer documentation covers Secrets Automation, Connect API, service accounts, CLI (op run/inject), SDKs, and CI integrations."
    source_url: "https://developer.1password.com/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official 1Password pricing page lists commercial subscription plans for 1Password."
    source_url: "https://1password.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:1password: pricing.tiers (source: https://1password.com/pricing/enterprise).'
    source_url: https://1password.com/pricing/enterprise
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
  - id: "ev-005"
    claim: "Official Bitwarden site presents Bitwarden vaults for storing passwords and other sensitive information."
    source_url: "https://bitwarden.com/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Connect repository for 1Password (Secrets Automation) maintained by 1Password: description is Access your 1Password secrets using a 1Password Connect Server; README links developer docs."
    source_url: "https://github.com/1Password/connect"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-16"
unknowns:
  - "Exact current Secrets Automation plan/pricing, vault limits, and regional/residency options are not pinned here; check official 1Password pricing/docs before standardising pipelines on it."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST (Connect API)", "CLI (op)", "SDKs"]
  auth_methods: ["service_account_token", "oauth2", "sso", "passkey"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Vault items are exportable, but service accounts, Connect deployments, and pipeline wiring need re-creation in another secrets system"
---

# 1Password (Secrets Automation)

## Overview
1Password Secrets Automation is 1Password's hosted developer-secrets layer: secrets stay in encrypted 1Password vaults and are injected into local processes, CI jobs, and applications at runtime via service accounts, the `op` CLI (`op run`/`op inject`), SDKs, and the Connect API. The goal is one vault source of truth instead of copies of the same secret scattered across `.env` files and CI secret stores.

## When to use
- Your team already keeps secrets in 1Password vaults and wants CI/CD and dev workflows to inject them at runtime (op run/inject, service accounts) instead of duplicating secrets into CI stores.

## When to avoid
- You need a self-hosted secrets server you operate (Vault/OpenBao), dynamic cloud credentials as the core model, or secrets with no SaaS vault dependency.

## Installation and setup
Create a scoped service account + token in 1Password (store the token only in your CI/OS secret store), install the `op` CLI, and verify access without printing secrets:

```bash
brew install --cask 1password-cli # or OS package per official docs
op --version
op vault list --service-account-token "$OP_SERVICE_ACCOUNT_TOKEN" >/dev/null && echo vault-access-ok
```

## Configuration and usage
Use secret references (`op://vault/item/field`) in templates/env files; `op run` injects them into the child process environment so apps keep reading normal env vars:

```bash
op run --env-file=.env.tpl -- npm start
# .env.tpl contains lines like: DATABASE_URL=op://dev/db/connection_string
```

## Limitations and trade-offs
- Injection is pull-at-runtime, not dynamic credential brokering: long-lived database/API secrets still need rotation ownership somewhere.
- Every pipeline/app depends on vault + service-account design; a broad service account quietly becomes a master key across environments.

## Security and trust
- One service account per app/pipeline/environment, least-privilege vault access, tokens only from CI secret stores/OIDC where supported — never committed `op` tokens.
- Audit vault access grants and item changes; developers with vault edit rights effectively control every downstream secret consumer.

## Version notes
- The hosted service is `unversioned` here and rolls continuously; `op` CLI/SDK releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official 1Password site describes Secrets Automation integrating vault secrets into developer/CI workflows; specific current pricing is not pinned here. | 1password.com | 2026-12-11 |
| `ev-002` | Official 1Password developer documentation covers Secrets Automation, Connect API, service accounts, CLI (op run/inject), SDKs, and CI integrations. | developer.1password.com | 2026-12-11 |

**Unknowns:** Exact current Secrets Automation plan/pricing, vault limits, and regional/residency options are not pinned here; check official 1Password pricing/docs before standardising pipelines on it.
