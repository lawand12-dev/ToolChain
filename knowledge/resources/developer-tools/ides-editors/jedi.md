---
schema_version: "2.0.0"
id: "tech:jedi"
record_revision: 3
kind: "library"
name: "jedi"
aliases: []
summary: "An autocompletion tool for Python that can be used for text editors."
primary_category: "developer-tools"
subcategory: "ides-editors"
tags: ["open-source"]
external_ids: {pypi_package: "jedi", github_repo: "davidhalter/jedi"}
links:
  official_site: "https://jedi.readthedocs.io/en/latest/"
  documentation: "https://github.com/davidhalter/jedi/blob/HEAD/README.rst"
  repository: "https://github.com/davidhalter/jedi"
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
  note: "Listed on the PyPI registry at version 0.20.2 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "0.20.2", lts: null, tracked_majors: [{major: "0", status: "current", released_at: "2013-05-14"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: An autocompletion tool for Python that can be used for text editors."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:parso
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:docopt
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:django
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:docutils
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:markupsafe
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pygments
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:urllib3
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official davidhalter/jedi LICENSE.txt file sets out the license terms for jedi.", source_url: "https://github.com/davidhalter/jedi/blob/HEAD/LICENSE.txt", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official davidhalter/jedi repository contains the jedi source code and README documentation.", source_url: "https://github.com/davidhalter/jedi", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official davidhalter/jedi pyproject.toml describes the jedi package configuration.", source_url: "https://github.com/davidhalter/jedi/blob/HEAD/pyproject.toml", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official davidhalter/jedi releases page publishes the jedi release history, including the 0.x line."
    source_url: "https://github.com/davidhalter/jedi/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official davidhalter/jedi setup.py lists parso in its dependency declarations for jedi."
    source_url: "https://github.com/davidhalter/jedi/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official davidhalter/jedi setup.py lists pytest in its dependency declarations for jedi."
    source_url: "https://github.com/davidhalter/jedi/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official davidhalter/jedi setup.py lists docopt in its dependency declarations for jedi."
    source_url: "https://github.com/davidhalter/jedi/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official davidhalter/jedi setup.py lists colorama in its dependency declarations for jedi."
    source_url: "https://github.com/davidhalter/jedi/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official davidhalter/jedi setup.py lists Django in its dependency declarations for jedi."
    source_url: "https://github.com/davidhalter/jedi/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official davidhalter/jedi setup.py lists attrs in its dependency declarations for jedi."
    source_url: "https://github.com/davidhalter/jedi/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official davidhalter/jedi setup.py lists docutils in its dependency declarations for jedi."
    source_url: "https://github.com/davidhalter/jedi/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official davidhalter/jedi setup.py lists Jinja2 in its dependency declarations for jedi."
    source_url: "https://github.com/davidhalter/jedi/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official davidhalter/jedi setup.py lists MarkupSafe in its dependency declarations for jedi."
    source_url: "https://github.com/davidhalter/jedi/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official davidhalter/jedi setup.py lists packaging in its dependency declarations for jedi."
    source_url: "https://github.com/davidhalter/jedi/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official davidhalter/jedi setup.py lists Pygments in its dependency declarations for jedi."
    source_url: "https://github.com/davidhalter/jedi/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official davidhalter/jedi setup.py lists requests in its dependency declarations for jedi."
    source_url: "https://github.com/davidhalter/jedi/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official davidhalter/jedi setup.py lists Sphinx in its dependency declarations for jedi."
    source_url: "https://github.com/davidhalter/jedi/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official davidhalter/jedi setup.py lists urllib3 in its dependency declarations for jedi."
    source_url: "https://github.com/davidhalter/jedi/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "jedi"
  install_command: "pip install jedi"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: David Halter
  type: unknown
---

# jedi

## Overview
An autocompletion tool for Python that can be used for text editors.

## When to use
- You are working on a pypi project and need: An autocompletion tool for Python that can be used for text editors.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install jedi
```

## Configuration and usage
See the upstream documentation at https://jedi.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 0.20.2 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists jedi version 0.20.2 under license MIT (accessed 2026-12-12). | pypi.org/pypi/jedi/json | 2026-12-12 |
| `ev-002` | Demand evidence: 122,339,591 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/jedi | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
