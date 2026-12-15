---
schema_version: "2.0.0"
id: "tech:jmespath"
record_revision: 3
kind: "library"
name: "jmespath"
aliases: []
summary: JMESPath allows you to declaratively specify how to extract elements from a JSON document.
primary_category: "application-engineering"
subcategory: "api-protocols"
tags: ["open-source"]
external_ids: {pypi_package: "jmespath", github_repo: "jmespath/jmespath.py"}
links:
  official_site: null
  documentation: "https://github.com/jmespath/jmespath.py/blob/HEAD/README.rst"
  repository: "https://github.com/jmespath/jmespath.py"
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
  note: "Listed on the PyPI registry at version 1.1.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {"scheme":"semver","latest_stable":"1.1.0","lts":null,"tracked_majors":[{"major":"0","status":"eol","released_at":"2013-02-27"},{"major":"1","status":"current","released_at":"2022-03-15"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: JSON Matching Expressions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:python
    relation: works_with
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: "tech:jq"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Both query JSON data, while JMESPath is a Python expression language and jq is a command-line JSON processor."
    status: "conditional"
    evidence_ids: ["ev-008"]
  - target_id: "tech:aws-cli"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "JMESPath expressions are used for --query filtering in the AWS CLI."
    status: "verified"
    evidence_ids: ["ev-009"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official jmespath.py LICENSE file states MIT License terms for JMESPath.", source_url: "https://raw.githubusercontent.com/jmespath/jmespath.py/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: "1.1.0", observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official JMESPath README describes JMESPath as a language for declaratively specifying how to extract elements from a JSON document.", source_url: "https://github.com/jmespath/jmespath.py/blob/HEAD/README.rst", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official jmespath setup.py defines jmespath version 1.1.0 with MIT license metadata.", source_url: "https://raw.githubusercontent.com/jmespath/jmespath.py/HEAD/setup.py", source_tier: "tier1_official_primary", version_scope: "1.1.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official jmespath/jmespath.py releases page publishes the project versioned release history."
    source_url: "https://github.com/jmespath/jmespath.py/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official jmespath/jmespath.py releases page lists published releases used to track the current release line."
    source_url: "https://github.com/jmespath/jmespath.py/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official JMESPath README describes declaratively extracting elements from JSON documents with JMESPath expressions in Python."
    source_url: "https://raw.githubusercontent.com/jmespath/jmespath.py/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-007
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/jmespath/jmespath.py). README.rst: ''JMESPath (pronounced "james path") allows you to declaratively specify how to extract elements from a JSON document.'''
    source_url: https://github.com/jmespath/jmespath.py
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-15'
  - id: "ev-008"
    claim: "Official jq website presents jq as a command-line JSON processor."
    source_url: "https://jqlang.github.io/jq/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official AWS CLI website presents the AWS Command Line Interface as a unified tool to manage AWS services."
    source_url: "https://aws.amazon.com/cli/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "jmespath"
  install_command: "pip install jmespath"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: James Saryerwinnie
  type: unknown
---

# jmespath

## Overview
JSON Matching Expressions.

## When to use
- You are working on a pypi project and need: JSON Matching Expressions.

## When to avoid
- Your license policy cannot accept MIT terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install jmespath
```

## Configuration and usage
See the upstream documentation; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.1.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists jmespath version 1.1.0 under license MIT (accessed 2026-12-12). | pypi.org/pypi/jmespath/json | 2026-12-12 |
| `ev-002` | Demand evidence: 656,171,575 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/jmespath | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
