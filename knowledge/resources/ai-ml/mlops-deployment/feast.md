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
