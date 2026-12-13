---
schema_version: "2.0.0"
id: "tech:whylogs"
record_revision: 1
kind: "library"
name: "WhyLogs"
aliases: ["WhyLogs (WhyLabs)"]
summary: "Apache-2.0 data logging library from WhyLabs profiling datasets for drift/data-quality monitoring in production ML systems."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["open-source", "python", "observability", "analytics", "self-hosted"]
maintainer:
  name: "WhyLabs"
  type: "company"
  url: "https://whylabs.ai"
external_ids:
  github_repo: "whylabs/whylogs"
  pypi_package: "whylogs"
  purl: "pkg:pypi/whylogs"
links:
  official_site: "https://whylabs.ai"
  documentation: "https://whylogs.readthedocs.io/en/latest/"
  repository: "https://github.com/whylabs/whylogs"
  changelog: "https://github.com/whylabs/whylogs/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source library free to run locally; WhyLabs hosted monitoring is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Lightweight statistical data profiles (sketches) for drift/quality tracking, local or streamed to WhyLabs."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.6.4"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2020-09-23"
    - major: '1'
      status: current
      released_at: "2022-05-31"
fit:
  use_when:
    - {"statement": "You need privacy-conscious dataset profiles for drift/data-quality monitoring of production ML inputs.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want to log tabular data statistics locally without sending raw rows to a monitor.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need full hosted alerting/root-cause workflow only; combine profiles with a monitoring service.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You only validate batch schemas in CI; a schema validator is lighter.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Sketch-based profiles trade against statistical approximation and needing external monitoring for alerts.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:evidently", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Data-drift reporting alternative built on different profiling/report formats.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:nannyml", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Post-deployment monitoring alternative consuming logged production data.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:pillow
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:backoff
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:boto3
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:importlib-metadata
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:ipython
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:orjson
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:platformdirs
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:scikit-learn
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:scipy
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:sphinx
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound"]
  trust_notes: "Profiles can still leak distributional information; review profile exports and pin whylogs with your data stack."
evidence:
  - {"id": "ev-001", "claim": "The whylabs/whylogs repository is Apache-2.0 licensed and presents WhyLogs data logging.", "source_url": "https://github.com/whylabs/whylogs", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "WhyLogs documentation covers profiling datasets and tracking drift over time.", "source_url": "https://whylogs.readthedocs.io/en/latest/", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms whylogs latest stable version 1.6.4 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/whylogs/json","source_tier":"tier2_registry_advisory","version_scope":"1.6.4","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:whylogs: versions.tracked_majors (source: https://pypi.org/pypi/whylogs/json).'
    source_url: https://pypi.org/pypi/whylogs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:pillow for tech:whylogs: PyPI requires_dist of whylogs: Pillow<11,>=10.1.0 (source: https://pypi.org/pypi/whylogs/json).'
    source_url: https://pypi.org/pypi/whylogs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:backoff for tech:whylogs: PyPI requires_dist of whylogs@1.6.4: backoff<3.0.0,>=2.2.1 (source: https://pypi.org/pypi/whylogs/json).'
    source_url: https://pypi.org/pypi/whylogs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:boto3 for tech:whylogs: PyPI requires_dist of whylogs@1.6.4: boto3<2.0.0,>=1.22.13; python_version >= "3.8" and (extra == "s3" or extra == "all") (source: https://pypi.org/pypi/whylogs/json).'
    source_url: https://pypi.org/pypi/whylogs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:importlib-metadata for tech:whylogs: PyPI requires_dist of whylogs@1.6.4: importlib-metadata<4.3; python_version < "3.8" (source: https://pypi.org/pypi/whylogs/json).'
    source_url: https://pypi.org/pypi/whylogs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:ipython for tech:whylogs: PyPI requires_dist of whylogs@1.6.4: ipython; extra == "viz" or extra == "all" (source: https://pypi.org/pypi/whylogs/json).'
    source_url: https://pypi.org/pypi/whylogs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:whylogs: PyPI requires_dist of whylogs: numpy>=1.23.2 (source: https://pypi.org/pypi/whylogs/json).'
    source_url: https://pypi.org/pypi/whylogs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:orjson for tech:whylogs: PyPI requires_dist of whylogs@1.6.4: orjson<4.0.0,>=3.8.10; extra == "proc" or extra == "proc-mp" or extra == "all" (source: https://pypi.org/pypi/whylogs/json).'
    source_url: https://pypi.org/pypi/whylogs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:whylogs: PyPI requires_dist of whylogs@1.6.4: pandas; extra == "datasets" or extra == "proc" or extra == "proc-mp" or extra == "all" (source: https://pypi.org/pypi/whylogs/json).'
    source_url: https://pypi.org/pypi/whylogs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:platformdirs for tech:whylogs: PyPI requires_dist of whylogs@1.6.4: platformdirs<4.0.0,>=3.5.0 (source: https://pypi.org/pypi/whylogs/json).'
    source_url: https://pypi.org/pypi/whylogs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:protobuf for tech:whylogs: PyPI requires_dist of whylogs@1.6.4: protobuf>=3.19.4 (source: https://pypi.org/pypi/whylogs/json).'
    source_url: https://pypi.org/pypi/whylogs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:whylogs: PyPI requires_dist of whylogs@1.6.4: pyarrow<13,>=8.0.0; extra == "spark" or extra == "all" (source: https://pypi.org/pypi/whylogs/json).'
    source_url: https://pypi.org/pypi/whylogs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:whylogs: PyPI requires_dist of whylogs@1.6.4: requests<3.0,>=2.27 (source: https://pypi.org/pypi/whylogs/json).'
    source_url: https://pypi.org/pypi/whylogs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:scikit-learn for tech:whylogs: PyPI requires_dist of whylogs: scikit-learn<2.0.0,>=1.0.2 (source: https://pypi.org/pypi/whylogs/json).'
    source_url: https://pypi.org/pypi/whylogs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:scipy for tech:whylogs: PyPI requires_dist of whylogs@1.6.4: scipy>=1.5; python_version < "3.11" and (extra == "viz" or extra == "all") (source: https://pypi.org/pypi/whylogs/json).'
    source_url: https://pypi.org/pypi/whylogs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:sphinx for tech:whylogs: PyPI requires_dist of whylogs@1.6.4: sphinx; extra == "docs" (source: https://pypi.org/pypi/whylogs/json).'
    source_url: https://pypi.org/pypi/whylogs/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Profiling APIs and profile formats evolve across majors; pin whylogs and snapshot expected profile schemas."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "whylogs"
  install_command: "pip install whylogs"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with pandas/numpy-compatible inputs from the wheel; pin with your dataframe stack"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# WhyLogs

## Overview
WhyLogs is WhyLabs' Apache-2.0 Python library for lightweight data logging: it summarizes datasets into statistical profiles (sketches) used for drift and data-quality monitoring, locally or streamed to WhyLabs. Teams profile production inputs without shipping raw rows to a monitoring vendor by default.

## When to use
- You need privacy-conscious dataset profiles for drift/data-quality monitoring of production ML inputs.
- You want to log tabular data statistics locally without sending raw rows to a monitor.

## When to avoid
- You need full hosted alerting/root-cause workflow only; combine profiles with a monitoring service.
- You only validate batch schemas in CI; a schema validator is lighter.

## Installation and setup
Install the PyPI wheel:
```bash
pip install whylogs
```

## Configuration and usage
Profile a dataframe for later drift comparison:
```python
import pandas as pd
import whylogs as why

profile = why.log(pd.read_csv("data.csv"))  # pin whylogs API for your release
profile.view()  # inspect or persist the profile for drift checks
print("profiled", len(pd.read_csv("data.csv")))
```

## Limitations and trade-offs
- Profiles are statistical sketches; rare-category and multivariate issues can be missed without tuned monitors.
- Value comes from comparing profiles over time in a monitoring workflow, not a single snapshot.

## Security and trust
- Treat profiles as sensitive derived data; review exports before sharing and keep raw data local where required.
- Pin whylogs with pandas/numpy and test profile compatibility after upgrades.

## Version notes
- Releases are versioned on GitHub/PyPI; pin whylogs with your dataframe stack and profile format version.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | WhyLogs repository | https://github.com/whylabs/whylogs | 2026-12-11 |
| `ev-002` | WhyLogs documentation | https://whylogs.readthedocs.io/en/latest/ | 2026-12-11 |

**Unknowns:** Profiling APIs and profile formats evolve across majors; pin whylogs and snapshot expected profile schemas. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
