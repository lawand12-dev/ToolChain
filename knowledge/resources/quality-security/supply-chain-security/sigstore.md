---
schema_version: "2.0.0"
id: "tech:sigstore"
record_revision: 2
kind: "developer_tool"
name: "Sigstore"
aliases: ["cosign-signing"]
summary: "Open-source signing ecosystem (Fulcio CA, Rekor transparency log, and Cosign CLI) for keyless signing and verification of containers, blobs, and attestations."
primary_category: "quality-security"
subcategory: "supply-chain-security"
tags: ["open-source", "security", "ci-cd", "cli-first", "containers", "local-first"]
maintainer:
  name: "Sigstore Contributors (OpenSSF)"
  type: "foundation"
  url: "https://www.sigstore.dev"
external_ids:
  github_repo: "sigstore/cosign"
links:
  official_site: "https://www.sigstore.dev"
  documentation: "https://docs.sigstore.dev/cosign/overview/"
  repository: "https://github.com/sigstore/sigstore"
  changelog: null
  pricing: null
  security_advisories: "https://github.com/sigstore/sigstore/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source project under the OpenSSF."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Keyless flow uses OIDC identity to get short-lived Fulcio certificates; signatures are recorded in the Rekor transparency log."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.1.6"
  lts: null
  tracked_majors:
    - major: '1'
      status: current
      released_at: "2021-10-11"
fit:
  use_when:
    - statement: "A release pipeline needs keyless signing of container images or blobs with transparent-log verification in CI/CD admission checks."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You require fully offline signing with your own keys/HSM and no transparency-log dependency, or you cannot use OIDC identity."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "No long-lived signing keys to manage and public verifiability, at the cost of OIDC/network dependencies and identity-policy design."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:cosign"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Cosign is the primary CLI for signing and verifying with Sigstore."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The Sigstore policy-controller admission plugin enforces image signature verification in Kubernetes clusters."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:github-actions"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "The official Sigstore CI quickstart signs artifacts keylessly inside GitHub Actions workflows."
    status: "verified"
    evidence_ids: ["ev-006"]
security:
  execution_model: "mixed"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["outbound_network", "oidc_identity"]
  trust_notes: "Keyless signing trusts the OIDC issuer and Fulcio/Rekor public-good instances by default; pin expected identities in verification policies."
evidence:
  - id: "ev-001"
    claim: "Cosign, the Sigstore CLI, is released on GitHub under the Apache-2.0 license."
    source_url: "https://github.com/sigstore/cosign/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Sigstore documentation explains signing artifacts with Cosign and recording signatures in a transparency log."
    source_url: "https://docs.sigstore.dev/cosign/overview/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Official cosign release tag v3.1.6 confirms the CLI latest stable version 3.1.6 (released 2026-11-25)."
    source_url: https://github.com/sigstore/cosign/releases/tag/v3.1.6
    source_tier: tier1_official_primary
    version_scope: "3.1.6"
    observed_at: '2026-12-15'
  - id: ev-004
    claim: "Official sigstore/sigstore releases list the shared library's version history; latest stable v1.11.4 released 2026-11-22."
    source_url: https://github.com/sigstore/sigstore/releases
    source_tier: tier1_official_primary
    version_scope: "1.11.4"
    observed_at: "2026-12-15"
  - id: ev-005
    claim: "Official Sigstore policy-controller documentation describes a Kubernetes admission controller that verifies image signatures against a ClusterImagePolicy."
    source_url: https://docs.sigstore.dev/policy-controller/overview/
    source_tier: tier1_official_primary
    version_scope: "current"
    observed_at: "2026-12-15"
  - id: ev-006
    claim: "Official Sigstore CI quickstart integrates keyless signing with GitHub Actions using the gh-action-sigstore-python action."
    source_url: https://docs.sigstore.dev/quickstart/quickstart-ci/
    source_tier: tier1_official_primary
    version_scope: "current"
    observed_at: "2026-12-15"
unknowns:
  - "Exact latest stable Cosign/Sigstore release was not pinned in this entry; check official releases before pinning in CI."
  - "Whether your registry supports Cosign signature/attestation storage needs per-registry verification."
spec:
  interface: "cli"
  install_methods: ["homebrew", "binary_release", "go_install"]
  primary_workflows: ["keyless_signing", "signature_verification", "attestation_signing", "transparency_log_lookup"]
  config_files: []
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: false
---

# Sigstore

## Overview
Sigstore is an OpenSSF project for software signing: Fulcio issues short-lived certificates bound to an OIDC identity, Rekor records signatures in a tamper-evident transparency log, and Cosign is the main CLI for signing/verifying containers, blobs, and attestations without managing long-lived keys.

## When to use
- CI/CD pipelines signing container images or release blobs keylessly and verifying them at deploy/admission time.
- Producing signed SLSA provenance/attestations attached to OCI artifacts.

## When to avoid
- Fully air-gapped signing flows with no OIDC provider or transparency-log access.
- Environments that require traditional long-lived GPG/PGP key custody policies.

## Installation and setup
Install Cosign (the Sigstore CLI) for your platform:

```bash
brew install cosign
cosign version
# Alternatives: official binary releases or go install
```

## Configuration and usage
Sign by digest (never by mutable tag) and verify with an identity policy:

```
cosign sign --yes ghcr.io/example/app@sha256:<digest>
cosign verify --certificate-identity-regexp 'https://github.com/example/app/.*' \
  ghcr.io/example/app@sha256:<digest>
```

```bash
cosign verify ghcr.io/example/app@sha256:<digest>
```

## Limitations and trade-offs
- Keyless verification policy (issuer + identity) becomes part of your trusted computing base; design it carefully.
- Some registries/flows need stored signatures or bundles; confirm OCI support for your registry.

## Security and trust
- Public-good Fulcio/Rekor are shared infrastructure; regulated environments often run private instances or pin trust roots.
- Always verify by immutable digest and expected certificate identity, never by tag alone.

## Version notes
- Not pinned here; Cosign releases frequently, so pin a version in CI and re-verify trust expectations on upgrade.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Cosign, the Sigstore CLI, is released on GitHub under the Apache-2.0 license. | https://github.com/sigstore/cosign/blob/main/LICENSE | 2026-12-11 |
| `ev-002` | Official Sigstore documentation explains signing artifacts with Cosign and recording signatures in a transparency log. | https://docs.sigstore.dev/cosign/overview/ | 2026-12-11 |

**Unknowns:** Exact latest stable Cosign/Sigstore release was not pinned in this entry; check official releases before pinning in CI. Whether your registry supports Cosign signature/attestation storage needs per-registry verification.
