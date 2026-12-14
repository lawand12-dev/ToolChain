---
schema_version: "2.0.0"
id: "tech:mistune"
record_revision: 2
kind: "library"
name: "mistune"
aliases: []
summary: "A sane and fast Markdown parser with useful plugins and renderers."
primary_category: "developer-tools"
subcategory: "docs-authoring"
tags: ["open-source"]
external_ids: {pypi_package: "mistune", github_repo: "sponsors/lepture"}
links:
  official_site: "https://mistune.lepture.com/"
  documentation: null
  repository: "https://github.com/sponsors/lepture"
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
  note: "Listed on the PyPI registry at version 3.4.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"3.4.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2014-02-26"},{"major":"2","status":"unknown","released_at":"2021-12-05"},{"major":"3","status":"current","released_at":"2023-06-08"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A sane and fast Markdown parser with useful plugins and renderers."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: conditional
    evidence_ids: ["ev-007"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists mistune version 3.4.0 under license BSD License (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/mistune/json", "source_tier": "tier2_registry_advisory", "version_scope": "3.4.0", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: 77,460,339 PyPI downloads last month (pypistats.org, fetched 2026-12-12).", "source_url": "https://pypistats.org/packages/mistune", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id":"ev-003","claim":"PyPI registry confirms mistune module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/mistune/json","source_tier":"tier2_registry_advisory","version_scope":"3.4.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:mistune: versions.tracked_majors (source: https://pypi.org/pypi/mistune/json).'
    source_url: https://pypi.org/pypi/mistune/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:mistune: maintainer.name, maintainer.type, maintainer.url (source: https://github.com/lepture).'
    source_url: https://github.com/lepture
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
  - id: ev-006
    claim: 'Staging draft evidence: lifecycle status classification from endoflife.date (source: https://pypi.org/pypi/mistune/json). pypi releases: major 0 last published 2018-10-11; major 2 first published 2019-12-07; zero publishes since'
    source_url: https://pypi.org/pypi/mistune/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: '2026-12-14'
  - id: ev-007
    claim: 'Staging draft evidence: relationship works_with tech:python for tech:mistune: README logo alt ''Mistune v3'' + tagline ''A fast yet powerful Python Markdown parser with renderers and plugins.'' (source:…'
    source_url: https://raw.githubusercontent.com/lepture/mistune/HEAD/README.md
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-14"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "mistune"
  install_command: "pip install mistune"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: lepture
  type: individual
  url: https://github.com/lepture
---

# mistune

## Overview
A sane and fast Markdown parser with useful plugins and renderers.

## When to use
- You are working on a pypi project and need: A sane and fast Markdown parser with useful plugins and renderers.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install mistune
```

## Configuration and usage
See the upstream documentation at https://mistune.lepture.com/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 3.4.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists mistune version 3.4.0 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/mistune/json | 2026-12-12 |
| `ev-002` | Demand evidence: 77,460,339 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/mistune | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
