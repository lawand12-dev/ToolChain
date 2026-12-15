---
schema_version: "2.0.0"
id: "tech:helmfile"
record_revision: 2
kind: "developer_tool"
name: "Helmfile"
aliases: []
summary: "Declarative Helm release deployment tool managing many charts across environments from one YAML file with templating, values layering, ordering, hooks, and idempotent `helmfile apply` workflows."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source", "kubernetes", "iac", "yaml", "cli-first", "containers"]
maintainer:
  name: "Helmfile contributors"
  type: "community"
  url: "https://helmfile.readthedocs.io/en/latest/"
external_ids:
  github_repo: "helmfile/helmfile"
links:
  official_site: null
  documentation: "https://helmfile.readthedocs.io/en/latest/"
  repository: "https://github.com/helmfile/helmfile"
  changelog: "https://github.com/helmfile/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "MIT"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "MIT-licensed open-source CLI free to use; Kubernetes clusters, Helm charts, and CI are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "MIT upstream; Helmfile releases track compatible Helm 3 versions and are not pinned here."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.9.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2022-06-29"
    - major: '1'
      status: current
      released_at: "2025-04-30"
fit:
  use_when:
    - statement: "You deploy many Helm releases per environment and want one declarative file (with environments, values layering, and ordering) instead of dozens of ad-hoc `helm upgrade --install` shell scripts."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You already standardised on GitOps controllers (Argo CD/Flux) reconciling in-cluster, need Helm 2/Tiller-era workflows, or have a single simple chart."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Declarative, diffable multi-release deployment from your laptop/CI, traded against a push-model tool (no in-cluster reconciliation) layered on Helm."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:helm"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Helmfile shells out to Helm 3 to template, lint, diff, and install/upgrade releases declared in helmfile.yaml."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Helmfile releases deploy into the kubeconfig-selected Kubernetes cluster/namespace per environment."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:go"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "Building Helmfile from source requires Go (go install); prebuilt binaries and containers do not."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["kubeconfig_credentials", "helm_charts_access", "filesystem_access"]
  trust_notes: "Helmfile runs Helm with your kubeconfig (often cluster-admin in CI): pin chart versions/digests, review `helmfile diff` output, and scope CI credentials per environment."
evidence:
  - id: "ev-001"
    claim: "The helmfile/helmfile repository LICENSE is the MIT License text."
    source_url: "https://github.com/helmfile/helmfile/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Helmfile documentation covers helmfile.yaml releases/environments, values layering, templating, ordering/hooks, and `apply`/`diff`/`sync` workflows with Helm 3."
    source_url: "https://helmfile.readthedocs.io/en/latest/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official helmfile/helmfile release v1.9.0 publishes version 1.9.0."
    source_url: "https://github.com/helmfile/helmfile/releases/tag/v1.9.0"
    source_tier: "tier1_official_primary"
    version_scope: "1.9.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official helmfile/helmfile releases page publishes the 1.x release history used for tracked majors."
    source_url: "https://github.com/helmfile/helmfile/releases"
    source_tier: "tier1_official_primary"
    version_scope: "1.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official Helmfile README states building from source requires Go and gives go install github.com/helmfile/helmfile@latest."
    source_url: "https://github.com/helmfile/helmfile/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Helmfile release and supported Helm versions are not pinned here; check helmfile/helmfile releases and pin Helmfile plus Helm/chart versions per repo."
spec:
  interface: "cli"
  install_methods: ["Homebrew/package managers", "binary releases", "Docker image"]
  primary_workflows: ["declare releases per environment in helmfile.yaml", "layer values files per environment/release", "preview with template/diff before apply", "sync/apply releases in dependency order"]
  config_files: ["helmfile.yaml", "values/*.yaml per environment", "helmfile.d/*.yaml fragments"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Helmfile

## Overview
Helmfile is the MIT-licensed declarative layer over Helm 3: one `helmfile.yaml` declares every release (chart, namespace, values files, ordering/hooks) per environment, and `helmfile apply` templates, diffs, and installs/upgrades them idempotently. It replaces fleets of `helm upgrade --install` scripts and per-cluster values forks with a single reviewed file — push-model deployment from laptop or CI, complemented by (not replaced with) GitOps controllers.

## When to use
- You deploy many Helm releases per environment and want one declarative file (with environments, values layering, and ordering) instead of dozens of ad-hoc `helm upgrade --install` shell scripts.

## When to avoid
- You already standardised on GitOps controllers (Argo CD/Flux) reconciling in-cluster, need Helm 2/Tiller-era workflows, or have a single simple chart.

## Installation and setup
Install Helm 3 and Helmfile (Homebrew/binary/Docker per official docs), write `helmfile.yaml`, then template/diff before applying:

```bash
helm version
helmfile version # verify current install method/flags in official Helmfile docs
helmfile lint && helmfile diff
```

## Configuration and usage
Single out environments and layer shared values; pin chart versions so diffs mean something:

```
environments:
  staging: {values: [values/staging.yaml]}
releases:
  - name: web
    namespace: web
    chart: ./charts/web
    version: "<pinned>" # verify chart/version fields in official docs
```

## Limitations and trade-offs
- Push, not reconcile: Helmfile applies when run; drift after apply is invisible until the next run (pair with Argo CD/Flux if you need continuous reconciliation).
- Templating/hooks/values layering are a small language to learn; debugging means inspecting `helmfile build`/`template` output.

## Security and trust
- CI runs often hold powerful kubeconfigs: scope per-environment credentials, pin chart versions, and require diff review before apply to production.
- Values files attract secrets: keep real credentials in external secret stores, never committed values.

## Version notes
- Helmfile follows semver tracking Helm 3; the exact latest stable release is not pinned — check GitHub releases and pin Helmfile/Helm/chart versions per repository.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The helmfile/helmfile repository LICENSE is the MIT License text. | github.com | 2026-12-11 |
| `ev-002` | Official Helmfile documentation covers helmfile.yaml releases/environments, values layering, templating, ordering/hooks, and `apply`/`diff`/`sync` workflows with Helm 3. | helmfile.readthedocs.io | 2026-12-11 |

**Unknowns:** Latest stable Helmfile release and supported Helm versions are not pinned here; check helmfile/helmfile releases and pin Helmfile plus Helm/chart versions per repo.
