---
schema_version: "2.0.0"
id: "tech:mako"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists mako version 1.4.3 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/mako/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.4.3", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 256,001,188 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/mako", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms mako module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/mako/json","source_tier":"tier2_registry_advisory","version_scope":"1.4.3","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:mako: versions.tracked_majors (source: https://pypi.org/pypi/mako/json).'
    source_url: https://pypi.org/pypi/mako/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:mako: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/sqlalchemy/mako).'
    source_url: https://github.com/sqlalchemy/mako
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:markupsafe for tech:mako: PyPI requires_dist of mako@1.4.3: MarkupSafe>=2.0 (source: https://pypi.org/pypi/mako/json).'
    source_url: https://pypi.org/pypi/mako/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:mako: PyPI requires_dist of mako@1.4.3: pytest; extra == "testing" (source: https://pypi.org/pypi/mako/json).'
    source_url: https://pypi.org/pypi/mako/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
