---
schema_version: "2.0.0"
id: "tech:redshift-connector"
record_revision: 3
kind: "library"
name: "redshift-connector"
aliases: []
summary: redshift_connector is the Amazon Redshift connector for Python, a pure Python connector implementing the Python Database API Specification 2.0 with IAM and IdP authentication support.
primary_category: "data-systems"
subcategory: "relational-databases"
tags: ["open-source"]
external_ids: {pypi_package: "redshift-connector", github_repo: "aws/amazon-redshift-python-driver"}
links:
  official_site: null
  documentation: "https://github.com/aws/amazon-redshift-python-driver/blob/HEAD/README.rst"
  repository: "https://github.com/aws/amazon-redshift-python-driver"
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
  note: "Listed on the PyPI registry at version 2.2.0 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "2.2.0", lts: null, tracked_majors: [{major: "2", status: "current", released_at: "2020-11-04"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: Redshift interface library."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: tech:scramp
    relation: requires
    status: verified
    evidence_ids: ["ev-005"]
  - target_id: tech:pytz
    relation: requires
    status: verified
    evidence_ids: ["ev-006"]
  - target_id: tech:beautifulsoup4
    relation: requires
    status: verified
    evidence_ids: ["ev-007"]
  - target_id: tech:boto3
    relation: requires
    status: verified
    evidence_ids: ["ev-008"]
  - target_id: tech:requests
    relation: requires
    status: verified
    evidence_ids: ["ev-009"]
  - target_id: tech:lxml
    relation: requires
    status: verified
    evidence_ids: ["ev-010"]
  - target_id: tech:packaging
    relation: requires
    status: verified
    evidence_ids: ["ev-011"]
  - target_id: tech:setuptools
    relation: requires
    status: verified
    evidence_ids: ["ev-012"]
  - target_id: tech:numpy
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-013"]
  - target_id: tech:pandas
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-014"]
  - target_id: tech:redshift
    relation: integrates_with
    status: verified
    evidence_ids: ["ev-015"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official aws/amazon-redshift-python-driver LICENSE file sets out the license terms for redshift-connector.", source_url: "https://github.com/aws/amazon-redshift-python-driver/blob/HEAD/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official aws/amazon-redshift-python-driver repository contains the redshift-connector source code and README documentation.", source_url: "https://github.com/aws/amazon-redshift-python-driver", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-003", claim: "Official aws/amazon-redshift-python-driver setup.py describes the redshift-connector package configuration.", source_url: "https://github.com/aws/amazon-redshift-python-driver/blob/HEAD/setup.py", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official aws/amazon-redshift-python-driver releases page publishes the redshift-connector release history, including the 2.x line."
    source_url: "https://github.com/aws/amazon-redshift-python-driver/releases"
    source_tier: "tier1_official_primary"
    version_scope: "2.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official aws/amazon-redshift-python-driver requirements.txt lists scramp in its dependency declarations for redshift-connector."
    source_url: "https://github.com/aws/amazon-redshift-python-driver/blob/HEAD/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official aws/amazon-redshift-python-driver requirements.txt lists pytz in its dependency declarations for redshift-connector."
    source_url: "https://github.com/aws/amazon-redshift-python-driver/blob/HEAD/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official aws/amazon-redshift-python-driver requirements.txt lists beautifulsoup4 in its dependency declarations for redshift-connector."
    source_url: "https://github.com/aws/amazon-redshift-python-driver/blob/HEAD/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official aws/amazon-redshift-python-driver requirements.txt lists boto3 in its dependency declarations for redshift-connector."
    source_url: "https://github.com/aws/amazon-redshift-python-driver/blob/HEAD/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official aws/amazon-redshift-python-driver requirements.txt lists requests in its dependency declarations for redshift-connector."
    source_url: "https://github.com/aws/amazon-redshift-python-driver/blob/HEAD/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official aws/amazon-redshift-python-driver requirements.txt lists lxml in its dependency declarations for redshift-connector."
    source_url: "https://github.com/aws/amazon-redshift-python-driver/blob/HEAD/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official aws/amazon-redshift-python-driver requirements.txt lists packaging in its dependency declarations for redshift-connector."
    source_url: "https://github.com/aws/amazon-redshift-python-driver/blob/HEAD/requirements.txt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official aws/amazon-redshift-python-driver setup.py lists setuptools in its dependency declarations for redshift-connector."
    source_url: "https://github.com/aws/amazon-redshift-python-driver/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official aws/amazon-redshift-python-driver setup.py lists numpy in its dependency declarations for redshift-connector."
    source_url: "https://github.com/aws/amazon-redshift-python-driver/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official aws/amazon-redshift-python-driver setup.py lists pandas in its dependency declarations for redshift-connector."
    source_url: "https://github.com/aws/amazon-redshift-python-driver/blob/HEAD/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official aws/amazon-redshift-python-driver README presents the driver as a Python connector for Amazon Redshift."
    source_url: "https://github.com/aws/amazon-redshift-python-driver/blob/HEAD/README.rst"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: ev-016
    claim: 'Staging draft evidence: summary enriched from official page (source: https://github.com/aws/amazon-redshift-python-driver). README.rst: ''redshift_connector is the Amazon Redshift connector for Python.'' and ''This pure Python connector implements Python Datab…'
    source_url: https://github.com/aws/amazon-redshift-python-driver
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: '2026-12-14'
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "redshift-connector"
  install_command: "pip install redshift-connector"
  module_formats: ["wheel"]
maintainer:
  name: Amazon Web Services
  type: unknown
---

# redshift-connector

## Overview
Redshift interface library.

## When to use
- You are working on a pypi project and need: Redshift interface library.

## When to avoid
- Your license policy cannot accept BSD License terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install redshift-connector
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
- Latest stable recorded at creation: 2.2.0 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists redshift-connector version 2.2.0 under license BSD License (accessed 2026-12-12). | pypi.org/pypi/redshift-connector/json | 2026-12-12 |
| `ev-002` | Demand evidence: 60,449,284 PyPI downloads last month (pypistats.org, fetched 2026-12-12). | pypistats.org/packages/redshift-connector | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
