---
schema_version: "2.0.0"
id: "tech:superglue"
record_revision: 2
kind: "cloud_service"
name: "superglue"
aliases: ["Superglue"]
summary: "Enterprise integration and migration agents that automate discovery, data assessment, mapping, migration loads, configuration, and cutover for ERP/business systems such as NetSuite, Sage Intacct, and SAP."
primary_category: "data-systems"
subcategory: "data-integration"
tags: ["managed-saas", "api-first", "workflows", "y-combinator"]
maintainer:
  name: "index commerce GmbH (superglue)"
  type: "company"
  url: "https://superglue.ai"
external_ids:
  github_repo: "superglue-ai/superglue"
links:
  official_site: "https://superglue.ai"
  documentation: "https://superglue.ai/docs/getting-started/introduction/"
  repository: "https://github.com/superglue-ai/superglue"
  changelog: null
  pricing: "https://superglue.ai/pricing"
  security_advisories: null
license:
  spdx: FSL-1.1-ALv2
  status: "unknown"
  evidence_ids: ["ev-002"]
pricing:
  model: "enterprise"
  summary: "No public prices on the official pricing page (fetched 2026-12-12): project-based pricing agreed per firm/implementation; talk to sales to start a project."
  status: "unknown"
  evidence_ids: ["ev-003"]
platforms: ["cloud", "browser", "linux", "macos", "windows"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Hosted/agents platform rolls continuously; source repo license is FSL-1.1 text with no SPDX recorded here (see unknowns)."
verification:
  status: "partially_verified"
  last_verified_at: "2026-12-12"
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: []
fit:
  use_when:
    - statement: "You run fixed-fee ERP implementations/migrations and want agents to do discovery, data assessment, mapping, trial loads, configuration, and cutover."
      evidence_ids: ["ev-001"]
    - statement: "You need repeatable, reconciled migration loads (same steps as tested) for systems such as SAP S/4HANA, NetSuite, Sage Intacct, Dynamics 365, Salesforce, or Workday."
      evidence_ids: ["ev-001"]
  avoid_when:
    - statement: "You need a conventional self-serve iPaaS with published per-seat/per-task pricing instead of project-based engagements."
      evidence_ids: ["ev-003"]
  tradeoffs:
    - statement: "Agent-driven migrations cut consultant hours per project, traded against opaque project pricing and enterprise sales engagement."
      evidence_ids: ["ev-003"]
relationships:
  - target_id: "tech:airbyte"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "superglue automates ERP integration and migration for systems such as NetSuite, Sage Intacct and SAP, while Airbyte replicates data from APIs, databases and files into warehouses and lakes."
    status: "conditional"
    evidence_ids: ["ev-001"]
security:
  execution_model: "remote_api"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["source_and_target_system_credentials", "client_data", "outbound_https"]
  trust_notes: "Migration agents handle client data and system credentials; every write waits for approval per the official site. SOC 2 Type 2 and GDPR are stated on the site footer."
evidence:
  - id: "ev-001"
    claim: "Official site describes agents for discovery, data assessment, mapping/migrations, configuration, and cutover across ERP systems (SAP, NetSuite, Sage Intacct, Dynamics, Salesforce, Workday)."
    source_url: "https://superglue.ai"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-002"
    claim: "GitHub repo superglue-ai/superglue LICENSE is Functional Source License 1.1 with Apache-2.0 future license; no SPDX identifier is recorded for it here."
    source_url: "https://raw.githubusercontent.com/superglue-ai/superglue/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-003"
    claim: "Official pricing page (fetched 2026-12-12) shows no public $ prices: pricing is agreed per firm/project ('Talk to us')."
    source_url: "https://superglue.ai/pricing"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: "ev-004"
    claim: "Official Y Combinator directory page lists superglue in the Winter 2025 batch."
    source_url: "https://www.ycombinator.com/companies/superglue"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-12"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:superglue: license.spdx (source: https://raw.githubusercontent.com/superglue-ai/superglue/HEAD/LICENSE).'
    source_url: https://raw.githubusercontent.com/superglue-ai/superglue/HEAD/LICENSE
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "License: repo LICENSE text is FSL-1.1 (Functional Source License 1.1, Apache-2.0 future license) but its SPDX identifier is unverified, so spdx is recorded null/unknown."
  - "No public pricing tiers exist on the fetched pricing page; project prices are negotiated."
spec:
  service_model: "saas_api"
  self_hostable: false
  api_styles: ["REST API", "MCP servers"]
  auth_methods: ["account_login"]
  regions_summary: null
  compliance_certifications: ["SOC 2 Type 2"]
  sla_uptime: null
  free_tier_limits: null
  data_portability: "Client/system data is handled per project engagement; mappings are generated from client data and approvals"
---

# superglue

## Overview
superglue provides enterprise integration and migration agents for ERP/business-system implementations. Its agents draft the plan from the statement of work, assess data size and issues, recommend mappings and run reconciled trial loads, then configure the target system and load production with the same tested steps — every write waits for approval. It targets fixed-fee implementation firms and systems such as SAP S/4HANA, NetSuite, Sage Intacct, Dynamics 365, Salesforce, and Workday.

## When to use
- You run fixed-fee ERP implementations/migrations and want agents to do discovery, data assessment, mapping, trial loads, configuration, and cutover.
- You need repeatable, reconciled migration loads (same steps as tested) for systems such as SAP S/4HANA, NetSuite, Sage Intacct, Dynamics 365, Salesforce, or Workday.

## When to avoid
- You need a conventional self-serve iPaaS with published per-seat/per-task pricing instead of project-based engagements.

## Installation and setup
Engagements start with a project conversation (no self-serve signup pricing is published):

```bash
# Start a project at https://superglue.ai/pricing — pricing is agreed per firm/project
```

## Configuration and usage
Run a proof of concept on one live client project: superglue drafts discovery from your SOW/kickoff notes, counts records and lists data issues, recommends mappings from the client's own data, and executes trial loads that reconcile before cutover.

## Limitations and trade-offs
- Agent-driven migrations cut consultant hours per project, traded against opaque project pricing and enterprise sales engagement.
- Source license is FSL-1.1 (source-available with competing-use restrictions), not an OSI-approved license.

## Security and trust
- Migration agents handle client data and system credentials; every write waits for your approval per the official site.
- SOC 2 Type 2 and GDPR are stated on the official site; review the project's data handling before connecting production systems.

## Version notes
- The hosted platform is `unversioned` here; no stable version is pinned in this entry.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Migration/integration agents across ERP systems | superglue.ai | 2026-12-12 |
| `ev-002` | LICENSE is FSL-1.1 text; SPDX unverified, recorded null | github.com/superglue-ai/superglue | 2026-12-12 |
| `ev-003` | No public $ pricing; agreed per project | superglue.ai/pricing | 2026-12-12 |
| `ev-004` | YC Winter 2025 company page | ycombinator.com/companies/superglue | 2026-12-12 |

**Unknowns:** License SPDX for FSL-1.1 is unverified (recorded null/unknown); no public pricing tiers exist on the fetched pricing page.
