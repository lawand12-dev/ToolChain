---
schema_version: "2.0.0"
id: "tech:pulumi"
record_revision: 2
kind: "developer_tool"
name: "Pulumi"
aliases: ["pulumi-cli"]
summary: "Infrastructure as Code platform for provisioning cloud resources written in TypeScript, Python, Go, or C# programs instead of HCL."
primary_category: "infrastructure-ops"
subcategory: "iac-provisioning"
tags: ["open-source", "iac", "typescript", "python", "go", "cli-first"]
maintainer:
  name: "Pulumi Corporation"
  type: "company"
  url: "https://www.pulumi.com"
external_ids:
  purl: "pkg:generic/pulumi"
  github_repo: "pulumi/pulumi"
  npm_package: "@pulumi/pulumi"
  pypi_package: "pulumi"
links:
  official_site: "https://www.pulumi.com"
  documentation: "https://www.pulumi.com/docs/"
  repository: "https://github.com/pulumi/pulumi"
  changelog: "https://github.com/pulumi/pulumi/releases"
  security_advisories: "https://github.com/pulumi/pulumi/security/advisories"
license:
  spdx: "Apache-2.0"
  status: "verified"
  evidence_ids: ["ev-001"]
pricing:
  model: "freemium"
  summary: "Apache-2.0 open-source CLI and engine; Pulumi Cloud hosted backend/teams are paid plans, self-managed backends are free."
  status: "verified"
  evidence_ids: ["ev-001", "ev-005"]
  tiers:
    - name: Free
      price_usd_month: 0
      summary: $0 with 1 user, IaC state management and 1 delivery pipeline.
    - name: Essentials
      price_usd_month: 40
      summary: $40/month with 40 credits and up to 500 managed resources.
    - name: Pro
      price_usd_month: 400
      summary: $400/month with 400 credits, SAML/SSO and advanced RBAC.
    - name: Enterprise
      price_usd_month: null
      summary: Custom pricing; contact sales.
platforms: ["linux", "macos", "windows"]
languages: ["TypeScript", "Python", "Go", "C#", "YAML"]
software_status:
  state: "active"
  replaced_by: null
  note: "Actively maintained IaC engine; v3.280.0 verified on 2026-12-11."
verification:
  status: "verified"
  last_verified_at: "2026-12-11"
  review_interval_days: 90
versions:
  scheme: "semver"
  latest_stable: "3.280.0"
  lts: null
  tracked_majors:
    - major: "3"
      status: "current"
      released_at: null
      eol_at: null
      snapshot_path: null
      migration_url: null
fit:
  use_when:
    - statement: "You want infrastructure written as real TypeScript/Python/Go programs with loops, functions, and unit tests."
      evidence_ids: ["ev-002"]
    - statement: "You need the same cloud resources as Terraform but with IDE-native refactoring and type checking."
      evidence_ids: ["ev-002"]
  avoid_when:
    - statement: "Your platform standard is declarative HCL modules shared across teams (prefer Terraform/OpenTofu)."
      evidence_ids: ["ev-002"]
    - statement: "You cannot operate Pulumi state (self-managed backend or Pulumi Cloud) with appropriate secret encryption."
      evidence_ids: ["ev-002"]
  tradeoffs:
    - statement: "General-purpose language expressiveness for infrastructure logic, traded against imperative program correctness becoming your responsibility."
      evidence_ids: ["ev-002"]
relationships:
  - target_id: "tech:typescript"
    relation: "works_with"
    source_version_range: ">=3.280"
    target_version_range: ">=5.0"
    conditions: "TypeScript is a first-class Pulumi language with @pulumi/pulumi npm packages."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:terraform"
    relation: "alternative_to"
    source_version_range: ">=3.280"
    target_version_range: ">=1.17"
    conditions: "Pulumi is the general-purpose-language alternative to HCL-based Terraform provisioning."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: "tech:opentofu"
    relation: "alternative_to"
    source_version_range: ">=3.280"
    target_version_range: ">=1.6"
    conditions: "OpenTofu keeps HCL; Pulumi replaces HCL with programs in TypeScript/Python/Go."
    status: "verified"
    evidence_ids: ["ev-002"]
  - target_id: tech:debugpy
    relation: requires
    status: unknown
    evidence_ids: ["ev-006"]
  - target_id: tech:dill
    relation: requires
    status: unknown
    evidence_ids: ["ev-007"]
  - target_id: tech:grpc
    relation: requires
    status: unknown
    evidence_ids: ["ev-008"]
  - target_id: tech:packaging
    relation: requires
    status: unknown
    evidence_ids: ["ev-009"]
  - target_id: tech:protobuf
    relation: requires
    status: unknown
    evidence_ids: ["ev-010"]
  - target_id: tech:pyyaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-011"]
  - target_id: tech:grpc-grpc-js
    relation: requires
    status: unknown
    evidence_ids: ["ev-012"]
  - target_id: tech:opentelemetry-api
    relation: requires
    status: unknown
    evidence_ids: ["ev-013"]
  - target_id: tech:execa
    relation: requires
    status: unknown
    evidence_ids: ["ev-014"]
  - target_id: tech:ini
    relation: requires
    status: unknown
    evidence_ids: ["ev-015"]
  - target_id: tech:js-yaml
    relation: requires
    status: unknown
    evidence_ids: ["ev-016"]
  - target_id: tech:minimist
    relation: requires
    status: unknown
    evidence_ids: ["ev-017"]
  - target_id: tech:normalize-package-data
    relation: requires
    status: unknown
    evidence_ids: ["ev-018"]
  - target_id: tech:semver
    relation: requires
    status: unknown
    evidence_ids: ["ev-019"]
security:
  execution_model: "local_code"
  osv_ecosystem: null
  openssf_scorecard: 8
  permissions_required: ["cloud_provider_credentials", "pulumi_state_backend", "outbound_network"]
  trust_notes: "Pulumi programs are executable code with cloud credentials; review code like production software, encrypt stack secrets (KMS/passphrase), and lock backend state access."
evidence:
  - id: "ev-001"
    claim: "Pulumi v3.280.0 is released on GitHub under the Apache-2.0 License."
    source_url: "https://github.com/pulumi/pulumi/releases/tag/v3.280.0"
    source_tier: "tier1_official_primary"
    version_scope: "3.280.0"
    observed_at: "2026-12-11"
  - id: "ev-002"
    claim: "Official Pulumi documentation covers programming-model IaC in TypeScript/Python/Go, stacks, secrets, and preview/up workflow."
    source_url: "https://www.pulumi.com/docs/"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-003"
    claim: "Official changelog or releases page for Pulumi lists versioned releases and changes."
    source_url: "https://github.com/pulumi/pulumi/releases"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-004"
    claim: "Official site for Pulumi describes the product, its features, and intended use."
    source_url: "https://www.pulumi.com"
    source_tier: "tier1_official_primary"
    version_scope: "3.x"
    observed_at: "2026-12-11"
  - id: "ev-005"
    claim: "Official Pulumi pricing page lists Free at $0, Essentials at $40/month, Pro at $400/month, and Enterprise at custom pricing."
    source_url: https://www.pulumi.com/pricing/
    source_tier: tier1_official_primary
    version_scope: null
    observed_at: 2026-12-11
  - id: ev-006
    claim: 'Staging draft evidence: relationship requires tech:debugpy for tech:pulumi: PyPI requires_dist of pulumi@3.280.0: debugpy~=1.8.7 (source: https://pypi.org/pypi/pulumi/json).'
    source_url: https://pypi.org/pypi/pulumi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-007
    claim: 'Staging draft evidence: relationship requires tech:dill for tech:pulumi: PyPI requires_dist of pulumi@3.280.0: dill~=0.4 (source: https://pypi.org/pypi/pulumi/json).'
    source_url: https://pypi.org/pypi/pulumi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-008
    claim: 'Staging draft evidence: relationship requires tech:grpc for tech:pulumi: PyPI requires_dist of pulumi@3.280.0: grpcio<2,>=1.68.1; python_version < "3.14" (source: https://pypi.org/pypi/pulumi/json).'
    source_url: https://pypi.org/pypi/pulumi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-009
    claim: 'Staging draft evidence: relationship requires tech:packaging for tech:pulumi: PyPI requires_dist of pulumi@3.280.0: packaging>=26.0 (source: https://pypi.org/pypi/pulumi/json).'
    source_url: https://pypi.org/pypi/pulumi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-010
    claim: 'Staging draft evidence: relationship requires tech:protobuf for tech:pulumi: PyPI requires_dist of pulumi@3.280.0: protobuf<7,>=3.20.3 (source: https://pypi.org/pypi/pulumi/json).'
    source_url: https://pypi.org/pypi/pulumi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-011
    claim: 'Staging draft evidence: relationship requires tech:pyyaml for tech:pulumi: PyPI requires_dist of pulumi@3.280.0: pyyaml~=6.0 (source: https://pypi.org/pypi/pulumi/json).'
    source_url: https://pypi.org/pypi/pulumi/json
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-012
    claim: 'Staging draft evidence: relationship requires tech:grpc-grpc-js for tech:pulumi: npm registry dependencies of @pulumi/pulumi@3.280.0: @grpc/grpc-js ^1.10.1 (source: https://registry.npmjs.org/%40pulumi%2Fpulumi).'
    source_url: https://registry.npmjs.org/%40pulumi%2Fpulumi
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-013
    claim: 'Staging draft evidence: relationship requires tech:opentelemetry-api for tech:pulumi: npm registry dependencies of @pulumi/pulumi@3.280.0: @opentelemetry/api ~1.9 (source: https://registry.npmjs.org/%40pulumi%2Fpulumi).'
    source_url: https://registry.npmjs.org/%40pulumi%2Fpulumi
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-014
    claim: 'Staging draft evidence: relationship requires tech:execa for tech:pulumi: npm registry dependencies of @pulumi/pulumi@3.280.0: execa ^5.1.0 (source: https://registry.npmjs.org/%40pulumi%2Fpulumi).'
    source_url: https://registry.npmjs.org/%40pulumi%2Fpulumi
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-015
    claim: 'Staging draft evidence: relationship requires tech:ini for tech:pulumi: npm registry dependencies of @pulumi/pulumi@3.280.0: ini ^2.0.0 (source: https://registry.npmjs.org/%40pulumi%2Fpulumi).'
    source_url: https://registry.npmjs.org/%40pulumi%2Fpulumi
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-016
    claim: 'Staging draft evidence: relationship requires tech:js-yaml for tech:pulumi: npm registry dependencies of @pulumi/pulumi@3.280.0: js-yaml ^4.3.2 (source: https://registry.npmjs.org/%40pulumi%2Fpulumi).'
    source_url: https://registry.npmjs.org/%40pulumi%2Fpulumi
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-017
    claim: 'Staging draft evidence: relationship requires tech:minimist for tech:pulumi: npm registry dependencies of @pulumi/pulumi@3.280.0: minimist ^1.2.6 (source: https://registry.npmjs.org/%40pulumi%2Fpulumi).'
    source_url: https://registry.npmjs.org/%40pulumi%2Fpulumi
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-018
    claim: 'Staging draft evidence: relationship requires tech:normalize-package-data for tech:pulumi: npm registry dependencies of @pulumi/pulumi@3.280.0: normalize-package-data ^6.0.0 (source: https://registry.npmjs.org/%40pulumi%2Fpulumi).'
    source_url: https://registry.npmjs.org/%40pulumi%2Fpulumi
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
  - id: ev-019
    claim: 'Staging draft evidence: relationship requires tech:semver for tech:pulumi: npm registry dependencies of @pulumi/pulumi@3.280.0: semver ^7.5.2 (source: https://registry.npmjs.org/%40pulumi%2Fpulumi).'
    source_url: https://registry.npmjs.org/%40pulumi%2Fpulumi
    source_tier: tier2_registry_advisory
    version_scope: null
    observed_at: "2026-12-13"
unknowns:
  - "Exact Pulumi Cloud pricing tiers per-seat/per-resource should be checked on pulumi.com/pricing before adopting the hosted backend."
spec:
  interface: "cli"
  install_methods: ["binary_release", "homebrew", "apt", "dnf", "docker"]
  primary_workflows: ["infrastructure_programming", "preview_and_up", "stack_management", "drift_detection"]
  config_files: ["Pulumi.yaml", "Pulumi.<stack>.yaml", "__main__.ts", "__main__.py", "main.go"]
  ci_integration: true
  offline_capable: false
  lsp_or_ide_support: true
---

# Pulumi

## Overview
Pulumi is an Infrastructure as Code platform where infrastructure is written as programs in TypeScript, Python, Go, C#, or YAML. The Pulumi engine tracks resources in stack state, runs `preview` diffs before `up`, and calls the same cloud provider APIs that Terraform providers wrap, but with full programming-language control flow and testing.

## When to use
- Infrastructure logic needs loops, conditionals, helper functions, and unit tests in a familiar language.
- Teams want type-checked, refactorable infrastructure code in the same repo/toolchain as applications.
- You need one programming model across AWS, Azure, GCP, and Kubernetes.

## When to avoid
- Organisations standardised on shared HCL modules and Terraform/OpenTofu workflows.
- Very small static stacks where HCL or a template is simpler than a program plus SDKs.

## Installation and setup

```bash
curl -fsSL https://get.pulumi.com/releases/sdk/pulumi-v3.280.0-linux-x64.tar.gz -o pulumi.tar.gz
tar -xzf pulumi.tar.gz
sudo mv pulumi/bin/* /usr/local/bin/
pulumi version
```

## Configuration and usage

```typescript
import * as pulumi from "@pulumi/pulumi";

export const project = pulumi.getProject();
export const stack = pulumi.getStack();
export const greeting = pulumi.interpolate`hello from ${project}-${stack}`;
```

```bash
pulumi login --local
pulumi stack init dev
pulumi preview
pulumi up
```

Stack configuration and secrets live in `Pulumi.<stack>.yaml`; set them with `pulumi config set --secret`.

## Limitations and trade-offs
- Program bugs become infrastructure bugs; the engine cannot rescue flawed logic.
- Each language ecosystem pulls its own SDK dependencies into the deployment path.
- State backend choice (local, S3/GCS, or Pulumi Cloud) is an operational decision you must make deliberately.

## Security and trust
- Treat Pulumi programs as production code: review, test, and run them in CI with scoped cloud credentials.
- Encrypt stack secrets with a KMS-backed secrets provider, never a shared passphrase in git.
- `pulumi preview` output can leak resource attributes; handle it like plan output.

## Version notes
- `v3.280.0` is the latest verified stable release as of 2026-12-11.
- Pin provider SDK versions in the language package manager alongside the CLI.

## Sources and unknowns
| Evidence ID | Claim | Source | Observed |
| :--- | :--- | :--- | :--- |
| `ev-001` | Release `v3.280.0`, Apache-2.0 license | GitHub releases | 2026-12-11 |
| `ev-002` | Program-model IaC, stacks, secrets, preview/up | pulumi.com/docs | 2026-12-11 |
| `ev-003` | Releases and changelog | GitHub releases | 2026-12-11 |
| `ev-004` | Official site | Official site | 2026-12-11 |
| `ev-005` | Pulumi Free, Essentials, Pro and Enterprise plan prices | Pulumi pricing | 2026-12-11 |

**Unknowns:** Pulumi Cloud tier pricing should be checked before adopting the hosted backend.
