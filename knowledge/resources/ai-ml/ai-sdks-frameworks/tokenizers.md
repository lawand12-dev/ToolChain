---
schema_version: "2.0.0"
id: "tech:tokenizers"
record_revision: 3
kind: "library"
name: "tokenizers"
aliases: []
summary: "Tokenizers Provides an implementation of today's most used tokenizers, with a focus on performance and versatility."
primary_category: "ai-ml"
subcategory: "ai-sdks-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "tokenizers", github_repo: "huggingface/tokenizers"}
links:
  official_site: null
  documentation: https://huggingface.co/docs/tokenizers
  repository: "https://github.com/huggingface/tokenizers"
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
  note: "Listed on the PyPI registry at version 0.23.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.23.3", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2019-11-01"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Tokenizers Provides an implementation of today's most used tokenizers, with a focus on performance and versatility."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:huggingface-hub
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:transformers"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Transformers pipelines use tokenizers to encode text into model inputs."
    status: "verified"
    evidence_ids: ["ev-005"]
  - target_id: "tech:nltk"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "tokenizers implements fast machine-learning tokenizers such as BPE while NLTK tokenizes text for classical NLP workflows."
    status: "conditional"
    evidence_ids: ["ev-004"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official huggingface/tokenizers LICENSE file states Apache License Version 2.0 terms for tokenizers.", source_url: "https://raw.githubusercontent.com/huggingface/tokenizers/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official huggingface/tokenizers release v0.23.3 confirms tokenizers version 0.23.3.", source_url: "https://github.com/huggingface/tokenizers/releases/tag/v0.23.3", source_tier: "tier1_official_primary", version_scope: "0.23.3", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official huggingface/tokenizers repository presents tokenizers: fast tokenizers for machine-learning models.", source_url: "https://github.com/huggingface/tokenizers", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official tokenizers documentation describes fast tokenizers for machine-learning models."
    source_url: "https://huggingface.co/docs/tokenizers"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official huggingface/tokenizers repository is the canonical source repository for tokenizers."
    source_url: "https://github.com/huggingface/tokenizers"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Hugging Face tokenizers documentation describes using tokenizers with models hosted on the Hugging Face Hub."
    source_url: "https://huggingface.co/docs/tokenizers"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "tokenizers"
  install_command: "pip install tokenizers"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: huggingface
  type: company
  url: https://github.com/huggingface
---

# tokenizers

## Overview
Tokenizers Provides an implementation of today's most used tokenizers, with a focus on performance and versatility.

## When to use
- You are working on a pypi project and need: Tokenizers Provides an implementation of today's most used tokenizers, with a focus on performance and versatility.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install tokenizers
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.23.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists tokenizers version 0.23.3 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/tokenizers/json | 2026-12-12 |
| `ev-002` | Demand evidence: 241,429,447 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/tokenizers | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
