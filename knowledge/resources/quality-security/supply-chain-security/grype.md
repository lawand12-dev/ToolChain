---
schema_version: "2.0.0"
id: "tech:grype"
record_revision: 2
kind: "developer_tool"
name: "Grype"
aliases: ["anchore-grype"]
summary: "Grype is Anchore's vulnerability scanner for container images, filesystems, and SBOMs that matches discovered packages against vulnerability databases with SARIF/JSON reporting."
primary_category: "quality-security"
subcategory: "supply-chain-security"
tags: ["open-source", "security", "vulnerability-scanning", "cli-first", "containers", "ci-cd", "local-first"]
maintainer:
  name: "Anchore"
  type: "company"
  url: "https://anchore.com"
external_ids:
  github_repo: "anchore/grype"
links:
  official_site: "https://anchore.com/grype"
  documentation: "https://github.com/anchore/grype/blob/main/README.md"
  repository: "https://github.com/anchore/grype"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/anchore/grype/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source scanner by Anchore; Anchore Enterprise platform offerings are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Scans registry/local images, directories, and SBOM inputs using Syft-generated package inventories matched to Grype vulnerability DBs."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.122.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-09-29"
fit:
  use_when:
    - statement: "CI/release pipelines need image/filesystem/SBOM vulnerability scans with severity gates and JSON/SARIF output."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Source-code SAST/DAST questions, or SBOM generation alone (Syft/CycloneDX tooling fits that step)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Fast, air-gap-friendly DB snapshots and rich filters, balanced against DB freshness management in offline environments."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:trivy"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Compare Grype image/SBOM vulnerability matching with Trivy's combined scanner."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:syft"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Grype consumes Syft-style package inventories/SBOMs to match advisories."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Grype scans Docker container images (and OCI/Singularity formats) for vulnerabilities."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["workspace_read", "container_registry_access", "outbound_network"]
  trust_notes: "Grype reads images/SBOMs locally and downloads vulnerability databases; pin versions/DBs and protect registry credentials in CI."
evidence:
  - id: "ev-001"
    claim: "Grype is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/anchore/grype"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Grype documentation describes scanning containers/filesystems/SBOMs, vulnerability matching, configuration, and output formats."
    source_url: "https://github.com/anchore/grype/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official anchore/grype release v0.122.1 publishes version 0.122.1."
    source_url: "https://github.com/anchore/grype/releases/tag/v0.122.1"
    source_tier: "tier1_official_primary"
    version_scope: "0.122.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official anchore/grype releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/anchore/grype/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Grype README states Grype supports Docker, OCI, and Singularity image formats and scans container images."
    source_url: "https://github.com/anchore/grype/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Grype version was not pinned in this entry; check GitHub releases before pinning."
  - "Vulnerability DB schema/coverage changes across releases; pin DB snapshots for reproducible CI gates."
spec:
  interface: "cli"
  install_methods: ["binary_release", "brew", "docker"]
  primary_workflows: ["vulnerability_scanning", "sbom_scanning", "container_scanning", "ci_security_gate"]
  config_files: [".grype.yaml"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Grype

## Overview
Grype is Anchore's vulnerability scanner. It inventories packages in a container image, filesystem, or SBOM (often via Syft), matches them against Grype's vulnerability databases, and reports advisories with severity, fix versions, ignore rules, and machine-readable outputs (JSON, SARIF, CycloneDX) suitable for CI failure thresholds.

## When to use
- Pipeline gates scanning built images/SBOMs before registry promotion.
- Air-gapped/enterprise scans pinned to explicit vulnerability DB snapshots.

## When to avoid
- Source-level SAST or runtime DAST; Grype matches package advisories, not code flaws.
- SBOM authoring alone; generate the SBOM with Syft first, then scan it.

## Installation and setup
Install a pinned Grype release and update the vulnerability DB once:

```bash
curl -sSfL https://raw.githubusercontent.com/anchore/grype/main/install.sh | sh -s -- -b /usr/local/bin v0.0.0
grype db update
grype --version
```

Replace the sample version with your pinned release in automation.

## Configuration and usage
Scan an image and fail above a severity threshold:

```bash
grype myapp:staging --fail-on high --severity-cutoff high -o sarif -f result.sarif
grype sbom:./sbom.cdx.json -o json > grype.json
```

Use `.grype.yaml` ignore rules sparingly with justification/expiry; never blanket-ignore without a ticket reference.

## Limitations and trade-offs
- Findings are advisory matches: fix-version and reachability context need human triage.
- Offline DBs go stale silently; stamp DB age/version into CI logs.

## Security and trust
- Registry credentials in CI must be scoped/rotated; prefer keyless/pull-only access where possible.
- Treat added ignore rules as security exceptions requiring review.

## Version notes
- Grype/DB schema changes can alter counts; pin both binary and DB snapshot for comparable gates.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Grype is released on GitHub under the Apache-2.0 license. | https://github.com/anchore/grype | 2026-12-11 |
| `ev-002` | Official Grype documentation describes scanning containers/filesystems/SBOMs, vulnerability matching, configuration, and output formats. | https://github.com/anchore/grype/blob/main/README.md | 2026-12-11 |

**Unknowns:** Exact latest stable Grype version was not pinned in this entry; check GitHub releases before pinning. Vulnerability DB schema/coverage changes across releases; pin DB snapshots for reproducible CI gates.
