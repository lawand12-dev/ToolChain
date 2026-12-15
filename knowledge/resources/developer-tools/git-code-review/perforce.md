---
schema_version: "2.0.0"
id: "tech:perforce"
record_revision: 2
kind: "developer_tool"
name: "Perforce Helix Core"
aliases: ["Perforce", "P4", "Helix Core"]
summary: "Proprietary centralised version control system (p4) built for very large monorepos with binary assets, lazy file fetching, and fine-grained access control at game and chip scale."
primary_category: "developer-tools"
subcategory: "git-code-review"
tags: ["cli-first", "desktop", "extensible"]
maintainer:
  name: "Perforce Software"
  type: "company"
  url: "https://www.perforce.com"
links:
  official_site: "https://www.perforce.com/products/helix-core"
  documentation: "https://help.perforce.com/helix-core/"
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Proprietary commercial VCS; server licensing is per-seat/per-deployment and exact current terms were not verified for this record."
  status: "unknown"
  tiers:
    - name: Free
      price_usd_month: 0
      summary: Free; for up to 5 users, with 20 workspaces, 3 Git repos, and 3 lifetime support cases.
    - name: Cloud
      price_usd_month: 39
      summary: Billed monthly at $39 per user/month; teams up to 100, with 64GiB storage included and unlimited P4 workspaces and support cases.
    - name: Scale
      price_usd_month: null
      summary: Billed annually; contact sales for pricing. Unlimited P4 workspaces, support cases, and Git repos; for teams ready for business.
    - name: Platform
      price_usd_month: null
      summary: Billed annually; contact sales for pricing. Includes everything in Scale, plus P4 DAM and P4 Plan.
platforms: ["linux", "macos", "windows"]
languages: ["C++"]
software_status:
  state: "active"
  note: "Standard in large game, semiconductor, and media monorepos where Git needs special extensions for huge binary trees."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2026.2"
  tracked_majors: [{"major": "2026", "status": "current", "released_at": null}]
fit:
  use_when:
    - {statement: "You version terabytes of binary assets in one monorepo and need lazy fetching and centralised permissions at that scale.", evidence_ids: ["ev-002"]}
    - {statement: "Your studio or hardware pipeline already standardises on Helix Core, P4V, or Helix Swarm code review.", evidence_ids: ["ev-002"]}
  avoid_when:
    - {statement: "You are a small team or open-source project; Git is free, distributed, and the hiring/hosting default.", evidence_ids: ["ev-002"]}
    - {statement: "You need offline distributed history and branch workflows wherever you work, without a central server.", evidence_ids: ["ev-002"]}
  tradeoffs:
    - {statement: "Scales to enormous binary monorepos with central control, traded against proprietary licensing and central-server dependence.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:git", relation: "alternative_to", conditions: "Both version large codebases; Perforce Helix Core is a proprietary centralised system for huge binary trees, Git is distributed and open source.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:sapling", relation: "alternative_to", conditions: "Both target huge monorepos; Sapling is Meta's open-source Git-compatible DVCS, Perforce is a proprietary centralised server system.", status: "verified", evidence_ids: ["ev-002"]}
  - {target_id: "tech:mercurial", relation: "alternative_to", conditions: "Mercurial is an open-source distributed VCS; Perforce Helix Core is a proprietary centralised system for huge binary trees.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "network_service"
  permissions_required: ["workspace_filesystem", "network_remote_access", "server_credentials"]
  trust_notes: "Helix Core servers and triggers execute server-side and client hooks run locally; control trigger deployments and review client specs in shared workspaces."
evidence:
  - {id: "ev-001", claim: "Perforce's official Helix Core pages describe a proprietary commercial version control product; no single SPDX licence covers it.", source_url: "https://www.perforce.com/products/helix-core", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official Perforce Helix Core documentation covers workspaces, streams, branching, changelists, and server administration.", source_url: "https://help.perforce.com/helix-core/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {"id": "ev-003", "claim": "Official pricing page states: Official P4 page says you can get started with P4 for free for up to 5 users and 20 workspaces, and its navigation lists Pricing; no amount in highlights. (accessed 2026-12-12).", "source_url": "https://www.perforce.com/products/p4", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id": "ev-004", "claim": "Latest stable version 2026.2 confirmed via Official Perforce P4/Helix Core docs: 'What's new in P4 Server' page titled '(2026.2)'; the 2026.1 what's-new page sits under the 2026.2 documentation set. (accessed 2026-12-12).", "source_url": "https://help.perforce.com/helix-core/server-apps/cmdref/current/Content/CmdRef/about.whatsnew.html", "source_tier": "tier1_official_primary", "version_scope": "2026.2", "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official Perforce site presents Helix Core as a proprietary commercial version-control system for large monorepos."
    source_url: "https://www.perforce.com/products/helix-core"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-006
    claim: 'Staging draft evidence: context draft applied to tech:perforce: pricing.tiers (source: https://www.perforce.com/products/p4/pricing).'
    source_url: https://www.perforce.com/products/p4/pricing
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact latest stable release number was not pinned for this record on 2026-12-11."
  - "Current server pricing and free-tier boundaries were not verified as a pinned record on 2026-12-11; check perforce.com before budgeting."
spec:
  interface: "cli"
  install_methods: ["installer", "package_manager"]
  primary_workflows: ["version_control", "large_monorepo_management", "stream_based_branching", "binary_asset_versioning"]
  config_files: ["~/.p4settings", "//client-spec"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Perforce Helix Core

## Overview
Perforce Helix Core (p4) is a proprietary centralised version control system designed for extremely large monorepos. Workspaces sync only the files a changelist requests, streams organise branching at scale, and permissions can be enforced per directory — which is why game studios and chip/media pipelines with terabyte binary trees standardise on it despite Git's dominance elsewhere.

## When to use
- You version terabytes of binary assets in one monorepo and need lazy fetching and centralised permissions at that scale.
- Your studio or hardware pipeline already standardises on Helix Core, P4V, or Helix Swarm code review.

## When to avoid
- You are a small team or open-source project; Git is free, distributed, and the hiring/hosting default.
- You need offline distributed history and branch workflows wherever you work, without a central server.

## Installation and setup
Install the Helix Core client (p4) from perforce.com for your platform, then verify connectivity:
```bash
p4 info
```

## Configuration and usage
Work is organised into changelists against a client workspace spec:
```bash
p4 sync
p4 edit src/main.cpp
p4 submit -d "describe change"
```

## Limitations and trade-offs
- Centralised: no commits without the server, unlike Git's fully local history.
- Proprietary per-seat server licensing; budget and audit must track it like other enterprise VCS.
- Concepts (streams, changelists, client specs) need training for Git-raised contributors.

## Security and trust
- Server triggers execute on the Helix server; govern who can deploy them like production code.
- Client hooks and workspace specs from shared setups can run commands locally; review them before syncing untrusted streams.

## Version notes
- Exact latest stable release was not pinned for this record; check perforce.com downloads for the current release.
- No SPDX identifier is recorded: Helix Core is proprietary commercial software from Perforce Software.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official Helix Core product pages and terms | perforce.com | 2026-12-11 |
| `ev-002` | Official Helix Core documentation | help.perforce.com | 2026-12-11 |

**Unknowns:** Exact latest stable release number was not pinned for this record on 2026-12-11. Current server pricing and free-tier boundaries were not verified as a pinned record on 2026-12-11; check perforce.com before budgeting.
