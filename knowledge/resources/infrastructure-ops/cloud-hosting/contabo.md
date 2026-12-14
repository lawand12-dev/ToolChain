---
schema_version: "2.0.0"
id: "tech:contabo"
record_revision: 1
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
  repository: null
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
platforms: ["linux", "macos", "windows", "browser", "cloud"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted cloud rolls continuously; API and CLI clients release independently and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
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
  - id: ev-003
    claim: 'Staging draft evidence: registry draft applied to tech:contabo: license.spdx (source: https://contabo.com/en-us/vps/).'
    source_url: https://contabo.com/en-us/vps/
    source_tier: tier2_registry_advisory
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
