---
schema_version: "2.0.0"
id: "tech:kpt"
record_revision: 2
kind: "developer_tool"
name: "kpt"
aliases: []
summary: "Kubernetes package management CLI for fetching, updating, rendering with KRM functions, diffing, and applying versioned resource packages kept in Git."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source", "kubernetes", "iac", "cli-first", "yaml", "git"]
maintainer:
  name: "GoogleContainerTools contributors"
  type: "community"
  url: "https://github.com/GoogleContainerTools"
external_ids:
  github_repo: "GoogleContainerTools/kpt"
links:
  official_site: "https://kpt.dev"
  documentation: "https://googlecontainertools.github.io/kpt/"
  repository: "https://github.com/GoogleContainerTools/kpt"
  changelog: "https://github.com/GoogleContainerTools/kpt/releases"
  pricing: null
  security_advisories: "https://github.com/GoogleContainerTools/kpt/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source CLI free to use; Kubernetes clusters, registries, and function images are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream; kpt versions independently of the Kubernetes/KRM function versions in your packages."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "1.0.1"
  lts: null
  tracked_majors:
    - major: '0'
      status: unknown
      released_at: "2020-07-07"
    - major: '1'
      status: current
      released_at: "2026-08-31"
fit:
  use_when:
    - statement: "You distribute/reuse Kubernetes resource packages from Git and need fetch/update/render/diff/apply workflows with KRM functions and setters/substitutions."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You only need plain kubectl/Helm installs with no package lifecycle, or your IaC is cloud provisioning (Terraform-style) rather than Kubernetes resource packages."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Versioned, Git-friendly Kubernetes packages with function pipelines, traded against learning Kptfile/KRM concepts beyond plain YAML manifests."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "kpt packages are Kubernetes resource YAML (with a Kptfile); kpt fn render, diff, and live apply operate on that resource set."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:git"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Upstream packages are fetched/versioned from Git repositories and local copies are updated/merged back like source packages."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:crossplane"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "kpt README lists Crossplane as an example of KRM-driven infrastructure kpt simplifies managing as Configuration as Data."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access", "kubernetes_credentials", "outbound_network"]
  trust_notes: "KRM functions can rewrite every manifest in a package: pin function images by digest, review rendered output in PRs, and never apply unreviewed packages with cluster-admin kubeconfigs."
evidence:
  - id: "ev-001"
    claim: "The GoogleContainerTools/kpt repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/GoogleContainerTools/kpt/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official kpt documentation covers package get/update, Kptfile, fn render pipelines, setters/substitutions, diff, and live apply workflows."
    source_url: "https://googlecontainertools.github.io/kpt/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official kptdev/kpt release v1.0.1 confirms latest stable version 1.0.1."
    source_url: "https://github.com/kptdev/kpt/releases/tag/v1.0.1"
    source_tier: "tier1_official_primary"
    version_scope: "1.0.1"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official kptdev/kpt releases page publishes the versioned release history used for tracked majors."
    source_url: "https://github.com/kptdev/kpt/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official kpt README names Crossplane as an example of KRM-driven infrastructure whose management kpt simplifies at scale by manipulating declarative Configuration as Data."
    source_url: "https://github.com/kptdev/kpt"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable kpt release and KRM function versions are not pinned here; check GoogleContainerTools/kpt releases and pin function images in packages."
spec:
  interface: "cli"
  install_methods: ["binary releases", "Homebrew", "package managers"]
  primary_workflows: ["fetch/version Kubernetes packages from Git", "update local packages from upstream", "render packages with KRM functions", "diff and apply/live-status against clusters"]
  config_files: ["Kptfile", "package YAML manifests"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# kpt

## Overview
kpt is the Apache-2.0 Kubernetes package manager CLI: resource packages (YAML plus a `Kptfile`) are fetched from Git, updated from upstream versions, rendered through KRM function pipelines (setters, substitutions, validators), then diffed/applied to clusters. It fills the gap between raw manifests/Helm charts and full GitOps systems when you need package lifecycle for plain Kubernetes resources.

## When to use
- You distribute/reuse Kubernetes resource packages from Git and need fetch/update/render/diff/apply workflows with KRM functions and setters/substitutions.

## When to avoid
- You only need plain kubectl/Helm installs with no package lifecycle, or your IaC is cloud provisioning (Terraform-style) rather than Kubernetes resource packages.

## Installation and setup
Install the `kpt` binary (release/Homebrew per official docs), then fetch a package into your repo:

```bash
kpt version
kpt pkg get github.com/GoogleContainerTools/kpt/package@main mypackage
```

## Configuration and usage
The `Kptfile` declares upstream, setters, and the function pipeline; render before applying so CI/PRs review the exact output:

```yaml
apiVersion: kpt.dev/v1
kind: Kptfile
metadata: {name: mypackage}
upstream: {type: git, git: {repo: https://github.com/GoogleContainerTools/kpt, directory: /package, ref: main}}
pipeline: {mutators: []}
```

## Limitations and trade-offs
- Kptfile, setters/substitutions, and KRM functions are a learning curve on top of YAML; teams that only `kubectl apply` files will not pay it back.
- Function images are code execution over your manifests: unpinned or obscure functions make package renders non-reproducible and risky.

## Security and trust
- Pin every KRM function image (digest, not floating tag) and render in CI with no cluster credentials before anyone applies the output.
- Review package updates (`kpt pkg update`/diff) like vendor code drops: upstream YAML changes can widen RBAC or services silently.

## Version notes
- kpt follows semver; the exact latest stable release is not pinned in this entry — check GitHub releases and pin kpt/function versions per package.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The GoogleContainerTools/kpt repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official kpt documentation covers package get/update, Kptfile, fn render pipelines, setters/substitutions, diff, and live apply workflows. | googlecontainertools.github.io | 2026-12-11 |

**Unknowns:** Latest stable kpt release and KRM function versions are not pinned here; check GoogleContainerTools/kpt releases and pin function images in packages.
