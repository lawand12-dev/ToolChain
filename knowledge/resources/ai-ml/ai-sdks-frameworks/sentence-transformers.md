---
schema_version: "2.0.0"
id: "tech:sentence-transformers"
record_revision: 3
kind: "library"
name: "sentence-transformers"
aliases: []
summary: "Embeddings and semantic search with transformer models for sentences and images."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: [open-source]
external_ids: {pypi_package: "sentence-transformers", github_repo: "huggingface/sentence-transformers"}
links:
  official_site: "https://www.SBERT.net"
  documentation: "https://www.sbert.net/docs/"
  repository: "https://github.com/huggingface/sentence-transformers"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "Apache-2.0", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "Apache-2.0 licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 6.3.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"6.3.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2019-07-25"},{"major":"1","status":"eol","released_at":"2021-03-18","snapshot_path":"knowledge/versions/tech-sentence-transformers/1.md","migration_url":"https://pypi.org/pypi/sentence-transformers/json"},{"major":"2","status":"unknown","released_at":"2021-06-24"},{"major":"3","status":"unknown","released_at":"2024-05-28"},{"major":"4","status":"unknown","released_at":"2025-03-26"},{"major":"5","status":"unknown","released_at":"2025-07-01"},{"major":"6","status":"current","released_at":"2026-08-18"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Embeddings and semantic search with transformer models for sentences and images."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:transformers
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:tokenizers
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:huggingface-hub
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:pytorch
    relation: requires
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:numpy
    relation: requires
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:scikit-learn
    relation: requires
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:scipy
    relation: requires
    status: verified
    evidence_ids: ["ev-012"]
  - target_id: tech:tqdm
    relation: requires
    status: verified
    evidence_ids: ["ev-013"]
  - target_id: tech:datasets
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-014"]
  - target_id: tech:accelerate
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-015"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official huggingface/sentence-transformers LICENSE file sets out the license terms for sentence-transformers.", source_url: "https://github.com/huggingface/sentence-transformers/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official huggingface/sentence-transformers repository contains the sentence-transformers source code and README documentation.", source_url: "https://github.com/huggingface/sentence-transformers", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official huggingface/sentence-transformers pyproject.toml describes the sentence-transformers package configuration.", source_url: "https://github.com/huggingface/sentence-transformers/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official huggingface/sentence-transformers releases page publishes the sentence-transformers release history, including the 6.x line."
    source_url: "https://github.com/huggingface/sentence-transformers/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official huggingface/sentence-transformers pyproject.toml defines the sentence-transformers package configuration."
    source_url: "https://github.com/huggingface/sentence-transformers/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official huggingface/sentence-transformers pyproject.toml lists transformers in its dependency declarations for sentence-transformers."
    source_url: "https://github.com/huggingface/sentence-transformers/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official huggingface/sentence-transformers pyproject.toml lists tokenizers in its dependency declarations for sentence-transformers."
    source_url: "https://github.com/huggingface/sentence-transformers/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official huggingface/sentence-transformers pyproject.toml lists huggingface-hub in its dependency declarations for sentence-transformers."
    source_url: "https://github.com/huggingface/sentence-transformers/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official huggingface/sentence-transformers pyproject.toml lists torch in its dependency declarations for sentence-transformers."
    source_url: "https://github.com/huggingface/sentence-transformers/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official huggingface/sentence-transformers pyproject.toml lists numpy in its dependency declarations for sentence-transformers."
    source_url: "https://github.com/huggingface/sentence-transformers/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official huggingface/sentence-transformers pyproject.toml lists scikit-learn in its dependency declarations for sentence-transformers."
    source_url: "https://github.com/huggingface/sentence-transformers/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official huggingface/sentence-transformers pyproject.toml lists scipy in its dependency declarations for sentence-transformers."
    source_url: "https://github.com/huggingface/sentence-transformers/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official huggingface/sentence-transformers pyproject.toml lists tqdm in its dependency declarations for sentence-transformers."
    source_url: "https://github.com/huggingface/sentence-transformers/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official huggingface/sentence-transformers pyproject.toml lists datasets in its dependency declarations for sentence-transformers."
    source_url: "https://github.com/huggingface/sentence-transformers/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official huggingface/sentence-transformers pyproject.toml lists accelerate in its dependency declarations for sentence-transformers."
    source_url: "https://github.com/huggingface/sentence-transformers/blob/HEAD/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official huggingface/sentence-transformers releases page lists versioned sentence-transformers releases across its release history."
    source_url: "https://github.com/huggingface/sentence-transformers/releases"
    source_tier: "tier1_official_primary"
    version_scope: "6.x"
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "sentence-transformers"
  install_command: "pip install sentence-transformers"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: huggingface
  type: company
  url: https://github.com/huggingface
---

# sentence-transformers

## Overview
Embeddings and semantic search with transformer models for sentences and images.

## When to use
- You are working on a pypi project and need: Embeddings and semantic search with transformer models for sentences and images.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install sentence-transformers
```

## Configuration and usage
See the upstream documentation at https://www.SBERT.net; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 6.3.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists sentence-transformers version 6.3.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/sentence-transformers/json | 2026-12-12 |
| `ev-002` | Demand evidence: 22,548,617 PyPI downloads last month (pypistats.org). | pypistats.org/packages/sentence-transformers | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
