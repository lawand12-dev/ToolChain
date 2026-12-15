---
schema_version: "2.0.0"
id: "tech:cdk8s"
record_revision: 2
kind: "developer_tool"
name: "CDK8s"
aliases: []
summary: "Cloud Development Kit for Kubernetes synthesising typed Kubernetes manifests to YAML from TypeScript, Python, Go, or Java constructs instead of hand-writing raw YAML charts and overlays."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source", "kubernetes", "iac", "typescript", "api-first"]
maintainer:
  name: "AWS"
  type: "company"
  url: "https://cdk8s.io"
external_ids:
  github_repo: "cdk8s-team/cdk8s"
links:
  official_site: "https://cdk8s.io"
  documentation: "https://github.com/cdk8s-team/cdk8s/blob/main/README.md"
  repository: "https://github.com/cdk8s-team/cdk8s"
  changelog: "https://github.com/cdk8s-team/cdk8s/releases"
  pricing: null
  security_advisories: null
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "open_source_free"
  summary: "Apache-2.0 open-source framework free to use; Kubernetes clusters and CI are separate costs."
  status: "verified"
  evidence_ids: ["ev-001", "ev-002"]
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript"]
software_status:
  state: "active"
  replaced_by: null
  note: "Apache-2.0 upstream from the CDK8s/AWS team; CDK8s releases track Kubernetes API versions independently of cluster releases."
verification:
  status: "partially_verified"
  last_verified_at: '2026-12-15'
  review_interval_days: 180
versions:
  scheme: "semver"
  latest_stable: "2.70.131"
  lts: null
  tracked_majors:
    - major: '0'
      status: current
      released_at: "2020-02-12"
fit:
  use_when:
    - statement: "Your team writes Kubernetes apps in TypeScript (or Python/Go/Java) and wants typed constructs, imports of CRDs/APIs, and unit tests synthesising manifests instead of string-heavy YAML/Helm templating."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "You prefer plain YAML + Kustomize, need Helm chart templating semantics specifically, or cannot standardise app owners on a programming-language authoring model."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "Type-safe, testable, library-style Kubernetes definitions, traded against a synthesis step (and generated YAML) between code and cluster."
      evidence_ids: ["ev-001", "ev-002"]
relationships:
  - target_id: "tech:kubernetes"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "CDK8s synthesises Kubernetes manifests (Deployments, Services, CRDs) that kubectl/Argo CD/Flux apply to a cluster."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:helm"
    relation: "alternative_to"
    source_version_range: null
    target_version_range: null
    conditions: "Programmatic manifest-authoring alternative to Helm charts for teams preferring typed constructs and tests over Go-templated YAML."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: null
    target_version_range: null
    conditions: "CDK8s applications can be defined in TypeScript per the official site language support list."
    status: "verified"
    evidence_ids: ["ev-005"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: null
  permissions_required: ["filesystem_access", "kubernetes_credentials"]
  trust_notes: "Synthesised manifests deploy with your kubectl/GitOps credentials: review generated YAML in PRs, unit-test constructs, and keep cluster credentials out of synthesis/CI logs."
evidence:
  - id: "ev-001"
    claim: "The cdk8s-team/cdk8s repository LICENSE is the Apache License 2.0 text."
    source_url: "https://github.com/cdk8s-team/cdk8s/blob/main/LICENSE"
    source_tier: "tier1_official_primary"
    version_scope: "main"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official CDK8s README/docs cover defining Kubernetes resources with constructs in TypeScript/Python/Go/Java, synthesising to YAML (`cdk8s synth`), and importing APIs/CRDs."
    source_url: "https://github.com/cdk8s-team/cdk8s/blob/main/README.md"
    source_tier: "tier1_official_primary"
    version_scope: "rolling"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official cdk8s-team/cdk8s releases page publishes the CDK8s GitHub release history."
    source_url: "https://github.com/cdk8s-team/cdk8s/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-004"
    claim: "Official cdk8s-team/cdk8s releases page publishes the release history used for tracked majors."
    source_url: "https://github.com/cdk8s-team/cdk8s/releases"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
  - id: "ev-005"
    claim: "Official CDK8s site states cdk8s lets you define applications using TypeScript, JavaScript, Python, Java, and Go."
    source_url: "https://cdk8s.io/"
    source_tier: "tier1_official_primary"
    version_scope: null
    observed_at: "2026-12-15"
unknowns:
  - "Latest stable CDK8s release and supported Kubernetes API versions are not pinned here; check cdk8s-team/cdk8s releases and pin construct/library versions per repo."
spec:
  interface: "cli"
  install_methods: ["npm/pip/language package managers", "cdk8s CLI (npx cdk8s)"]
  primary_workflows: ["define apps with typed constructs/imported CRD types", "synthesise manifests to YAML for review/apply", "unit-test constructs before synthesis", "apply via kubectl or GitOps controllers"]
  config_files: ["cdk8s.yaml / project config", "construct source (*.ts/*.py/*.go)", "dist/*.k8s.yaml synthesised output"]
  ci_integration: true
  offline_capable: true
  lsp_or_ide_support: false
---

# CDK8s

## Overview
CDK8s (Cloud Development Kit for Kubernetes) is the Apache-2.0 AWS framework for authoring Kubernetes applications in general-purpose languages: typed constructs (imported from cluster APIs, including CRDs) compose Deployments/Services/etc., `cdk8s synth` emits plain YAML manifests, and the YAML — not the code — is what kubectl or GitOps applies. It trades Helm's templating for real libraries, types, and unit tests.

## When to use
- Your team writes Kubernetes apps in TypeScript (or Python/Go/Java) and wants typed constructs, imports of CRDs/APIs, and unit tests synthesising manifests instead of string-heavy YAML/Helm templating.

## When to avoid
- You prefer plain YAML + Kustomize, need Helm chart templating semantics specifically, or cannot standardise app owners on a programming-language authoring model.

## Installation and setup
Scaffold/install CDK8s in a TypeScript (or Python/Go/Java) project per official docs, then synthesise a first chart to YAML:

```bash
npx cdk8s --version # example; verify current CLI/installer in official CDK8s docs
npx cdk8s synth # synthesises manifests to dist/ per docs; verify project layout there
```

## Configuration and usage
Compose typed constructs and review the synthesised YAML in every PR — the generated manifests are your deployment contract:

```
import { App, Chart } from 'cdk8s';
import { Deployment, Service } from 'cdk8s-plus-24'; // example construct lib; verify names/versions in official docs
// new Deployment(chart, 'web', {/* spec */}); new Service(chart, 'svc'); app.synth();
```

## Limitations and trade-offs
- Synthesis is a build step: debugging means tracing construct code to generated YAML, and reviewers must read generated output, not just source.
- Construct libraries/imports version against Kubernetes APIs; CRD churn means regenerating imports per cluster version.

## Security and trust
- Generated YAML applies with whatever credentials kubectl/GitOps holds: review synthesised RBAC/network/probe specs in PRs like hand-written manifests.
- Pin CDK8s/construct versions and run synth/tests in CI; a construct-library upgrade can silently change every manifest.

## Version notes
- CDK8s follows semver with per-language construct libraries versioning against Kubernetes releases; the exact latest stable is not pinned — check GitHub releases and pin library versions.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | The cdk8s-team/cdk8s repository LICENSE is the Apache License 2.0 text. | github.com | 2026-12-11 |
| `ev-002` | Official CDK8s README/docs cover defining Kubernetes resources with constructs in TypeScript/Python/Go/Java, synthesising to YAML (`cdk8s synth`), and importing APIs/CRDs. | github.com | 2026-12-11 |

**Unknowns:** Latest stable CDK8s release and supported Kubernetes API versions are not pinned here; check cdk8s-team/cdk8s releases and pin construct/library versions per repo.
