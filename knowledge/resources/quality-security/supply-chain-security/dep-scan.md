---
schema_version: "2.0.0"
id: "tech:dep-scan"
record_revision: 2
kind: "developer_tool"
name: "dep-scan (OWASP)"
aliases: ["owasp-dep-scan"]
summary: "OWASP dep-scan is a Python security scanner for project dependencies, containers, and SBOMs that reports known vulnerabilities and licence/quality signals in CycloneDX/JSON outputs."
primary_category: "quality-security"
subcategory: "supply-chain-security"
tags: ["open-source", "security", "vulnerability-scanning", "python", "cli-first", "ci-cd", "local-first", "containers"]
maintainer:
  name: "OWASP Foundation"
  type: "foundation"
  url: "https://owasp.org"
external_ids:
  github_repo: "owasp-dep-scan/dep-scan"
links:
  official_site: null
  documentation: "https://depscan.readthedocs.io/start/installation"
  repository: "https://github.com/owasp-dep-scan/dep-scan"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/owasp-dep-scan/dep-scan/security/advisories"
license:
  spdx: "MIT"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Open-source OWASP project scanner; no SPDX licence is pinned for dep-scan here."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Scans source trees, lockfiles/manifests, container images, and existing SBOMs; outputs CycloneDX SBOMs and vulnerability reports for CI gates."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "6.3.2"
  lts: null
  tracked_majors:
    - major: '1'
      status: eol
      released_at: '2020-10-04'
    - major: '2'
      status: eol
      released_at: '2021-05-24'
      snapshot_path: "knowledge/versions/tech-dep-scan/2.md"
      migration_url: "https://api.github.com/repos/owasp-dep-scan/dep-scan/releases?per_page=100&page=1"
    - major: '3'
      status: eol
      released_at: '2022-11-17'
      snapshot_path: "knowledge/versions/tech-dep-scan/3.md"
      migration_url: "https://api.github.com/repos/owasp-dep-scan/dep-scan/releases?per_page=100&page=1"
    - major: '4'
      status: eol
      released_at: '2023-03-01'
      snapshot_path: "knowledge/versions/tech-dep-scan/4.md"
      migration_url: "https://api.github.com/repos/owasp-dep-scan/dep-scan/releases?per_page=100&page=1"
    - major: '5'
      status: unknown
      released_at: '2023-12-04'
    - major: '6'
      status: current
      released_at: '2025-12-12'
fit:
  use_when:
    - statement: "CI/release pipelines needing OSS dependency + image + SBOM scanning without a hosted service."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Source-code SAST/DAST questions; dep-scan matches dependency advisories and metadata signals, not code flaws."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Coverage depends on advisory data freshness and manifest parsers for the pinned version; exotic lockfiles need verification."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:grype"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare dep-scan's multi-input scanning/SBOM features with Grype's Syft-based image/SBOM vulnerability matching."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:snyk-cli"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare OWASP dep-scan's local OSS scanning with Snyk CLI's hosted-platform dependency/code scanning."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:trivy"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both scan software artifacts for vulnerabilities; dep-scan focuses on dependency and SBOM scanning while Trivy also scans container images and infrastructure files."
    status: "conditional"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["workspace_read", "container_registry_access", "outbound_network"]
  trust_notes: "dep-scan reads local trees/images and downloads advisory data; pin versions/data and protect registry credentials in CI. Licence terms were not pinned here."
evidence:
  - id: "ev-001"
    claim: "OWASP dep-scan is published on GitHub as an open-source project; no SPDX licence is pinned for it here."
    source_url: "https://github.com/owasp-dep-scan/dep-scan"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official dep-scan documentation/repository describes dependency/container/SBOM scanning, configuration, and CycloneDX outputs."
    source_url: "https://github.com/owasp-dep-scan/dep-scan"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Official owasp-dep-scan/dep-scan release v6.3.2 confirms latest stable version 6.3.2."
    source_url: https://github.com/owasp-dep-scan/dep-scan/releases/tag/v6.3.2
    source_tier: tier1_official_primary
    version_scope: "6.3.2"
    observed_at: '2026-12-15'
  - id: ev-004
    claim: 'Official owasp-dep-scan/dep-scan releases page publishes the 6.x release history used for tracked majors.'
    source_url: https://github.com/owasp-dep-scan/dep-scan/releases
    source_tier: tier1_official_primary
    version_scope: 6.x
    observed_at: "2026-12-15"
  - id: ev-005
    claim: 'Official dep-scan documentation covers installing dep-scan.'
    source_url: https://depscan.readthedocs.io/start/installation
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
unknowns:
  - "Exact latest stable dep-scan version was not pinned in this entry; check PyPI/GitHub releases before pinning."
  - "Licence terms were not pinned here; verify the licence of the exact distribution you ship."
  - "Advisory-data freshness and ecosystem coverage change per release; pin data snapshots for reproducible gates."
spec:
  interface: "cli"
  install_methods: ["pip", "pipx", "docker"]
  primary_workflows: ["dependency_vulnerability_scanning", "sbom_generation", "container_scanning", "ci_security_gate"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# dep-scan (OWASP)

## Overview
OWASP dep-scan (from the AppThreat/OWASP dep-scan project) is a free, local-first security scanner for software supply chains. It inventories dependencies from source trees and lockfiles, scans container images and existing SBOMs, matches packages against vulnerability sources, and emits human reports plus CycloneDX SBOMs suitable for CI thresholds and downstream scanners such as Grype.

## When to use
- CI/release pipelines needing OSS dependency + image + SBOM scanning without a hosted service.
- Teams generating an SBOM and vulnerability report in one local pass before registry promotion.

## When to avoid
- Source-code SAST/DAST questions; dep-scan matches dependency advisories and metadata signals, not code flaws.
- Air-gapped pipelines that cannot refresh advisory data; pin offline data snapshots explicitly if you run offline.

## Installation and setup
Install dep-scan pinned (pipx/pip or the container image):

```bash
pipx install dep-scan
dep-scan --help
```

Container installs suit CI runners without Python tooling; pin the image digest/tag together with scan configuration.

## Configuration and usage
Scan a project tree and emit machine-readable results:

```bash
dep-scan --type universal --scan . --reports-dir reports/
# container/SBOM inputs follow the same CLI/config model in the pinned version's docs
```

Gate on severity thresholds in CI with pinned tool/data versions; feed generated CycloneDX SBOMs to downstream scanners (Grype/OSV) instead of treating one report as ground truth.

## Limitations and trade-offs
- Coverage depends on advisory data freshness and manifest parsers for the pinned version; exotic lockfiles need verification.
- Licence/quality signals are heuristics for triage, not legal or security approval of a dependency.

## Security and trust
- dep-scan reads local trees/images and fetches advisory data; pin versions, stamp data age, and scope registry credentials.
- SBOMs/reports enumerate your full dependency graph; handle them as sensitive supply-chain artefacts.

## Version notes
- dep-scan and its advisory data update continuously; pin both for comparable gates and re-baseline findings after data refreshes.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | OWASP dep-scan is published on GitHub as an open-source project; no SPDX licence is pinned for it here. | https://github.com/owasp-dep-scan/dep-scan | 2026-12-11 |
| `ev-002` | Official dep-scan documentation/repository describes dependency/container/SBOM scanning, configuration, and CycloneDX outputs. | https://github.com/owasp-dep-scan/dep-scan | 2026-12-11 |

**Unknowns:** Exact latest stable dep-scan version was not pinned in this entry; check PyPI/GitHub releases before pinning. Licence terms were not pinned here; verify the licence of the exact distribution you ship. Advisory-data freshness and ecosystem coverage change per release; pin data snapshots for reproducible gates.
