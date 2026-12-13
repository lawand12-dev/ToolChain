---
schema_version: "2.0.0"
id: "tech:boto3"
record_revision: 2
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
verification: {status: partially_verified, last_verified_at: '2026-12-12', review_interval_days: 180}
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
    status: unknown
    evidence_ids: ["ev-006"]
security: {execution_model: "local_code", osv_ecosystem: "PyPI", openssf_scorecard: null, permissions_required: [], trust_notes: "Install-time trust applies: pin the exact version, review the registry page, and track advisories for this package."}
evidence:
  - {"id": "ev-001", "claim": "PyPI registry lists boto3 version 1.44.23 under license Apache-2.0 (accessed 2026-12-12).", "source_url": "https://pypi.org/pypi/boto3/json", "source_tier": "tier2_registry_advisory", "version_scope": "1.44.23", "observed_at": "2026-12-12"}
  - {"id": "ev-002", "claim": "Demand evidence: ~2.40B PyPI downloads in 30 days to 2026-12-01.", "source_url": "https://pythonresources.com/top-packages/", "source_tier": "tier2_registry_advisory", "version_scope": "current", "observed_at": "2026-12-12"}
  - {"id": "ev-003", "claim": "integrates_with tie to tech:aws documented: Boto3 requires AWS account authentication credentials via IAM or the AWS CLI before making calls to AWS services.", "source_url": "https://docs.aws.amazon.com/boto3/latest/guide/quickstart.html", "source_tier": "tier1_official_primary", "version_scope": null, "observed_at": "2026-12-12"}
  - {"id":"ev-004","claim":"PyPI registry confirms boto3 module formats wheel, sdist (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/boto3/json","source_tier":"tier2_registry_advisory","version_scope":"1.44.23","observed_at":"2026-12-12"}
  - id: ev-005
    claim: 'Staging draft evidence: registry draft applied to tech:boto3: maintainer.name, maintainer.type (source: https://pypi.org/pypi/boto3/json).'
    source_url: https://pypi.org/pypi/boto3/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:jmespath for tech:boto3: PyPI requires_dist of boto3@1.44.23: jmespath<2.0.0,>=0.7.1 (source: https://pypi.org/pypi/boto3/json).'
    source_url: https://pypi.org/pypi/boto3/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: registry draft applied to tech:boto3: links.documentation (source: https://github.com/boto/boto3).'
    source_url: https://github.com/boto/boto3
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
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
