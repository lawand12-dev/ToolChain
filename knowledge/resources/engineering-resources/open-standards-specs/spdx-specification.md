---
schema_version: "2.0.0"
id: "resource:spdx-specification"
record_revision: 1
kind: "engineering_resource"
name: "SPDX Specification"
aliases: ["SPDX", "System Package Data Exchange"]
summary: "ISO/IEC 5962 open standard (version 3.0.1) for expressing software bills of materials: packages, files, relationships, checksums, license conclusions, and provenance in JSON, YAML, XML, and tag-value formats."
primary_category: "engineering-resources"
subcategory: "open-standards-specs"
tags: ["open-standard", "open-source", "security", "reference", "evidence-first", "documentation"]
maintainer:
  name: "SPDX Project (Linux Foundation)"
  type: "foundation"
  url: "https://spdx.dev"
external_ids:
  github_repo: "spdx/spdx-spec"
  context7_id: "/spdx/spdx-spec"
links:
  official_site: "https://spdx.dev"
  documentation: "https://spdx.dev/use/specifications/"
  repository: "https://github.com/spdx/spdx-spec"
  changelog: "https://github.com/spdx/spdx-spec/releases"
  security_advisories: null
license:
  spdx: "Community-Spec-1.0"
  status: "verified"
  evidence_ids: ["ev-003"]
pricing:
  model: "open_source_free"
  summary: "Open standard published under the Community Specification License 1.0 (pre-existing portions CC-BY-3.0); free to implement."
  status: "verified"
  evidence_ids: ["ev-003"]
platforms: ["cross-platform"]
languages: ["JSON", "YAML", "XML", "Markdown"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained ISO standard; 3.0.1 verified on 2026-12-11 via GitHub releases (Dec 2024 patch release)."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.0.1"
  lts: null
  tracked_majors:
    - major: "3"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: "https://github.com/spdx/spdx-spec/releases"
    - major: "2"
      status: "supported"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You must exchange SBOMs with customers, regulators, or scanners in a vendor-neutral, ISO-standardized format."
      evidence_ids: ["ev-002"]
    - statement: "Your pipeline generates or consumes SPDX JSON/YAML (Syft, Trivy, OSV-Scanner, ORT) and needs spec-level conformance checks."
      evidence_ids: ["ev-002", "ev-004"]
  avoid_when:
    - statement: "You need a lightweight encoding only; tag-value is the legacy serialization, prefer SPDX JSON for tooling interop."
      evidence_ids: ["ev-004"]
    - statement: "You treat an SBOM as a vulnerability verdict; SPDX describes inventory and provenance, scanners add advisories."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Rich model (packages, relationships, creators, checksums, assertions) with heavier schema than minimal SBOM formats."
      evidence_ids: ["ev-004"]
relationships:
  - target_id: "tech:syft"
    relation: "works_with"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "Syft generates SPDX SBOM documents (JSON/YAML/tag-value) from container images and filesystems for downstream tooling."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:trivy"
    relation: "works_with"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "Trivy consumes and emits SPDX SBOMs when scanning images and repositories for vulnerabilities."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:cosign"
    relation: "works_with"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "SPDX documents can be signed/attested alongside artifacts; provenance assertions complement signing workflows."
    status: "verified"
    evidence_ids: ["ev-004"]
  - target_id: "tech:osv-scanner"
    relation: "works_with"
    source_version_range: ">=3.0"
    target_version_range: null
    conditions: "OSV-Scanner can ingest SPDX SBOM inventories to match packages against the OSV advisory database."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: []
  trust_notes: "SBOMs disclose full dependency inventories; treat generated SPDX documents as sensitive artifacts, sign them when provenance matters, and verify generator output against the 3.0.1 schema."
evidence:
  - id: "ev-001"
    claim: "SPDX Specification 3.0.1 is published on GitHub (patch release supporting OMG/ISO submissions and fixing 3.0.0 issues)."
    source_url: "https://github.com/spdx/spdx-spec/releases/tag/3.0.1"
    source_tier: "tier1_official_primary"
    version_scope: "3.0.1"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "SPDX official specifications page describes the SPDX specification as an international open standard (ISO/IEC 5962:2021) with current and previous versions."
    source_url: "https://spdx.dev/use/specifications/"
    source_tier: "tier1_official_primary"
    version_scope: "3.0.1"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "The spdx-spec LICENSE provides the specification under the Community Specification License 1.0, with pre-existing portions under CC-BY-3.0 (raw LICENSE verified)."
    source_url: "https://github.com/spdx/spdx-spec/blob/develop/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "3.0.1"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Published SPDX Specification 3.0.1 HTML documents the model, serialization formats, and conformance rules for SBOM exchange."
    source_url: "https://spdx.github.io/spdx-spec/v3.0.1/"
    source_tier: "tier1_official_primary"
    version_scope: "3.0.1"
    observed_at: "2026-12-11"
unknowns:
  - "Adoption timeline for SPDX 3.x profiles (Lite/Core) across major SBOM generators should be rechecked per tool at integration time, as many still default to 2.x JSON."
spec:
  resource_subtype: "open_standard"
  format: "Specification documents (Markdown/HTML) defining JSON, YAML, XML, and tag-value serializations"
  intended_audience: "SBOM tool authors, supply-chain engineers, compliance teams, API designers"
  included_stack_ids: ["tech:cosign", "tech:trivy"]
  spec_version: "3.0.1"
  standard_body: "SPDX Project (Linux Foundation), ISO/IEC 5962:2021 for 2.x"
  last_major_update: "2024-12-17"
---

# SPDX Specification

## Overview
SPDX (System Package Data Exchange) is the open standard for software bills of materials and license information, published by the SPDX Project under the Linux Foundation and standardized as ISO/IEC 5962:2021 for the 2.x line. Version 3.0.1 models packages, files, snippets, relationships (`DESCRIBES`, `GENERATED_FROM`, `CONTAINS`), checksums, license conclusions, creators, and provenance assertions, serialized as JSON, YAML, XML, or the legacy tag-value format. It is the interchange format most SBOM generators (Syft), scanners (Trivy, OSV-Scanner), and compliance tools read and write.

## When to use
- Exchanging SBOMs with enterprise customers, government buyers, or auditors who require a standardized format.
- Building supply-chain pipelines that generate, sign, store, and scan SPDX documents between stages.
- Recording license provenance and external references (PURLs) for every package in a release.

## When to avoid
- Internal-only inventories where a minimal custom JSON suffices and schema conformance adds no value.
- Expecting vulnerability data inside the SBOM itself; pair SPDX inventory with OSV/scanner results.

## Installation and setup
The standard is a document set; pin the source at the verified release tag:

```bash
git clone --branch 3.0.1 --depth 1 https://github.com/spdx/spdx-spec.git
```

## Configuration and usage
A minimal SPDX 3.0 JSON document sketch (tag-value shown for readability):

```text
SPDXVersion: SPDX-3.0.1
DataLicense: CC0-1.0
SPDXID: SPDXRef-DOCUMENT
DocumentName: my-app-sbom
DocumentNamespace: https://example.com/sbom/my-app-2026
Creator: Tool: syft-1.57.2
Created: 2026-12-11T00:00:00Z
```

Generate a conforming SBOM from a container image and validate downstream:

```bash
syft my-app:latest -o spdx-json > my-app.spdx.json
```

## Limitations and trade-offs
- The 3.0 model is substantially richer than 2.x; tool support for 3.0 profiles is still maturing, so many pipelines emit 2.3 JSON.
- License text itself is referenced by expression/ID, not embedded; compliance still needs license-text repositories.
- Schema validation catches structure, not truth: a malformed-but-valid SBOM can still misdescribe an image.

## Security and trust
- SBOMs enumerate your full dependency tree — handle them as sensitive supply-chain artifacts and restrict access.
- Sign SPDX documents (for example with Cosign attestations) when provenance must survive pipeline handoffs.
- The specification text is Community-Spec-1.0 licensed content, not executable code; generators are the attack surface.

## Version notes
- `3.0.1` is the latest verified stable release as of 2026-12-11 (GitHub release Dec 2024; patch release for OMG/ISO submissions).
- 2.x (ISO/IEC 5962:2021) remains widely deployed in tooling defaults; check generator `--output` format flags when pinning pipelines.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `3.0.1` | GitHub release | 2026-12-11 |
| `ev-002` | International open standard (ISO/IEC 5962) | spdx.dev specifications | 2026-12-11 |
| `ev-003` | `Community-Spec-1.0` license terms | Repository LICENSE (raw) | 2026-12-11 |
| `ev-004` | Model and serialization formats | spdx.github.io v3.0.1 | 2026-12-11 |

**Unknowns:** Adoption timeline for SPDX 3.x profiles across major SBOM generators should be rechecked per tool at integration time, as many still default to 2.x JSON.
