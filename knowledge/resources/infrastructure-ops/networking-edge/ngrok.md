---
schema_version: "2.0.0"
id: "tech:ngrok"
record_revision: 1
kind: "developer_tool"
name: "ngrok"
aliases: []
summary: "Agent and edge-ingress platform exposing local services through secure tunnels with public HTTPS/TCP/TLS endpoints, authentication, traffic inspection, and policy controls for development and integrations."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["reverse-proxy", "security", "cli-first", "managed-saas", "api-first"]
maintainer:
  name: "ngrok"
  type: "company"
  url: "https://ngrok.com"
links:
  official_site: "https://ngrok.com"
  documentation: "https://ngrok.com/docs"
  repository: null
  changelog: null
  pricing: "https://ngrok.com/pricing"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Proprietary agent/cloud platform with a free tier and paid plans by endpoints/domains/features; current limits/prices belong on official ngrok pricing docs and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: '$0: $5 of one-time included usage (no additional usage beyond credit), up to 3 online endpoints, 1GB data transfer, 20k HTTP/S requests, interstitial page on HTTP/S endpoints, assigned dev domain for public endpoints, 1 team member'
    - name: Hobbyist
      price_usd_month: 10
      summary: '$10/month monthly-billed or $8/month billed annually ($96/yr): $10 monthly included usage (stops at credit end), up to 3 online endpoints, 5GB transfer, 100k HTTP/S requests, no interstitial, ngrok-branded domains, 1 member'
    - name: Pay-as-you-go
      price_usd_month: 20
      summary: '$20/month base + usage ($20 included): unlimited endpoints/transfer/requests (5GB/100k included), no interstitial, own domain, unlimited members (3 included then $5/user), SSO/RBAC, wildcard endpoints, mTLS'
    - name: Enterprise
      price_usd_month: null
      summary: 'Custom sales pricing, no fixed monthly price: SSO/SAML+SCIM, SLAs, dedicated support, contracts/invoicing, SOC 2 reports, AWS Marketplace purchase option'
platforms: ["linux", "macos", "windows", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Proprietary agent plus continuously rolling edge service; agent releases are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: 3.39.14
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You need a quick public HTTPS/TCP endpoint for a local service (webhooks, demos, partner testing) with TLS, auth, inspection, and reserved domains without opening firewall ports."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need private mesh networking, fully self-hosted ingress, production traffic you cannot route through a third-party edge, or features beyond your plan tier."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Instant public exposure with a polished agent/inspection UX, traded against third-party edge routing, plan limits, and authtoken credential handling."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:caddy"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Hosted tunnel/edge alternative to self-running a Caddy reverse proxy when the origin has no public IP/port and you want managed TLS/auth/inspection."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cloudflared"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Agent/edge ingress alternative to Cloudflare Tunnel (cloudflared) for exposing local services, differing in account/edge, domain, and policy model."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["ngrok_authtoken", "outbound_network", "local_service_access"]
  trust_notes: "The authtoken controls your endpoints/domains: keep it in secret storage (never commit ngrok.yml with tokens), secure the agent UI, and put ngrok/auth-layer protection in front of any non-public local service."
evidence:
  - id: "ev-001"
    claim: "Official ngrok site describes its agent, tunnels, and edge ingress platform; specific current pricing/plan limits are not pinned in this entry."
    source_url: "https://ngrok.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official ngrok documentation covers agents, HTTP/TCP/TLS tunnels, edge ingress, domains, traffic policy/auth, and the agent reserved-domain/API workflows."
    source_url: "https://ngrok.com/docs"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:ngrok: pricing.tiers (source: https://ngrok.com/pricing).'
    source_url: https://ngrok.com/pricing
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:ngrok: versions.latest_stable (source: https://ngrok.com/docs/gateway/agent/version-support-policy).'
    source_url: https://ngrok.com/docs/gateway/agent/version-support-policy
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current agent version, free/paid plan limits (domains, reserved endpoints, sessions), and regions are not pinned here; check official ngrok pricing/docs before relying on tunnels in production."
spec:
  interface: "daemon"
  install_methods: ["Homebrew/apt/dnf/Chocolatey packages", "direct download", "Docker image"]
  primary_workflows: ["expose local HTTP/TCP/TLS services via tunnels", "edge ingress with TLS termination", "request inspection and replay in agent UI/dashboard", "domain/auth/traffic-policy enforcement"]
  config_files: ["ngrok.yml", "ngrok authtoken (config file/secret storage)"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# ngrok

## Overview
ngrok is a proprietary agent-plus-edge platform: the `ngrok` agent on your machine opens outbound tunnels to ngrok's edge, giving local HTTP/TCP/TLS services public endpoints with automatic TLS, optional auth/traffic policy (IP allowlists, OAuth/basic auth, mTLS, webhooks), and a local inspection UI for requests/responses. It is the classic webhook-development and demo tool, now also sold as production edge ingress.

## When to use
- You need a quick public HTTPS/TCP endpoint for a local service (webhooks, demos, partner testing) with TLS, auth, inspection, and reserved domains without opening firewall ports.

## When to avoid
- You need private mesh networking, fully self-hosted ingress, production traffic you cannot route through a third-party edge, or features beyond your plan tier.

## Installation and setup
Install the agent (package manager/download per official docs), add your authtoken from secret storage, and start a tunnel:

```bash
ngrok config add-authtoken "$NGROK_AUTHTOKEN" # token from secret storage, never committed
ngrok http 8080
```

## Configuration and usage
Declare named tunnels/endpoints in `ngrok.yml` for repeatable dev/CI setups; reserve domains on paid plans so URLs stay stable:

```yaml
version: "3"
agent: {authtoken: "${NGROK_AUTHTOKEN}"} # prefer OS/CI secret injection over committing tokens
tunnels:
  web:
    proto: http
    addr: 8080
    domain: dev.example.org # reserved domain (plan-dependent)
```

## Limitations and trade-offs
- Traffic traverses ngrok's edge by design: suitable for dev/webhooks/partner testing, a deliberate trust/latency decision for production payloads.
- Plan tiers gate reserved domains, sessions, and policy features; free-tier endpoints/URLs are not a production contract.

## Security and trust
- Treat the authtoken like a cloud credential: per-developer/CI tokens in secret storage, rotated, never in Git or shared `ngrok.yml` files in repos.
- Protect anything beyond throwaway dev data with ngrok traffic policy and/or app auth, and inspect the agent UI exposure on shared machines.

## Version notes
- The ngrok agent follows semver while the edge service rolls continuously; the exact latest stable agent release is not pinned — check official ngrok downloads/docs before pinning.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official ngrok site describes its agent, tunnels, and edge ingress platform; specific current pricing/plan limits are not pinned in this entry. | ngrok.com | 2026-12-11 |
| `ev-002` | Official ngrok documentation covers agents, HTTP/TCP/TLS tunnels, edge ingress, domains, traffic policy/auth, and the agent reserved-domain/API workflows. | ngrok.com | 2026-12-11 |

**Unknowns:** Exact current agent version, free/paid plan limits (domains, reserved endpoints, sessions), and regions are not pinned here; check official ngrok pricing/docs before relying on tunnels in production.
