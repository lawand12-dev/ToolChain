---
schema_version: "2.0.0"
id: "tech:bloodhound"
record_revision: 2
kind: "developer_tool"
name: "BloodHound"
aliases: ["specterops-bloodhound"]
summary: "BloodHound maps Active Directory and Microsoft Entra ID attack paths from collected directory graph data so defenders can find and break privilege-escalation routes in authorised environments."
primary_category: "quality-security"
subcategory: "appsec-scanning"
tags: ["security", "self-hosted", "local-first", "observability"]
maintainer: {name: "SpecterOps", type: "company", url: "https://specterops.io"}
external_ids:
  github_repo: "SpecterOps/BloodHound"
links:
  official_site: "https://bloodhound.specterops.io/"
  documentation: https://specterops.io/bloodhound-enterprise/
  repository: "https://github.com/SpecterOps/BloodHound"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/SpecterOps/BloodHound/security/advisories"
license: {spdx: "Apache-2.0", status: "unknown", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Community Edition is available alongside commercial Enterprise licensing from SpecterOps; exact terms are SpecterOps' and not pinned here.", status: "unknown", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Collectors ingest directory relationships into a graph database; the BloodHound UI then queries shortest/pruned attack paths from compromised principals to high-value targets."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "9.11.0"
  lts: null
  tracked_majors:
    - major: '5'
      status: unknown
      released_at: "2024-04-15"
    - major: '6'
      status: unknown
      released_at: "2024-09-30"
    - major: '7'
      status: unknown
      released_at: "2025-02-05"
    - major: '8'
      status: unknown
      released_at: "2025-07-29"
    - major: '9'
      status: current
      released_at: "2026-04-13"
fit:
  use_when:
    - statement: "Defenders and authorised assessors hardening Active Directory/Entra ID who need to find abuse paths to domain/Kerberos targets before attackers chain them."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Any directory you do not own or are not contracted to assess, and general vulnerability scanning; BloodHound reasons about directory relationships, not software flaws."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Shows concrete, queryable privilege-escalation paths instead of raw ACL lists, at the cost of a sensitive collected graph that itself becomes a high-value target."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:nmap", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Authorised reconnaissance may combine network discovery (for example Nmap) with BloodHound directory attack-path analysis, only within the same written scope.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:neo4j"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "BloodHound Community Edition is deployed with a Neo4j graph database alongside its PostgreSQL application database."
    status: "verified"
    evidence_ids: ["ev-007"]
  - target_id: "tech:postgresql"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "BloodHound Community Edition is deployed with a PostgreSQL application database alongside its Neo4j graph database."
    status: "verified"
    evidence_ids: ["ev-008"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["directory_read_access", "graph_database_access"]
  trust_notes: "AUTHORIZED DEFENSIVE USE ONLY: collect directory data only from environments you own or are contracted to assess; treat the collected attack-path graph as highly sensitive and protect the database and collector credentials."
evidence:
  - {id: "ev-001", claim: "BloodHound is distributed by SpecterOps as a community edition and a commercial Enterprise edition, so no single SPDX licence is pinned here.", source_url: "https://bloodhound.specterops.io/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official BloodHound documentation describes ingesting collected Active Directory and Entra ID data and querying attack paths in the BloodHound interface.", source_url: "https://bloodhound.specterops.io/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official SpecterOps/BloodHound release v9.11.0 publishes BloodHound version 9.11.0.", source_url: "https://github.com/SpecterOps/BloodHound/releases/tag/v9.11.0", source_tier: "tier1_official_primary", version_scope: "9.11.0", observed_at: "2026-12-15"}
  - {"id": "ev-004", "claim": "Official pricing page states: Repo Licensing section: files released under Apache-2.0 unless otherwise annotated; no price stated in repo highlights. (accessed 2026-12-12).", "source_url": "https://github.com/SpecterOps/BloodHound", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-005"
    claim: "Official SpecterOps/BloodHound repository contains the BloodHound Community Edition source code."
    source_url: "https://github.com/SpecterOps/BloodHound"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official SpecterOps/BloodHound releases page publishes the BloodHound release history used for tracked majors."
    source_url: "https://github.com/SpecterOps/BloodHound/releases"
    source_tier: "tier1_official_primary"
    version_scope: "9.x"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official BloodHound README states BloodHound Community Edition is deployed with a Neo4j graph database."
    source_url: "https://github.com/SpecterOps/BloodHound/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official BloodHound README states BloodHound Community Edition is deployed with a PostgreSQL application database."
    source_url: "https://github.com/SpecterOps/BloodHound/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable BloodHound version was not pinned in this entry; check official releases before pinning."
  - "Community versus Enterprise edition features and licensing differ and were not pinned here; confirm which edition you are deploying."
spec:
  interface: "browser"
  install_methods: ["docker", "binary_release"]
  primary_workflows: ["attack_path_analysis", "directory_graph_mapping"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# BloodHound

## Overview
BloodHound ingests data collected from Active Directory and Microsoft Entra ID environments — users, groups, computers, sessions, ACLs, and trust relationships — into a graph database, then visualises attack paths: the chains of relationships an attacker could traverse from a low-privilege starting point to high-value targets such as domain controllers. Defenders use the same queries to find and break the shortest, most abused paths first.

## When to use
- Defenders and authorised assessors hardening Active Directory/Entra ID who need to find abuse paths to domain/Kerberos targets before attackers chain them.
- Authorised identity-security reviews, red-team debrief hardening, and verifying that remediation actually removed the dangerous relationships.

## When to avoid
- Any directory you do not own or are not contracted to assess, and general vulnerability scanning; BloodHound reasons about directory relationships, not software flaws.
- Unauthorised collection of any kind, and storing collected graphs without access control: an attack-path map is a roadmap for whoever obtains it.

## Installation and setup
Set up the self-hosted Community Edition (or your licensed Enterprise deployment) per pinned official docs, on a protected host:

```bash
# Per pinned BloodHound release docs: database + application containers/services
# Keep the host and database on an isolated, access-controlled network segment
```

Run collectors only in environments you own or are contracted to assess, and schedule collection to avoid disruptive directory load.

## Configuration and usage
After ingestion, query in the UI for paths to high-value targets and work the remediation list:

```text
# Illustrative defender workflow (queries per pinned version):
# 1. Ingest collected AD/Entra data for the authorised estate
# 2. Query shortest paths to Domain Admins / domain controllers
# 3. Remove break-glass-misuse edges (ACLs, sessions, group nesting)
# 4. Re-collect and re-query to confirm the path is gone
```

Treat every displayed path as a hypothesis to validate against current directory permissions before changing production identity configuration.

## Limitations and trade-offs
- Shows concrete, queryable privilege-escalation paths instead of raw ACL lists, at the cost of a sensitive collected graph that itself becomes a high-value target.
- Analysis quality is bounded by collection completeness and freshness; stale or partial data hides paths or shows ones already remediated.

## Security and trust
- AUTHORIZED DEFENSIVE USE ONLY: collect directory data only from environments you own or are contracted to assess; treat the collected attack-path graph as highly sensitive and protect the database and collector credentials.
- Restrict BloodHound access to the identity-security team, encrypt backups of the graph database, and delete collected data when the engagement closes.

## Version notes
- Collectors, graph schema, and edition features change between releases; pin collector and server versions together and re-ingest after upgrades.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | BloodHound is distributed by SpecterOps as a community edition and a commercial Enterprise edition, so no single SPDX licence is pinned here. | https://bloodhound.specterops.io/ | 2026-12-11 |
| `ev-002` | Official BloodHound documentation describes ingesting collected Active Directory and Entra ID data and querying attack paths in the BloodHound interface. | https://bloodhound.specterops.io/ | 2026-12-11 |

**Unknowns:** Exact latest stable BloodHound version was not pinned in this entry; check official releases before pinning. Community versus Enterprise edition features and licensing differ and were not pinned here; confirm which edition you are deploying.
