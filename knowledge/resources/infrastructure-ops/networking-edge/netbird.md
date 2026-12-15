---
schema_version: "2.0.0"
id: "tech:netbird"
record_revision: 2
kind: "developer_tool"
name: "NetBird"
aliases: []
summary: "Open-source WireGuard-based mesh networking platform connecting devices and sites with a self-hostable or managed control plane, agents, and access policies."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "self-hosted", "security"]
maintainer:
  name: "NetBird"
  type: "company"
  url: "https://netbird.io/"
external_ids:
  github_repo: "netbirdio/netbird"
links:
  official_site: "https://netbird.io/"
  documentation: "https://docs.netbird.io/"
  repository: "https://github.com/netbirdio/netbird"
  changelog: "https://github.com/netbirdio/netbird/releases"
  pricing: "https://netbird.io/pricing"
  security_advisories: "https://github.com/netbirdio/netbird/security/advisories"
license:
  spdx: "BSD-3-Clause"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "BSD-3-Clause open-source agent/server free to self-host; NetBird Cloud managed tiers are separate commercial offerings."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: null
      summary: €0 per user/month; up to 5 users and 100 machines.
    - name: Team
      price_usd_month: null
      summary: €6 per user/month; unlimited users, 100 machines plus 10 per user.
    - name: Business
      price_usd_month: null
      summary: €12 per user/month; unlimited users, 100 machines plus 10 per user.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; unlimited users and machines, with custom invoicing.
platforms: ["linux", "macos", "windows", "ios", "android"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "BSD-3-Clause open-source core with self-hosted and NetBird Cloud deployment options; cloud tiers are separate."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.85.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2023-05-19"
fit:
  use_when:
    - statement: "You want a WireGuard mesh VPN across devices/sites with central policies and agents, self-hosted or via managed cloud, without hand-rolled WireGuard key exchange."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need only a simple point-to-point WireGuard tunnel, or a full SASE/zero-trust product with features beyond mesh networking."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Managed/self-hosted mesh convenience over WireGuard, traded against operating (or trusting) a control plane and DHT/signalling components."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:wireguard"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "NetBird agents establish WireGuard tunnels between peers; NetBird provides control, signalling, and policy around WireGuard."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:tailscale"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "WireGuard mesh alternative to Tailscale, chosen when its agent, self-hosting, or access-control model fits better than the Tailscale client/control plane."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Self-hosted NetBird quick-start requires Docker with the Compose plugin v2 or higher."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["network_listener", "outbound_network", "device_keys"]
  trust_notes: "Agents enrol devices into your mesh with WireGuard keys: protect setup-keys/admin accounts, scope policies per group, and audit peer additions like VPN user provisioning."
evidence:
  - id: "ev-001"
    claim: "The netbirdio/netbird repository LICENSE is the BSD 3-Clause License text."
    source_url: "https://github.com/netbirdio/netbird/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official NetBird documentation covers agents, self-hosted management/signal servers, policies, groups, routing, and cloud setup."
    source_url: "https://docs.netbird.io/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official netbirdio/netbird release v0.85.0 confirms latest stable version 0.85.0."
    source_url: "https://github.com/netbirdio/netbird/releases/tag/v0.85.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.85.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official netbirdio/netbird releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/netbirdio/netbird/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official NetBird README states self-hosted NetBird software requirements include Docker with the Compose plugin (Compose v2 or higher)."
    source_url: "https://raw.githubusercontent.com/netbirdio/netbird/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Staging draft evidence: context draft applied to tech:netbird: pricing.tiers (source: https://netbird.io/pricing).'
    source_url: https://netbird.io/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Latest stable NetBird release number is not pinned here; check netbirdio/netbird releases before pinning agents/servers."
spec:
  interface: "daemon"
  install_methods: ["OS packages / install scripts (agent)", "Docker Compose (self-hosted server)", "NetBird Cloud"]
  primary_workflows: ["mesh VPN enrolment", "group-based access policies", "site-to-site routing", "exit-node/DNS management"]
  config_files: ["agent config (netbird.json)", "management/signaling server config"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# NetBird

## Overview
NetBird is the BSD-3-Clause open-source WireGuard mesh networking platform: lightweight agents on devices/sites
establish encrypted WireGuard tunnels automatically, coordinated by management and signalling services you can
self-host (Docker Compose/Kubernetes) or use as NetBird Cloud. Policies, groups, routes, DNS, and exit nodes are
managed centrally instead of exchanging WireGuard keys by hand.

## When to use
- You want a WireGuard mesh VPN across devices/sites with central policies and agents, self-hosted or via managed cloud, without hand-rolled WireGuard key exchange.

## When to avoid
- You need only a simple point-to-point WireGuard tunnel, or a full SASE/zero-trust product with features beyond mesh networking.

## Installation and setup
Enrol a device with the agent and a setup key (self-hosted server address for self-hosting), then confirm peers
appear:

```bash
netbird up --setup-key <SETUP_KEY> --management-url https://your-management.example.org
netbird status
```

## Configuration and usage
Group peers and write firewall-style policies between source/destination groups; routes expose whole subnets:

```bash
netbird routes list
# policies/groups/routes are managed via dashboard/API (docs.netbird.io)
```

## Limitations and trade-offs
- Self-hosting the management/signal stack is real operational work (HA, TLS, auth integration); cloud mode reintroduces SaaS trust.
- Mesh convenience depends on NAT traversal/relaying behaviour in your networks; test behind symmetric NATs before committing.

## Security and trust
- Setup keys enrol devices into the mesh: scope, expire, and rotate them; audit new peers in the dashboard.
- Keep management plane authenticated (SSO/MFA where available) — policy/rule changes rewire who can reach what.

## Version notes
- NetBird follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases before pinning agents/servers.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The netbirdio/netbird repository LICENSE is the BSD 3-Clause License text. | github.com | 2026-12-11 |
| `ev-002` | Official NetBird documentation covers agents, self-hosted management/signal servers, policies, groups, routing, and cloud setup. | docs.netbird.io | 2026-12-11 |

**Unknowns:** Latest stable NetBird release number is not pinned here; check netbirdio/netbird releases before pinning agents/servers.
