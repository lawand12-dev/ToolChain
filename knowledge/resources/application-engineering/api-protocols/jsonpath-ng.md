---
schema_version: "2.0.0"
id: "tech:jsonpath-ng"
record_revision: 3
kind: "library"
name: "jsonpath-ng"
aliases: []
summary: "A final implementation of JSONPath for Python that aims to be standard compliant, including arithmetic and binary comparison operators and providing clear AST for metaprogramming."
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "jsonpath-ng", github_repo: "jsonpath-ng/jsonpath-ng"}
links:
  official_site: "https://jsonpath-ng.readthedocs.io/en/latest/"
  documentation: https://jsonpath-ng.readthedocs.io/
  repository: "https://github.com/jsonpath-ng/jsonpath-ng"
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
  note: "Listed on the PyPI registry at version 1.17.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.17.0", lts: null, tracked_majors: [{major: "1", status: "current", released_at: "2017-03-12"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: A final implementation of JSONPath for Python that aims to be standard compliant, including arithmetic and binary comparison operators and providing clear AST for metaprogramming."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:jq
    relation: alternative_to
    conditions: "Both query JSON data; jsonpath-ng uses JSONPath expressions in Python while jq is a command-line JSON processor with its own filter language."
    status: conditional
    evidence_ids: ["ev-003", "ev-007"]
  - target_id: tech:orjson
    relation: works_with
    conditions: "jsonpath-ng queries JSON documents that Python applications commonly parse from JSON text with libraries such as orjson."
    status: conditional
    evidence_ids: ["ev-003", "ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jsonpath-ng/jsonpath-ng LICENSE file states the Apache-2.0 license terms for the project.", source_url: "https://raw.githubusercontent.com/jsonpath-ng/jsonpath-ng/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official jsonpath-ng/jsonpath-ng release v1.17.0 confirms version 1.17.0 of jsonpath-ng is published.", source_url: "https://github.com/jsonpath-ng/jsonpath-ng/releases/tag/v1.17.0", source_tier: "tier1_official_primary", version_scope: "1.17.0", observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official jsonpath-ng documentation presents jsonpath-ng as a JSONPath library for Python.", source_url: "https://jsonpath-ng.readthedocs.io/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official jsonpath-ng/jsonpath-ng repository is the source repository for the jsonpath-ng Python library."
    source_url: "https://github.com/jsonpath-ng/jsonpath-ng"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official jsonpath-ng/jsonpath-ng releases page publishes the 1.x release history for jsonpath-ng."
    source_url: "https://github.com/jsonpath-ng/jsonpath-ng/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official jsonpath-ng/jsonpath-ng tags page lists the v1.17.0 tag for jsonpath-ng."
    source_url: "https://github.com/jsonpath-ng/jsonpath-ng/tags"
    source_tier: "tier1_official_primary"
    version_scope: "1.17.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official jqlang/jq repository presents jq as a command-line JSON processor for querying and transforming JSON."
    source_url: "https://github.com/jqlang/jq"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official ijl/orjson repository presents orjson as a fast JSON parser and serializer for Python."
    source_url: "https://github.com/ijl/orjson"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "jsonpath-ng"
  install_command: "pip install jsonpath-ng"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: jsonpath-ng
  type: company
  url: https://github.com/jsonpath-ng
---

# jsonpath-ng

## Overview
A final implementation of JSONPath for Python that aims to be standard compliant, including arithmetic and binary comparison operators and providing clear AST for metaprogramming.

## When to use
- You are working on a pypi project and need: A final implementation of JSONPath for Python that aims to be standard compliant, including arithmetic and binary comparison operators and providing clear AST for metaprogramming.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install jsonpath-ng
```

## Configuration and usage
See the upstream documentation at https://jsonpath-ng.readthedocs.io/en/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.17.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists jsonpath-ng version 1.17.0 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/jsonpath-ng/json | 2026-12-12 |
| `ev-002` | Demand evidence: 68,738,655 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/jsonpath-ng | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
