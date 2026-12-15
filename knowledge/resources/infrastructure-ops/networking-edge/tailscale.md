---
schema_version: "2.0.0"
id: "tech:tailscale"
record_revision: 3
kind: "cloud_service"
name: "Tailscale"
aliases: []
summary: "Zero-config WireGuard-based mesh VPN building private encrypted networks between devices and cloud workloads with identity-aware ACLs and MagicDNS."
primary_category: "infrastructure-ops"
subcategory: "networking-edge"
tags: ["managed-saas", "security", "cli-first"]
maintainer:
  name: "Tailscale"
  type: "company"
  url: "https://tailscale.com"
external_ids:
  github_repo: "tailscale/tailscale"
links:
  official_site: "https://tailscale.com"
  documentation: "https://tailscale.com/docs"
  repository: "https://github.com/tailscale/tailscale"
  changelog: null
  pricing: "https://tailscale.com/pricing"
  security_advisories: null
license:
  spdx: "BSD-3-Clause"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Freemium coordination service; Personal/Standard/Premium/Enterprise per-user prices verified on the official pricing page."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002", "ev-004"]
  tiers:
    - name: "Personal"
      price_usd_month: 0
      summary: "$0 free forever; up to 6 users."
    - name: "Standard"
      price_usd_month: 8
      summary: "$8 per user per month."
    - name: "Premium"
      price_usd_month: 18
      summary: "$18 per user per month."
    - name: "Enterprise"
      price_usd_month: null
      summary: "Custom pricing; contact sales."
platforms: ["linux", "macos", "windows", "ios", "android", "cloud"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "The tailscale client is open source, but the hosted coordination/identity service is proprietary; self-hosted coordination (e.g. Headscale) is a separate project not recorded here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 1.106.5
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You need private, encrypted connectivity between laptops, servers, and cloud VPCs without running VPN servers or opening inbound ports."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require a fully self-operated control plane with no vendor coordination service, or fine-grained routing beyond what tailnet ACLs/tags express."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Effortless identity-aware private networking, traded against dependence on Tailscale's hosted control plane and per-user pricing."
      evidence_ids: ["ev-001", "ev-002"]
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "device_identity_keys"]
  trust_notes: "Tailnet policies are production network security: enforce SSO/MFA, least-privilege ACLs/tags, device posture checks, and audit policy changes in version control."
evidence:
  - id: "ev-001"
    claim: "Official Tailscale site describes its WireGuard-based networking platform; specific current plan pricing is not pinned in this entry."
    source_url: "https://tailscale.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Tailscale documentation covers installation, tailnet policies/ACLs, subnet routers, MagicDNS, and the CLI/API."
    source_url: "https://tailscale.com/docs"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official tailscale/tailscale LICENSE file is the BSD 3-Clause License text."
    source_url: "https://raw.githubusercontent.com/tailscale/tailscale/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: Official Tailscale pricing page lists Personal, Standard, Premium and Enterprise plans priced per user per month (accessed 2026-12-12).
    source_url: https://tailscale.com/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: "ev-005"
    claim: "Official tailscale/tailscale release v1.106.5 confirms version 1.106.5."
    source_url: "https://github.com/tailscale/tailscale/releases/tag/v1.106.5"
    source_tier: "tier1_official_primary"
    version_scope: "1.106.5"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Tailscale engineering blog states its base layer is the open source WireGuard package, specifically the userspace Go variant wireguard-go."
    source_url: "https://tailscale.com/blog/how-tailscale-works"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official juanfont/headscale repository is an open source, self-hosted implementation of the Tailscale control server."
    source_url: "https://github.com/juanfont/headscale"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official OpenVPN site presents OpenVPN secure VPN solutions for business and remote access."
    source_url: "https://openvpn.net/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact current pricing, plan limits, and compliance certifications change over time; check official Tailscale pricing/docs before budgeting."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["CLI (tailscale)", "REST API", "WireGuard (data plane)"]
  auth_methods: ["oauth2", "sso", "api_key", "device_keys"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "WireGuard tunnels/keys are portable concepts; tailnet ACLs, DNS, and device identities need re-provisioning elsewhere"
relationships:
  - target_id: tech:wireguard
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:headscale"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Headscale is a self-hosted implementation of the Tailscale control server, while Tailscale provides a hosted coordination service."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-007"]
  - target_id: "tech:openvpn"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Tailscale and OpenVPN both provide VPN connectivity; Tailscale uses WireGuard tunnels with a hosted control plane while OpenVPN uses its own protocol and server."
    status: "conditional"
    evidence_ids: ["ev-001", "ev-008"]
---

# Tailscale

## Overview
Tailscale is a proprietary managed mesh VPN built on WireGuard: a hosted coordination service exchanges encrypted peer endpoints between enrolled devices, data flows peer-to-peer encrypted, and identity-aware ACLs/tags plus MagicDNS name resolution make a private tailnet feel like a LAN. The client is open source, but coordination, policy, and identity live in Tailscale's SaaS control plane.

## When to use
- You need private, encrypted connectivity between laptops, servers, and cloud VPCs without running VPN servers or opening inbound ports.

## When to avoid
- You require a fully self-operated control plane with no vendor coordination service, or fine-grained routing beyond what tailnet ACLs/tags express.

## Installation and setup
Installer scripts exist per OS (also package managers and app stores). `tailscale up` authenticates the device into your tailnet via browser SSO.

```bash
curl -fsSL https://tailscale.com/install.sh | sh
sudo tailscale up
tailscale status
```

## Configuration and usage
Manage reachability declaratively in the tailnet policy file (ACLs/tags above), versioned like production config:

```yaml
{
  "groups": { "group:eng": ["alice@example.com"] },
  "acls": [
    { "action": "accept", "src": ["group:eng"], "dst": ["tag:prod:22,443"] }
  ],
  "ssh": [
    { "action": "accept", "src": ["group:eng"], "dst": ["tag:prod"], "users": ["ubuntu"] }
  ]
}
```

## Limitations and trade-offs
- Control-plane dependence: device enrolment and policy evaluation rely on Tailscale's hosted service being reachable.
- Complex routing/NAT scenarios may need subnet routers, exit nodes, or ACL/tags modelling that takes design care.

## Security and trust
- Keep policy files in version control with review, enforce MFA/SSO and device posture, and expire unused device keys.
- Tag-based access should be default-deny: audit grants regularly and separate human vs workload identities.

## Version notes
- Hosted control plane rolls continuously (`unversioned` here); client releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Tailscale site describes its WireGuard-based networking platform; specific current plan pricing is not pinned in this entry. | tailscale.com | 2026-12-11 |
| `ev-002` | Official Tailscale documentation covers installation, tailnet policies/ACLs, subnet routers, MagicDNS, and the CLI/API. | tailscale.com | 2026-12-11 |

**Unknowns:** Exact current pricing, plan limits, and compliance certifications change over time; check official Tailscale pricing/docs before budgeting.
