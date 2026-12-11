---
schema_version: "2.0.0"
id: "tech:cosign"
record_revision: 1
kind: "developer_tool"
name: "cosign"
aliases: ["sigstore-cosign"]
summary: "Sigstore CLI for signing and verifying container images and artifacts with keyless OIDC identity, transparency logs, and SBOM attestations."
primary_category: "quality-security"
subcategory: "supply-chain-security"
tags: ["open-source", "security", "containers", "vulnerability-scanning", "cli-first"]
maintainer:
  name: "Sigstore project (Linux Foundation)"
  type: "foundation"
  url: "https://www.sigstore.dev"
external_ids:
  purl: "pkg:golang/github.com/sigstore/cosign/v3"
  github_repo: "sigstore/cosign"
  context7_id: "/sigstore/cosign"
links:
  official_site: "https://www.sigstore.dev"
  documentation: "https://docs.sigstore.dev/"
  repository: "https://github.com/sigstore/cosign"
  changelog: "https://github.com/sigstore/cosign/releases"
  security_advisories: "https://github.com/sigstore/cosign/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source CLI; Sigstore public-good instances (Fulcio/Rekor) are free to use within fair-use limits."
  status: "verified"
  evidence_ids: ["ev-001"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained Sigstore CLI on the v3 line; v3.1.6 verified on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "3.1.6"
  lts: null
  tracked_majors:
    - major: "3"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You need to sign CI-built container images or release artifacts and verify them at deploy time by digest and identity."
      evidence_ids: ["ev-002"]
    - statement: "You want keyless signing bound to an OIDC workload identity with a public Rekor transparency-log entry."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You cannot use Fulcio/Rekor public-good infrastructure or OIDC issuers and must run a private Sigstore stack."
      evidence_ids: ["ev-002"]
    - statement: "You only need vulnerability scanning of lockfiles/images (use OSV-Scanner or Trivy instead)."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Keyless identity-bound signatures with auditability, traded against OIDC/Fulcio/Rekor dependencies and digest-pinning discipline."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:osv-scanner"
    relation: "alternative_to"
    source_version_range: ">=3.1"
    target_version_range: ">=2.0"
    conditions: "OSV-Scanner finds known vulnerabilities; cosign proves artifact provenance and integrity. They compose in one pipeline."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: ">=3.1"
    target_version_range: null
    conditions: "GitHub Actions OIDC tokens are the common Fulcio identity for keyless cosign signing in CI."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: ">=3.1"
    target_version_range: null
    conditions: "cosign signs/verifies OCI container images by digest in registries Docker/Buildx push to."
    status: "verified"
    evidence_ids: ["ev-002"]
security:
  execution_model: "local_code"
  osv_ecosystem: "Go"
  openssf_scorecard: null
  permissions_required: ["registry_push_pull", "oidc_identity_token", "outbound_network"]
  trust_notes: "Verify by immutable digest with explicit certificate identity/issuer policies; a signature on a mutable tag is not a deployment guarantee."
evidence:
  - id: "ev-001"
    claim: "cosign v3.1.6 is released on GitHub under the Apache-2.0 License."
    source_url: "https://github.com/sigstore/cosign/releases/tag/v3.1.6"
    source_tier: "tier1_official_primary"
    version_scope: "3.1.6"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Sigstore/cosign documentation covers keyless signing, transparency-log verification, attestations, and policy checks."
    source_url: "https://docs.sigstore.dev/"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for cosign lists versioned releases and changes."
    source_url: "https://github.com/sigstore/cosign/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for cosign describes the product, its features, and intended use."
    source_url: "https://www.sigstore.dev"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
unknowns:
  - "Private Sigstore installation (Fulcio/Rekor) requirements and public-good fair-use limits should be checked in current Sigstore docs."
spec:
  interface: "cli"
  install_methods: ["binary_release", "homebrew", "docker", "go_install"]
  primary_workflows: ["container_signing", "keyless_verification", "attestation_generation", "sbom_signing"]
  config_files: []
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# cosign

## Overview
cosign is the Sigstore CLI for supply-chain signing. In CI it signs container images and artifacts keylessly: Fulcio issues a short-lived certificate bound to your OIDC workload identity (for example a GitHub Actions job), and Rekor records the signature in a transparency log. Deploy-time verification checks the digest, certificate identity, issuer, and log entry before admission.

## When to use
- Signing release images pushed from CI and verifying them in Kubernetes admission or promotion gates.
- Attaching SBOM/provenance attestations (SLSA provenance, CycloneDX) to artifacts.
- Replacing long-lived signing keys with workload-identity-bound certificates.

## When to avoid
- Pure vulnerability scanning (use OSV-Scanner/Trivy alongside, not instead).
- Air-gapped environments without a private Fulcio/Rekor deployment plan.

## Installation and setup

```bash
curl -fsSLO https://github.com/sigstore/cosign/releases/download/v3.1.6/cosign-linux-amd64
sudo install cosign-linux-amd64 /usr/local/bin/cosign
cosign version
```

## Configuration and usage

```bash
# Keyless sign by digest (OIDC identity from CI, logged to Rekor)
cosign sign --yes ghcr.io/example/app@sha256:<digest>

# Verify with the expected workload identity policy
cosign verify \
  --certificate-identity "https://github.com/example/app/.github/workflows/release.yml@refs/tags/v1.0.0" \
  --certificate-oidc-issuer "https://token.actions.githubusercontent.com" \
  ghcr.io/example/app@sha256:<digest>
```

Always reference and verify images by digest, never by mutable tag.

## Limitations and trade-offs
- Keyless flow depends on OIDC issuer + Fulcio + Rekor availability (public-good or private).
- Verification policy (identity/issuer allow-lists) is your responsibility to author and enforce.
- Signature/attestation coverage does not imply the software is vulnerability-free.

## Security and trust
- Store no long-lived signing keys for keyless flows; scope OIDC permissions to the release workflow only.
- Verify in the deployment path (admission controller/promotion job), not only at build time.
- Pin the cosign binary version in CI and verify release checksums.

## Version notes
- `v3.1.6` is the latest verified stable release as of 2026-12-11.
- The v3 line is the current major; review its migration guide when upgrading pipelines from v2.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v3.1.6`, Apache-2.0 license | GitHub releases | 2026-12-11 |
| `ev-002` | Keyless signing, Rekor, attestations, verification | docs.sigstore.dev | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |

**Unknowns:** Private Sigstore deployment requirements should be checked in current docs.
