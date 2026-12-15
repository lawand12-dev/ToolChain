---
schema_version: "2.0.0"
id: "tech:markupsafe"
record_revision: 3
kind: "library"
name: "MarkupSafe"
aliases: []
summary: "Safely add untrusted strings to HTML/XML markup."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "markupsafe", github_repo: "pallets/markupsafe"}
links:
  official_site: "https://markupsafe.palletsprojects.com/"
  documentation: "https://markupsafe.palletsprojects.com/en/stable/"
  repository: "https://github.com/pallets/markupsafe"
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
  note: "Listed on the PyPI registry at version 3.0.4 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.0.4","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2010-06-22"},{"major":"1","status":"eol","released_at":"2017-03-07","snapshot_path":"knowledge/versions/tech-markupsafe/1.md","migration_url":"https://pypi.org/pypi/markupsafe/json"},{"major":"2","status":"unknown","released_at":"2021-05-11"},{"major":"3","status":"current","released_at":"2024-10-07"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Safely add untrusted strings to HTML/XML markup."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:jinja2
    relation: works_with
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: "tech:python"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "MarkupSafe is a Python library, so it requires Python."
    status: "verified"
    evidence_ids: ["ev-008"]
  - target_id: "tech:flask"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Flask rendering relies on MarkupSafe escaping for generated HTML output."
    status: "conditional"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official pallets/markupsafe LICENSE.txt states BSD-3-Clause license terms for markupsafe.", source_url: "https://raw.githubusercontent.com/pallets/markupsafe/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official pallets/markupsafe README describes markupsafe and its usage.", source_url: "https://raw.githubusercontent.com/pallets/markupsafe/HEAD/README.md", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official pallets/markupsafe pyproject.toml declares the markupsafe package metadata.", source_url: "https://raw.githubusercontent.com/pallets/markupsafe/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official pallets/markupsafe releases page publishes the 3.x release history used for tracked majors."
    source_url: "https://github.com/pallets/markupsafe/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official pallets/markupsafe repository contains the markupsafe source code."
    source_url: "https://github.com/pallets/markupsafe"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official pallets/markupsafe release 3.0.4 publishes markupsafe version 3.0.4."
    source_url: "https://github.com/pallets/markupsafe/releases/tag/3.0.4"
    source_tier: "tier1_official_primary"
    version_scope: "3.0.4"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Jinja2 FAQ states that Jinja uses MarkupSafe for escaping."
    source_url: "https://jinja.palletsprojects.com/en/stable/faq/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Python documentation describes the Python programming language."
    source_url: "https://docs.python.org/3/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official Flask documentation describes Flask as a lightweight Python WSGI web application framework."
    source_url: "https://flask.palletsprojects.com/en/stable/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "markupsafe"
  install_command: "pip install markupsafe"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pallets
  type: company
  url: https://github.com/pallets
---

# MarkupSafe

## Overview
Safely add untrusted strings to HTML/XML markup.

## When to use
- You are working on a pypi project and need: Safely add untrusted strings to HTML/XML markup.

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install markupsafe
```

## Configuration and usage
See the upstream documentation at https://markupsafe.palletsprojects.com/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.0.4 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists markupsafe version 3.0.4 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/markupsafe/json | 2026-12-12 |
| `ev-002` | Demand evidence: 857,363,327 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/markupsafe | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
