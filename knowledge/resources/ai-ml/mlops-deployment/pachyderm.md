---
schema_version: "2.0.0"
id: "tech:pachyderm"
record_revision: 1
kind: "developer_tool"
name: "Pachyderm"
aliases: ["Pachyderm"]
summary: "Kubernetes-native data pipeline platform versioning data, code, and artefacts for reproducible ML pipelines with lineage."
primary_category: "ai-ml"
subcategory: "mlops-deployment"
tags: ["kubernetes", "containers", "workflows", "ci-cd"]
maintainer:
  name: "Pachyderm"
  type: "company"
  url: "https://www.pachyderm.com"
external_ids:
  github_repo: "pachyderm/pachyderm"
links:
  official_site: "https://www.pachyderm.com"
  documentation: "https://docs.pachyderm.com"
  repository: "https://github.com/pachyderm/pachyderm"
  changelog: "https://github.com/pachyderm/pachyderm/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "unknown"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Open-core Pachyderm with enterprise features; exact licence and tier terms were not pinned in this record."
  status: "unknown"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "cloud"]
languages: ["Go", "Python"]
software_status:
  state: "active"
  replaced_by: null
  note: "Version-controlled data repos and pipeline specs (pachctl) running containerised jobs on Kubernetes with data lineage."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-12'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.12.2"
  lts: null
  tracked_majors:
    - major: '2'
      status: current
      released_at: "2022-04-14"
fit:
  use_when:
    - {"statement": "You need datasets versioned like code with branch/commit history driving reproducible, containerised data pipelines on Kubernetes.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You want pipeline specs, lineage, and incremental processing tied to data commits for ML data workflows.", "evidence_ids": ["ev-001", "ev-002"]}
  avoid_when:
    - {"statement": "You have no Kubernetes cluster or only need Git file versioning; DVC covers that layer without a cluster platform.", "evidence_ids": ["ev-001", "ev-002"]}
    - {"statement": "You need model experiment tracking/serving primarily; Pachyderm is a data pipeline platform, pair it with serving tooling.", "evidence_ids": ["ev-001", "ev-002"]}
  tradeoffs:
    - {"statement": "Git-like data versioning with automated pipelines on Kubernetes trades against cluster operations, storage configuration, and tier/licence verification.", "evidence_ids": ["ev-001", "ev-002"]}
relationships:
  - {"target_id": "tech:dvc", "relation": "alternative_to", "source_version_range": null, "target_version_range": null, "conditions": "Kubernetes data-pipeline platform alternative to DVC Git-pointer versioning and local/CI pipelines.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
  - {"target_id": "tech:kubeflow", "relation": "works_with", "source_version_range": null, "target_version_range": null, "conditions": "Pachyderm data pipelines can feed artefacts into Kubeflow ML workflows on the same cluster.", "status": "conditional", "evidence_ids": ["ev-001", "ev-002"]}
security:
  execution_model: "network_service"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["kubernetes_access", "filesystem_read_write", "network_access"]
  trust_notes: "Licence and enterprise-tier terms were not pinned here, verify them at adoption; scope pachctl credentials and Kubernetes RBAC per namespace and treat versioned datasets as sensitive."
evidence:
  - {"id": "ev-001", "claim": "The pachyderm/pachyderm repository presents Pachyderm as a Kubernetes-native data pipeline platform driven by pachctl.", "source_url": "https://github.com/pachyderm/pachyderm", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id": "ev-002", "claim": "Pachyderm documentation covers installing on Kubernetes, versioned repos, and defining pipelines.", "source_url": "https://docs.pachyderm.com", "source_tier": "tier1_official_primary", "version_scope": "current", "observed_at": "2026-12-11"}
  - {"id":"ev-003","claim":"GitHub latest release confirms pachyderm/pachyderm latest stable version 2.12.2 and license Apache-2.0 (accessed 2026-12-12).","source_url":"https://github.com/pachyderm/pachyderm/releases/tag/v2.12.2","source_tier":"tier2_registry_advisory","version_scope":"2.12.2","observed_at":"2026-12-12"}
  - id: ev-004
    claim: 'Staging draft evidence: registry draft applied to tech:pachyderm: versions.tracked_majors (source: https://github.com/pachyderm/pachyderm/releases).'
    source_url: https://github.com/pachyderm/pachyderm/releases
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Licence and open-core versus enterprise feature split were not pinned in this record; verify current terms before production use."
  - "Pachyderm deploys, pipeline specs, and storage integrations evolve across releases; pin pachctl and platform versions together."
  - "Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time."
spec:
  interface: "cli"
  install_methods: ["download pachctl binary from GitHub releases", "install platform on Kubernetes via official Helm/deployment docs"]
  primary_workflows: ["version datasets in repos with branches and commits", "define and run containerised pipeline specs", "track data lineage from commit to pipeline output", "trigger pipelines on data changes"]
  config_files: ["pipeline.json", "pipeline.yaml"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: null
---

# Pachyderm

## Overview
Pachyderm is a data pipeline platform that versions datasets, code, and artefacts together on Kubernetes. Data lives in repositories with branches and commits like Git, and pipeline specifications run containerised jobs incrementally when input data changes, giving ML pipelines reproducible inputs and end-to-end lineage from source data to outputs.

## When to use
- You need datasets versioned like code with branch/commit history driving reproducible, containerised data pipelines on Kubernetes.
- You want pipeline specs, lineage, and incremental processing tied to data commits for ML data workflows.

## When to avoid
- You have no Kubernetes cluster or only need Git file versioning; DVC covers that layer without a cluster platform.
- You need model experiment tracking/serving primarily; Pachyderm is a data pipeline platform, pair it with serving tooling.

## Installation and setup
Install pachctl and deploy Pachyderm on a Kubernetes cluster per the official docs, then point pachctl at the cluster:
```bash
# Download the pachctl binary for your platform from the GitHub releases page (pin a current release)
chmod +x pachctl
./pachctl version --client-only
```

## Configuration and usage
Create a versioned data repo and put a file on a branch:
```bash
./pachctl create repo data
echo 'hello' | ./pachctl put file data@master:/hello.txt
./pachctl list commit data
```

## Limitations and trade-offs
- Value requires operating Kubernetes and object storage; small single-node projects carry disproportionate overhead.
- Open-core versus enterprise features and licence terms must be verified for your deployment size.

## Security and trust
- Scope pachctl service accounts and Kubernetes RBAC per namespace; never commit cluster credentials to pipeline specs.
- Versioned datasets inherit the sensitivity of their sources; apply retention and access controls at the repo level.

## Version notes
- Platform releases are versioned on GitHub; pin pachctl, the deployed platform, and pipeline specs together and test upgrade paths on staging data.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Pachyderm repository | https://github.com/pachyderm/pachyderm | 2026-12-11 |
| `ev-002` | Pachyderm documentation | https://docs.pachyderm.com | 2026-12-11 |

**Unknowns:** Licence and open-core versus enterprise feature split were not pinned in this record; verify current terms before production use. Pachyderm deploys, pipeline specs, and storage integrations evolve across releases; pin pachctl and platform versions together. Latest stable version is not asserted here; pin the version from the official changelog or releases page at adoption time.
