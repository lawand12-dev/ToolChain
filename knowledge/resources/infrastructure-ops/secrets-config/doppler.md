---
schema_version: "2.0.0"
id: "tech:doppler"
record_revision: 3
kind: "cloud_service"
name: "Doppler"
aliases: []
summary: "Developer-first secrets management platform syncing environment variables and certificates to apps, CI, and clouds with scoped projects, configs, and integrations."
primary_category: "infrastructure-ops"
subcategory: "secrets-config"
tags: ["managed-saas", "secrets", "security", "api-first", "cli-first"]
maintainer:
  name: "Doppler"
  type: "company"
  url: "https://www.doppler.com"
links:
  official_site: "https://www.doppler.com"
  documentation: "https://docs.doppler.com/"
  repository: null
  changelog: null
  pricing: "https://www.doppler.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Freemium per-seat secrets management; Developer/Team/Enterprise prices verified on the official pricing page."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002", "ev-003"]
  tiers:
    - name: "Developer"
      price_usd_month: 0
      summary: "Free for 3 users; $8/month per additional user."
    - name: "Team"
      price_usd_month: 21
      summary: "$21/month per user; 14-day free trial."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing; contact us."
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted secrets service rolls continuously; the Doppler CLI is a client tool, but the service license is recorded as unknown."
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
    - statement: "A small or app-focused team wants .env secrets synced to local dev, CI, and cloud directly from a dashboard without operating Vault."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need dynamic short-lived credentials, PKI engines, or air-gapped self-hosting, or secrets must never leave your VPC."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fastest path from .env chaos to scoped, auditable secrets, traded against SaaS custody of production credentials."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:hashicorp-vault"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Developer-experience alternative to Vault for static env secrets; Vault remains stronger for dynamic credentials and PKI."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:infisical"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Managed SaaS alternative to Infisical's self-hosted-first secrets platform for teams that prefer vendor hosting."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:secrets-manager"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "AWS Secrets Manager is Amazon's hosted secrets store, an alternative to Doppler for cloud-native secret storage."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "service_token", "outbound_network"]
  trust_notes: "Doppler service tokens can read production secrets: scope tokens per config/environment, prefer short-lived CI tokens, and audit access logs for exports."
evidence:
  - id: "ev-001"
    claim: "Official Doppler site describes its secrets management platform; specific current plan pricing is not pinned in this entry."
    source_url: "https://www.doppler.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Doppler documentation covers projects/configs, the CLI, SDKs, integrations/syncs, access controls, and secret rotation."
    source_url: "https://docs.doppler.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Doppler pricing page lists Developer, Team and Enterprise per-seat plans with monthly prices (accessed 2026-12-12)."
    source_url: "https://www.doppler.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Doppler pricing page lists per-seat Developer, Team and Enterprise plans for its proprietary hosted secrets platform."
    source_url: "https://www.doppler.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current plan limits and prices change over time; check official Doppler pricing before budgeting."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST", "CLI (doppler)", "SDKs"]
  auth_methods: ["api_token", "service_token", "oauth2", "sso"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Secrets are exportable per config; projects, integrations, sync destinations, and access rules need re-creation elsewhere"
---

# Doppler

## Overview
Doppler is a proprietary, developer-first secrets SaaS: projects contain configs (dev/staging/prod) of environment variables, and the Doppler CLI/SDKs inject or sync them into local processes, CI jobs, and cloud platforms (AWS, GCP, Kubernetes, and more). It targets the common case — static application secrets done properly — instead of Vault's full cryptographic platform.

## When to use
- A small or app-focused team wants .env secrets synced to local dev, CI, and cloud directly from a dashboard without operating Vault.

## When to avoid
- You need dynamic short-lived credentials, PKI engines, or air-gapped self-hosting, or secrets must never leave your VPC.

## Installation and setup
Install the CLI, log in, and link the project/config for this repo; CI uses scoped service tokens instead:

```bash
curl -X sL https://doppler.com/install.sh | sh
doppler login
doppler setup
```

## Configuration and usage
Run any command with secrets injected; syncs update target platforms without committing env files:

```bash
doppler run -- npm test
doppler configs tokens create ci-prod --config prd --plain
doppler run --print-config-format.env >> .env.local
```

## Limitations and trade-offs
- Production secrets live in Doppler's cloud: trust, residency, and compliance reviews are vendor questions to settle up front.
- No dynamic credentials/PKI: database creds, cloud IAM, and certificates are separate systems where Vault fits better.

## Security and trust
- Mint one service token per pipeline/config with read-only scope; never reuse a personal token in CI.
- Enable SSO/MFA and review audit logs; a config-wide export is a bulk secret disclosure event.

## Version notes
- The hosted service is `unversioned` here; CLI releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Doppler site describes its secrets management platform; specific current plan pricing is not pinned in this entry. | doppler.com | 2026-12-11 |
| `ev-002` | Official Doppler documentation covers projects/configs, the CLI, SDKs, integrations/syncs, access controls, and secret rotation. | docs.doppler.com | 2026-12-11 |

**Unknowns:** Exact current plan limits and prices change over time; check official Doppler pricing before budgeting.
