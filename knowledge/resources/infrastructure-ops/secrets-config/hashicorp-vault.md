---
schema_version: 2.0.0
id: tech:hashicorp-vault
record_revision: 2
kind: developer_tool
name: HashiCorp Vault
aliases:
  - Vault
  - HCP Vault
summary: Enterprise secrets management, dynamic database credentials, encryption-as-a-service (Transit), and PKI engine with multi-cloud IAM integration.
primary_category: infrastructure-ops
subcategory: secrets-config
tags:
  - self-hosted
  - managed-saas
  - secrets
  - security
  - cli-first
  - go
  - kubernetes
maintainer:
  name: HashiCorp (IBM)
  type: company
  url: https://www.hashicorp.com
external_ids:
  context7_id: /hashicorp/vault
  github_repo: hashicorp/vault
links:
  official_site: https://www.vaultproject.io
  documentation: https://developer.hashicorp.com/vault/docs
  repository: https://github.com/hashicorp/vault
  changelog: https://github.com/hashicorp/vault/releases
  pricing: https://www.hashicorp.com/products/vault/pricing
  security_advisories: https://discuss.hashicorp.com/c/security/52
license:
  spdx: BSL-1.1
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Community binary is source-available under BSL-1.1; Vault Enterprise (namespaces, HSM, disaster recovery replication) and HCP Vault Dedicated are commercial.
  status: verified
  evidence_ids:
    - ev-002
  tiers:
    - name: Pay-as-You-Go (PAYG)
      price_usd_month: null
      summary: On-demand, usage-based billing with no long-term commitment and a $500 credit to get you started.
    - name: Flex
      price_usd_month: null
      summary: Single and multi-year plans available with preferred pricing for maximum ROI.
    - name: Enterprise Self Managed
      price_usd_month: null
      summary: Fully customizable plans for maximum control.
platforms:
  - linux
  - macos
  - windows
  - cloud
languages:
  - Go
  - HCL
software_status:
  state: active
  replaced_by: null
  note: Widely deployed enterprise secrets and dynamic-credentials standard; OpenBao exists as a Linux Foundation MPL-2.0 community fork.
verification:
  status: verified
  last_verified_at: 2026-12-11
  review_interval_days: 120
versions:
  scheme: semver
  latest_stable: 2.2.2
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2020-11-11'
      eol_at: '2026-04-13'
    - major: '2'
      status: current
      released_at: '2026-04-14'
fit:
  use_when:
    - statement: You need dynamic short-lived database credentials, Transit encryption-as-a-service, PKI certificate issuance, and cloud IAM auth across large multi-cloud estates.
      evidence_ids:
        - ev-001
    - statement: You already standardize on Terraform/OpenTofu and Kubernetes CSI/Agent Injector pipelines with strict enterprise compliance requirements.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: A small team only needs simple `.env` syncing for web apps (Infisical or cloud-native KMS/Parameter Store has far lower operational overhead).
      evidence_ids:
        - ev-001
    - statement: Legal policy strictly forbids BSL-1.1 source-available licenses (evaluate OpenBao or Infisical MIT core).
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Self-hosting Vault HA (Raft storage, auto-unseal KMS, audit device availability) requires dedicated platform engineering care.
      evidence_ids:
        - ev-001
relationships:
  - target_id: tech:infisical
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Lighter developer-focused secrets platform alternative.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:kubernetes
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Supports Kubernetes auth method, Vault Agent Injector, and Secrets Store CSI driver.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:github-actions
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: GitHub Actions authenticates to Vault with OIDC JWT exchange for short-lived secrets.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: network_service
  osv_ecosystem: Go
  openssf_scorecard: 6.5
  permissions_required:
    - network_access
    - filesystem_write
  trust_notes: Configure KMS auto-unseal, revoke initial root tokens immediately after bootstrap, enable audit devices, and never run vault server -dev in production.
evidence:
  - id: ev-001
    claim: HashiCorp Vault v2.2.2 provides KV secrets, dynamic database credentials, Transit encryption, and PKI under BSL-1.1.
    source_url: https://github.com/hashicorp/vault/releases
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Vault pricing distinguishes Community Edition from commercial Vault Enterprise and managed HCP Vault Dedicated.
    source_url: https://www.hashicorp.com/products/vault/pricing
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official documentation for HashiCorp Vault describes setup, features, and usage workflows.
    source_url: https://developer.hashicorp.com/vault/docs
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official site for HashiCorp Vault describes the product, its features, and intended use.
    source_url: https://www.vaultproject.io
    source_tier: tier1_official_primary
    version_scope: 2.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:hashicorp-vault: versions.tracked_majors (source: https://github.com/hashicorp/vault/releases).'
    source_url: https://github.com/hashicorp/vault/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://endoflife.date/api/v1/products/hashicorp-vault/releases/1.21). endoflife.date product ''hashicorp-vault'' (https://endoflife.date/api/v1/products/hashicorp-vault), la…'
    source_url: https://endoflife.date/api/v1/products/hashicorp-vault/releases/1.21
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: context draft applied to tech:hashicorp-vault: pricing.tiers (source: https://www.hashicorp.com/en/pricing?tab=vault).'
    source_url: https://www.hashicorp.com/en/pricing?tab=vault
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - Exact HCP Vault hourly cluster pricing and Enterprise namespace licensing require current HashiCorp quotes.
spec:
  interface: cli
  install_methods:
    - brew install hashicorp/tap/vault
    - apt install vault
    - docker pull hashicorp/vault
  primary_workflows:
    - dynamic-secrets
    - kv-secrets
    - transit-encryption
    - pki-ca
  config_files:
    - vault.hcl
    - policy.hcl
---

# HashiCorp Vault

## Overview
HashiCorp Vault is a battle-tested secrets management, dynamic credential, and cryptographic services engine written in Go. Beyond storing static KV secrets, Vault generates ephemeral PostgreSQL/AWS/SSH credentials on demand, issues internal TLS certificates (PKI), and performs encryption-as-a-service via its Transit engine.

## When to use
- Platform teams operating multi-cloud or Kubernetes fleets that need dynamic short-lived database credentials, PKI automation, and centralized audit trails.
- Regulated environments requiring HSM integration and mature policy-as-code (HCL) governance.

## When to avoid
- Early-stage startups that just want synced environment variables for Next.js/Vercel/GitHub Actions (Vault's seal/unseal and Raft ops add unnecessary complexity).
- Organizations disallowing BSL-1.1 source-available licenses (consider OpenBao, the Linux Foundation MPL-2.0 fork, or Infisical).

## Installation and setup
```bash
brew install hashicorp/tap/vault
vault version
```

## Configuration and usage
```hcl
path "secret/data/payments/*" {
  capabilities = ["read"]
}
```
```bash
vault kv get -mount=secret payments/stripe
```

## Limitations and trade-offs
- Operational failure modes (sealed clusters, full audit log disks blocking requests) can take down dependent applications if HA and monitoring are neglected.
- Namespaces, performance replication, and HSM auto-unseal features require commercial Vault Enterprise.

## Security and trust
- Revoke the bootstrap root token after configuring OIDC/Kubernetes/AppRole auth and least-privilege HCL policies.
- Never start Vault with `-dev` outside ephemeral local testing because dev mode disables TLS and stores secrets unencrypted in memory.

## Version notes
- `v2.2.2` (verified 2026-12-01 via GitHub Releases on `hashicorp/vault`).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Vault v2.2.2 secrets, dynamic creds, PKI, BSL-1.1 | GitHub Releases / docs | 2026-12-01 |
| `ev-002` | Community vs Enterprise and HCP Vault tiers | HashiCorp pricing | 2026-12-01 |
| `ev-003` | Official documentation | Official docs | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Exact HCP Vault hourly cluster pricing and Enterprise namespace licensing require current HashiCorp quotes.
