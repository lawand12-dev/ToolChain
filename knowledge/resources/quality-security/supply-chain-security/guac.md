---
schema_version: "2.0.0"
id: "tech:guac"
record_revision: 2
kind: "developer_tool"
name: "GUAC"
aliases: []
summary: "GUAC is a supply-chain security platform that ingests SBOMs and provenance attestations into a queryable graph of software dependencies and risks."
primary_category: "quality-security"
subcategory: "supply-chain-security"
tags: ["open-source", "security", "vulnerability-scanning", "self-hosted", "api-first"]
maintainer: {name: "GUAC contributors", type: "community", url: "https://github.com/guacsec/guac"}
external_ids:
  github_repo: "guacsec/guac"
links:
  official_site: null
  documentation: "https://docs.guac.sh/guac/"
  repository: "https://github.com/guacsec/guac"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/guacsec/guac/security/advisories"
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 open-source, self-hosted supply-chain graph platform deployed via containers/Kubernetes with a backing graph database.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["linux", "macos"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Ingestor services normalise SBOM/provenance/vulnerability documents (CycloneDX, SPDX, SLSA/OSV sources) into the GUAC graph behind a GraphQL API."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.1.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2023-03-01"
    - major: '1'
      status: current
      released_at: "2025-06-12"
fit:
  use_when:
    - statement: "Platform/security teams building a queryable supply-chain graph over many repos/images: 'which services contain package X under advisory Y?'"
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Single-repo SBOM generation/scanning (use a generator plus scanner) and teams unwilling to operate a graph database; GUAC is an aggregation platform, not a point scanner."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Cross-repo dependency/provenance queries and document normalisation, at the cost of operating ingestor services, storage, and a database."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:syft", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Syft-generated SBOMs are among the documents GUAC ingestors normalise into the supply-chain graph.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:cosign", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Cosign/Sigstore provenance attestations are ingested as SLSA-style provenance evidence alongside SBOMs in GUAC.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "resource:cyclonedx-specification", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "GUAC ingests software bills of materials such as CycloneDX documents to build its graph of package relationships.", status: "conditional", evidence_ids: ["ev-002"]}
security:
  execution_model: "mixed"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["workspace_read", "outbound_network", "database_access"]
  trust_notes: "GUAC ingests supply-chain documents from your systems and queries external advisories; self-host it, protect the graph database and GraphQL endpoint, and review which SBOMs/provenance data leave your boundary."
evidence:
  - {id: "ev-001", claim: "GUAC is released on GitHub under the Apache-2.0 license.", source_url: "https://github.com/guacsec/guac", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official GUAC repository documentation describes its architecture, ingestors, graph stores, and GraphQL API.", source_url: "https://github.com/guacsec/guac", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {"id":"ev-003","claim":"Official guacsec/guac release v1.1.0 confirms latest stable version 1.1.0.","source_url":"https://github.com/guacsec/guac/releases/tag/v1.1.0","source_tier":"tier1_official_primary","version_scope":"1.1.0","observed_at":"2026-12-15"}
  - id: ev-004
    claim: 'Official guacsec/guac releases page publishes the 1.x release history used for tracked majors.'
    source_url: https://github.com/guacsec/guac/releases
    source_tier: tier1_official_primary
    version_scope: 1.x
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable GUAC version was not pinned in this entry; check GitHub releases before pinning."
  - "Deployment topology (database, object storage, auth) varies significantly by installation; verify components for the pinned release."
spec:
  interface: "daemon"
  install_methods: ["docker", "kubernetes", "binary_release"]
  primary_workflows: ["sbom_ingestion", "supply_chain_graph_query", "provenance_tracking"]
  ci_integration: null
  offline_capable: false
  lsp_or_ide_support: false
---

# GUAC

## Overview
GUAC (Graph for Understanding Artifact Composition) is an OpenSSF-incubated, guacsec-org platform for supply-chain security. Ingestor services collect and normalise documents about software artifacts — CycloneDX/SPDX SBOMs, SLSA provenance, OSV vulnerabilities, certification and licence data — into a graph database. A GraphQL API then answers cross-repository questions (affected services, dependency paths, provenance gaps) that per-repo scanners cannot. It is self-hosted, typically deployed in containers or Kubernetes.

## When to use
- Platform/security teams building a queryable supply-chain graph over many repos/images: 'which services contain package X under advisory Y?'
- Organisations aggregating SBOMs/provenance from many pipelines into one queryable inventory for incident response ('where do we ship affected package X?').

## When to avoid
- Single-repo SBOM generation/scanning (use a generator plus scanner) and teams unwilling to operate a graph database; GUAC is an aggregation platform, not a point scanner.
- One-off SBOM generation or single-repo vulnerability gates; GUAC's value appears only once many artifacts are ingested — otherwise operate a generator/scanner pair.

## Installation and setup
GUAC is deployed, not installed per-developer; follow the pinned release's deployment docs (containers/Kubernetes) and provision its graph database first:

```bash
# Deployment per pinned GUAC release docs in the repository:
# provision graph database + object storage, then guacgql / ingestor services
# (component names and manifests per pinned version; verify before deploying)
```

Pin image/chart versions, put the GraphQL endpoint behind your normal auth, and back up the graph store like any inventory database.

## Configuration and usage
Feed GUAC with documents your pipelines already produce:

```text
pipeline: build -> generate SBOM (CycloneDX/SPDX) + provenance attestation
submit: artifact documents to GUAC ingestor endpoints
query: GraphQL API -> affected artifacts, paths, advisories
```

Track document freshness per artifact in the graph; stale SBOMs make GUAC answers confidently wrong, so ingestion belongs in the build pipeline.

## Limitations and trade-offs
- Cross-repo dependency/provenance queries and document normalisation, at the cost of operating ingestor services, storage, and a database.
- GUAC answers only what ingestors collected and normalised; missing SBOMs, unparsed formats, or stale documents silently shrink the graph's coverage.

## Security and trust
- GUAC ingests supply-chain documents from your systems and queries external advisories; self-host it, protect the graph database and GraphQL endpoint, and review which SBOMs/provenance data leave your boundary.
- GUAC concentrates sensitive inventory data (what you ship and where advisories hit) and database credentials; self-host, authenticate the API, and scope ingestor access to pipeline identities.

## Version notes
- GUAC components (ingestors, GraphQL schema, stores) evolve across releases; pin the full deployment version and treat schema changes as migrations, not patches.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | GUAC is released on GitHub under the Apache-2.0 license. | https://github.com/guacsec/guac | 2026-12-11 |
| `ev-002` | Official GUAC repository documentation describes its architecture, ingestors, graph stores, and GraphQL API. | https://github.com/guacsec/guac | 2026-12-11 |

**Unknowns:** Exact latest stable GUAC version was not pinned in this entry; check GitHub releases before pinning. Deployment topology (database, object storage, auth) varies significantly by installation; verify components for the pinned release.
