---
schema_version: "2.0.0"
id: "tech:tolmo"
record_revision: 1
kind: "cloud_service"
name: "Tolmo"
aliases: ["Tolmo security agents"]
summary: "Continuous pentesting platform whose agents test authorized production domains after each change, prove only exploitable findings, and retest shipped fixes."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["managed-saas", "security", "vulnerability-scanning", "api-first", "y-combinator"]
maintainer:
  name: "Tolmo"
  type: "company"
  url: "https://tolmo.com"
links:
  official_site: "https://tolmo.com"
  documentation: "https://docs.tolmo.com"
  repository: "https://github.com/tolmohq/tolmo"
  changelog: "https://docs.tolmo.com/changelog"
  pricing: null
  security_advisories: null
license:
  spdx: Proprietary
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "enterprise"
  summary: "Invite-only continuous pentesting platform; official docs direct pricing inquiries to contact the team, with no public plan amounts published (/pricing returns 404)."
  status: "unknown"
  evidence_ids: ["ev-001","ev-002","ev-011"]
  tiers:
    - name: Enterprise
      price_usd_month: null
      summary: Invite-only access with pricing by contact per official docs; amount genuinely not listed on official pages checked, so null.
platforms: ["cloud", "linux", "macos"]
languages: ["TypeScript", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted multi-agent security platform (pentesting, internal discovery, remediation) over a live production knowledge graph; CLI is open on GitHub without a licence file seen."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: 0.58.9
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You want continuous adversarial testing of production after each change, with findings proven exploitable rather than theoretical."
      evidence_ids: ["ev-001", "ev-002"]
    - statement: "You want internal discovery across cloud, code, CI, identity, and data stores plus graph-grounded remediation at the pull request."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You cannot authorize agents to test production domains or connect read-only cloud/repo integrations."
      evidence_ids: ["ev-002"]
    - statement: "You need a published price and immediate self-service signup; Tolmo is invite-only."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Proven findings and automatic retests, traded against production access for agents and a vendor-run graph of your stack."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:greptile
    relation: works_with
    status: unknown
    evidence_ids: ["ev-004"]
  - target_id: tech:caution
    relation: works_with
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:cubic
    relation: works_with
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:ellipsis
    relation: works_with
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:gitcafe
    relation: works_with
    status: unknown
    evidence_ids: ["ev-008"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["authorized_domains", "read_only_cloud_and_repo_roles", "api_token"]
  trust_notes: "Agents test only domains you authorize and findings include the exploiting request: scope authorized domains tightly, use read-only roles, and review safety/data-modification rules in docs."
evidence:
  - id: "ev-001"
    claim: "Official Tolmo site describes pentesting, internal discovery, and remediation agents working from a live production knowledge graph, connected with read-only roles."
    source_url: "https://tolmo.com"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "Official docs describe continuous pentesting of authorized production domains after changes, proven findings with exploiting requests, retests of fixes, CLI, and REST API."
    source_url: "https://docs.tolmo.com"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "YC directory lists Tolmo (tolmo.com) as a Spring 2026 company."
    source_url: "https://www.ycombinator.com/companies/tolmo"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-004
    claim: 'Staging draft evidence: relationship works_with tech:greptile for tech:tolmo: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship works_with tech:caution for tech:tolmo: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship works_with tech:cubic for tech:tolmo: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:ellipsis for tech:tolmo: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship works_with tech:gitcafe for tech:tolmo: co-members of collection yc-developer-startups in ToolChain catalog index (co-listing basis only) (source: https://toolchain.run/collections#yc-developer-startups).'
    source_url: https://toolchain.run/collections#yc-developer-startups
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: registry draft applied to tech:tolmo: versions.latest_stable (source: https://github.com/tolmohq/tolmo/releases/tag/v0.58.9).'
    source_url: https://github.com/tolmohq/tolmo/releases/tag/v0.58.9
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-010
    claim: 'Staging draft evidence: registry draft applied to tech:tolmo: license.spdx (source: https://tolmo.com).'
    source_url: https://tolmo.com
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-011
    claim: 'Staging draft evidence: pricing model set to enterprise from official pricing page (source: https://docs.tolmo.com/request-access). Official Tolmo docs request-access page fetched this session states ''Tolmo is invite-only. You must have an invitation to sig…'
    source_url: https://docs.tolmo.com/request-access
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Public pricing and invite criteria were not pinned here; the GitHub CLI repo (tolmohq/tolmo) showed no licence file when checked."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "CLI", "hosted platform"]
  auth_methods: ["api_key", "oauth2"]
  regions_summary: null
  compliance_certifications: []
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Findings and the production graph are vendor-hosted; export via API/CLI before leaving."
---

# Tolmo

## Overview
Tolmo is a continuous pentesting platform: specialized Red, Blue, and Green agents work from a live knowledge graph of your production environment (code, cloud, CI, identity, data stores, and security vendors). After each change the pentesting agent tests only domains you authorize, reports only issues it can exploit — each finding includes the request that exploited it — ships a fix path via the remediation agent, and retests once you ship.

## When to use
- A yearly pentest goes stale within days and you want production tested on schedule, on demand, and after changes.
- You want third-party scanner findings validated by exploitation, not queued as theoretical alerts.

## When to avoid
- You cannot authorize production testing or grant the read-only integrations Tolmo builds its graph from.
- You need self-hosted agents on your own network only, or published pricing.

## Installation and setup
Request access, connect your stack with read-only roles, and authorize test domains; no agents to deploy and no code changes are required per the official site:

```bash
# Request access at tolmo.com, authorize domains, connect integrations.
# CLI (macOS/Linux): curl -fsSL https://tolmo.com/install.sh | sh
tolmo auth login
tolmo auth status
```

## Configuration and usage
Triage findings and start runs from the CLI or REST API with an API token; findings are retested automatically after fixes ship:

```bash
tolmo auth login
# See https://docs.tolmo.com/cli/installation.md for commands (findings, code, sql, cypher).
```

## Limitations and trade-offs
- Agents modify-test real production within your authorized scope; safety rules bound what data they can touch.
- Invite-only access and unpublished pricing make budgeting a sales conversation.

## Security and trust
- Grant read-only roles only, keep the authorized-domain list minimal, and review Tolmo's safety/authorization docs.
- The CLI stores OAuth profiles under `~/.tolmo/`; in CI use `TOLMO_API_TOKEN` plus `TOLMO_ORG_SLUG` from secret storage.

## Version notes
- Recorded as `unversioned` with `latest_stable: null`: the hosted platform rolls continuously.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Pentesting/discovery/remediation agents over a production graph, read-only roles | tolmo.com | 2026-12-12 |
| `ev-002` | Continuous authorized pentesting, proven findings, retests, CLI/API | docs.tolmo.com | 2026-12-12 |
| `ev-003` | YC Spring 2026 company page | ycombinator.com/companies/tolmo | 2026-12-12 |

**Unknowns:** Pricing and invite criteria were not pinned here; the CLI repo showed no licence file when checked.
