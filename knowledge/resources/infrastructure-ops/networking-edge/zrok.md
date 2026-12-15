---
schema_version: "2.0.0"
id: "tech:zrok"
record_revision: 2
kind: "developer_tool"
name: "zrok"
aliases: []
summary: "Open-source sharing platform built on OpenZiti creating private or public tunnels/shares for services and files with identity-based access and no inbound ports on the sharing host."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "self-hosted", "security", "reverse-proxy", "cli-first"]
maintainer:
  name: "OpenZiti contributors"
  type: "community"
  url: "https://openziti.org"
external_ids:
  github_repo: "openziti/zrok"
links:
  official_site: "https://zrok.io"
  documentation: "https://docs.zrok.io"
  repository: "https://github.com/openziti/zrok"
  changelog: "https://github.com/openziti/zrok/releases"
  pricing: null
  security_advisories: "https://github.com/openziti/zrok/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source software free to self-host; any hosted/commercial zrok offerings and your servers are separate costs, not pinned here."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 OpenZiti project; zrok controller/agent releases roll independently of the Linux/macOS/Windows clients."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.0.12"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2022-11-02"
    - major: '1'
      status: unknown
      released_at: "2025-03-14"
    - major: '2'
      status: current
      released_at: "2026-03-23"
fit:
  use_when:
    - statement: "You want to share a local service or files publicly or privately (invite/access-controlled) through OpenZiti without opening inbound ports, self-hosting the controller if needed."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want a full private mesh VPN for all your devices, a purely hosted tunnel with no controller operations, or plain reverse-proxying on a public server you already expose."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Identity-based private/public shares on infrastructure you can self-host, traded against operating (or buying) the zrok/OpenZiti control plane and relay bandwidth."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:tailscale"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Share-oriented alternative to Tailscale mesh access: zrok publishes individual services/files as private/public shares rather than joining devices to a tailnet."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:ngrok"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Open-source, optionally self-hosted alternative to ngrok tunnels for exposing local services, with private (access-controlled) share modes."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cloudflared"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "zrok shares services through its overlay network, while Cloudflare Tunnel exposes local services through the Cloudflare edge."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "zrok_environment_token", "local_service_access"]
  trust_notes: "Environment/share tokens grant reachability to your local services: scope shares per service, prefer private shares with access grants over public ones, protect ~/.zrok/environment, and self-host controllers on trusted networks."
evidence:
  - id: "ev-001"
    claim: "The openziti/zrok repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/openziti/zrok/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official zrok documentation covers public/private service and file shares, access grants, the CLI/agent, and self-hosting controller/frontend components."
    source_url: "https://docs.zrok.io"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official openziti/zrok release v2.0.12 confirms latest stable version 2.0.12."
    source_url: "https://github.com/openziti/zrok/releases/tag/v2.0.12"
    source_tier: "tier1_official_primary"
    version_scope: "2.0.12"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official openziti/zrok releases page publishes the 2.x release history used for tracked majors."
    source_url: "https://github.com/openziti/zrok/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable zrok/OpenZiti release numbers and any hosted-plan limits are not pinned here; check openziti/zrok releases and official docs before pinning agents/controllers."
spec:
  interface: "cli"
  install_methods: ["binary releases", "Homebrew", "Docker (self-hosted controller/frontend)"]
  primary_workflows: ["share local HTTP/TCP services publicly or privately", "share files/directories", "access grants for private shares (e.g. email/OAuth)", "self-host zrok controller/frontend"]
  config_files: ["~/.zrok/environment", "zrok controller/frontend configuration"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# zrok

## Overview
zrok is the Apache-2.0 OpenZiti sharing tool: a CLI/agent creates private (access-controlled) or public shares for a local service or files, relayed through OpenZiti identities with no inbound ports on the sharing host. You can use a hosted service or self-host the controller/frontend — unlike a mesh VPN, the unit of sharing is a service/file, not a device joining a network.

## When to use
- You want to share a local service or files publicly or privately (invite/access-controlled) through OpenZiti without opening inbound ports, self-hosting the controller if needed.

## When to avoid
- You want a full private mesh VPN for all your devices, a purely hosted tunnel with no controller operations, or plain reverse-proxying on a public server you already expose.

## Installation and setup
Install the `zrok` CLI (release/Homebrew per official docs), enable an environment with your account token, and share a local service:

```bash
zrok enable <environment-token>   # token from your zrok account/secret storage
zrok share public --backend-mode http http://localhost:8080
```

## Configuration and usage
Prefer private shares with access grants for anything non-public; visitors then authenticate (e.g. email/OAuth grant) before reaching the backend:

```bash
zrok share private --backend-mode http http://localhost:8080
zrok admin grantees create <account-email>   # self-hosted/admin flow per docs; verify current subcommands
zrok access private <share-url>
```

## Limitations and trade-offs
- Traffic/share metadata flows through the zrok/OpenZiti control/relay plane you choose: hosted convenience vs self-hosted bandwidth/operations tradeoff.
- Shares are per-service endpoints, not general device networking: application auth still belongs in the app behind the share.

## Security and trust
- Protect `~/.zrok/environment` like a credential file and revoke environments/shares you no longer need; anyone holding them can publish/reach your shares.
- Public shares expose whatever the backend serves to the internet — put app authentication in front and prefer private shares for internal tools.

## Version notes
- zrok follows semver paired with OpenZiti releases; the exact latest stable release is not pinned — check GitHub releases before pinning agents/controllers.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The openziti/zrok repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official zrok documentation covers public/private service and file shares, access grants, the CLI/agent, and self-hosting controller/frontend components. | docs.zrok.io | 2026-12-11 |

**Unknowns:** Latest stable zrok/OpenZiti release numbers and any hosted-plan limits are not pinned here; check openziti/zrok releases and official docs before pinning agents/controllers.
