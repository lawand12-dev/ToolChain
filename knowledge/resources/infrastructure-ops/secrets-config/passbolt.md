---
schema_version: "2.0.0"
id: "tech:passbolt"
record_revision: 2
kind: "cloud_service"
name: "Passbolt"
aliases: []
summary: "Team password and secrets manager with OpenPGP-based end-to-end encrypted vaults, offered self-hosted or as managed cloud, sharing credentials and secrets among users/groups with audit and API access."
primary_category: "infrastructure-ops"
subcategory: "secrets-config"
tags: ["open-source", "self-hosted", "managed-saas", "secrets", "security", "api-first"]
maintainer:
  name: "Passbolt"
  type: "company"
  url: "https://www.passbolt.com"
external_ids:
  github_repo: "passbolt/passbolt_api"
links:
  official_site: "https://www.passbolt.com"
  documentation: "https://help.passbolt.com/"
  repository: "https://github.com/passbolt/passbolt_api"
  changelog: "https://github.com/passbolt/passbolt_api/releases"
  pricing: "https://www.passbolt.com/pricing"
  security_advisories: null
license:
  spdx: "AGPL-3.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Community edition free to self-host, with paid Pro/Enterprise and managed-cloud tiers whose current prices belong on official Passbolt pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Community Edition
      price_usd_month: 0
      summary: 'Free forever: unlimited users, AGPLv3 open source; password management/sharing, private+shared folders, users/groups, 2FA secret-key auth, browser extensions+CLI, open API, RBAC, password expiry; community support'
    - name: Pro Edition
      price_usd_month: 4.9
      summary: '$4.9/month per user billed annually (min 10 users): all Community features plus tags, LDAP provisioning (AD/OpenLDAP), SSO (Microsoft/Google/OpenID), account recovery (escrow), activity log, VM appliance, next-business-day support'
    - name: Enterprise Edition
      price_usd_month: null
      summary: 'Custom pricing, tailor-made quote via sales: everything in Pro Edition plus high availability consulting, disaster recovery consulting, white glove migration and hosting, custom features development, 4 hours SLA phone and email support'
platforms: ["linux", "browser", "cloud"]
languages: ["PHP"]
software_status:
  state: "active"
  replaced_by: null
  note: "Open-core product (Community plus paid editions/cloud); exact license split per edition is not asserted here — check official licence terms before redistribution."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "5.19.0"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2016-07-01'
    - major: '2'
      status: eol
      released_at: '2018-04-11'
      snapshot_path: "knowledge/versions/tech-passbolt/2.md"
      migration_url: "https://api.github.com/repos/passbolt/passbolt_api/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2021-02-24'
      snapshot_path: "knowledge/versions/tech-passbolt/3.md"
      migration_url: "https://api.github.com/repos/passbolt/passbolt_api/releases?per_page=100&page=1"
    - major: '4'
      status: unknown
      released_at: '2023-05-23'
    - major: '5'
      status: current
      released_at: '2025-04-10'
fit:
  use_when:
    - statement: "A team needs shared passwords/secrets with per-user OpenPGP encryption, group-based sharing, and self-hosting or managed-cloud in a browser vault."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need dynamic short-lived cloud credentials/PKI brokering (Vault-style), machine-first secrets automation as the primary model, or no open-core edition split to evaluate."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Self-hostable team vault with end-to-end encrypted sharing, traded against human/browser-vault workflows and Community-vs-paid feature boundaries."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:hashicorp-vault"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Team shared-password vault alternative to HashiCorp Vault when the need is human-managed credentials/secrets sharing rather than dynamic secrets/PKI infrastructure."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:bitwarden"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "OpenPGP-based team password-manager alternative to Bitwarden for organisations preferring Passbolt's sharing model and self-hosted deployment."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:1password"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "1Password is a commercial password manager service; Passbolt is an open-source self-hosted password manager for teams."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["database_access", "smtp_or_mail_access", "admin_account", "outbound_network_for_cloud"]
  trust_notes: "Self-hosted instances hold encrypted vault data plus metadata and account-recovery flows: run behind TLS/VPN, back up DB/keys, enforce MFA/SSO where edition allows, and audit group sharing changes."
evidence:
  - id: "ev-001"
    claim: "Official Passbolt site describes its team password/secrets manager with self-hosted and cloud offerings; specific current edition pricing/feature split is not pinned here."
    source_url: "https://www.passbolt.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Passbolt help/documentation covers installation (self-hosted), vaults/groups/sharing, users/roles, encryption model, API/CLI basics, and managed-cloud/edition differences."
    source_url: "https://help.passbolt.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official passbolt/passbolt_api release v5.19.0 confirms latest stable version 5.19.0."
    source_url: "https://github.com/passbolt/passbolt_api/releases/tag/v5.19.0"
    source_tier: "tier1_official_primary"
    version_scope: "5.19.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official Passbolt pricing page presents Passbolt editions and plan pricing for teams."
    source_url: "https://www.passbolt.com/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official passbolt/passbolt_api releases page publishes the 5.x release history used for tracked majors."
    source_url: "https://github.com/passbolt/passbolt_api/releases"
    source_tier: "tier1_official_primary"
    version_scope: "5.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official passbolt/passbolt_api LICENSE.txt contains GNU Affero General Public License Version 3 terms."
    source_url: "https://raw.githubusercontent.com/passbolt/passbolt_api/HEAD/LICENSE.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current edition feature split, cloud pricing/regions, and per-edition license terms are not pinned here; check official Passbolt pricing/docs/licence before adopting beyond Community self-hosting."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST API", "browser vault/web app", "CLI/browser extensions"]
  auth_methods: ["password_plus_opengpg_key", "sso", "mfa"]
  regions_summary: "Self-hosted anywhere, or Passbolt managed cloud; exact current cloud regions belong on official Passbolt docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: "Community edition is free to self-host; exact current edition limits are not pinned here"
  data_portability: "Vault items export (encrypted) via backup/export paths; groups/roles, keys lifecycle, and shares need re-creation in another vault"
---

# Passbolt

## Overview
Passbolt is an open-core team password/secrets manager: users share vault items (passwords, secrets, notes, files) encrypted per-recipient with OpenPGP keys, organised in folders/groups, delivered self-hosted (PHP app + database) or as Passbolt Cloud, with browser extensions, mobile apps, REST API, and CLI. It targets human team credential sharing with an auditable, self-hostable option rather than Vault-style dynamic infrastructure secrets.

## When to use
- A team needs shared passwords/secrets with per-user OpenPGP encryption, group-based sharing, and self-hosting or managed-cloud in a browser vault.

## When to avoid
- You need dynamic short-lived cloud credentials/PKI brokering (Vault-style), machine-first secrets automation as the primary model, or no open-core edition split to evaluate.

## Installation and setup
For managed cloud, create the organisation/users in Passbolt Cloud; for self-hosting, follow the official install guide (web server, PHP, database, mail), then register the first admin and verify health checks:

```bash
# Self-hosted shape only; use the current official Docker/package install guide:
# deploy passbolt_api + database behind TLS, then run healthcheck:
passbolt healthcheck # verify current CLI/healthcheck command in official docs
```

## Configuration and usage
Create folders/groups mirroring team ownership, share items to groups (never broad "everyone" shares by default), and rotate shared credentials on membership changes:

```bash
# Conceptual admin flow; verify current API/CLI commands in official docs:
# create group -> add users -> share resource to group -> member accepts key sharing
echo "review sharing/audit log after every group membership change"
```

## Limitations and trade-offs
- Human vault workflows (key loss/recovery, sharing acceptance, rotation on offboarding) are operational processes, not just software settings.
- Community vs Pro/Enterprise/Cloud feature and support boundaries must be checked per needed feature; upgrades can cross edition lines.

## Security and trust
- Self-hosted: TLS everywhere, hardened DB/backups, restricted admin access, patched PHP stack, and tested restore of encrypted data + keys.
- Enforce MFA/SSO (edition permitting), review group shares and inactive users regularly, and treat account-recovery flows as high-risk admin paths.

## Version notes
- Passbolt follows semver for the API/app; the exact latest stable release and per-edition terms are not pinned — check GitHub releases and official pricing/docs before upgrading a self-hosted instance.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Passbolt site describes its team password/secrets manager with self-hosted and cloud offerings; specific current edition pricing/feature split is not pinned here. | passbolt.com | 2026-12-11 |
| `ev-002` | Official Passbolt help/documentation covers installation (self-hosted), vaults/groups/sharing, users/roles, encryption model, API/CLI basics, and managed-cloud/edition differences. | help.passbolt.com | 2026-12-11 |

**Unknowns:** Exact current edition feature split, cloud pricing/regions, and per-edition license terms are not pinned here; check official Passbolt pricing/docs/licence before adopting beyond Community self-hosting.
