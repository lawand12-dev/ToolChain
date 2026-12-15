---
schema_version: "2.0.0"
id: "tech:jsonnet"
record_revision: 2
kind: "developer_tool"
name: "Jsonnet"
aliases: []
summary: "Templating language extending JSON with functions, imports, mixins, and object inheritance for generating repetitive JSON/YAML configuration such as Kubernetes manifests per environment."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source", "iac", "kubernetes", "yaml", "cli-first"]
maintainer:
  name: "Jsonnet contributors"
  type: "community"
  url: "https://jsonnet.org"
external_ids:
  github_repo: "google/jsonnet"
links:
  official_site: "https://jsonnet.org"
  documentation: "https://jsonnet.org/learning/"
  repository: "https://github.com/google/jsonnet"
  changelog: "https://github.com/google/jsonnet/releases"
  pricing: null
  security_advisories: "https://github.com/google/jsonnet/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source language/tooling free to use; the clusters/clouds your generated config deploys to are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["C++", "Go"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream (Google-originated); Jsonnet and any library/bundler versions should be pinned per project."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.22.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2015-05-01"
fit:
  use_when:
    - statement: "You generate repetitive JSON/YAML (e.g. Kubernetes manifests per environment) and want real functions/imports/mixins instead of copy-pasted YAML or string templates."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your platform standard is Helm charts or CUE schemas, or you need templating embedded in the deploy tool itself rather than a generate-then-apply step."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Programmable, composable manifest generation with libraries/mixins, traded against an extra generate step and debugging generated YAML rather than source."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Jsonnet libraries/functions generate Kubernetes YAML manifests (often via mixin libraries) that kubectl/GitOps tooling then applies."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:helm"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Generate-then-apply templating alternative to Helm charts for teams preferring a general language with imports/mixins over Go templates inside charts."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:go"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "Jsonnet can be evaluated with go-jsonnet, an implementation of Jsonnet in pure Go."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access"]
  trust_notes: "Jsonnet evaluation imports local libraries and emits deployable config: pin library/bundler versions, generate in CI, and review generated manifests — they are what actually deploys."
evidence:
  - id: "ev-001"
    claim: "The google/jsonnet repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/google/jsonnet/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Jsonnet learning/documentation covers the language (functions, imports, mixins, inheritance), stdlib, and generating JSON/YAML output."
    source_url: "https://jsonnet.org/learning/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official google/jsonnet release v0.22.0 confirms latest stable version 0.22.0."
    source_url: "https://github.com/google/jsonnet/releases/tag/v0.22.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.22.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official google/jsonnet releases page publishes the 0.x release history used for tracked majors."
    source_url: "https://github.com/google/jsonnet/releases"
    source_tier: "tier1_official_primary"
    version_scope: "0.x"
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official google/go-jsonnet README presents go-jsonnet as an implementation of Jsonnet in pure Go."
    source_url: "https://github.com/google/go-jsonnet/blob/master/README.md"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable Jsonnet release and library ecosystem versions are not pinned here; check google/jsonnet releases and pin Jsonnet/library versions per project."
spec:
  interface: "cli"
  install_methods: ["binary releases", "Homebrew", "package managers", "go install (go-jsonnet)"]
  primary_workflows: ["evaluate .jsonnet/.libsonnet to JSON", "generate Kubernetes manifests from libraries/mixins", "parameterise environments via top-level/ext variables", "compose config with imports and inheritance"]
  config_files: ["*.jsonnet", "*.libsonnet", "jsonnetfile.json (jsonnet-bundler dependencies)"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# Jsonnet

## Overview
Jsonnet is an Apache-2.0 templating language that extends JSON with functions, imports, local bindings, and object inheritance/mixins, evaluating to plain JSON (rendered as YAML by tooling) for Kubernetes manifests and other repetitive configuration. Libraries and mixins let platform teams generate per-environment resources from reusable code instead of duplicating YAML.

## When to use
- You generate repetitive JSON/YAML (e.g. Kubernetes manifests per environment) and want real functions/imports/mixins instead of copy-pasted YAML or string templates.

## When to avoid
- Your platform standard is Helm charts or CUE schemas, or you need templating embedded in the deploy tool itself rather than a generate-then-apply step.

## Installation and setup
Install `jsonnet` (release binary/Homebrew/package manager per official docs) and evaluate a small program:

```bash
brew install jsonnet
jsonnet --version
jsonnet -e '{hello: "world"}'
```

## Configuration and usage
Model a Deployment as a function/mixin in a library, then instantiate per environment; the emitted manifest is the reviewed artefact:

```jsonnet
local deployment(name, image, replicas=1) = {
  apiVersion: "apps/v1",
  kind: "Deployment",
  metadata: {name: name},
  spec: {replicas: replicas, template: {spec: {containers: [{name: name, image: image}]}}},
};
deployment("web", "nginx:stable", 3)
```

## Limitations and trade-offs
- Debugging happens in generated YAML: a library bug surfaces as wrong manifests, so generate in CI and diff output in PRs.
- Compared with Helm it lives outside the deploy step (no chart lifecycle/release tracking) — you supply the apply/GitOps wiring yourself.

## Security and trust
- Pin Jsonnet and library/bundler versions; unpinned libraries silently change generated RBAC, images, or resources across environments.
- Review generated manifests like production changes — Jsonnet source readability does not make the output safe by default.

## Version notes
- Jsonnet follows semver-ish releases; the exact latest stable release is not pinned — check GitHub releases and pin the binary/library versions per project.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The google/jsonnet repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official Jsonnet learning/documentation covers the language (functions, imports, mixins, inheritance), stdlib, and generating JSON/YAML output. | jsonnet.org | 2026-12-11 |

**Unknowns:** Latest stable Jsonnet release and library ecosystem versions are not pinned here; check google/jsonnet releases and pin Jsonnet/library versions per project.
