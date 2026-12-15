---
schema_version: "2.0.0"
id: "tech:contabo"
record_revision: 2
kind: "cloud_service"
name: "Contabo"
aliases: []
summary: "Budget European cloud offering VPS, virtual dedicated servers, and bare-metal servers provisioned through a control panel, REST API, and CLI with snapshots, firewalls, and Terraform-compatible automation."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: ["managed-saas", "api-first", "cli-first", "containers"]
maintainer:
  name: "Contabo"
  type: "company"
  url: "https://contabo.com/"
links:
  official_site: "https://contabo.com/"
  documentation: "https://help.contabo.com/"
  repository: "https://github.com/contabo/cntb"
  changelog: null
  pricing: "https://contabo.com/en-us/vps/"
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "usage_based"
  summary: "Proprietary cloud billed by VPS/VDS/bare-metal plan, region, and add-ons; current prices belong on official Contabo VPS/pricing pages and are not pinned here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
  tiers:
    - name: Cloud VPS 4
      price_usd_month: null
      summary: 24-month term; 4 vCPU cores, 8 GB RAM, 100 GB SSD, 200 Mbit/s port, unlimited traffic*.
    - name: Cloud VPS 6
      price_usd_month: null
      summary: 24-month term; 6 vCPU cores, 12 GB RAM, 200 GB SSD / 100 GB NVMe, 300 Mbit/s port, unlimited traffic*.
    - name: Cloud VPS 8
      price_usd_month: null
      summary: 24-month term; 8 vCPU cores, 24 GB RAM, 300 GB SSD / 150 GB NVMe, 600 Mbit/s port, unlimited traffic*.
    - name: Cloud VPS 12
      price_usd_month: null
      summary: 24-month term; 12 vCPU cores, 48 GB RAM, 400 GB SSD / 200 GB NVMe, 800 Mbit/s port, unlimited traffic*.
    - name: Cloud VPS 16
      price_usd_month: null
      summary: 24-month term; 16 vCPU cores, 64 GB RAM, 500 GB SSD / 250 GB NVMe, 1 Gbit/s port, unlimited traffic*.
    - name: Cloud VPS 18
      price_usd_month: null
      summary: 24-month term; 18 vCPU cores, 96 GB RAM, 600 GB SSD / 300 GB NVMe, 1 Gbit/s port, unlimited traffic*.
    - name: Cloud VPS Plus 4
      price_usd_month: 13
      summary: 24-month term; 4 AMD EPYC vCPU cores, 8 GB RAM, 150 GB NVMe, 500 Mbit/s port, unlimited traffic*.
    - name: Cloud VPS Plus 6
      price_usd_month: null
      summary: 24-month term; 6 AMD EPYC vCPU cores, 12 GB RAM, 300 GB NVMe, 500 Mbit/s port, unlimited traffic*.
    - name: Cloud VPS Plus 8
      price_usd_month: null
      summary: 24-month term; 8 AMD EPYC vCPU cores, 24 GB RAM, 450 GB NVMe, 1 Gbit/s port, unlimited traffic*.
    - name: Cloud VPS Plus 12
      price_usd_month: null
      summary: 24-month term; 12 AMD EPYC vCPU cores, 48 GB RAM, 600 GB NVMe, 1 Gbit/s port, unlimited traffic*.
    - name: Cloud VPS Plus 16
      price_usd_month: 76
      summary: 24-month term; 16 AMD EPYC vCPU cores, 64 GB RAM, 750 GB NVMe, 1 Gbit/s port, unlimited traffic*.
    - name: Cloud VPS Plus 18
      price_usd_month: null
      summary: 24-month term; 18 AMD EPYC vCPU cores, 96 GB RAM, 900 GB NVMe, 1 Gbit/s port, unlimited traffic*.
    - name: Cloud VDS S
      price_usd_month: 52
      summary: 24-month term; 6 virtual AMD EPYC 7282 cores, 24 GB RAM, 180 GB NVMe, 250 Mbit/s port, unlimited traffic*.
    - name: Cloud VDS M
      price_usd_month: null
      summary: 24-month term; 8 virtual AMD EPYC 7282 cores, 32 GB RAM, 240 GB NVMe, 500 Mbit/s port, unlimited traffic*.
    - name: Cloud VDS L
      price_usd_month: 92
      summary: 24-month term; 12 virtual AMD EPYC 7282 cores, 48 GB RAM, 360 GB NVMe, 750 Mbit/s port, unlimited traffic*.
    - name: Cloud VDS XL
      price_usd_month: 124
      summary: 24-month term; 16 virtual AMD EPYC 7282 cores, 64 GB RAM, 480 GB NVMe, 1 Gbit/s port, unlimited traffic*.
    - name: Cloud VDS XXL
      price_usd_month: null
      summary: 24-month term; 24 virtual AMD EPYC 7282 cores, 96 GB RAM, 720 GB NVMe, 1 Gbit/s port, unlimited traffic*.
    - name: Storage VPS 10
      price_usd_month: null
      summary: 24-month term; 2 vCPU cores, 4 GB RAM, 300 GB SSD, 200 Mbit/s port, unlimited traffic*.
    - name: Storage VPS 20
      price_usd_month: null
      summary: 24-month term; 3 vCPU cores, 8 GB RAM, 400 GB SSD, 300 Mbit/s port, unlimited traffic*.
    - name: Storage VPS 30
      price_usd_month: null
      summary: 24-month term; 6 vCPU cores, 18 GB RAM, 1 TB SSD, 600 Mbit/s port, unlimited traffic*.
    - name: Storage VPS 40
      price_usd_month: null
      summary: 24-month term; 8 vCPU cores, 30 GB RAM, 1.2 TB SSD, 800 Mbit/s port, unlimited traffic*.
    - name: Storage VPS 50
      price_usd_month: null
      summary: 24-month term; 14 vCPU cores, 50 GB RAM, 1.4 TB SSD, 1 Gbit/s port, unlimited traffic*.
    - name: AMD Ryzen 12 Cores
      price_usd_month: null
      summary: 24-month term; 12 × 3.70 GHz AMD Ryzen 9 7900, 64 GB RAM (up to 128 GB), 1 TB NVMe, 1 Gbit/s port, unlimited traffic*; out of stock.
    - name: AMD Genoa 24 Cores
      price_usd_month: null
      summary: 24-month term; 24 × 2.50 GHz (3.70 max) AMD EPYC 9224, 128 GB REG ECC (up to 768 GB), 2 × 1 TB SSD, 1 Gbit/s port, unlimited traffic*; out of stock.
    - name: AMD Turin 32 Cores
      price_usd_month: null
      summary: 24-month term; 32 × 3.55 GHz (4.20 max) AMD EPYC 9355P, 128 GB RAM (up to 768 GB), 2 × 1 TB NVMe, 1 Gbit/s port (10 Gbit/s available), unlimited traffic*; out of stock.
    - name: AMD Turin 64 Cores
      price_usd_month: null
      summary: 24-month term; 64 × 3.20 GHz (4.20 max) AMD EPYC 9555P, 192 GB RAM (up to 1152 GB), 2 × 1 TB NVMe, 1 Gbit/s port (10 Gbit/s available), unlimited traffic*; out of stock.
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted cloud rolls continuously; API and CLI clients release independently and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-15"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "0", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "You want low-cost European VPS or dedicated servers for self-managed stacks (Docker, Kubernetes, databases) with API/CLI automation and snapshot/firewall controls."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a broad hyperscaler catalogue of managed databases/serverless/AI services, premium low-latency global networking, or guaranteed capacity in a specific small region."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Very low price per core/RAM and unlimited incoming traffic, traded against a self-operated OS/application stack and fewer managed services than hyperscalers."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Contabo servers can be provisioned through its API/Terraform-compatible tooling per official docs."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:hetzner"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Budget European VPS/bare-metal alternative to Hetzner Cloud for teams comparing price, regions, and API automation."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:digitalocean"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Contabo and DigitalOcean both provide budget cloud VPS hosting with API automation."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["api_token", "ssh_keys", "outbound_network"]
  trust_notes: "API tokens/CLI credentials can create and delete servers: scope one credential per project, store tokens only in secret storage, and keep SSH keys and firewall rules in reviewed IaC."
evidence:
  - id: "ev-001"
    claim: "Official Contabo site describes Cloud VPS provisioning in minutes through the Contabo API or CLI, scaling on demand, snapshots, and firewall rules."
    source_url: "https://contabo.com/en-us/vps/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Contabo documentation/help covers the Customer Control Panel, API and CLI automation, cloud-init provisioning, snapshots/reinstalls, and network/firewall settings."
    source_url: "https://help.contabo.com/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official Contabo CLI repository presents the cntb command-line interface for managing Contabo VPS and VDS products."
    source_url: "https://github.com/contabo/cntb"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-004
    claim: 'Staging draft evidence: context draft applied to tech:contabo: pricing.tiers (source: https://contabo.com/en-us/pricing/).'
    source_url: https://contabo.com/en-us/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact current VPS/VDS plans, region availability, and prices change over time; check official Contabo VPS/pricing pages and API docs before budgeting."
spec:
  service_model: "iaas"
  self_hostable: false
  api_styles: ["REST", "CLI", "web console"]
  auth_methods: ["api_token", "ssh_keys"]
  regions_summary: "European and global data-centre locations; exact current list belongs on official Contabo docs"
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Standard OS images and your data are portable; Contabo networking, snapshots, and firewall wiring need re-provisioning elsewhere"
---

# Contabo

## Overview
Contabo is a German budget cloud provider offering Cloud VPS, Virtual Dedicated Servers (VDS), and bare-metal dedicated servers, managed through a customer control panel, REST API, and CLI. Servers provision in minutes with Linux/Windows images, snapshots, firewalls, and cloud-init automation, targeting price-sensitive teams running their own Docker/Kubernetes/database stacks rather than hyperscaler managed services.

## When to use
- You want low-cost European VPS or dedicated servers for self-managed stacks (Docker, Kubernetes, databases) with API/CLI automation and snapshot/firewall controls.

## When to avoid
- You need a broad hyperscaler catalogue of managed databases/serverless/AI services, premium low-latency global networking, or guaranteed capacity in a specific small region.

## Installation and setup
Create an account in the Customer Control Panel, create a scoped API credential (store only in secret storage), then verify API access per official docs:

```bash
export CONTABO_API_TOKEN="…" # from secret storage, never committed
# contabo CLI/API calls per official docs; verify current credential names and endpoints there
```

## Configuration and usage
Provision servers declaratively where possible and keep firewall/SSH settings in reviewed code rather than panel clicks:

```
contabo instances create --plan <vps-plan> --region <region> --image <linux-image> # example shape; verify flags in official API/CLI docs
# Apply firewall rules and key-only SSH from first boot; snapshot before risky changes
```

## Limitations and trade-offs
- No hyperscaler managed catalogue: databases, ingress, observability, and backups on Contabo VMs are yours to operate and patch.
- Budget pricing and fair-use outgoing-traffic terms vary by plan/region; sustained high egress or large instances need checking against live terms.

## Security and trust
- Treat Contabo API tokens as infrastructure-root: one token per project/automation, rotated, never committed to Git.
- Harden every fresh server immediately (firewall default-deny, key-only SSH, updates); budget VPS hosts are scanned within minutes of provisioning.

## Version notes
- The hosted cloud is `unversioned` here and rolls continuously; API/CLI releases roll independently and are not pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Contabo site describes Cloud VPS provisioning in minutes through the Contabo API or CLI, scaling on demand, snapshots, and firewall rules. | contabo.com | 2026-12-11 |
| `ev-002` | Official Contabo documentation/help covers the Customer Control Panel, API and CLI automation, cloud-init provisioning, snapshots/reinstalls, and network/firewall settings. | help.contabo.com | 2026-12-11 |

**Unknowns:** Exact current VPS/VDS plans, region availability, and prices change over time; check official Contabo VPS/pricing pages and API docs before budgeting.
