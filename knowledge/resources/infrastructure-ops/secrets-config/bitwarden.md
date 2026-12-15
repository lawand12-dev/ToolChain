---
schema_version: "2.0.0"
id: "tech:bitwarden"
record_revision: 3
kind: "cloud_service"
name: "Bitwarden"
aliases: []
summary: "Vault and secrets platform providing encrypted password/secret storage for individuals and organisations, including a Secrets Manager for application/API secrets accessed via CLI, SDKs, and APIs."
primary_category: "infrastructure-ops"
subcategory: "secrets-config"
tags: ["secrets", "security", "auth", "managed-saas", "api-first", "self-hosted"]
maintainer:
  name: "Bitwarden"
  type: "company"
  url: "https://bitwarden.com"
external_ids:
  github_repo: "bitwarden/server"
links:
  official_site: "https://bitwarden.com"
  documentation: "https://bitwarden.com/help/"
  repository: "https://github.com/bitwarden/server"
  changelog: "https://github.com/bitwarden/server/releases"
  pricing: "https://bitwarden.com/pricing/"
  security_advisories: "https://github.com/bitwarden/server/security/advisories"
license:
  spdx: "GPL-3.0-only"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Freemium password manager with free self-hosting; cloud plan prices verified on the official pricing page."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002", "ev-004"]
  tiers:
    - name: "Free"
      price_usd_month: 0
      summary: "$0; basic password management, always free."
    - name: "Premium"
      price_usd_month: 1.65
      summary: "$1.65/month billed annually at $19.80 per individual account."
    - name: "Families"
      price_usd_month: 3.99
      summary: "$3.99/month billed annually at $47.88; up to 6 users."
    - name: "Teams"
      price_usd_month: 4
      summary: "$4/month per user billed annually."
    - name: "Enterprise"
      price_usd_month: 6
      summary: "$6/month per user billed annually."
platforms: ["linux", "macos", "windows", "browser", "ios", "android", "cloud"]
languages: ["C#"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted cloud rolls continuously while server/clients release independently; components carry open-source licenses (confirm per-component terms)."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2026.11.3"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2016-10-07'
    - major: '2022'
      status: eol
      released_at: '2022-06-01'
      snapshot_path: "knowledge/versions/tech-bitwarden/2022.md"
      migration_url: "https://api.github.com/repos/bitwarden/server/releases?per_page=100&page=1"
    - major: '2023'
      status: unknown
      released_at: '2023-01-10'
    - major: '2024'
      status: unknown
      released_at: '2024-01-09'
    - major: '2025'
      status: unknown
      released_at: '2025-01-08'
    - major: '2026'
      status: current
      released_at: '2026-01-22'
fit:
  use_when:
    - statement: "You want encrypted vault/secrets storage for people and applications (Secrets Manager projects, access policies, CLI/API retrieval) in hosted cloud or self-hosted form."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need dynamic short-lived cloud/database credentials and PKI as the core model (Vault/OpenBao territory), or secrets logic beyond vault storage/access policy."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "End-to-end encrypted vaults with human + machine (Secrets Manager) access you can self-host, traded against static-secret lifecycle and plan/edition boundaries."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:hashicorp-vault"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Vault/secrets alternative to HashiCorp Vault for teams preferring Bitwarden's encrypted-vault + Secrets Manager model over Vault's dynamic-secrets/PKI architecture."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:infisical"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Secrets-management alternative to Infisical for organisations already standardising identities/vaults on Bitwarden cloud or self-hosted server."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Bitwarden self-host installation guide instructs installing Docker and Docker Compose on the host."
    status: "verified"
    evidence_ids: ["ev-007"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["vault_access_token", "client_credentials", "outbound_network"]
  trust_notes: "Machine access tokens/API keys can read project secrets: scope Secrets Manager service accounts per project/environment, keep tokens in CI secret stores, rotate them, and audit access policies like production IAM."
evidence:
  - id: "ev-001"
    claim: "The bitwarden/server repository LICENSE is the GNU General Public License version 3 text for the server component; confirm per-client/component licenses separately."
    source_url: "https://github.com/bitwarden/server/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Bitwarden help/documentation covers vaults/collections, Secrets Manager projects/secrets/access policies, CLI/API access, and self-hosting."
    source_url: "https://bitwarden.com/help/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official bitwarden/server release v2026.11.3 confirms latest stable version 2026.11.3."
    source_url: "https://github.com/bitwarden/server/releases/tag/v2026.11.3"
    source_tier: "tier1_official_primary"
    version_scope: "2026.11.3"
    observed_at: "2026-12-15"
  - id: ev-004
    claim: Official Bitwarden pricing page lists Free, Premium, Families, Teams and Enterprise plans with monthly prices billed annually (accessed 2026-12-12).
    source_url: https://bitwarden.com/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: "ev-005"
    claim: "Official bitwarden/server releases page publishes the 2026.x release history used for tracked majors."
    source_url: "https://github.com/bitwarden/server/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2026.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official bitwarden/server releases page lists versioned Bitwarden server releases."
    source_url: "https://github.com/bitwarden/server/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2026.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Bitwarden help installation guide instructs installing Docker and Docker Compose on the host machine."
    source_url: "https://bitwarden.com/help/install-on-premise-linux/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current plan pricing/limits per product (Passwords, Secrets Manager, enterprise) and latest server release are not pinned here; check official Bitwarden pricing/help and bitwarden/server releases."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "CLI (bw / bws)", "SDKs"]
  auth_methods: ["oauth2 client_credentials", "api_key", "sso", "passkey/webauthn"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Free individual vault tier exists; exact Secrets Manager/organisation allowances are not pinned here"
  data_portability: "Vault/Secrets Manager export is available per plan/tooling; projects, collections, and access policies need re-creation in another secrets system"
---

# Bitwarden

## Overview
Bitwarden is an end-to-end encrypted vault platform for passwords and secrets serving individuals and organisations: personal/team vaults and collections for people, plus a Secrets Manager (projects, secrets, access policies, machine service accounts) for applications and CI accessed via the `bws` CLI, SDKs, and APIs. The server is open-source and self-hostable, or you can use Bitwarden's hosted cloud.

## When to use
- You want encrypted vault/secrets storage for people and applications (Secrets Manager projects, access policies, CLI/API retrieval) in hosted cloud or self-hosted form.

## When to avoid
- You need dynamic short-lived cloud/database credentials and PKI as the core model (Vault/OpenBao territory), or secrets logic beyond vault storage/access policy.

## Installation and setup
Create a hosted account/organisation or self-host the server per official docs, create a Secrets Manager project/service account, and authenticate the `bws` CLI with its access token from a secret store:

```bash
bws project list   # after: export BWS_ACCESS_TOKEN from secret storage (see official Secrets Manager CLI docs)
```

## Configuration and usage
Retrieve a secret by ID (or sync a project into env vars in CI) rather than copying values into repos; humans use vault/collection permissions, machines use scoped service accounts:

```bash
bws secret list --project-id "$PROJECT_ID"
bws secret get "$SECRET_ID" --output json | jq -r .value
```

## Limitations and trade-offs
- Secrets Manager stores static secrets with access policy — rotation, dynamic credentials, and issuing cloud/database tokens remain your pipeline's job.
- Human vaults and machine Secrets Manager are related but distinct models/plans; standardising on one does not automatically cover the other.

## Security and trust
- End-to-end encryption protects vault contents at rest/in transit to Bitwarden, but access tokens/service accounts are the practical keys: scope per project, rotate, and audit.
- For self-hosted servers, patching, backups, SMTP/web-vault exposure, and database protection are your operations responsibility.

## Version notes
- Bitwarden server/clients follow semver-ish releases while hosted cloud rolls continuously; the exact latest stable release is not pinned — check bitwarden/server releases before self-host upgrades.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The bitwarden/server repository LICENSE is the GNU General Public License version 3 text for the server component; confirm per-client/component licenses separately. | github.com | 2026-12-11 |
| `ev-002` | Official Bitwarden help/documentation covers vaults/collections, Secrets Manager projects/secrets/access policies, CLI/API access, and self-hosting. | bitwarden.com | 2026-12-11 |

**Unknowns:** Exact current plan pricing/limits per product (Passwords, Secrets Manager, enterprise) and latest server release are not pinned here; check official Bitwarden pricing/help and bitwarden/server releases.
