---
schema_version: "2.0.0"
id: "tech:jinja2"
record_revision: 2
kind: "library"
name: "Jinja2"
aliases: []
summary: "Fast, expressive template engine used by Flask and many Python web/documentation stacks."
primary_category: "application-engineering"
subcategory: "backend-frameworks"
tags: [open-source]
external_ids: {pypi_package: "jinja2", github_repo: "pallets/jinja"}
links:
  official_site: "https://jinja.palletsprojects.com/"
  documentation: null
  repository: "https://github.com/pallets/jinja"
  changelog: null
  pricing: null
  security_advisories: null
license: {spdx: "BSD License", status: "verified", evidence_ids: ["ev-001"]}
pricing: {model: "open_source_free", summary: "BSD License licensed open-source package.", status: "verified", evidence_ids: ["ev-001"]}
platforms: []
languages: []
software_status:
  state: active
  replaced_by: null
  note: "Listed on the PyPI registry at version 3.1.6 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "3.1.6", lts: null, tracked_majors: [{major: "2", status: "unknown", released_at: "2008-07-17"}, {major: "3", status: "current", released_at: "2021-05-11"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Fast, expressive template engine used by Flask and many Python web/documentation stacks."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:flask", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Flask documentation states Flask leverages Jinja as its template engine and that Jinja must be installed to run Flask itself.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:markupsafe
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists jinja2 version 3.1.6 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/jinja2/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.1.6", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: ~702M PyPI downloads in 30 days to 2026-12-01.", "source_url": "https://pythonresources.com/top-packages/", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "works_with tie to tech:flask documented: Flask documentation states Flask leverages Jinja as its template engine and that Jinja must be installed to run Flask itself.", "source_url": "https://flask.palletsprojects.com/en/stable/templating/", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms jinja2 module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/jinja2/json","source_tier":"tier2_registry_advisory","version_scope":"3.1.6","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:jinja2: versions.tracked_majors (source: https://pypi.org/pypi/jinja2/json).'
    source_url: https://pypi.org/pypi/jinja2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: registry draft applied to tech:jinja2: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/pallets/jinja).'
    source_url: https://github.com/pallets/jinja
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:markupsafe for tech:jinja2: PyPI requires_dist of jinja2@3.1.6: MarkupSafe>=2.0 (source: https://pypi.org/pypi/jinja2/json).'
    source_url: https://pypi.org/pypi/jinja2/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "jinja2"
  install_command: "pip install jinja2"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: pallets
  type: company
  url: https://github.com/pallets
---

# Jinja2

## Overview
Fast, expressive template engine used by Flask and many Python web/documentation stacks.

## When to use
- You are working on a pypi project and need: Fast, expressive template engine used by Flask and many Python web/documentation stacks.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install jinja2
```

## Configuration and usage
See the upstream documentation at https://jinja.palletsprojects.com/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.1.6 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists jinja2 version 3.1.6 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/jinja2/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~702M PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
