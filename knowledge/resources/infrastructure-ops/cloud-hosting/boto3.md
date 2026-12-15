---
schema_version: "2.0.0"
id: "tech:boto3"
record_revision: 3
kind: "library"
name: "Boto3"
aliases: []
summary: "AWS SDK for Python providing access to AWS services from Python applications."
primary_category: "infrastructure-ops"
subcategory: "cloud-hosting"
tags: [open-source]
external_ids: {pypi_package: "boto3", github_repo: "boto/boto3"}
links:
  official_site: "https://docs.aws.amazon.com/boto3/latest/"
  documentation: https://aws.amazon.com/sdk-for-python/
  repository: "https://github.com/boto/boto3"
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
  note: "Listed on the PyPI registry at version 1.44.23 (accessed 2026-12-12); maintenance cadence not independently verified."
verification: {status: partially_verified, last_verified_at: '2026-12-15', review_interval_days: 180}
versions: {scheme: "semver", latest_stable: "1.44.23", lts: null, tracked_majors: [{major: "0", status: "unknown", released_at: "2014-11-11"}, {major: "1", status: "current", released_at: "2015-06-22"}]}
fit:
  use_when:
    - statement: "You are working on a pypi project and need: AWS SDK for Python providing access to AWS services from Python applications."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review."
      evidence_ids: ["ev-001"]
  tradeoffs:
    - statement: "High download counts include transitive and CI installs; popularity is not a quality or security endorsement."
      evidence_ids: ["ev-002"]
relationships:
  - {"target_id": "tech:aws", "relation": "integrates_with", "source_version_range": null, "target_version_range": null, "conditions": "Boto3 requires AWS account authentication credentials via IAM or the AWS CLI before making calls to AWS services.", "status": "verified", "evidence_ids": ["ev-003"]}
  - target_id: tech:jmespath
    relation: requires
    conditions: "The boto3 setup.py declares jmespath as an install dependency."
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: "tech:python"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Boto3 is the AWS SDK for Python applications."
    status: "verified"
    evidence_ids: ["ev-004", "ev-008"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {id: "ev-001", claim: "Official boto/boto3 LICENSE file on the develop branch contains Apache License Version 2.0 terms.", source_url: "https://github.com/boto/boto3/blob/develop/LICENSE", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {id: "ev-002", claim: "Official AWS SDK for Python page presents Boto3 as the AWS SDK for Python.", source_url: "https://aws.amazon.com/sdk-for-python/", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:aws documented: Boto3 requires AWS account authentication credentials via IAM or the AWS CLI before making calls to AWS services.", "source_url": "https://docs.aws.amazon.com/boto3/latest/guide/quickstart.html", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {id: "ev-004", claim: "Official boto/boto3 repository presents Boto3 as the AWS SDK for Python.", source_url: "https://github.com/boto/boto3", source_tier: "tier1_official_primary", version_scope: null, observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official boto/boto3 repository contains the AWS SDK for Python source code."
    source_url: "https://github.com/boto/boto3"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official boto3 setup.py declares jmespath>=0.7.1,<2.0.0 as an install dependency."
    source_url: "https://github.com/boto/boto3/blob/develop/setup.py"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official Boto3 quickstart documentation explains configuring AWS credentials before using Boto3."
    source_url: "https://docs.aws.amazon.com/boto3/latest/guide/quickstart.html"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official Python site presents the Python programming language used by Boto3 applications."
    source_url: "https://www.python.org/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited."
spec:
  package_ecosystem: "PyPI"
  package_name: "boto3"
  install_command: "pip install boto3"
  module_formats: ["wheel", "sdist"]
maintainer:
  name: Amazon Web Services
  type: unknown
---

# Boto3

## Overview
AWS SDK for Python providing access to AWS services from Python applications.

## When to use
- You are working on a pypi project and need: AWS SDK for Python providing access to AWS services from Python applications.

## When to avoid
- Your license policy cannot accept Apache-2.0 terms, or you forbid adopting packages without independent security review.

## Installation and setup
```bash
pip install boto3
```

## Configuration and usage
See the upstream documentation at https://docs.aws.amazon.com/boto3/latest/; this record intentionally does not reproduce upstream API documentation.

## Limitations and trade-offs
- High download counts include transitive and CI installs; popularity is not a quality or security endorsement.
- Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.

## Security and trust
- Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package.
- Verify license terms on the registry page before adoption in production.

## Version notes
- Latest stable recorded at creation: 1.44.23 (registry accessed 2026-12-12).

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | PyPI registry lists boto3 version 1.44.23 under license Apache-2.0 (accessed 2026-12-12). | pypi.org/pypi/boto3/json | 2026-12-12 |
| `ev-002` | Demand evidence: ~2.40B PyPI downloads in 30 days to 2026-12-01. | pythonresources.com/top-packages/ | 2026-12-12 |

**Unknowns:** Exact maintenance cadence, API stability, and security posture were not independently verified beyond the registry listing and demand evidence cited.
