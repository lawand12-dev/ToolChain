---
schema_version: "2.0.0"
id: "resource:in-toto"
record_revision: 2
kind: "engineering_resource"
name: "in-toto attestation framework"
aliases: ["in-toto", "in-toto framework"]
summary: "Supply-chain attestation framework defining how steps in a software delivery pipeline produce signed attestations linking materials to products."
primary_category: "engineering-resources"
subcategory: "open-standards-specs"
tags: ["open-standard", "security", "reference", "ci-cd"]
maintainer:
  name: "in-toto contributors"
  type: "community"
  url: "https://github.com/in-toto"
external_ids:
  github_repo: "in-toto/in-toto"
links:
  official_site: "https://in-toto.io/"
  documentation: "https://in-toto.io/docs/"
  repository: "https://github.com/in-toto/in-toto"
  changelog: "https://github.com/in-toto/in-toto/releases"
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Open specification/implementation project; exact licence expression was not pinned for this record."
  status: "unknown"
platforms: ["cross-platform"]
languages: ["Python"]
software_status:
  state: "active"
  note: "Attestation framework for software supply-chain integrity, used to record and verify who did what to which artifacts."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.1.0"
  tracked_majors:
    - major: '0'
      status: eol
      released_at: '2017-11-09'
    - major: '1'
      status: eol
      released_at: '2020-11-23'
      snapshot_path: "knowledge/versions/resource-in-toto/1.md"
      migration_url: "https://api.github.com/repos/in-toto/in-toto/releases?per_page=100&page=1"
    - major: '2'
      status: unknown
      released_at: '2023-05-10'
    - major: '3'
      status: current
      released_at: '2024-05-14'
fit:
  use_when:
    - {statement: "Your delivery pipeline must prove which materials went into an artifact and which authorized step produced it.", evidence_ids: ["ev-002"]}
    - {statement: "You verify artifact provenance at deployment time against signed layouts/attestations rather than trusting build logs.", evidence_ids: ["ev-001"]}
  avoid_when:
    - {statement: "You only need to sign a container image with no step-by-step material/product provenance; a narrower signing tool suffices.", evidence_ids: ["ev-002"]}
    - {statement: "Your pipeline cannot run trusted instrumentation around steps; attestations from untrusted steps prove little.", evidence_ids: ["ev-001"]}
  tradeoffs:
    - {statement: "Granular, verifiable chain of custody per pipeline step, traded against instrumentation and key/layout management overhead.", evidence_ids: ["ev-001", "ev-002"]}
relationships:
  - {target_id: "tech:python", relation: "works_with", conditions: "The reference in-toto implementation in the in-toto/in-toto repository is Python.", status: "verified", evidence_ids: ["ev-001"]}
  - {target_id: "tech:cosign", relation: "works_with", conditions: "Cosign can create and verify in-toto attestations for container images and software artifacts.", status: "verified", evidence_ids: ["ev-007"]}
  - {target_id: "tech:slsa", relation: "works_with", conditions: "in-toto attestations secure software supply chains and form part of the SLSA provenance model.", status: "verified", evidence_ids: ["ev-007"]}
security:
  execution_model: "static_reference"
  permissions_required: []
  trust_notes: "Attestations are only as trustworthy as step keys and layout owners; protect signing keys, pin authorized functionary keys, and verify before deployment."
evidence:
  - {id: "ev-001", claim: "The official in-toto/in-toto repository publishes the in-toto attestation framework implementation.", source_url: "https://github.com/in-toto/in-toto", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-002", claim: "The official in-toto website presents in-toto as a framework for securing software supply chains with attestations.", source_url: "https://in-toto.io/", source_tier: "tier1_official_primary", version_scope: "current", observed_at: "2026-12-11"}
  - {id: "ev-003", claim: "Official in-toto/in-toto release v3.1.0 is published upstream for the in-toto attestation framework.", source_url: "https://github.com/in-toto/in-toto/releases/tag/v3.1.0", source_tier: "tier1_official_primary", version_scope: "3.1.0", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official LICENSE file in in-toto/in-toto at HEAD states the project is licensed under the Apache License, Version 2.0.", source_url: "https://github.com/in-toto/in-toto/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-005", "claim": "Official pricing page states: Repository LICENSE file history shows the license updated to Apache 2.0, per official repo page. (accessed 2026-12-12).", "source_url": "https://github.com/in-toto/in-toto", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - id: "ev-006"
    claim: "Official in-toto/in-toto releases page lists the upstream releases of the in-toto attestation framework."
    source_url: "https://github.com/in-toto/in-toto/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official pyproject.toml in in-toto/in-toto at HEAD declares the in-toto Python project under the Apache-2.0 license."
    source_url: "https://github.com/in-toto/in-toto/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact licence expression for specification and implementation was not pinned for this record on 2026-12-11; confirm in the repository before redistributing spec text."
  - "Latest stable specification/framework version was not pinned for this record; declare the in-toto version your producers/verifiers implement."
spec:
  resource_subtype: "open_standard"
  format: "Attestation framework specification plus reference implementation (layouts, link attestations, verification)"
  intended_audience: "Supply-chain/platform security engineers, release engineers, CI/CD owners"
  standard_body: "in-toto community"
  spec_version: null
  last_major_update: null
---

# in-toto attestation framework
## Overview
in-toto is a framework for software supply-chain attestation. A delivery pipeline is described by a signed layout naming steps, authorized functionaries, and expected material/product links; each step then produces signed link attestations recording the hashes of inputs consumed and outputs produced. A verifier checks collected attestations against the layout before accepting a final product.

## When to use
- Your delivery pipeline must prove which materials went into an artifact and which authorized step produced it.
- You verify artifact provenance at deployment time against signed layouts/attestations rather than trusting build logs.

## When to avoid
- You only need to sign a container image with no step-by-step material/product provenance; a narrower signing tool suffices.
- Your pipeline cannot run trusted instrumentation around steps; attestations from untrusted steps prove little.

## Installation and setup
Nothing to install for the framework concept itself; use the reference implementation in your pipeline language, for example the Python implementation:

```bash
pip install in-toto
```

Confirm the current package name/commands in the repository README for your pinned version before wiring CI steps.

## Configuration and usage
Model the pipeline as a signed layout: name each step, its authorized key(s), and expected materials/products, then have each step emit a link attestation and verify all links against the layout before release:

```text
layout: fetch-source -> build -> test -> package
each step: signed link attestation (input hashes -> output hashes)
verify: layout signatures, functionary keys, material/product match
```

Pin layout owners and functionary keys per environment; rotating keys without layout updates breaks verification by design.

## Limitations and trade-offs
- Provenance, not correctness: in-toto proves who/what produced an artifact, not that the code is good or safe.
- Instrumenting every step and managing keys adds operational overhead to fast-moving pipelines.
- Verification must happen at consumption time; attestations collected but never checked provide no protection.

## Security and trust
- Protect step signing keys in isolated builders/HSM-backed stores where stakes justify it; never commit private keys.
- Treat layouts as policy: review signer changes like code changes, because a malicious layout blesses malicious links.
- Combine with vulnerability/secrets scanning; attestation complements, and does not replace, those checks.

## Version notes
- No numbered latest_stable spec version is recorded; pin the framework version your producers and verifiers share.
- Licence expression was not pinned in this record; verify against the repository LICENSE files.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Official in-toto implementation repository | github.com | 2026-12-11 |
| `ev-002` | Official in-toto website | in-toto.io | 2026-12-11 |

**Unknowns:** Exact licence expression for specification and implementation was not pinned for this record on 2026-12-11; confirm in the repository before redistributing spec text. Latest stable specification/framework version was not pinned for this record; declare the in-toto version your producers/verifiers implement.
