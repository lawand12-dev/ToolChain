---
schema_version: "2.0.0"
id: "tech:cue"
record_revision: 2
kind: "developer_tool"
name: "CUE"
aliases: []
summary: "Configuration language and validator using type unification to define schemas and generate, query, and validate JSON/YAML/Terraform-style configuration from one source."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source", "iac", "yaml", "typed", "cli-first", "go"]
maintainer:
  name: "CUE contributors"
  type: "community"
  url: "https://cuelang.org"
external_ids:
  github_repo: "cue-lang/cue"
links:
  official_site: "https://cuelang.org"
  documentation: "https://cuelang.org/docs/"
  repository: "https://github.com/cue-lang/cue"
  changelog: "https://github.com/cue-lang/cue/releases"
  pricing: null
  security_advisories: "https://github.com/cue-lang/cue/security/advisories"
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
languages: ["Go", "CUE"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream; CUE language/module versions should be pinned per project as the 0.x line evolves."
verification:
  status: "verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "0.18.0"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2021-07-03"
fit:
  use_when:
    - statement: "You need one schema-rich source of truth to validate and generate Kubernetes/IaC configuration (JSON/YAML) per environment instead of templating strings."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your team standardises on Helm/Jsonnet/Terraform HCL tooling and does not want another configuration language and module system to learn."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Type unification gives validation + generation + querying from the same definitions, traded against a distinct language paradigm and smaller ecosystem."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "CUE schemas validate and generate Kubernetes YAML manifests (cue export/vet), which kubectl or GitOps tooling then applies."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:terraform"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "CUE definitions can emit JSON configuration consumed by Terraform and other IaC tools as their input/config layer."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:yaml"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "CUE reads, writes, and validates YAML, so exported CUE configuration can be consumed as YAML by other tooling."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access", "outbound_network"]
  trust_notes: "cue eval/export executes your CUE packages and may fetch modules: pin module versions, run generation in CI, and review generated output — it is the real config diff."
evidence:
  - id: "ev-001"
    claim: "The cue-lang/cue repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/cue-lang/cue/blob/master/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "master"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official CUE documentation covers the language, modules/packages, validation (cue vet), generation (cue export), and querying workflows."
    source_url: "https://cuelang.org/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official cue-lang/cue release v0.18.0 confirms latest stable version 0.18.0."
    source_url: "https://github.com/cue-lang/cue/releases/tag/v0.18.0"
    source_tier: "tier1_official_primary"
    version_scope: "0.18.0"
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official cue-lang/cue releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/cue-lang/cue/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official CUE integration documentation states CUE reads, writes, and validates YAML data mirroring its JSON support."
    source_url: "https://cuelang.org/docs/integration/"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable CUE release/module ecosystem state is not pinned here; check cue-lang/cue releases and pin CUE/module versions per project."
spec:
  interface: "cli"
  install_methods: ["binary releases (curl install script)", "Homebrew", "go install cuelang.org/go/cmd/cue@latest"]
  primary_workflows: ["define schemas with unification/constraints", "validate config (cue vet)", "generate JSON/YAML (cue export)", "query/evaluate configuration (cue eval)"]
  config_files: ["cue.mod/module.cue", "*.cue schema/data files"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: null
---

# CUE

## Overview
CUE is an Apache-2.0 configuration language whose unification-based type system lets the same definitions act as schema, validator, and generator: define constraints once, `cue vet` user/environment data against them, and `cue export` concrete JSON/YAML for Kubernetes, Terraform, or service config. It replaces string templating with a typed, queryable configuration model.

## When to use
- You need one schema-rich source of truth to validate and generate Kubernetes/IaC configuration (JSON/YAML) per environment instead of templating strings.

## When to avoid
- Your team standardises on Helm/Jsonnet/Terraform HCL tooling and does not want another configuration language and module system to learn.

## Installation and setup
Install the `cue` binary (release script/Homebrew/go install per official docs), initialise a module, and check the version:

```bash
brew install cue
cue version
cue mod init example.org/project
```

## Configuration and usage
Define a schema once and concrete values that must unify with it; export fails on anything that does not:

```cue
#Service: {
  replicas: uint & >=1
  image: string
}
web: #Service & {replicas: 3, image: "nginx:latest"}
```

```bash
cue vet ./... && cue export -e web --out yaml
```

## Limitations and trade-offs
- Unification is a different mental model from templates/functions: powerful for validation/generation, but newcomers must learn constraints, definitions, and packages.
- Ecosystem (modules, IDE support, examples) is smaller than YAML/Helm incumbents; expect to author and maintain shared schemas yourself.

## Security and trust
- Generated output is the deployable artefact: review `cue export` diffs in PRs and run vet/export in CI with pinned CUE/module versions.
- Treat third-party CUE modules like code dependencies — pin versions and audit packages that generate privileged/platform configuration.

## Version notes
- CUE follows semver on the 0.x line and language/module details evolve; the exact latest stable release is not pinned — check GitHub releases and pin versions per project.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The cue-lang/cue repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official CUE documentation covers the language, modules/packages, validation (cue vet), generation (cue export), and querying workflows. | cuelang.org | 2026-12-11 |

**Unknowns:** Latest stable CUE release/module ecosystem state is not pinned here; check cue-lang/cue releases and pin CUE/module versions per project.
