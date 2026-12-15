---
schema_version: "2.0.0"
id: "tech:k9s"
record_revision: 3
kind: "developer_tool"
name: "k9s"
aliases: []
summary: "Apache-2.0 terminal UI for Kubernetes to browse, inspect, edit, describe, log, exec, and debug workloads/resources interactively in the terminal instead of chaining kubectl commands."
primary_category: "infrastructure-ops"
subcategory: "containers-orchestration"
tags: ["open-source", "kubernetes", "containers", "terminal", "cli-first"]
maintainer:
  name: "Derailed"
  type: "community"
  url: "https://k9scli.io"
external_ids:
  github_repo: "derailed/k9s"
links:
  official_site: "https://k9scli.io"
  documentation: "https://github.com/derailed/k9s/blob/master/README.md"
  repository: "https://github.com/derailed/k9s"
  changelog: "https://github.com/derailed/k9s/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source CLI free to use; Kubernetes clusters and your time are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream from Derailed; k9s releases independently of the Kubernetes versions it observes."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.60.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2019-02-02"
fit:
  use_when:
    - statement: "You troubleshoot Kubernetes interactively in a terminal and want fast fuzzy navigation of pods/services/resources with logs, describe, exec/port-forward, and YAML editing."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You need scripted/automated cluster changes (use kubectl/Terraform/GitOps), a hosted multi-user UI with RBAC/audit (Rancher), or GUI-only users."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "One keyboard-driven console for everyday cluster operations, traded against terminal-only workflows and your kubeconfig's full RBAC power at the keys."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "requires"
    source_version_range: null
    target_version_range: null
    conditions: "k9s is a terminal client for the Kubernetes API selected by kubeconfig context; it holds no cluster state of its own."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:rancher"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Terminal cluster-inspection alternative to the Rancher UI for single-operator troubleshooting without a hosted management server."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:docker"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "k9s can run as a Docker container with kubeconfig mounted via docker run."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["kubeconfig_credentials", "cluster_roles"]
  trust_notes: "k9s acts with your kubeconfig RBAC, including edit/delete/exec: use least-privilege contexts for daily work, confirm destructive actions, and never use a shared admin kubeconfig."
evidence:
  - id: "ev-001"
    claim: "The derailed/k9s repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/derailed/k9s/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official k9s README/docs cover interactive Kubernetes resource browsing, logs, describe/edit, exec/port-forward, contexts/namespaces, and plugin commands."
    source_url: "https://github.com/derailed/k9s/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official derailed/k9s release v0.60.0 confirms latest stable version 0.60.0."
    source_url: "https://github.com/derailed/k9s/releases/tag/v0.60.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.60.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official derailed/k9s releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/derailed/k9s/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official k9s README states you can run k9s as a Docker container by mounting your KUBECONFIG and shows a docker run command."
    source_url: "https://github.com/derailed/k9s/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable k9s release and supported Kubernetes-version range are not pinned here; check derailed/k9s releases and pin the binary used by operators."
spec:
  interface: "tui"
  install_methods: ["Homebrew/package managers", "binary releases", "container image"]
  primary_workflows: ["browse/filter resources by context and namespace", "describe, edit, delete, and restart workloads", "stream logs and exec into containers", "port-forward and run plugin commands"]
  config_files: ["~/.k9s/config.yaml (skins/aliases)", "kubeconfig contexts", "plugin definitions"]
  ci_integration: false
  offline_capable: true
  lsp_or_ide_support: false
---

# k9s

## Overview
k9s is Derailed's Apache-2.0 terminal UI for Kubernetes: a keyboard-driven browser over the cluster API for pods, deployments, services, nodes, CRDs, and everything between, with fuzzy search, live logs, describe/edit, exec, port-forwarding, and plugins. It compresses the kubectl describe/logs/exec loop into one fast TUI for operators who live in the terminal.

## When to use
- You troubleshoot Kubernetes interactively in a terminal and want fast fuzzy navigation of pods/services/resources with logs, describe, exec/port-forward, and YAML editing.

## When to avoid
- You need scripted/automated cluster changes (use kubectl/Terraform/GitOps), a hosted multi-user UI with RBAC/audit (Rancher), or GUI-only users.

## Installation and setup
Install the `k9s` binary (Homebrew/package/binary/container per official docs), point it at a kubeconfig context, and start browsing:

```bash
brew install derailed/k9s/k9s # macOS/Homebrew example; verify current install method in official docs
k9s --context <your-context> # verify flags in official k9s docs
```

## Configuration and usage
Filter by namespace, use `:pods`, `/search`, and describe/log views; keep destructive verbs behind your RBAC, not habits:

```
:pods                 # browse pods in current namespace
/log                  # stream logs for the selected workload (verify keys in official docs)
```

## Limitations and trade-offs
- Interactive only: k9s is for humans at a terminal, not CI automation or audit-trailed change pipelines.
- Whatever your kubeconfig can delete/exec, k9s can do faster — speed without the guardrails of reviewed GitOps changes.

## Security and trust
- Least-privilege per-user kubeconfigs; reserve admin contexts for break-glass, not daily browsing.
- Be deliberate with delete/edit/exec and namespace switches; k9s confirms less ceremony than a reviewed pull request.

## Version notes
- k9s follows semver and tracks Kubernetes API changes per release; the exact latest stable release is not pinned — check GitHub releases before upgrading operator laptops.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The derailed/k9s repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official k9s README/docs cover interactive Kubernetes resource browsing, logs, describe/edit, exec/port-forward, contexts/namespaces, and plugin commands. | github.com | 2026-12-11 |

**Unknowns:** Latest stable k9s release and supported Kubernetes-version range are not pinned here; check derailed/k9s releases and pin the binary used by operators.
