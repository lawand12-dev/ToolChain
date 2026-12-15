---
schema_version: "2.0.0"
id: "tech:slsa"
record_revision: 2
kind: "engineering_resource"
name: "SLSA"
aliases: ["supply-chain-levels-for-software-artifacts"]
summary: "SLSA (Supply-chain Levels for Software Artifacts) is an OpenSSF security framework defining build levels and provenance requirements to prevent tampering with software artifacts."
primary_category: "quality-security"
subcategory: "supply-chain-security"
tags: ["open-standard", "security", "ci-cd", "reference"]
maintainer:
  name: "OpenSSF SLSA Community"
  type: "foundation"
  url: "https://slsa.dev"
links:
  official_site: "https://slsa.dev"
  documentation: "https://slsa.dev/spec/latest/"
  repository: "https://github.com/slsa-framework/slsa"
  changelog: null
  pricing: null
  security_advisories: null
license:
  spdx: Community-Spec-1.0
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "free"
  summary: "Open specification; costs depend on the tooling/vendors used to generate and verify provenance."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: []
software_status:
  state: "active"
  replaced_by: null
  note: "Defines tracks (notably the Build track, levels 0-3) and provenance requirements rather than an installable binary."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "unversioned"
  latest_stable: null
  lts: null
  tracked_majors: [{"major": "1", "status": "current", "released_at": null}]
fit:
  use_when:
    - statement: "A release organisation wants a levelled model for build integrity and provenance attestations attached to release artifacts."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need a drop-in scanner binary; SLSA must be implemented through builders/generators in your CI."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Vendor-neutral levels and provenance vocabulary, balanced against per-CI builder integration work to actually reach higher levels."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:cosign"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "SLSA provenance attestations are commonly signed and verified with Sigstore/Cosign tooling."
    status: "conditional"
    evidence_ids: ["ev-002"]
  - target_id: "tech:sigstore"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "SLSA provenance and Sigstore signing are combined in supply-chain hardening pipelines."
    status: "conditional"
    evidence_ids: ["ev-005"]
  - target_id: "tech:openssf-scorecard"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Scorecard checks repository security practices that complement SLSA build provenance."
    status: "conditional"
    evidence_ids: ["ev-006"]
security:
  execution_model: "static_reference"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["ci_build_provenance"]
  trust_notes: "SLSA is a specification: trust depends on the builder generating provenance and the verifier checking it."
evidence:
  - id: "ev-001"
    claim: "SLSA is an OpenSSF framework whose specification is published at slsa.dev."
    source_url: "https://slsa.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official specification defines SLSA tracks, levels, and provenance requirements for build integrity."
    source_url: "https://slsa.dev/spec/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-11"
  - id: ev-003
    claim: "Official pricing page states: Official site describes SLSA as a security framework/checklist of standards and controls, part of the Open Source Security Foundation, with public documentation; no price stated. (accessed 2026-12-12)."
    source_url: https://slsa.dev/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-12'
  - id: "ev-004"
    claim: "Official SLSA specification v1.2 is published at slsa.dev/spec/v1.2/."
    source_url: "https://slsa.dev/spec/v1.2/"
    source_tier: "tier1_official_primary"
    version_scope: "1.2"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Sigstore documentation covers signing and verifying software artifacts."
    source_url: "https://docs.sigstore.dev/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official OpenSSF Scorecard repository documents automated supply-chain security checks for repositories."
    source_url: "https://github.com/ossf/scorecard"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact normative SLSA specification version adopted by your tooling was not pinned in this entry; pin the spec version in provenance expectations."
  - "License terms for SLSA specification text/repositories were not pinned in this entry; verify before redistributing spec content."
spec:
  resource_subtype: "open_standard"
  format: "web_specification"
  intended_audience: "release engineers and platform/security teams"
  spec_version: null
  standard_body: "OpenSSF SLSA contributors"
  last_major_update: null
---

# SLSA

## Overview
SLSA (Supply-chain Levels for Software Artifacts) is an OpenSSF security framework that defines incremental levels (for the Build track, levels 0–3) covering build provenance, isolation, and tamper resistance. It is a specification adopted through CI builders and generators, not an installable scanner.

## When to use
- Release pipelines adopting provenance attestations (for example via hosted builders or Cosign verify-attestation).
- Platform teams setting a target SLSA build level for first-party artifacts and suppliers.

## When to avoid
- Expecting a single CLI to install; SLSA requires builder/generator integration in CI.
- Teams without control over their build platform seeking instant compliance.

## Installation and setup
There is nothing to install: SLSA is adopted by generating provenance in CI and verifying it before deployment. A typical verification step uses Cosign:

```bash
# Verify SLSA provenance before deploy (identity pattern is policy-specific):
cosign verify-attestation --type slsaprovenance \
  --certificate-identity-regexp 'https://github.com/example-org/.*' \
  ghcr.io/example/app@sha256:<digest>
```

## Configuration and usage
Adoption pattern: (1) build on an isolated/hosted builder, (2) emit signed provenance describing materials and invocation, (3) verify level + provenance at admission/deploy time.

```
# Conceptual CI flow (builder-specific commands vary):
build artifact -> generate provenance -> sign attestation -> store OCI attestation
verify-attestation -> check builder identity + level -> admit or reject deploy
```

```bash
cosign verify-attestation --type slsaprovenance <artifact>@sha256:<digest>
```

## Limitations and trade-offs
- Reached level depends on the actual builder's isolation and provenance guarantees, not on the artifact alone.
- Different tracks (build vs source) and versions can confuse procurement checklists; cite track and level explicitly.

## Security and trust
- Provenance is only as trustworthy as the builder identity and signing flow that produced it; verify both.
- Verify by digest and expected builder identity; a self-asserted level in metadata is not evidence.

## Version notes
- Spec versions are released as dated documents on slsa.dev and are not pinned here; record the spec version your policy targets.
- Latest stable version is not pinned in this entry (`latest_stable: null`); verify the current release on the official releases/documentation page before pinning in CI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | SLSA is an OpenSSF framework whose specification is published at slsa.dev. | https://slsa.dev/ | 2026-12-11 |
| `ev-002` | Official specification defines SLSA tracks, levels, and provenance requirements for build integrity. | https://slsa.dev/spec/latest/ | 2026-12-11 |

**Unknowns:** Exact normative SLSA specification version adopted by your tooling was not pinned in this entry; pin the spec version in provenance expectations. License terms for SLSA specification text/repositories were not pinned in this entry; verify before redistributing spec content.
