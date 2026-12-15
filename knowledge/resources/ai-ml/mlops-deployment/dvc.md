---
schema_version: "2.0.0"
id: "tech:dvc"
record_revision: 2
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
  last_verified_at: '2026-12-15'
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
  - target_id: tech:attrs
    relation: requires
    status: unknown
    evidence_ids: ["ev-005"]
  - target_id: tech:celery
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:colorama
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:distro
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:fsspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:hydra-core
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:kombu
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:networkx
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:omegaconf
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:pathspec
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:platformdirs
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:psutil
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:pyparsing
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:requests
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
  - target_id: tech:rich
    relation: requires
    status: unknown
    evidence_ids: ["ev-020"]
  - target_id: tech:ruamel-yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-021"]
  - target_id: tech:tabulate
    relation: requires
    status: unknown
    evidence_ids: ["ev-022"]
  - target_id: tech:tomlkit
    relation: requires
    status: unknown
    evidence_ids: ["ev-023"]
  - target_id: tech:tqdm
    relation: requires
    status: unknown
    evidence_ids: ["ev-024"]
  - target_id: tech:mypy
    relation: requires
    status: unknown
    evidence_ids: ["ev-025"]
  - target_id: tech:uv
    relation: requires
    status: unknown
    evidence_ids: ["ev-026"]
  - target_id: tech:beautifulsoup4
    relation: requires
    status: unknown
    evidence_ids: ["ev-027"]
  - target_id: tech:filelock
    relation: requires
    status: unknown
    evidence_ids: ["ev-028"]
  - target_id: tech:pytest
    relation: requires
    status: unknown
    evidence_ids: ["ev-029"]
security:
  execution_model: "local_code"
  osv_ecosystem: "PyPI"
  openssf_scorecard: null
  permissions_required: ["filesystem_read_write", "network_access"]
  trust_notes: "Scope remote-storage credentials per environment, review .dvc/config before sharing repos, and never commit secrets as tracked data."
evidence:
  - {"id": "ev-001", "claim": "The iterative/dvc repository is Apache-2.0 licensed and presents DVC for data/model versioning.", "source_url": "https://github.com/iterative/dvc", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "DVC documentation covers get-started, data versioning, and pipeline (dvc.yaml) workflows.", "source_url": "https://dvc.org/doc", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {id: "ev-003", claim: "Official iterative/dvc release 3.67.1 confirms version 3.67.1.", source_url: "https://github.com/iterative/dvc/releases/tag/3.67.1", source_tier: "tier1_official_primary", version_scope: "3.67.1", observed_at: "2026-12-15"}
  - {id: "ev-004", claim: "Official iterative/dvc releases page publishes the 3.x release history used for tracked majors.", source_url: "https://github.com/iterative/dvc/releases", source_tier: "tier1_official_primary", version_scope: "3.x", observed_at: "2026-12-15"}
  - id: "ev-005"
    claim: "Official dvc package manifest lists attrs>=22.2.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-006"
    claim: "Official dvc package manifest lists celery as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-007"
    claim: "Official dvc package manifest lists colorama>=0.3.9 as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-008"
    claim: "Official dvc package manifest lists distro>=1.3 as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-009"
    claim: "Official dvc package manifest lists fsspec>=2024.2.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-010"
    claim: "Official dvc package manifest lists hydra-core>=1.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-011"
    claim: "Official dvc package manifest lists kombu as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-012"
    claim: "Official dvc package manifest lists networkx>=2.5 as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-013"
    claim: "Official dvc package manifest lists omegaconf as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-014"
    claim: "Official dvc package manifest lists packaging>=19 as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-015"
    claim: "Official dvc package manifest lists pathspec>=0.10.3,<2 as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-016"
    claim: "Official dvc package manifest lists platformdirs<5,>=3.1.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-017"
    claim: "Official dvc package manifest lists psutil>=5.8 as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-018"
    claim: "Official dvc package manifest lists pyparsing>=3.0.0 as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-019"
    claim: "Official dvc package manifest lists requests>=2.22 as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-020"
    claim: "Official dvc package manifest lists rich>=12 as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-021"
    claim: "Official dvc package manifest lists ruamel.yaml>=0.17.11 as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-022"
    claim: "Official dvc package manifest lists tabulate>=0.8.7 as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-023"
    claim: "Official dvc package manifest lists tomlkit>=0.11.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-024"
    claim: "Official dvc package manifest lists tqdm<5,>=4.63.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-025"
    claim: "Official dvc package manifest lists mypy==1.19.1 as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-026"
    claim: "Official dvc package manifest lists uv as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-027"
    claim: "Official dvc package manifest lists beautifulsoup4>=4.4 as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-028"
    claim: "Official dvc package manifest lists filelock as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
  - id: "ev-029"
    claim: "Official dvc package manifest lists pytest>=7,<10 as a dependency."
    source_url: "https://raw.githubusercontent.com/iterative/dvc/3.67.1/pyproject.toml"
    source_tier: "tier1_official_primary"
    version_scope: "3.67.1"
    observed_at: "2026-12-15"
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
