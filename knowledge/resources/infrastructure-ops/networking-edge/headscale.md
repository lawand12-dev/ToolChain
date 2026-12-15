---
schema_version: "2.0.0"
id: "tech:headscale"
record_revision: 2
kind: "developer_tool"
name: "Headscale"
aliases: []
summary: "Open-source, self-hosted implementation of the Tailscale control server enabling private WireGuard mesh networks with Tailscale clients under your own control plane."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "self-hosted", "security"]
maintainer:
  name: "Headscale contributors"
  type: "community"
  url: "https://headscale.net/"
external_ids:
  github_repo: "juanfont/headscale"
links:
  official_site: "https://headscale.net/"
  documentation: "https://headscale.net/stable/"
  repository: "https://github.com/juanfont/headscale"
  changelog: "https://github.com/juanfont/headscale/releases"
  pricing: null
  security_advisories: "https://github.com/juanfont/headscale/security/advisories"
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "BSD-3-Clause open-source server free to self-host; Tailscale clients and your servers/network are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "BSD-3-Clause upstream; the control server is yours to operate while clients remain Tailscale's open-source clients."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.29.8"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2021-06-14"
fit:
  use_when:
    - statement: "You want a private WireGuard mesh (tailnet) with official Tailscale clients but a self-hosted control plane for sovereignty/cost/compliance."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You want Tailscale's fully managed control plane features/SLA, or a plain WireGuard VPN without mesh/client management."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Sovereign, self-operated tailnet control with standard clients, traded against operating auth, upgrades, and availability yourself."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:tailscale"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Self-hosted control-server alternative to Tailscale SaaS: same client UX/mesh model, your servers and identity."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:wireguard"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Headscale coordinates WireGuard tunnels between clients; the data plane is WireGuard itself."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:nix"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Headscale provides a NixOS module (in nix/) for users deploying on NixOS/Nix."
    status: "conditional"
    evidence_ids: ["ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listener", "oidc_or_pre_auth_keys", "outbound_network"]
  trust_notes: "The control server issues node keys and network policy: protect its database/config, require OIDC/MFA, rotate pre-auth keys, and treat API keys as mesh-root credentials."
evidence:
  - id: "ev-001"
    claim: "The juanfont/headscale repository LICENSE is the BSD 3-Clause License text."
    source_url: "https://github.com/juanfont/headscale/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Headscale documentation covers server setup, OIDC/pre-auth registration, ACL/policy, client usage, and upgrades."
    source_url: "https://headscale.net/stable/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official juanfont/headscale release v0.29.8 publishes version 0.29.8."
    source_url: "https://github.com/juanfont/headscale/releases/tag/v0.29.8"
    source_tier: "tier1_official_primary"
    version_scope: "0.29.8"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official juanfont/headscale releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/juanfont/headscale/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Headscale README states a NixOS module is available in the nix/ directory for NixOS users."
    source_url: "https://github.com/juanfont/headscale/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Headscale release number is not pinned here; check juanfont/headscale releases before pinning server images."
spec:
  interface: "daemon"
  install_methods: ["Docker image", "binary packages", "Kubernetes (community charts)"]
  primary_workflows: ["self-hosted tailnet control plane", "node registration via OIDC/pre-auth keys", "ACL policy distribution", "subnet routing/exit nodes"]
  config_files: ["config.yaml", "acl policy file"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# Headscale

## Overview
Headscale is the BSD-3-Clause, self-hosted implementation of the Tailscale control server: your server coordinates
WireGuard tunnels between unmodified Tailscale clients, handles node registration (OIDC or pre-auth keys), ACL
policies, subnet routers, and exit nodes — giving you a private mesh VPN (a tailnet) without Tailscale's SaaS control
plane.

## When to use
- You want a private WireGuard mesh (tailnet) with official Tailscale clients but a self-hosted control plane for sovereignty/cost/compliance.

## When to avoid
- You want Tailscale's fully managed control plane features/SLA, or a plain WireGuard VPN without mesh/client management.

## Installation and setup
Run the server with Docker and a persistent config/volume per official docs, then register clients:

```bash
docker run -d --name headscale -v ./config:/etc/headscale -v ./data:/var/lib/headscale -p 8080:8080 headscale/headscale:latest
headscale nodes register --user example --key <node-key>
```

## Configuration and usage
On each machine, point the Tailscale client at your control server instead of the SaaS one:

```bash
tailscale up --login-server https://headscale.example.org --auth-key <preauthkey>
tailscale status
```

## Limitations and trade-offs
- You operate control-plane availability, backups, TLS, and upgrades; outages block new/changed node coordination.
- Feature parity lags Tailscale SaaS (some device/identity/platform features arrive later or are out of scope).

## Security and trust
- Protect the embedded database and config: an attacker with control-plane access can rewire your mesh.
- Use OIDC with MFA for human users, short-lived pre-auth keys only for automation, and review ACLs like firewall rules.

## Version notes
- Headscale follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases before pinning server images.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The juanfont/headscale repository LICENSE is the BSD 3-Clause License text. | github.com | 2026-12-11 |
| `ev-002` | Official Headscale documentation covers server setup, OIDC/pre-auth registration, ACL/policy, client usage, and upgrades. | headscale.net | 2026-12-11 |

**Unknowns:** Latest stable Headscale release number is not pinned here; check juanfont/headscale releases before pinning server images.
