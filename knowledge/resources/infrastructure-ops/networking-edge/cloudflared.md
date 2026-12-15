---
schema_version: "2.0.0"
id: "tech:cloudflared"
record_revision: 2
kind: "developer_tool"
name: "Cloudflare Tunnel (cloudflared)"
aliases: []
summary: "Connector daemon opening outbound tunnels from a host/network to the Cloudflare edge, exposing local HTTP/TCP/SSH services on public hostnames without inbound ports or a public IP."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["open-source", "reverse-proxy", "security", "cli-first"]
maintainer:
  name: "Cloudflare"
  type: "company"
  url: "https://www.cloudflare.com"
external_ids:
  github_repo: "cloudflare/cloudflared"
links:
  official_site: "https://www.cloudflare.com"
  documentation: "https://developers.cloudflare.com/cloudflare-one/"
  repository: "https://github.com/cloudflare/cloudflared"
  changelog: "https://github.com/cloudflare/cloudflared/releases"
  pricing: null
  security_advisories: "https://github.com/cloudflare/cloudflared/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Apache-2.0 connector free to run; a Cloudflare account is required and Zero Trust/Access features beyond basic Tunnel are billed per official Cloudflare plans, not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Network & CDN plan; $0/month for personal or hobby projects that aren't business-critical.
    - name: Pro
      price_usd_month: 25
      summary: Network & CDN plan; $20/month billed annually, or $25/month billed monthly; for professional websites that aren't business-critical.
    - name: Business
      price_usd_month: 250
      summary: Network & CDN plan; $200/month billed annually, or $250/month billed monthly; for small businesses operating online.
    - name: Contract
      price_usd_month: null
      summary: Network & CDN plan; custom pricing, billed annually; for mission-critical applications that are core to your business.
    - name: Pay-as-you-go
      price_usd_month: 7
      summary: SASE / Zero Trust plan; $7 per user/month for teams over 50 solving narrow SSE use cases without enterprise support; no user limit.
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 connector released independently of the Cloudflare edge/Zero Trust services it connects to."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2026.12.0"
  lts: null
  tracked_majors:
    - major: '2020'
      status: eol
      released_at: '2020-06-30'
    - major: '2021'
      status: eol
      released_at: '2021-01-13'
      snapshot_path: "knowledge/versions/tech-cloudflared/2021.md"
      migration_url: "https://api.github.com/repos/cloudflare/cloudflared/releases?per_page=100&page=1"
    - major: '2022'
      status: eol
      released_at: '2022-01-06'
      snapshot_path: "knowledge/versions/tech-cloudflared/2022.md"
      migration_url: "https://api.github.com/repos/cloudflare/cloudflared/releases?per_page=100&page=1"
    - major: '2023'
      status: eol
      released_at: '2023-01-16'
      snapshot_path: "knowledge/versions/tech-cloudflared/2023.md"
      migration_url: "https://api.github.com/repos/cloudflare/cloudflared/releases?per_page=100&page=1"
    - major: '2024'
      status: unknown
      released_at: '2024-01-10'
    - major: '2025'
      status: unknown
      released_at: '2025-01-07'
    - major: '2026'
      status: current
      released_at: '2026-01-20'
fit:
  use_when:
    - statement: "You must expose a local/on-prem service (HTTP, TCP, SSH) on a Cloudflare hostname without opening inbound firewall ports or exposing the origin IP."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a self-hosted ingress/reverse proxy you fully control, protocol features Cloudflare Tunnel does not support, or no dependency on Cloudflare's edge/account."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Outbound-only exposure with edge TLS/Access protection, traded against Cloudflare account/edge dependency and tunnel-token credential handling."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:cloudflare-workers"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Tunnels front origin services through the Cloudflare edge alongside Workers/DNS/Access in the same Cloudflare account and zone model."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:caddy"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Outbound tunnel alternative to inbound Caddy reverse-proxy exposure when origin ports/IPs must stay closed and edge features are wanted."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:nginx"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "A Cloudflare Tunnel can front an HTTP web-server origin such as nginx, so nginx serves traffic through the tunnel without a public origin IP."
    status: "conditional"
    evidence_ids: ["ev-007"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "cloudflare_tunnel_token", "local_service_access"]
  trust_notes: "Tunnel tokens/credentials can route traffic to your origins: store them in secret management, scope one tunnel per service/environment, and put Cloudflare Access/auth in front of non-public ingress rules."
evidence:
  - id: "ev-001"
    claim: "The cloudflare/cloudflared repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/cloudflare/cloudflared/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Cloudflare documentation covers Cloudflare Tunnel/cloudflared setup, remotely managed tunnels, ingress rules, DNS routes, and Access protection."
    source_url: "https://developers.cloudflare.com/cloudflare-one/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official cloudflare/cloudflared release 2026.12.0 publishes cloudflared version 2026.12.0."
    source_url: "https://github.com/cloudflare/cloudflared/releases/tag/2026.12.0"
    source_tier: "tier1_official_primary"
    version_scope: "2026.12.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official cloudflare/cloudflared releases page publishes the cloudflared release history used for tracked majors."
    source_url: "https://github.com/cloudflare/cloudflared/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2026.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Cloudflare plans page describes Cloudflare pricing plans."
    source_url: "https://www.cloudflare.com/plans/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official cloudflare/cloudflared releases page lists cloudflared releases with their publication dates."
    source_url: "https://github.com/cloudflare/cloudflared/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2026.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Cloudflare Tunnel documentation states Tunnel can connect HTTP web servers to Cloudflare without a publicly routable IP address."
    source_url: "https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest cloudflared release and current Zero Trust/Tunnel plan limits are not pinned here; check cloudflare/cloudflared releases and official Cloudflare docs/pricing before production exposure."
spec:
  interface: "daemon"
  install_methods: ["binary releases", "apt/dnf/Homebrew packages", "Docker image"]
  primary_workflows: ["create/run outbound tunnels to the Cloudflare edge", "map hostnames to local HTTP/TCP/SSH services", "remotely managed ingress rules", "Access-protected private hostnames"]
  config_files: ["~/.cloudflared/config.yml", "tunnel credentials JSON / remotely managed config"]
  ci_integration: false
  offline_capable: false
  lsp_or_ide_support: false
---

# Cloudflare Tunnel (cloudflared)

## Overview
`cloudflared` is Cloudflare's Apache-2.0 connector daemon for Cloudflare Tunnel: it dials outbound to the Cloudflare edge and maps public (or Access-protected) hostnames to local HTTP/TCP/SSH origins, so services behind NAT/firewalls are reachable without inbound ports, a public origin IP, or self-run TLS ingress. Remotely managed tunnels configure ingress rules in the Cloudflare dashboard/API instead of local files.

## When to use
- You must expose a local/on-prem service (HTTP, TCP, SSH) on a Cloudflare hostname without opening inbound firewall ports or exposing the origin IP.

## When to avoid
- You need a self-hosted ingress/reverse proxy you fully control, protocol features Cloudflare Tunnel does not support, or no dependency on Cloudflare's edge/account.

## Installation and setup
Install `cloudflared` (package manager/release per official docs), log in, create a tunnel, and route DNS:

```bash
cloudflared tunnel login
cloudflared tunnel create my-service
cloudflared tunnel route dns my-service app.example.org
```

## Configuration and usage
Locally managed tunnels declare ingress rules in `~/.cloudflared/config.yml` (origin stays on localhost/private network); remotely managed tunnels use dashboard/API config instead:

```yaml
tunnel: <tunnel-id>
credentials-file: /etc/cloudflared/<tunnel-id>.json
ingress:
  - hostname: app.example.org
    service: http://localhost:8080
  - hostname: ssh.example.org
    service: ssh://localhost:22
  - service: http_status:404
```

```bash
cloudflared tunnel run my-service
```

## Limitations and trade-offs
- Everything traverses Cloudflare's edge/account: latency, protocol, and policy features are Cloudflare's, and leaving means new DNS/ingress everywhere.
- Tunnel credentials are powerful routing secrets; a leaked token can point your hostname at an attacker's origin until revoked.

## Security and trust
- Run `cloudflared` as a least-privilege service user, keep credentials/tokens root-only on disk, and monitor tunnel destinations in the dashboard/API.
- Default-deny: add Cloudflare Access (or origin auth) to every non-public hostname and return `http_status:404` for unmatched ingress.

## Version notes
- cloudflared follows semver; the exact latest stable release is not pinned — check GitHub releases and pin the connector version on origin hosts.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The cloudflare/cloudflared repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Cloudflare documentation covers Cloudflare Tunnel/cloudflared setup, remotely managed tunnels, ingress rules, DNS routes, and Access protection. | developers.cloudflare.com | 2026-12-11 |

**Unknowns:** Latest cloudflared release and current Zero Trust/Tunnel plan limits are not pinned here; check cloudflare/cloudflared releases and official Cloudflare docs/pricing before production exposure.
