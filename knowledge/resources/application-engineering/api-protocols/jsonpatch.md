---
schema_version: "2.0.0"
id: "tech:jsonpatch"
record_revision: 3
kind: "library"
name: "jsonpatch"
aliases: []
summary: jsonpatch is a Python library for applying JSON Patches, including a drop-in JsonPatchWithAppend replacement with a non-RFC string append operation.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "jsonpatch", github_repo: "stefankoegl/python-json-patch"}
links:
  official_site: "https://python-json-patch.readthedocs.io/"
  documentation: https://python-json-patch.readthedocs.org/
  repository: "https://github.com/stefankoegl/python-json-patch"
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
  note: "Listed on the PyPI registry at version 1.48 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.48", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2011-08-01"}, {major: "1", status: "current", released_at: "2013-04-03"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Apply JSON-Patches (RFC 6902)."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:jsonpointer
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:json-schema
    relation: works_with
    conditions: "jsonpatch applies RFC 6902 JSON Patch operations to JSON documents, including documents described by JSON Schema."
    status: conditional
    evidence_ids: ["ev-003"]
  - target_id: tech:jsonref
    relation: alternative_to
    conditions: "Both traverse JSON documents by references; jsonpatch applies patch operations while jsonref dereferences JSON Reference links in documents."
    status: conditional
    evidence_ids: ["ev-003", "ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official stefankoegl/python-json-patch LICENSE file states the BSD-3-Clause license terms for the project.", source_url: "https://raw.githubusercontent.com/stefankoegl/python-json-patch/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official stefankoegl/python-json-patch release v1.48 confirms version 1.48 of jsonpatch is published.", source_url: "https://github.com/stefankoegl/python-json-patch/releases/tag/v1.48", source_tier: "tier1_official_primary", version_scope: "1.48", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official python-json-patch documentation presents applying JSON Patches in Python.", source_url: "https://python-json-patch.readthedocs.io/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official stefankoegl/python-json-patch repository is the source repository for the jsonpatch Python library."
    source_url: "https://github.com/stefankoegl/python-json-patch"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official stefankoegl/python-json-patch releases page publishes the 1.x release history for jsonpatch."
    source_url: "https://github.com/stefankoegl/python-json-patch/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official stefankoegl/python-json-patch tags page lists the v1.48 tag for jsonpatch."
    source_url: "https://github.com/stefankoegl/python-json-patch/tags"
    source_tier: "tier1_official_primary"
    version_scope: "1.48"
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/stefankoegl/python-json-patch). README: ''Applying JSON Patches in Python'' ''Library to apply JSON Patches according to'' and ''JsonPatchWithAppend is a drop-in replacement…'
    source_url: https://github.com/stefankoegl/python-json-patch
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
  - id: "ev-008"
    claim: "Official jsonref documentation presents jsonref as a Python library for automatic dereferencing of JSON Reference objects."
    source_url: "https://jsonref.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "jsonpatch"
  install_command: "pip install jsonpatch"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Stefan Kögl
  type: unknown
---

# jsonpatch

## Overview
Apply JSON-Patches (RFC 6902).

## When to use
- You are working on a pypi project and need: Apply JSON-Patches (RFC 6902).

## When to avoid
- Your license policy cannot accept BSD-3-Clause terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install jsonpatch
```

## Configuration and usage
See the upstream documentation at https://python-json-patch.readthedocs.io/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.48 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists jsonpatch version 1.48 under license BSD-3-Clause (accessed 2026-12-12). | pypi.org/pypi/jsonpatch/json | 2026-12-12 |
| `ev-002` | Demand evidence: 143,503,010 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/jsonpatch | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
