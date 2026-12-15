---
schema_version: "2.0.0"
id: "tech:markdown"
record_revision: 5
kind: "library"
name: "Markdown"
aliases: []
summary: "Python implementation of John Gruber's Markdown."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "markdown", github_repo: "Python-Markdown/markdown"}
links:
  official_site: "https://Python-Markdown.github.io/"
  documentation: "https://github.com/Python-Markdown/markdown/blob/HEAD/README.md"
  repository: "https://github.com/Python-Markdown/markdown"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD-3-Clause", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD-3-Clause licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.11.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.11.4","lts":null,"tracked_majors":[{"major":"1","status":"eol","released_at":"2008-02-18"},{"major":"2","status":"unknown","released_at":"2009-04-07"},{"major":"3","status":"current","released_at":"2018-09-22"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Python implementation of John Gruber's Markdown."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {target_id: "tech:markdown-it", relation: "alternative_to", status: "conditional", conditions: "Markdown is the Python implementation of John Gruber's Markdown, while Markdown-it is a modern pluggable Markdown parser in JavaScript.", evidence_ids: ["ev-001"]}
  - target_id: tech:coverage
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pygments
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official Python-Markdown/markdown LICENSE.md file states BSD 3-Clause license terms.", source_url: "https://raw.githubusercontent.com/Python-Markdown/markdown/HEAD/LICENSE.md", source_tier: "tier1_official_primary", version_scope: "3.11.4", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official Python-Markdown/markdown repository contains the Markdown source code.", source_url: "https://github.com/Python-Markdown/markdown", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official Python-Markdown/markdown release 3.11.4 confirms version 3.11.4.", source_url: "https://github.com/Python-Markdown/markdown/releases/tag/3.11.4", source_tier: "tier1_official_primary", version_scope: "3.11.4", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official Python-Markdown/markdown releases page publishes the release history for tracked majors."
    source_url: "https://github.com/Python-Markdown/markdown/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Python-Markdown/markdown pyproject.toml at tag 3.11.4 lists coverage under the testing extra."
    source_url: "https://raw.githubusercontent.com/Python-Markdown/markdown/3.11.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.11.4"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official Python-Markdown/markdown pyproject.toml at tag 3.11.4 lists pyyaml under the testing extra."
    source_url: "https://raw.githubusercontent.com/Python-Markdown/markdown/3.11.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.11.4"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Python-Markdown/markdown pyproject.toml at tag 3.11.4 lists pygments==2.21.0 under the docs extra."
    source_url: "https://raw.githubusercontent.com/Python-Markdown/markdown/3.11.4/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.11.4"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Python-Markdown/markdown releases page publishes the release history for tracked majors."
    source_url: "https://github.com/Python-Markdown/markdown/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "markdown"
  install_command: "pip install markdown"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Isaac Muse
  type: unknown
---

# Markdown

## Overview
Python implementation of John Gruber's Markdown.

## When to use
- You are working on a pypi project and need: Python implementation of John Gruber's Markdown.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install markdown
```

## Configuration and usage
See the upstream documentation at https://Python-Markdown.github.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.11.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists markdown version 3.11.4 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/markdown/json | 2026-12-12 |
| `ev-002` | Demand evidence: 126,363,824 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/markdown | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
