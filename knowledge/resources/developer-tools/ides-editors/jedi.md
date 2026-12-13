---
schema_version: "2.0.0"
id: "tech:jedi"
record_revision: 2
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
  documentation: null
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
  - {"id": "ev-001", "claim": "PyPI registry lists jedi version 0.20.2 under license MIT (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/jedi/json", "source_tier": "tier2_registry_advisory", "version_scope": "0.20.2", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 122,339,591 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/jedi", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms jedi module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/jedi/json","source_tier":"tier2_registry_advisory","version_scope":"0.20.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:jedi: versions.tracked_majors, maintainer.name, maintainer.type (source: https://pypi.org/pypi/jedi/json).'
    source_url: https://pypi.org/pypi/jedi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:parso for tech:jedi: PyPI requires_dist of jedi@0.20.2: parso<0.9.0,>=0.8.7 (source: https://pypi.org/pypi/jedi/json).'
    source_url: https://pypi.org/pypi/jedi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:pytest for tech:jedi: PyPI requires_dist of jedi@0.20.2: pytest<9.0.0; extra == "dev" (source: https://pypi.org/pypi/jedi/json).'
    source_url: https://pypi.org/pypi/jedi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:docopt for tech:jedi: PyPI requires_dist of jedi@0.20.2: docopt; extra == "dev" (source: https://pypi.org/pypi/jedi/json).'
    source_url: https://pypi.org/pypi/jedi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:colorama for tech:jedi: PyPI requires_dist of jedi@0.20.2: colorama; extra == "dev" (source: https://pypi.org/pypi/jedi/json).'
    source_url: https://pypi.org/pypi/jedi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:django for tech:jedi: PyPI requires_dist of jedi@0.20.2: Django; extra == "dev" (source: https://pypi.org/pypi/jedi/json).'
    source_url: https://pypi.org/pypi/jedi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:attrs for tech:jedi: PyPI requires_dist of jedi@0.20.2: attrs; extra == "dev" (source: https://pypi.org/pypi/jedi/json).'
    source_url: https://pypi.org/pypi/jedi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:docutils for tech:jedi: PyPI requires_dist of jedi@0.20.2: docutils==0.22.4; extra == "docs" (source: https://pypi.org/pypi/jedi/json).'
    source_url: https://pypi.org/pypi/jedi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:jedi: PyPI requires_dist of jedi@0.20.2: Jinja2==3.1.6; extra == "docs" (source: https://pypi.org/pypi/jedi/json).'
    source_url: https://pypi.org/pypi/jedi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:markupsafe for tech:jedi: PyPI requires_dist of jedi@0.20.2: MarkupSafe==3.0.3; extra == "docs" (source: https://pypi.org/pypi/jedi/json).'
    source_url: https://pypi.org/pypi/jedi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:jedi: PyPI requires_dist of jedi@0.20.2: packaging==26.2; extra == "docs" (source: https://pypi.org/pypi/jedi/json).'
    source_url: https://pypi.org/pypi/jedi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:pygments for tech:jedi: PyPI requires_dist of jedi@0.20.2: Pygments==2.20.0; extra == "docs" (source: https://pypi.org/pypi/jedi/json).'
    source_url: https://pypi.org/pypi/jedi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:jedi: PyPI requires_dist of jedi@0.20.2: requests==2.33.1; extra == "docs" (source: https://pypi.org/pypi/jedi/json).'
    source_url: https://pypi.org/pypi/jedi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:jedi: PyPI requires_dist of jedi@0.20.2: Sphinx==9.1.0; extra == "docs" (source: https://pypi.org/pypi/jedi/json).'
    source_url: https://pypi.org/pypi/jedi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:urllib3 for tech:jedi: PyPI requires_dist of jedi@0.20.2: urllib3==2.6.3; extra == "docs" (source: https://pypi.org/pypi/jedi/json).'
    source_url: https://pypi.org/pypi/jedi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
