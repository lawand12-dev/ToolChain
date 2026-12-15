---
schema_version: "2.0.0"
id: "tech:feast"
record_revision: 2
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
  last_verified_at: '2026-12-15'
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
  - {id: "ev-003", claim: "Official feast-dev/feast release v0.69.0 confirms version 0.69.0.", source_url: "https://github.com/feast-dev/feast/releases/tag/v0.69.0", source_tier: "tier1_official_primary", version_scope: "0.69.0", observed_at: "2026-12-15"}
  - id: "ev-004"
    claim: "Official feast-dev/feast releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/feast-dev/feast/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official feast package manifest lists attrs as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official feast package manifest lists click>=7.0.0,<9.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official feast package manifest lists colorama>=0.3.9,<1 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official feast package manifest lists dill>=0.3.0,<0.5 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official feast package manifest lists protobuf>=4.24.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official feast package manifest lists Jinja2>=2,<4 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official feast package manifest lists mmh3 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official feast package manifest lists numpy>=2.0.0,<3 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official feast package manifest lists pandas>=1.4.3,<3 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official feast package manifest lists pyarrow>=16.1.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official feast package manifest lists pydantic>=2.10.6 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official feast package manifest lists pygments>=2.12.0,<3 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official feast package manifest lists PyYAML>=5.4.0,<7 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official feast package manifest lists requests as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official feast package manifest lists SQLAlchemy[mypy]>1 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official feast package manifest lists tabulate>=0.8.0,<1 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official feast package manifest lists tenacity>=7,<9 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official feast package manifest lists toml>=0.10.0,<1 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official feast package manifest lists tqdm>=4,<5 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official feast package manifest lists typeguard>=4.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official feast package manifest lists fastapi>=0.68.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official feast package manifest lists uvicorn[standard]>=0.30.6 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official feast package manifest lists gunicorn as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official feast package manifest lists dask[dataframe]>=2024.2.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official feast package manifest lists prometheus_client>=0.20.0,<0.25.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/feast-dev/feast/v0.69.0/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "0.69.0"
    observed_at: "2026-12-15"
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
