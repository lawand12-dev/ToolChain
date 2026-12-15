---
schema_version: "2.0.0"
id: "tech:conjur"
record_revision: 2
kind: "developer_tool"
name: "CyberArk Conjur"
aliases: []
summary: "CyberArk Conjur secrets-management platform delivering machine credentials to applications and Kubernetes workloads via authentication, policies-as-code, and secretless brokering patterns."
primary_category: "infrastructure-ops"
subcategory: "secrets-config"
tags: ["open-source", "secrets", "security", "self-hosted", "kubernetes", "api-first"]
maintainer:
  name: "CyberArk"
  type: "company"
  url: "https://www.cyberark.com"
external_ids:
  github_repo: "cyberark/conjur"
links:
  official_site: "https://www.conjur.org/"
  documentation: "https://docs.cyberark.com/conjur-open-source/latest/en/content/overview/conjur-oss-suite-overview.html"
  repository: "https://github.com/cyberark/conjur"
  changelog: "https://github.com/cyberark/conjur/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "LGPL-3.0-only"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open-source Conjur suite free to run (server under LGPLv3, clients Apache-2.0 per official repo; exact SPDX not pinned here); CyberArk enterprise licensing and infrastructure are separate."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Mixed licensing upstream (LGPLv3 server, Apache-2.0 clients) with commercial CyberArk tiers; exact SPDX expression is not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.27.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2017-12-04"
    - major: '1'
      status: current
      released_at: "2018-07-24"
fit:
  use_when:
    - statement: "Your applications/Kubernetes workloads need machine-secret delivery with strong workload authentication and policy-as-code (CyberArk Conjur OSS/enterprise), including secretless injection patterns."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a single-binary self-hosted vault with PKI/dynamic-secrets depth (Vault/OpenBao), or a pure SaaS secrets manager with no server to operate."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Policy-driven, authenticator-rich machine-secret brokering at enterprise scale, traded against operating Conjur server/Postgres/HA and its policy/authenticator model."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:hashicorp-vault"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Secrets-platform alternative to HashiCorp Vault for teams preferring Conjur's policy/authenticator secretless model over Vault's PKI/dynamic-secrets breadth."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "integrates_with"
    source_version_range: null
    target_version_range: null
    conditions: "Conjur Kubernetes authenticator issues workload identity tokens so pods fetch secrets without long-lived app credentials."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:postgresql"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Conjur server uses PostgreSQL as its backing data store, configured through DATABASE_URL."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["database_credentials", "workload_identity", "tls_certificates", "outbound_network"]
  trust_notes: "Conjur brokers production secrets: protect its Postgres/CA keys, scope authenticators/policies per app, audit access logs, and treat policy branches as production code — a broad permit is a credential leak."
evidence:
  - id: "ev-001"
    claim: "Official cyberark/conjur repository states the Conjur server is licensed under GNU LGPL v3.0 with API clients under Apache-2.0 (exact SPDX variants not pinned here)."
    source_url: "https://github.com/cyberark/conjur"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official CyberArk Conjur Open Source documentation covers the suite (server, Postgres, NGINX frontend, REST API), authenticators, policies, and client integrations."
    source_url: "https://docs.cyberark.com/conjur-open-source/latest/en/content/overview/conjur-oss-suite-overview.html"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official cyberark/conjur release v1.27.0 confirms latest stable version 1.27.0."
    source_url: "https://github.com/cyberark/conjur/releases/tag/v1.27.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.27.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official cyberark/conjur LICENSE.md text identifies LGPL-3.0 terms for the Conjur server."
    source_url: "https://raw.githubusercontent.com/cyberark/conjur/HEAD/LICENSE.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official cyberark/conjur releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/cyberark/conjur/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Conjur README states Conjur runs using PostgreSQL as its backing data store (compatible with PostgreSQL 15)."
    source_url: "https://github.com/cyberark/conjur/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact SPDX licence expressions per component, latest stable Conjur release, and OSS-vs-enterprise feature boundaries are not pinned here; check official CyberArk Conjur docs/repo before standardising."
spec:
  interface: "daemon"
  install_methods: ["Docker/Kubernetes deployments per official suite docs", "Helm/charts and appliance installs"]
  primary_workflows: ["define policy branches granting apps secret access", "authenticate workloads (k8s authenticator, certificates, cloud IAM)", "fetch/rotate secrets via API, agents, or secretless injection", "audit secret access centrally"]
  config_files: ["policy YAML (branches/permits) loaded via API/CLI", "conjur.yml / server configuration", "authenticator configuration (e.g. kubernetes)"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# CyberArk Conjur

## Overview
CyberArk Conjur is the enterprise secrets platform for machine credentials: applications and Kubernetes workloads authenticate (authenticators for Kubernetes, certificates, cloud IAM, hosts), are authorised by policy-as-code branches, and fetch secrets — optionally secretlessly injected — from the Conjur server (Postgres-backed, NGINX-fronted). The open-source suite (LGPLv3 server, Apache-2.0 clients) is the self-hosted entry to CyberArk's commercial offering.

## When to use
- Your applications/Kubernetes workloads need machine-secret delivery with strong workload authentication and policy-as-code (CyberArk Conjur OSS/enterprise), including secretless injection patterns.

## When to avoid
- You need a single-binary self-hosted vault with PKI/dynamic-secrets depth (Vault/OpenBao), or a pure SaaS secrets manager with no server to operate.

## Installation and setup
Deploy the Conjur suite (server + Postgres per official suite docs), initialise the admin org/policy, and configure an authenticator before any app fetches secrets:

```bash
# Deploy per official Conjur suite/Kubernetes docs for your version; verify commands there
# Load a least-privilege policy branch, then test fetch with a workload identity (never root credentials in apps)
```

## Configuration and usage
Model one policy branch per application/environment with permits only for its secrets; workloads prove identity, not shared tokens:

```
- !policy
  id: myapp/production
  body:
    - !layer {} # example policy shape only; verify syntax in official Conjur docs
    - !permit
      role: !layer myapp/production
      privileges: [read]
      resources: [!secret myapp/production/db-password]
```

## Limitations and trade-offs
- A real platform to operate: Conjur server, Postgres HA/backup, CA/authenticator lifecycles, and policy design are ongoing ownership.
- Two licence worlds (LGPL server, Apache clients, commercial enterprise features) — verify exactly which components/tiers your deployment needs.

## Security and trust
- Policy branches are production security code: review permits like firewall rules, one branch per app/env, and audit every secret read.
- Back up/protect Conjur Postgres and CA keys as crown jewels; whoever controls them controls every brokered credential.

## Version notes
- Conjur server/clients release as an OSS suite with commercial tiers alongside; the exact latest stable release and SPDX variants are not pinned — check official suite docs/releases.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official cyberark/conjur repository states the Conjur server is licensed under GNU LGPL v3.0 with API clients under Apache-2.0 (exact SPDX variants not pinned here). | github.com | 2026-12-11 |
| `ev-002` | Official CyberArk Conjur Open Source documentation covers the suite (server, Postgres, NGINX frontend, REST API), authenticators, policies, and client integrations. | docs.cyberark.com | 2026-12-11 |

**Unknowns:** Exact SPDX licence expressions per component, latest stable Conjur release, and OSS-vs-enterprise feature boundaries are not pinned here; check official CyberArk Conjur docs/repo before standardising.
