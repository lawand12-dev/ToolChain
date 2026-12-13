---
schema_version: 2.0.0
id: tech:infisical
record_revision: 1
kind: developer_tool
name: Infisical
aliases:
  - Infisical Secrets Manager
summary: Open-source secrets management, internal PKI, and KMS platform that syncs encrypted environment variables across local dev, CI/CD, Kubernetes, and cloud providers.
primary_category: infrastructure-ops
subcategory: secrets-config
tags:
  - open-source
  - self-hosted
  - managed-saas
  - free-tier
  - secrets
  - security
  - cli-first
  - kubernetes
maintainer:
  name: Infisical, Inc.
  type: company
  url: https://infisical.com
external_ids:
  context7_id: /infisical/infisical
  github_repo: Infisical/infisical
links:
  official_site: https://infisical.com
  documentation: https://infisical.com/docs
  repository: https://github.com/Infisical/infisical
  changelog: https://github.com/Infisical/infisical/releases
  pricing: https://infisical.com/pricing
  security_advisories: https://infisical.com/security
license:
  spdx: MIT
  status: verified
  evidence_ids:
    - ev-001
pricing:
  model: freemium
  summary: Core secrets manager is MIT-licensed (with select enterprise modules under an enterprise license); Infisical Cloud offers a free tier plus paid team plans.
  status: verified
  evidence_ids:
    - ev-002
    - ev-005
  tiers:
    - name: Free
      price_usd_month: 0
      summary: For individuals with up to 5 identities and unlimited projects.
    - name: Pro
      price_usd_month: 20
      summary: $20 per identity per month billed annually ($23 monthly) for growing teams.
    - name: Advanced
      price_usd_month: 40
      summary: $40 per identity per month billed annually ($46 monthly) for scaling teams.
platforms:
  - linux
  - macos
  - windows
  - cloud
languages:
  - TypeScript
  - Go
  - Python
software_status:
  state: active
  replaced_by: null
  note: Modern developer-friendly alternative to HashiCorp Vault and Doppler with native Kubernetes Operator and GitHub Actions sync.
verification:
  status: verified
  last_verified_at: 2026-12-11
  review_interval_days: 120
versions:
  scheme: semver
  latest_stable: 0.167.18
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2025-08-08"
fit:
  use_when:
    - statement: A team wants to eliminate shared `.env` files by syncing encrypted secrets into local terminals, GitHub Actions, Vercel, AWS, and Kubernetes.
      evidence_ids:
        - ev-001
    - statement: You want an MIT-core self-hostable secrets platform with a modern web UI, secret versioning, and machine identities without Vault's operational steepness.
      evidence_ids:
        - ev-001
  avoid_when:
    - statement: You already run mature enterprise HashiCorp Vault clusters with custom HSM auto-unseal and dynamic database secret engines across legacy infrastructure.
      evidence_ids:
        - ev-001
  tradeoffs:
    - statement: Self-hosting requires operating Postgres and Redis securely and backing up root encryption keys; enterprise RBAC/audit features require paid licenses.
      evidence_ids:
        - ev-002
relationships:
  - target_id: tech:hashicorp-vault
    relation: alternative_to
    source_version_range: null
    target_version_range: null
    conditions: Simpler developer-centric secrets sync and KMS alternative to HashiCorp Vault.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:kubernetes
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Provides an official Kubernetes Secrets Operator for syncing secrets into cluster namespaces.
    status: verified
    evidence_ids:
      - ev-001
  - target_id: tech:github-actions
    relation: integrates_with
    source_version_range: null
    target_version_range: null
    conditions: Infisical GitHub Action injects secrets into CI jobs from the Infisical platform.
    status: verified
    evidence_ids:
      - ev-001
security:
  execution_model: network_service
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required:
    - network_access
    - api_secret_key
  trust_notes: Use short-lived Universal Auth / OIDC machine identities in CI rather than static service tokens; protect self-hosted ENCRYPTION_KEY in a cloud KMS.
evidence:
  - id: ev-001
    claim: Infisical v0.167.18 provides secrets management, CLI injection, Kubernetes operator, and cloud sync under an MIT core license.
    source_url: https://github.com/Infisical/infisical/releases
    source_tier: tier1_official_primary
    version_scope: 0.167.x
    observed_at: 2026-12-01
  - id: ev-002
    claim: Infisical pricing provides a free cloud tier and commercial Pro/Enterprise tiers for advanced RBAC, SAML SSO, and audit streams.
    source_url: https://infisical.com/pricing
    source_tier: tier1_official_primary
    version_scope: all
    observed_at: 2026-12-01
  - id: ev-003
    claim: Official documentation for Infisical describes setup, features, and usage workflows.
    source_url: https://infisical.com/docs
    source_tier: tier1_official_primary
    version_scope: 0.167.x
    observed_at: 2026-12-11
  - id: ev-004
    claim: Official site for Infisical describes the product, its features, and intended use.
    source_url: https://infisical.com
    source_tier: tier1_official_primary
    version_scope: 0.167.x
    observed_at: 2026-12-11
  - id: ev-005
    claim: Official Infisical pricing page lists Free, Pro at $20 per identity per month billed annually, and Advanced at $40.
    source_url: https://infisical.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: 2026-12-11
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:infisical: versions.tracked_majors (source: https://github.com/Infisical/infisical/releases).'
    source_url: https://github.com/Infisical/infisical/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - Exact boundary between MIT core and enterprise-licensed features in self-hosted builds should be verified in the repository LICENSE files per release.
spec:
  interface: cli
  install_methods:
    - brew install infisical/get-cli/infisical
    - docker compose up (self-hosted)
    - npm install -g @infisical/cli
  primary_workflows:
    - secret-injection
    - env-sync
    - secret-rotation
    - pki-certificates
  config_files:
    - .infisical.json
---

# Infisical

## Overview
Infisical is a secrets management, dynamic credential, and internal PKI platform built to replace ad-hoc `.env` files and fragmented cloud secret stores. Developers inject secrets cleanly via `infisical run -- <cmd>` locally while CI/CD, Vercel, AWS, and Kubernetes pull scoped secrets using machine identities.

## When to use
- Eliminating `.env` copy-pasting across developers, preview environments, GitHub Actions, and production clusters.
- Teams wanting an open-core, self-hostable or managed alternative to Doppler and HashiCorp Vault with low onboarding friction.

## When to avoid
- Deeply entrenched enterprise Vault deployments relying on specialized HSM seals or legacy Terraform Vault modules.

## Installation and setup
```bash
brew install infisical/get-cli/infisical
infisical login
infisical init
```

## Configuration and usage
```bash
# Inject environment secrets directly into process memory without writing .env to disk:
infisical run --env=dev -- npm run dev
```

## Limitations and trade-offs
- Self-hosted production clusters require redundant PostgreSQL + Redis plus strict backup procedures for the master `ENCRYPTION_KEY`.
- Features such as SAML SSO, approval workflows, and granular custom roles belong to commercial tiers.

## Security and trust
- Prefer OIDC or Kubernetes ServiceAccount machine identities over long-lived static tokens in CI/CD pipelines.
- Enable secret-change audit logs and enforce two-person approval for production secret mutations where available.

## Version notes
- `v0.167.18` (verified 2026-12-01 via GitHub Releases on `Infisical/infisical`).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Secrets manager, CLI, Kubernetes operator, `v0.167.18` | GitHub Releases / docs | 2026-12-01 |
| `ev-002` | Open-core free tier and commercial enterprise tiers | Infisical pricing | 2026-12-01 |
| `ev-003` | Official documentation | Official docs | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Exact boundary between MIT core and enterprise-licensed features in self-hosted builds should be verified in the repository LICENSE files per release.
