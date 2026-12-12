---
schema_version: "2.0.0"
id: "tech:dvc"
record_revision: 1
kind: "developer_tool"
name: "DVC"
aliases: ["Data Version Control"]
summary: "Apache-2.0 CLI for versioning datasets/models with Git and building reproducible data/ML pipelines (dvc.yaml)."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["open-source", "cli-first", "git", "python", "ci-cd", "workflows"]
maintainer:
  name: "Iterative"
  type: "company"
  url: "https://dvc.org"
external_ids:
  github_repo: "iterative/dvc"
  pypi_package: "dvc"
  purl: "pkg:pypi/dvc"
links:
  official_site: "https://dvc.org"
  documentation: "https://dvc.org/doc"
  repository: "https://github.com/iterative/dvc"
  changelog: "https://github.com/iterative/dvc/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source CLI free to self-host; remote storage (S3/GCS/self-hosted) costs are separate."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows", "cloud"]
languages: ["Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Git-for-data layer (dvc add/pull/push, dvc.yaml pipelines, experiment tracking) over object-storage remotes."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "3.67.1"
  lts: null
  tracked_majors: [{"major": "3", "status": "current", "released_at": "2023-06-13"}]
fit:
  use_when:
    - {"statement": "You need datasets/model files versioned alongside Git code without committing large blobs to Git.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want reproducible pipelines (dvc.yaml stages) runnable locally and in CI.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You need a hosted experiment dashboard; DVC tracks in Git/files, pair with MLflow/Studio.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You have no object-storage remote and teams cannot share the DVC cache.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Git-friendly data versioning trades against cache/remote management and pipeline discipline.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:git", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "DVC versions code/metadata in Git while large data lives in a configured remote.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:mlflow", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "DVC-managed data/pipelines complement MLflow experiment tracking and registry.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_access"]
  trust_notes: "Scope remote-storage credentials per environment, review .dvc/config before sharing repos, and never commit secrets as tracked data."
evidence:
  - {"id": "ev-001", "claim": "The iterative/dvc repository is Apache-2.0 licensed and presents DVC for data/model versioning.", "source_url": "https://github.com/iterative/dvc", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "DVC documentation covers get-started, data versioning, and pipeline (dvc.yaml) workflows.", "source_url": "https://dvc.org/doc", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"PyPI registry confirms dvc latest stable version 3.67.1 (accessed 2026-12-12).","source_url":"https://pypi.org/pypi/dvc/json","source_tier":"tier2_registry_advisory","version_scope":"3.67.1","observed_at":"2026-12-12"}
  - {"id": "ev-004", "claim": "Tracked majors (3) and release dates derived from registry release history (accessed 2026-12-12); older majors without lifecycle evidence omitted.", "source_url": "https://pypi.org/pypi/dvc/json", "source_tier": "tier2_registry_advisory", "version_scope": null, "observed_at": "2026-12-12"}
unknowns:
  - "Remote storage types, Studio/hosted features, and pipeline syntax evolve across majors; pin dvc with your remote config."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  interface: "cli"
  install_methods: ["pip install dvc", "binary release"]
  primary_workflows: ["version datasets/models alongside Git", "define and run dvc.yaml pipelines", "pull/push data to remotes", "track experiments in Git"]
  config_files: ["dvc.yaml", "dvc.lock", ".dvc/config"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: null
---

# DVC

## Overview
DVC (Data Version Control) is an Apache-2.0 CLI that versions datasets and model files alongside Git code, storing large artefacts in a configured remote (local disk, S3, GCS, Azure, SSH) while Git tracks small pointer files. It also defines reproducible pipelines in dvc.yaml and tracks experiments in Git, making data pipelines runnable locally and in CI.

## When to use
- You need datasets/model files versioned alongside Git code without committing large blobs to Git.
- You want reproducible pipelines (dvc.yaml stages) runnable locally and in CI.

## When to avoid
- You need a hosted experiment dashboard; DVC tracks in Git/files, pair with MLflow/Studio.
- You have no object-storage remote and teams cannot share the DVC cache.

## Installation and setup
Install the CLI and initialise DVC in a Git repository:
```bash
pip install dvc
git init && dvc init
```

## Configuration and usage
Version a dataset and declare a pipeline stage:
```bash
dvc add data/train.csv
dvc stage add -n train python train.py
dvc repro
```

## Limitations and trade-offs
- Value depends on remote/cache discipline: unpushed data or mixed remotes break reproducibility for teammates.
- Pipeline stages are only as hermetic as your commands/environments; DVC does not containerise by itself.

## Security and trust
- Keep remote credentials in environment/keychain config, not committed .dvc/config, and scope them per bucket.
- Review tracked data files before pushing: DVC pointers are safe, the underlying datasets may be sensitive.

## Version notes
- Releases are versioned on GitHub/PyPI; pin dvc with .dvc/config remotes and dvc.lock, and migrate dvc.yaml carefully on majors.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | DVC repository | https://github.com/iterative/dvc | 2026-12-11 |
| `ev-002` | DVC documentation | https://dvc.org/doc | 2026-12-11 |

**Unknowns:** Remote storage types, Studio/hosted features, and pipeline syntax evolve across majors; pin dvc with your remote config. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
