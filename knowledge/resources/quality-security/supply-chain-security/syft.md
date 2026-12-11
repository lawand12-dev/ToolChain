---
schema_version: "2.0.0"
id: "tech:syft"
record_revision: 1
kind: "developer_tool"
name: "Syft"
aliases: ["Anchore Syft", "syft SBOM generator"]
summary: "Apache-2.0 CLI tool and Go library by Anchore that generates a Software Bill of Materials (SBOM) from container images, filesystems, and archives across dozens of packaging ecosystems."
primary_category: "quality-security"
subcategory: "supply-chain-security"
tags: ["open-source", "security", "vulnerability-scanning", "containers", "cli-first", "go"]
maintainer:
  name: "Anchore"
  type: "company"
  url: "https://anchore.com"
external_ids:
  github_repo: "anchore/syft"
  context7_id: "/anchore/syft"
links:
  official_site: null
  documentation: "https://github.com/anchore/syft/wiki"
  repository: "https://github.com/anchore/syft"
  changelog: "https://github.com/anchore/syft/releases"
  security_advisories: "https://github.com/anchore/syft/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source tool and library; commercial Anchore offerings are separate."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained; v1.57.2 verified on 2026-12-11 via GitHub releases."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "1.57.2"
  lts: null
  tracked_majors:
    - major: "1"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need an SBOM for a container image, filesystem tree, or archive in SPDX/CycloneDX destined for scanners, registries, or auditors."
      evidence_ids: ["ev-002"]
    - statement: "You want vulnerability scanning fed by a generated inventory (the Syft + Grype pairing) across many packaging ecosystems."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need signing/provenance of the SBOM artifact itself; pair Syft output with Cosign attestations."
      evidence_ids: ["ev-003"]
    - statement: "You need runtime application inventory from a live process; Syft catalogs static files and images."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Best-in-class cataloger coverage and format breadth, traded against unscanned-binary edge cases needing custom catalogers."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:cosign"
    relation: "works_with"
    source_version_range: ">=1.57"
    target_version_range: null
    conditions: "Syft emits the SBOM as an OCI-attached attestation that Cosign-signed supply chains verify alongside images."
    status: "verified"
    evidence_ids: ["ev-003"]
  - target_id: "tech:trivy"
    relation: "alternative_to"
    source_version_range: ">=1.57"
    target_version_range: null
    conditions: "Both inventory and scan artifacts; Trivy couples SBOM generation with its own vulnerability DB, Syft specializes in generation feeding external scanners."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:osv-scanner"
    relation: "works_with"
    source_version_range: ">=1.57"
    target_version_range: null
    conditions: "Syft SPDX/CycloneDX output is ingestible by OSV-Scanner for ecosystem advisory matching."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:snyk-cli"
    relation: "alternative_to"
    source_version_range: ">=1.57"
    target_version_range: null
    conditions: "Both surface dependency risk; Snyk CLI is a hosted-platform scanner client, Syft is the self-contained SBOM generator."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_read", "outbound_network"]
  trust_notes: "SBOM output enumerates your full dependency tree — restrict artifact access, sign SBOMs in provenance pipelines, and pin the syft binary version so catalogers stay reproducible."
evidence:
  - id: "ev-001"
    claim: "Syft v1.57.2 is published on GitHub by Anchore under the Apache-2.0 license."
    source_url: "https://github.com/anchore/syft/releases/tag/v1.57.2"
    source_tier: "tier1_official_primary"
    version_scope: "1.57.2"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Repository describes Syft as a CLI tool and Go library for generating an SBOM from container images and filesystems, exceptional for vulnerability detection with a scanner like Grype."
    source_url: "https://github.com/anchore/syft"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Wiki documents installation, supported sources, output formats (SPDX/CycloneDX), cataloger selection, and SBOM attestation with keyless signing support."
    source_url: "https://github.com/anchore/syft/wiki"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "GitHub releases page for anchore/syft lists the versioned release stream including v1.57.2."
    source_url: "https://github.com/anchore/syft/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-11"
unknowns:
  - "Cataloger coverage for statically linked or stripped binaries in a specific image should be verified with --catalogers selection and spot-checked package counts before trusting an SBOM for compliance."
spec:
  interface: "cli"
  install_methods: ["binary_release", "homebrew", "docker", "apt", "go_install"]
  primary_workflows: ["sbom_generation", "container_image_inventory", "filesystem_package_cataloging", "sbom_attestation"]
  config_files: ["~/.syft.yaml", "syft command-line flags"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Syft

## Overview
Syft is Anchore's Apache-2.0 CLI tool and Go library for generating a Software Bill of Materials from container images, filesystems, and archives. Its catalogers fingerprint packages across dozens of ecosystems — apk, dpkg, RPM, Go, Python, Java, JavaScript, Ruby, Rust, PHP, .NET, and more — and emit SPDX JSON/XML/tag-value, CycloneDX, or tabular outputs identifying each package by name, version, PURL, and licenses. Anchore pairs it with the Grype scanner ("exceptional for vulnerability detection when used with a scanner like Grype"), and it supports attaching SBOMs to images as signed attestations.

## When to use
- Producing SBOMs for images/filesystems destined for registries, customer compliance requests, or scanner ingestion.
- Feeding vulnerability scanners (Grype, Trivy, OSV-Scanner) with a complete, reproducible package inventory.
- CI steps that attest provenance: generate SBOM, attach/sign it, store it with the release.

## When to avoid
- Expecting signed provenance from generation alone; sign/attest the output with Cosign-class tooling.
- Live-process runtime inventory; Syft catalogs static artifacts.

## Installation and setup
Install the pinned release with Anchore's installer (or your OS package manager):

```bash
curl -sSfL https://raw.githubusercontent.com/anchore/syft/main/install.sh | sh -s -- -b /usr/local/bin v1.57.2
syft --version
```

## Configuration and usage
Generate SPDX and CycloneDX SBOMs from an image and a directory tree:

```bash
syft packages my-app:latest -o spdx-json > my-app.spdx.json
syft . -o cyclonedx-json > project.cdx.json
syft my-app:latest --catalogers all --scope all-layers -o table
```

Attach the SBOM to the image as an attestation (experimental keyless flow documented in the wiki):

```bash
syft my-app:latest -o spdx-json --attest my-app:latest
```

## Limitations and trade-offs
- Hand-assembled or stripped binaries may need custom catalogers or relationships to be inventoried correctly.
- SBOMs describe what was cataloged, not what is safe; advisories come from downstream scanners.
- Cataloger selection materially changes output, so pin flags alongside the binary version for reproducibility.

## Security and trust
- Treat SBOM documents as sensitive: they disclose your exact dependency versions to anyone with the file.
- In provenance pipelines, sign SBOMs (Cosign keyless or keyed) and verify attestations at admission time.
- Pin `syft` versions in CI; cataloger changes between releases alter generated inventories.

## Version notes
- `v1.57.2` is the latest verified stable release as of 2026-12-11 (GitHub `releases/latest`, Apache-2.0).
- Output formats are stable across 1.x, but cataloger coverage grows per release — regenerate SBOMs on upgrade rather than diffing blindly.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v1.57.2` and `Apache-2.0` license | GitHub release | 2026-12-11 |
| `ev-002` | SBOM generation purpose and scanner pairing | GitHub repository | 2026-12-11 |
| `ev-003` | Formats, catalogers, attestation support | Syft wiki | 2026-12-11 |
| `ev-004` | Release stream | GitHub releases | 2026-12-11 |

**Unknowns:** Cataloger coverage for statically linked or stripped binaries in a specific image should be verified with `--catalogers` selection and spot-checked package counts before trusting an SBOM for compliance.
