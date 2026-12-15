---
schema_version: "2.0.0"
id: "tech:mako"
record_revision: 3
kind: "library"
name: "Mako"
aliases: []
summary: "A super-fast templating language that borrows the best ideas from the existing templating languages."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: ["open-source"]
external_ids: {pypi_package: "mako", github_repo: "sqlalchemy/mako"}
links:
  official_site: "https://docs.makotemplates.org"
  documentation: https://www.makotemplates.org
  repository: "https://github.com/sqlalchemy/mako"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "MIT", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "MIT licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 1.4.3 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.4.3", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2006-12-31"}, {major: "1", status: "current", released_at: "2014-06-08"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A super-fast templating language that borrows the best ideas from the existing templating languages."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:markupsafe
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: "tech:jinja2"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Mako and Jinja2 are both Python templating languages; Mako compiles templates to Python code while Jinja2 uses its own template engine."
    status: "conditional"
    evidence_ids: ["ev-005"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official sqlalchemy/mako LICENSE file states MIT License terms for Mako.", source_url: "https://raw.githubusercontent.com/sqlalchemy/mako/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official sqlalchemy/mako release rel_1_4_3 confirms mako version 1.4.3.", source_url: "https://github.com/sqlalchemy/mako/releases/tag/rel_1_4_3", source_tier: "tier1_official_primary", version_scope: "1.4.3", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official sqlalchemy/mako repository presents mako: a super-fast templating language for Python.", source_url: "https://github.com/sqlalchemy/mako", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official mako documentation describes a super-fast templating language for Python."
    source_url: "https://www.makotemplates.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official sqlalchemy/mako repository is the canonical source repository for mako."
    source_url: "https://github.com/sqlalchemy/mako"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official sqlalchemy/mako repository presents Mako as a super-fast templating language for Python."
    source_url: "https://github.com/sqlalchemy/mako"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Mako documentation describes the Mako templating language used to build templates in Python."
    source_url: "https://www.makotemplates.org"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "mako"
  install_command: "pip install mako"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: sqlalchemy
  type: company
  url: https://github.com/sqlalchemy
---

# Mako

## Overview
A super-fast templating language that borrows the best ideas from the existing templating languages.

## When to use
- You are working on a pypi project and need: A super-fast templating language that borrows the best ideas from the existing templating languages.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install mako
```

## Configuration and usage
See the upstream documentation at https://docs.makotemplates.org; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.4.3 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists mako version 1.4.3 under license MIT (accessed 2026-12-12). | pypi.org/pypi/mako/json | 2026-12-12 |
| `ev-002` | Demand evidence: 256,001,188 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/mako | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
