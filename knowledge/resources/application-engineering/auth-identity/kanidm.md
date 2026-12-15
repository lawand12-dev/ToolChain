---
schema_version: "2.0.0"
id: "tech:kanidm"
record_revision: 2
kind: "cloud_service"
name: "Kanidm"
aliases: []
summary: "Rust-based identity management server providing LDAP and OAuth2/OpenID Connect authentication, Unix account integration, and self-hosted directory services."
primary_category: "application-engineering"
subcategory: "auth-identity"
tags: ["open-source", "self-hosted", "auth", "security", "rust"]
maintainer: {name: "Kanidm contributors", type: "community", url: "https://kanidm.com"}
external_ids: {github_repo: "kanidm/kanidm"}
links: {official_site: "https://kanidm.com", documentation: "https://kanidm.github.io/kanidm_docs/", repository: "https://github.com/kanidm/kanidm", changelog: null, pricing: null, security_advisories: null}
license:
  spdx: "MPL-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MPL-2.0 open-source self-hosted identity server."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "cloud"]
languages: ["Rust"]
software_status:
  state: "active"
  replaced_by: null
  note: "Kanidm is a self-hosted server written in Rust; you operate its directory and replication yourself."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.12.3"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2024-05-01"
fit:
  use_when:
    - {statement: "You want a self-hosted Rust identity server offering LDAP and OIDC to your apps.", evidence_ids: ["ev-002"]}
    - {statement: "Your Linux fleet needs Kanidm Unix account integration for machines.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You want a hosted identity cloud; managed IdPs remove directory operations.", evidence_ids: ["ev-002"]}
    - {statement: "You need SCIM-heavy enterprise provisioning that larger IdPs already ship.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Kanidm gives a small, secure self-hosted directory with LDAP/OIDC, traded against operating replication and backups yourself.", evidence_ids: ["ev-002"]}
relationships:
  - {target_id: "tech:authentik", relation: "alternative_to", status: "conditional", conditions: "Authentik is a flow-based self-hosted IdP; Kanidm is a Rust directory focused on LDAP/OIDC and Unix accounts.", evidence_ids: ["ev-002"]}
  - {target_id: "tech:keycloak", relation: "alternative_to", status: "conditional", conditions: "Keycloak is a broad identity broker; Kanidm is a smaller self-hosted directory server.", evidence_ids: ["ev-002"]}
  - target_id: "tech:zitadel"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Kanidm README groups Zitadel with Authentik and Authelia as IDM providers similar to Kanidm in many respects."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: "crates.io"
  openssf_scorecard: null
  permissions_required: ["network_listen", "persistent_storage"]
  trust_notes: "Kanidm holds your directory: protect its TLS keys and replication secrets, restrict admin roles, and back up the server state before upgrades."
evidence:
  - {id: "ev-001", claim: "The kanidm/kanidm repository distributes Kanidm under the MPL-2.0 License.", source_url: "https://github.com/kanidm/kanidm", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Kanidm documentation covers the server, LDAP and OAuth2/OIDC integration, and Unix account tooling.", source_url: "https://kanidm.github.io/kanidm_docs/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official kanidm/kanidm release v1.12.3 confirms latest stable version 1.12.3.", source_url: "https://github.com/kanidm/kanidm/releases/tag/v1.12.3", source_tier: "tier1_official_primary", version_scope: "1.12.3", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official kanidm/kanidm releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/kanidm/kanidm/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Kanidm README comparison section states Authentik, Authelia and Zitadel are IDM providers similar to Kanidm in many respects."
    source_url: "https://github.com/kanidm/kanidm/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Kanidm version was not verified in this revision; check official Kanidm releases."
  - "Exact latest stable Kanidm version was not verified in this revision; check the Kanidm releases."
spec:
  service_model: "saas_api"
  self_hostable: true
  api_styles: ["REST", "LDAP", "OAuth 2.0", "OpenID Connect"]
  auth_methods: ["ldap", "oidc", "oauth2", "unix_account", "mfa"]
---
# Kanidm
## Overview
Kanidm is a self-hosted identity management server written in Rust.
It serves LDAP and OAuth2/OpenID Connect to applications.
Kanidm Unix tooling integrates accounts on Linux machines.
Administration happens through its CLI and HTTPS APIs.
All state lives on servers you operate.
## When to use
- You want a self-hosted Rust identity server offering LDAP and OIDC to your apps.
- Your Linux fleet needs Kanidm Unix account integration for machines.
- See the fit evidence IDs in the frontmatter for the documented basis.
## When to avoid
- You want a hosted identity cloud; managed IdPs remove directory operations.
- You need SCIM-heavy enterprise provisioning that larger IdPs already ship.
## Installation and setup
Install Kanidm from your distribution packages or release binaries:
```bash
sudo dnf install kanidm-server kanidm-unixd-clients
```
## Configuration and usage
A minimal server configuration fragment:
```toml
bind = "[::]:8443"
ldapbind = "[::]:3636"
domain = "id.example.com"
origin = "https://id.example.com"
```
Provision the first admin, set the domain origin, and enrol Unix clients.
## Limitations and trade-offs
- Replication, TLS, and backups are your operational responsibility.
- Feature surface is narrower than Keycloak or Authentik.
- Unix integration is Linux-focused.
- Upgrades need tested rollback for directory state.
## Security and trust
- Kanidm holds your directory: protect its TLS keys and replication secrets, restrict admin roles, and back up the server state before upgrades.
- License and pricing claims are evidenced by ev-001; product claims by ev-002.
## Version notes
- Pin Kanidm server and client versions together.
- Back up directory state before upgrading.
- Exact latest-stable versions are not pinned where unverified; see Unknowns.
## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
|:---|:---|:---|:---|
| `ev-001` | The kanidm/kanidm repository distributes Kanidm under the MPL-2.0 License. | https://github.com/kanidm/kanidm | 2026-12-11 |
| `ev-002` | Official Kanidm documentation covers the server, LDAP and OAuth2/OIDC integration, and Unix account tooling. | https://kanidm.github.io/kanidm_docs/ | 2026-12-11 |
**Unknowns:** Exact latest stable Kanidm version was not verified in this revision; check official Kanidm releases. Exact latest stable Kanidm version was not verified in this revision; check the Kanidm releases.
