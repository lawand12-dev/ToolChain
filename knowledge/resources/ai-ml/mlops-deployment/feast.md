---
schema_version: "2.0.0"
id: "tech:feast"
record_revision: 1
kind: "library"
name: "Feast"
aliases: ["Feast Feature Store"]
summary: "Apache-2.0 feature store serving point-in-time-correct training features and low-latency online features to ML models."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["open-source", "python", "self-hosted", "api-first"]
maintainer:
  name: "Feast Contributors"
  type: "community"
  url: "https://feast.dev"
external_ids:
  github_repo: "feast-dev/feast"
  pypi_package: "feast"
  purl: "pkg:pypi/feast"
links:
  official_site: "https://feast.dev"
  documentation: "https://docs.feast.dev"
  repository: "https://github.com/feast-dev/feast"
  changelog: "https://github.com/feast-dev/feast/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source feature store free to self-host; your offline/online store infrastructure is separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Feature-store layer (repo definitions, offline store, online store) preventing train/serve skew; pin store backends."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.69.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2019-04-09"
fit:
  use_when:
    - {"statement": "You need the same features for training and online serving without train/serve skew.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want point-in-time-correct historical features for training and low-latency online lookups for inference.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You have a single batch model with no feature reuse; a plain pipeline/query layer is simpler.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You cannot operate offline/online store backends (e.g., warehouse + Redis-class stores) yourself.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Train/serve-consistent features trade against operating two store backends and materialization jobs.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:kubernetes", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Feast online serving/materialization commonly runs as Kubernetes workloads.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:redis", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Redis is a common Feast online-store backend materialized from offline sources.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:click
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:dill
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:jinja2
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:mmh3
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:numpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:pandas
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:arrow
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pydantic
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:pygments
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:sqlalchemy
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:tabulate
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:tenacity
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:toml
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:typeguard
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:fastapi
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:uvicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:gunicorn
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:dask
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:prometheus-client
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_outbound", "database_access"]
  trust_notes: "Define features in versioned repos, restrict store credentials per environment, and audit entity data sent to online lookups."
evidence:
  - {"id": "ev-001", "claim": "The feast-dev/feast repository is Apache-2.0 licensed and presents Feast as a feature store for ML.", "source_url": "https://github.com/feast-dev/feast", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Feast documentation covers feature definitions, materialization, and online/offline serving APIs.", "source_url": "https://docs.feast.dev", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms feast latest stable version 0.69.0 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/feast/json","source_tier":"tier2_registry_advisory","version_scope":"0.69.0","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:feast: versions.tracked_majors (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-005
    claim: 'Staging draft evidence: relationship requires tech:attrs for tech:feast: PyPI requires_dist of feast@0.69.0: attrs (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:click for tech:feast: PyPI requires_dist of feast@0.69.0: click<9.0.0,>=7.0.0 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:colorama for tech:feast: PyPI requires_dist of feast@0.69.0: colorama<1,>=0.3.9 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:dill for tech:feast: PyPI requires_dist of feast@0.69.0: dill<0.5,>=0.3.0 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:protobuf for tech:feast: PyPI requires_dist of feast@0.69.0: protobuf>=4.24.0 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:jinja2 for tech:feast: PyPI requires_dist of feast@0.69.0: Jinja2<4,>=2 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:mmh3 for tech:feast: PyPI requires_dist of feast@0.69.0: mmh3 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:numpy for tech:feast: PyPI requires_dist of feast@0.69.0: numpy<3,>=2.0.0 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:pandas for tech:feast: PyPI requires_dist of feast@0.69.0: pandas<3,>=1.4.3 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:arrow for tech:feast: PyPI requires_dist of feast@0.69.0: pyarrow>=16.1.0 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:pydantic for tech:feast: PyPI requires_dist of feast@0.69.0: pydantic>=2.10.6 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:pygments for tech:feast: PyPI requires_dist of feast@0.69.0: pygments<3,>=2.12.0 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:feast: PyPI requires_dist of feast@0.69.0: PyYAML<7,>=5.4.0 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:requests for tech:feast: PyPI requires_dist of feast@0.69.0: requests (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:sqlalchemy for tech:feast: PyPI requires_dist of feast@0.69.0: SQLAlchemy[mypy]>1 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-020
    claim: 'Staging draft evidence: relationship requires tech:tabulate for tech:feast: PyPI requires_dist of feast@0.69.0: tabulate<1,>=0.8.0 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-021
    claim: 'Staging draft evidence: relationship requires tech:tenacity for tech:feast: PyPI requires_dist of feast@0.69.0: tenacity<9,>=7 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-022
    claim: 'Staging draft evidence: relationship requires tech:toml for tech:feast: PyPI requires_dist of feast@0.69.0: toml<1,>=0.10.0 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-023
    claim: 'Staging draft evidence: relationship requires tech:tqdm for tech:feast: PyPI requires_dist of feast@0.69.0: tqdm<5,>=4 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-024
    claim: 'Staging draft evidence: relationship requires tech:typeguard for tech:feast: PyPI requires_dist of feast@0.69.0: typeguard>=4.0.0 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-025
    claim: 'Staging draft evidence: relationship requires tech:fastapi for tech:feast: PyPI requires_dist of feast@0.69.0: fastapi>=0.68.0 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-026
    claim: 'Staging draft evidence: relationship requires tech:uvicorn for tech:feast: PyPI requires_dist of feast@0.69.0: uvicorn[standard]>=0.30.6 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-027
    claim: 'Staging draft evidence: relationship requires tech:gunicorn for tech:feast: PyPI requires_dist of feast@0.69.0: gunicorn; platform_system != "Windows" (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-028
    claim: 'Staging draft evidence: relationship requires tech:dask for tech:feast: PyPI requires_dist of feast@0.69.0: dask[dataframe]>=2024.2.1 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-029
    claim: 'Staging draft evidence: relationship requires tech:prometheus-client for tech:feast: PyPI requires_dist of feast@0.69.0: prometheus_client<0.25.0,>=0.20.0 (source: https://pypi.org/pypi/feast/json).'
    source_url: https://pypi.org/pypi/feast/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Offline/online store backend choices (file/warehouse/Redis-class) and materialization schedules vary by deployment; pin them per environment."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  package_ecosystem: "PyPI"
  package_name: "feast"
  install_command: "pip install feast"
  module_formats: ["python", "wheel"]
  runtime_requirements: "Python with configured offline store (e.g., parquet/warehouse) and online store (e.g., Redis-class) backends"
  tree_shakeable: false
  typescript_types: "none"
  zero_dependencies: false
---

# Feast

## Overview
Feast is an open-source feature store: feature definitions live in a versioned repo, an offline store serves point-in-time-correct historical features for training, and an online store serves low-latency current values for inference. Materialization jobs keep the two consistent, removing the train/serve skew that plagues hand-rolled feature pipelines.

## When to use
- You need the same features for training and online serving without train/serve skew.
- You want point-in-time-correct historical features for training and low-latency online lookups for inference.

## When to avoid
- You have a single batch model with no feature reuse; a plain pipeline/query layer is simpler.
- You cannot operate offline/online store backends (e.g., warehouse + Redis-class stores) yourself.

## Installation and setup
Install the feast wheel (add backend extras your stores need, e.g. pandas/redis):
```bash
pip install feast
```

## Configuration and usage
Read online features for serving from a feature-store repo (repo_path pinned per environment):
```python
from feast import FeatureStore

store = FeatureStore(repo_path=".")
features = store.get_online_features(
    features=["<view>:<feature>", ...],
    entity_rows=[{"<entity>": "<id>"}],
)
print(features.to_dict())
```

## Limitations and trade-offs
- Two-store architecture (offline + online) plus materialization scheduling is real operational surface.
- TTL/freshness semantics differ per feature; stale online values are a silent accuracy risk if unmonitored.

## Security and trust
- Scope offline/online store credentials per environment; feature data can be sensitive personal data.
- Version feature definitions in git and review changes like schema migrations.

## Version notes
- Releases are versioned on GitHub/PyPI; pin feast with offline/online backend extras and store configurations per environment.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Feast repository | https://github.com/feast-dev/feast | 2026-12-11 |
| `ev-002` | Feast documentation | https://docs.feast.dev | 2026-12-11 |

**Unknowns:** Offline/online store backend choices (file/warehouse/Redis-class) and materialization schedules vary by deployment; pin them per environment. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
