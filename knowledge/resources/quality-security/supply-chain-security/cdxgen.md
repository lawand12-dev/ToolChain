---
schema_version: "2.0.0"
id: "tech:cdxgen"
record_revision: 2
kind: "developer_tool"
name: "CDXGen"
aliases: []
summary: "CDXGen is a CycloneDX Software Bill of Materials generator that scans source, containers, and binaries and emits dependency inventories for security scanners."
primary_category: "quality-security"
subcategory: "supply-chain-security"
tags: ["open-source", "security", "vulnerability-scanning", "cli-first", "ci-cd", "local-first"]
maintainer: {name: "CycloneDX contributors", type: "community", url: "https://github.com/CycloneDX/cdxgen"}
external_ids:
  github_repo: "CycloneDX/cdxgen"
links:
  official_site: null
  documentation: "https://cyclonedx.github.io/cdxgen/"
  repository: "https://github.com/CycloneDX/cdxgen"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/CycloneDX/cdxgen/security/advisories"
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 open-source SBOM generator distributed via npm and Docker for local/CI use.", status: "verified", evidence_ids: ["ev-001", "ev-002"]}
platforms: ["linux", "macos", "windows"]
languages: ["JavaScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Multi-ecosystem SBOM generation (source, containers, OS packages, binaries) emitting CycloneDX JSON/XML and SPDX, with OSV/dependency-track integrations per pinned version."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "13.9.0"
  lts: null
  tracked_majors:
    - major: '5'
      status: eol
      released_at: '2022-11-18'
    - major: '6'
      status: eol
      released_at: '2022-12-23'
      snapshot_path: "knowledge/versions/tech-cdxgen/6.md"
      migration_url: "https://api.github.com/repos/CycloneDX/cdxgen/releases?per_page=100&page=1"
    - major: '7'
      status: eol
      released_at: '2023-01-26'
      snapshot_path: "knowledge/versions/tech-cdxgen/7.md"
      migration_url: "https://api.github.com/repos/CycloneDX/cdxgen/releases?per_page=100&page=1"
    - major: '8'
      status: unknown
      released_at: '2023-02-07'
    - major: '9'
      status: unknown
      released_at: '2023-06-26'
    - major: '10'
      status: unknown
      released_at: '2024-01-29'
    - major: '11'
      status: unknown
      released_at: '2024-11-15'
    - major: '12'
      status: unknown
      released_at: '2025-11-26'
    - major: '13'
      status: current
      released_at: '2026-08-13'
fit:
  use_when:
    - statement: "CI pipelines and release processes generating CycloneDX SBOMs from source trees, container images, or OS packages for scanners and compliance."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Direct vulnerability verdicts (feed the SBOM to a scanner) and teams needing only one ecosystem's lockfile export where a lighter tool suffices."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Very broad ecosystem/container coverage in one generator, at the cost of large Node tooling surface and SBOM variance across parser releases."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:syft", relation: "alternative_to", source_version_range: null, target_version_range: null, conditions: "Compare CDXGen's multi-ecosystem SBOM generation with Syft's container/source inventory when choosing a generator for the pipeline.", status: "conditional", evidence_ids: ["ev-002"]}
  - {target_id: "tech:grype", relation: "works_with", source_version_range: null, target_version_range: null, conditions: "Feed CDXGen-generated CycloneDX SBOMs into Grype (or similar scanners) for vulnerability matching against advisories.", status: "conditional", evidence_ids: ["ev-002"]}
  - target_id: "tech:trivy"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "CDXGen generates CycloneDX SBOMs across ecosystems while Trivy scans targets for SBOM, vulnerabilities, and misconfigurations; both fit SBOM inventory steps in a pipeline."
    status: "conditional"
    evidence_ids: ["ev-002", "ev-006"]
security:
  execution_model: "local_code"
  osv_ecosystem: "npm"
  openssf_scorecard: null
  permissions_required: ["workspace_read", "outbound_network"]
  trust_notes: "CDXGen scans local source/containers and may query registries/advisory services depending on flags; run offline where required, pin the npm version, and review generated SBOMs before sharing (they disclose your dependency stack)."
evidence:
  - {id: "ev-001", claim: "CDXGen is released on GitHub under the Apache-2.0 license.", source_url: "https://github.com/CycloneDX/cdxgen", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "Official CDXGen documentation describes supported ecosystems, CLI usage, and SBOM output formats.", source_url: "https://cyclonedx.github.io/cdxgen/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official CycloneDX/cdxgen release v13.9.0 publishes CDXGen version 13.9.0.", source_url: "https://github.com/CycloneDX/cdxgen/releases/tag/v13.9.0", source_tier: "tier1_official_primary", version_scope: "13.9.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official CycloneDX/cdxgen releases page publishes the CDXGen release history used for tracked majors."
    source_url: "https://github.com/CycloneDX/cdxgen/releases"
    source_tier: "tier1_official_primary"
    version_scope: "13.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official CycloneDX/cdxgen releases page lists CDXGen releases with their publication dates."
    source_url: "https://github.com/CycloneDX/cdxgen/releases"
    source_tier: "tier1_official_primary"
    version_scope: "13.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Trivy README lists OS packages and software dependencies in use (SBOM) among the security issues its scanners look for."
    source_url: "https://raw.githubusercontent.com/aquasecurity/trivy/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable CDXGen version was not pinned in this entry; check npm/GitHub releases before pinning."
  - "Ecosystem parsers and output details change between releases; verify flags/output schema for the pinned version."
spec:
  interface: "cli"
  install_methods: ["npm", "docker"]
  primary_workflows: ["sbom_generation", "ci_sboms", "dependency_inventory"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# CDXGen

## Overview
CDXGen generates Software Bills of Materials in CycloneDX format (and SPDX where supported) by scanning project source, lockfiles/manifests, container images, OS packages, and binaries across many language ecosystems. It resolves dependencies, licenses, and hashes into a structured inventory intended for downstream consumers: vulnerability scanners, dependency-track servers, and compliance records. It runs as a Node.js CLI locally and in CI, including offline modes for registry-free environments.

## When to use
- CI pipelines and release processes generating CycloneDX SBOMs from source trees, container images, or OS packages for scanners and compliance.
- Build pipelines producing an SBOM per release/image for security scanning, customer compliance, or inventory systems (GUAC/Dependency-Track style).

## When to avoid
- Direct vulnerability verdicts (feed the SBOM to a scanner) and teams needing only one ecosystem's lockfile export where a lighter tool suffices.
- Expecting vulnerability answers from CDXGen itself, and hand-auditing huge monorepo SBOMs without a consumer tool; generation and scanning are separate steps.

## Installation and setup
Install CDXGen pinned via npm (or the Docker image) and generate an SBOM:

```bash
npm install -g @cyclonedx/cdxgen
cdxgen -o sbom.cdx.json .   # CycloneDX JSON for the current project
```

Pin the generator version per pipeline and archive the SBOM with the exact artifact it describes; regenerate after dependency changes, never edit by hand.

## Configuration and usage
Point CDXGen at the right target type (flags per pinned version docs):

```text
# source tree scan
cdxgen -o sbom.cdx.json .
# container image scan (example pattern)
cdxgen -o image.sbom.cdx.json --type container myimage:latest
```

Use offline/registry options deliberately in air-gapped CI, and pass the SBOM to your scanner of record (for example Grype) in the same job.

## Limitations and trade-offs
- Very broad ecosystem/container coverage in one generator, at the cost of large Node tooling surface and SBOM variance across parser releases.
- Parser coverage and dependency-resolution fidelity vary by ecosystem and lockfile state (missing lockfiles degrade results); validate SBOMs against scanners and spot-check licenses/hashes.

## Security and trust
- CDXGen scans local source/containers and may query registries/advisory services depending on flags; run offline where required, pin the npm version, and review generated SBOMs before sharing (they disclose your dependency stack).
- CDXGen reads local source/images and, depending on flags, contacts registries/advisory endpoints; pin versions, prefer offline mode where policy requires, and handle SBOMs as sensitive inventory data.

## Version notes
- CDXGen releases frequently with parser/output changes; pin the version, diff SBOM schema/content on upgrade, and re-validate with downstream scanners.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | CDXGen is released on GitHub under the Apache-2.0 license. | https://github.com/CycloneDX/cdxgen | 2026-12-11 |
| `ev-002` | Official CDXGen documentation describes supported ecosystems, CLI usage, and SBOM output formats. | https://cyclonedx.github.io/cdxgen/ | 2026-12-11 |

**Unknowns:** Exact latest stable CDXGen version was not pinned in this entry; check npm/GitHub releases before pinning. Ecosystem parsers and output details change between releases; verify flags/output schema for the pinned version.
